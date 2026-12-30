// The project hooks only match automatic compactions. A matching live packet
// in this checkout and Codex session is also required before any event is written.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

function logPath(repo, key) {
    if (!/^[a-f0-9]{64}$/.test(key)) throw new Error('Invalid session key');
    const dir = path.join(repo, 'analysis');
    const file = path.join(dir, 'packet-' + key + '.jsonl');
    for (const entry of [dir, file]) {
        const stat = fs.lstatSync(entry, { throwIfNoEntry: false });
        if (stat && (stat.isSymbolicLink() || (entry === file && (!stat.isFile() || stat.nlink !== 1)))) throw new Error('Unsafe event log: ' + entry);
    }
    return file;
}
function sessionKey(session) {
    return crypto.createHash('sha256').update(session).digest('hex');
}
function activeRegistration(repo, file, key) {
    if (!fs.existsSync(file)) return null;
    const header = fs.readFileSync(file, 'utf8').split('\n', 1)[0];
    if (!header) return null;
    const { workspace, packet, registration } = JSON.parse(header);
    if (!workspace || !packet || !registration || !/^analysis\//.test(workspace)) return null;
    // A stale event file, a copied workspace or a redirected directory is not an active migration.
    let dir = repo;
    for (const part of workspace.split('/')) {
        if (!part || part === '.' || part === '..' || /[\\:]/.test(part)) return null;
        dir = path.join(dir, part);
        if (!fs.lstatSync(dir, { throwIfNoEntry: false })?.isDirectory()) return null;
    }
    const stateFile = path.join(dir, 'packet-state.json');
    if (!fs.lstatSync(stateFile, { throwIfNoEntry: false })?.isFile()) return null;
    const { active, running, schemaVersion } = JSON.parse(fs.readFileSync(stateFile, 'utf8'));
    if (schemaVersion !== 1) return null;
    const members = (active ? [active] : (running ?? [])).filter(
        (a) => (a.group ?? a.id) === packet && !a.paused && !a.finished && a.log?.key === key && a.log.registration === registration,
    );
    if (!members.length) return null;
    return { dir, packet, registration, members };
}
function startLog(repo, session, dir, packet) {
    const value = session ?? process.env.CODEX_THREAD_ID;
    if (value === undefined || value === 'off') return null;
    if (typeof value !== 'string' || !value.trim()) throw new Error('Empty session ID');
    const key = sessionKey(value.trim());
    const file = logPath(repo, key);
    const existing = activeRegistration(repo, file, key);
    if (existing) {
        if (existing.dir !== dir || existing.packet !== packet) throw new Error('This Codex session is already bound to another migration packet');
        return { key, registration: existing.registration, offset: fs.statSync(file).size };
    }
    if (fs.existsSync(file)) stopLog(repo, { key });
    const registration = crypto.randomUUID();
    const workspace = path.relative(repo, dir).split(path.sep).join('/');
    fs.writeFileSync(file, JSON.stringify({ workspace, packet, registration }) + '\n', { flag: 'wx' });
    return { key, registration, offset: fs.statSync(file).size };
}
function stopLog(repo, log) {
    if (!log) return;
    const file = logPath(repo, log.key);
    if (fs.existsSync(file)) fs.renameSync(file, file + '.' + crypto.randomUUID() + '.closed');
}
function readLog(repo, log, agentKey, groupMember) {
    const file = logPath(repo, log.key);
    const bytes = fs.readFileSync(file);
    if (bytes.length < log.offset) throw new Error('Packet event log truncated');
    const events = [],
        shared = new Set();
    // Both halves of a shared compaction have the same ordinal. Count from
    // the header even for a worker joining later or resuming after a pause.
    const pending = [];
    let serial = 0;
    let start = bytes.indexOf(10) + 1;
    for (let end; start > 0 && (end = bytes.indexOf(10, start)) >= 0; start = end + 1) {
        const event = JSON.parse(bytes.toString('utf8', start, end));
        if (groupMember && !event.packet && (event.type === 'PreCompact' || event.type === 'PostCompact')) {
            // A standalone PostCompact must never absorb the next PreCompact.
            const ordinal = event.type === 'PostCompact' && pending.length ? pending.shift() : ++serial;
            if (event.type === 'PreCompact') pending.push(ordinal);
            if (start >= log.offset) shared.add(log.registration + '/' + ordinal);
        } else if (start >= log.offset && (!groupMember || event.packet === groupMember)) events.push(event);
    }
    const count = (type) => events.filter((e) => e.type === type).length;
    const tokens = events.filter((e) => e.type === 'PostModelRequest' && Number.isSafeInteger(e.tokens));
    return {
        offset: start,
        requests: count('PostModelRequest'),
        workerRequests: agentKey ? events.filter((e) => e.type === 'PostModelRequest' && e.agent === agentKey).length : 0,
        tokens: tokens.length ? tokens.reduce((sum, e) => sum + e.tokens, 0) : null,
        before: count('PreCompact'),
        after: count('PostCompact'),
        shared: [...shared],
    };
}
function record(repo, event, fromWorkspace = false) {
    const type = event.hook_event_name;
    if (!event.session_id || !event.cwd || !['PreCompact', 'PostCompact', 'PostModelRequest'].includes(type)) return;
    if (type !== 'PostModelRequest' && event.trigger !== 'auto') return;
    const root = fs.realpathSync(repo);
    const cwd = fs.realpathSync(event.cwd);
    const relative = path.relative(root, cwd);
    if (fromWorkspace) {
        if (type === 'PostModelRequest' || path.basename(root) !== 'PulseSync-mod' || path.relative(path.dirname(root), cwd) !== '') return;
    } else if (relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative)) return;
    const key = sessionKey(event.session_id);
    const file = logPath(repo, key);
    const current = activeRegistration(repo, file, key);
    if (!current) return;
    const total = type === 'PostModelRequest' ? event.token_usage?.total_tokens : undefined;
    const tokens = Number.isSafeInteger(total) && total >= 0 ? total : undefined;
    const agentKey = event.agent_id ? sessionKey(event.agent_id) : undefined;
    const agent = type === 'PostModelRequest' ? agentKey : undefined;
    // Never recreate a registration closed by a concurrent completion.
    const fd = fs.openSync(file, fs.constants.O_WRONLY | fs.constants.O_APPEND);
    try {
        const live = activeRegistration(repo, file, key);
        if (live?.registration === current.registration) {
            const packet = agentKey && live.members.find((a) => a.group && a.agentKey === agentKey)?.id;
            fs.writeSync(fd, JSON.stringify({ type, tokens, agent, packet }) + '\n');
        }
    } finally {
        fs.closeSync(fd);
    }
}
function runHook() {
    try {
        record(path.resolve(__dirname, '../..'), JSON.parse(fs.readFileSync(0, 'utf8')));
    } catch (error) {
        // A telemetry failure must neither block compaction nor disclose event contents.
        if (error.code !== 'ENOENT') console.error('PulseSync migration telemetry unavailable');
    }
}
function recordWorkspaceCompaction(event) {
    record(path.resolve(__dirname, '../..'), event, true);
}
if (require.main === module) runHook();
module.exports = { startLog, readLog, stopLog, runHook, recordWorkspaceCompaction };

const fs = require('node:fs');
const path = require('node:path');
const { fileKey, checkPaths } = require('./migrationPacketGroups.js');

const isDynamic = (g) => g.plan.dispatch === 'dynamic' && g.state?.reopen === undefined;
const occupiesSlot = (a) => !a.paused && ['analysis', 'writing', 'review'].includes(a.phase);
const ownsTargets = (a) => ['writing', 'handoff', 'review'].includes(a.phase);
const freeSlots = (g) => g.plan.parallelism - g.state.running.filter(occupiesSlot).length;
const scopePath = (folder) => path.join(folder, 'scope.json');

function seedScope(folder, p) {
    fs.mkdirSync(folder, { recursive: true });
    const file = scopePath(folder);
    const template = { verified: false, dependsOn: p.dependsOn, targets: (p.files ?? []).map((file) => ({ file })) };
    if (!fs.existsSync(file)) fs.writeFileSync(file, JSON.stringify(template, null, 2) + '\n', { flag: 'wx' });
    return file;
}

function readScope(g, p, folder) {
    const file = scopePath(folder),
        stat = fs.lstatSync(file);
    if (!stat.isFile() || stat.nlink !== 1) throw new Error('Expected a regular scope.json');
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (typeof data.verified !== 'boolean' || !Array.isArray(data.targets) || !Array.isArray(data.dependsOn)) throw new Error('Invalid scope.json for ' + p.id);
    const seen = new Set();
    const targets = data.targets.map((t) => {
        const key = fileKey(t.file);
        if (seen.has(key)) throw new Error('Group all modules of the same file into one scope entry: ' + t.file);
        seen.add(key);
        if (t.modules === undefined) return { file: t.file };
        if (
            !data.verified ||
            !/^src\/app\/_next\/static\/chunks\/.+\.js$/.test(t.file) ||
            !Array.isArray(t.modules) ||
            !t.modules.length ||
            !t.modules.every((id) => typeof id === 'string' && /^(0|[1-9]\d*)$/.test(id)) ||
            new Set(t.modules).size !== t.modules.length
        )
            throw new Error('Invalid webpack factory list for ' + t.file);
        return { file: t.file, modules: t.modules };
    });
    if (data.verified && !targets.length && !data.readOnly) throw new Error('Declare exact targets or explicitly set readOnly');
    if (data.readOnly && (!data.verified || targets.length)) throw new Error('Only verified empty scopes may be read-only');
    checkPaths(
        g.repo,
        targets.map((t) => t.file),
    );
    const dependsOn = [...new Set([...p.dependsOn, ...data.dependsOn])];
    const deps = new Map(g.sorted.map((packet) => [packet.id, packet.dependsOn]));
    for (const a of [...g.state.completed, ...g.state.running]) if (a.scope) deps.set(a.id, a.scope.dependsOn);
    deps.set(p.id, dependsOn);
    const visited = new Set();
    function visit(id) {
        if (id === p.id || !deps.has(id)) throw new Error('Unknown or cyclic dependency: ' + id);
        if (visited.has(id)) return;
        visited.add(id);
        for (const other of deps.get(id)) visit(other);
    }
    for (const id of dependsOn) visit(id);
    return { verified: data.verified, readOnly: !!data.readOnly, targets, dependsOn };
}

// Analysis uses frozen inputs. Once a packet starts writing, even a paused
// writer keeps its claims until the coordinator closes the packet.
function conflicts(left, right) {
    if (!left.verified || !right.verified) return true;
    const paths = new Map(left.targets.map((t) => [fileKey(t.file), t.modules]));
    return right.targets.some((t) => {
        const key = fileKey(t.file);
        if (!paths.has(key)) return false;
        const modules = paths.get(key);
        return !t.modules || !modules || t.modules.some((id) => modules.includes(id));
    });
}
function blockers(g, a) {
    const done = new Set(g.state.completed.map((row) => row.id));
    const locked = g.state.running.filter((other) => other !== a && ownsTargets(other) && (conflicts(a.scope, other.scope) || (other.solo && !ownsTargets(a))));
    return [...new Set([...a.scope.dependsOn.filter((id) => !done.has(id)), ...locked.map((row) => row.id)])];
}
function assertSlot(g) {
    if (freeSlots(g) <= 0) throw new Error('All agent slots are occupied');
}
function assertTargets(g, a, rows) {
    if (!a.scope.verified || a.solo) {
        checkPaths(
            g.repo,
            rows.flatMap((row) => row.targets.map((t) => t.file)),
        );
        return;
    }
    const scope = new Map(a.scope.targets.map((t) => [fileKey(t.file), t]));
    checkPaths(
        g.repo,
        a.scope.targets.map((t) => t.file),
    );
    for (const row of rows)
        for (const t of row.targets) {
            const claim = scope.get(fileKey(t.file));
            if (!claim || (claim.modules && !claim.modules.includes(String(t.module))))
                throw new Error('Ledger target outside reviewed scope: ' + t.file + '#' + t.module);
        }
}
function queue(g) {
    const { running, completed } = g.state;
    const ids = new Map(g.sorted.map((p) => [p.id, p]));
    const all = [...completed, ...running],
        done = new Set(completed.map((a) => a.id));
    if (
        g.state.active ||
        new Set(all.map((a) => a.id)).size !== all.length ||
        freeSlots(g) < 0 ||
        all.some((a) => !ids.has(a.id)) ||
        running.some((a) => a.group !== 'dynamic' || !['analysis', 'waiting', 'writing', 'handoff', 'review'].includes(a.phase)) ||
        running.filter((a) => a.phase === 'review').length > 1
    )
        throw new Error('Invalid dynamic queue');
    for (const a of running.filter(ownsTargets)) if (blockers(g, a).length) throw new Error('Conflicting reservation or missing dependency: ' + a.id);
    if (g.state.integrating && !running.some((a) => a.id === g.state.integrating && ownsTargets(a))) throw new Error('Unknown integration owner');
    const closed = new Set();
    for (const a of completed) {
        if (!a.scope?.dependsOn?.every((id) => closed.has(id))) throw new Error('Invalid completion order: ' + a.id);
        closed.add(a.id);
    }
    const started = new Set(all.map((a) => a.id));
    const pending = g.sorted.filter((p) => !started.has(p.id));
    const available = freeSlots(g),
        ready = [],
        waiting = [];
    const reviewing = running.find((a) => a.phase === 'review');
    const handoff = running.find((a) => !a.paused && a.phase === 'handoff' && (!g.state.integrating || g.state.integrating === a.id));
    if (!reviewing && handoff && available) ready.push({ action: 'merge', id: handoff.id });
    const suggested = [];
    for (const a of running.filter((a) => a.phase === 'waiting')) {
        const blockedBy = blockers(g, a);
        if (!blockedBy.length && ready.length < available && !suggested.some((row) => conflicts(a.scope, row.scope))) {
            ready.push({ action: 'packet', id: a.id });
            suggested.push(a);
        } else waiting.push({ id: a.id, blockedBy });
    }
    // Prefer producers that can move immediately to writing. Read-ahead is
    // still useful when every currently ready target is busy.
    const rank = (p) => (p.dependsOn.every((id) => done.has(id)) ? 0 : 1);
    for (const p of pending.sort((a, b) => rank(a) - rank(b)).slice(0, available - ready.length)) ready.push({ action: 'analyze', id: p.id });
    return {
        dispatch: 'dynamic',
        limit: g.plan.parallelism,
        available,
        ready,
        waiting,
        unstarted: pending.length,
        review: reviewing && !reviewing.paused ? { id: reviewing.id, action: reviewing.approved ? 'complete' : 'review' } : null,
    };
}
function card(a) {
    if (a.paused) return ['## Paused', 'Stop all edits until the coordinator resumes this packet.'];
    const lines = ['## Dynamic queue', 'Phase: ' + a.phase];
    if (a.phase === 'analysis') lines.push('Read frozen inputs only. Return an exact target and dependency proposal. Do not edit the checkout.');
    else if (a.phase === 'writing') {
        if (a.solo) return [...lines, 'Exclusive rework. Follow the scope in decisions.md, preserve parked edits and send proposed ledger rows to the coordinator.'];
        if (!a.scope.verified) lines.push('Exclusive writer. Recheck all paths with the coordinator.');
        if (a.scope.readOnly) lines.push('Read-only. No application edits.');
        for (const t of a.scope.targets) {
            const copy = a.drafts?.files.find((f) => f.file === t.file);
            lines.push(copy ? '- Edit only ' + copy.draft + ' for ' + t.file + ' modules ' + t.modules.join(', ') : '- Whole file: ' + t.file);
        }
    } else lines.push('Stop editing. Wait for the coordinator.');
    lines.push('The coordinator alone updates the ledger, applies drafts, runs state commands and commits.');
    return lines;
}
module.exports = { isDynamic, occupiesSlot, freeSlots, scopePath, seedScope, readScope, conflicts, blockers, assertSlot, assertTargets, queue, card };

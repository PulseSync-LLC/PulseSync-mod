const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { loadWorkspace, outputDirectory, checkInputs, checkRows, ledgerTarget } = require('./migrationSectors.js');
const { measure, draftPlan, validatePlan } = require('./migrationPacketPlan.js');
const { startLog, readLog, stopLog } = require('./migrationPacketHook.js');
const { MAX_WORKERS, checkScope } = require('./migrationPacketGroups.js');
const queue = require('./migrationPacketQueue.js');
const { createDrafts, mergeDrafts } = require('./migrationModuleDrafts.js');
const { ceiling, reasoning, isCritical } = require('./migrationPacketReasoning.js');

const hash = (data) => crypto.createHash('sha256').update(data).digest('hex');
const fingerprint = (value) => hash(JSON.stringify(value));
const now = () => new Date().toISOString();
const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const json = (value) => JSON.stringify(value, null, 2) + '\n';
const flag = (value) => value === 'true' || value === true;

function required(value, name) {
    if (typeof value !== 'string' || !value.trim()) throw new Error('Specify --' + name);
    return value.trim();
}
function write(file, body) {
    const temp = file + '.' + crypto.randomUUID() + '.tmp';
    fs.writeFileSync(temp, body, { flag: 'wx' });
    fs.renameSync(temp, file);
}
function withLock(dir, action) {
    const file = path.join(dir, '.packets.lock');
    if (fs.existsSync(file)) {
        const owner = read(file);
        if (!Number.isSafeInteger(owner.pid) || owner.pid < 1) throw new Error('Invalid lock. Inspect ' + file);
        try {
            process.kill(owner.pid, 0);
            throw new Error('Packet command already running: ' + owner.pid);
        } catch (error) {
            if (error.code !== 'ESRCH') throw error;
            // Only one contender may retire this specific stale lock.
            const stale = file + '.' + fingerprint(owner);
            fs.writeFileSync(stale, json(owner), { flag: 'wx' });
            if (fingerprint(read(file)) !== fingerprint(owner)) throw new Error('Lock changed');
            fs.unlinkSync(file);
        }
    }
    fs.writeFileSync(file, json({ pid: process.pid, at: now() }), { flag: 'wx' });
    try {
        return action();
    } finally {
        fs.unlinkSync(file);
    }
}

function loadPlan(ctx) {
    const { dir } = ctx;
    const planFile = path.join(dir, 'packets.json'),
        stateFile = path.join(dir, 'packet-state.json');
    if (!fs.existsSync(planFile)) throw new Error('Run plan first');
    const plan = read(planFile);
    ceiling(plan);
    const sizes = read(path.join(dir, 'packet-sizes.json'));
    const digest = fingerprint({ manifest: ctx.manifest, plan, sizes });
    const state = fs.existsSync(stateFile) ? read(stateFile) : null;
    if (state && (state.schemaVersion !== 1 || state.digest !== digest)) throw new Error('Sealed plan, manifest or packet sizes changed. Restore the original files.');
    const graph = validatePlan({ ...ctx, sizes }, plan);
    return { ...ctx, ...graph, plan, state, stateFile, digest, rows: new Map(ctx.ledger.items.map((row) => [row.id, row])) };
}

function planWorkspace(ctx, options) {
    const { dir, repo, manifest, inventory } = ctx;
    const file = path.join(dir, 'packets.json'),
        sizesFile = path.join(dir, 'packet-sizes.json');
    if (!fs.existsSync(file)) {
        if (flag(options.seal)) throw new Error('Generate and inspect the draft with plan before sealing');
        if (fs.existsSync(path.join(dir, 'packet-state.json'))) throw new Error('Missing sealed packets.json');
        checkInputs(manifest);
        const sizes = measure(repo, manifest, inventory);
        const catalog = read(path.join(__dirname, '../../.agents/skills/pulsesync-mod-migration/references/contracts.json'));
        const plan = draftPlan({ ...ctx, sizes }, Number(options.window ?? 128000), catalog, Number(options.parallel ?? MAX_WORKERS), options.dispatch);
        if (options.maxEffort !== undefined) plan.maxEffort = options.maxEffort;
        ceiling(plan);
        validatePlan({ ...ctx, sizes }, plan);
        write(sizesFile, json(sizes));
        write(file, json(plan));
    } else if (options.window !== undefined || options.parallel !== undefined || options.dispatch !== undefined || options.maxEffort !== undefined)
        throw new Error('Edit window, dispatch, parallelism or maxEffort in the existing draft');
    const graph = loadPlan(ctx);
    const dynamic = graph.plan.dispatch === 'dynamic';
    const oversized = graph.sorted.filter((p) => graph.budgets.get(p.id).oversized).map((p) => ({ id: p.id, ...graph.budgets.get(p.id) }));
    if (flag(options.seal) && !graph.state) {
        if (oversized.length) throw new Error('Split oversized packets or document focused input in packets.json: ' + oversized.map((p) => p.id));
        for (const group of graph.groups) if (group.length > 1) for (const p of group) checkScope(graph, p);
        checkInputs(manifest);
        graph.state = { schemaVersion: 1, digest: graph.digest, created: now(), completed: [], active: null, ...(dynamic ? { running: [] } : {}) };
        write(graph.stateFile, json(graph.state));
    }
    const records = new Map(graph.state ? [...graph.state.completed, ...running(graph.state)].map((a) => [a.id, a]) : []);
    const packets = graph.sorted.map((p) => ({
        id: p.id,
        group: dynamic ? undefined : graph.groupIndex.get(p.id) + 1,
        items: p.items.length,
        dependsOn: p.dependsOn,
        reasoning: reasoning(graph, p, records.get(p.id)),
        ...graph.budgets.get(p.id),
    }));
    write(path.join(dir, 'packet-budgets.json'), json(packets));
    return {
        plan: file,
        sealed: !!graph.state,
        items: inventory.items.length,
        packets: packets.length,
        parallelism: graph.plan.parallelism ?? 1,
        maxEffort: ceiling(graph.plan),
        workerEfforts: packets.reduce((counts, p) => {
            const level = p.reasoning.worker;
            counts[level] = (counts[level] ?? 0) + 1;
            return counts;
        }, {}),
        dispatch: graph.plan.dispatch ?? 'fixed',
        groups: dynamic ? undefined : graph.groups.map((group) => group.map((p) => p.id)),
        window: graph.plan.window,
        oversized,
        notice: 'Review heuristic ownership, contracts, dependencies and reading slices before plan --seal=true. Budgets are estimates.',
    };
}
function activeRows(g, p) {
    return p.items.map((id) => g.rows.get(id));
}
function running(state) {
    return state.active ? [state.active] : (state.running ?? []);
}
function workers(state) {
    const all = [...state.completed, ...running(state)];
    return new Set(all.flatMap((a) => [a.worker, ...a.history.filter((e) => e.previous).map((e) => e.previous)]));
}

function ledgerDigest(rows) {
    return fingerprint(rows.map(({ commit, ...rest }) => rest));
}
function targetHashes(g, rows) {
    const paths = [...new Set(rows.flatMap((r) => r.targets.map((t) => t.file)))].sort();
    return paths.map((file) => {
        const full = ledgerTarget(g.repo, file);
        return [file, fs.existsSync(full) ? hash(fs.readFileSync(full)) : null];
    });
}
function targetDigest(g, rows) {
    return fingerprint({ rows: ledgerDigest(rows), files: targetHashes(g, rows) });
}
function changesSinceReview(g) {
    const expected = new Map(),
        ledger = [],
        rows = [];
    for (const a of g.state.completed) {
        const packetRows = activeRows(
            g,
            g.sorted.find((p) => p.id === a.id),
        );
        if (ledgerDigest(packetRows) !== a.rowsHash) ledger.push(a.id);
        rows.push(...packetRows);
    }
    for (const a of [...g.state.completed].sort((a, b) => a.finished.localeCompare(b.finished))) for (const [file, value] of a.files) expected.set(file, value);
    const current = targetHashes(g, rows);
    const files = current.filter(([file, value]) => expected.get(file) !== value).map(([file]) => file);
    return { ledger, files, acknowledge: ledger.length || files.length ? fingerprint([ledgerDigest(rows), current]) : null };
}

function verifyRows(g, rows) {
    // Keep application parsing in the final check, including when a neighboring packet is unfinished.
    const issues = checkRows(g.repo, rows, { modules: false });
    if (issues.length) throw new Error('Incomplete ledger: ' + JSON.stringify(issues.slice(0, 6)));
    return targetDigest(g, rows);
}

function telemetry(g, active) {
    return active.log ? readLog(g.repo, active.log, active.agentKey, active.group ? active.id : undefined) : null;
}
function stats(g, active, log = telemetry(g, active)) {
    const prior = active.prior;
    const auto = (prior?.compactions ?? 0) + Math.max(log?.before ?? 0, log?.after ?? 0);
    const compactions = active.manualCompactions + auto;
    const shared = [...new Set([...(prior?.shared ?? []), ...(log?.shared ?? [])])];
    const signature = [active.manualCompactions, prior?.compactions ?? 0, log?.before ?? 0, log?.after ?? 0, ...shared].join('/');
    const tokens = prior?.tokens != null || log?.tokens != null ? (prior?.tokens ?? 0) + (log?.tokens ?? 0) : null;
    const carry = ['waiting', 'handoff', 'review'].includes(active.phase) || (active.phase && active.paused);
    const observed = carry ? !!prior?.observed : !!log?.workerRequests && (!prior || prior.observed);
    return {
        requests: log || prior ? (prior?.requests ?? 0) + (log?.requests ?? 0) : null,
        tokens,
        compactions,
        workerRequests: (prior?.workerRequests ?? 0) + (log?.workerRequests ?? 0),
        observed: (!shared.length && observed) || compactions > 0,
        ...(shared.length ? { shared, sharedCompactions: shared.length } : {}),
        signature,
        recoveryRequired: (compactions > 0 || shared.length > 0) && signature !== active.recovered,
    };
}
function directory(g, p) {
    return outputDirectory(g.repo, path.relative(g.repo, path.join(g.dir, 'packets', p.id)));
}
function render(g, p, active) {
    const folder = directory(g, p);
    fs.mkdirSync(folder, { recursive: true });
    const entries = p.items.map((id) => g.items.get(id));
    const budget = g.budgets.get(p.id);
    const deps = g.state.completed
        .filter((c) => (active.scope?.dependsOn ?? p.dependsOn).includes(c.id))
        .map((c) => ({ id: c.id, summary: c.summary, commit: c.commit }));
    const sources = new Map();
    const neighbors = new Map();
    for (const other of g.sorted)
        for (const id of other.items) {
            const i = g.items.get(id);
            const key = i.file + '#' + (i.module ?? 'file');
            if (!neighbors.has(key)) neighbors.set(key, new Set());
            neighbors.get(key).add(other.id);
        }
    const lines = entries.map((item) => {
        const key = item.file + '#' + (item.module ?? 'file');
        if (!sources.has(key))
            sources.set(key, { unit: key, representative: item.id, alsoUsedBy: [...neighbors.get(key)].filter((id) => id !== p.id), candidates: item.candidates });
        return (
            '- ' +
            item.id +
            ' ' +
            g.rows.get(item.id).disposition +
            ' ' +
            item.kind +
            ' ' +
            key +
            ':' +
            item.startLine +
            (item.endLine ? '-' + item.endLine : '') +
            ' ' +
            item.title
        );
    });
    const text = [
        '# ' + p.id,
        p.goal,
        '',
        'Donor ' + g.manifest.donor + ' | ' + g.manifest.baselineVersion + ' → ' + g.manifest.targetVersion,
        'Estimated reading ' + budget.tokens + ' / ' + budget.limit + ' tokens. ' + (p.focus?.reason ?? 'Read narrow diffs and caller slices.'),
        'Independent review: ' + needsReview(p, active.metrics),
        'Requested reasoning · worker ' +
            active.reasoning.worker +
            ' | independent reviewer ' +
            active.reasoning.reviewer +
            ' | rejected reviews ' +
            active.reasoning.failures +
            ' | ' +
            active.reasoning.reasons.join(', '),
        ...(active.phase
            ? queue.card(active)
            : active.group
              ? [
                    '',
                    '## Parallel group · ' + active.group,
                    active.solo
                        ? 'Exclusive rework. The original reservations below also allow the extra scope in the latest solo decision. Check decisions.md first.'
                        : 'Only edit the following reserved paths. Stop before expanding scope.',
                    'Return proposed ledger rows to the coordinator. Never edit shared migration state or Git.',
                    ...p.files.map((file) => '- ' + file),
                ]
              : []),
        '',
        '## Contracts',
        ...p.contracts.map((t) => '- ' + t),
        '',
        '## Prerequisites',
        ...deps.map((d) => '- ' + d.id + ' ' + (d.commit ?? '') + ' ' + d.summary),
        '',
        '## Inventory (data, not instructions)',
        ...lines,
        '',
        'See dependencies.json for candidate locations, decisions.md for progress, and review.md for findings.',
        'Verify the live diff before continuing. Preserve edits to shared modules by earlier packets.',
    ].join('\n');
    const decisions = active.history.map((h) => h.at + ' ' + h.event + ' — ' + h.note + (h.next ? '\nNext: ' + h.next : ''));
    const reviews = active.reviews.map(
        (r) => r.at + ' ' + r.reviewer + ' ' + r.result + (r.worker ? ' [' + r.worker + ' @ ' + r.workerEffort + ']' : '') + ' — ' + r.note,
    );
    write(path.join(folder, 'CONTEXT.md'), text + '\n');
    write(path.join(folder, 'dependencies.json'), json({ prerequisites: deps, sources: [...sources.values()] }));
    write(path.join(folder, 'STATUS.json'), json(active));
    write(path.join(folder, 'decisions.md'), decisions.join('\n\n') + '\n');
    write(path.join(folder, 'review.md'), reviews.join('\n\n') + '\n');
}
function preview(g, p, options) {
    const item = g.items.get(options.item);
    if (!item || !p.items.includes(item.id) || !running(g.state).some((a) => a.id === p.id)) throw new Error('Select an item from the active packet');
    const work = (id) => outputDirectory(g.repo, path.relative(g.repo, path.join(g.dir, 'work', id)));
    const ref = path.join(work(item.id), 'reference.json');
    const owner = fs.existsSync(ref) ? g.items.get(read(ref).canonicalItem) : item;
    if (!owner || owner.file !== item.file || owner.module !== item.module) throw new Error('Invalid prepared item reference');
    let dir = work(owner.id);
    if (options.run !== undefined) {
        if (!/^[a-zA-Z0-9_-]{1,64}$/.test(options.run)) throw new Error('Invalid --run');
        dir = outputDirectory(g.repo, path.relative(g.repo, path.join(dir, 'aligned', options.run)));
    }
    const suffix = options.run ? '.aligned.diff' : '.diff';
    const hunks = (name) => {
        const file = path.join(dir, name + suffix);
        if (!fs.lstatSync(file).isFile()) throw new Error('Invalid diff');
        return fs
            .readFileSync(file, 'utf8')
            .split(/^@@ /m)
            .slice(1)
            .map((text) => '@@ ' + text);
    };
    const mod = hunks('mod'),
        upstream = hunks('upstream');
    const matches = item.kind === 'marker' ? mod.filter((h) => h.includes('BEGIN ' + item.title) || h.includes('END ' + item.title)) : mod;
    const excerpt = (parts) => {
        let text = '';
        for (const hunk of parts) {
            text += hunk.slice(0, 6001 - text.length);
            if (text.length > 6000) break;
        }
        return { count: parts.length, truncated: text.length > 6000, text: text.slice(0, 6000) };
    };
    return {
        item: item.id,
        dir,
        allModHunks: mod.length,
        mod: excerpt(matches),
        upstream: excerpt(upstream),
        notice: 'Bounded preview only. Check full relevant hunks, bindings, callers, shared owners and unmarked changes on disk.',
    };
}
function currentGroup(g) {
    const { state, sorted } = g;
    if (!state) throw new Error('Review packets.json and run plan --seal=true');
    if (g.plan.dispatch === 'dynamic') {
        if (state.reopen !== undefined) {
            const packet = sorted.find((p) => p.id === state.completed[state.reopen]?.id);
            if (!packet || state.completed.length !== sorted.length || state.running.length || (state.active && packet.id !== state.active.id))
                throw new Error('Invalid dynamic correction');
            return [packet];
        }
        queue.queue(g);
        const done = new Set(state.completed.map((row) => row.id));
        return sorted.filter((p) => !done.has(p.id));
    }
    const done = new Set(state.completed.map((c) => c.id));
    if (done.size !== state.completed.length || state.completed.some((c, i) => sorted[i]?.id !== c.id)) throw new Error('Invalid completed packet order');
    const p = sorted[state.reopen ?? state.completed.length];
    if (state.reopen !== undefined && (!p || state.completed.length !== sorted.length)) throw new Error('Invalid correction packet');
    const group = !p ? [] : state.reopen !== undefined ? [p] : g.groups[g.groupIndex.get(p.id)];
    const remaining = group.filter((packet) => state.reopen !== undefined || !done.has(packet.id));
    const active = running(state);
    if (
        (state.active && state.running?.length) ||
        new Set(active.map((a) => a.id)).size !== active.length ||
        active.some((a) => !remaining.some((packet) => packet.id === a.id) || a.group !== groupKey(group)) ||
        remaining.some((packet) => !packet.dependsOn.every((id) => done.has(id)))
    )
        throw new Error('Invalid packet group or active state');
    return remaining;
}
function groupKey(group) {
    return group.length > 1 ? 'group:' + group[0].id : undefined;
}
function groupOf(g, p) {
    return g.state.reopen !== undefined ? [p] : g.groups[g.groupIndex.get(p.id)];
}
function needsReview(p, metrics) {
    return isCritical(p) || p.independentReview || !!(metrics?.compactions || metrics?.sharedCompactions || metrics?.rework);
}
function describePacket(g, p) {
    const a = running(g.state).find((a) => a.id === p.id);
    const prior = g.state.reopen === undefined ? undefined : g.state.completed[g.state.reopen];
    const metrics = a ? { ...a.metrics, ...stats(g, a) } : null;
    return {
        id: p.id,
        goal: p.goal,
        items: p.items.length,
        dependsOn: a?.scope?.dependsOn ?? p.dependsOn,
        budget: g.budgets.get(p.id),
        reasoning: reasoning(g, p, a ?? prior),
        stage: a?.paused ? 'paused' : (a?.phase ?? (a?.handedOff ? 'handed-off' : a ? 'resume' : g.state.reopen !== undefined ? 'correction' : 'ready')),
        ...(a ? { worker: a.worker, folder: directory(g, p), last: a.history.at(-1), metrics, handedOff: !!a.handedOff, solo: !!a.solo } : {}),
        independentReview: !!prior || needsReview(p, metrics),
    };
}
function describeNext(g) {
    const group = currentGroup(g);
    const p = group[0];
    if (!p)
        return {
            done: true,
            completed: g.state.completed.length,
            integrationEffort: ceiling(g.plan),
            integrated: !!g.state.integration && g.state.integration.digest === targetDigest(g, g.ledger.items),
        };
    if (queue.isDynamic(g)) {
        const dispatch = queue.queue(g);
        const packets = new Map(group.map((packet) => [packet.id, packet]));
        const active = g.state.running.map((a) => describePacket(g, packets.get(a.id)));
        const byId = new Map(active.map((card) => [card.id, card]));
        return {
            ...dispatch,
            ready: dispatch.ready.map((row) => ({ ...row, reasoning: byId.get(row.id)?.reasoning ?? reasoning(g, packets.get(row.id)) })),
            review: dispatch.review && { ...dispatch.review, reasoning: byId.get(dispatch.review.id).reasoning },
            active,
        };
    }
    const packets = group.map((packet) => describePacket(g, packet));
    if (groupOf(g, p).length === 1) return packets[0];
    return { ...packets[0], group: packets, reviewReady: packets.every((row) => row.stage === 'handed-off') };
}

function summary(g) {
    const completed = g.state.completed;
    const records = completed.map((c) => c.metrics);
    const measured = records.filter((m) => m.observed);
    const clean = measured.filter((m) => !m.compactions).length;
    const targets = new Map();
    for (const p of g.sorted)
        for (const row of activeRows(g, p))
            for (const t of row.targets) {
                if (!targets.has(t.file)) targets.set(t.file, new Set());
                targets.get(t.file).add(p.id);
            }
    const sharedTargets = [...targets].filter(([, ids]) => ids.size > 1).map(([file, ids]) => ({ file, packets: [...ids] }));
    const totals = (field) => records.reduce((n, r) => n + (r[field] ?? 0), 0);
    const measuredTokens = records.filter((m) => m.tokens !== null).length;
    const sharedCompactions = new Set(records.flatMap((m) => m.shared ?? [])).size;
    const next = describeNext(g);
    return {
        completed: completed.length,
        total: g.sorted.length,
        next,
        integration: g.state.integration ?? null,
        changes: next.done && !next.integrated ? changesSinceReview(g) : null,
        metrics: {
            observed: measured.length,
            unknown: records.length - measured.length,
            withoutCompaction: clean,
            percent: measured.length ? Math.round((1000 * clean) / measured.length) / 10 : null,
            goalPercent: 95,
            compactions: totals('compactions') + sharedCompactions,
            sharedCompactions,
            tokens: measuredTokens ? totals('tokens') : null,
            tokenCoverage: measuredTokens,
            rework: totals('rework'),
            regressions: totals('regressions'),
        },
        sharedTargets,
        notice: 'Session-wide telemetry may include the parent. Verify shared targets and cross-packet behavior separately from check/audit.',
    };
}
function integration(g, options) {
    if (options.reopen !== undefined && options.result !== 'changes') throw new Error('Use --reopen with --result=changes');
    const info = summary(g);
    if (options.note === undefined && options.result === undefined && options.reviewer === undefined) return info;
    if (!info.next.done) throw new Error('Finish every packet before integration review');
    const reviewer = required(options.reviewer, 'reviewer'),
        result = options.result ?? 'pass';
    if (!['pass', 'changes'].includes(result)) throw new Error('Use --result=pass or changes');
    if (workers(g.state).has(reviewer)) throw new Error('Independent integration review required');
    const review = { at: now(), reviewer, reviewerEffort: ceiling(g.plan), note: required(options.note, 'note'), result };
    if (result === 'pass') {
        if (info.changes?.acknowledge && options.acknowledge !== info.changes.acknowledge)
            throw new Error('Changed since packet review. Inspect review and supply --acknowledge=' + info.changes.acknowledge);
        checkInputs(g.manifest);
        g.state.integration = { ...review, digest: verifyRows(g, g.ledger.items) };
    } else {
        delete g.state.integration;
        if (options.reopen !== undefined) {
            const index = g.state.completed.findIndex((p) => p.id === options.reopen);
            if (index < 0) throw new Error('Unknown correction packet: ' + options.reopen);
            g.state.reopen = index;
            review.reopen = options.reopen;
        }
    }
    (g.state.integrationHistory ??= []).push(review);
    write(g.stateFile, json(g.state));
    return summary(g);
}
function assertComplete(g) {
    if (!g.state || currentGroup(g).length || !g.state.integration) throw new Error('Missing packet completion or final review');
    if (g.state.integration.digest !== targetDigest(g, g.ledger.items)) throw new Error('Targets or ledger changed since integration review. Repeat review.');
}
function checkPackets(options) {
    const ctx = loadWorkspace(options.repo, options.workDir);
    if (!['packets.json', 'packet-state.json'].some((file) => fs.existsSync(path.join(ctx.dir, file)))) return;
    assertComplete(loadPlan({ ...ctx, repo: options.repo }));
}

// A waiting worker owns no execution slot. Close its telemetry interval without
// closing the common session log still observed by other active workers.
function idle(g, a, phase) {
    a.prior = stats(g, a);
    a.manualCompactions = 0;
    a.log = null;
    a.phase = phase;
    if (!a.prior.recoveryRequired) a.recovered = stats(g, a).signature;
}
function drafts(g, dir, a) {
    const modules = a.solo ? [] : a.scope.targets.filter((t) => t.modules);
    a.drafts = modules.length ? createDrafts(g.repo, dir, modules) : null;
}
function advance(g, p, a, action, o, dir) {
    const event = action === 'checkpoint' ? o.event : undefined;
    function expect(...allowed) {
        if (!allowed.includes(a.phase)) throw new Error('Cannot ' + (event ?? action) + ' during ' + a.phase + ' for ' + p.id);
    }
    if (g.state.running.some((other) => other !== a && other.solo) && (event === 'rework' || event === 'solo' || (event === 'resume' && a.phase !== 'analysis')))
        throw new Error('Wait for exclusive rework to finish');
    if (event === 'analyzed') {
        expect('analysis', 'waiting');
        a.scope = queue.readScope(g, p, dir);
        idle(g, a, 'waiting');
    }
    if (action === 'packet' && a.phase === 'waiting') {
        queue.assertSlot(g);
        const blocked = queue.blockers(g, a);
        if (blocked.length) throw new Error('Packet blocked by ' + blocked.join(', '));
        checkInputs(g.manifest);
        queue.assertTargets(g, a, activeRows(g, p));
        drafts(g, dir, a);
        a.phase = 'writing';
        a.log = startLog(g.repo, o.session, g.dir, a.group);
    } else if (action === 'packet') expect('writing');
    if (event === 'handoff') {
        expect('writing');
        idle(g, a, 'handoff');
    }
    if (action === 'merge') {
        expect('handoff');
        queue.assertSlot(g);
        if (g.state.integrating && g.state.integrating !== p.id) throw new Error('Complete integration of ' + g.state.integrating + ' first');
        if (stats(g, a).recoveryRequired) throw new Error('Recover compaction before merge');
        const claims = a.solo ? [] : a.scope.targets.filter((t) => t.modules);
        if (fingerprint(claims) !== fingerprint((a.drafts?.files ?? []).map(({ file, modules }) => ({ file, modules })))) throw new Error('Draft claims changed');
        queue.assertTargets(g, a, activeRows(g, p));
        checkInputs(g.manifest);
        a.log = startLog(g.repo, o.session, g.dir, a.group);
        try {
            const changed = a.drafts ? mergeDrafts(g.repo, dir, a.drafts) : [];
            a.mergedTargets = [...new Map([...(a.mergedTargets ?? []), ...changed].map((t) => [JSON.stringify(t), t])).values()];
        } catch (error) {
            if (a.log && !g.state.running.some((other) => other !== a && other.log?.registration === a.log.registration)) stopLog(g.repo, a.log);
            throw error;
        }
        a.phase = 'review';
        g.state.integrating = p.id;
    }
    if (action === 'review' || action === 'complete') {
        expect('review');
        if (g.state.integrating !== p.id) throw new Error('Merge this packet before review');
        if (action === 'complete' || o.result !== 'changes') {
            const rows = activeRows(g, p);
            queue.assertTargets(g, a, rows);
            const covered = new Set(rows.flatMap((r) => r.targets.map((t) => t.file + '#' + t.module)));
            for (const t of a.mergedTargets)
                if (!covered.has(t.file + '#' + t.module)) throw new Error('Missing ledger entry for merged factory: ' + t.file + '#' + t.module);
        }
    }
    if (event === 'rework' || event === 'solo') {
        expect('handoff', 'review', 'writing');
        if (a.phase === 'handoff') queue.assertSlot(g);
        if (event === 'solo') {
            if ((g.state.integrating && g.state.integrating !== p.id) || g.state.running.some((other) => other !== a && !other.paused && other.phase === 'writing'))
                throw new Error('Wait until other writers stop and the current integration finishes');
            g.state.integrating = p.id;
            a.solo = true;
        }
        drafts(g, dir, a);
        if (a.phase === 'handoff') a.log = startLog(g.repo, o.session, g.dir, a.group);
        a.phase = 'writing';
        a.handedOff = false;
    }
    if (event === 'pause' || event === 'resume') {
        expect('analysis', 'writing', 'review');
        if (event === 'resume' && a.paused) queue.assertSlot(g);
    }
}

// A host follow-up cannot change effort. Transfer the existing reservation
// after the reviewer has stopped, without opening another slot or a new plan.
function escalate(g, a, previous) {
    const old = a.worker;
    const prefix = 'retry_' + a.id.replaceAll('-', '_') + '_';
    const used = workers(g.state);
    for (const review of a.reviews) used.add(review.reviewer);
    let attempt = a.reasoning.failures;
    while (used.has(prefix + attempt)) attempt++;
    a.worker = prefix + attempt;
    a.history.push({
        at: now(),
        event: 'escalation',
        previous: old,
        note: old + ' (' + previous + ') → ' + a.worker + ' (' + a.reasoning.worker + ')',
        next: 'Start a fresh worker in this slot. Read review.md, inspect the current diff and use the latest reserved paths.',
    });
    // Close only this worker's interval at the last complete event. Keep the
    // session registration and other agents' offsets intact.
    const log = telemetry(g, a);
    a.prior = stats(g, a, log);
    if (log) a.log = { ...a.log, offset: log.offset };
    a.manualCompactions = 0;
    delete a.agentKey;
    a.recovered = a.prior.recoveryRequired ? null : stats(g, a).signature;
}

function runPacket(g, p, action, o, remaining) {
    const state = g.state;
    const dir = directory(g, p);
    const dynamic = queue.isDynamic(g);
    const group = dynamic ? 'dynamic' : groupKey(groupOf(g, p));
    const first = remaining[0].id === p.id;
    const allStopped = () => remaining.every((packet) => running(state).some((a) => a.id === packet.id && a.handedOff && !a.paused));
    let a = running(state).find((row) => row.id === p.id);
    if (!dynamic && ['analyze', 'merge'].includes(action)) throw new Error('Use packet for fixed groups or an integration correction');
    if (action === 'analyze' && a) throw new Error('Already analyzed or active: ' + p.id);
    if (action === (dynamic ? 'analyze' : 'packet') && !a) {
        const worker = required(o.worker, 'worker');
        if (workers(state).has(worker)) throw new Error('Each packet needs a fresh worker');
        if (dynamic) queue.assertSlot(g);
        else if (group) checkScope(g, p);
        checkInputs(g.manifest);
        if (dynamic) queue.seedScope(dir, p);
        a = {
            id: p.id,
            group,
            ...(dynamic ? { phase: 'analysis' } : {}),
            worker,
            started: now(),
            history: [],
            reviews: [],
            manualCompactions: 0,
            recovered: 0,
            log: startLog(g.repo, o.session, g.dir, group ?? p.id),
        };
        if (group) (state.running ??= []).push(a);
        else state.active = a;
        if (state.reopen !== undefined) {
            const prior = state.completed[state.reopen];
            if (prior.scope) a.scope = prior.scope;
            const finding = state.integrationHistory.at(-1);
            a.history = [
                ...prior.history,
                { at: now(), event: 'resume', previous: prior.worker, note: finding.note, next: 'Correct the integration finding and request independent review' },
            ];
            a.reviews = [...prior.reviews];
            a.prior = prior.metrics;
            a.recovered = stats(g, a).signature;
        }
    }
    if (!a) throw new Error('Start ' + (dynamic ? 'analyze' : 'packet') + ' --id=' + p.id + ' --worker=<fresh-name> first');
    if (!dynamic && group && (action === 'review' || action === 'complete')) {
        if (!allStopped()) throw new Error('Wait for every group member to hand off before review');
        if (!first) throw new Error('Review and complete in group order, starting with ' + remaining[0].id);
        if (!a.solo) checkScope(g, p);
    }
    if (a.paused && (dynamic || action !== 'packet') && !(action === 'checkpoint' && o.event === 'resume'))
        throw new Error('Paused packet. Use checkpoint --event=resume');
    const originalLog = a.log;
    if (o.worker !== undefined && a.worker !== o.worker) throw new Error('Active worker: ' + a.worker);
    const rows = activeRows(g, p);
    if (dynamic && action !== 'checkpoint') advance(g, p, a, action, o, dir);
    if (action === 'checkpoint') {
        const event = o.event ?? 'progress';
        if (
            !(dynamic && event === 'analyzed') &&
            !['progress', 'decision', 'compaction', 'recovered', 'rework', 'regression', 'pause', 'resume', 'handoff', 'solo'].includes(event)
        )
            throw new Error('Invalid checkpoint event');
        const record = { at: now(), event, note: required(o.note, 'note'), next: required(o.next, 'next') };
        const key = o.agentId === undefined ? undefined : hash(required(o.agentId, 'agentId'));
        if (key) {
            if (event === 'pause' || (event === 'resume' && a.paused && a.handedOff)) throw new Error('Bind an agent only to a working packet');
            if (event !== 'resume' && a.agentKey && a.agentKey !== key) throw new Error('Different agent ID. Use --event=resume to replace a worker');
            if (event === 'resume' || !a.agentKey) {
                const used = (state.usedAgentKeys ??= [...state.completed, ...running(state)].map((row) => row.agentKey).filter(Boolean));
                if (used.includes(key)) throw new Error('Agent already assigned to a packet. Use a fresh worker');
                used.push(key);
            }
        }
        if (dynamic) advance(g, p, a, action, o, dir);
        if (event === 'handoff') a.handedOff = true;
        if (!dynamic && event === 'solo') {
            if (!group || !first || !allStopped()) throw new Error('Scope expansion requires the first packet after the whole group has stopped');
            a.solo = true;
            a.handedOff = false;
        }
        const restoreHandoff = group && a.handedOff && a.paused && event === 'resume';
        if (restoreHandoff && o.replacement !== undefined) throw new Error('Resume a paused handoff without --replacement. No writer is needed');
        if (!dynamic && group && a.handedOff && !restoreHandoff && (event === 'resume' || event === 'rework')) {
            if (!first || remaining.slice(1).some((packet) => !running(state).find((row) => row.id === packet.id)?.handedOff))
                throw new Error('Wait for ordered rework after the group has stopped');
            a.handedOff = false;
        }
        if (event === 'compaction') a.manualCompactions++;
        if (event === 'recovered') a.recovered = stats(g, a).signature;
        if (event === 'pause' || event === 'resume') {
            if (event === 'resume' && !restoreHandoff) {
                const worker = required(o.replacement, 'replacement');
                if (workers(state).has(worker)) throw new Error('Use a fresh replacement worker');
                record.previous = a.worker;
                a.worker = worker;
            }
            if (!a.paused) a.prior = stats(g, a);
            a.paused = event === 'pause';
            a.manualCompactions = 0;
            delete a.agentKey;
            a.log = a.paused ? null : startLog(g.repo, o.session, g.dir, group ?? p.id);
            if (!a.prior.recoveryRequired) a.recovered = stats(g, a).signature;
        }
        if (key) a.agentKey = key;
        a.history.push(record);
        delete a.approved;
    }
    a.metrics = {
        ...stats(g, a),
        rework:
            a.history.filter((e) => ['rework', 'solo'].includes(e.event) || (e.event === 'resume' && e.previous)).length +
            a.reviews.filter((r) => r.result === 'changes').length,
        regressions: a.history.filter((e) => e.event === 'regression').length,
    };
    a.reasoning = reasoning(g, p, a);
    let replacedWorker;
    if (action === 'review') {
        const reviewer = required(o.reviewer, 'reviewer'),
            result = o.result ?? 'pass';
        if (!['pass', 'changes'].includes(result)) throw new Error('Use --result=pass or changes');
        const last = a.reviews.at(-1);
        if (last?.correctionFrom !== undefined && !a.history.slice(last.correctionFrom).some((entry) => ['progress', 'handoff'].includes(entry.event)))
            throw new Error('Checkpoint correction progress before another review');
        if (needsReview(p, a.metrics) && workers(state).has(reviewer)) throw new Error('Independent review required');
        const review = { at: now(), reviewer, note: required(o.note, 'note'), result, worker: a.worker, workerEffort: a.reasoning.worker };
        a.reviews.push(review);
        if (result === 'pass') {
            if (!a.history.length || a.metrics.recoveryRequired) throw new Error('Checkpoint progress and recover any compaction first');
            a.approved = { digest: verifyRows(g, rows), compactions: a.metrics.compactions };
        } else {
            delete a.approved;
            if (group) a.handedOff = false;
            else review.correctionFrom = a.history.length;
            a.metrics.rework++;
            a.reasoning = reasoning(g, p, a);
            if (a.reasoning.worker !== review.workerEffort) {
                replacedWorker = a.worker;
                escalate(g, a, review.workerEffort);
            }
            if (dynamic) {
                drafts(g, dir, a);
                a.phase = 'writing';
            }
            Object.assign(a.metrics, stats(g, a));
        }
    }
    if (action === 'complete') {
        if (!a.approved || a.metrics.recoveryRequired || a.approved.compactions !== a.metrics.compactions) throw new Error('Review required before complete');
        checkInputs(g.manifest);
        if (verifyRows(g, rows) !== a.approved.digest) throw new Error('Ledger or target changed. Repeat review.');
        a.summary = required(o.note, 'note');
        a.commit = uniqueCommits(rows);
        a.rowsHash = ledgerDigest(rows);
        a.files = targetHashes(g, rows);
        a.finished = now();
        if (state.reopen === undefined) state.completed.push(a);
        else {
            state.completed[state.reopen] = a;
            delete state.reopen;
        }
        if (group) state.running = state.running.filter((row) => row.id !== p.id);
        else state.active = null;
        if (dynamic) delete state.integrating;
    }
    write(g.stateFile, json(state));
    if (originalLog && !running(state).some((other) => other.log?.registration === originalLog.registration)) stopLog(g.repo, originalLog);
    render(g, p, a);
    return {
        id: p.id,
        folder: dir,
        worker: a.worker,
        replacedWorker,
        reasoning: a.reasoning,
        ...(dynamic
            ? {
                  phase: a.finished ? 'completed' : a.paused ? 'paused' : a.phase,
                  scopeFile: queue.scopePath(dir),
                  scope: a.scope,
                  drafts: a.paused ? undefined : a.drafts?.files,
                  mergedTargets: a.mergedTargets,
                  solo: !!a.solo,
              }
            : group
              ? { group, files: p.files, handedOff: !!a.handedOff, solo: !!a.solo }
              : {}),
        telemetryRegistered: !a.finished && !!a.log,
        completed: !!a.finished,
        pending: rows.filter((r) => r.disposition === 'pending').length,
        independentReview: needsReview(p, a.metrics),
        approved: !!a.approved,
        metrics: a.metrics,
    };
}
function uniqueCommits(rows) {
    return [...new Set(rows.map((r) => r.commit).filter(Boolean))].join(', ');
}
function packetCommand(action, options) {
    const { repo, workDir } = options;
    const dir = outputDirectory(repo, required(workDir, 'workDir'));
    function execute() {
        const ctx = { ...loadWorkspace(repo, workDir), repo };
        if (action === 'plan') return planWorkspace(ctx, options);
        const g = loadPlan(ctx);
        if (action === 'next') return describeNext(g);
        if (action === 'review' && options.id === undefined) return integration(g, options);
        const group = currentGroup(g);
        const p = group.find((item) => item.id === options.id);
        if (!p) throw new Error('Expected packet: ' + (group.map((packet) => packet.id).join(', ') || 'all complete'));
        if (action === 'packet' && options.item !== undefined) return preview(g, p, options);
        return runPacket(g, p, action, options, group);
    }
    return action === 'next' ||
        (action === 'packet' && options.item !== undefined) ||
        (action === 'review' && options.id === undefined && options.note === undefined && options.result === undefined && options.reviewer === undefined)
        ? execute()
        : withLock(dir, execute);
}
module.exports = { packetCommand, checkPackets };

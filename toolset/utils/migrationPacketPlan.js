const { gitFiles } = require('./migrationSectors.js');
const { MAX_WORKERS, suggestedFiles, schedule } = require('./migrationPacketGroups.js');

// Ordered hints only. A maintainer can move any ID before sealing the plan.
const features = [
    ['desktop-bridge', /desktop(bridge|ipc|payload|policy)|preload|^main\/(index|events)\./i],
    ['runtime-bootstrap', /rumscript|bootstrap|runtime loader|webhost loader/i],
    ['cast', /(?<!broad)cast(?!er|ing)|yandex.?station|station speaker|stationnames|findlocalstation|stationtext|register player-bar rerender/i],
    ['ynison-persistence', /local (playback|player|state|persistence|restor)|persist.*ynison|ynison.*(persist|snapshot|restor)|silent queue|remote state isolated/i],
    ['ynison-connection', /ynison|remote.?device|remote playback|account and subscription/i],
    ['lyrics-native-overrides', /override.*lyric|lyric.*override|addon.*lyric/i],
    ['lyrics-providers', /lyrics?|lrclib|musixmatch|karaoke/i],
    ['download-actions', /download|ffmpeg|save.?track/i],
    ['listening-room', /listening.?room|room (role|text|status)/i],
    ['audio-quality', /bitrate|quality|codec|lossless/i],
    ['audio-graph', /audio.?graph|wasapi|crossfade|analyser|r128/i],
    ['wave-renderer', /shader|wave.*(animation|worker|cover)|animation.*wave/i],
    ['wave-layout', /wave|vibe/i],
    ['playlist-import', /import.*playlist|playlist.*import|upload/i],
    ['experiments', /experiment/i],
    ['addon-host', /webhost|addon|slot/i],
    ['settings', /setting|title.?bar|preference/i],
    ['resources', /resource|metadata|replacement|substitut|track model|album model|artist model/i],
    ['translations', /translations|dictionary/i],
];
const desktopAreas = [
    ['network', /cookies|cors|hostname|certificate|safere.?direct|authdiagnostics|headersreceived/i],
    ['lifecycle', /suspension|singleinstance|\/window|window(lifecycle|ready|session)|backgroundtasks|deeplink|externallink|loadurl|loader/i],
    ['shell', /menu|taskbar|tray|iconic|globalshortcuts|supportchat|savepng/i],
    ['updates', /update|installer|releasenotes|devreload/i],
    ['audio', /audio|loudness|playeractions/i],
    ['diagnostics', /error|logger|metrics|crash|exception/i],
    ['identity', /deviceid|deviceinfo|storage|state|store|config/i],
    ['locale', /i18n|theme|date/i],
];
const prerequisites = {
    'runtime-bootstrap': ['desktop-bridge'],
    'ynison-connection': ['ynison-persistence'],
    'lyrics-native-overrides': ['lyrics-providers'],
    cast: ['ynison-connection'],
    'listening-room': ['ynison-connection'],
    'audio-quality': ['audio-graph'],
    'wave-layout': ['wave-renderer'],
};
const shared = ['desktop-bridge', 'runtime-bootstrap'];
const validId = (id) => typeof id === 'string' && /^[a-z][a-z0-9-]{0,62}$/.test(id) && !/^(con|prn|aux|nul|com\d|lpt\d)$/.test(id);
const groupName = (s) =>
    s
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .slice(0, 40);
const unique = (values) => [...new Set(values)];

function groupItem(item, sector) {
    const main = item.file.startsWith('main/');
    if (!main && item.kind === 'file-review' && !/bootstrap|rumscript/i.test(item.file)) return 'review-' + (/\.css$/.test(item.file) ? 'css' : 'renderer');
    const hint = main || item.kind === 'file-review' ? item.file : item.title;
    const match = features.find(([, pattern]) => pattern.test(hint));
    if (match) return match[0];
    if (main) return 'main-' + (desktopAreas.find(([, pattern]) => pattern.test(item.file))?.[0] ?? groupName(item.file.split('/')[2]?.split('.')[0] ?? 'entry'));
    if (item.kind === 'unmarked-module') return 'unmarked';
    return 'inspect-' + groupName(sector);
}

function measure(repo, manifest, inventory) {
    const files = new Map(gitFiles(repo, manifest.donor).map(({ file, bytes }) => [file, bytes]));
    const lines = new Map();
    const sizes = {};
    for (const item of inventory.items) {
        const bytes = files.get(item.file);
        if (!bytes && item.kind !== 'removed-file') throw new Error('Missing donor file ' + item.file);
        if (item.kind === 'marker') {
            if (!lines.has(item.file)) lines.set(item.file, bytes.toString('utf8').split('\n'));
            const body = lines.get(item.file);
            const excerpt = body.slice(Math.max(0, item.startLine - 4), item.endLine + 3).join('\n');
            sizes[item.id] = { bytes: Buffer.byteLength(excerpt), start: item.startLine, end: item.endLine };
        } else {
            // Complete-file work is diff-led. Never put the entire file in a worker prompt.
            sizes[item.id] = { bytes: bytes?.length ?? 0, inspect: true };
        }
    }
    return sizes;
}

// Three focused views, ~4 bytes/token plus navigation. Full files need an explicit
// diff review; reserve a reading slice per such item and disclose the raw volume.
function estimate(packet, items, sizes, window) {
    let sourceBytes = 0,
        reviewBytes = 0,
        slices = 0;
    const ranges = new Map();
    for (const id of packet.items) {
        const size = sizes[id],
            item = items.get(id);
        if (size.inspect) {
            reviewBytes += size.bytes;
            slices += Math.max(500, Math.min(6000, Math.ceil(size.bytes / 4)));
            continue;
        }
        const previous = ranges.get(item.file) ?? [];
        previous.push(size);
        ranges.set(item.file, previous);
    }
    for (const group of ranges.values()) {
        let end = 0;
        for (const row of group.sort((a, b) => a.start - b.start || b.end - a.end)) {
            if (row.end > end) sourceBytes += row.bytes;
            end = Math.max(row.end, end);
        }
    }
    const estimated = Math.ceil((3 * sourceBytes) / 4) + slices + packet.items.length * 80;
    const tokens = packet.focus?.tokens ?? estimated;
    const limit = Math.floor(window * 0.35);
    return { estimated, tokens, limit, oversized: tokens > limit, sourceBytes, reviewBytes };
}

function draftPlan(ctx, window, catalog, parallelism = MAX_WORKERS, dispatch = 'dynamic') {
    const sectors = new Map(ctx.ledger.items.map((row) => [row.id, row.sector]));
    const groups = new Map();
    for (const item of ctx.inventory.items) {
        const key = groupItem(item, sectors.get(item.id));
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(item.id);
    }
    const packets = [];
    const owners = new Map();
    const items = new Map(ctx.inventory.items.map((item) => [item.id, item]));
    for (const [name, ids] of groups) {
        const rows = [];
        // Only batch unresolved inspection work. Never arbitrarily bisect a known feature.
        const inspect = /^(review-|inspect-|unmarked)/.test(name);
        for (const id of ids) {
            let row = rows.at(-1);
            if (!row || (inspect && estimate({ items: [...row.items, id] }, items, ctx.sizes, window).oversized)) {
                const key = inspect ? name + '-' + (rows.length + 1) : name;
                const fallback = inspect ? 'Identify unclassified changes or review full-file deltas, preserving earlier features' : name;
                row = {
                    id: key,
                    goal: catalog[name]?.goal ?? fallback,
                    items: [],
                    dependsOn: [],
                    contracts: catalog[name]?.rules ?? [],
                    independentReview: !!catalog[name]?.risk || inspect,
                };
                rows.push(row);
            }
            row.items.push(id);
            if (items.get(id).kind !== 'file-review') {
                const file = items.get(id).file;
                if (!owners.has(file)) owners.set(file, new Set());
                owners.get(file).add(row.id);
            }
        }
        packets.push(...rows);
    }
    const names = new Set(packets.map((p) => p.id));
    const rows = new Map(ctx.ledger.items.map((row) => [row.id, row]));
    for (const p of packets) {
        p.files = suggestedFiles(p, items, rows);
        if (dispatch === 'fixed') p.scopeVerified = false;
        const deps = [...(prerequisites[p.id] ?? [])];
        if (!shared.includes(p.id)) deps.push(...shared);
        if (p.id.startsWith('review-')) for (const id of p.items) deps.push(...(owners.get(items.get(id).file) ?? []));
        p.dependsOn = unique(deps.filter((d) => d !== p.id && names.has(d)));
    }
    return { schemaVersion: 1, inventorySha256: ctx.manifest.inventorySha256, window, parallelism, dispatch, packets };
}

function validatePlan(ctx, plan) {
    if (plan.schemaVersion !== 1 || plan.inventorySha256 !== ctx.manifest.inventorySha256 || !Array.isArray(plan.packets))
        throw new Error('Invalid packets.json or inventory mismatch');
    if (!Number.isSafeInteger(plan.window) || plan.window < 1000) throw new Error('Invalid context window');
    const items = new Map(ctx.inventory.items.map((i) => [i.id, i]));
    const seen = new Set(),
        byId = new Map(),
        budgets = new Map();
    for (const p of plan.packets) {
        if (!validId(p.id) || byId.has(p.id)) throw new Error('Invalid or duplicate packet ID: ' + p.id);
        if (
            typeof p.goal !== 'string' ||
            !p.goal.trim() ||
            !Array.isArray(p.items) ||
            !p.items.length ||
            !Array.isArray(p.dependsOn) ||
            !Array.isArray(p.contracts) ||
            !p.contracts.every((t) => typeof t === 'string' && t.trim()) ||
            typeof p.independentReview !== 'boolean'
        )
            throw new Error('Invalid packet: ' + p.id);
        if (p.focus !== undefined && (!Number.isSafeInteger(p.focus?.tokens) || p.focus.tokens < 1 || typeof p.focus.reason !== 'string' || !p.focus.reason.trim()))
            throw new Error('Invalid focus for ' + p.id);
        for (const id of p.items) {
            if (!items.has(id) || seen.has(id)) throw new Error('Unknown or duplicate packet item: ' + id);
            seen.add(id);
        }
        byId.set(p.id, p);
        budgets.set(p.id, estimate(p, items, ctx.sizes, plan.window));
    }
    if (seen.size !== items.size) throw new Error('Missing packet items: ' + [...items.keys()].filter((id) => !seen.has(id)).slice(0, 10));
    const sorted = [],
        done = new Set(),
        visiting = new Set();
    function visit(id) {
        if (done.has(id)) return;
        const row = byId.get(id);
        if (!row) throw new Error('Unknown dependency: ' + id);
        if (visiting.has(id)) throw new Error('Dependency cycle: ' + id);
        visiting.add(id);
        for (const dep of row.dependsOn) visit(dep);
        visiting.delete(id);
        done.add(id);
        sorted.push(row);
    }
    // Keep platform foundations first and defer broad overlapping file reviews.
    for (const id of shared) if (byId.has(id)) visit(id);
    for (const p of plan.packets.filter((p) => p.id.startsWith('main-'))) visit(p.id);
    for (const p of plan.packets.filter((p) => !p.id.startsWith('review-'))) visit(p.id);
    for (const p of plan.packets) visit(p.id);
    return { ...schedule(sorted, plan, items), budgets, items };
}

module.exports = { measure, draftPlan, validatePlan };

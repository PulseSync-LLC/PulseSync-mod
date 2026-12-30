const fs = require('node:fs');
const path = require('node:path');
const { ledgerTarget } = require('./migrationSectors.js');

const MAX_WORKERS = 5;

function suggestedFiles(p, items, rows) {
    const files = new Set();
    for (const id of p.items) {
        const item = items.get(id);
        files.add('src/' + item.file);
        for (const c of item.candidates ?? []) files.add('src/' + c.file);
        for (const t of rows?.get(id)?.targets ?? []) files.add(t.file);
    }
    return [...files].sort();
}

// A reservation covers the entire file, even when two packets address different
// webpack factories. Use the same conservative spelling on every platform.
function fileKey(file) {
    if (
        typeof file !== 'string' ||
        !/^(src|webModules)\//.test(file) ||
        file.split('/').some((part) => !part || /[. ]$|[\\<>:"|?*\x00-\x1f]|^(?:con|prn|aux|nul|com\d|lpt\d)(?:\.|$)/i.test(part))
    )
        throw new Error('Expected an exact repository file under src/ or webModules/: ' + file);
    return file.normalize('NFC').toLowerCase();
}

function checkScope(g, p) {
    const reserved = new Set(p.files.map(fileKey));
    for (const file of suggestedFiles(p, g.items, g.rows)) if (!reserved.has(fileKey(file))) throw new Error('Target outside reserved files for ' + p.id + ': ' + file);
    checkPaths(g.repo, p.files);
}
function checkPaths(repo, files) {
    for (const file of files) {
        fileKey(file);
        const root = path.resolve(repo);
        const full = ledgerTarget(root, file);
        for (let at = full; at !== root; at = path.dirname(at)) {
            const stat = fs.lstatSync(at, { throwIfNoEntry: false });
            if (stat && (stat.isSymbolicLink() || (at === full ? !stat.isFile() || stat.nlink !== 1 : !stat.isDirectory())))
                throw new Error('Unsafe parallel path: ' + file);
        }
    }
}

function schedule(sorted, plan, items) {
    // Missing parallelism means a legacy plan. Its sealed order must not change.
    const limit = plan.parallelism === undefined ? 1 : plan.parallelism;
    if (!Number.isInteger(limit) || limit < 1 || limit > MAX_WORKERS) throw new Error('parallelism must be between 1 and ' + MAX_WORKERS);
    if (plan.dispatch !== undefined && !['dynamic', 'fixed'].includes(plan.dispatch)) throw new Error('Unknown dispatch mode');
    if (plan.dispatch === 'dynamic' && plan.parallelism === undefined) throw new Error('Specify parallelism for dynamic dispatch');
    const groups = [],
        groupIndex = new Map(),
        lastUse = new Map();
    let floor = 0;
    for (const p of sorted) {
        if (p.scopeVerified !== undefined && typeof p.scopeVerified !== 'boolean') throw new Error('Invalid scopeVerified for ' + p.id);
        if (p.files !== undefined && !Array.isArray(p.files)) throw new Error('Invalid files for ' + p.id);
        const keys = new Set((p.files ?? []).map(fileKey));
        if (p.scopeVerified)
            for (const file of suggestedFiles(p, items)) if (!keys.has(fileKey(file))) throw new Error('Missing source or candidate for ' + p.id + ': ' + file);
        let index = floor;
        if (plan.dispatch === 'dynamic' || !p.scopeVerified || limit === 1) {
            index = groups.length;
            floor = index + 1;
        } else {
            // Preserve the order of every pair with a common file, even when
            // the earlier owner is waiting for a different prerequisite.
            for (const dep of p.dependsOn) index = Math.max(index, groupIndex.get(dep) + 1);
            for (const key of keys) index = Math.max(index, (lastUse.get(key) ?? -1) + 1);
            while (groups[index]?.length >= limit) index++;
        }
        (groups[index] ??= []).push(p);
        groupIndex.set(p.id, index);
        for (const key of keys) lastUse.set(key, index);
    }
    return { groups, groupIndex, sorted: groups.flat() };
}

module.exports = { MAX_WORKERS, suggestedFiles, schedule, checkScope, checkPaths, fileKey };

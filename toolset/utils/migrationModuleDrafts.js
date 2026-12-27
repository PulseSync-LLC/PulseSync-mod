const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { isDeepStrictEqual } = require('node:util');
const { isUtf8 } = require('node:buffer');
const { Script } = require('node:vm');
const parser = require('@babel/parser');

const hash = (bytes) => crypto.createHash('sha256').update(bytes).digest('hex');
const unsafePart = (part) => !part || /[. ]$|[\\<>:"|?*\x00-\x1f]|^(?:con|prn|aux|nul|com\d|lpt\d)(?:\.|$)/i.test(part);

function checkDirectory(dir) {
    const stat = fs.lstatSync(dir);
    if (!stat.isDirectory() || stat.isSymbolicLink()) throw new Error('Unsafe draft directory: ' + dir);
}

function packetFolder(repo, folder, create) {
    const root = path.resolve(repo);
    const parts = path.relative(root, folder).split(path.sep);
    if (folder !== path.resolve(folder) || parts[0] !== 'analysis' || parts.at(-2) !== 'packets' || parts.some(unsafePart))
        throw new Error('Unsafe packet folder: ' + folder);
    let dir = root;
    checkDirectory(dir);
    for (const part of parts) {
        dir = path.join(dir, part);
        if (create && !fs.existsSync(dir)) fs.mkdirSync(dir);
        checkDirectory(dir);
    }
    return dir;
}

function validateClaims(claims) {
    if (!Array.isArray(claims)) throw new Error('Expected webpack claims');
    const seen = new Set();
    for (const { file, modules } of claims) {
        if (typeof file !== 'string' || !file.startsWith('src/app/') || !file.endsWith('.js') || file.split('/').some(unsafePart))
            throw new Error('Unsafe webpack file: ' + file);
        const key = file.normalize('NFC').toLowerCase();
        if (seen.has(key)) throw new Error('Duplicate webpack file: ' + file);
        seen.add(key);
        if (!Array.isArray(modules) || !modules.length || modules.some((id) => typeof id !== 'string' || !/^\d+$/.test(id)) || new Set(modules).size !== modules.length)
            throw new Error('Invalid or duplicate webpack IDs: ' + file);
    }
}

function readFile(full) {
    const stat = fs.lstatSync(full);
    if (!stat.isFile() || stat.isSymbolicLink() || stat.nlink !== 1) throw new Error('Unsafe webpack file: ' + full);
    const bytes = fs.readFileSync(full);
    if (!isUtf8(bytes)) throw new Error('Expected UTF-8: ' + full);
    return bytes.toString('utf8');
}

function liveFile(repo, file) {
    let dir = path.resolve(repo);
    const parts = file.split('/');
    const name = parts.pop();
    for (const part of parts) {
        dir = path.join(dir, part);
        checkDirectory(dir);
    }
    return readFile(path.join(dir, name));
}

// Keep the same top-level push tables as migrationSectors. Only the function
// value is editable, so keys, comments between entries and wrappers stay intact.
function factories(text, { file, modules }) {
    let ast;
    try {
        // Babel accepts some invalid regexp bodies. Compile without executing.
        new Script(text, { filename: file });
        ast = parser.parse(text, { sourceType: 'script', attachComment: false });
    } catch (error) {
        throw new Error(file + ': ' + error.message, { cause: error });
    }
    const found = new Map();
    for (const { expression } of ast.program.body) {
        if (expression?.type !== 'CallExpression' || expression.callee?.property?.name !== 'push') continue;
        const table = expression.arguments[0]?.elements?.[1];
        if (table?.type !== 'ObjectExpression') continue;
        for (const { key, value, computed } of table.properties) {
            const id = String(key?.value);
            if (computed || !/^\d+$/.test(id) || !['ArrowFunctionExpression', 'FunctionExpression'].includes(value?.type))
                throw new Error('Unsupported webpack entry: ' + file + '#' + id);
            if (found.has(id)) throw new Error('Duplicate webpack ID: ' + file + '#' + id);
            found.set(id, { id, start: value.start, end: value.end, code: text.slice(value.start, value.end) });
        }
    }
    return modules.map((id) => {
        if (!found.has(id)) throw new Error('Missing webpack ID: ' + file + '#' + id);
        return found.get(id);
    });
}

function createDrafts(repo, folder, claims) {
    validateClaims(claims);
    const packet = packetFolder(repo, folder, true);
    const sources = claims.map(({ file, modules }) => {
        const source = liveFile(repo, file);
        factories(source, { file, modules });
        return source;
    });
    const directory = fs.mkdtempSync(path.join(packet, 'drafts-'));
    const files = claims.map(({ file, modules }, index) => {
        const source = sources[index];
        const draft = path.join(directory, index + '.js');
        const original = path.join(directory, index + '.original');
        fs.writeFileSync(original, source, { flag: 'wx', mode: 0o444 });
        fs.writeFileSync(draft, source, { flag: 'wx' });
        return { file, modules: [...modules], draft, original, sha256: hash(source) };
    });
    const metadata = { directory, files };
    fs.writeFileSync(path.join(directory, 'manifest.json'), JSON.stringify(metadata, null, 2) + '\n', { flag: 'wx', mode: 0o444 });
    return metadata;
}

function spliceFactories(text, ranges, replacements) {
    const edits = ranges.map(({ start, end }, i) => ({ start, end, code: replacements[i].code }));
    let offset = 0;
    const result = [];
    for (const { start, end, code } of edits.sort((a, b) => a.start - b.start)) {
        result.push(text.slice(offset, start), code);
        offset = end;
    }
    return result.join('') + text.slice(offset);
}

function prepareMerge(repo, entry) {
    const { file, original, draft, sha256 } = entry;
    const base = readFile(original);
    if (hash(base) !== sha256) throw new Error('Original webpack snapshot changed: ' + file);
    const before = factories(base, entry);
    const edited = readFile(draft);
    const after = edited === base ? before : factories(edited, entry);
    if (spliceFactories(base, before, after) !== edited) throw new Error('Changes outside reserved webpack factories: ' + file);

    const live = liveFile(repo, file);
    const current = live === base ? before : factories(live, entry);
    for (const [i, { id, code }] of current.entries()) {
        if (code !== before[i].code && code !== after[i].code) throw new Error('Live webpack factory changed: ' + file + '#' + id);
    }
    const merged = spliceFactories(live, current, after);
    const changed = before.filter((original, i) => original.code !== after[i].code).map((m) => m.id);
    if (merged !== edited && factories(merged, entry).some(({ code }, i) => code !== after[i].code)) throw new Error('Ambiguous webpack merge: ' + file);
    return { file, live, merged, changed };
}

function mergeDrafts(repo, folder, metadata) {
    const packet = packetFolder(repo, folder, false);
    const { directory, files } = metadata;
    const name = path.basename(directory);
    if (!/^drafts-[a-zA-Z0-9]{6}$/.test(name) || directory !== path.join(packet, name)) throw new Error('Unsafe webpack draft directory: ' + directory);
    checkDirectory(directory);
    if (!isDeepStrictEqual(metadata, JSON.parse(readFile(path.join(directory, 'manifest.json'))))) throw new Error('Webpack draft metadata changed');
    validateClaims(files);
    const changes = files.map((entry, index) => {
        if (entry.draft !== path.join(directory, index + '.js') || entry.original !== path.join(directory, index + '.original'))
            throw new Error('Unsafe webpack draft path: ' + entry.file);
        return prepareMerge(repo, entry);
    });

    // The packet command holds the workspace lock. Recheck for external edits
    // before each atomic replace. A retry skips already installed factories.
    for (const { file, live, merged } of changes) {
        if (live === merged) continue;
        const full = path.resolve(repo, file);
        const temp = path.join(path.dirname(full), crypto.randomUUID() + '.tmp');
        fs.writeFileSync(temp, merged, { flag: 'wx', mode: fs.statSync(full).mode });
        try {
            if (liveFile(repo, file) !== live) throw new Error('Concurrent edit during webpack merge: ' + file);
            fs.renameSync(temp, full);
        } finally {
            if (fs.existsSync(temp)) fs.unlinkSync(temp);
        }
    }
    // Include already-applied edits when retrying after an interrupted write.
    return changes.flatMap(({ file, changed }) => changed.map((id) => ({ file, module: id })));
}

module.exports = { createDrafts, mergeDrafts };

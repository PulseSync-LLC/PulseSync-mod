const fs = require('node:fs');
const path = require('node:path');
const { parseArgs } = require('node:util');
const { createHash } = require('node:crypto');
const fg = require('fast-glob');
const parser = require('@babel/parser');
const t = require('@babel/types');

const repo = path.resolve(__dirname, '../../../..');
const hooks = new Set(['on', 'once', 'off', 'addListener', 'removeListener', 'addEventListener', 'removeEventListener', 'emit', 'handle', 'invoke', 'send', 'subscribe']);
const experiments = new Set(['checkExperiment', 'getExperiment', 'getExperimentValue']);

function keyOf(node) {
    if (t.isIdentifier(node)) return node.name;
    if (t.isStringLiteral(node)) return node.value;
    if (t.isMemberExpression(node) || t.isOptionalMemberExpression(node)) return keyOf(node.property);
}

// A lossy grouping key for navigation only. Keep property names, operators, control flow and literals.
function shape(fn) {
    const tokens = [fn.type, fn.kind, fn.async, fn.generator, fn.optional];
    const names = new Map();
    t.traverse(fn, (node, parents) => {
        const parent = parents.at(-1)?.node;
        tokens.push(node.type);
        if (t.isIdentifier(node)) {
            const field = !parent?.computed && (parent?.key === node || parent?.property === node);
            if (!field && !names.has(node.name)) names.set(node.name, names.size);
            tokens.push(field ? node.name : names.get(node.name));
        } else if (t.isTemplateElement(node)) tokens.push(node.value.raw);
        else if (t.isRegExpLiteral(node)) tokens.push(node.pattern, node.flags);
        else if (node.value !== undefined && typeof node.value !== 'object') tokens.push(node.value);
        if (node.operator) tokens.push(node.operator);
        if (node.async || node.generator || node.optional || node.kind) tokens.push(node.async, node.generator, node.optional, node.kind);
    });
    return createHash('sha256').update(JSON.stringify(tokens)).digest('hex');
}

function index(version, focus) {
    const root = path.join(repo, 'extracted', version + '@pretty');
    const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
    if (pkg.version !== version || pkg.modification || pkg.name !== 'YandexMusic') throw new Error('Проверьте версию и происхождение ' + root);
    const files = fg.sync(['app/_next/static/chunks/**/*.js', 'index.js', 'preload.js', 'main/**/*.{js,cjs,mjs}'], { cwd: root, followSymbolicLinks: false }).sort();
    if (!files.some((file) => file.startsWith('app/'))) throw new Error('Нет JS-чанков в ' + root);
    const groups = new Map();
    const errors = [];
    for (const file of files) {
        const text = fs.readFileSync(path.join(root, file), 'utf8');
        let ast;
        try {
            ast = parser.parse(text, { sourceType: 'unambiguous', allowReturnOutsideFunction: true });
        } catch (error) {
            errors.push({ file, error: error.message });
            continue;
        }

        function record(label, node) {
            if (focus && !label.toLowerCase().includes(focus) && !text.slice(node.start, node.end).toLowerCase().includes(focus)) return;
            if (!groups.has(label)) groups.set(label, new Map());
            const variants = groups.get(label);
            const signature = shape(node);
            if (!variants.has(signature)) variants.set(signature, []);
            variants.get(signature).push(file + ':' + node.loc.start.line + ':' + (node.loc.start.column + 1));
        }

        t.traverse(ast, (node, parents) => {
            if (t.isCallExpression(node) || t.isOptionalCallExpression(node)) {
                const method = keyOf(node.callee);
                if (!hooks.has(method) && !experiments.has(method)) return;
                const arg = node.arguments[0];
                const key = keyOf(arg);
                if (!key || key.length < 3 || key.length > 120 || /[\r\n]/.test(key)) return;
                const type = experiments.has(method) ? 'flag' : 'event';
                record(type + ' ' + method + ' ' + key, node);
                return;
            }

            // Anonymous helpers often keep their return fields even when the entire function is renamed.
            if (t.isReturnStatement(node) && t.isObjectExpression(node.argument)) {
                const fields = node.argument.properties.map((p) => keyOf(p.key)).filter((key) => /^[\w$]{4,60}$/.test(key ?? ''));
                if (fields.length < 2 || fields.length > 10) return;
                const fn = parents.findLast((parent) => t.isFunction(parent.node))?.node;
                if (fn && !fn.key && fn.end - fn.start < 30000) record('return ' + fields.sort().join(','), fn);
                return;
            }
            const fn = t.isObjectProperty(node) || t.isClassProperty(node) ? node.value : node;
            if (!node.key || !t.isFunction(fn)) return;
            const name = keyOf(node.key);
            if (!name || name.length < 4 || name.length > 100 || /[\r\n]/.test(name)) return;
            record('method ' + name, node);
        });
    }
    return { version, groups, parsed: files.length - errors.length, total: files.length, errors };
}

function compare(old, next, focus) {
    const rows = [];
    for (const label of new Set([...old.keys(), ...next.keys()])) {
        const a = old.get(label) ?? new Map();
        const b = next.get(label) ?? new Map();
        const missing = (left, right) => [...left].filter(([key]) => !right.has(key)).map(([, item]) => item);
        const before = missing(a, b);
        const after = missing(b, a);
        const change = !a.size ? '+' : !b.size ? '-' : before.length || after.length ? '~' : '=';
        if (!focus && change === '=') continue;
        const hits = (all, delta) => [...new Set((change === '=' ? [...all.values()] : delta).flat())];
        rows.push({ change, label, old: hits(a, before), new: hits(b, after) });
    }
    const rank = ({ change, label }) => '+-~='.indexOf(change) * 4 + ['event', 'flag', 'method', 'return'].indexOf(label.split(' ')[0]);
    rows.sort((a, b) => rank(a) - rank(b) || a.label.localeCompare(b.label));
    // Interleave files so one rebuilt library cannot crowd out every other change in the preview.
    const counts = new Map();
    const order = new Map();
    for (const row of rows) {
        const file = (row.new[0] ?? row.old[0]).split(':')[0];
        const position = counts.get(file) ?? 0;
        const wiring = '+-'.includes(row.change) && /^(event|flag) /.test(row.label);
        order.set(row, wiring ? -1 : row.change === '=' ? rows.length + position : position);
        counts.set(file, position + 1);
    }
    return rows.sort((a, b) => order.get(a) - order.get(b));
}

function main() {
    const { values, positionals } = parseArgs({
        allowPositionals: true,
        options: { focus: { type: 'string' }, limit: { type: 'string', default: '40' }, json: { type: 'boolean' }, help: { type: 'boolean' } },
    });
    if (values.help) return console.log('node signals.cjs OLD NEW [--focus=literal] [--limit=40] [--json]');
    const limit = Number(values.limit);
    if (positionals.length !== 2 || positionals.some((v) => !/^\d+\.\d+\.\d+$/.test(v)) || !Number.isSafeInteger(limit) || limit < 1) {
        throw new Error('Укажите OLD NEW в формате X.Y.Z и положительный --limit.');
    }
    const focus = values.focus?.trim().toLowerCase();
    const inputs = positionals.map((v) => index(v, focus));
    const coverage = inputs.map(({ version, parsed, total, errors }) => ({ version, parsed, total, errors }));
    const rows = compare(inputs[0].groups, inputs[1].groups, focus);
    if (values.json) console.log(JSON.stringify({ coverage, rows }, null, 2));
    else {
        for (const { version, parsed, total, errors } of coverage) {
            console.log(version, parsed + '/' + total, 'JS');
            for (const item of errors) console.error(item.file, item.error);
        }
        console.log('Найдено', rows.length, '· показано', Math.min(limit, rows.length), '· + новый ключ, - исчез, ~ варианты изменились, = совпадает');
        const location = (hits) => (hits.length ? hits[0] + (hits.length > 1 ? ' (ещё ' + (hits.length - 1) + ')' : '') : '—');
        for (const row of rows.slice(0, limit)) console.log(row.change, row.label, location(row.old), '→', location(row.new));
    }
    if (coverage.some(({ errors }) => errors.length)) process.exitCode = 2;
}

try {
    main();
} catch (error) {
    console.error(error.message);
    process.exitCode = 1;
}

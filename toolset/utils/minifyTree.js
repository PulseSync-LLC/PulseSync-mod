const { createHash, randomUUID } = require('node:crypto');
const fs = require('node:fs/promises');
const { availableParallelism } = require('node:os');
const path = require('node:path');
const { version } = require('oxc-minify/package.json');

const options = {
    compress: { target: ['chrome140', 'node22'] },
    codegen: { legalComments: 'inline' },
};
const cacheVersion = JSON.stringify(['oxc', version, options, 'auto-cjs-v1']);

const extensions = new Set(['.js', '.mjs', '.cjs']);
const digest = (value) => createHash('sha256').update(value).digest('hex');

async function loadCache(file) {
    try {
        const cache = JSON.parse(await fs.readFile(file, 'utf8'));
        if (cache && typeof cache === 'object' && !Array.isArray(cache)) return cache;
    } catch (error) {
        if (error.code !== 'ENOENT') console.warn('Не удалось прочитать кеш Oxc:', error.message);
    }
    return {};
}

async function saveCache(file, entries) {
    const temporary = file + '.' + randomUUID() + '.tmp';
    try {
        await fs.mkdir(path.dirname(file), { recursive: true });
        await fs.writeFile(temporary, JSON.stringify(entries), { flag: 'wx' });
        await fs.rename(temporary, file);
    } catch (error) {
        console.warn('Не удалось сохранить кеш Oxc:', error.message);
        await fs.rm(temporary, { force: true }).catch(() => {});
    }
}

async function minifyTree(source, destination, excluded, cachePath) {
    const { minify } = require('oxc-minify');
    const cached = await loadCache(cachePath);
    const outputs = Object.create(null);
    const pending = new Map();
    const files = [];
    let hits = 0;
    let misses = 0;
    let failures = 0;

    async function collect(from, to) {
        await fs.mkdir(to, { recursive: true });
        for (const entry of await fs.readdir(from, { withFileTypes: true })) {
            const input = path.join(from, entry.name);
            if (excluded.has(input)) continue;
            const output = path.join(to, entry.name);
            const stat = entry.isSymbolicLink() ? await fs.stat(input) : entry;
            if (stat.isDirectory()) await collect(input, output);
            else files.push({ input, output });
        }
    }

    async function run(input, code, extension) {
        // Oxc infers script vs ESM for .js. Electron preloads may also use a top-level CommonJS return.
        let result = await minify('input' + extension, code, options);
        if (result.errors.length && extension === '.js') result = await minify('input.cjs', code, options);
        if (!result.errors.length) return result.code;
        console.warn(`Ошибка минификации Oxc ${input}, копирую исходник:`, result.errors[0].message);
        failures++;
        return null;
    }

    // Keep at most one build's outputs, including only successful transformations.
    async function transform(input, extension) {
        const code = await fs.readFile(input, 'utf8');
        const key = createHash('sha256').update(cacheVersion).update(extension).update(code).digest('hex');
        if (outputs[key]) return outputs[key].code;
        if (pending.has(key)) return pending.get(key);
        const entry = cached[key];
        if (typeof entry?.code === 'string' && entry.digest === digest(key + entry.code)) {
            hits++;
            outputs[key] = entry;
            return entry.code;
        }

        misses++;
        const job = run(input, code, extension);
        pending.set(key, job);
        try {
            const result = await job;
            if (result !== null) outputs[key] = { code: result, digest: digest(key + result) };
            return result;
        } finally {
            pending.delete(key);
        }
    }

    async function processFiles() {
        try {
            while (files.length) {
                const { input, output } = files.pop();
                const extension = path.extname(input).toLowerCase();
                const code = extensions.has(extension) ? await transform(input, extension) : null;
                if (code === null) await fs.copyFile(input, output);
                else await fs.writeFile(output, code);
            }
        } catch (error) {
            files.length = 0;
            throw error;
        }
    }

    await collect(source, destination);
    // The async native binding already runs off the main thread. Bound concurrent inputs and file I/O.
    const workers = Math.min(4, availableParallelism());
    const results = await Promise.allSettled(Array.from({ length: workers }, processFiles));
    const failed = results.find((result) => result.status === 'rejected');
    if (failed) throw failed.reason;
    if (misses || hits !== Object.keys(cached).length) await saveCache(cachePath, outputs);
    console.log(`Oxc: из кеша ${hits}, обработано ${misses}, ошибок ${failures}`);
}

module.exports = { minifyTree };

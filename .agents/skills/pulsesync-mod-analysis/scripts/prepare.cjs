const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { parseArgs } = require('node:util');
const { createToolsetCore } = require('../../../../toolset/core');
const { createExtractUtils } = require('../../../../toolset/utils/extractUtils');
const sources = require('../../../../toolset/ci/dataminer-sources.json');

const repo = path.resolve(__dirname, '../../../..');
const extracted = path.join(repo, 'extracted');
const output = path.join(repo, 'dataminer/output');
const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const relative = (file) => path.relative(repo, file);

function validatePackage(pkg, version) {
    if (pkg.name !== 'YandexMusic' || pkg.version !== version || pkg.modification) {
        throw new Error('Нужен оригинальный app.asar Яндекс Музыки ' + version + '. Проверьте имя, версию и modification.');
    }
}

function validateExport(dir, version) {
    validatePackage(read(path.join(dir, 'package.json')), version);
    for (const file of ['index.js', 'preload.js', 'app/_next/static/chunks', 'node_modules']) {
        const stat = fs.statSync(path.join(dir, file), { throwIfNoEntry: false });
        if (file.endsWith('.js') ? !stat?.isFile() || !stat.size : !stat?.isDirectory() || !fs.readdirSync(path.join(dir, file)).length) {
            throw new Error('Неполный экспорт ' + dir + ', проверьте ' + file + '. Исходная папка сохранена.');
        }
    }
}

function publish(from, to) {
    if (fs.existsSync(to)) throw new Error('Путь уже занят: ' + to);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.renameSync(from, to);
    console.log('Создано', relative(to));
}

async function obtainOriginal(core, version, work, options) {
    // The regular downloader can reuse files from previous attempts. Isolate an incomplete download from the export cache.
    const utils = createExtractUtils({ ...core.runtime, constants: { ...core.constants, EXTRACTED_DIR_PATH: work, TEMP_DIR: work } });
    if (options.asar) {
        const archive = path.resolve(options.asar);
        const pkg = JSON.parse(core.runtime.deps.asar.extractFile(archive, 'package.json').toString('utf8'));
        validatePackage(pkg, version);
        return utils.extractIfNotExist(version + '@pure', false, archive);
    }
    if (options.offline) throw new Error('Нет локального экспорта ' + version + '. Передайте --asar или разрешите загрузку.');
    const pinned = sources[version];
    const manifest = pinned ? { version, files: [pinned] } : await utils.fetchLatestYmYaml();
    const info = utils.resolveYmDownloadInfo(manifest);
    if (info?.version !== version || !info.sha512 || !info.size || new URL(info.downloadUrl).origin !== 'https://desktop.app.music.yandex.net') {
        throw new Error('Нет проверяемого источника для ' + version + '. Укажите оригинальный --asar этой версии.');
    }
    const source = await utils.downloadAndExtractYm({ expectedVersion: version, manifest });
    if (!source) throw new Error('Не удалось получить оригинал ' + version);
    return source;
}

function prepareSnapshot(pretty, version, work) {
    const target = path.join(output, version.replaceAll('.', '_'));
    const required = ['simpleRoutes', 'formatted_ru', 'experiments', 'icons', 'mobxConstructs', 'cssClasses'];
    if (fs.existsSync(target)) {
        console.log('Сохранён существующий вывод', relative(target));
        const missing = required.filter((file) => !fs.existsSync(path.join(target, file + '.json')));
        if (missing.length) console.warn('Неполный снимок DataMiner, анализируйте экспорт напрямую. Отсутствуют', missing.join(', '));
        return;
    }

    const dest = path.join(work, 'snapshot');
    const run = spawnSync(process.execPath, ['dataminer/dataminer.js', pretty, dest], { cwd: repo, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
    if (run.error) throw run.error;
    if (run.status !== 0 || run.stderr.includes('❌')) throw new Error(run.stderr.trim() || 'DataMiner завершился с ошибкой');
    for (const name of required) read(path.join(dest, name + '.json'));
    publish(dest, target);
}

async function prepare(version, options) {
    const plain = path.join(extracted, version);
    const pure = plain + '@pure';
    const pretty = plain + '@pretty';
    const temp = path.join(repo, 'temp');
    fs.mkdirSync(temp, { recursive: true });
    const work = fs.mkdtempSync(path.join(temp, 'ym-analysis-'));
    try {
        for (const dir of [pure, pretty]) {
            if (!fs.existsSync(dir)) continue;
            validateExport(dir, version);
            console.log('Используется', relative(dir));
        }
        if (!fs.existsSync(pure) && !fs.existsSync(pretty) && (!fs.existsSync(plain) || options.asar)) {
            const source = await obtainOriginal(await createToolsetCore(), version, work, options);
            validateExport(source, version);
            publish(source, pure);
        }
        if (fs.existsSync(pure) && !fs.existsSync(plain)) {
            const copy = path.join(work, version);
            fs.cpSync(pure, copy, { recursive: true });
            publish(copy, plain);
        }
        if (!fs.existsSync(pretty)) {
            const source = fs.existsSync(pure) ? pure : plain;
            validateExport(source, version);
            if (source === plain) console.warn('Источник без @pure. Проверьте происхождение и локальные правки в', relative(plain));
            const core = await createToolsetCore();
            // prettifySource removes its destination first. Only pass a new path in this run's private directory.
            const dest = path.join(work, version + '@pretty');
            await core.buildUtils.prettifySource({ srcPath: source, destDir: dest });
            validateExport(dest, version);
            publish(dest, pretty);
        }
        if (!fs.existsSync(pure)) console.warn('Нет @pure для независимой сверки оригинала', version);
        if (!options['exports-only']) prepareSnapshot(pretty, version, work);
    } finally {
        fs.rmSync(work, { recursive: true, force: true });
    }
}

async function main() {
    const { values, positionals } = parseArgs({
        allowPositionals: true,
        options: { asar: { type: 'string' }, offline: { type: 'boolean' }, 'exports-only': { type: 'boolean' }, help: { type: 'boolean' } },
    });
    if (values.help) return console.log('node prepare.cjs VERSION [VERSION] [--asar=app.asar] [--offline] [--exports-only]');
    if (!positionals.length || positionals.length > (values.asar ? 1 : 2) || positionals.some((v) => !/^\d+\.\d+\.\d+$/.test(v))) {
        throw new Error('Укажите одну или две версии X.Y.Z. Для --asar нужна одна версия.');
    }
    for (const version of new Set(positionals)) await prepare(version, values);
}

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});

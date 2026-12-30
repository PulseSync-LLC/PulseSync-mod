'use strict';

const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const { parseArgs } = require('node:util');

const root = path.resolve(__dirname, '../..');
const temp = path.join(root, 'temp');
const profile = path.join(os.homedir(), 'AppData', 'Local', 'PulseSync-Benchmarks', 'YandexMusic');
const help = [
    'yarn benchmark login',
    'yarn benchmark status',
    'yarn benchmark downloader --playlist <ID или URL> [--concurrency adaptive|1..64] [--runs 1..20] [--build builds/<name>/app.asar] [--baseline] [--adaptive-start 4..64]',
    'С --adaptive-start каждый адаптивный прогон начинается с указанного лимита без чтения и записи профиля обучения.',
    '--recovery tail|playlist|compare выбирает контроль на финише, в течение плейлиста или сравнение обоих режимов в src.',
    'Для compare задай чётное число прогонов. По умолчанию четыре запуска со стартом на 24 загрузках.',
    'С --baseline отключаются приоритет raw и прямая запись FLAC для сравнения со штатной обработкой.',
    'По умолчанию один адаптивный прогон из src. Вход вручную в отдельном профиле Windows. Отчёты в builds/benchmarks/.',
].join('\n');

function playlistId(value) {
    if (value?.startsWith('https://')) {
        const url = new URL(value);
        if (url.origin !== 'https://music.yandex.ru' || url.username || url.password) throw new Error();
        value = /^\/playlists\/([^/]+)\/?$/.exec(url.pathname)?.[1];
    }
    if (!/^(?:[a-z]{2}\.)?[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(value)) throw new Error();
    return value;
}

function integer(value, max) {
    if (!/^[1-9]\d*$/.test(value) || Number(value) > max) throw new Error();
    return Number(value);
}

function options(argv) {
    const [command, ...args] = argv;
    if (!command || ['help', '--help', '-h'].includes(command)) return;
    if (['login', 'status'].includes(command) && !args.length) return { command };
    if (command !== 'downloader') throw new Error();
    const flags = Object.fromEntries(['playlist', 'concurrency', 'runs', 'build', 'adaptive-start', 'recovery'].map((key) => [key, { type: 'string' }]));
    const { values } = parseArgs({ args, options: { ...flags, baseline: { type: 'boolean', default: false } } });
    const concurrency = values.concurrency ?? 'adaptive';
    const compare = values.recovery === 'compare';
    const runs = integer(values.runs ?? (compare ? '4' : '1'), 20);
    if (compare && runs % 2 !== 0) throw new Error();
    const adaptiveStart = values['adaptive-start'] === undefined ? (compare ? 24 : undefined) : integer(values['adaptive-start'], 64);
    if (values.recovery !== undefined && (!['tail', 'playlist', 'compare'].includes(values.recovery) || values.build || values.baseline || concurrency !== 'adaptive'))
        throw new Error();
    if (adaptiveStart !== undefined && (concurrency !== 'adaptive' || adaptiveStart < 4)) throw new Error();
    const build = values.build && fs.realpathSync(path.resolve(root, values.build));
    if (
        values.build !== undefined &&
        (!build || !build.startsWith(path.join(root, 'builds') + path.sep) || path.basename(build) !== 'app.asar' || !fs.statSync(build).isFile())
    ) {
        throw new Error();
    }
    return {
        command,
        adaptiveStart,
        recovery: values.recovery,
        baseline: values.baseline,
        playlist: playlistId(values.playlist),
        concurrency: concurrency === 'adaptive' ? concurrency : integer(concurrency, 64),
        runs,
        build,
    };
}

function ensureDirectory(dir) {
    fs.mkdirSync(dir, { recursive: true });
    if (path.relative(dir, fs.realpathSync(dir))) throw new Error();
}

async function launch(config, work) {
    const eventFile = path.join(work, 'progress.jsonl');
    const env = { ...process.env, PULSESYNC_DEV: '1', PULSESYNC_BENCHMARK: JSON.stringify({ ...config, work }) };
    for (const key of ['ELECTRON_RUN_AS_NODE', 'NODE_OPTIONS', 'PULSESYNC_WEB_HOST_DEV_URL', 'PULSESYNC_MINIPLAYER_DEV_URL', 'PULSESYNC_DEV_RESOURCES_PATH'])
        delete env[key];
    const args = [path.join(__dirname, 'electron.js'), '--user-data-dir=' + profile, '--mute-audio'];
    const child = spawn(require('electron'), args, { env, cwd: root, windowsHide: config.command !== 'login', stdio: 'ignore' });
    let cursor = 0;
    const showProgress = () => {
        if (!fs.existsSync(eventFile)) return;
        const lines = fs.readFileSync(eventFile, 'utf8').split('\n');
        while (cursor < lines.length - 1) console.log(JSON.parse(lines[cursor++]));
    };
    const progress = setInterval(showProgress, 300);
    let forceExit;
    const cancel = () => {
        if (forceExit) return;
        fs.writeFileSync(path.join(work, 'cancel'), '');
        forceExit = setTimeout(() => child.kill(), 15000);
    };
    process.on('SIGINT', cancel);
    process.on('SIGTERM', cancel);
    const timeout = setTimeout(cancel, config.command === 'login' ? 900000 : config.command === 'status' ? 60000 : 3600000 * config.runs);
    try {
        const [code] = await once(child, 'close');
        showProgress();
        if (code !== 0 && !cursor) console.error('Electron завершился до инициализации CLI.');
        process.exitCode = code ?? 1;
    } finally {
        clearTimeout(timeout);
        clearTimeout(forceExit);
        clearInterval(progress);
        process.off('SIGINT', cancel);
        process.off('SIGTERM', cancel);
    }
}

async function main() {
    let config;
    try {
        config = options(process.argv.slice(2));
    } catch {
        console.error('Проверь параметры команды и путь к локальной сборке.\n' + help);
        process.exitCode = 2;
        return;
    }
    if (!config) return console.log(help);
    if (process.platform !== 'win32') throw new Error();
    ensureDirectory(profile);
    ensureDirectory(temp);
    if (config.command === 'downloader') ensureDirectory(path.join(root, 'builds', 'benchmarks'));
    const work = fs.mkdtempSync(path.join(temp, 'music-bench-'));
    try {
        await launch(config, work);
    } finally {
        if (path.dirname(work) !== temp || path.relative(work, fs.realpathSync(work))) throw new Error();
        fs.rmSync(work, { recursive: true, maxRetries: 5, retryDelay: 300 });
    }
}

main().catch(() => {
    console.error('Ошибка запуска или очистки бенчмарка. Проверь Windows, зависимости и доступ к каталогам профиля и temp.');
    process.exitCode = 1;
});

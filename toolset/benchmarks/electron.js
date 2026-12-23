'use strict';

const { app, BrowserWindow, session } = require('electron');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createRequire } = require('node:module');
const { setTimeout: delay } = require('node:timers/promises');

const root = path.resolve(__dirname, '../..');
const profile = path.join(os.homedir(), 'AppData', 'Local', 'PulseSync-Benchmarks', 'YandexMusic');
const options = JSON.parse(process.env.PULSESYNC_BENCHMARK);
const { command, work } = options;
const controller = new AbortController();
const { signal } = controller;

function log(message) {
    fs.appendFileSync(path.join(work, 'progress.jsonl'), JSON.stringify(message) + '\n');
}

let stage = 'профиль';
async function run() {
    if (app.isPackaged || process.env.PULSESYNC_DEV !== '1' || path.dirname(work) !== path.join(root, 'temp') || !/^music-bench-\w{6}$/.test(path.basename(work)))
        return 1;
    if (path.relative(profile, fs.realpathSync(profile)) || path.relative(profile, app.getPath('userData'))) {
        log('Путь профиля не совпадает с изолированным каталогом. Запуск остановлен.');
        return 1;
    }
    app.setPath('sessionData', profile);
    if (!app.requestSingleInstanceLock()) {
        log('Профиль занят другим процессом бенчмарка.');
        return 1;
    }
    setInterval(() => {
        if (fs.existsSync(path.join(work, 'cancel'))) controller.abort();
    }, 250).unref();

    // The Windows downloader resolves temp two levels above app and FFmpeg next to it.
    const appDir = path.join(work, 'resources', 'app');
    fs.mkdirSync(appDir, { recursive: true });
    app.setAppPath(appDir);
    const source = options.build ?? path.join(root, 'src');
    const fromApp = createRequire(path.join(source, 'package.json'));
    stage = 'загрузка модуля';
    const pkg = fromApp('./package.json');
    app.setVersion(pkg.version);
    app.setName('PulseSync Benchmark');
    global.requireIfExists = (name) => {
        try {
            return fromApp(name);
        } catch {
            return false;
        }
    };
    const logger = fromApp('electron-log');
    logger.transports.file.level = false;
    logger.transports.console.level = false;
    const { config } = fromApp('./main/config.js');
    const login = command === 'login';
    if (login) {
        config.app.buildPath = path.resolve(source, config.app.buildPath);
    } else {
        // Even the offline page runs the player and its sign-in flow. The downloader only needs a local document.
        config.app.buildPath = path.join(appDir, 'app');
        fs.mkdirSync(config.app.buildPath);
        fs.writeFileSync(path.join(config.app.buildPath, 'index.html'), '<!doctype html><title>PulseSync Benchmark</title>');
    }
    const { loadURL } = fromApp('./main/lib/loadURL.js');
    const store = fromApp('./main/lib/store.js');
    store.init();
    fromApp('./main/lib/ffmpegInstaller.js').getFfmpegUpdater({ repo: 'foreA-adoxid/ffmpeg-builds', tagName: 'ffmpeg-binaries' });
    fromApp('./main/lib/ytDlpInstaller.js').getYtDlpInstaller();
    const { TrackDownloader } = fromApp('./main/lib/trackDownloader/trackDownloader.js');
    if (command !== 'status') {
        const installed = path.join(os.homedir(), 'AppData', 'Local', 'Programs', 'YandexMusic', 'resources', 'ffmpeg.exe');
        fs.copyFileSync(fs.existsSync(installed) ? installed : path.join(root, 'src', 'ffmpeg.exe'), path.join(appDir, 'ffmpeg.exe'));
    }
    const updater = login && fromApp('./main/lib/updater.js').getUpdater();
    stage = 'запуск Electron';
    await app.whenReady();
    const persistent = session.defaultSession;
    if (!persistent.isPersistent() || path.relative(profile, persistent.getStoragePath()) || path.relative(profile, app.getPath('userData'))) throw new Error();
    if (login) await fromApp('./main/lib/certificateVerification.js').setupCertificateVerification({ updater });
    app.on('window-all-closed', () => controller.abort());
    const window = new BrowserWindow({
        show: false,
        width: 1120,
        height: 800,
        frame: true,
        skipTaskbar: !login,
        autoHideMenuBar: true,
        webPreferences: {
            devTools: false,
            sandbox: !login,
            contextIsolation: true,
            nodeIntegration: false,
            ...(login && { preload: path.join(source, 'main/lib/preload.js'), backgroundThrottling: false }),
        },
    });
    window.isMainWindow = true;
    window.on('closed', () => controller.abort());
    window.webContents.setAudioMuted(true);
    stage = 'страница Яндекс Музыки';
    if (login) {
        const title = 'Яндекс Музыка — вход для бенчмарков PulseSync';
        window.on('page-title-updated', (event) => event.preventDefault());
        window.setTitle(title);
        fromApp('./main/lib/safeRedirects.js').safeRedirects(window);
        fromApp('./main/lib/handlers/handleWindowSessionEvents.js').handleWindowSessionEvents(window);
        fromApp('./main/events.js').handleApplicationEvents(window);
        fromApp('./main/lib/handlers/handleExternalLink.js').handleExternalLink(window);
        fromApp('./main/lib/handlers/handleHeadersReceived/handleHeadersReceived.js').handleHeadersReceived(window);
    }
    await loadURL(window);
    if (login) {
        window.show();
        window.focus();
        log('Открыто окно для ручного входа. После подтверждения сессии окно закроется автоматически.');
    }

    stage = 'проверка сессии';
    const origin = config.app.appProtocol + '://' + config.app.appHostname + '/';
    let api;
    let lastState;
    const state = (message) => {
        if (lastState !== message) log(message);
        lastState = message;
    };
    do {
        signal.throwIfAborted();
        if (window.webContents.getURL().startsWith(origin)) {
            const downloader = new TrackDownloader(window);
            api = await downloader.waitUntilReady().catch((error) => {
                if (!error.message?.includes('authorization is required')) throw error;
                state('Ожидание авторизации в профиле.');
                return null;
            });
            if (api) {
                const response = await api.request('GET', 'account/status', { signal }).catch((error) => {
                    if (![401, 403].includes(error.status)) throw error;
                    return null;
                });
                const data = response?.data?.result ?? response?.data;
                if (data?.account?.uid) break;
                state('API не подтвердил аккаунт.');
                api = null;
            }
        } else state('Ожидание возврата на страницу приложения.');
        if (!login) {
            log('Нужен вход. Выполни yarn benchmark login.');
            return 3;
        }
        await delay(1500, undefined, { signal });
    } while (!api);
    if (login) {
        log('Вход подтверждён. Сохранение профиля…');
        await delay(8000, undefined, { signal });
        session.defaultSession.flushStorageData();
        await session.defaultSession.cookies.flushStore();
    }
    log('Сессия подтверждена через API Яндекс Музыки.');
    if (command === 'downloader') {
        stage = 'замер загрузчика';
        return require('./downloader.js').benchmark({ options, root, appDir, window, api, TrackDownloader, store, signal, log });
    }
    return 0;
}

run()
    .then((code) => (code ? app.exit(code) : app.quit()))
    .catch((error) => {
        const code = /^[A-Z_]{2,28}$/.test(error.code) ? ' (' + error.code + ')' : Number.isInteger(error.status) ? ' (HTTP ' + error.status + ')' : '';
        log(signal.aborted ? 'Операция отменена.' : 'Ошибка на этапе «' + stage + '»' + code + '.');
        app.exit(1);
    });

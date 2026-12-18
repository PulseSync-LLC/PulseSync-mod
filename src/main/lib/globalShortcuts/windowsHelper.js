const { execFile } = require('node:child_process');
const { existsSync } = require('node:fs');
const net = require('node:net');
const path = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');
const { promisify } = require('node:util');
const { app } = require('electron');
const { Logger } = require('../../packages/logger/Logger.js');
const { windowsAccelerator } = require('./windowsAccelerator.js');

const runFile = promisify(execFile);
const logger = new Logger('WindowsHotkeys');
const PREFIX = 'PulseSync.Hotkeys.v1.';
const MAX_BINDINGS = 512;
let configuration;
let revision = 0;
let connection;
let taskInstalled;

function isSupported() {
    return process.platform === 'win32' && process.arch === 'x64';
}

function bundledHelperPath() {
    const appPath = app.getAppPath().replace(/\.asar$/i, '.asar.unpacked');
    return path.join(appPath, 'main', 'native_modules', 'pulsesync_hotkeys', 'pulsesync_hotkeys.exe');
}

// Management is always handled by the bundled binary. A v1 installation only needs "listen".
async function queryHelper() {
    if (!isSupported() || !existsSync(bundledHelperPath())) {
        taskInstalled = false;
        return { available: false, installed: false };
    }
    const { stdout } = await runFile(bundledHelperPath(), ['status'], { windowsHide: true });
    const match = /^(S-1(?:-\d+)+) (ready|partial|absent)$/.exec(stdout.trim());
    if (!match) throw new Error('Системный помощник вернул неизвестный статус.');
    const [, sid, state] = match;
    taskInstalled = state === 'ready';
    return { available: true, installed: state !== 'absent', sid, ready: taskInstalled };
}

async function getStatus() {
    const { available, installed } = await queryHelper();
    return { available, installed };
}

async function runInstaller(executable, action) {
    try {
        await runFile(executable, [action], { windowsHide: true });
    } catch (error) {
        logger.warn('Helper installer failed', { action, code: error.code, stderr: error.stderr?.trim() });
        if (error.code === 100) throw new Error('Windows не запустила помощник. Проверь, что запрос UAC подтверждён.');
        const operation = action === 'install' ? 'установить' : 'удалить';
        throw new Error(`Не удалось ${operation} системный помощник (код ${error.code ?? 'неизвестен'}).`);
    }
}

async function configure(action) {
    if (action !== 'install' && action !== 'uninstall') throw new Error('Неизвестная операция с системным помощником.');
    if (configuration) return configuration;
    if (!isSupported()) throw new Error('Windows helper доступен только на Windows x64');
    const executable = bundledHelperPath();
    if (!existsSync(executable)) throw new Error('В сборке отсутствует системный помощник.');
    stop();
    const operation = (async () => {
        await runInstaller(executable, action);
        const { available, installed, ready } = await queryHelper();
        if (!available || (action === 'install' ? !ready : installed)) throw new Error('Windows не подтвердил изменение задания');
        return { available, installed };
    })();
    configuration = operation;
    try {
        return await operation;
    } catch (error) {
        logger.warn('Helper configuration failed', error.message);
        throw error;
    } finally {
        configuration = undefined;
    }
}

function stop() {
    connection?.socket?.destroy();
    connection = undefined;
}

function pause() {
    if (!connection?.ready) {
        stop();
        return;
    }
    revision = (revision + 1) >>> 0;
    Object.assign(connection, { revision, keys: [], callbacks: [], onFallback: () => {} });
    sendBindings(connection);
}

function connectOnce(address) {
    return new Promise((resolve, reject) => {
        const socket = net.createConnection(address);
        const timer = setTimeout(() => socket.destroy(new Error('Windows helper pipe timeout')), 500);
        socket.once('error', reject);
        socket.once('close', () => clearTimeout(timer));
        socket.once('connect', () => {
            clearTimeout(timer);
            resolve(socket);
        });
    });
}

async function connect(state) {
    try {
        const { sid, ready } = await queryHelper();
        if (!ready || connection !== state) {
            fallback(state);
            return;
        }
        const deadline = Date.now() + 5500;
        let nextLaunch = 0;
        while (connection === state && Date.now() < deadline) {
            if (Date.now() >= nextLaunch) {
                await runFile(bundledHelperPath(), ['start'], { windowsHide: true });
                nextLaunch = Date.now() + 1000;
            }
            const socket = await connectOnce(`\\\\.\\pipe\\${PREFIX}${sid}`).catch(() => null);
            if (socket) {
                if (connection !== state) {
                    socket.destroy();
                    return;
                }
                state.socket = socket;
                await watch(state);
                return;
            }
            await delay(75);
        }
    } catch (error) {
        logger.warn('Helper startup failed', error.message);
    }
    fallback(state);
}

function watch(state) {
    return new Promise((resolve) => {
        const socket = state.socket;
        let buffer = '';
        const handshake = setTimeout(() => socket.destroy(), 1000);
        socket.setEncoding('ascii');
        socket.on('data', (chunk) => {
            buffer += chunk;
            const lines = buffer.split('\n');
            buffer = lines.pop();
            if (buffer.length > 64 || lines.some((line) => line.length > 64)) {
                socket.destroy();
                return;
            }
            for (const line of lines) {
                if (connection !== state) return;
                if (!state.ready && line === 'ready') {
                    clearTimeout(handshake);
                    state.ready = true;
                    sendBindings(state);
                    state.onReady(state.remaining);
                    continue;
                }
                const match = /^(\d+) (\d+)$/.exec(line);
                if (state.ready && match && Number(match[1]) === state.revision) state.callbacks[Number(match[2])]?.();
            }
        });
        socket.on('error', (error) => logger.warn('Helper pipe failed', error.message));
        socket.once('close', () => {
            clearTimeout(handshake);
            fallback(state);
            resolve();
        });
    });
}

function sendBindings(state) {
    if (state.ready) state.socket.write([state.revision, ...state.keys].join(' ') + '\n');
}

function fallback(state) {
    if (connection !== state) return;
    stop();
    state.onFallback();
}

function setBindings(entries, { onReady, onFallback }) {
    if (!entries.length || configuration || !isSupported()) {
        stop();
        return entries;
    }
    const bindings = new Map();
    const remaining = [];
    for (const entry of entries) {
        const key = windowsAccelerator(entry.accelerator);
        if (bindings.has(key)) continue;
        if (key !== null && bindings.size < MAX_BINDINGS) {
            bindings.set(key, entry.callback);
        } else {
            remaining.push(entry);
        }
    }
    if (!bindings.size || taskInstalled === false) {
        stop();
        return entries;
    }
    const state = connection ?? {};
    const existing = state === connection;
    revision = (revision + 1) >>> 0;
    Object.assign(state, {
        revision,
        keys: [...bindings.keys()],
        callbacks: [...bindings.values()],
        onReady,
        onFallback,
        remaining,
    });
    connection = state;
    if (existing) sendBindings(state);
    else void connect(state);
    return state.ready ? remaining : entries;
}

module.exports = { getStatus, configure, setBindings, pause, stop };

const { spawn } = require('node:child_process');
const { readFile, realpath, stat } = require('node:fs/promises');
const path = require('node:path').win32;
const { app } = require('electron');

const LOCAL_WINDOWS_PATH = /^[a-z]:[\\/]/i;
const VERSIONED_HOST_DIRECTORY = /^app-\d+\.\d+\.\d+(?:[-._][\w.-]+)?$/i;

async function getProtocolInstallRoot() {
    try {
        const { path: executable } = await app.getApplicationInfoForProtocol('pulsesync://settings');
        if (!LOCAL_WINDOWS_PATH.test(executable) || path.basename(executable).toLowerCase() !== 'pulsesync.exe') return null;

        const hostDirectory = path.dirname(path.normalize(executable));
        return VERSIONED_HOST_DIRECTORY.test(path.basename(hostDirectory)) ? path.dirname(hostDirectory) : hostDirectory;
    } catch {
        return null;
    }
}

async function findLauncher(installRoot) {
    if (!installRoot || !LOCAL_WINDOWS_PATH.test(installRoot)) return null;

    try {
        const root = await realpath(installRoot);
        if (!LOCAL_WINDOWS_PATH.test(root)) return null;

        const launcher = path.join(root, 'bootstrapper', 'pulsesync-bootstrapper.exe');
        const resolved = await realpath(launcher);
        if (resolved.toLowerCase() !== launcher.toLowerCase()) return null;
        return (await stat(launcher)).isFile() ? launcher : null;
    } catch {
        return null;
    }
}

async function startPulseSyncClient(logger) {
    if (process.platform !== 'win32') return;

    const preferencePath = path.join(app.getPath('appData'), 'PulseSync', 'runtime', 'start-with-music-v1');
    const preference = await readFile(preferencePath, 'utf8').catch((error) => {
        if (error.code === 'ENOENT') return null;
        throw error;
    });
    if (preference !== '1') return;

    let launcher = await findLauncher(await getProtocolInstallRoot());
    if (!launcher && process.env.LOCALAPPDATA) {
        launcher = await findLauncher(path.join(process.env.LOCALAPPDATA, 'Programs', 'PulseSync'));
    }
    if (!launcher) return;

    const child = spawn(launcher, ['start', '--', '--pulsesync-start-in-tray'], {
        detached: true,
        stdio: 'ignore',
        windowsHide: true,
        shell: false,
    });
    child.once('error', (error) => logger.warn('Failed to start PulseSync client:', error));
    child.unref();
}

module.exports = { startPulseSyncClient };

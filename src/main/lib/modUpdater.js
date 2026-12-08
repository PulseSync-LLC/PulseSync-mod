const zlib = require('node:zlib');
const { createHash } = require('node:crypto');
const { pipeline } = require('node:stream/promises');
const exec = require('child_process').exec;
const promisify = require('util').promisify;
const fs = require('original-fs');
const fsPromise = fs.promises;
const path = require('path');
const semver = require('semver');
const Logger_js_1 = require('../packages/logger/Logger.js');
const config_js_1 = require('../config.js');
const https = require('https');
const axios = require('axios');
const electron = require('electron');
const { spawn } = require('child_process');
const spawnAsync = promisify(spawn);

const execPromise = promisify(exec);

exports.getModUpdater = exports.ModUpdater = void 0;

const UPDATE_CHECK_URL = `https://ru-node-1.pulsesync.dev/api/v1/mod/latest`;
const APP_ASAR_PATH = electron.app.getAppPath();
const APP_ASAR_TMP_DOWNLOAD_PATH = path.join(electron.app.getAppPath(), '../../', 'temp\\app.asar');
const APP_ASAR_TMP_ZSTD_DOWNLOAD_PATH = path.join(electron.app.getAppPath(), '../../', 'temp\\app.asar.zst');
const TMP_PATH = path.join(electron.app.getAppPath(), '../../', '\\temp');
const currentVersion = config_js_1.config.modification.version;

class ModUpdater {
    updaterId = null;
    onModUpdateListeners = [];
    logger;
    latestUpdate = null;
    latestVersion = currentVersion;
    latestCommit;
    branch;
    cacheCleanup;
    activeDownload = null;
    readyInstallPath = null;

    constructor() {
        this.logger = new Logger_js_1.Logger('ModUpdaterLogger');
        this.branch = config_js_1.config.modification.branch || '';
        this.latestCommit = config_js_1.config.modification.commit;
        this.logger.log('Initializing...');
        this.cacheCleanup = this.clearCaches()
            .then(() => this.logger.log('Initialized'))
            .catch((error) => this.logger.error('Cache cleanup failed:', error));
    }

    start() {
        this.check();
        this.updaterId = setInterval(() => {
            this.check();
        }, config_js_1.config.common.UPDATE_POLL_INTERVAL_MS);
        this.logger.log('Loop started');
    }

    stop() {
        if (this.updaterId) {
            clearInterval(this.updaterId);
            this.logger.log('Loop stopped');
        }
    }

    async clearCaches() {
        this.logger.log('Clearing caches');
        for (const archivePath of [APP_ASAR_TMP_ZSTD_DOWNLOAD_PATH, APP_ASAR_TMP_DOWNLOAD_PATH]) {
            await this.deleteFile(archivePath);
            await this.deleteFile(`${archivePath}.part`);
        }
        this.logger.log('Caches cleared');
    }

    async check(force = false) {
        let update;
        try {
            update = await this.checkForUpdates(force);
        } catch (error) {
            this.logger.error('Update check failed:', error);
            return;
        }
        if (!update?.url) return;

        if (this.latestUpdate?.url !== update.url || this.latestUpdate.version !== update.version || this.latestUpdate.checksum !== update.checksum) {
            this.latestUpdate = update;
            this.readyInstallPath = null;
        }
        this.latestVersion = update.version;
        if (update.commit) this.latestCommit = update.commit;

        const latestUpdate = this.latestUpdate;
        const notify = () => {
            if (this.latestUpdate !== latestUpdate) return;
            this.onModUpdateListeners.forEach((listener) => listener(currentVersion, latestUpdate.version));
        };
        if (force) notify();
        else setTimeout(notify, 5000);
    }

    async checkForUpdates(force = false) {
        if (this.branch) return this.checkForBranchUpdates(force);

        const response = await fetch(UPDATE_CHECK_URL, { signal: AbortSignal.timeout(15000) });
        if (!response.ok) throw new Error(`Mod update lookup failed: HTTP ${response.status}`);
        const releaseData = await response.json();

        if (force || semver.lt(this.latestVersion, releaseData.mod.modVersion)) {
            const { downloadUrl: url, checksum, checksum_v2: compressedChecksum, modVersion: version } = releaseData.mod;
            const decompress = Boolean(url?.endsWith('.zst'));
            if (decompress && !zlib.createZstdDecompress) {
                this.logger.error('zstd decompression is not supported in current Node.js runtime');
                return false;
            }

            this.logger.log('New version available:', currentVersion, '->', version);
            return { url, version, decompress, checksum: decompress ? compressedChecksum : checksum };
        }

        return false;
    }

    async checkForBranchUpdates(force = false) {
        const response = await fetch(`https://api.github.com/repos/PulseSync-LLC/PulseSync-mod/releases/tags/${encodeURIComponent(`branch-${this.branch}`)}`, {
            headers: { Accept: 'application/vnd.github+json' },
            signal: AbortSignal.timeout(15000),
        });
        if (!response.ok) throw new Error(`Branch update lookup failed: HTTP ${response.status}`);
        const release = await response.json();
        const archive = release.assets?.find((asset) => asset.name === 'app.asar.zst');
        const unpacked = release.assets?.find((asset) => asset.name === 'app.asar.unpacked.zip');
        const metadataAsset = release.assets?.find((asset) => asset.name === 'build.json');
        if (release.draft || !release.prerelease || !archive || !unpacked || !metadataAsset) {
            throw new Error('Incomplete branch build');
        }
        const metadataResponse = await fetch(metadataAsset.browser_download_url, { signal: AbortSignal.timeout(15000) });
        if (!metadataResponse.ok) throw new Error(`Branch metadata lookup failed: HTTP ${metadataResponse.status}`);
        const metadata = await metadataResponse.json();
        if (metadata.branch !== this.branch || !/^[a-f0-9]{40}$/i.test(metadata.commit) || !semver.valid(metadata.version)) {
            throw new Error('Invalid branch build metadata');
        }
        if (!force && metadata.commit === this.latestCommit) return false;

        const version = `${metadata.version} (${this.branch}, ${metadata.commit.slice(0, 7)})`;
        this.logger.log('New branch build available:', version);
        return { url: archive.browser_download_url, version, commit: metadata.commit, checksum: archive.digest?.replace(/^sha256:/i, '') };
    }

    async downloadFile({ url, decompress, checksum }, filePath, callback) {
        const transforms = decompress ? [zlib.createZstdDecompress()] : [];
        const httpsAgent = new https.Agent({
            rejectUnauthorized: false,
            keepAlive: true,
        });

        try {
            const response = await axios.get(url, {
                httpsAgent,
                responseType: 'stream',
            });
            // Axios strips Content-Encoding after decoding while preserving the original Content-Length.
            const transportDecoded = response.request?.res?.headersDistinct?.['content-encoding'] && !response.headers['content-encoding'];
            const totalLength = transportDecoded ? 0 : parseInt(response.headers['content-length'] || '0', 10);
            const hash = typeof checksum === 'string' && /^[a-f0-9]{64}$/i.test(checksum) ? createHash('sha256') : null;
            async function* reportProgress(source) {
                let downloadedLength = 0;
                for await (const chunk of source) {
                    downloadedLength += chunk.length;
                    hash?.update(chunk);
                    const progress = totalLength > 0 ? downloadedLength / totalLength : 0;
                    callback(progress, progress);
                    yield chunk;
                }
                if (!downloadedLength || (totalLength > 0 && downloadedLength !== totalLength)) {
                    throw new Error('Incomplete update download');
                }
                if (hash && hash.digest('hex') !== checksum.toLowerCase()) {
                    throw new Error('Update checksum mismatch');
                }
            }

            await pipeline(response.data, reportProgress, ...transforms, fs.createWriteStream(filePath));
            this.logger.log('Downloaded update.');
        } finally {
            httpsAgent.destroy();
        }
    }

    async deleteFile(filePath) {
        try {
            await fsPromise.unlink(filePath);
            this.logger.log('Deleted: ', filePath);
        } catch (error) {
            if (error.code !== 'ENOENT') throw error;
        }
    }

    async renameFile(oldPath, newPath) {
        await fsPromise.rename(oldPath, newPath);
        this.logger.log('Renamed: ', oldPath, ' to ', newPath);
    }

    async copyFile(oldPath, newPath) {
        await execPromise(`copy ${oldPath} ${newPath}`);
        this.logger.log('Copied: ', oldPath, ' to ', newPath);
    }

    async openPatcher(filePath) {
        const cmdScript = `pulsesync://patch/from_mod/${encodeURIComponent(filePath)}`;
        this.logger.log('Opening external detached: ', cmdScript);
        await this.openExternalDetached(cmdScript);
    }

    async openExternalDetached(url) {
        let command;
        let args;

        if (process.platform === 'win32') {
            command = 'cmd.exe';
            args = ['/c', 'start', '', url];
        } else if (process.platform === 'darwin') {
            command = 'open';
            args = [url];
        } else {
            command = 'xdg-open';
            args = [url];
        }

        const child = spawn(command, args, {
            detached: true,
            stdio: 'ignore',
        });

        child.unref();
    }

    async prepareUpdate(update, callback) {
        const installPath = this.branch ? APP_ASAR_TMP_ZSTD_DOWNLOAD_PATH : APP_ASAR_TMP_DOWNLOAD_PATH;
        const partialPath = `${installPath}.part`;
        try {
            await this.cacheCleanup;
            if (!update) throw new Error('No update is available');
            await fsPromise.mkdir(TMP_PATH, { recursive: true });
            await this.downloadFile(update, partialPath, callback);
            if (this.latestUpdate !== update) {
                await this.deleteFile(partialPath);
                return null;
            }
            await this.renameFile(partialPath, installPath);
            return installPath;
        } catch (error) {
            await this.deleteFile(partialPath).catch((cleanupError) => this.logger.error('Partial update cleanup failed:', cleanupError));
            this.logger.error('Download error:', error);
            return null;
        }
    }

    onUpdateAvailable(listener) {
        this.onModUpdateListeners.push(listener);
    }

    async onUpdateDownload(callback) {
        while (this.activeDownload) {
            const { update, promise } = this.activeDownload;
            const installPath = await promise;
            if (this.latestUpdate === update) {
                callback(installPath ? 1.1 : -1, -1);
                return;
            }
        }

        const update = this.latestUpdate;
        this.readyInstallPath = null;
        const promise = this.prepareUpdate(update, callback);
        this.activeDownload = { update, promise };
        try {
            const installPath = await promise;
            if (this.latestUpdate === update) {
                this.readyInstallPath = installPath;
                if (installPath) this.logger.log('Update ready to install.');
                callback(installPath ? 1.1 : -1, -1);
            }
        } finally {
            this.activeDownload = null;
        }
    }

    async onInstallUpdate() {
        if (!this.readyInstallPath) {
            this.logger.error('Update is not ready to install.');
            return;
        }
        this.logger.log('Installing update...');
        try {
            await this.openPatcher(this.readyInstallPath);
        } catch (e) {
            this.logger.error('Update install failed:', e);
        }
        this.logger.log('Update installed.');
    }
}

exports.ModUpdater = ModUpdater;
exports.getModUpdater = (() => {
    let modUpdater;

    return () => {
        if (!modUpdater) {
            modUpdater = new ModUpdater();
        }
        return modUpdater;
    };
})();

const Logger_js_1 = require('../../packages/logger/Logger.js');
const store_js_1 = require('../store.js');
const electron_1 = require('electron');
const fs = require('fs').promises;
const fsSync = require('fs');
const path = require('path');
const electron = require('electron');
const EventEmitter = require('events');
const { createHash } = require('crypto');
const { performance, monitorEventLoopDelay } = require('perf_hooks');
const {
    downloadFileWithProgress,
    makeDecryptor,
    artists2string,
    removeInvalidCharsFromFilename,
    removeInvalidEndingsFromTrackTitle,
    getFileExtensionFromCodec,
} = require('../utils.js');
const { TracksApiWrapper } = require('./tracksApiWrapper.js');
const { FfmpegWrapper } = require('./ffmpegWrapper.js');
const { YtDlpWrapper } = require('./ytDlpWrapper.js');
const { PipelineStage, throwIfAborted, sleep } = require('./pipelineStage.js');
const { DownloadResources } = require('./downloadResources.js');
const { readDownloadProfile, startDownloadTuning } = require('./downloadTuning.js');
const { createDirIfNotExist } = require('../utils.js');

const TMP_PATH = process.platform === 'linux' ? path.join(electron.app.getPath('userData'), 'temp') : path.join(electron.app.getAppPath(), '../../', '\\temp');
const DEFAULT_PIPELINE_OPTIONS = {
    metadataConcurrency: 8,
    metadataMaxQueued: 128,
    downloadConcurrency: 12,
    downloadMaxQueued: 192,
    ffmpegConcurrency: 2,
    ffmpegMaxQueued: 32,
    metadataRetries: 2,
    downloadRetries: 2,
    ffmpegRetries: 1,
    retryDelayMs: 500,
    adaptiveConcurrency: true,
    adaptiveConcurrencyIntervalMs: 3000,
    adaptiveConcurrencyCooldownMs: 9000,
    metadataMinConcurrency: 4,
    metadataMaxConcurrency: 16,
    downloadMinConcurrency: 4,
    downloadMaxConcurrency: 96,
    ffmpegMinConcurrency: 1,
    ffmpegMaxConcurrency: 6,
    auxiliaryConcurrency: 12,
    assetsMaxQueued: 32,
    auxiliaryTimeoutMs: 10000,
    auxiliaryRetries: 1,
    auxiliaryRetryDelayMs: 250,
};
const ADAPTIVE_CONCURRENCY_CAPS = {
    metadata: 16,
    download: 96,
    ffmpeg: 6,
};
const DOWNLOAD_CONCURRENCY_PRESETS = {
    minimal: {
        metadataConcurrency: 4,
        downloadConcurrency: 4,
        auxiliaryConcurrency: 4,
        maxBufferedBytes: 512 * 1024 * 1024,
        ffmpegConcurrency: 1,
        adaptiveConcurrency: false,
    },
    adaptive: {
        metadataConcurrency: 12,
        downloadConcurrency: 24,
        ffmpegConcurrency: 3,
        adaptiveConcurrency: true,
        prioritizeLongTracks: true,
    },
    maximum: {
        metadataConcurrency: 16,
        downloadConcurrency: 48,
        auxiliaryConcurrency: 16,
        adaptiveDownloads: true,
        ffmpegConcurrency: 6,
        adaptiveConcurrency: false,
    },
    custom: {
        metadataConcurrency: 12,
        downloadMinConcurrency: 1,
        downloadConcurrency: 24,
        ffmpegConcurrency: 3,
        adaptiveConcurrency: false,
    },
};
// Queue progress is weighted per track so fast metadata work does not dominate the
// aggregate progress bar and slow ffmpeg work keeps its own visible budget.
const PIPELINE_PROGRESS_WEIGHTS = {
    metadata: 0.1,
    download: 0.6,
    ffmpeg: 0.3,
};
const FILE_INFO_BATCH_SIZE = 50;
const TRACK_META_BATCH_SIZE = 50;
const METADATA_BATCH_RETRIES = 2;
const METADATA_BATCH_RETRY_DELAY_MS = 500;
const COVER_CACHE_LIMIT = 128;
const PROGRESS_SPEED_SAMPLE_INTERVAL_MS = 500;
const PROGRESS_SPEED_SMOOTHING = 0.35;
const PROGRESS_REPORT_INTERVAL_MS = 200;

function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

function roundMetric(value) {
    return Number.isFinite(value) ? Number(value.toFixed(3)) : 0;
}

function summarizeJobMetric(jobs, key) {
    const values = jobs.map((job) => job?.metrics?.[key]).filter((value) => Number.isFinite(value));
    if (values.length === 0) {
        return {
            count: 0,
            total: 0,
            avg: 0,
            max: 0,
        };
    }

    const total = values.reduce((acc, value) => acc + value, 0);
    return {
        count: values.length,
        total: roundMetric(total),
        avg: roundMetric(total / values.length),
        max: roundMetric(Math.max(...values)),
    };
}

function getFileInfoRequestOptions(useMP3, signal, transports) {
    return {
        codecs: useMP3 ? ['mp3'] : undefined,
        transports,
        signal,
    };
}

function getObservedDownloadBytes(jobs) {
    if (jobs[0]?.resources) return jobs[0].resources.transferredBytes;
    return jobs.reduce((total, job) => {
        const downloadedBytes = Number.isFinite(job?.metrics?.downloadBytes) ? job.metrics.downloadBytes : 0;
        const currentBytes = Number.isFinite(job?.metrics?.downloadBytesCurrent) ? job.metrics.downloadBytesCurrent : 0;
        return total + Math.max(downloadedBytes, currentBytes);
    }, 0);
}

function formatDownloadSpeed(bytesPerSecond) {
    if (!Number.isFinite(bytesPerSecond) || bytesPerSecond <= 0) return;

    const megabitsPerSecond = (bytesPerSecond * 8) / 1000 / 1000;
    if (megabitsPerSecond >= 1) {
        return `${megabitsPerSecond >= 10 ? megabitsPerSecond.toFixed(0) : megabitsPerSecond.toFixed(1)} Мбит/с`;
    }

    const kilobitsPerSecond = (bytesPerSecond * 8) / 1000;
    return `${kilobitsPerSecond >= 10 ? kilobitsPerSecond.toFixed(0) : kilobitsPerSecond.toFixed(1)} Кбит/с`;
}

function formatEta(seconds) {
    if (!Number.isFinite(seconds) || seconds <= 0) return;

    const roundedSeconds = Math.max(1, Math.round(seconds));
    if (roundedSeconds < 60) {
        return `${roundedSeconds} сек`;
    }

    const minutes = Math.floor(roundedSeconds / 60);
    const secondsRest = roundedSeconds % 60;
    if (minutes < 60) {
        return secondsRest > 0 ? `${minutes} мин ${secondsRest} сек` : `${minutes} мин`;
    }

    const hours = Math.floor(minutes / 60);
    const minutesRest = minutes % 60;
    return minutesRest > 0 ? `${hours} ч ${minutesRest} мин` : `${hours} ч`;
}

function getEtaSeconds(startedAt, overall, now) {
    if (!Number.isFinite(overall) || overall <= 0.03 || overall >= 1) return;

    const elapsedSeconds = (now - startedAt) / 1000;
    if (elapsedSeconds < 3) return;

    return (elapsedSeconds * (1 - overall)) / overall;
}

function buildProgressStatusLabel({ baseLabel, speedBytesPerSecond, etaSeconds }) {
    const parts = [baseLabel];
    const speedLabel = formatDownloadSpeed(speedBytesPerSecond);
    const etaLabel = formatEta(etaSeconds);

    if (speedLabel) {
        parts.push(speedLabel);
    }
    if (etaLabel) {
        parts.push(`~${etaLabel}`);
    }

    return parts.join(' | ');
}

function createDownloadError(trackId, error) {
    const suffix = error?.message ? `: ${error.message}` : '';
    const wrappedError = new Error(`Failed to download track file: ${trackId}${suffix}`);
    if (error) {
        wrappedError.cause = error;
        wrappedError.noRetry = error.noRetry;
    }
    return wrappedError;
}

function getTrackFilename(track) {
    if (!track) return 'unknown_track';

    let trackFilename,
        artistsString = artists2string(track?.artists),
        titleString = removeInvalidEndingsFromTrackTitle(track?.title);

    if (artistsString && titleString) {
        trackFilename = `${artistsString} — ${titleString}`;
    } else if (titleString) {
        trackFilename = titleString;
    } else if (artistsString) {
        trackFilename = artistsString;
    } else if (track.filename) {
        trackFilename = removeInvalidEndingsFromTrackTitle(track.filename);
    } else {
        trackFilename = track.realId ?? track.id;
    }

    try {
        const version = track?.version;
        if (version) {
            const verStr = String(version).trim();
            if (verStr && !trackFilename.includes(verStr)) {
                trackFilename = `${trackFilename} (${verStr})`;
            }
        }
    } catch (e) {}

    return removeInvalidCharsFromFilename(trackFilename);
}

function isYandexMusicLink(rawURL) {
    try {
        const parsedURL = new URL(rawURL);
        return parsedURL.hostname.toLowerCase().includes('music.yandex.');
    } catch (error) {
        return false;
    }
}

class TrackDownloader extends EventEmitter {
    logger;
    window;
    constructor(window) {
        super();
        this.window = window;
        this.logger = new Logger_js_1.Logger('TrackDownloaderLogger');
        this.activeAbortControllers = new Set();
        this.bandwidthClock = { nextAt: 0 };
        this.coverCache = new Map();
        this.auxiliaryResources = new DownloadResources();

        this.ffmpeg = new FfmpegWrapper();
        this.ytDlp = new YtDlpWrapper(window);

        this.tracksAPI = null;
        this.readyPromise = null;
        this.logger.log('TrackDownloader initialized');
    }

    async waitUntilReady() {
        if (this.tracksAPI) return this.tracksAPI;
        if (!this.readyPromise) {
            this.logger.log('Initializing tracks API wrapper...');
            this.readyPromise = this.window.webContents
                .executeJavaScript(`(() => {
                    try {
                        const token = JSON.parse(localStorage.getItem('oauth'))?.value;
                        return typeof token === 'string' && token.trim() ? token : null;
                    } catch {
                        return null;
                    }
                })()`)
                .then((token) => {
                    if (!token) {
                        throw new Error('Yandex Music authorization is required to initialize tracks API');
                    }
                    this.tracksAPI = new TracksApiWrapper(token, this.window.webContents.getUserAgent());
                    this.logger.log('TracksApiWrapper initialized');
                    return this.tracksAPI;
                })
                .catch((error) => {
                    this.logger.error('Failed to initialize TracksApiWrapper:', error);
                    throw error;
                })
                .finally(() => {
                    this.readyPromise = null;
                });
        }
        return this.readyPromise;
    }

    async downloadTrackFile(
        data,
        outputPath,
        callback = (x, b) => {
            return null;
        },
        options = {},
    ) {
        const isEncrypted = data?.transport === 'encraw';
        const startedAt = Date.now();

        this.logger.log(`Downloading${isEncrypted ? ' and decrypting' : ''} raw track: ${data.trackId}`);

        try {
            const decryptor = isEncrypted ? makeDecryptor(data.key) : undefined;
            const fileMetrics = await downloadFileWithProgress(
                data.downloadURL,
                outputPath,
                (x, downloadedBytes, totalBytes) => {
                    callback(x * 0.8, x * 0.8, {
                        downloadedBytes,
                        totalBytes,
                    });
                },
                decryptor,
                { ...options, allowResume: data.transport === 'raw' },
            );
            const metrics = {
                encrypted: isEncrypted,
                downloadBytes: fileMetrics.bytes,
                resumedFrom: fileMetrics.resumedFrom,
                contentLength: fileMetrics.contentLength,
                downloadMs: fileMetrics.downloadMs,
                writeFinishMs: fileMetrics.writeFinishMs,
                audioPipelineMs: fileMetrics.elapsedMs,
            };
            this.logger.log(`Track ${data.trackId} downloaded${isEncrypted ? ' and decrypted' : ''}`, metrics);
            return {
                success: true,
                metrics,
            };
        } catch (e) {
            if (!options.signal?.aborted)
                this.logger.warn(`Track ${data.trackId} download${isEncrypted ? ' or decryption' : ''} failed`, {
                    error: e?.message ?? String(e),
                    code: e?.code,
                    phase: e?.phase,
                    downloadedBytes: e?.downloadedBytes,
                    contentLength: e?.contentLength,
                    elapsedMs: Date.now() - startedAt,
                    cause: e?.cause?.message,
                    causeCode: e?.cause?.code,
                    stack: e?.stack,
                });
            return {
                success: false,
                error: e,
                metrics: {
                    encrypted: isEncrypted,
                    audioPipelineMs: Date.now() - startedAt,
                },
            };
        }
    }

    async handleSaveDialog(data, defaultFilepath) {
        const { canceled, filePath } = await electron_1.dialog.showSaveDialog({
            defaultPath: defaultFilepath, //.replace("-mp4", "")
        });
        if (canceled || !filePath || !data.downloadURL) return this.logger.info('Track download canceled');

        return filePath;
    }

    async handleOutputDirDialog(defaultPath) {
        const dialogOptions = {
            properties: ['openDirectory', 'createDirectory'],
        };

        if (defaultPath) {
            dialogOptions.defaultPath = defaultPath;
        }

        const { canceled, filePaths } = await electron_1.dialog.showOpenDialog(dialogOptions);
        if (canceled || !filePaths?.[0]) {
            this.logger.info('Track download output directory selection canceled');
            return;
        }

        return filePaths[0];
    }

    async removeIfExistsDir(dirPath) {
        if (!fsSync.existsSync(dirPath)) return;
        await fs.rm(dirPath, { recursive: true, force: true, maxRetries: 5, retryDelay: 150 });
        this.logger.log('Deleted temp track directory.', dirPath);
    }

    async getFinalTrackPath(data, fileExtension) {
        const downloaderSettings = data.outputDir ? undefined : store_js_1.getModSettings()?.downloader;
        const defaultDirPath = downloaderSettings?.useDefaultPath && downloaderSettings?.defaultPath ? downloaderSettings.defaultPath : undefined;
        const outputDirPath = data.outputDir ?? defaultDirPath;
        const defaultFilepath = getTrackFilename(data.track) + '.' + fileExtension;

        if (data.subDirName && outputDirPath) {
            try {
                await createDirIfNotExist(path.join(outputDirPath, data.subDirName));
                this.logger.warn('Created directory:', path.join(outputDirPath, data.subDirName));
            } catch (e) {
                this.logger.warn('Failed to create directory:', e);
            }
        }

        return outputDirPath ? path.join(outputDirPath, data.subDirName ?? '', defaultFilepath) : await this.handleSaveDialog(data, defaultFilepath);
    }

    async createTempDirPath(data) {
        if (!data?.trackId) return;
        if (!fsSync.existsSync(TMP_PATH)) {
            await fs.mkdir(TMP_PATH, { recursive: true });
            this.logger.log('Created temp directory.');
        }
        const tempDirName = removeInvalidCharsFromFilename(data?.tempDirId ?? data?.trackId);
        return fs.mkdtemp(path.join(TMP_PATH, tempDirName + '-'));
    }

    async downloadSingleTrack(
        trackId,
        callback = (x, b) => {
            return null;
        },
        options = {},
    ) {
        await this.waitUntilReady();
        this.logger.log(`Downloading single track: ${trackId}`);
        await this.runTrackPipeline([trackId], undefined, callback, options);

        setTimeout(() => {
            callback(-1.0, -1.0);
        }, 1000);
    }

    createPipelineOptions(options = {}) {
        const settings = store_js_1.getModSettings()?.downloader ?? {};
        const concurrencyPresetName = options.concurrencyPreset ?? settings.concurrencyPreset ?? 'adaptive';
        const concurrencyPreset = DOWNLOAD_CONCURRENCY_PRESETS[concurrencyPresetName] ?? DOWNLOAD_CONCURRENCY_PRESETS.adaptive;
        const pipelineOptions = {
            ...DEFAULT_PIPELINE_OPTIONS,
            ...concurrencyPreset,
            concurrencyPreset: concurrencyPresetName,
            ...options,
        };
        pipelineOptions.useMP3 = settings.useMP3 ?? false;
        pipelineOptions.useSyncLyrics = settings.useSyncLyrics ?? true;
        pipelineOptions.adaptiveDownloads =
            options.adaptiveDownloads ?? options.adaptiveConcurrency ?? concurrencyPreset.adaptiveDownloads ?? pipelineOptions.adaptiveConcurrency;
        pipelineOptions.rememberDownloads = concurrencyPresetName === 'adaptive' && pipelineOptions.adaptiveDownloads && options.downloadConcurrency === undefined;
        if (pipelineOptions.rememberDownloads) {
            pipelineOptions.downloadProfile = readDownloadProfile(pipelineOptions.useMP3);
            const profile = pipelineOptions.downloadProfile;
            pipelineOptions.downloadConcurrency = profile?.concurrency ?? pipelineOptions.downloadConcurrency;
            if (profile && pipelineOptions.adaptiveResources !== false) {
                pipelineOptions.metadataConcurrency = options.metadataConcurrency ?? profile.metadataConcurrency ?? pipelineOptions.metadataConcurrency;
                pipelineOptions.auxiliaryConcurrency = options.auxiliaryConcurrency ?? profile.auxiliaryConcurrency ?? pipelineOptions.auxiliaryConcurrency;
            }
        } else if (concurrencyPresetName === 'custom') {
            const count = options.downloadConcurrency ?? settings.downloadConcurrency;
            pipelineOptions.downloadConcurrency = Number.isFinite(count) ? Math.floor(count) : 24;
            const speed = options.speedLimitMbps ?? settings.speedLimitMbps;
            pipelineOptions.speedLimitMbps = Number.isFinite(speed) ? clamp(speed, 0, 2500) : 0;
        }

        ['metadata', 'download', 'ffmpeg'].forEach((stageName) => {
            const minKey = `${stageName}MinConcurrency`;
            const maxKey = `${stageName}MaxConcurrency`;
            const concurrencyKey = `${stageName}Concurrency`;
            const hardMax = ADAPTIVE_CONCURRENCY_CAPS[stageName];

            pipelineOptions[minKey] = Math.max(1, Math.min(pipelineOptions[minKey], hardMax));
            pipelineOptions[maxKey] = Math.max(pipelineOptions[minKey], Math.min(pipelineOptions[maxKey], hardMax));
            pipelineOptions[concurrencyKey] = clamp(pipelineOptions[concurrencyKey], pipelineOptions[minKey], pipelineOptions[maxKey]);
        });

        return pipelineOptions;
    }

    abortActiveDownloads(reason = new Error('Track downloader aborted')) {
        this.logger.warn('Aborting active track downloader pipelines', { activePipelines: this.activeAbortControllers.size });

        this.activeAbortControllers.forEach((controller) => {
            if (!controller.signal.aborted) {
                controller.abort(reason);
            }
        });
    }

    createNoRetryError(message) {
        const error = new Error(message);
        error.noRetry = true;
        return error;
    }

    getJobData(job) {
        return {
            downloadURL: job.downloadUrl,
            codec: job.codec,
            bitrate: job.bitrate,
            trackId: job.trackId,
            track: job.metadata,
            transport: job.transport,
            key: job.key,
            subDirName: job.subDirName,
            outputDir: job.outputDir,
            tempDirId: job.tempDirId,
        };
    }

    createFileInfoBatches(jobs) {
        for (let i = 0; i < jobs.length; i += FILE_INFO_BATCH_SIZE) {
            const trackIds = jobs.slice(i, i + FILE_INFO_BATCH_SIZE).map((job) => job.sourceTrackId);
            const batch = {
                id: `file-info:${i / FILE_INFO_BATCH_SIZE + 1}`,
                trackIds,
                resources: jobs[i].resources,
                fileInfoBySourceTrackId: new Map(),
                fileInfoByTrackId: new Map(),
                promise: null,
                ready: false,
            };

            jobs.slice(i, i + FILE_INFO_BATCH_SIZE).forEach((job) => {
                job.fileInfoBatch = batch;
            });
        }
    }

    createTrackMetaBatches(jobs) {
        for (let i = 0; i < jobs.length; i += TRACK_META_BATCH_SIZE) {
            const trackIds = jobs.slice(i, i + TRACK_META_BATCH_SIZE).map((job) => job.sourceTrackId);
            const batch = {
                id: `metadata:${i / TRACK_META_BATCH_SIZE + 1}`,
                trackIds,
                resources: jobs[i].resources,
                metadataBySourceTrackId: new Map(),
                metadataByTrackId: new Map(),
                promise: null,
                ready: false,
            };

            jobs.slice(i, i + TRACK_META_BATCH_SIZE).forEach((job) => {
                job.trackMetaBatch = batch;
            });
        }
    }

    getBatchDownloadInfos(batchResponse) {
        const downloadInfos = batchResponse?.downloadInfos ?? batchResponse?.downloadInfo ?? batchResponse;
        if (!Array.isArray(downloadInfos)) {
            throw new Error('Invalid getFileInfoBatch response');
        }

        return downloadInfos.map((item) => {
            const downloadInfo = this.selectDownloadInfo(item);
            const trackId = downloadInfo?.trackId ?? item?.trackId;

            if (downloadInfo && trackId && !downloadInfo.trackId) {
                return {
                    ...downloadInfo,
                    trackId,
                };
            }

            return downloadInfo;
        });
    }

    getDownloadInfoCandidates(item) {
        const downloadInfo = item?.downloadInfo ?? item;
        if (Array.isArray(downloadInfo)) {
            return downloadInfo.filter(Boolean);
        }

        if (Array.isArray(item?.downloadInfos)) {
            return item.downloadInfos.filter(Boolean);
        }

        return downloadInfo ? [downloadInfo] : [];
    }

    isMp3DownloadInfo(downloadInfo) {
        return String(downloadInfo?.codec || '').toLowerCase() === 'mp3';
    }

    selectDownloadInfo(item) {
        const candidates = this.getDownloadInfoCandidates(item);
        const preferredDownloadInfo = candidates[0];
        if (!preferredDownloadInfo) return;

        if (this.isMp3DownloadInfo(preferredDownloadInfo)) {
            return candidates.find((downloadInfo) => this.isMp3DownloadInfo(downloadInfo) && downloadInfo.transport === 'raw') ?? preferredDownloadInfo;
        }

        return preferredDownloadInfo;
    }

    async fillFileInfoBatch(batch, { useMP3, signal, transports, requestContext }) {
        const request = async (choice) => {
            const response = await this.tracksAPI.getFileInfoBatch(batch.trackIds, { ...getFileInfoRequestOptions(useMP3, signal, choice), requestContext });
            return this.getBatchDownloadInfos(response);
        };
        let downloadInfos;
        if (batch.resources?.preferRaw && transports === undefined) {
            try {
                const raw = await request(['raw']);
                if (raw.length === batch.trackIds.length && raw.every((info) => info?.url && info?.trackId)) downloadInfos = raw;
            } catch (error) {
                // A server can reject this transport. Authentication, throttling and
                // network errors must still follow the normal shared retry policy.
                if (![400, 422].includes(error.status)) throw error;
            }
            throwIfAborted(signal);
        }
        downloadInfos ??= await request(transports);

        downloadInfos.forEach((downloadInfo) => {
            if (!downloadInfo?.trackId) return;
            batch.fileInfoByTrackId.set(`${downloadInfo.trackId}`, downloadInfo);
        });

        batch.trackIds.forEach((sourceTrackId) => {
            const trackId = String(sourceTrackId);
            const downloadInfo = batch.fileInfoByTrackId.get(trackId) ?? batch.fileInfoByTrackId.get(trackId.split(':')[0]);
            if (downloadInfo) {
                batch.fileInfoBySourceTrackId.set(sourceTrackId, downloadInfo);
            }
        });

        // A catalog entry replaced by UGC has a different file ID. Only trust its
        // position in a complete batch where all directly identifiable rows agree.
        const replacements = new Map();
        const ordered =
            downloadInfos.length === batch.trackIds.length &&
            downloadInfos.every((info, index) => {
                const source = batch.trackIds[index];
                const match = batch.fileInfoBySourceTrackId.get(source);
                if (match) return String(match.trackId) === String(info?.trackId);
                if (!info?.trackId || !/^\d+(?::\d+)?$/.test(source) || /^\d+(?::\d+)?$/.test(info.trackId)) return false;
                // resources/v2 omits realId, including on catalog-to-UGC replacements.
                if (info.realId != null && String(info.realId) !== String(info.trackId)) return false;
                replacements.set(source, info);
                return true;
            });
        const hasAnchor = batch.trackIds.length === 1 || batch.fileInfoBySourceTrackId.size > 0;
        if (ordered && hasAnchor && replacements.size && batch.fileInfoByTrackId.size === batch.trackIds.length) batch.replacements = replacements;
        batch.ready = true;
        this.logger.info('Fetched track file info batch', { batchId: batch.id, tracks: batch.trackIds.length, resolved: downloadInfos.filter(Boolean).length });
    }

    async fillTrackMetaBatch(batch, { signal, requestContext }) {
        const tracksMeta = await this.tracksAPI.getTracksMeta(batch.trackIds, { signal, requestContext });
        if (!Array.isArray(tracksMeta)) {
            throw new Error('Invalid getTracksMeta batch response');
        }

        tracksMeta.forEach((trackMeta, index) => {
            if (!trackMeta) return;

            const sourceTrackId = batch.trackIds[index];
            const sourceBaseTrackId = `${sourceTrackId}`.split(':')[0];
            const trackMetaIds = [trackMeta.id, trackMeta.realId].filter(Boolean).map((trackId) => `${trackId}`);
            if (trackMetaIds.includes(sourceBaseTrackId)) {
                batch.metadataBySourceTrackId.set(sourceTrackId, trackMeta);
            }

            trackMetaIds.forEach((trackId) => {
                if (trackId) {
                    batch.metadataByTrackId.set(`${trackId}`, trackMeta);
                }
            });
        });

        batch.ready = true;
        this.logger.info('Fetched track metadata batch', { batchId: batch.id, tracks: batch.trackIds.length, resolved: tracksMeta.filter(Boolean).length });
    }

    async ensureMetadataBatch(batch, fetchBatch, signal) {
        throwIfAborted(signal);
        if (batch.ready || batch.fallback) return;

        // All jobs in a batch share the complete retry sequence. Keep its settled
        // result so later jobs cannot restart an exhausted or unauthorized batch.
        batch.promise ??= (async () => {
            for (let attempt = 0; ; attempt++) {
                throwIfAborted(signal);
                const requestContext = { batchId: batch.id, attempt: attempt + 1 };
                const startedAt = Date.now();
                this.logger.info('Track metadata batch started', { ...requestContext, tracks: batch.trackIds.length });
                try {
                    await batch.resources?.waitForNetwork(signal);
                    await fetchBatch(requestContext);
                    this.logger.info('Track metadata batch finished', { ...requestContext, elapsedMs: Date.now() - startedAt });
                    return;
                } catch (error) {
                    throwIfAborted(signal);
                    const status = error?.status ?? error?.response?.status;
                    this.logger.warn('Track metadata batch failed', {
                        ...requestContext,
                        elapsedMs: Date.now() - startedAt,
                        status,
                        code: error?.code,
                        error: error?.message,
                    });
                    if (status === 429) batch.resources?.pauseDownloads(error.retryAfterMs);
                    if (status === 401 || status === 403 || (status === 429 && attempt >= METADATA_BATCH_RETRIES)) {
                        error.noRetry = true;
                        throw error;
                    }
                    const retryable = !Number.isFinite(status) || status >= 500 || [408, 425, 429].includes(status);
                    if (!retryable || attempt >= METADATA_BATCH_RETRIES) {
                        batch.fallback = true;
                        this.logger.warn('Track metadata batch falling back to single requests', { batchId: batch.id, tracks: batch.trackIds.length });
                        return;
                    }
                }
                await sleep(METADATA_BATCH_RETRY_DELAY_MS * (attempt + 1), signal);
            }
        })();
        await batch.promise;
    }

    async getJobFileInfo(job, { useMP3, signal, transports, metadata }) {
        const batch = job.fileInfoBatch;
        const requestOptions = getFileInfoRequestOptions(useMP3, signal, transports);
        if (!batch) {
            return this.selectDownloadInfo((await this.tracksAPI.getFileInfo(job.sourceTrackId, requestOptions)).downloadInfo);
        }

        await this.ensureMetadataBatch(batch, (requestContext) => this.fillFileInfoBatch(batch, { useMP3, signal, transports, requestContext }), signal);

        const trackId = `${job.sourceTrackId}`.split(':')[0];
        const downloadInfo = batch.fileInfoBySourceTrackId.get(job.sourceTrackId) ?? batch.fileInfoByTrackId.get(trackId);
        if (downloadInfo) return downloadInfo;
        const replacement = batch.replacements?.get(job.sourceTrackId);
        if (replacement) {
            const track = await metadata;
            if (track?.trackSource === 'OWN_REPLACED_TO_UGC' && String(track.id) === trackId) return replacement;
        }

        this.logger.warn('Fetching track file info individually', { batchId: batch.id, trackId: job.sourceTrackId, batchFallback: batch.fallback ?? false });
        const singleInfo = this.selectDownloadInfo(
            (await this.tracksAPI.getFileInfo(job.sourceTrackId, { ...requestOptions, requestContext: { batchId: batch.id } })).downloadInfo,
        );
        if (singleInfo) batch.fileInfoBySourceTrackId.set(job.sourceTrackId, singleInfo);
        return singleInfo;
    }

    async getJobTrackMeta(job, { signal }) {
        const batch = job.trackMetaBatch;
        if (!batch) {
            return (await this.tracksAPI.getTracksMeta(job.sourceTrackId, { signal }))?.[0];
        }

        await this.ensureMetadataBatch(batch, (requestContext) => this.fillTrackMetaBatch(batch, { signal, requestContext }), signal);

        const trackId = `${job.sourceTrackId}`.split(':')[0];
        const trackMeta = batch.metadataBySourceTrackId.get(job.sourceTrackId) ?? batch.metadataByTrackId.get(trackId);
        if (trackMeta) return trackMeta;

        this.logger.warn('Fetching track metadata individually', { batchId: batch.id, trackId: job.sourceTrackId, batchFallback: batch.fallback ?? false });
        const singleMeta = (await this.tracksAPI.getTracksMeta(job.sourceTrackId, { signal, requestContext: { batchId: batch.id } }))?.[0];
        if (singleMeta) batch.metadataBySourceTrackId.set(job.sourceTrackId, singleMeta);
        return singleMeta;
    }

    getTrackCoverCacheKey(track, size) {
        return track?.coverUri ? `${size}:${track.coverUri}` : null;
    }

    trimCoverCache() {
        while (this.coverCache.size > COVER_CACHE_LIMIT) {
            const oldestKey = this.coverCache.keys().next().value;
            if (!oldestKey) return;
            this.coverCache.delete(oldestKey);
        }
    }

    async fetchTrackCoverCached(track, size = 400, options = {}) {
        const cacheKey = this.getTrackCoverCacheKey(track, size);
        if (!cacheKey) {
            return {
                buffer: await this.tracksAPI.fetchTrackCover(track, size, options),
                cacheHit: false,
            };
        }

        const cachedCoverPromise = this.coverCache.get(cacheKey);
        if (cachedCoverPromise) {
            return {
                buffer: await cachedCoverPromise,
                cacheHit: true,
            };
        }

        const coverPromise = this.fetchOptionalAsset((signal) => this.tracksAPI.fetchTrackCover(track, size, { signal }), 'cover', options)
            .then((buffer) => {
                if (!buffer && this.coverCache.get(cacheKey) === coverPromise) this.coverCache.delete(cacheKey);
                return buffer;
            })
            .catch((error) => {
                if (this.coverCache.get(cacheKey) === coverPromise) this.coverCache.delete(cacheKey);
                throw error;
            });
        this.coverCache.set(cacheKey, coverPromise);
        this.trimCoverCache();

        return {
            buffer: await coverPromise,
            cacheHit: false,
        };
    }

    updateJobStatus(job, status, extra = {}) {
        const previousStatus = job.status;
        job.status = status;

        const payload = {
            stage: extra.stage,
            trackId: job.trackId,
            sourceTrackId: job.sourceTrackId,
            status,
            previousStatus,
            metrics: extra.metrics,
        };

        this.logger.info('Track pipeline transition', payload);
        this.emit('stage-transition', payload);
    }

    getWeightedJobProgress(job) {
        return Object.entries(PIPELINE_PROGRESS_WEIGHTS).reduce((total, [stage, weight]) => total + (job.stageProgress?.[stage] ?? 0) * weight, 0);
    }

    updateJobProgress(job, stage, progress, reporter) {
        const safeProgress = Math.min(Math.max(progress, 0), 1);
        job.stageProgress ??= { metadata: 0, download: 0, ffmpeg: 0 };
        job.stageProgress[stage] = safeProgress;

        const weightedProgress = Math.min(Math.max(this.getWeightedJobProgress(job), 0), 1);
        job.progress = weightedProgress;
        reporter?.(job, weightedProgress);
        this.emit('progress', {
            trackId: job.trackId,
            sourceTrackId: job.sourceTrackId,
            status: job.status,
            stage,
            stageProgress: safeProgress,
            progress: weightedProgress,
        });
    }

    completeJobProgress(job, reporter) {
        job.stageProgress = {
            metadata: 1,
            download: 1,
            ffmpeg: 1,
        };
        job.progress = 1;
        reporter?.(job, 1);
        this.emit('progress', {
            trackId: job.trackId,
            sourceTrackId: job.sourceTrackId,
            status: job.status,
            progress: 1,
        });
    }

    attachStageLogging(stage) {
        stage.on('queued', (job, metrics) => {
            this.logger.info('Track pipeline queued', { stage: stage.name, trackId: job.trackId, metrics });
        });
        stage.on('retry', (job, error, attempt, metrics) => {
            job.retries[stage.name] = attempt;
            this.logger.warn('Track pipeline retry', {
                stage: stage.name,
                trackId: job.trackId,
                sourceTrackId: job.sourceTrackId,
                jobId: job.jobId,
                attempt,
                error: error?.message,
                cause: error?.cause?.message,
                stack: error?.stack,
                metrics,
            });
        });
        stage.on('failed', (job, error, metrics) => {
            this.logger.error('Track pipeline failed', {
                stage: stage.name,
                trackId: job.trackId,
                sourceTrackId: job.sourceTrackId,
                jobId: job.jobId,
                error: error?.message,
                cause: error?.cause?.message,
                stack: error?.stack,
                metrics,
            });
        });
        stage.on('concurrency-change', (changedStage, previousConcurrency, nextConcurrency, reason, metrics) => {
            this.logger.info('Track pipeline concurrency changed', { stage: changedStage.name, previousConcurrency, nextConcurrency, reason, metrics });
        });
    }

    createProgressReporter(totalTracks, jobs, callback) {
        const progressByTrack = new Map();
        const startedAt = Date.now();
        let lastSpeedSampleAt = startedAt;
        let lastSpeedSampleBytes = getObservedDownloadBytes(jobs);
        let smoothedSpeedBytesPerSecond = 0;
        let total = 0;
        let completed = 0;
        let lastReportedAt = 0;
        let pending = false;
        let timer;
        let statusLabel;

        const flush = () => {
            clearTimeout(timer);
            timer = undefined;
            if (!pending) return;
            pending = false;
            const overall = totalTracks > 0 ? (completed === totalTracks ? 1 : clamp(total / totalTracks, 0, 1)) : 0;
            const now = Date.now();
            lastReportedAt = now;
            const speedSampleDurationMs = now - lastSpeedSampleAt;

            if (speedSampleDurationMs >= PROGRESS_SPEED_SAMPLE_INTERVAL_MS) {
                const observedBytes = getObservedDownloadBytes(jobs);
                const bytesDelta = Math.max(0, observedBytes - lastSpeedSampleBytes);
                const instantSpeedBytesPerSecond = bytesDelta / (speedSampleDurationMs / 1000);

                if (instantSpeedBytesPerSecond > 0) {
                    smoothedSpeedBytesPerSecond =
                        smoothedSpeedBytesPerSecond > 0
                            ? smoothedSpeedBytesPerSecond * (1 - PROGRESS_SPEED_SMOOTHING) + instantSpeedBytesPerSecond * PROGRESS_SPEED_SMOOTHING
                            : instantSpeedBytesPerSecond;
                }

                lastSpeedSampleAt = now;
                lastSpeedSampleBytes = observedBytes;
            }

            const label = buildProgressStatusLabel({
                baseLabel: statusLabel ?? `${completed} / ${totalTracks}`,
                speedBytesPerSecond: smoothedSpeedBytesPerSecond,
                etaSeconds: getEtaSeconds(startedAt, overall, now),
            });
            callback(overall, overall, label);
        };
        const report = (job, progress, label) => {
            const previous = progressByTrack.get(job.jobId) ?? 0;
            progressByTrack.set(job.jobId, progress);
            total += progress - previous;
            completed += Number(progress >= 1) - Number(previous >= 1);
            statusLabel = label;
            pending = true;
            const remaining = PROGRESS_REPORT_INTERVAL_MS - (Date.now() - lastReportedAt);
            if (remaining <= 0 || completed === totalTracks) flush();
            else if (!timer) {
                timer = setTimeout(flush, remaining);
                timer.unref?.();
            }
        };
        report.flush = flush;
        report.dispose = () => {
            clearTimeout(timer);
            timer = undefined;
            pending = false;
        };
        return report;
    }

    async handleJobFailure(job, error, reporter) {
        job.status = 'failed';
        job.error = error;
        this.completeJobProgress(job, reporter);
        await this.cleanupJobTemp(job);
    }

    async cleanupJobTemp(job) {
        let removed = false;
        try {
            // An aborted queue may still have in-flight sidecar writes.
            await job.auxiliaryPromise;
            if (!job.tempDir) return true;
            await this.removeIfExistsDir(job.tempDir);
            removed = !fsSync.existsSync(job.tempDir);
            return removed;
        } catch (error) {
            this.logger.warn(`Failed to cleanup temp directory for ${job.trackId}:`, error);
            return false;
        } finally {
            job.resources?.release(job, removed);
        }
    }

    async cleanupJobsTemp(jobs) {
        const cleanupResults = await Promise.all(jobs.map((job) => this.cleanupJobTemp(job)));
        const remainingTempDirs = jobs.filter((job, index) => job?.tempDir && cleanupResults[index] === false && fsSync.existsSync(job.tempDir));

        if (remainingTempDirs.length > 0) {
            this.logger.warn('Some track temp directories were not deleted', {
                tempDirs: remainingTempDirs.map((job) => job.tempDir),
            });
        }
    }

    async writePlaylistM3U(jobs, subDirName) {
        const completedJobs = jobs.filter((job) => job.status === 'done' && job.outputFile);
        if (completedJobs.length === 0) return;

        const playlistDir = path.dirname(completedJobs[0].outputFile);
        const playlistName = removeInvalidCharsFromFilename(subDirName || 'playlist');
        const playlistPath = path.join(playlistDir, `${playlistName}.m3u`);
        const lines = ['#EXTM3U'];

        completedJobs.forEach((job) => {
            lines.push(path.basename(job.outputFile).replaceAll('\\', '/'));
        });

        await fs.writeFile(playlistPath, lines.join('\n') + '\n', 'utf8');
        this.logger.info('Playlist M3U saved', { playlistPath, tracks: completedJobs.length });
    }

    createPipelineStages({ options, useMP3, downloadReporter, resources }) {
        const ffmpegStage = new PipelineStage({
            name: 'ffmpeg',
            concurrency: options.ffmpegConcurrency,
            maxQueued: options.ffmpegMaxQueued,
            retries: options.ffmpegRetries,
            retryDelayMs: options.retryDelayMs,
            logger: this.logger,
            signal: options.signal,
            handler: async (job, { signal, metrics }) => {
                await this.processFfmpegJob(job, { signal, metrics, reporter: downloadReporter, directTags: options.directTags, directFlacMp4: options.directFlacMp4 });
            },
        });

        // Assets start alongside audio. Wait for them here so a slow cover or
        // lyrics response holds neither an audio slot nor a FFmpeg process.
        const assetsStage = new PipelineStage({
            name: 'assets',
            concurrency: options.auxiliaryConcurrency * 2,
            maxQueued: options.assetsMaxQueued,
            retries: options.downloadRetries,
            retryDelayMs: options.retryDelayMs,
            logger: this.logger,
            signal: options.signal,
            handler: async (job, { signal, waitFor }) => {
                const startedAt = Date.now();
                job.auxiliaryPromise ??= this.fetchJobAssets(job, { ...options, signal, resources });
                const [cover, lyrics] = await waitFor(job.auxiliaryPromise);
                throwIfAborted(signal);
                if (cover.status === 'rejected' || lyrics.status === 'rejected') {
                    job.auxiliaryPromise = undefined;
                    throw cover.reason ?? lyrics.reason;
                }
                Object.assign(job.metrics, cover.value, { auxiliaryWaitMs: Date.now() - startedAt });
                job.lyricsMeta = lyrics.value;
                this.updateJobProgress(job, 'download', 1, downloadReporter);
                const queuedAt = Date.now();
                await waitFor(ffmpegStage.push(job));
                job.metrics.ffmpegQueueWaitMs = Date.now() - queuedAt;
            },
        });

        const downloadStage = new PipelineStage({
            name: 'download',
            priority: options.prioritizeLongTracks ? (job) => job.metadata?.durationMs ?? 0 : undefined,
            concurrency: options.downloadConcurrency,
            maxQueued: options.downloadMaxQueued,
            retries: options.downloadRetries,
            retryDelayMs: options.retryDelayMs,
            logger: this.logger,
            signal: options.signal,
            handler: async (job, { signal, metrics, waitFor }) => {
                await this.processDownloadJob(job, {
                    signal,
                    metrics,
                    reporter: downloadReporter,
                    assetsStage,
                    waitFor,
                    resources,
                    options,
                });
            },
        });

        const metadataStage = new PipelineStage({
            name: 'metadata',
            concurrency: options.metadataConcurrency,
            maxQueued: options.metadataMaxQueued,
            retries: options.metadataRetries,
            retryDelayMs: options.retryDelayMs,
            logger: this.logger,
            signal: options.signal,
            handler: async (job, { signal, metrics, waitFor }) => {
                await this.processMetadataJob(job, {
                    signal,
                    metrics,
                    useMP3,
                    transports: options.transports,
                    reporter: downloadReporter,
                    downloadStage,
                    waitFor,
                });
            },
        });

        [metadataStage, downloadStage, assetsStage, ffmpegStage].forEach((stage) => {
            this.attachStageLogging(stage);
            stage.on('failed', (job, error) => {
                job.cleanupPromise = this.handleJobFailure(job, error, downloadReporter);
            });
        });

        return {
            metadataStage,
            downloadStage,
            assetsStage,
            ffmpegStage,
        };
    }

    logPipelineQueueMetrics(stages, jobs) {
        const stageMetrics = Object.fromEntries(stages.map((stage) => [stage.name, stage.getStats()]));
        const queueMetrics = {
            tracksCount: jobs.length,
            completed: jobs.filter((job) => job.status === 'done').length,
            failed: jobs.filter((job) => job.status === 'failed').length,
            stages: stageMetrics,
            jobs: this.summarizeJobMetrics(jobs),
        };

        this.logger.info('Track pipeline queue metrics', queueMetrics);
        return queueMetrics;
    }

    summarizeJobMetrics(jobs) {
        const downloadMetricsJobs = jobs.filter((job) => job?.metrics?.encrypted !== undefined);
        const downloadBytes = jobs.reduce((acc, job) => acc + (Number.isFinite(job?.metrics?.downloadBytes) ? job.metrics.downloadBytes : 0), 0);

        return {
            tracks: {
                total: jobs.length,
                completed: jobs.filter((job) => job.status === 'done').length,
                failed: jobs.filter((job) => job.status === 'failed').length,
                withDownloadMetrics: downloadMetricsJobs.length,
                encrypted: downloadMetricsJobs.filter((job) => job.metrics.encrypted).length,
                raw: downloadMetricsJobs.filter((job) => job.metrics.encrypted === false).length,
            },
            bytes: {
                download: downloadBytes,
            },
            cover: {
                saved: jobs.filter((job) => job?.metrics?.coverSaved).length,
                cacheHits: jobs.filter((job) => job?.metrics?.coverCacheHit).length,
            },
            timingsMs: {
                metadata: summarizeJobMetric(jobs, 'metadataMs'),
                download: summarizeJobMetric(jobs, 'downloadMs'),
                writeFinish: summarizeJobMetric(jobs, 'writeFinishMs'),
                audioPipeline: summarizeJobMetric(jobs, 'audioPipelineMs'),
                coverFetch: summarizeJobMetric(jobs, 'coverFetchMs'),
                coverWrite: summarizeJobMetric(jobs, 'coverWriteMs'),
                lyrics: summarizeJobMetric(jobs, 'lyricsMs'),
                resourceWait: summarizeJobMetric(jobs, 'resourceWaitMs'),
                assetsQueueWait: summarizeJobMetric(jobs, 'assetsQueueWaitMs'),
                auxiliaryWait: summarizeJobMetric(jobs, 'auxiliaryWaitMs'),
                ffmpegQueueWait: summarizeJobMetric(jobs, 'ffmpegQueueWaitMs'),
                downloadStage: summarizeJobMetric(jobs, 'downloadStageMs'),
                ffmpeg: summarizeJobMetric(jobs, 'ffmpegMs'),
            },
        };
    }

    startAdaptiveConcurrency({ metadataStage, downloadStage, ffmpegStage }, options, resources) {
        if (!options.adaptiveConcurrency) return () => {};
        const stages = [
            { stage: metadataStage, step: 2, increase: 0.85, decrease: 0.35 },
            { stage: ffmpegStage, step: 1, increase: 0.75, decrease: 0.25 },
        ].map((config) => ({ ...config, previous: config.stage.getStats(), lastChange: 0, idleWindows: 0 }));

        let lastLoop = performance.eventLoopUtilization();
        const interval = setInterval(() => {
            if (options.signal.aborted) return;
            const loop = performance.eventLoopUtilization();
            const loopLoad = performance.eventLoopUtilization(loop, lastLoop).utilization;
            lastLoop = loop;
            for (const state of stages) {
                const { stage, previous, step } = state;
                const current = stage.getStats();
                state.previous = current;
                const total = current.totalWorkerMs - previous.totalWorkerMs;
                if (total <= 0) continue;
                const busy = (current.workerBusyMs - previous.workerBusyMs) / total;
                const blocked = (current.workerBlockedMs - previous.workerBlockedMs) / total;
                const downstreamFull = stage === metadataStage && downloadStage.queue.length >= downloadStage.maxQueued;
                const pressure =
                    current.finalQueued > 0 ||
                    current.finalRunning >= stage.concurrency ||
                    current.backpressureWaitMs > previous.backpressureWaitMs ||
                    current.fullQueueWaits > previous.fullQueueWaits;
                const errors = current.failedJobs > previous.failedJobs || current.retries > previous.retries;
                const tuneProcessing = stage === ffmpegStage && options.tuneProcessing;
                const overloaded = tuneProcessing && (loopLoad > 0.9 || resources.diskCeiling < resources.reservedBytes);
                if (tuneProcessing) {
                    // A single busy interval can be a short burst of cover arrivals.
                    state.busyWindows = current.finalQueued && busy > 0.8 && !overloaded ? (state.busyWindows ?? 0) + 1 : 0;
                }
                state.idleWindows = !pressure && busy <= state.decrease ? state.idleWindows + 1 : 0;
                const now = Date.now();
                if (!errors && now - state.lastChange < options.adaptiveConcurrencyCooldownMs) continue;

                let reason;
                if (errors) reason = 'errors';
                else if (overloaded) reason = 'overload';
                else if (tuneProcessing ? state.busyWindows >= 2 : pressure && busy >= state.increase && blocked < 0.05 && !downstreamFull) reason = 'pressure';
                else if (state.idleWindows >= 3) reason = 'underutilized';
                if (!reason) continue;

                const next = clamp(
                    stage.concurrency + (reason === 'pressure' ? step : -step),
                    options[stage.name + 'MinConcurrency'],
                    options[stage.name + 'MaxConcurrency'],
                );
                if (stage.concurrency === next) continue;
                stage.setConcurrency(next, reason);
                state.lastChange = now;
                state.idleWindows = 0;
            }
        }, options.adaptiveConcurrencyIntervalMs);
        interval.unref?.();
        return () => clearInterval(interval);
    }

    async processMetadataJob(job, { signal, metrics, useMP3, transports, reporter, downloadStage, waitFor }) {
        throwIfAborted(signal);
        const metadataStartedAt = Date.now();
        this.updateJobStatus(job, 'fetching', { stage: 'metadata', metrics });
        this.updateJobProgress(job, 'metadata', 0.25, reporter);

        try {
            const metadata = this.getJobTrackMeta(job, { signal });
            const metadataResults = await Promise.allSettled([this.getJobFileInfo(job, { useMP3, signal, transports, metadata }), metadata]);
            throwIfAborted(signal);
            const failedRequest = metadataResults.find((result) => result.status === 'rejected');
            if (failedRequest) throw failedRequest.reason;
            const [trackDownloadInfo, trackMeta] = metadataResults.map((result) => result.value);

            if (!trackDownloadInfo?.url || !trackMeta) {
                throw new Error(`Failed to fetch track metadata or download URL: ${job.sourceTrackId}`);
            }

            job.trackId = trackDownloadInfo.trackId ?? `${job.sourceTrackId}`.split(':')[0];
            job.tempDirId = `${job.trackId}-${job.jobId}`;
            job.metadata = trackMeta;
            job.downloadUrl = trackDownloadInfo.url;
            const hosts = new Set();
            job.mirrors = [];
            if (URL.canParse(job.downloadUrl)) hosts.add(new URL(job.downloadUrl).host);
            for (const url of Array.isArray(trackDownloadInfo.urls) ? trackDownloadInfo.urls : []) {
                if (url === job.downloadUrl || !URL.canParse(url)) continue;
                const mirror = new URL(url);
                if (mirror.protocol !== 'https:' || hosts.has(mirror.host)) continue;
                hosts.add(mirror.host);
                job.mirrors.push(url);
            }
            job.codec = trackDownloadInfo.codec;
            job.bitrate = trackDownloadInfo.bitrate;
            job.transport = trackDownloadInfo.transport;
            job.key = trackDownloadInfo.key;
            job.fileExtension = getFileExtensionFromCodec(job.codec);

            job.metrics = {
                ...job.metrics,
                metadataMs: Date.now() - metadataStartedAt,
            };
            this.updateJobProgress(job, 'metadata', 1, reporter);
            await waitFor(downloadStage.push(job));
        } finally {
            if (!Number.isFinite(job.metrics?.metadataMs)) {
                job.metrics = {
                    ...job.metrics,
                    metadataMs: Date.now() - metadataStartedAt,
                };
            }
        }
    }

    async fetchOptionalAsset(fetchAsset, label, options = {}) {
        const { signal, resources = this.auxiliaryResources } = options;
        const retries = options.auxiliaryRetries ?? DEFAULT_PIPELINE_OPTIONS.auxiliaryRetries;
        const timeoutMs = options.auxiliaryTimeoutMs ?? DEFAULT_PIPELINE_OPTIONS.auxiliaryTimeoutMs;
        const retryDelayMs = options.auxiliaryRetryDelayMs ?? DEFAULT_PIPELINE_OPTIONS.auxiliaryRetryDelayMs;
        return resources.runAuxiliary(async () => {
            for (let attempt = 0; ; attempt++) {
                await resources.waitForNetwork(signal);
                const controller = new AbortController();
                const requestSignal = signal ? AbortSignal.any([signal, controller.signal]) : controller.signal;
                const timer = setTimeout(() => controller.abort(new Error(`${label} request timed out`)), timeoutMs);
                timer.unref?.();
                try {
                    return await fetchAsset(requestSignal);
                } catch (error) {
                    throwIfAborted(signal);
                    this.logger.warn(`Failed to fetch track ${label}`, { attempt: attempt + 1, error: error?.message });
                    if (error?.status === 429) resources.pauseDownloads(error.retryAfterMs);
                    if (error?.noRetry || attempt >= retries) return;
                } finally {
                    clearTimeout(timer);
                }
                await sleep(retryDelayMs * (attempt + 1), signal);
            }
        }, signal);
    }

    async fetchTrackLyrics(trackId, track, options = {}) {
        const useSyncLyrics = options.useSyncLyrics ?? store_js_1.getModSettings()?.downloader?.useSyncLyrics ?? true;
        if (!useSyncLyrics || !track?.lyricsInfo?.hasAvailableSyncLyrics) return;
        return this.fetchOptionalAsset((signal) => this.tracksAPI.getSyncLyrics(trackId, { signal }), 'lyrics', options);
    }

    async fetchAndSaveTrackCover(track, tempDir, options = {}) {
        const coverMetrics = {
            coverBytes: 0,
            coverCodec: null,
            coverFetchMs: 0,
            coverWriteMs: 0,
            coverSaved: false,
            coverCacheHit: false,
        };
        const coverFetchStartedAt = Date.now();
        const { buffer: coverBuffer, cacheHit } = await this.fetchTrackCoverCached(track, 400, options);
        coverMetrics.coverFetchMs = Date.now() - coverFetchStartedAt;
        coverMetrics.coverCacheHit = cacheHit;

        if (coverBuffer) {
            throwIfAborted(options.signal);
            coverMetrics.coverBytes = coverBuffer.length;
            coverMetrics.coverCodec = coverBuffer.length >= 3 && coverBuffer.readUIntBE(0, 3) === 0xffd8ff ? 'copy' : 'mjpeg';
            const coverWriteStartedAt = Date.now();
            await fs.writeFile(path.join(tempDir, '400x400.jpg'), coverBuffer);
            coverMetrics.coverWriteMs = Date.now() - coverWriteStartedAt;
            coverMetrics.coverSaved = true;
            this.logger.info('Cover saved to temp directory');
        }

        return coverMetrics;
    }

    fetchJobAssets(job, options) {
        const startedAt = Date.now();
        const lyrics = this.fetchTrackLyrics(job.trackId, job.metadata, options).finally(() => {
            job.metrics.lyricsMs = Date.now() - startedAt;
        });
        return Promise.allSettled([this.fetchAndSaveTrackCover(job.metadata, job.tempDir, options), lyrics]);
    }

    async downloadWithMirror(job, data, signal, transfer) {
        const { resources } = job;
        const controller = new AbortController();
        const combined = AbortSignal.any([signal, controller.signal]);
        const primaryFile = job.tempFile;
        const mirrorFile = primaryFile + '.mirror';
        let mirror, secondary;
        const finish = (result) => {
            if (result.success && mirror) controller.abort();
            return result;
        };
        job.lastByteAt = Date.now();
        job.sampleAt = job.lastByteAt;
        job.sampleBytes = 0;
        job.transferSize = undefined;
        resources.tailCandidates.set(job, (slot, queueRate) => {
            mirror = slot;
            const idleMs = Date.now() - job.lastByteAt;
            // Some file-info responses repeat one host. A fresh request can
            // still finish while the original connection is stalled.
            const alternate = job.mirrors.shift();
            job.metrics.rescue = { idleMs, originalBytes: job.bufferedBytes ?? 0, sameHost: !alternate };
            const source = { ...data, downloadURL: alternate ?? data.downloadURL };
            const watch = data.transport === 'raw' ? resources.watchMirror(job, slot, queueRate, combined) : undefined;
            secondary = this.downloadTrackFile(
                source,
                mirrorFile,
                (_progress, _windowProgress, { downloadedBytes, totalBytes }) => resources.setJobBytes(slot, downloadedBytes, totalBytes),
                { signal: combined, retrySignal: watch?.signal, beforeRetry: () => resources.waitForNetwork(combined) },
            )
                .finally(() => watch?.stop())
                .then((result) => {
                    if (result.error?.status === 429) resources.pauseDownloads(result.error.retryAfterMs);
                    if (result.success && job.transferSize && result.metrics.downloadBytes !== job.transferSize) {
                        return { success: false, error: new Error('Mirror content length mismatch') };
                    }
                    return finish(result);
                });
        });

        let useMirror = false;
        try {
            const primary = finish(await transfer(undefined, combined));
            if (!secondary) return primary;
            if (primary.error?.status === 429) controller.abort();
            const backup = await secondary;
            useMirror = !primary.success && backup.success;
            job.metrics.rescue.won = useMirror;
            if (useMirror) {
                job.tempFile = mirrorFile;
                return backup;
            }
            return primary;
        } finally {
            resources.tailCandidates.delete(job);
            if (mirror) {
                controller.abort();
                await Promise.allSettled([secondary]);
                // Both streams are closed. A failed unlink is retried by normal temp directory cleanup.
                await fs.rm(useMirror ? primaryFile : mirrorFile, { force: true }).catch(() => {});
                resources.finishMirror(job, mirror, useMirror);
            }
        }
    }

    async processDownloadJob(job, { signal, metrics, reporter, assetsStage, waitFor, resources, options }) {
        throwIfAborted(signal);
        const waitingAt = Date.now();
        await waitFor(resources.waitForDownload(job, signal));
        const startedAt = Date.now();
        job.metrics.resourceWaitMs = (job.metrics.resourceWaitMs ?? 0) + startedAt - waitingAt;
        this.updateJobStatus(job, 'downloading', { stage: 'download', metrics });

        const data = this.getJobData(job);
        job.outputFile ??= await this.getFinalTrackPath(data, job.fileExtension);
        if (!job.outputFile) throw this.createNoRetryError(`Track download canceled: ${job.trackId}`);
        job.tempDir ??= await this.createTempDirPath(data);
        if (!job.tempDir) throw new Error(`Failed to create temp directory for track: ${job.trackId}`);

        job.tempFile = path.join(job.tempDir, removeInvalidCharsFromFilename(`${job.trackId}.${job.codec}`));
        this.updateJobProgress(job, 'download', 0.05, reporter);
        job.auxiliaryPromise ??= this.fetchJobAssets(job, { ...options, signal, resources });

        if (data.transport === 'encraw') {
            this.updateJobStatus(job, 'decrypting', { stage: 'download', metrics });
        }

        let lastProgressAt = 0;
        const transfer = (destination, transferSignal = signal) =>
            this.downloadTrackFile(
                data,
                job.tempFile,
                (progress, _windowProgress, { downloadedBytes, totalBytes } = {}) => {
                    if (Number.isFinite(downloadedBytes)) {
                        resources.setJobBytes(job, downloadedBytes, totalBytes);
                    }
                    const now = Date.now();
                    job.lastByteAt = now;
                    job.transferSize = totalBytes;
                    if (now - lastProgressAt < 150 && progress < 0.8) return;
                    lastProgressAt = now;
                    this.updateJobProgress(job, 'download', 0.05 + clamp(progress / 0.8, 0, 1) * 0.85, reporter);
                },
                { signal: transferSignal, limitBytes: resources.limitBytes, destination },
            );
        if (options.streamFlac && job.codec === 'flac-mp4' && !job.streamAttempted && (resources.streams ?? 0) < 2) {
            job.streamAttempted = true;
            resources.streams = (resources.streams ?? 0) + 1;
            try {
                const [cover, lyrics] = await waitFor(job.auxiliaryPromise);
                if (cover.status === 'fulfilled' && lyrics.status === 'fulfilled') {
                    await this.ffmpeg.writeTrackFile(data, job.outputFile, job.tempDir, job.tempFile, job.fileExtension, lyrics.value?.lrc, {
                        signal,
                        coverCodec: cover.value.coverCodec,
                        streamTo: async (destination) => {
                            job.downloadResult = await transfer(destination);
                            if (!job.downloadResult.success) throw job.downloadResult.error;
                        },
                    });
                    job.streamed = true;
                }
            } catch (error) {
                throwIfAborted(signal);
                if (job.downloadResult?.success === false) {
                    resources.endTransfer(job);
                    if (job.downloadResult.error?.status === 429) resources.pauseDownloads(job.downloadResult.error.retryAfterMs);
                    throw job.downloadResult.error;
                }
                if (error.code && error.code !== 'EPIPE') throw error;
                this.logger.warn('Streaming remux failed, falling back to a seekable input', { trackId: job.trackId, code: error.code });
            } finally {
                resources.streams--;
            }
        }
        if (!job.streamed) {
            const canRecover = options.recoverTail && !job.metrics.rescue && data.downloadURL.startsWith('https://');
            job.downloadResult = canRecover ? await this.downloadWithMirror(job, data, signal, transfer) : await transfer();
        }
        const { success, error, metrics: audioMetrics } = job.downloadResult;
        if (error?.status === 429) resources.pauseDownloads(error.retryAfterMs);
        resources.endTransfer(job);
        throwIfAborted(signal);
        Object.assign(job.metrics, audioMetrics, { downloadStageMs: Date.now() - startedAt });
        if (!success) {
            const code = error?.cause?.code ?? error?.code;
            if (options.recoverTail && job.mirrors?.length && ['ECONNRESET', 'ETIMEDOUT', 'UND_ERR_CONNECT_TIMEOUT', 'UND_ERR_SOCKET'].includes(code)) {
                job.downloadUrl = job.mirrors.shift();
            }
            throw createDownloadError(job.trackId, error);
        }

        const queuedAt = Date.now();
        await waitFor(assetsStage.push(job));
        job.metrics.assetsQueueWaitMs = Date.now() - queuedAt;
    }

    async processFfmpegJob(job, { signal, metrics, reporter, directTags, directFlacMp4 }) {
        throwIfAborted(signal);
        const ffmpegStartedAt = Date.now();
        this.updateJobStatus(job, 'ffmpeg', { stage: 'ffmpeg', metrics });
        this.updateJobProgress(job, 'ffmpeg', 0, reporter);

        try {
            if (!job.streamed) {
                await this.ffmpeg.writeTrackFile(this.getJobData(job), job.outputFile, job.tempDir, job.tempFile, job.fileExtension, job.lyricsMeta?.lrc, {
                    signal,
                    coverCodec: job.metrics.coverCodec,
                    directTags,
                    directFlacMp4,
                });
            }
        } finally {
            job.metrics = {
                ...job.metrics,
                ffmpegMs: Date.now() - ffmpegStartedAt,
            };
        }

        this.updateJobStatus(job, 'done', { stage: 'ffmpeg', metrics });
        this.updateJobProgress(job, 'ffmpeg', 1, reporter);
        this.logger.info('Track downloaded', { trackId: job.trackId, outputFile: job.outputFile, metrics: job.metrics });

        // Cleanup is bounded separately. Bytes stay reserved until the files
        // have been removed, and runTrackPipeline awaits every cleanupPromise.
        job.cleanupPromise = this.cleanupJobTemp(job);
        await job.resources.scheduleCleanup(job.cleanupPromise);
    }

    async runTrackPipeline(trackIds, subDirName, callback, options = {}) {
        const pipelineOptions = this.createPipelineOptions(options);
        const resources = new DownloadResources(pipelineOptions, this.bandwidthClock);
        const losslessBatch = trackIds.length > 1 && !pipelineOptions.useMP3;
        resources.preferRaw = pipelineOptions.preferRaw ?? losslessBatch;
        pipelineOptions.directFlacMp4 ??= losslessBatch;
        pipelineOptions.recoverTail =
            trackIds.length > pipelineOptions.downloadConcurrency &&
            ['adaptive', 'maximum'].includes(pipelineOptions.concurrencyPreset) &&
            !resources.limitBytes &&
            !pipelineOptions.streamFlac;
        const settings = store_js_1.getModSettings()?.downloader;
        const outputRoot = pipelineOptions.outputDir ?? (settings?.useDefaultPath ? settings.defaultPath : undefined);
        const normalizedSubDirName = subDirName ? removeInvalidCharsFromFilename(subDirName) : undefined;
        const outputDir = outputRoot && normalizedSubDirName ? path.join(outputRoot, normalizedSubDirName) : outputRoot;
        const controller = pipelineOptions.signal ? null : new AbortController();
        pipelineOptions.signal = pipelineOptions.signal ?? controller.signal;
        if (controller) {
            this.activeAbortControllers.add(controller);
        }

        const { useMP3 } = pipelineOptions;

        const jobs = trackIds.map((trackId, index) => ({
            jobId: `${index}:${trackId}`,
            trackId: `${trackId}`.split(':')[0],
            sourceTrackId: trackId,
            status: 'queued',
            subDirName: outputRoot ? undefined : normalizedSubDirName,
            outputDir,
            retries: {},
            metrics: {},
            resources,
            progress: 0,
            stageProgress: {
                metadata: 0,
                download: 0,
                ffmpeg: 0,
            },
        }));
        const reporter = this.createProgressReporter(trackIds.length, jobs, callback);

        this.createFileInfoBatches(jobs);
        this.createTrackMetaBatches(jobs);
        jobs.forEach((job) => this.updateJobProgress(job, 'metadata', 0, reporter));

        const { metadataStage, downloadStage, assetsStage, ffmpegStage } = this.createPipelineStages({
            options: pipelineOptions,
            useMP3,
            downloadReporter: reporter,
            resources,
        });
        const stages = [metadataStage, downloadStage, assetsStage, ffmpegStage];
        const stopAdaptiveConcurrency = this.startAdaptiveConcurrency({ metadataStage, downloadStage, ffmpegStage }, pipelineOptions, resources);
        const stopDownloads = startDownloadTuning(downloadStage, resources, pipelineOptions, TMP_PATH, metadataStage);
        const startedAt = performance.now();
        const cpuStartedAt = process.cpuUsage();
        const eventLoop = monitorEventLoopDelay({ resolution: 20 });
        eventLoop.enable();
        let queueMetrics;

        try {
            throwIfAborted(pipelineOptions.signal);
            if (outputRoot && normalizedSubDirName && trackIds.length) await fs.mkdir(outputDir, { recursive: true });
            await resources.refreshDiskSpace(fsSync.existsSync(TMP_PATH) ? TMP_PATH : path.dirname(TMP_PATH));
            for (const job of jobs) {
                await metadataStage.push(job);
            }

            await metadataStage.onIdle();
            metadataStage.stopMetrics();
            if (pipelineOptions.recoverTail) await resources.drainDownloads(downloadStage, pipelineOptions.signal);
            else await downloadStage.onIdle();
            downloadStage.stopMetrics();
            await assetsStage.onIdle();
            assetsStage.stopMetrics();
            await ffmpegStage.onIdle();
            ffmpegStage.stopMetrics();
        } finally {
            stopAdaptiveConcurrency();
            try {
                stopDownloads(!pipelineOptions.signal.aborted && jobs.every((job) => job.status === 'done'));
            } catch (error) {
                this.logger.warn('Failed to store download profile', { error: error.message });
            }
            // Aborting push() can exit the producer loop while workers still
            // hold streams or files. Let them settle before removing inputs.
            await Promise.all(stages.map((stage) => stage.onIdle()));
            await Promise.all(jobs.map((job) => job.cleanupPromise));
            stages.forEach((stage) => stage.stopMetrics());
            queueMetrics = this.logPipelineQueueMetrics(stages, jobs);
            if (pipelineOptions.signal?.aborted) {
                await this.cleanupJobsTemp(jobs);
            }
            if (controller) {
                this.activeAbortControllers.delete(controller);
            }
            if (!pipelineOptions.signal?.aborted) reporter.flush();
            reporter.dispose();
            eventLoop.disable();
            const cpu = process.cpuUsage(cpuStartedAt);
            this.logger.info(
                'Track download benchmark ' +
                    JSON.stringify({
                        schemaVersion: 1,
                        implementation: 'pipeline-v3',
                        playlistHash: createHash('sha256').update(JSON.stringify(trackIds)).digest('hex'),
                        elapsedMs: roundMetric(performance.now() - startedAt),
                        mainProcessCpuMs: roundMetric((cpu.user + cpu.system) / 1000),
                        eventLoopP99Ms: roundMetric(eventLoop.percentile(99) / 1e6),
                        eventLoopMaxMs: roundMetric(eventLoop.max / 1e6),
                        peakBufferedBytes: resources.peakBufferedBytes,
                        transferredBytes: resources.transferredBytes,
                        rateLimits: resources.rateLimits,
                        maxBufferedBytes: resources.maxBufferedBytes,
                        canceled: pipelineOptions.signal.aborted,
                        useMP3,
                        useSyncLyrics: pipelineOptions.useSyncLyrics,
                        concurrencyPreset: pipelineOptions.concurrencyPreset ?? store_js_1.getModSettings()?.downloader?.concurrencyPreset ?? 'adaptive',
                        ...queueMetrics,
                    }),
            );
        }

        const failedJobs = jobs.filter((job) => job.status === 'failed');
        if (failedJobs.length > 0) {
            this.logger.warn('Track pipeline completed with failed jobs', {
                failed: failedJobs.map((job) => ({ trackId: job.trackId, error: job.error?.message })),
            });
        }

        return {
            jobs,
            queueMetrics,
        };
    }

    async downloadMultipleTracks(trackIds, subDirName, callback, options = {}) {
        await this.waitUntilReady();

        const downloaderSettings = store_js_1.getModSettings()?.downloader;
        const hasDefaultOutputPath = downloaderSettings?.useDefaultPath && downloaderSettings?.defaultPath;
        let outputDir = options.outputDir;

        if (!hasDefaultOutputPath && !outputDir) {
            this.logger.log('No default output path set, asking user to select output directory.');
            callback(0, 0, 'Выберите папку...');
            outputDir = await this.handleOutputDirDialog(downloaderSettings?.defaultPath);
            if (!outputDir) {
                setTimeout(() => callback(-1, -1), 1000);
                return;
            }
        }

        this.logger.log(`Downloading multiple tracks: ${trackIds?.length}`);

        callback(0, 0, 'Подготовка...');

        const pipelineResult = await this.runTrackPipeline(trackIds, subDirName, callback, {
            ...options,
            outputDir,
        });
        const { jobs } = pipelineResult;
        if (options.signal?.aborted) {
            this.logger.info('Multiple track download canceled');
            return pipelineResult;
        }

        if (downloaderSettings?.addM3UToPlaylists) {
            await this.writePlaylistM3U(jobs, subDirName);
        }

        this.logger.log('All tracks downloaded');

        setTimeout(() => callback(-1, -1), 5000);
        return pipelineResult;
    }

    async importTracksFromUrl(
        rawURL,
        callback = (x, b, s) => {
            return null;
        },
        options = {},
    ) {
        if (!rawURL || typeof rawURL !== 'string') {
            throw new Error('Track or playlist URL is required');
        }

        const normalizedURL = rawURL.trim();
        if (!/^https?:\/\//i.test(normalizedURL)) {
            throw new Error('Only HTTP(S) links are supported');
        }

        if (isYandexMusicLink(normalizedURL)) {
            throw new Error('Ссылки на Яндекс Музыку здесь не поддерживаются');
        }

        return await this.ytDlp.downloadTracksFromUrl(normalizedURL, callback, options);
    }

    async prefetchTracksFromUrl(rawURL) {
        if (!rawURL || typeof rawURL !== 'string') {
            throw new Error('Track or playlist URL is required');
        }

        const normalizedURL = rawURL.trim();
        if (!/^https?:\/\//i.test(normalizedURL)) {
            throw new Error('Only HTTP(S) links are supported');
        }

        if (isYandexMusicLink(normalizedURL)) {
            throw new Error('РЎСЃС‹Р»РєРё РЅР° РЇРЅРґРµРєСЃ РњСѓР·С‹РєСѓ Р·РґРµСЃСЊ РЅРµ РїРѕРґРґРµСЂР¶РёРІР°СЋС‚СЃСЏ');
        }

        return await this.ytDlp.prefetchTracksFromUrl(normalizedURL);
    }

    async importTrackFromUrl(
        rawURL,
        callback = (x, b, s) => {
            return null;
        },
        options = {},
    ) {
        const importedTracks = await this.importTracksFromUrl(rawURL, callback, options);
        const [firstTrack] = importedTracks.tracks;

        if (!firstTrack) {
            throw new Error('Failed to import audio from URL');
        }

        return firstTrack;
    }

    async downloadTrack(data, callback, options = {}) {
        const fileExtension = getFileExtensionFromCodec(data.codec);

        const finalTrackPath = await this.getFinalTrackPath(data, fileExtension);
        if (!finalTrackPath) return;

        const tempDirPath = await this.createTempDirPath(data);
        if (!tempDirPath) return;

        const tempTrackPath = path.join(tempDirPath, removeInvalidCharsFromFilename(`${data.trackId}.${data.codec}`));

        callback(0, 0);

        try {
            const results = await Promise.allSettled([
                this.downloadTrackFile(
                    data,
                    tempTrackPath,
                    (progressRenderer, progressWindow) => {
                        callback(progressRenderer, progressWindow);
                    },
                    options,
                ),
                this.fetchAndSaveTrackCover(data.track, tempDirPath, options),
                this.fetchTrackLyrics(data.trackId, data.track, options),
            ]);
            throwIfAborted(options.signal);
            const failed = results.find((result) => result.status === 'rejected');
            if (failed) throw failed.reason;
            const [downloadResult, coverMetrics, lyricsMeta] = results.map((result) => result.value);
            const trackMetrics = {
                ...downloadResult.metrics,
                ...coverMetrics,
            };

            if (!downloadResult.success) {
                throw createDownloadError(data.trackId, downloadResult.error);
            }

            const ffmpegStartedAt = Date.now();
            try {
                await this.ffmpeg.writeTrackFile(data, finalTrackPath, tempDirPath, tempTrackPath, fileExtension, lyricsMeta?.lrc, {
                    ...options,
                    coverCodec: coverMetrics.coverCodec,
                });
            } finally {
                trackMetrics.ffmpegMs = Date.now() - ffmpegStartedAt;
            }

            callback(1.0, 1.0);
            this.logger.info('Track downloaded', { metrics: trackMetrics });
        } finally {
            await this.removeIfExistsDir(tempDirPath);
        }
    }
}

exports.TrackDownloader = TrackDownloader;

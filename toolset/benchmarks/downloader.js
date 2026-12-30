'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { traceTail } = require('./tailTrace.js');

const digest = (value) => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const round = (n) => Math.round(n * 100) / 100;

async function fileHash(file, signal) {
    const hash = createHash('sha256');
    for await (const chunk of fs.createReadStream(file, { signal, highWaterMark: 1024 * 1024 })) hash.update(chunk);
    return hash.digest('hex');
}

async function playlistSnapshot(api, playlist, signal) {
    const response = await api.request('GET', 'playlist/' + playlist, {
        searchParams: { 'rich-tracks': false, 'resume-stream': false },
        signal,
    });
    const data = response.data?.result ?? response.data;
    if (data?.playlistUuid !== playlist || !data.tracks?.length || data.tracks.length !== data.trackCount) return null;
    return data.tracks.map(({ id, albumId }) => (albumId ? id + ':' + albumId : String(id)));
}

function tuning(concurrency) {
    const defaults = { concurrencyPreset: 'adaptive', speedLimitMbps: 0, prioritizeLongTracks: true };
    if (concurrency === 'adaptive') return defaults;
    return {
        ...defaults,
        downloadConcurrency: concurrency,
        downloadMinConcurrency: 1,
        adaptiveDownloads: false,
        adaptiveConcurrency: false,
        adaptiveResources: false,
    };
}

async function checkFiles(jobs, folder, signal) {
    const formats = {};
    const hashes = [];
    const files = new Set();
    for (const job of jobs) {
        if (job.status !== 'done') continue;
        const file = fs.realpathSync(job.outputFile);
        if (path.dirname(file) !== folder || !fs.statSync(file).size) throw new Error();
        const ext = path.extname(file).toLowerCase().slice(1);
        const format = ['flac', 'm4a', 'aac', 'mp3', 'mp4'].includes(ext) ? ext : 'other';
        formats[format] = (formats[format] ?? 0) + 1;
        files.add(file);
        hashes.push(await fileHash(file, signal));
    }
    return { formats, files: files.size, outputHash: digest(hashes) };
}

async function measure(context, ids, index) {
    const { options, TrackDownloader, window, log, signal } = context;
    const { work, concurrency, baseline } = options;
    const output = 'run-' + index;
    const folder = path.join(work, output);
    const dl = new TrackDownloader(window);
    const api = await dl.waitUntilReady();
    const settings = tuning(concurrency);
    const recovery = options.recovery === 'compare' ? ('ABBABAAB'[(index - 1) % 8] === 'A' ? 'tail' : 'playlist') : options.recovery;
    if (options.adaptiveStart !== undefined) settings.downloadConcurrency = options.adaptiveStart;
    if (baseline) Object.assign(settings, { preferRaw: false, directFlacMp4: false });
    const effective = dl.createPipelineOptions(settings);
    const adaptive = concurrency === 'adaptive';
    if (effective.useMP3 || effective.useSyncLyrics || effective.adaptiveDownloads !== adaptive || (!adaptive && effective.downloadConcurrency !== concurrency)) {
        log('Сборка не поддерживает запрошенные настройки.');
        throw new Error();
    }
    const calls = { fileBatches: 0, fileSingles: 0, metadataBatches: 0, metadataSingles: 0 };
    for (const name of ['getFileInfo', 'getFileInfoBatch', 'getTracksMeta']) {
        const original = api[name].bind(api);
        api[name] = (first, ...rest) => {
            if (name === 'getFileInfoBatch') calls.fileBatches++;
            else if (name === 'getFileInfo') calls.fileSingles++;
            else if (Array.isArray(first)) calls.metadataBatches++;
            else calls.metadataSingles++;
            return original(first, ...rest);
        };
    }

    const writers = {};
    const writeTrackFile = dl.ffmpeg.writeTrackFile.bind(dl.ffmpeg);
    dl.ffmpeg.writeTrackFile = async (...args) => {
        const method = await writeTrackFile(...args);
        const writer = typeof method === 'string' ? method : 'unknown';
        writers[writer] = (writers[writer] ?? 0) + 1;
        return method;
    };
    const done = [];
    const tail = traceTail(dl);
    const stopWatching = recovery === 'playlist' ? require('./playlistRecovery.js').watchPlaylist(dl) : undefined;
    dl.on('stage-transition', ({ status }) => {
        if (status !== 'done') return;
        done.push(performance.now());
        if (done.length % 50 === 0) log('Готово ' + done.length + ' из ' + ids.length);
    });
    let peakRssBytes = process.memoryUsage.rss();
    const monitor = setInterval(() => {
        peakRssBytes = Math.max(peakRssBytes, process.memoryUsage.rss());
    }, 250);
    let resultData;
    const cpuStart = process.cpuUsage();
    const started = performance.now();
    let elapsedMs, cpu;
    try {
        resultData = await dl.downloadMultipleTracks(ids, output, () => {}, { ...settings, signal, outputDir: work });
        elapsedMs = round(performance.now() - started);
        cpu = process.cpuUsage(cpuStart);
    } finally {
        clearInterval(monitor);
        stopWatching?.();
    }
    const { jobs, queueMetrics } = resultData;
    signal.throwIfAborted();
    log('Проверка файлов вне времени замера…');
    const verified = await checkFiles(jobs, folder, signal);
    const { completed, failed, stages } = queueMetrics;
    const bytes = queueMetrics.jobs.bytes.download;
    const stage = stages.download;
    const concurrencyChanges = stage.concurrencyChanges.length;
    const complete = completed === ids.length && verified.files === ids.length && !failed && bytes > 0;
    const correctLimit = adaptive
        ? options.adaptiveStart === undefined || stage.initialConcurrency === options.adaptiveStart
        : stage.initialConcurrency === concurrency && stage.concurrency === concurrency && !concurrencyChanges;
    const valid = complete && correctLimit;
    const result = {
        index,
        recovery,
        valid,
        completed,
        failed,
        ...verified,
        bytes,
        elapsedMs,
        mainProcessCpuMs: round((cpu.user + cpu.system) / 1000),
        writers,
        peakRssBytes,
        streamBytes: jobs.reduce((sum, job) => sum + (job.streamed ? job.metrics.downloadBytes : 0), 0),
        rescueAttempts: jobs.filter((job) => job.metrics?.rescue).length,
        rescueWins: jobs.filter((job) => job.metrics?.rescue?.won).length,
        t95Ms: done.length >= Math.ceil(ids.length * 0.95) ? round(done[Math.ceil(ids.length * 0.95) - 1] - started) : null,
        peakBufferedBytes: jobs[0]?.resources?.peakBufferedBytes,
        transferredBytes: jobs[0]?.resources?.transferredBytes,
        resumedBytes: jobs.reduce((total, job) => total + (job.metrics?.resumedFrom ?? 0), 0),
        mbps: round((bytes * 8) / elapsedMs / 1000),
        lastThreeMs: done.length >= 4 ? round(done.at(-1) - done.at(-4)) : null,
        ...tail(jobs, started),
        ugc: jobs.filter((job) => job.metadata?.trackSource === 'UGC').length,
        replacements: jobs.filter((job) => job.metadata?.trackSource === 'OWN_REPLACED_TO_UGC').length,
        calls,
        initialConcurrency: stage.initialConcurrency,
        finalConcurrency: stage.concurrency,
        concurrencyChanges,
        retries: stage.retries,
        rateLimits: jobs[0]?.resources?.rateLimits ?? 0,
        raw: queueMetrics.jobs.tracks.raw,
        encrypted: queueMetrics.jobs.tracks.encrypted,
    };
    log('Прогон ' + index + ' — ' + completed + '/' + ids.length + ', ' + round(elapsedMs / 1000) + ' с, ' + result.mbps + ' Мбит/с, ошибок ' + failed);
    if (path.relative(folder, fs.realpathSync(folder))) throw new Error();
    fs.rmSync(folder, { recursive: true, maxRetries: 4, retryDelay: 250 });
    return result;
}

function average(runs) {
    if (!runs.length) return null;
    const totalMs = runs.reduce((sum, entry) => sum + entry.elapsedMs, 0);
    const totalBytes = runs.reduce((sum, entry) => sum + entry.bytes, 0);
    return { elapsedMs: round(totalMs / runs.length), mbps: round((totalBytes * 8) / totalMs / 1000) };
}

exports.benchmark = async (context) => {
    const { api, root, appDir, options, store, signal, log } = context;
    const { build, playlist, concurrency, runs, work } = options;
    const ids = await playlistSnapshot(api, playlist, signal);
    if (!ids) {
        log('Не удалось получить полный непустой список треков.');
        return 1;
    }
    const playlistHash = digest(ids);
    log('Треков ' + ids.length + ', SHA-256 списка ' + playlistHash + ', конкурентность ' + concurrency);
    store.set('modSettings.downloader', {
        ...store.getModSettings().downloader,
        useMP3: false,
        useSyncLyrics: false,
        addM3UToPlaylists: false,
        useDefaultPath: false,
        speedLimitMbps: 0,
    });
    const report = {
        startedAt: new Date().toISOString(),
        source: build ? path.relative(root, build) : 'src',
        ffmpegHash: await fileHash(path.join(appDir, 'ffmpeg.exe'), signal),
        playlistHash,
        tracks: ids.length,
        compound: ids.filter((id) => id.includes(':')).length,
        concurrency,
        baseline: options.baseline,
        adaptiveStart: options.adaptiveStart,
        requestedRuns: runs,
        runs: [],
    };
    const file = path.join(root, 'builds', 'benchmarks', Date.now() + '-' + path.basename(work) + '.json');
    for (let index = 1; index <= runs; index++) {
        signal.throwIfAborted();
        const disk = fs.statfsSync(work);
        if (disk.bavail * disk.bsize < 1024 ** 3 + ids.length * 32 * 1024 ** 2) {
            log('Недостаточно места для временных файлов.');
            return 1;
        }
        log('Запуск ' + index + ' из ' + runs);
        const result = await measure(context, ids, index);
        report.runs.push(result);
        const valid = report.runs.filter((entry) => entry.valid);
        report.mean = average(valid);
        if (options.recovery === 'compare') {
            report.byRecovery = {
                tail: average(valid.filter((run) => run.recovery === 'tail')),
                playlist: average(valid.filter((run) => run.recovery === 'playlist')),
            };
        }
        report.sameOutputs = report.runs.every((entry) => entry.outputHash === result.outputHash && entry.bytes === result.bytes);
        fs.writeFileSync(file, JSON.stringify(report, null, 2) + '\n', { flag: index === 1 ? 'wx' : 'w' });
        log('Отчёт ' + path.relative(root, file));
        if (!result.valid || result.rateLimits) {
            log('Серия остановлена из-за неполного результата, ограничения сервиса или несовпадения настроек.');
            return 1;
        }
    }
    if (!report.sameOutputs) log('Между прогонами изменились байты или содержимое файлов.');
    if (report.byRecovery) {
        for (const [mode, mean] of Object.entries(report.byRecovery)) {
            log((mode === 'tail' ? 'Только финиш' : 'Вся очередь') + ' — ' + round(mean.elapsedMs / 1000) + ' с, ' + mean.mbps + ' Мбит/с.');
        }
    } else log('Среднее за ' + runs + ' — ' + round(report.mean.elapsedMs / 1000) + ' с, ' + report.mean.mbps + ' Мбит/с.');
    return 0;
};

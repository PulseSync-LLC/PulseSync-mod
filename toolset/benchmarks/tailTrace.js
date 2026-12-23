'use strict';

const path = require('node:path');

// Keep only numeric timings and anonymous playlist positions in the report.
// A temp directory identifies an individual job even for repeated tracks and retries.
function traceTail(downloader) {
    const attempts = new Map();
    const completed = [];
    const update = downloader.updateJobStatus.bind(downloader);
    downloader.updateJobStatus = (job, status, extra) => {
        if (status === 'done') completed.push({ job, end: performance.now() });
        return update(job, status, extra);
    };
    const download = downloader.downloadTrackFile.bind(downloader);
    downloader.downloadTrackFile = async (data, file, progress, options) => {
        const dir = path.dirname(file);
        if (!attempts.has(dir)) attempts.set(dir, []);
        const start = performance.now();
        const sample = { start, firstMs: null, maxGapMs: 0, bytes: 0, mirror: file.endsWith('.mirror') };
        options?.retrySignal?.addEventListener(
            'abort',
            () => {
                sample.reconnectMs = Math.round(performance.now() - start);
                sample.reconnectBytes = sample.bytes;
            },
            { once: true },
        );
        attempts.get(dir).push(sample);
        let last = start;
        const tick = (now) => {
            if (now - last > sample.maxGapMs) {
                sample.maxGapMs = Math.round(now - last);
                sample.gapAtBytes = sample.bytes;
                sample.gapStartMs = Math.round(last - start);
            }
            last = now;
        };
        const result = await download(
            data,
            file,
            (fraction, value, info) => {
                const now = performance.now();
                tick(now);
                sample.firstMs ??= Math.round(now - start);
                sample.bytes = info.downloadedBytes;
                sample.total = info.totalBytes;
                progress(fraction, value, info);
            },
            options,
        );
        const end = performance.now();
        tick(end);
        sample.durationMs = Math.round(end - start);
        sample.outcome = result.success ? 'ok' : options?.signal?.aborted ? 'canceled' : 'error';
        sample.resumedBytes = result.metrics?.resumedFrom ?? 0;
        return result;
    };
    return (jobs, started) => {
        const positions = new Map(jobs.map((job, index) => [job, index + 1]));
        const rows = completed.map(({ job, end }) => {
            const m = job.metrics;
            return {
                position: positions.get(job),
                doneMs: Math.round(end - started),
                ugc: job.metadata?.trackSource === 'UGC',
                audioMs: m.downloadStageMs,
                waitForResourcesMs: m.resourceWaitMs,
                waitForAssetsMs: m.auxiliaryWaitMs,
                coverMs: m.coverFetchMs,
                writeMs: m.ffmpegMs,
                mirrorWon: m.rescue?.won,
                sameHost: m.rescue?.sameHost,
                requests: (attempts.get(job.tempDir) ?? []).map(({ start, ...sample }) => ({ startMs: Math.round(start - started), ...sample })),
            };
        });
        const durations = rows
            .map((r) => r.audioMs)
            .filter(Number.isFinite)
            .sort((a, b) => a - b);
        const percentile = (fraction) => durations[Math.ceil(durations.length * fraction) - 1];
        const slow = rows.filter((r) => r.audioMs >= 10000 || r.requests.some((q) => q.reconnectMs || q.maxGapMs >= 3000));
        return {
            tail: rows.slice(-6),
            transfers: {
                p50Ms: percentile(0.5),
                p95Ms: percentile(0.95),
                p99Ms: percentile(0.99),
                maxMs: durations.at(-1),
                over10s: durations.filter((ms) => ms >= 10000).length,
                gaps3s: rows.filter((r) => r.requests.some((q) => q.maxGapMs >= 3000)).length,
                slow,
            },
        };
    };
}

module.exports = { traceTail };

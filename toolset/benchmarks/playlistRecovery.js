'use strict';

// Experimental in-place reconnects. Only a benchmark-created downloader gets
// these hooks; a regular download keeps the normal last-wave mirror policy.
function watchPlaylist(downloader) {
    const active = new Map();
    const create = downloader.createPipelineStages.bind(downloader);
    let timer;
    downloader.createPipelineStages = (context) => {
        const stages = create(context);
        const { resources, options } = context;
        if (options.recoverTail) timer = observe(stages.downloadStage, resources, options.signal, active);
        return stages;
    };

    const withMirror = downloader.downloadWithMirror.bind(downloader);
    downloader.downloadWithMirror = async (job, data, signal, transfer) => {
        const file = job.tempFile;
        if (data.transport !== 'raw' || job.retries.download) return withMirror(job, data, signal, transfer);
        const probe = { job, start: Date.now(), bytes: 0, retry: new AbortController() };
        active.set(file, probe);
        try {
            return await withMirror(job, data, signal, transfer);
        } finally {
            active.delete(file);
        }
    };

    const download = downloader.downloadTrackFile.bind(downloader);
    downloader.downloadTrackFile = (data, file, progress, options) => {
        const probe = active.get(file);
        // The backup uses a separate path and its own watchdog.
        if (!probe) return download(data, file, progress, options);
        return download(data, file, progress, {
            ...options,
            retrySignal: probe.retry.signal,
            beforeRetry: () => probe.job.resources.waitForNetwork(options.signal),
        });
    };
    return () => clearInterval(timer);
}

function observe(stage, resources, signal, active) {
    let last = Date.now();
    let previous = resources.transferredBytes;
    let nextRetry = 0;
    const timer = setInterval(() => {
        const now = Date.now();
        const elapsed = now - last;
        const moved = resources.transferredBytes - previous;
        last = now;
        previous = resources.transferredBytes;
        if (signal.aborted || resources.rateLimits || !stage.queue.length || elapsed > 1000 || elapsed <= 0 || moved <= 0 || resources.transferring < 2) return;
        const share = moved / elapsed / resources.transferring;
        let worst;
        let score = 0;
        for (const probe of active.values()) {
            const { job } = probe;
            if (probe.retry.signal.aborted || !resources.tailCandidates.has(job)) continue;
            const bytes = job.bufferedBytes ?? 0;
            const idle = now - job.lastByteAt;
            let severity = idle >= 3000 ? idle : 0;
            if (now - probe.start >= 3000) {
                const rate = (bytes - probe.bytes) / (now - probe.start);
                probe.bytes = bytes;
                probe.start = now;
                if (rate > 0 && rate < share / 4 && job.transferSize - bytes > 8000 * rate) severity ||= 1000;
            }
            if (severity > score && (!job.transferSize || bytes < job.transferSize)) {
                worst = probe;
                score = severity;
            }
        }
        // Reuse a single existing transfer slot, with at most one reconnect
        // per job and per second across the whole queue.
        if (!worst || now < nextRetry) return;
        nextRetry = now + 1000;
        worst.retry.abort(new Error('Slow playlist transfer'));
    }, 500);
    timer.unref?.();
    return timer;
}

module.exports = { watchPlaylist };

const { statfs } = require('fs').promises;
const { performance } = require('perf_hooks');
const { sleep, throwIfAborted } = require('./pipelineStage.js');

const MIB = 1024 * 1024;
const DEFAULT_BUDGET = 512 * MIB;
const MAX_BUDGET = 2048 * MIB;
const MAX_AUXILIARY_CONCURRENCY = 24;
const TAIL_STALL_MS = 1500;
const MAX_MIRRORS = 2;

function isSlowTransfer(job, now, queueRate) {
    if (now - job.lastByteAt >= TAIL_STALL_MS) return true;
    if (!job.transferSize) return false;
    const elapsed = now - job.sampleAt;
    if (elapsed < TAIL_STALL_MS) return false;
    const bytes = job.bufferedBytes ?? 0;
    const rate = (bytes - job.sampleBytes) / elapsed;
    job.sampleAt = now;
    job.sampleBytes = bytes;
    if (rate <= 0 || queueRate <= 0) return false;

    // At a quarter of the aggregate rate a full second copy must still
    // have a twofold advantage over just waiting for the remaining bytes.
    const remainingMs = (job.transferSize - bytes) / rate;
    return remainingMs > 3000 && remainingMs > (8 * job.transferSize) / queueRate;
}

// Reserve capacity synchronously when waking a waiter. A single release must
// not wake the entire playlist or allow multiple transfers to claim one slot.
class CapacityQueue {
    constructor() {
        this.waiters = new Set();
    }

    acquire(reserve, signal) {
        throwIfAborted(signal);
        if (reserve()) return;
        return new Promise((resolve, reject) => {
            const abort = () => {
                this.waiters.delete(wake);
                reject(signal.reason ?? new Error('Download aborted'));
            };
            const wake = () => {
                if (!reserve()) return false;
                this.waiters.delete(wake);
                signal?.removeEventListener('abort', abort);
                resolve();
                return true;
            };
            this.waiters.add(wake);
            signal?.addEventListener('abort', abort, { once: true });
        });
    }

    drain() {
        for (const wake of this.waiters) {
            if (!wake()) break;
        }
    }
}

class DownloadResources {
    constructor(
        { auxiliaryConcurrency = 8, maxBufferedBytes, downloadConcurrency = 24, speedLimitMbps = 0, adaptiveResources, downloadProfile } = {},
        clock = { nextAt: 0 },
    ) {
        this.auxiliaryConcurrency = Math.max(1, auxiliaryConcurrency);
        this.auxiliaryRunning = 0;
        this.auxiliarySlots = new CapacityQueue();
        this.downloadSlots = new CapacityQueue();
        this.cleanups = new Set();
        this.fixedBudget = Number.isFinite(maxBufferedBytes);
        const savedBudget = adaptiveResources === false ? undefined : downloadProfile?.maxBufferedBytes;
        this.maxBufferedBytes = this.fixedBudget
            ? Math.max(1, maxBufferedBytes)
            : Number.isSafeInteger(savedBudget)
              ? Math.max(DEFAULT_BUDGET, Math.min(MAX_BUDGET, savedBudget))
              : DEFAULT_BUDGET;
        this.diskCeiling = MAX_BUDGET;
        this.estimatedBytes = new Map();
        this.downloadLimit = downloadConcurrency;
        this.transferring = 0;
        this.tailCandidates = new Map();
        this.mirrors = 0;
        this.reservedBytes = 0;
        this.bufferedBytes = 0;
        this.peakBufferedBytes = 0;
        this.transferredBytes = 0;
        this.processedBytes = 0;
        this.processedRate = 0;
        this.resumeAt = 0;
        this.rateLimits = 0;
        if (speedLimitMbps > 0) {
            this.limitBytes = (size, signal) => {
                const now = performance.now();
                // Accumulate fractional chunk costs, allowing an 8 ms burst.
                // A timer per 64 KiB chunk would cap even a gigabit connection.
                const cost = size / (speedLimitMbps * 125);
                clock.nextAt = Math.max(now - 8, clock.nextAt) + cost;
                if (clock.nextAt > now) {
                    return sleep(Math.ceil(clock.nextAt - now), signal).catch((error) => {
                        clock.nextAt -= cost;
                        throw error;
                    });
                }
            };
        }
    }

    async refreshDiskSpace(directory) {
        if (this.fixedBudget || this.refreshing) return;
        this.refreshing = true;
        try {
            const { bavail, bsize } = await statfs(directory);
            // Leave room for the final files, other applications and in-flight writes.
            this.diskCeiling = Math.max(1, Math.min(MAX_BUDGET, Math.floor((bavail * bsize + this.bufferedBytes) / 4)));
            this.maxBufferedBytes = Math.min(this.diskCeiling, this.maxBufferedBytes);
        } catch {
            // The temp directory may not exist yet, or the filesystem may lack statfs.
            this.diskCeiling = DEFAULT_BUDGET;
            this.maxBufferedBytes = Math.min(this.maxBufferedBytes, DEFAULT_BUDGET);
        } finally {
            this.refreshing = false;
        }
    }

    tuneBudget(bytesPerSecond, processedBytesPerSecond, elapsedMs) {
        if (this.fixedBudget) return;
        let throughput = bytesPerSecond;
        if (processedBytesPerSecond !== undefined) {
            if (!this.processedBytes) return;
            const weight = 1 - Math.exp(-elapsedMs / 4000);
            this.processedRate += (processedBytesPerSecond - this.processedRate) * weight;
            throughput = Math.min(throughput, this.processedRate);
        }
        const target = Math.min(this.diskCeiling, Math.max(DEFAULT_BUDGET, Math.round(throughput * 10)));
        const previous = this.maxBufferedBytes;
        this.maxBufferedBytes = target >= previous ? target : Math.round(previous * 0.75 + target * 0.25);
        if (this.maxBufferedBytes > previous) this.downloadSlots.drain();
    }

    setAuxiliaryLimit(limit) {
        const previous = this.auxiliaryConcurrency;
        this.auxiliaryConcurrency = Math.max(1, Math.min(MAX_AUXILIARY_CONCURRENCY, limit));
        if (this.auxiliaryConcurrency > previous) this.auxiliarySlots.drain();
    }

    async runAuxiliary(task, signal) {
        await this.auxiliarySlots.acquire(() => {
            if (this.auxiliaryRunning >= this.auxiliaryConcurrency) return false;
            this.auxiliaryRunning++;
            return true;
        }, signal);
        try {
            throwIfAborted(signal);
            return await task();
        } finally {
            this.auxiliaryRunning--;
            this.auxiliarySlots.drain();
        }
    }

    scheduleCleanup(promise) {
        this.cleanups.add(promise);
        const release = () => this.cleanups.delete(promise);
        promise.then(release, release);
        if (this.cleanups.size >= 8) return Promise.race(this.cleanups);
    }

    pauseDownloads(retryAfterMs) {
        this.rateLimits++;
        const delay = Number.isFinite(retryAfterMs) ? Math.min(60000, retryAfterMs) : 0;
        this.resumeAt = Math.max(this.resumeAt, Date.now() + Math.max(1500, delay));
    }

    async waitForNetwork(signal) {
        throwIfAborted(signal);
        while (this.resumeAt > Date.now()) await sleep(this.resumeAt - Date.now(), signal);
    }

    setDownloadLimit(limit) {
        this.downloadLimit = limit;
        this.downloadSlots.drain();
    }

    endTransfer(job) {
        if (!job.transferring) return;
        job.transferring = false;
        this.transferring--;
        this.downloadSlots.drain();
    }

    async drainDownloads(stage, signal) {
        // All metadata has been submitted. Only borrow idle capacity in the last wave.
        const timer = setInterval(() => {
            if (signal.aborted || this.rateLimits || stage.queue.length || stage.running > Math.min(8, stage.concurrency / 2)) return;
            const now = Date.now();
            const queueRate = this.transferredBytes / Math.max(1, now - stage.stats.startedAt);
            for (const [job, start] of this.tailCandidates) {
                if (this.mirrors >= MAX_MIRRORS || this.transferring >= this.downloadLimit) break;
                if (this.reservedBytes + job.reservedBytes > this.maxBufferedBytes || !isSlowTransfer(job, now, queueRate)) continue;

                this.tailCandidates.delete(job);
                this.mirrors++;
                this.transferring++;
                this.reservedBytes += job.reservedBytes;
                start({ codec: job.codec, transferring: true, reservedBytes: job.reservedBytes, bufferedBytes: 0 }, queueRate);
            }
        }, 250);
        try {
            await stage.onIdle();
        } finally {
            clearInterval(timer);
        }
    }

    watchMirror(job, mirror, queueRate, signal) {
        // A trickle of bytes can keep both requests alive indefinitely. Check
        // progress over a whole window, scaled to the speed of this playlist.
        const windowMs = Math.max(2 * TAIL_STALL_MS, Math.ceil((8 * mirror.reservedBytes) / queueRate));
        if (!(queueRate > 0) || windowMs >= 20000) return;
        const retry = new AbortController();
        let primaryBytes = job.bufferedBytes ?? 0;
        let mirrorBytes = 0;
        const timer = setInterval(() => {
            if (signal.aborted || this.rateLimits) return clearInterval(timer);
            const size = job.transferSize || mirror.reservedBytes;
            const primary = job.bufferedBytes ?? 0;
            const backup = mirror.bufferedBytes;
            // Only reconnect if neither stream is on pace to finish within
            // three more windows. The primary keeps running throughout.
            const slowPrimary = size - primary > 3 * Math.max(0, primary - primaryBytes);
            const slowBackup = size - backup > 3 * Math.max(0, backup - mirrorBytes);
            primaryBytes = primary;
            mirrorBytes = backup;
            if (!slowPrimary || !slowBackup) return;
            clearInterval(timer);
            retry.abort(new Error('Slow backup transfer'));
        }, windowMs);
        timer.unref?.();
        return { signal: retry.signal, stop: () => clearInterval(timer) };
    }

    finishMirror(job, mirror, useMirror) {
        this.mirrors--;
        // Keep the winning file charged to this job until the normal cleanup.
        if (useMirror) {
            [job.reservedBytes, mirror.reservedBytes] = [mirror.reservedBytes, job.reservedBytes];
            [job.bufferedBytes, mirror.bufferedBytes] = [mirror.bufferedBytes, job.bufferedBytes];
        }
        this.release(mirror);
    }

    async waitForDownload(job, signal) {
        this.release(job);
        // Retrying jobs still own a PipelineStage worker. Recheck the live
        // network limit after backoff, even if the worker count has shrunk.
        for (;;) {
            await this.waitForNetwork(signal);
            await this.downloadSlots.acquire(() => {
                if (this.transferring >= this.downloadLimit) return false;
                const lossless = job.codec?.startsWith('flac');
                const estimate = this.estimatedBytes.get(job.codec) ?? (lossless ? 20 : 4) * MIB;
                // Let a single oversized track finish so a consumer can drain it.
                if (this.reservedBytes && this.reservedBytes + estimate > this.maxBufferedBytes) return false;
                this.transferring++;
                job.transferring = true;
                job.reservedBytes = estimate;
                this.reservedBytes += estimate;
                return true;
            }, signal);
            throwIfAborted(signal);
            if (this.resumeAt <= Date.now()) return;
            this.release(job);
        }
    }

    setJobBytes(job, bytes, contentLength) {
        const delta = bytes - (job.bufferedBytes ?? 0);
        this.transferredBytes += Math.max(0, delta);
        this.bufferedBytes += delta;
        this.peakBufferedBytes = Math.max(this.peakBufferedBytes, this.bufferedBytes);
        job.bufferedBytes = bytes;
        if (contentLength > 0 && !job.sizeKnown) {
            job.sizeKnown = true;
            const previous = this.estimatedBytes.get(job.codec) ?? contentLength;
            this.estimatedBytes.set(job.codec, Math.round((previous * 3 + contentLength) / 4));
        }
        const reservation = Math.max(bytes, contentLength || job.reservedBytes);
        const change = reservation - job.reservedBytes;
        this.reservedBytes += change;
        job.reservedBytes = reservation;
        if (change < 0) this.downloadSlots.drain();
    }

    release(job, removed = false) {
        this.endTransfer(job);
        if (!job.reservedBytes) return;
        const bytes = job.bufferedBytes ?? 0;
        if (removed && job.status === 'done') this.processedBytes += bytes;
        this.reservedBytes -= job.reservedBytes;
        this.bufferedBytes -= bytes;
        job.reservedBytes = 0;
        job.bufferedBytes = 0;
        this.downloadSlots.drain();
    }
}

module.exports = { DownloadResources, MAX_AUXILIARY_CONCURRENCY, MAX_BUDGET };

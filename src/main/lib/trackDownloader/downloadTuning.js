const { performance } = require('perf_hooks');
const store = require('../store.js');
const { MAX_AUXILIARY_CONCURRENCY, MAX_BUDGET } = require('./downloadResources.js');

const PROFILE_KEY = 'trackDownloaderProfile';
const PROFILE_LIFETIME_MS = 24 * 60 * 60 * 1000;
const PROFILE_VERSION = 2;
const PREFERRED_START = 24;
const PROBE_MIN = 16;
const STEP = 4;
const WINDOW_MS = 10000;
const MIN_GAIN = 0.05;
const MAX_LOSS = 0.02;
const PROBE_COOLDOWN_MS = 15000;

function readDownloadProfile(useMP3) {
    const profile = store.get?.(PROFILE_KEY);
    if (
        !profile ||
        profile.useMP3 !== useMP3 ||
        !Number.isInteger(profile.concurrency) ||
        profile.concurrency < 1 ||
        !Number.isFinite(profile.bytesPerSecond) ||
        profile.bytesPerSecond <= 0
    )
        return;
    const age = Date.now() - profile.savedAt;
    if (!(age >= 0 && age < PROFILE_LIFETIME_MS)) return;

    const result = { concurrency: PREFERRED_START, bytesPerSecond: profile.bytesPerSecond, savedAt: profile.savedAt, useMP3 };
    if (profile.version !== PROFILE_VERSION) return result;

    result.concurrency = Math.max(PREFERRED_START, Math.min(96, profile.concurrency));
    if (Number.isInteger(profile.metadataConcurrency) && profile.metadataConcurrency > 0) {
        result.metadataConcurrency = Math.min(16, profile.metadataConcurrency);
    }
    if (Number.isInteger(profile.auxiliaryConcurrency) && profile.auxiliaryConcurrency > 0) {
        result.auxiliaryConcurrency = Math.min(MAX_AUXILIARY_CONCURRENCY, profile.auxiliaryConcurrency);
    }
    if (Number.isSafeInteger(profile.maxBufferedBytes) && profile.maxBufferedBytes > 0) {
        result.maxBufferedBytes = Math.min(MAX_BUDGET, profile.maxBufferedBytes);
    }
    return result;
}

// Compare complete windows at one limit. Only accepted measurements compete for the next start.
function createDownloadController(stage, resources, options) {
    const { downloadMinConcurrency: min, downloadMaxConcurrency: max } = options;
    const measureMs = Number.isFinite(options.adaptiveWindowMs) ? Math.max(1, options.adaptiveWindowMs) : WINDOW_MS;
    const plateauMs = Math.max(measureMs, Math.min(measureMs * 1.2, PROBE_COOLDOWN_MS));
    const floor = Math.min(max, Math.max(min, PROBE_MIN));
    const rates = new Map();
    let probeFrom;
    let plateauSpeed;
    let holdUntil = Date.now() + 1000;
    let pressureCooldown = 0;
    let windowMs = 0;
    let windowBytes = 0;
    let probingDown = false;

    function resetWindow() {
        windowMs = 0;
        windowBytes = 0;
    }

    function change(target, reason, holdMs) {
        const next = Math.max(min, Math.min(max, target));
        resources.setDownloadLimit(next);
        stage.setConcurrency(next, reason);
        holdUntil = Date.now() + holdMs;
        resetWindow();
    }

    function backOff(factor, reason) {
        rates.clear();
        probeFrom = undefined;
        plateauSpeed = undefined;
        probingDown = false;
        change(Math.floor(stage.concurrency * factor), reason, 4000);
        pressureCooldown = holdUntil;
    }

    function rollback(reason) {
        probingDown = reason === 'bandwidth' && stage.concurrency > probeFrom.concurrency && probeFrom.concurrency > floor;
        plateauSpeed = probingDown ? probeFrom.bytesPerSecond : undefined;
        rates.delete(stage.concurrency);
        change(probeFrom.concurrency, reason, probingDown ? 1000 : PROBE_COOLDOWN_MS);
        probeFrom = undefined;
    }

    function peakSpeed() {
        return Math.max(...Array.from(rates.values(), (sample) => sample.bytesPerSecond));
    }

    function observe(bytes, elapsed, resourceProfile) {
        windowBytes += bytes;
        windowMs += elapsed;
        if (windowMs < (probingDown ? plateauMs : measureMs)) return;
        const speed = (windowBytes * 1000) / windowMs;
        resetWindow();
        const limit = stage.concurrency;
        const sample = { concurrency: limit, bytesPerSecond: speed, ...resourceProfile };
        if (probeFrom) {
            const threshold = probingDown ? peakSpeed() * (1 - MAX_LOSS) : probeFrom.bytesPerSecond * (1 + MIN_GAIN);
            if (speed < threshold) {
                rollback('bandwidth');
                return;
            }
            probeFrom = undefined;
        }

        rates.set(limit, sample);
        if (plateauSpeed !== undefined && Math.abs(speed / plateauSpeed - 1) > MIN_GAIN) {
            plateauSpeed = speed;
            return;
        }
        plateauSpeed = undefined;

        if (probingDown && limit <= floor) {
            probingDown = false;
            holdUntil = Date.now() + PROBE_COOLDOWN_MS;
            return;
        }
        if (!probingDown && limit >= max) {
            probingDown = limit > floor;
            plateauSpeed = probingDown ? speed : undefined;
            if (!probingDown) holdUntil = Date.now() + PROBE_COOLDOWN_MS;
            return;
        }

        probeFrom = sample;
        change(probingDown ? Math.max(floor, limit - STEP) : limit + STEP, probingDown ? 'probe-down' : 'probe-up', 1000);
    }

    function bestProfile() {
        const threshold = peakSpeed() * (1 - MAX_LOSS);
        let best;
        for (const sample of rates.values()) {
            if (sample.bytesPerSecond < threshold) continue;
            if (!best || Math.abs(sample.concurrency - PREFERRED_START) < Math.abs(best.concurrency - PREFERRED_START)) {
                best = sample;
            }
        }
        return best;
    }

    function update({ stats, bytes, elapsed, saturation, busy, blocked, loopBusy, retries, failed, limited, resourceProfile }) {
        if (limited) return backOff(0.5, 'rate-limit');
        if (failed) return backOff(0.75, 'errors');
        if (retries && probeFrom) return rollback('retries');
        if (retries >= 2) return backOff(0.75, 'errors');
        const now = Date.now();
        if (now < Math.max(pressureCooldown, resources.resumeAt) || !stats.finalQueued || stats.finalRunning > stage.concurrency) return resetWindow();
        if (blocked >= 0.4 || loopBusy >= 0.95) return backOff(0.8, blocked >= 0.4 ? 'downstream' : 'cpu');
        if (now < holdUntil || retries || saturation < 0.8 || busy < 0.8 || blocked >= 0.15 || loopBusy >= 0.9 || bytes <= 0) return resetWindow();
        observe(bytes, elapsed, resourceProfile);
    }

    return { update, bestProfile };
}

function createAuxiliaryController(resources) {
    let congestedMs = 0;
    let pressureMs = 0;
    let nextChange = 0;

    return ({ now, elapsed, loopBusy, limited, failed, retries }) => {
        const limit = resources.auxiliaryConcurrency;
        const congested = resources.auxiliaryRunning >= limit && resources.auxiliarySlots.waiters.size >= Math.ceil(limit / 4);
        const pressured = loopBusy >= 0.9 || failed || retries >= 2;
        pressureMs = pressured ? pressureMs + elapsed : 0;
        congestedMs = congested && !pressured && !retries && now >= resources.resumeAt ? congestedMs + elapsed : 0;

        if (limited || (now >= nextChange && pressureMs >= 2000)) {
            resources.setAuxiliaryLimit(Math.min(limit, Math.max(4, Math.floor(limit * 0.75))));
        } else if (now >= nextChange && congestedMs >= 3000 && limit < MAX_AUXILIARY_CONCURRENCY) {
            resources.setAuxiliaryLimit(limit + 2);
        } else {
            return;
        }

        congestedMs = 0;
        pressureMs = 0;
        nextChange = now + 6000;
    };
}

function startDownloadTuning(stage, resources, options, tempPath, metadataStage) {
    const controller = options.adaptiveDownloads ? createDownloadController(stage, resources, options) : undefined;
    const adaptiveResources = options.adaptiveResources !== false && (options.adaptiveDownloads || options.adaptiveConcurrency);
    const tuneAuxiliary = adaptiveResources ? createAuxiliaryController(resources) : undefined;
    let previous = stage.getStats();
    let previousMetadata = adaptiveResources ? metadataStage?.getStats() : undefined;
    let metadataConcurrency = metadataStage?.concurrency;
    let previousBytes = resources.transferredBytes;
    let previousProcessedBytes = resources.processedBytes;
    let previousLimits = 0;
    let previousLoop = performance.eventLoopUtilization();
    let lastSpaceCheck = Date.now();

    const tick = () => {
        if (options.signal.aborted || stage.stats.stoppedAt) return;
        const now = Date.now();
        const stats = stage.getStats();
        const elapsed = stats.durationMs - previous.durationMs;
        if (elapsed <= 0) return;
        const delta = resources.transferredBytes - previousBytes;
        const speed = (delta * 1000) / elapsed;
        const processedSpeed = ((resources.processedBytes - previousProcessedBytes) * 1000) / elapsed;
        const workerMs = stats.totalWorkerMs - previous.totalWorkerMs;
        const blocked = (stats.workerBlockedMs - previous.workerBlockedMs) / Math.max(1, workerMs);
        const busy = (stats.workerBusyMs - previous.workerBusyMs) / Math.max(1, workerMs);
        const saturation = (stats.saturatedMs - previous.saturatedMs) / elapsed;
        const retries = stats.retries - previous.retries;
        const limited = resources.rateLimits > previousLimits;
        const failed = stats.failedJobs > previous.failedJobs;
        const loop = performance.eventLoopUtilization();
        const loopBusy = performance.eventLoopUtilization(loop, previousLoop).utilization;
        previousLoop = loop;
        previous = stats;
        previousBytes = resources.transferredBytes;
        previousProcessedBytes = resources.processedBytes;
        previousLimits = resources.rateLimits;
        if (now - lastSpaceCheck >= 5000) {
            lastSpaceCheck = now;
            void resources.refreshDiskSpace(tempPath);
        }
        let resourceProfile;
        if (adaptiveResources) {
            resources.tuneBudget(speed, processedSpeed, elapsed);
            tuneAuxiliary({ now, elapsed, loopBusy, limited, failed, retries });
            if (previousMetadata) {
                const metadata = metadataStage.getStats();
                const metadataWorkerMs = metadata.totalWorkerMs - previousMetadata.totalWorkerMs;
                const metadataBusyMs = metadata.workerBusyMs - previousMetadata.workerBusyMs;
                if (metadata.finalQueued && metadataWorkerMs > 0 && metadataBusyMs >= metadataWorkerMs * 0.8 && metadata.retries === previousMetadata.retries) {
                    metadataConcurrency = metadata.concurrency;
                }
                previousMetadata = metadata;
            }
            resourceProfile = { metadataConcurrency, auxiliaryConcurrency: resources.auxiliaryConcurrency };
            if (!resources.fixedBudget) resourceProfile.maxBufferedBytes = resources.maxBufferedBytes;
        } else {
            resources.tuneBudget(speed);
        }
        controller?.update({ stats, bytes: delta, elapsed, saturation, busy, blocked, loopBusy, retries, failed, limited, resourceProfile });
    };

    const timer = setInterval(tick, Math.min(1000, options.adaptiveConcurrencyIntervalMs ?? 1000));
    timer.unref?.();
    return (completed) => {
        clearInterval(timer);
        const best = controller?.bestProfile();
        if (completed && !options.signal.aborted && options.rememberDownloads && best && !resources.rateLimits) {
            store.set?.(PROFILE_KEY, { ...best, version: PROFILE_VERSION, savedAt: Date.now(), useMP3: options.useMP3 });
        }
    };
}

module.exports = { readDownloadProfile, startDownloadTuning };

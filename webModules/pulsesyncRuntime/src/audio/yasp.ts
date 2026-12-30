import {
    NATIVE_AUDIO_CHUNK_TAP_SETTING_KEY,
    WASAPI_EXCLUSIVE_OUTPUT_SETTING_KEY,
    WASAPI_PRELOAD_SETTING_KEY,
} from '../config';
import { YASP_METADATA_PROBE_CHUNK_LIMIT, pulseSyncYaspWorkerBootstrap } from './yaspWorker';
import type { NativeAudioOutputBridge } from '../contracts';

const TAP_OFF = 'off';
const TAP_METADATA = 'metadata';
const TAP_STREAM = 'stream';

type WorkerTap = { worker: WeakRef<Worker>; mode: string; confirmed: string | null };

const workers = new Map<string, WorkerTap>();
const workerCleanup = new FinalizationRegistry<string>((id) => workers.delete(id));
let wasapiSupported = true;
let workerCounter = 0;
let sourceTimer: number | undefined;
let currentSourceKey: string | null = null;

function isChunkTapEnabled() {
    if (window.__PULSESYNC_NATIVE_AUDIO_CHUNK_TAP === true) {
        return true;
    }

    try {
        if (window.nativeAudioOutput?.isYaspChunkTapEnabled?.()) {
            return true;
        }
    } catch {}

    try {
        return Boolean(window.nativeSettings?.get?.(NATIVE_AUDIO_CHUNK_TAP_SETTING_KEY));
    } catch {
        return false;
    }
}

function getTapMode() {
    if (
        window.musicDesktop?.runtime.platform === 'win32' &&
        wasapiSupported &&
        isChunkTapEnabled() &&
        (window.nativeSettings?.get?.(WASAPI_EXCLUSIVE_OUTPUT_SETTING_KEY) === true ||
            window.nativeSettings?.get?.(WASAPI_PRELOAD_SETTING_KEY) === true)
    ) {
        return TAP_STREAM;
    }

    return window.__PULSESYNC_YASP_AUDIO_FORMAT_TAP === false ? TAP_OFF : TAP_METADATA;
}

export function refreshYaspTapMode() {
    const mode = getTapMode();

    for (const [workerId, tap] of workers) {
        const worker = tap.worker.deref();

        if (!worker) {
            workers.delete(workerId);
            continue;
        }

        if (tap.mode === mode && tap.confirmed === mode) {
            continue;
        }

        tap.mode = mode;
        tap.confirmed = null;
        worker.postMessage({ __pulseSyncNativeAudio: true, workerId, event: 'set-mode', mode });
    }
}

function isLikelyWorkerUrl(url: unknown) {
    const value = String(url ?? '').toLowerCase();

    return (
        value.startsWith('blob:') ||
        value.includes('yasp') ||
        value.includes('yandex-video-player') ||
        value.includes('video-player-iframe-api-bundles') ||
        value.includes('stream-player')
    );
}

function readWorkerSource(sourceUrl: string) {
    try {
        const request = new XMLHttpRequest();

        request.open('GET', sourceUrl, false);
        request.send(null);

        return request.responseText || null;
    } catch (error) {
        console.warn('[PulseSync] Failed to read YASP worker source for native audio tap:', error);

        return null;
    }
}

function handleWorkerMessage(event: MessageEvent<Record<string, any>>) {
    const data = event.data;

    if (!data?.__pulseSyncNativeAudio) {
        return;
    }

    event.stopImmediatePropagation();
    event.stopPropagation();
    event.preventDefault();

    const tap = workers.get(data.workerId);

    if (!tap || tap.worker.deref() !== event.currentTarget) {
        return;
    }

    if (data.event === 'mode-changed' || data.event === 'patch-status') {
        tap.confirmed = data.mode;
    }

    if (data.event === 'chunk') {
        if (tap.mode !== data.meta?.tapMode || tap.mode !== tap.confirmed) {
            return;
        }

        window.nativeAudioOutput?.pushYaspChunk?.(
            {
                ...(currentSourceKey ? { sourceKey: currentSourceKey } : { sourceUrl: data.sourceUrl }),
                workerId: data.workerId,
                meta: data.meta,
            },
            data.chunk,
        );
    } else if (data.event === 'patch-status') {
        (data.patched ? console.info : console.warn)(
            '[PulseSync] YASP native audio worker patch:',
            data.reason,
            data.sourceUrl,
        );
    } else if (data.event === 'tap-error') {
        console.warn('[PulseSync] YASP native audio tap error:', data.message, data.sourceUrl);
    }
}

// Serialized into the classic worker alongside the bootstrap, so it must be self-contained.
function importPatchedWorker(source: string) {
    const url = URL.createObjectURL(new Blob([source], { type: 'application/javascript' }));

    try {
        (self as unknown as { importScripts(url: string): void }).importScripts(url);
    } finally {
        URL.revokeObjectURL(url);
    }
}

function installWorkerPatch() {
    if (window.__pulseSyncYaspNativeAudioWorkerPatchInstalled || typeof window.Worker !== 'function') {
        return;
    }

    const OriginalWorker = window.Worker;
    const PatchedWorker = function (url: URL | string, options?: WorkerOptions) {
        const tapMode = getTapMode();

        if (options?.type === 'module' || !isLikelyWorkerUrl(url)) {
            return new OriginalWorker(url, options);
        }

        const sourceUrl = new URL(String(url), window.location.href).href;
        const inlineSource = sourceUrl.startsWith('blob:') ? readWorkerSource(sourceUrl) : null;
        const appendChunkMarker =
            /(return\s+e\.next\s*=\s*15\s*,\s*)cf\.race\(\[this\.appendChunk\(t\s*,\s*o\)\s*,\s*n\]\)/;

        if (sourceUrl.startsWith('blob:') && (!inlineSource || !appendChunkMarker.test(inlineSource))) {
            return new OriginalWorker(url, options);
        }

        const workerId = `${Date.now().toString(36)}-${(++workerCounter).toString(36)}`;
        const args = JSON.stringify([sourceUrl, inlineSource, workerId, tapMode, YASP_METADATA_PROBE_CHUNK_LIMIT]);
        const script = `(${importPatchedWorker.toString()})((${pulseSyncYaspWorkerBootstrap.toString()})(...${args}));`;
        const bootstrapUrl = URL.createObjectURL(new Blob([script], { type: 'application/javascript' }));

        try {
            const worker = new OriginalWorker(bootstrapUrl, options);

            workers.set(workerId, { worker: new WeakRef(worker), mode: tapMode, confirmed: null });
            workerCleanup.register(worker, workerId);
            worker.addEventListener('message', handleWorkerMessage, true);

            return worker;
        } catch (error) {
            console.warn('[PulseSync] Failed to create patched YASP worker, falling back to original worker:', error);

            return new OriginalWorker(url, options);
        } finally {
            window.setTimeout(() => URL.revokeObjectURL(bootstrapUrl), 1_000);
        }
    } as unknown as typeof Worker;

    PatchedWorker.prototype = OriginalWorker.prototype;
    Object.setPrototypeOf(PatchedWorker, OriginalWorker);
    window.Worker = PatchedWorker;
    window.__pulseSyncYaspNativeAudioWorkerPatchInstalled = true;
}

function installSourceConfigHook() {
    if (window.__pulseSyncYaspNativeAudioSourceConfigHookInstalled) {
        return true;
    }

    const yasp = window.Ya?.YaspAudioElement;

    if (!yasp || typeof yasp.configureSource !== 'function') {
        return false;
    }

    const original = yasp.configureSource;

    yasp.configureSource = function (this: unknown, source: unknown, config: Record<string, unknown> = {}) {
        if (config.pulseSyncPrepareOnly === true) {
            const sourceConfig = { ...config };

            delete sourceConfig.pulseSyncPrepareOnly;

            return original.call(this, source, sourceConfig);
        }

        try {
            const url = new URL(String(source ?? ''));

            url.searchParams.delete('index');
            currentSourceKey = url.href.replace(/#.+$/, '');
        } catch {
            currentSourceKey = String(source ?? '');
        }

        if (getTapMode() !== TAP_OFF) {
            window.nativeAudioOutput?.configureYaspSource?.({
                source,
                hasAudioDecodingKey: Boolean(config?.audioDecodingKey),
                mirrorUrlCount: Array.isArray(config?.mirrorUrls) ? config.mirrorUrls.length : 0,
            });
        }

        return original.apply(this, arguments as any);
    };

    window.__pulseSyncYaspNativeAudioSourceConfigHookInstalled = true;

    return true;
}

export function installYaspNativeAudioHooks(
    initialStatus?: ReturnType<NonNullable<NativeAudioOutputBridge['getWasapiExclusiveStatus']>>,
) {
    installWorkerPatch();

    if (window.musicDesktop?.runtime.platform === 'win32') {
        void initialStatus?.then(
            (status) => {
                if (status.available === false || status.supported === false) {
                    wasapiSupported = false;
                    refreshYaspTapMode();
                }
            },
            () => {},
        );
    }

    if (sourceTimer !== undefined || installSourceConfigHook()) {
        return;
    }

    sourceTimer = window.setInterval(() => {
        if (installSourceConfigHook()) {
            window.clearInterval(sourceTimer);
            sourceTimer = undefined;
        }
    }, 500);
}

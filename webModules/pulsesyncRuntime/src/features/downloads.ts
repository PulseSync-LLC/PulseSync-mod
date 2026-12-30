import type { DownloadOperation, DownloadOptions } from '../../../shared/downloads';

type NativeState = { loadingState?: string; progress?: number };
export type NativeSource = {
    available: boolean;
    start: (id: string) => void;
    cancel: (id: string) => void;
    pendingIds?: () => ReadonlySet<string>;
    get: (id: string, pendingIds?: ReadonlySet<string>) => NativeState | undefined;
    subscribe: (listener: (id: string, state: NativeState) => void) => () => void;
};
type Operation = {
    owner: string;
    value: DownloadOperation;
    native?: { source: NativeSource; pending: Map<string, number>; completed: number; sum: number };
    lastStatus?: string;
    lastEventAt?: number;
    fileStarted?: boolean;
};
type Lease = { source: NativeSource; id: string; started: boolean; owners: Set<Operation> };

const operations = new Map<string, Operation>();
const listeners = new Map<string, Set<(operation: DownloadOperation) => void>>();
const leases = new Map<string, Lease>();
let nativeSource: NativeSource | undefined;
let disposeNativeSource: (() => void) | undefined;
let fileSubscribed = false;

const terminal = (value: DownloadOperation) => ['completed', 'failed', 'cancelled'].includes(value.status);
const copy = (value: DownloadOperation): DownloadOperation => ({ ...value, trackIds: [...value.trackIds] });
const baseId = (id: string) => id.split(':')[0]!;

function ownerId(value?: string) {
    const id = String(value ?? '').trim();

    if (!id || id.length > 200) {
        throw new TypeError('Download owner is required');
    }

    return id;
}

function emit(operation: Operation) {
    const now = Date.now();
    const finished = terminal(operation.value);

    if (!finished && operation.lastStatus === operation.value.status && now - (operation.lastEventAt ?? 0) < 200) {
        return;
    }

    operation.lastStatus = operation.value.status;
    operation.lastEventAt = now;

    if (finished && operations.size > 128) {
        const history = [...operations.values()].filter((entry) => terminal(entry.value));

        for (let index = 0; index < history.length - 128; index++) {
            operations.delete(history[index].value.id);
        }
    }

    const callbacks = listeners.get(operation.owner);

    if (!callbacks) {
        return;
    }

    const status = operation.value.status;
    const failed = (error: unknown) => console.warn('[PulseSync] Download listener failed:', error);

    for (const listener of [...callbacks]) {
        if (operation.value.status !== status || callbacks !== listeners.get(operation.owner)) {
            break;
        }

        if (callbacks.has(listener)) {
            try {
                void Promise.resolve(listener(copy(operation.value))).catch(failed);
            } catch (error) {
                failed(error);
            }
        }
    }
}

function release(operation: Operation) {
    const native = operation.native;

    operation.native = undefined;

    if (!native) {
        return;
    }

    for (const id of native.pending.keys()) {
        const lease = leases.get(id);

        if (!lease?.owners.delete(operation) || lease.owners.size) {
            continue;
        }

        leases.delete(id);

        if (lease.started) {
            try {
                lease.source.cancel(lease.id);
            } catch (error) {
                console.warn('[PulseSync] Native download cancellation failed:', error);
            }
        }
    }
}

function nativeFraction(progress: number | undefined) {
    return Number.isFinite(progress) ? Math.max(0, Math.min(1, progress! / 100)) : 0;
}

function updateNative(operation: Operation, key?: string, state?: NativeState) {
    const native = operation.native;

    if (!native || terminal(operation.value)) {
        return;
    }

    if (key !== undefined && state) {
        const previous = native.pending.get(key);

        if (previous === undefined) {
            return;
        }

        if (state.loadingState === 'IDLE' || state.loadingState === 'DOWNLOAD_FAILED') {
            native.pending.delete(key);
            operation.value.status = state.loadingState === 'IDLE' ? 'cancelled' : 'failed';

            if (operation.value.status === 'failed') {
                operation.value.error = 'Не удалось скачать трек в офлайн-кеш';
            }
        } else if (state.loadingState === 'DOWNLOADED') {
            native.pending.delete(key);
            native.completed++;
            native.sum += 1 - previous;
        } else {
            const progress = nativeFraction(state.progress);

            native.pending.set(key, progress);
            native.sum += progress - previous;
        }
    }

    const count = operation.value.trackIds.length;

    operation.value.progress = Math.max(0, Math.min(1, native.sum / count));

    if (native.completed === count) {
        operation.value.status = 'completed';
        operation.value.progress = 1;
    }

    if (terminal(operation.value)) {
        release(operation);
    }

    emit(operation);
}

export function registerNativeTrackDownloads(source: NativeSource) {
    disposeNativeSource?.();

    let active = true;
    const unsubscribe = source.subscribe((id, state) => {
        const key = baseId(String(id));
        const lease = leases.get(key);

        if (!active || !lease || lease.source !== source) {
            return;
        }

        if (
            state.loadingState === 'DOWNLOADED' ||
            state.loadingState === 'DOWNLOAD_FAILED' ||
            state.loadingState === 'IDLE'
        ) {
            leases.delete(key);
        }

        for (const operation of [...lease.owners]) {
            updateNative(operation, key, state);
        }
    });
    const cleanup = () => {
        if (!active) {
            return;
        }

        active = false;

        if (disposeNativeSource === cleanup) {
            nativeSource = undefined;
            disposeNativeSource = undefined;
        }

        try {
            unsubscribe();
        } finally {
            for (const operation of [...operations.values()]) {
                if (operation.native?.source === source) {
                    operation.value.status = 'cancelled';
                    release(operation);
                    emit(operation);
                }
            }
        }
    };

    nativeSource = source;
    disposeNativeSource = cleanup;

    return cleanup;
}

function subscribeFiles() {
    if (fileSubscribed) {
        return;
    }

    const desktop = window.musicDesktop?.pulsesync.downloads;

    if (!desktop?.onAddonProgress) {
        throw new Error('File downloads require a newer PulseSync preload');
    }

    desktop.onAddonProgress((owner, value) => {
        const operation = operations.get(value?.id);

        if (
            !operation ||
            operation.owner !== owner ||
            operation.value.mode !== 'file' ||
            value.mode !== 'file' ||
            !operation.fileStarted ||
            terminal(operation.value)
        ) {
            return;
        }

        operation.value = { ...value, trackIds: operation.value.trackIds };
        emit(operation);
    });
    fileSubscribed = true;
}

export async function startTrackDownloads(
    ids: readonly (string | number)[],
    options: DownloadOptions = {},
    owner?: string,
) {
    const ownerKey = ownerId(owner);

    if (!options || typeof options !== 'object' || Array.isArray(options)) {
        throw new TypeError('Invalid download options');
    }

    const mode = options.mode ?? 'file';

    if (mode !== 'offline' && mode !== 'file') {
        throw new TypeError('Unknown download mode');
    }

    if (!Array.isArray(ids) || !ids.length || ids.length > 500) {
        throw new TypeError('Provide between 1 and 500 track IDs');
    }

    const seen = new Set<string>();
    const trackIds = ids
        .map((id) => {
            if (!['string', 'number'].includes(typeof id) || !/^[\w.-][\w.:-]{0,199}$/.test(String(id))) {
                throw new TypeError('Invalid track ID');
            }

            if (typeof id === 'number' && (!Number.isSafeInteger(id) || id <= 0)) {
                throw new TypeError('Invalid numeric track ID');
            }

            return String(id);
        })
        .filter((id) => {
            const key = mode === 'offline' ? baseId(id) : id;

            if (seen.has(key)) {
                return false;
            }

            seen.add(key);

            return true;
        });
    const active = [...operations.values()].filter((operation) => !terminal(operation.value));

    if (active.length >= 16 || active.filter((operation) => operation.owner === ownerKey).length >= 4) {
        throw new Error('Too many active downloads');
    }

    if (mode === 'file') {
        subscribeFiles();

        const operation: Operation = {
            owner: ownerKey,
            value: { id: crypto.randomUUID(), mode, status: 'queued', trackIds, progress: 0 },
        };

        operations.set(operation.value.id, operation);
        emit(operation);

        if (terminal(operation.value)) {
            return operation.value.id;
        }

        try {
            operation.fileStarted = true;
            await window.musicDesktop!.pulsesync.downloads.startAddon(trackIds, ownerKey, operation.value.id);

            if (operation.value.status === 'cancelled') {
                await window.musicDesktop!.pulsesync.downloads.cancelAddon(operation.value.id, ownerKey);
            }

            return operation.value.id;
        } catch (error) {
            if (!terminal(operation.value)) {
                operation.value.status = 'failed';
                operation.value.error =
                    error instanceof Error ? error.message.slice(0, 500) : 'Не удалось запустить загрузку';
                emit(operation);
            }

            throw error;
        }
    }

    const source = nativeSource;

    if (!source?.available) {
        throw new Error('Штатная офлайн-загрузка недоступна для этого аккаунта или режима приложения');
    }

    const native = { source, pending: new Map<string, number>(), completed: 0, sum: 0 };
    const operation: Operation = {
        owner: ownerKey,
        native,
        value: { id: crypto.randomUUID(), mode, status: 'queued', trackIds, progress: 0 },
    };

    operations.set(operation.value.id, operation);
    emit(operation);
    queueMicrotask(() => {
        if (!operation.native) {
            return;
        }

        operation.value.status = 'downloading';

        try {
            const pendingIds = source.pendingIds?.();

            for (const id of trackIds) {
                if (!operation.native) {
                    return;
                }

                const key = baseId(id);
                const state = source.get(id, pendingIds);

                if (state?.loadingState === 'DOWNLOADED') {
                    native.completed++;
                    native.sum++;

                    continue;
                }

                const running = state?.loadingState === 'DOWNLOADING';
                const progress = running ? nativeFraction(state.progress) : 0;

                native.pending.set(key, progress);
                native.sum += progress;

                const lease = leases.get(key);

                if (lease) {
                    lease.owners.add(operation);

                    continue;
                }

                leases.set(key, { id, source, started: !running, owners: new Set([operation]) });

                if (!running) {
                    source.start(id);
                }
            }

            updateNative(operation);
        } catch {
            if (operation.native) {
                operation.value.status = 'failed';
                operation.value.error = 'Не удалось запустить офлайн-загрузку';
                release(operation);
                emit(operation);
            }
        }
    });

    return operation.value.id;
}

export async function getTrackDownload(id: string, owner?: string) {
    const operation = operations.get(id);

    return operation?.owner === ownerId(owner) ? copy(operation.value) : null;
}

export async function cancelTrackDownload(id: string, owner?: string) {
    const operation = operations.get(id);

    if (!operation || operation.owner !== ownerId(owner) || terminal(operation.value)) {
        return false;
    }

    if (operation.value.mode === 'file') {
        if (!operation.fileStarted) {
            operation.value.status = 'cancelled';
            emit(operation);

            return true;
        }

        const accepted = await window.musicDesktop!.pulsesync.downloads.cancelAddon(id, operation.owner);

        if (accepted && !terminal(operation.value)) {
            operation.value.status = 'cancelled';
            emit(operation);
        }

        return accepted;
    }

    operation.value.status = 'cancelled';
    release(operation);
    emit(operation);

    return true;
}

export function onTrackDownloadProgress(listener: (operation: DownloadOperation) => void, owner?: string) {
    const key = ownerId(owner);

    if (typeof listener !== 'function') {
        throw new TypeError('Download listener is required');
    }

    const callbacks = listeners.get(key) ?? new Set();
    const callback = (value: DownloadOperation) => listener(value);

    callbacks.add(callback);
    listeners.set(key, callbacks);

    return () => {
        callbacks.delete(callback);

        if (!callbacks.size && callbacks === listeners.get(key)) {
            listeners.delete(key);
        }
    };
}

export function clearTrackDownloads(owner?: string) {
    const key = ownerId(owner);

    listeners.delete(key);

    for (const operation of [...operations.values()]) {
        if (operation.owner !== key) {
            continue;
        }

        operations.delete(operation.value.id);

        if (terminal(operation.value)) {
            continue;
        }

        operation.value.status = 'cancelled';

        if (operation.value.mode === 'offline') {
            release(operation);
        } else if (operation.fileStarted) {
            void window.musicDesktop?.pulsesync.downloads.cancelAddon(operation.value.id, key).catch(console.warn);
        }
    }
}

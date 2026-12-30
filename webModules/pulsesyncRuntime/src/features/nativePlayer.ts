type Model = Record<string, any>;
type PlayerListener = (lyricsChanged: boolean) => unknown;
export type NativePlayerAdapter = {
    getSnapshot: (model: Model) => any;
    applyPatches: (model: Model, patches: Array<{ op: 'replace'; path: string; value: unknown }>) => void;
    isAlive: (model: Model) => boolean;
    subscribe: (model: Model, listener: (patch: { path: string }) => void) => () => void;
};

export type NativePlayerRoot = {
    store: Model;
    adapter: NativePlayerAdapter;
    cleanups: Set<() => void>;
};

let current: NativePlayerRoot | undefined;
let disposeRoot: (() => void) | undefined;
let scheduled = false;
let pendingLyrics = false;
const listeners = new Set<PlayerListener>();

function reportListenerError(error: unknown) {
    console.error('[PulseSync] Native player listener failed', error);
}

export function getNativePlayerRoot() {
    return current && current.adapter.isAlive(current.store) ? current : undefined;
}

export function notifyNativePlayerChange(lyricsChanged = true) {
    pendingLyrics ||= lyricsChanged;

    if (scheduled) {
        return;
    }

    scheduled = true;
    queueMicrotask(() => {
        const lyrics = pendingLyrics;

        scheduled = false;
        pendingLyrics = false;

        for (const listener of [...listeners]) {
            if (!listeners.has(listener)) {
                continue;
            }

            try {
                const result = listener(lyrics);

                if (result && typeof (result as PromiseLike<unknown>).then === 'function') {
                    void Promise.resolve(result).catch(reportListenerError);
                }
            } catch (error) {
                reportListenerError(error);
            }
        }
    });
}

export function observeNativePlayer(listener: PlayerListener) {
    listeners.add(listener);

    return () => {
        listeners.delete(listener);
    };
}

export function registerNativePlayerRoot(store: Model, adapter?: NativePlayerAdapter) {
    if (typeof adapter?.subscribe !== 'function') {
        return () => {};
    }

    disposeRoot?.();

    const root: NativePlayerRoot = { store, adapter, cleanups: new Set() };

    current = root;

    const unsubscribe = adapter.subscribe(store, ({ path }) => {
        if (!path || path === '/fullscreenPlayer') {
            notifyNativePlayerChange();
        } else if (path.startsWith('/fullscreenPlayer/')) {
            notifyNativePlayerChange(
                path === '/fullscreenPlayer/syncLyrics' || path.startsWith('/fullscreenPlayer/syncLyrics/'),
            );
        }
    });
    let active = true;
    const dispose = () => {
        if (!active) {
            return;
        }

        active = false;
        unsubscribe();

        for (const cleanup of [...root.cleanups]) {
            try {
                cleanup();
            } catch (error) {
                console.error('[PulseSync] Native player cleanup failed', error);
            }
        }

        root.cleanups.clear();

        if (current === root) {
            current = undefined;
        }

        if (disposeRoot === dispose) {
            disposeRoot = undefined;
        }

        notifyNativePlayerChange();
    };

    disposeRoot = dispose;
    notifyNativePlayerChange();

    return dispose;
}

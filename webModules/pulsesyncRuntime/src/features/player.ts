import type { Cleanup, PulseSyncPlayer } from '../contracts';
import { getPlayerInstance } from '../core/values';

type PlayerBinding = (player: PulseSyncPlayer | null) => void;
type Observable = { onChange?: (callback: () => void, options: { skipFirstChange: boolean }) => unknown };

const bindings = new Set<PlayerBinding>();

function reportPlayerError(error: unknown) {
    console.error('[PulseSync] Player callback failed', error);
}

function invoke(callback: () => unknown) {
    const result = callback();

    if (result && typeof (result as PromiseLike<unknown>).then === 'function') {
        void Promise.resolve(result).catch(reportPlayerError);
    }
}

function safelyInvoke(callback: () => unknown) {
    try {
        invoke(callback);
    } catch (error) {
        reportPlayerError(error);
    }
}

export function updatePlayerBindings(player: PulseSyncPlayer | null) {
    for (const bind of [...bindings]) {
        if (bindings.has(bind) && getPlayerInstance() === player) {
            safelyInvoke(() => bind(player));
        }
    }
}

export function subscribePlayer(
    listener: () => void,
    observables: (player: PulseSyncPlayer) => (Observable | undefined)[],
    options: { batch?: boolean } = {},
) {
    let detach: Cleanup | undefined;
    const bind = (player: PulseSyncPlayer | null) => {
        detach?.();
        detach = undefined;

        if (!player) {
            return;
        }

        const cleanups: Cleanup[] = [];
        let active = false;
        let pending = false;
        const emit = () => {
            pending = false;

            if (active) {
                safelyInvoke(listener);
            }
        };
        const changed = () => {
            if (!active || pending) {
                return;
            }

            if (options.batch) {
                pending = true;
                queueMicrotask(emit);
            } else {
                emit();
            }
        };

        detach = () => {
            active = false;
            cleanups.splice(0).forEach(safelyInvoke);
        };

        try {
            for (const observable of new Set(observables(player))) {
                const cleanup = observable?.onChange?.(changed, { skipFirstChange: true });

                if (typeof cleanup === 'function') {
                    cleanups.push(cleanup as Cleanup);
                }
            }

            active = true;
            invoke(listener);
        } catch (error) {
            detach();
            throw error;
        }
    };

    bindings.add(bind);

    try {
        bind(getPlayerInstance());
    } catch (error) {
        bindings.delete(bind);
        throw error;
    }

    return () => {
        bindings.delete(bind);
        detach?.();
        detach = undefined;
    };
}

export function flushPlayerCalls(player: PulseSyncPlayer) {
    const pending = window.pulsesyncApi?._pendingCalls.splice(0) ?? [];

    for (const callback of pending) {
        safelyInvoke(() => callback(player));
    }
}

export function callWithPlayer(callback: (player: PulseSyncPlayer) => void) {
    const api = window.pulsesyncApi;

    if (!api) {
        return;
    }

    if (api.playerInstance) {
        const player = api.playerInstance;

        invoke(() => callback(player));

        return;
    }

    api._pendingCalls.push(callback);
}

export function tryStoreMethod(store: Record<string, any> | undefined, methodNames: string[], entityId: unknown) {
    for (const methodName of methodNames) {
        if (typeof store?.[methodName] !== 'function') {
            continue;
        }

        try {
            return store[methodName](entityId);
        } catch {}
    }

    return false;
}

import type { PulseSyncPlayer } from '../contracts';

function runPlayerCall(callback: (player: PulseSyncPlayer) => unknown, player: PulseSyncPlayer) {
    const result = callback(player);

    if (result && typeof (result as PromiseLike<unknown>).then === 'function') {
        void Promise.resolve(result).catch((error) => console.error('[PulseSync] Player command failed', error));
    }
}

export function flushPlayerCalls(player: PulseSyncPlayer) {
    const pending = window.pulsesyncApi?._pendingCalls.splice(0) ?? [];

    for (const callback of pending) {
        try {
            runPlayerCall(callback, player);
        } catch (error) {
            console.error('[PulseSync] Player command failed', error);
        }
    }
}

export function callWithPlayer(callback: (player: PulseSyncPlayer) => void) {
    const api = window.pulsesyncApi;

    if (!api) {
        return;
    }

    if (api.playerInstance) {
        runPlayerCall(callback, api.playerInstance);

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

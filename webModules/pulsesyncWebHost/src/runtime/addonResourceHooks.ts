import type { PulseSyncResourcesApi, PulseSyncApi } from '../contracts'

export function createAddonResourceHooks(
    getApi: () => PulseSyncApi | undefined,
    ownerId: string,
    lifetime: AbortSignal,
): PulseSyncResourcesApi {
    async function readLyrics(
        method: 'getNativeLyrics' | 'getNativeLyricsWithMetadata',
        trackId: string,
        format: string,
    ) {
        lifetime.throwIfAborted()

        const api = getApi()

        if (typeof api?.[method] !== 'function') {
            throw new Error('Native lyrics API is unavailable')
        }

        return Reflect.apply(api[method], api, [trackId, format, lifetime])
    }

    return Object.freeze({
        async read(target, request) {
            lifetime.throwIfAborted()

            const api = getApi()

            if (typeof api?.readResource !== 'function') {
                throw new Error('Resource reads API is unavailable')
            }

            return Reflect.apply(api.readResource, api, [target, request, lifetime])
        },
        getLyrics: (trackId, format = 'LRC') => readLyrics('getNativeLyrics', trackId, format),
        getLyricsWithMetadata: (trackId, format = 'LRC') => readLyrics('getNativeLyricsWithMetadata', trackId, format),
        async registerHook(target, hooks) {
            lifetime.throwIfAborted()

            const api = getApi()
            const register = api?.registerResourceHook

            if (typeof register !== 'function') {
                throw new Error('Resource hooks API is unavailable')
            }

            const unregister = Reflect.apply(register, api, [target, hooks, ownerId]) as () => void
            let active = true
            const cleanup = () => {
                if (!active) {
                    return
                }

                active = false
                lifetime.removeEventListener('abort', cleanup)
                unregister()
            }

            lifetime.addEventListener('abort', cleanup, { once: true })

            return cleanup
        },
    } satisfies PulseSyncResourcesApi)
}

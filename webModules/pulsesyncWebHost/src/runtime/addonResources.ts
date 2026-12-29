import type {
    Cleanup,
    PulseSyncAddonApi,
    PulseSyncAddonAssets,
    PulseSyncAddonIdentity,
    PulseSyncAddonSettingsStore,
    PulseSyncApi,
    PulseSyncWebHostClient,
} from '../contracts'
import { createAddonModals } from './addonModals'
import type { PulseSyncRouteSnapshot } from '@pulsesync/yamusic-types'
import type { AddonDiagnostics } from './addonDiagnostics'

const PULSESYNC_LOCAL_ORIGIN = 'http://localhost:2007'

function normalizeFileName(value: string) {
    const fileName = String(value ?? '').trim()

    if (!fileName || fileName.includes('\0')) {
        throw new TypeError('PulseSync addon asset file name is required')
    }

    return fileName
}

export function createAddonIdentity(
    value: Partial<PulseSyncAddonIdentity> & Pick<PulseSyncAddonIdentity, 'id'>,
): PulseSyncAddonIdentity {
    const id = String(value.id).trim()

    return Object.freeze({
        id,
        name: String(value.name ?? id).trim() || id,
        directoryName: String(value.directoryName ?? id).trim() || id,
        ...(typeof value.version === 'string' && value.version.trim() ? { version: value.version.trim() } : {}),
    })
}

export function createAddonAssets(addonId: string, lifetime?: AbortSignal): PulseSyncAddonAssets {
    const createUrl = (fileName?: string) => {
        const url = new URL(
            fileName ? `/assets/${encodeURIComponent(normalizeFileName(fileName))}` : '/assets',
            PULSESYNC_LOCAL_ORIGIN,
        )

        url.searchParams.set('id', addonId)

        return url.toString()
    }

    const assets: PulseSyncAddonAssets = {
        url: fileName => createUrl(fileName),
        fetch: (fileName, init) =>
            window.fetch(createUrl(fileName), {
                ...init,
                ...(lifetime ? { signal: AbortSignal.any([lifetime, ...(init?.signal ? [init.signal] : [])]) } : {}),
            }),
        async list() {
            const response = await window.fetch(createUrl(), { signal: lifetime })

            if (!response.ok) {
                throw new Error(`PulseSync addon assets returned HTTP ${response.status}`)
            }

            const payload = (await response.json()) as { files?: unknown }

            if (!payload.files || typeof payload.files !== 'object') {
                return Object.freeze([])
            }

            return Object.freeze(Object.keys(payload.files))
        },
    }

    return Object.freeze(assets)
}

export async function setAddonSetting(
    addonId: string,
    key: string,
    value: string | number | boolean,
    lifetime: AbortSignal,
) {
    lifetime.throwIfAborted()

    const desktop = window.musicDesktop?.pulsesync.settings

    if (typeof desktop?.setAddonValue !== 'function') {
        throw new Error('Writing addon settings requires a newer PulseSync mod')
    }

    return desktop.setAddonValue(addonId, key, value)
}

export function createAddonSettingsStore(
    addonId: string,
    getApi: () => PulseSyncApi | undefined,
    lifetime: AbortSignal,
): PulseSyncAddonSettingsStore {
    const getStore = () => {
        const api = getApi()
        const getSettings = api?.getSettings

        if (typeof getSettings !== 'function') {
            throw new Error('PulseSync addon settings API is unavailable')
        }

        return Reflect.apply(getSettings, api, [addonId]) as PulseSyncAddonSettingsStore
    }

    return Object.freeze({
        getCurrent: () => getStore().getCurrent(),
        set: (key: string, value: string | number | boolean) => setAddonSetting(addonId, key, value, lifetime),
        onChange(listener: (value: Record<string, unknown>) => void): Cleanup {
            const cleanup = getStore().onChange(listener)

            return typeof cleanup === 'function' ? cleanup : () => {}
        },
    })
}

export function createAddonClient(
    getApi: () => PulseSyncApi | undefined,
    ownerId?: string,
    lifecycle?: Pick<PulseSyncAddonApi, 'signal' | 'onCleanup'>,
): PulseSyncWebHostClient {
    const lifetime = lifecycle?.signal

    return Object.freeze(
        new Proxy(Object.create(null) as PulseSyncWebHostClient, {
            get: (_target, property) => {
                if (
                    [
                        'registerResourceHook',
                        'clearResourceHooks',
                        'registerNativeResourceResolver',
                        'readResource',
                        'getNativeLyrics',
                        'isInternalResourceCall',
                    ].includes(String(property))
                ) {
                    return undefined
                }

                if (property === 'then' || typeof property !== 'string') {
                    return undefined
                }

                const api = getApi()

                if (!api) {
                    throw new Error('PulseSync client API is unavailable')
                }

                const value = api[property]

                if (typeof value !== 'function') {
                    return value
                }

                return (...args: unknown[]) => {
                    if (
                        [
                            'getNativeLyricsSnapshot',
                            'onNativeLyricsChange',
                            'getFullscreenPlayerSnapshot',
                            'onFullscreenPlayerChange',
                            'openFullscreenPlayer',
                            'closeFullscreenPlayer',
                            'setFullscreenPlayerMode',
                            'listLocalTracks',
                            'onLocalTracksChange',
                            'getSubscription',
                            'onSubscriptionChange',
                        ].includes(property)
                    ) {
                        lifetime?.throwIfAborted()
                    }

                    if (property === 'setNativeLyricsTimings' || property === 'setNativeLyricsOverride') {
                        lifetime?.throwIfAborted()
                        args = [args[0], ownerId]
                    }

                    if (property === 'clearNativeLyricsTimings' || property === 'clearNativeLyricsOverride') {
                        lifetime?.throwIfAborted()
                        args = [ownerId]
                    }

                    if (
                        [
                            'startTrackDownloads',
                            'getTrackDownload',
                            'cancelTrackDownload',
                            'onTrackDownloadProgress',
                            'clearTrackDownloads',
                        ].includes(property)
                    ) {
                        lifetime?.throwIfAborted()
                        args =
                            property === 'startTrackDownloads'
                                ? [args[0], args[1] ?? {}, ownerId]
                                : property === 'clearTrackDownloads'
                                  ? [ownerId]
                                  : [args[0], ownerId]
                    }

                    if (
                        property === 'setMetadataOverrides' ||
                        property === 'removeMetadataOverride' ||
                        property === 'clearMetadataOverrides'
                    ) {
                        lifetime?.throwIfAborted()
                        args =
                            property === 'setMetadataOverrides'
                                ? [args[0], ownerId]
                                : property === 'removeMetadataOverride'
                                  ? [args[0], args[1], ownerId]
                                  : [ownerId]
                    }

                    if (
                        property === 'setLibraryOverrides' ||
                        property === 'removeLibraryOverride' ||
                        property === 'clearLibraryOverrides'
                    ) {
                        lifetime?.throwIfAborted()
                        args =
                            property === 'setLibraryOverrides'
                                ? [args[0], ownerId]
                                : property === 'removeLibraryOverride'
                                  ? [args[0], args[1], ownerId]
                                  : [ownerId]
                    }

                    const result = Reflect.apply(value, api, args)

                    if (property === 'onSubscriptionChange' && lifecycle && typeof result === 'function') {
                        return lifecycle.onCleanup(result as Cleanup)
                    }

                    if (property === 'getModSettingSnapshot' || typeof result === 'function') {
                        return result
                    }

                    return Promise.resolve(result)
                }
            },
            has: (_target, property) => typeof property === 'string' && Boolean(getApi()?.[property]),
        }),
    )
}

export function createAddonNamespaces(
    client: PulseSyncWebHostClient,
    notificationOwnerId?: string,
    lifetime?: AbortSignal,
    diagnostics?: AddonDiagnostics,
): Pick<
    PulseSyncAddonApi,
    | 'player'
    | 'nativeLyrics'
    | 'fullscreenPlayer'
    | 'localTracks'
    | 'page'
    | 'router'
    | 'user'
    | 'notifications'
    | 'toasts'
    | 'modals'
    | 'downloads'
> {
    const router = Object.freeze({
        getSnapshot: () => client.getRouteSnapshot(),
        onChange: (listener: (snapshot: PulseSyncRouteSnapshot) => void) => client.onRouteChange(listener),
        navigate: async (path: string): Promise<boolean> => {
            lifetime?.throwIfAborted()

            const action = Reflect.get(client, 'navigate')

            return typeof action === 'function' ? Boolean(await Reflect.apply(action, client, [path])) : false
        },
    })
    const toasts = Object.freeze({
        show: async (message, options) => {
            lifetime?.throwIfAborted()
            await client.showToast(message, options ?? {}, notificationOwnerId)
        },
    } satisfies PulseSyncAddonApi['toasts'])

    const namespaces = {
        nativeLyrics: Object.freeze({
            getSnapshot: () => client.getNativeLyricsSnapshot(),
            onChange: listener => client.onNativeLyricsChange(listener),
            setTimings: timings => client.setNativeLyricsTimings(timings),
            clearTimings: () => client.clearNativeLyricsTimings(),
            ...(typeof client.setNativeLyricsOverride === 'function' &&
            typeof client.clearNativeLyricsOverride === 'function'
                ? {
                      setLyrics: async (
                          lyrics: Parameters<NonNullable<PulseSyncAddonApi['nativeLyrics']['setLyrics']>>[0],
                      ) => Boolean(await client.setNativeLyricsOverride?.(lyrics)),
                      clearLyrics: async () => Boolean(await client.clearNativeLyricsOverride?.()),
                  }
                : {}),
        } satisfies PulseSyncAddonApi['nativeLyrics']),
        fullscreenPlayer: Object.freeze({
            getSnapshot: () => client.getFullscreenPlayerSnapshot(),
            onChange: listener => client.onFullscreenPlayerChange(listener),
            open: mode => client.openFullscreenPlayer(mode ?? 'cover'),
            close: () => client.closeFullscreenPlayer(),
            setMode: mode => client.setFullscreenPlayerMode(mode),
        } satisfies PulseSyncAddonApi['fullscreenPlayer']),
        localTracks: Object.freeze({
            list: options => client.listLocalTracks(options ?? {}),
            onChange: listener => client.onLocalTracksChange(listener),
        } satisfies PulseSyncAddonApi['localTracks']),
        downloads: Object.freeze({
            track: (id, options) => {
                lifetime?.throwIfAborted()

                return client.startTrackDownloads([id], options ?? {})
            },
            tracks: (ids, options) => {
                lifetime?.throwIfAborted()

                return client.startTrackDownloads(ids, options ?? {})
            },
            get: id => client.getTrackDownload(id),
            cancel: id => client.cancelTrackDownload(id),
            onProgress: listener => client.onTrackDownloadProgress(listener),
        } satisfies PulseSyncAddonApi['downloads']),
        player: Object.freeze({
            getSnapshot: () => client.getPlayerSnapshot(),
            onChange: listener => client.onPlayerSnapshotChange(listener),
            onQueueChange: listener => client.onQueueChange(listener),
            onTrackChange: listener => client.onCurrentTrackChange(listener),
        } satisfies PulseSyncAddonApi['player']),
        page: Object.freeze({
            getSnapshot: options => client.getPageEntity(options),
            onChange: listener => client.onPageEntityChange(listener),
        } satisfies PulseSyncAddonApi['page']),
        router,
        user: Object.freeze({
            getLogin: () => client.getUserLogin(),
        } satisfies PulseSyncAddonApi['user']),
        notifications: Object.freeze({
            show: toasts.show,
            info: async (message, options) => {
                lifetime?.throwIfAborted()
                await client.showNotification(message, 'info', options ?? {}, notificationOwnerId)
            },
            error: async (message, options) => {
                lifetime?.throwIfAborted()
                await client.showNotification(message, 'error', options ?? {}, notificationOwnerId)
            },
        } satisfies PulseSyncAddonApi['notifications']),
        toasts,
        modals: createAddonModals(client, notificationOwnerId, lifetime, diagnostics),
    }

    return Object.freeze(
        Object.fromEntries(
            Object.entries(namespaces).map(([name, value]) => [
                name,
                name === 'modals' || !diagnostics ? value : diagnostics.instrument(value, name, 'sdk', false),
            ]),
        ),
    ) as typeof namespaces
}

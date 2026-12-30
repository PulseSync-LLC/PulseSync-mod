import { createAddonResourceHooks } from './addonResourceHooks'
import type { PulseSyncAddonApi, PulseSyncAddonIdentity, PulseSyncApi } from '../contracts'
import {
    createAddonAssets,
    createAddonClient,
    createAddonIdentity,
    createAddonNamespaces,
    createAddonSettingsStore,
} from './addonResources'
import { createAddonNet } from './addonNet'
import { createAddonLifecycle, subscribeAddonListener } from './addonLifecycle'
import { createAddonStorage, createStorageHandler } from './addonStorage'
import { readAddonModSetting, subscribeAddonModSetting, type ModSettingValue } from './addonModSettings'

export function getPulseSyncApi(): PulseSyncApi | undefined {
    return window.pulsesyncApi
}

export function getPulseSyncClient(): PulseSyncApi | undefined {
    return getPulseSyncApi()?.client as PulseSyncApi | undefined
}

export function installNativeSlotTooltips() {
    const api = getPulseSyncApi() as (PulseSyncApi & { enableNativeSlotTooltips?: () => () => void }) | undefined

    return api?.enableNativeSlotTooltips?.() ?? (() => {})
}

export function clearAddonEffects(addonId: string, reportError: (method: string, error: unknown) => void) {
    const api = getPulseSyncApi()

    for (const method of [
        'clearNativeLyricsOverride',
        'clearNativeLyricsTimings',
        'clearTrackDownloads',
        'clearTrackReplacements',
        'clearLibraryOverrides',
        'clearResourceHooks',
        'clearMetadataOverrides',
        'clearAddonNotifications',
        'clearAddonModals',
    ]) {
        try {
            const clear = api?.[method]

            if (typeof clear === 'function') {
                void Promise.resolve(Reflect.apply(clear, api, [addonId])).catch(error => reportError(method, error))
            }
        } catch (error) {
            reportError(method, error)
        }
    }
}

export function createAddonApi(
    addon: Partial<PulseSyncAddonIdentity> & Pick<PulseSyncAddonIdentity, 'id'>,
    lifetime: AbortSignal,
): PulseSyncAddonApi {
    const identity = createAddonIdentity(addon)
    const lifecycle = createAddonLifecycle(lifetime)
    const client = createAddonClient(getPulseSyncApi, identity.id, lifecycle)
    const namespaces = createAddonNamespaces(client, identity.id, lifetime)

    const log = (method: 'info' | 'warn' | 'error', args: unknown[]) =>
        console[method](`[PulseSync addon: ${identity.id}]`, ...args)

    lifetime.addEventListener(
        'abort',
        () => clearAddonEffects(identity.id, (method, error) => log('error', [`Cleanup failed: ${method}`, error])),
        { once: true },
    )

    return Object.freeze({
        addonId: identity.id,
        addon: identity,
        resources: createAddonResourceHooks(getPulseSyncApi, identity.id, lifecycle),
        client,
        pulsesyncApi: client,
        ...namespaces,
        ...lifecycle,
        settings: createAddonSettingsStore(identity.id, getPulseSyncApi, lifecycle),
        modSettings: Object.freeze({
            get: async (key: string) => {
                lifetime.throwIfAborted()

                return readAddonModSetting(key)
            },
            onChange: (key: string, listener: (value: ModSettingValue | undefined) => void) =>
                subscribeAddonListener(
                    lifetime,
                    `${identity.id}.modSettings`,
                    callback => subscribeAddonModSetting(key, callback, lifetime),
                    listener,
                ),
        }),
        assets: createAddonAssets(identity.id, lifetime),
        net: createAddonNet(lifetime),
        storage: createAddonStorage(createStorageHandler(identity.id, () => !lifetime.aborted)),
        logger: Object.freeze({
            info: (...args: unknown[]) => log('info', args),
            warn: (...args: unknown[]) => log('warn', args),
            error: (...args: unknown[]) => log('error', args),
        }),
    })
}

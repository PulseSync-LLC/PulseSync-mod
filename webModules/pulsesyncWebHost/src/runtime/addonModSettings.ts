const PRIVATE_MOD_SETTINGS = [
    'modSettings.downloader.defaultPath',
    'modSettings.downloader.customPathForSessionStorage',
    'modSettings.downloader.ytDlpCookiesBrowserSource',
    'modSettings.nativeAudioOutput.wasapiExclusiveDeviceId',
]

export type ModSettingValue = string | number | boolean | null
export const MAX_MOD_SETTING_SUBSCRIPTIONS = 50

export function isPublicModSetting(key: unknown): key is string {
    if (typeof key !== 'string' || key.length > 256 || !/^modSettings(?:\.[a-zA-Z][a-zA-Z\d_-]*)+$/.test(key)) {
        return false
    }

    if (PRIVATE_MOD_SETTINGS.some(path => key === path || key.startsWith(`${path}.`))) {
        return false
    }

    return true
}

function isSettingValue(value: unknown): value is ModSettingValue {
    return value === null || typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean'
}

export function subscribeAddonModSetting(
    key: string,
    listener: (value: ModSettingValue | undefined) => void,
    signal: AbortSignal,
) {
    const api = window.pulsesyncApi

    if (
        !isPublicModSetting(key) ||
        typeof listener !== 'function' ||
        signal.aborted ||
        typeof api?.onModSettingChange !== 'function'
    ) {
        return () => {}
    }

    const unsubscribe = api.onModSettingChange(key, (value: unknown) => {
        if (!signal.aborted && (value === undefined || isSettingValue(value))) {
            listener(value)
        }
    })

    let subscribed = true
    const cleanup = () => {
        if (!subscribed) {
            return
        }

        subscribed = false
        signal.removeEventListener('abort', cleanup)
        unsubscribe()
    }

    if (signal.aborted) {
        cleanup()
    } else {
        signal.addEventListener('abort', cleanup, { once: true })
    }

    return cleanup
}

export async function readAddonModSetting(key: unknown): Promise<ModSettingValue | undefined> {
    if (!isPublicModSetting(key)) {
        return undefined
    }

    // The store supports dot paths, so a section may contain private settings.
    const value = await window.musicDesktop?.pulsesync.settings.get(key)

    if (isSettingValue(value)) {
        return value
    }

    return undefined
}

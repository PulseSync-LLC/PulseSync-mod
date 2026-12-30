const clearMethods = new Set([
    'clearNativeLyricsTimings',
    'clearNativeLyricsOverride',
    'clearLibraryOverrides',
    'clearMetadataOverrides',
    'clearTrackReplacements',
    'clearTrackDownloads',
    'clearAddonModals',
    'clearAddonNotifications',
])
const removeMethods = new Set([
    'removeTrackReplacement',
    'removeLibraryOverride',
    'removeMetadataOverride',
    'cancelTrackDownload',
])

let cleanupSignal: AbortSignal | undefined

export function withAddonClientCleanup(signal: AbortSignal, cleanup: () => void) {
    const previous = cleanupSignal

    cleanupSignal = signal

    try {
        cleanup()
    } finally {
        cleanupSignal = previous
    }
}

export function canCallAddonClient(signal: AbortSignal, method: string) {
    return (
        !signal.aborted ||
        method === 'closeModal' ||
        (signal === cleanupSignal && (clearMethods.has(method) || removeMethods.has(method)))
    )
}

export function getAddonClientArgs(method: string, args: unknown[], ownerId: string): unknown[] {
    if (method === 'getSettings' || clearMethods.has(method)) {
        return [ownerId]
    }

    switch (method) {
        case 'setNativeLyricsTimings':
        case 'setNativeLyricsOverride':
        case 'setLibraryOverrides':
        case 'setMetadataOverrides':
        case 'setTrackReplacements':
        case 'removeTrackReplacement':
        case 'getTrackDownload':
        case 'cancelTrackDownload':
        case 'onTrackDownloadProgress':
        case 'closeModal':
            return [args[0], ownerId]
        case 'setTrackReplacement':
        case 'removeLibraryOverride':
        case 'removeMetadataOverride':
        case 'showToast':
            return [args[0], args[1], ownerId]
        case 'startTrackDownloads':
            return [args[0], args[1] ?? {}, ownerId]
        case 'showNotification':
            return [args[0], args[1], args[2], ownerId]
        case 'showModal':
            return [args[0], args[1], ownerId, args[3]]
        case 'showFormModal':
            return [args[0], ownerId, args[2]]
        default:
            return args
    }
}

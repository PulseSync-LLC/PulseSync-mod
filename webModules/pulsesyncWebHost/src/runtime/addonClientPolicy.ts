export function getAddonClientArgs(method: string, args: unknown[], ownerId: string): unknown[] {
    switch (method) {
        case 'getSettings':
        case 'clearNativeLyricsTimings':
        case 'clearNativeLyricsOverride':
        case 'clearLibraryOverrides':
        case 'clearMetadataOverrides':
        case 'clearTrackReplacements':
        case 'clearTrackDownloads':
        case 'clearAddonModals':
        case 'clearAddonNotifications':
            return [ownerId]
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

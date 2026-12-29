import { getPlayerInstance } from '../../core/values';

const storageUrl = /^https:\/\/(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+storage\.yandex\.net\/[^/?#]/i;
const forbiddenKey = /^(?:token|oauth|oauth_token|access_token|authorization|cookie|credentials|key)$/i;

export function isUploadLink(value: unknown): value is string {
    if (
        typeof value !== 'string' ||
        value.length > 4096 ||
        !/^[!-~]+$/u.test(value) ||
        /[#\\]/u.test(value) ||
        !storageUrl.test(value)
    ) {
        return false;
    }

    try {
        const url = new URL(value);

        return (
            !url.username &&
            !url.password &&
            !url.port &&
            !url.hash &&
            !Array.from(url.searchParams.keys()).some((key) => forbiddenKey.test(key))
        );
    } catch {
        return false;
    }
}

export function matchesUpload(meta: Record<string, unknown> | undefined, id: string): boolean {
    return Boolean(
        meta &&
        /^[\w.:-]{1,200}$/u.test(id) &&
        String(meta.id) === id &&
        (meta.trackSource === 'UGC' || meta.trackSource === 'OWN_REPLACED_TO_UGC') &&
        !window.pulsesyncApi?.getTrackReplacement?.(id),
    );
}

function audioProvider() {
    const state = getPlayerInstance()?.state;
    const player = state?.mediaPlayersStore?.value?.audio ?? state?.currentMediaPlayer?.value;

    return (player?.currentMediaPlayer ?? player)?.mediaProvider?.getFileInfoProvider;
}

export async function resolveUploadLink(trackId: string, signal: AbortSignal): Promise<string | undefined> {
    signal.throwIfAborted();

    let provider = audioProvider();

    while (!provider) {
        await new Promise((resolve) => setTimeout(resolve, 100));
        signal.throwIfAborted();
        provider = audioProvider();
    }

    const { downloadInfo } = await provider.getFileInfoFromResource({
        trackId,
        quality: 'hq',
        codecs: ['mp3'],
        transports: ['raw'],
        pulseSyncUploadSignal: signal,
    });

    signal.throwIfAborted();

    if (
        provider !== audioProvider() ||
        downloadInfo?.transport !== 'raw' ||
        downloadInfo.codec !== 'mp3' ||
        downloadInfo.key ||
        downloadInfo.error ||
        downloadInfo.pulseSyncReplacement ||
        (downloadInfo.trackId != null && String(downloadInfo.trackId) !== trackId) ||
        !Array.isArray(downloadInfo.urls)
    ) {
        return undefined;
    }

    return downloadInfo.urls.find(isUploadLink);
}

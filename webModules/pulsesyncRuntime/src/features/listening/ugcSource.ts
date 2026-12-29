import { getPlayerInstance } from '../../core/values';
import type { ListeningUgcDiagnostic, ListeningUgcSourceStatus } from '../../../../shared/musicDesktop';
import type { Upload } from './ugcAudio';

export type UploadResolution = { url?: string; alternateUrl?: string; diagnostic: ListeningUgcDiagnostic };

const storageUrl = /^https:\/\/(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+storage\.yandex\.net\/[^/?#]/i;
const streamUrl =
    /^https:\/\/strm-[a-z0-9]+-\d+\.strm\.yandex\.net\/music-v2\/raw\/ysign\d+=[\w,=.-]+\/[\w-]+(?:\.\d+)?\/\d+\.mp3(?:\?|$)/;
const forbiddenKey = /^(?:token|oauth|oauth_token|access_token|authorization|cookie|credentials|key)$/i;

export function isUploadLink(value: unknown): value is string {
    if (
        typeof value !== 'string' ||
        value.length > 4096 ||
        !/^[!-~]+$/u.test(value) ||
        /[#\\]/u.test(value) ||
        (!storageUrl.test(value) && !streamUrl.test(value))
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
    const current = state?.currentMediaPlayer?.value;
    const audio = state?.mediaPlayersStore?.value?.audio;

    return (
        (current?.currentMediaPlayer ?? current)?.mediaProvider?.getFileInfoProvider ??
        (audio?.currentMediaPlayer ?? audio)?.mediaProvider?.getFileInfoProvider
    );
}

function readSource(
    info: Record<string, unknown> | undefined,
    trackId: string,
): { status: ListeningUgcSourceStatus; url?: string; alternateUrl?: string } {
    if (!info) {
        return { status: 'missing' };
    }

    if (info.error) {
        return { status: 'source_error' };
    }

    if (info.pulseSyncReplacement) {
        return { status: 'replacement' };
    }

    if (info.trackId != null && String(info.trackId) !== trackId) {
        return { status: 'track_mismatch' };
    }

    const urls: unknown[] = Array.isArray(info.urls) ? info.urls : [];
    const candidates = info.url ? [...urls, info.url] : urls;

    if (candidates.length && candidates.every((value) => typeof value === 'string' && value.startsWith('blob:'))) {
        return { status: 'local_only' };
    }

    if (info.transport !== 'raw') {
        return { status: 'not_raw' };
    }

    if (typeof info.codec !== 'string' || info.codec.toLowerCase() !== 'mp3') {
        return { status: 'not_mp3' };
    }

    if (info.key) {
        return { status: 'has_key' };
    }

    const url = candidates.find(isUploadLink);

    if (url) {
        const alternateUrl = candidates.find((value): value is string => value !== url && isUploadLink(value));

        return { status: 'ok', url, alternateUrl };
    }

    return { status: candidates.length ? 'invalid_url' : 'no_url' };
}

function requestFailure(error: unknown): ListeningUgcDiagnostic['online'] {
    const failure = error as {
        code?: string;
        cause?: { statusCode?: number; response?: { status?: number }; status?: number };
    };
    const cause = failure?.cause;
    const status = cause?.statusCode ?? cause?.response?.status ?? cause?.status;

    if (failure?.code === 'E_CREATE_SIGN') {
        return 'signing_failed';
    }

    if (status === 401 || status === 403) {
        return 'access_denied';
    }

    if (status === 404) {
        return 'not_found';
    }

    if (status === 408) {
        return 'timeout';
    }

    if (status === 429) {
        return 'rate_limited';
    }

    if (status && status >= 500 && status < 600) {
        return 'server_error';
    }

    return 'request_failed';
}

export async function resolveUploadLink(upload: Upload, signal: AbortSignal): Promise<UploadResolution> {
    signal.throwIfAborted();

    const { id: trackId, playId } = upload;
    let provider = audioProvider();

    while (!provider && !signal.aborted) {
        await new Promise((resolve) => setTimeout(resolve, 100));
        provider = audioProvider();
    }

    if (!provider || signal.aborted) {
        return { diagnostic: { active: 'no_provider' } };
    }

    const entity = getPlayerInstance()?.state?.queueState?.currentEntity?.value?.entity;

    if (entity?.playId !== playId || !matchesUpload(entity.data?.meta, trackId)) {
        return { diagnostic: { active: 'track_mismatch' } };
    }

    let active: ListeningUgcDiagnostic['active'];

    try {
        const source = readSource(provider.getPreloadedFileInfo?.({ entity }), trackId);

        active = source.status;

        if (source.url) {
            return { url: source.url, alternateUrl: source.alternateUrl, diagnostic: { active } };
        }
    } catch {
        active = 'lookup_error';
    }

    const timeout = new Promise<undefined>((resolve) => {
        signal.addEventListener('abort', () => resolve(undefined), { once: true });
    });

    try {
        const response = await Promise.race([
            provider.getFileInfoFromResource({
                trackId,
                quality: 'hq',
                codecs: ['mp3'],
                transports: ['raw'],
                pulseSyncUploadSignal: signal,
            }),
            timeout,
        ]);

        signal.throwIfAborted();

        if (provider !== audioProvider()) {
            return { diagnostic: { active, online: 'provider_changed' } };
        }

        const source = readSource(response?.downloadInfo, trackId);

        return { url: source.url, alternateUrl: source.alternateUrl, diagnostic: { active, online: source.status } };
    } catch (error) {
        return { diagnostic: { active, online: signal.aborted ? 'timeout' : requestFailure(error) } };
    }
}

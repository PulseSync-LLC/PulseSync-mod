import { getPlayerInstance } from '../../core/values';
import { getNativePlayerRoot } from '../nativePlayer';
import { record } from './protocol';
import type { NativePlayerRoot } from '../nativePlayer';
import type { ListeningFrame, UploadMetadata } from './protocol';
import type { UploadOutput } from './ugcAudio';

const coverPattern =
    /^(?:avatars\.(?:mds\.yandex\.net|yandex\.net|yandex\.ru)|music-avatars\.music\.yandex\.net)\/get-music[\w-]*\/(?:[\w-][\w.-]*\/){1,6}%%$/u;

function label(value: unknown): string | undefined {
    const text = typeof value === 'string' ? value.trim() : '';

    if (!text || /[\p{Cc}\u2028\u2029\u202a-\u202e\u2066-\u2069]|:\/\/|\\|^\//u.test(text)) {
        return;
    }

    return (
        text
            .slice(0, 160)
            .replace(/\p{Cs}/gu, '')
            .trimEnd() || undefined
    );
}

export function uploadMetadata(value: unknown): UploadMetadata | undefined {
    const meta = record(value);
    const title = label(meta.title);

    if (!title) {
        return;
    }

    const artists = label(
        Array.isArray(meta.artists)
            ? meta.artists
                  .map((artist) => label(record(artist).name))
                  .filter(Boolean)
                  .join(', ')
            : meta.artists,
    );
    const cover =
        typeof meta.coverUri === 'string'
            ? meta.coverUri.replace(/^(?:https?:)?\/\//u, '').replace(/\/(?:%25%25|orig|\d+x\d+)$/u, '/%%')
            : '';
    const result: UploadMetadata = { title };

    if (artists) {
        result.artists = artists;
    }

    if (cover.length <= 512 && coverPattern.test(cover)) {
        result.coverUri = cover;
    }

    return result;
}

function bindPlayer(root: NativePlayerRoot, id: string) {
    const { adapter, store } = root;
    const model = store.sonataState;
    const previous = {
        entityMeta: model.entityMeta ? adapter.getSnapshot(model.entityMeta) : null,
        contextType: model.contextType,
        contextId: model.contextId,
        isSoundscapeAlbumContext: model.isSoundscapeAlbumContext,
        status: model.status,
        position: model.position,
        duration: model.duration,
        speed: model.speed,
    };
    const dispose = () => {
        root.cleanups.delete(dispose);

        if (!adapter.isAlive(model) || model.entityMeta?.id !== id) {
            return;
        }

        const native = getPlayerInstance()?.state?.playerState;
        const progress = native?.progress?.value;
        const restored = {
            ...previous,
            status: native?.status?.value ?? previous.status,
            position: progress?.position ?? previous.position,
            duration: progress?.duration ?? previous.duration,
            speed: native?.speed?.value ?? previous.speed,
        };

        adapter.applyPatches(
            model,
            Object.entries(restored).map(([key, value]) => ({ op: 'replace', path: '/' + key, value })),
        );
    };

    root.cleanups.add(dispose);

    return { root, model, dispose };
}

export class NativeUploadState {
    private readonly id = crypto.randomUUID();
    private binding?: ReturnType<typeof bindPlayer>;
    private metadata?: UploadMetadata;
    private positionMs = 0;
    private durationMs = 0;
    private rate = 1;
    private failed = false;

    sync(
        metadata: UploadMetadata | undefined,
        target: ListeningFrame['target'],
        actual: ReturnType<UploadOutput['sync']>,
    ) {
        const root = getNativePlayerRoot();

        if (this.failed || !root?.store.sonataState) {
            return;
        }

        this.metadata = uploadMetadata(metadata) ?? this.metadata;
        this.durationMs = Math.round(actual?.durationMs ?? target?.durationMs ?? this.durationMs);
        this.positionMs = Math.min(
            this.durationMs || 86400000,
            actual?.positionMs ?? target?.positionMs ?? this.positionMs,
        );
        this.rate = actual?.rate ?? target?.playbackRate ?? this.rate;

        try {
            if (this.binding?.root !== root || this.binding.model.entityMeta?.id !== this.id) {
                this.close();
                this.binding = bindPlayer(root, this.id);
            }

            const { model } = this.binding;
            const { title = 'Загруженный трек', artists, coverUri } = this.metadata ?? {};
            const track = model.entityMeta;

            if (
                track?.id !== this.id ||
                track.title !== title ||
                track.artists?.[0]?.name !== artists ||
                track.coverUri !== coverUri ||
                track.durationMs !== this.durationMs
            ) {
                model.setEntityMeta({
                    data: {
                        type: 'music',
                        meta: {
                            id: this.id,
                            type: 'music',
                            trackSource: 'UGC',
                            available: true,
                            title,
                            artists: artists ? [{ id: '0', name: artists, available: false }] : [],
                            albums: [],
                            coverUri,
                            durationMs: this.durationMs,
                        },
                    },
                });
                model.setContextType('various');
                model.setContextId(this.id);
                model.setIsSoundscapeAlbumContext(false);
            }

            const status = target && (actual || target.status === 'paused') ? target.status : 'buffering';

            if (model.duration !== this.durationMs / 1000) {
                model.setDuration(this.durationMs / 1000);
            }

            if (model.position !== this.positionMs / 1000) {
                model.setPosition(this.positionMs / 1000);
            }

            if (model.speed !== this.rate) {
                model.setSpeed(this.rate);
            }

            if (model.status !== status) {
                model.setStatus(status);
            }
        } catch {
            this.failed = true;
            this.close();
            console.warn('[PulseSync] Unable to update native player for shared track');
        }
    }

    close() {
        const binding = this.binding;

        this.binding = undefined;

        try {
            binding?.dispose();
        } catch {
            console.warn('[PulseSync] Unable to restore native player after shared track');
        }
    }
}

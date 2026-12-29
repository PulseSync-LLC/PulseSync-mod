import { audioState } from '../../audio/state';
import { clamp, getPlayerInstance } from '../../core/values';
import { getYnison, ownedByOtherDevice } from './nativeYnison';
import { waitForPlayback } from './playbackWait';
import { uploadMetadata } from './ugcPlayer';
import { matchesUpload } from './ugcSource';
import { targetPositionTolerance } from './ynison';
import type { YnisonLocalSnapshot } from './nativeYnison';
import type { ListeningAction, ListeningFrame, UploadMetadata } from './protocol';

export type Upload = { id: string; playId: string; element: HTMLAudioElement; metadata?: UploadMetadata };

export function currentUpload(id: string): Upload | null {
    const state = getPlayerInstance()?.state;
    const entity = state?.queueState?.currentEntity?.value?.entity;
    const meta = entity?.data?.meta;
    const player = state?.currentMediaPlayer?.value;
    const owner = player?.currentMediaPlayer ?? player;
    const element = owner?.currentAudioElement?.value;

    if (
        !matchesUpload(meta, id) ||
        !entity?.playId ||
        owner?.activePlayId !== entity.playId ||
        !owner.isActiveSourceReady ||
        entity.mediaSourceData?.data?.pulseSyncReplacement ||
        !(element instanceof HTMLAudioElement) ||
        element.srcObject ||
        element.ended ||
        element.error
    ) {
        return null;
    }

    return {
        id,
        playId: entity.playId,
        element,
        get metadata() {
            return uploadMetadata(meta);
        },
    };
}

export function sameUpload(upload: Upload): boolean {
    const current = currentUpload(upload.id);

    return current?.playId === upload.playId && current.element === upload.element;
}

export function watchUpload(upload: Upload, stop: () => void) {
    const { element } = upload;

    if (!sameUpload(upload) || ownedByOtherDevice()) {
        throw new Error('upload_changed');
    }

    const events = new AbortController();
    const { signal } = events;
    const state = getPlayerInstance()?.state;
    const verify = () => {
        if (!sameUpload(upload)) {
            stop();
        }
    };
    const cleanups = [
        state?.queueState?.currentEntity?.onChange?.(verify, { skipFirstChange: true }),
        state?.currentMediaPlayer?.onChange?.(verify, { skipFirstChange: true }),
        state?.currentMediaPlayer?.value?.currentAudioElement?.onChange?.(verify, { skipFirstChange: true }),
    ];

    for (const event of ['emptied', 'ended', 'loadstart', 'error']) {
        element.addEventListener(event, stop, { signal });
    }

    return () => {
        events.abort();
        cleanups.forEach((unsubscribe) => unsubscribe?.());
    };
}

export function localPlaybackStatus(snapshot?: YnisonLocalSnapshot): string | undefined {
    return snapshot?.playbackStatus ?? getPlayerInstance()?.state?.playerState?.status?.value;
}

export async function pauseForUpload(current: () => boolean): Promise<void> {
    const controller = getYnison();

    if (controller && !(await waitForPlayback(controller, current, performance.now() + 5000))) {
        return;
    }

    if (!current() || ownedByOtherDevice()) {
        return;
    }

    const playback = getPlayerInstance()?.playbackController?.getPlayback?.();

    if (playback?.state.playerState.status.value === 'playing') {
        await playback.pause();
    }
}

export async function controlUpload(action: ListeningAction, upload: Upload, current: () => boolean): Promise<void> {
    const playback = getPlayerInstance()?.playbackController?.getPlayback?.();

    if (!playback || !current() || ownedByOtherDevice() || !sameUpload(upload)) {
        throw new Error('upload_changed');
    }

    if (action.type === 'setPaused') {
        if (action.paused !== upload.element.paused) {
            await (action.paused ? playback.pause() : playback.resume());
        }
    } else if (action.type === 'setRate') {
        await playback.setSpeed(action.playbackRate);
    } else if (action.type === 'seek' || action.type === 'selectItem') {
        await playback.setProgress(action.type === 'seek' ? action.positionMs / 1000 : 0);
    } else {
        throw new Error('queue_mismatch');
    }
}

export function uploadOutputState(silent: boolean) {
    if (!silent) {
        return {
            volume: null,
            error: 'Не удалось приостановить локальный плеер. Поставьте его на паузу и повторите в меню комнаты.',
        };
    }

    if (audioState.wasapiOutputActive) {
        return {
            volume: null,
            error: 'Аудиовыход занят. Отключите эксклюзивный режим WASAPI и повторите в меню комнаты.',
        };
    }

    const volume = getPlayerInstance()?.state?.playerState?.volume?.value;

    return Number.isFinite(volume)
        ? { volume: clamp(volume, 0, 1), error: null }
        : { volume: null, error: 'Плеер ещё не готов. Повторите в меню комнаты.' };
}

export class UploadOutput {
    private readonly audio = new Audio();
    private readonly events = new AbortController();
    private readonly failed: () => void;
    private readonly update: () => void;
    private starting = false;
    private playing = false;
    private nextSeekAt = 0;

    constructor(url: string, failed: () => void, update: () => void) {
        this.failed = failed;
        this.update = update;

        this.audio.muted = true;
        this.audio.preload = 'auto';

        const { signal } = this.events;

        this.audio.addEventListener('error', failed, { signal });
        this.audio.addEventListener('loadedmetadata', update, { signal });
        this.audio.addEventListener('seeked', update, { signal });
        this.audio.addEventListener('playing', () => this.didPlay(), { signal });
        this.audio.crossOrigin = 'anonymous';
        this.audio.src = url;
    }

    private didPlay() {
        if (!this.events.signal.aborted && !this.audio.paused && !this.audio.ended) {
            this.playing = true;
            this.update();
        }
    }

    private play() {
        if (this.starting || !this.audio.paused || this.audio.ended) {
            return;
        }

        this.starting = true;
        void this.audio.play().then(
            () => {
                this.starting = false;
                this.didPlay();
            },
            (error: unknown) => {
                this.starting = false;

                if (!this.events.signal.aborted && !(error instanceof DOMException && error.name === 'AbortError')) {
                    this.failed();
                }
            },
        );
    }

    sync(frame: ListeningFrame, receivedAt: number, volume: number | null) {
        const { target } = frame;
        const { audio } = this;
        const playing = target?.status === 'playing';

        audio.volume = volume ?? 0;

        if (volume === null || !target || target.status === 'buffering' || audio.error) {
            audio.muted = true;
            this.playing = false;

            if (!audio.paused) {
                audio.pause();
            }

            return null;
        }

        const durationMs =
            Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration * 1000 : target.durationMs;
        const elapsedMs = playing ? Math.max(0, performance.now() - receivedAt) * target.playbackRate : 0;
        const expected = Math.min(durationMs ?? 86400000, target.positionMs + elapsedMs);
        const positionMs = audio.currentTime * 1000;
        const aligned = Math.abs(positionMs - expected) <= targetPositionTolerance(frame);

        if (!playing && !audio.paused) {
            this.playing = false;
            audio.pause();
        }

        if (audio.playbackRate !== target.playbackRate) {
            audio.playbackRate = target.playbackRate;
        }

        if (audio.readyState >= 1 && !aligned && !audio.seeking && performance.now() >= this.nextSeekAt) {
            this.nextSeekAt = performance.now() + 250;
            audio.currentTime = expected / 1000;
        }

        if (playing) {
            this.play();
        }

        const ready =
            aligned &&
            audio.readyState >= 2 &&
            !audio.seeking &&
            !audio.ended &&
            (playing ? this.playing && !audio.paused : audio.paused);

        audio.muted = !ready || !playing || audioState.localMuted;

        return ready ? { positionMs, durationMs: durationMs ?? null, rate: audio.playbackRate } : null;
    }

    close() {
        this.events.abort();

        const { audio } = this;

        audio.muted = true;
        audio.pause();
        audio.removeAttribute('src');
        audio.load();
    }
}

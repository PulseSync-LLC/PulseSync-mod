import { getPlayerInstance } from '../../core/values';
import { getYnison, ownedByOtherDevice } from './nativeYnison';
import { waitForPlayback } from './playbackWait';
import { uploadMetadata } from './ugcPlayer';
import { matchesUpload } from './ugcSource';
import type { YnisonLocalSnapshot } from './nativeYnison';
import type { ListeningAction, UploadMetadata } from './protocol';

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
        entity?.data?.pulseSyncSharedUpload ||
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
            const current = getPlayerInstance()?.state?.queueState?.currentEntity?.value?.entity;

            if (
                current?.playId === this.playId &&
                !current.data.pulseSyncSharedUpload &&
                matchesUpload(current.data.meta, id)
            ) {
                return uploadMetadata(current.data.meta);
            }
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

export async function pauseLocalPlayback(current: () => boolean): Promise<void> {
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

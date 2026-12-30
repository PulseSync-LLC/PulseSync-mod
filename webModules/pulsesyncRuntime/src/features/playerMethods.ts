import type { PulseSyncPlayer } from '../contracts';
import { getPlayerInstance } from '../core/values';

type PlayerMethod = (...args: any[]) => unknown;

export const originalPlayerMethods = new WeakMap<PulseSyncPlayer, Map<string, PlayerMethod>>();

export function callOriginalPlayerMethod(player: PulseSyncPlayer, methodName: string, args: unknown[]) {
    const originalMethod = originalPlayerMethods.get(player)?.get(methodName);

    return originalMethod?.apply(player, args);
}

export function wouldPauseOnToggle(player: PulseSyncPlayer) {
    const controller = player.playbackController?.getPlayback?.()?.mediaController;
    const mediaPlayer = controller?.currentMediaPlayer?.value;

    if (controller?.pausedEntityPlay || mediaPlayer?.pausedGaplessPlay) {
        return false;
    }

    return Boolean(
        (controller?.playDiagnostic && !controller.playDiagnostic.finished) ||
        mediaPlayer?.pendingGaplessPlay ||
        ['playing', 'loadingMediaSource', 'buffering'].includes(player.state?.playerState?.status?.value),
    );
}

export function syncLocalPlaybackState(shouldPlay: boolean) {
    const player = getPlayerInstance();

    if (!player) {
        return;
    }

    if (wouldPauseOnToggle(player) === shouldPlay) {
        return;
    }

    const result = callOriginalPlayerMethod(player, 'togglePause', []);

    if (result === undefined && !originalPlayerMethods.has(player)) {
        player.togglePause?.();
    }
}

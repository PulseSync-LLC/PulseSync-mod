import type { PulseSyncPlayer } from '../contracts';
import { YANDEX_STATION_CAST_SETTING_KEY } from '../config';
import { createEntityId, getPlayerInstance } from '../core/values';
import { setLocalAudioMuted } from '../audio/webAudioGraph';
import {
    callOriginalPlayerMethod,
    originalPlayerMethods,
    syncLocalPlaybackState,
    wouldPauseOnToggle,
} from './playerMethods';

const BACK_THRESHOLD_SECONDS = 5;
const CROSSFADE_EVENT = 'ShouldAutomoveForward';
const SYNC_SEEK_DELAY_MS = 500;
const LOCAL_TRACK_START_DELAY_CAP_MS = 750;
const TRANSITION_GUARD_MS = 2_000;
const VOLUME_STEP = 5;
const VOLUME_THROTTLE_MS = 250;
const SPEAKER_SELECTION_ATTEMPTS = 4;
const SPEAKER_SELECTION_RETRY_MS = 600;
const SUPERSEDED = {
    ok: false,
    code: 'STATION_SELECTION_SUPERSEDED',
    reason: 'Yandex Station selection was superseded',
};

type SeekRequest = {
    player: PulseSyncPlayer;
    trackId: string | null;
    sentRouteId: number | null;
    position: number;
    positionSampledAt: number;
};

type StationBinding = {
    player: PulseSyncPlayer;
    dispose: () => void;
    contextRevision: number;
    transition?: Promise<unknown>;
    requestedPlayback?: { playing: boolean; route: number; revision: number };
};

let automaticTrackSync: StationBinding | undefined;

function isCastEnabled() {
    try {
        if (typeof window.__pulseSyncYandexStationCastEnabled === 'boolean') {
            return window.__pulseSyncYandexStationCastEnabled;
        }

        if (typeof window.ENABLE_YANDEX_STATION_CAST === 'function') {
            return window.ENABLE_YANDEX_STATION_CAST() !== false;
        }

        return window.nativeSettings?.get?.(YANDEX_STATION_CAST_SETTING_KEY) !== false;
    } catch {
        return true;
    }
}

function getEntityIdParts(entity: any) {
    const rawId =
        entity?.idWithContext ??
        entity?.id ??
        entity?.entityId ??
        entity?.entityData?.meta?.idWithContext ??
        entity?.entityData?.meta?.id ??
        entity?.data?.meta?.idWithContext ??
        entity?.data?.meta?.id ??
        entity?.meta?.idWithContext ??
        entity?.meta?.id;
    const [trackId, albumId] = String(rawId ?? '').split(':');

    return {
        trackId: trackId || undefined,
        albumId: albumId || entity?.albumId || entity?.entityData?.meta?.albumId || entity?.data?.meta?.albumId,
    };
}

function getPlayableTrackId(entity: unknown) {
    const { trackId, albumId } = getEntityIdParts(entity);

    return trackId ? String(createEntityId(trackId, albumId)) : null;
}

function getQueueEntity(player: PulseSyncPlayer, index: number) {
    const pair = player.state?.queueState?.entityList?.value?.[index];

    return pair?.entity ?? pair ?? null;
}

const getQueuePairEntity = (pair: any) => pair?.entity ?? pair ?? null;

function getCurrentTrackId(player: PulseSyncPlayer | null) {
    return getPlayableTrackId(getQueuePairEntity(player?.state?.queueState?.currentEntity?.value));
}

function getAdjacentEntity(player: PulseSyncPlayer, offset: 1 | -1) {
    const queue = player.state?.queueState;
    const adjacent = offset === 1 ? queue?.nextEntity : queue?.prevEntity;

    if (adjacent) {
        return getQueuePairEntity(adjacent.value);
    }

    const index = Number(queue?.index?.value ?? 0) + offset;
    const order = queue?.order?.value;

    return getQueueEntity(player, order ? order[index] : index);
}

function getAutomaticEntity(player: PulseSyncPlayer) {
    const queue = player.state?.queueState;
    const current = queue?.currentEntity?.value;
    const repeat = queue?.repeat?.value;
    const repeating = repeat === 'one' || (repeat === 'context' && queue?.order?.value?.length === 1);

    if (
        repeating &&
        current &&
        current.canBePlayed?.({
            entityChangeMethod: 'autoMoveForward',
            index: Number(queue.index?.value ?? 0) + 1,
            filterParams: queue.filterParams?.value,
        }) !== false
    ) {
        return getQueuePairEntity(current);
    }

    return getAdjacentEntity(player, 1);
}

function getProgress(player: PulseSyncPlayer | null) {
    return Number(player?.state?.playerState?.progress?.value?.position ?? 0);
}

function isPlaying(player: PulseSyncPlayer | null) {
    return player?.state?.playerState?.status?.value === 'playing';
}

function getVolume(player: PulseSyncPlayer | null) {
    const volume = Number(
        player?.state?.playerState?.exponentVolume?.value ?? player?.state?.playerState?.volume?.value,
    );

    return Number.isFinite(volume) ? Math.min(Math.max(volume, 0), 1) : undefined;
}

function setVolume(player: PulseSyncPlayer | null, volume: number) {
    if (!player || !Number.isFinite(volume)) {
        return;
    }

    player.setExponentVolume?.(Math.min(Math.max(volume, 0), 1));
}

function normalizeVolume(value: unknown) {
    const numeric = Number(value);

    if (!Number.isFinite(numeric)) {
        return null;
    }

    const percentValue = Math.min(Math.max(numeric > 1 ? numeric : numeric * 100, 0), 100);
    const percent = Math.min(Math.max(Math.round(percentValue / VOLUME_STEP) * VOLUME_STEP, 0), 100);

    return { percent, normalized: percent / 100 };
}

async function runAfterStationStart(
    player: PulseSyncPlayer,
    stationStartPromise: Promise<unknown>,
    callback: () => unknown,
) {
    const binding = automaticTrackSync;
    const contextRevision = binding?.contextRevision;
    const bridge = ensureYandexStationCastBridge();
    const route = bridge.getRouteId();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const delayCap = new Promise<void>((resolve) => {
        timer = setTimeout(resolve, LOCAL_TRACK_START_DELAY_CAP_MS);
    });

    try {
        await Promise.race([Promise.resolve(stationStartPromise).catch(() => undefined), delayCap]);
    } finally {
        clearTimeout(timer);
    }

    if (
        binding === automaticTrackSync &&
        contextRevision === binding?.contextRevision &&
        player === getPlayerInstance() &&
        bridge.isActive() &&
        route === bridge.getRouteId()
    ) {
        return callback();
    }
}

function notifyCastChange(detail: Record<string, unknown>) {
    window.dispatchEvent(new CustomEvent('pulse-sync-yandex-station-cast-change', { detail }));
}

function createBridge() {
    let selectionId = 0;
    let appliedSelectionId = 0;
    let routeId = 0;
    let trackCommandId = 0;
    let lastSeek: SeekRequest | null = null;
    let delayedSeek: { trackId: string; routeId: number; commandId: number } | null = null;
    const bridge: Record<string, any> = {
        activeSpeakerId: null,
        muteTimer: null,
        initialTrackSent: false,
        lastVolumePercent: null,
        pendingVolume: null,
        volumeThrottleTimer: null,
        playbackTransitionGuardTimer: null,
        pendingStationPause: false,
        lastVolumeSentAt: 0,
        savedClientVolume: undefined,
        suppressVolumeSync: false,
        isActive: () => isCastEnabled() && Boolean(bridge.activeSpeakerId),
        getRouteId: () => routeId,
        detachPlayer() {
            lastSeek = null;
            delayedSeek = null;
            trackCommandId++;
            bridge.stopPlaybackTransitionGuard();
        },
        startMuteGuard() {
            clearInterval(bridge.muteTimer);
            setLocalAudioMuted(true);
            bridge.muteTimer = setInterval(() => setLocalAudioMuted(true), 3_000);
        },
        stopMuteGuard() {
            clearInterval(bridge.muteTimer);
            bridge.muteTimer = null;
            setLocalAudioMuted(false);
        },
        startPlaybackTransitionGuard() {
            const active = Boolean(bridge.playbackTransitionGuardTimer);

            clearTimeout(bridge.playbackTransitionGuardTimer);

            if (!active) {
                bridge.pendingStationPause = false;
            }

            bridge.playbackTransitionGuardTimer = setTimeout(() => {
                bridge.playbackTransitionGuardTimer = null;

                if (!bridge.pendingStationPause) {
                    return;
                }

                bridge.pendingStationPause = false;
                syncLocalPlaybackState(false);
            }, TRANSITION_GUARD_MS);
        },
        stopPlaybackTransitionGuard() {
            clearTimeout(bridge.playbackTransitionGuardTimer);
            bridge.playbackTransitionGuardTimer = null;
            bridge.pendingStationPause = false;
        },
        async activate(iotDeviceId: string) {
            if (!isCastEnabled()) {
                return { ok: false, reason: 'Yandex Station cast is disabled' };
            }

            const requestedSelectionId = ++selectionId;
            let result: any;
            let trackId: string | null | undefined;
            const seekBeforeSelection = lastSeek;

            for (let attempt = 0; attempt < SPEAKER_SELECTION_ATTEMPTS; attempt += 1) {
                const player = getPlayerInstance();

                trackId = isPlaying(player) ? getCurrentTrackId(player) : undefined;

                try {
                    result = await window.musicDesktop?.pulsesync.station.selectSpeaker?.(iotDeviceId, trackId);
                } catch (error) {
                    result = { ok: false, error };
                }

                if (
                    result?.ok ||
                    [SUPERSEDED.code, 'STATION_HANDOFF_FAILED', 'TRACK_ID_REQUIRED'].includes(result?.code) ||
                    attempt === SPEAKER_SELECTION_ATTEMPTS - 1
                ) {
                    break;
                }

                if (requestedSelectionId !== selectionId || !isCastEnabled()) {
                    return SUPERSEDED;
                }

                await new Promise((resolve) => setTimeout(resolve, SPEAKER_SELECTION_RETRY_MS));

                if (requestedSelectionId !== selectionId || !isCastEnabled()) {
                    return SUPERSEDED;
                }
            }

            if (requestedSelectionId <= appliedSelectionId || !isCastEnabled()) {
                return SUPERSEDED;
            }

            if (!result?.ok) {
                return requestedSelectionId === selectionId ? result : SUPERSEDED;
            }

            appliedSelectionId = requestedSelectionId;

            if (bridge.activeSpeakerId === iotDeviceId) {
                return requestedSelectionId === selectionId ? result : SUPERSEDED;
            }

            routeId += 1;
            bridge.stopPlaybackTransitionGuard();

            const player = getPlayerInstance();
            const playing = isPlaying(player);
            const stationVolume = Number(result.volume ?? result.state?.volume);

            if (playing) {
                bridge.startMuteGuard();
            }

            if (bridge.savedClientVolume === undefined) {
                bridge.savedClientVolume = getVolume(player);
            }

            if (Number.isFinite(stationVolume)) {
                bridge.suppressVolumeSync = true;

                try {
                    setVolume(player, stationVolume);
                } finally {
                    bridge.suppressVolumeSync = false;
                }

                bridge.lastVolumePercent = normalizeVolume(stationVolume)?.percent ?? null;
            } else {
                bridge.lastVolumePercent = null;
            }

            bridge.activeSpeakerId = iotDeviceId;

            const currentTrackId = getCurrentTrackId(player);

            bridge.initialTrackSent = result.trackStarted === true && currentTrackId === trackId;
            bridge.pendingVolume = null;
            clearTimeout(bridge.volumeThrottleTimer);
            bridge.volumeThrottleTimer = null;
            bridge.lastVolumeSentAt = 0;

            if (!playing && result.trackStarted) {
                void bridge.sendCommand('PAUSE', {}, { syncLocalPlayback: false });
            }

            if (bridge.initialTrackSent) {
                void bridge.seekTrackPosition(currentTrackId, routeId, trackCommandId, seekBeforeSelection);
            } else if (playing) {
                void bridge.sendInitialCurrentTrack(seekBeforeSelection);
            }

            notifyCastChange({ activeSpeakerId: iotDeviceId });

            return requestedSelectionId === selectionId ? result : SUPERSEDED;
        },
        async clear() {
            const clearedSelectionId = ++selectionId;
            let result;

            try {
                result = await window.musicDesktop?.pulsesync.station.clearSpeaker?.();
            } catch (error) {
                result = { ok: false, reason: error instanceof Error ? error.message : undefined };
            }

            if (clearedSelectionId <= appliedSelectionId || !isCastEnabled()) {
                return SUPERSEDED;
            }

            if (result?.ok) {
                bridge.resetLocalCast(clearedSelectionId);
            }

            return clearedSelectionId === selectionId ? result : SUPERSEDED;
        },
        resetLocalCast(clearedSelectionId = ++selectionId) {
            appliedSelectionId = clearedSelectionId;
            routeId += 1;
            lastSeek = null;
            delayedSeek = null;

            const player = getPlayerInstance();
            const restoreVolume = bridge.savedClientVolume;

            bridge.pendingVolume = null;
            clearTimeout(bridge.volumeThrottleTimer);
            bridge.volumeThrottleTimer = null;
            bridge.lastVolumeSentAt = 0;

            bridge.activeSpeakerId = null;
            bridge.initialTrackSent = false;
            bridge.lastVolumePercent = null;
            bridge.savedClientVolume = undefined;
            bridge.stopPlaybackTransitionGuard();

            if (restoreVolume !== undefined) {
                bridge.suppressVolumeSync = true;

                try {
                    setVolume(player, restoreVolume);
                } finally {
                    bridge.suppressVolumeSync = false;
                }
            }

            bridge.stopMuteGuard();
            notifyCastChange({ activeSpeakerId: null });
        },
        sendCommand(action: string, payload: Record<string, unknown> = {}, options: Record<string, any> = {}) {
            if (!isCastEnabled()) {
                return Promise.resolve({ ok: false, reason: 'Yandex Station cast is disabled' });
            }

            if (!bridge.activeSpeakerId) {
                return Promise.resolve({ ok: false, reason: 'Yandex Station cast is not active' });
            }

            if (['PLAY', 'MOVE_FORWARD', 'MOVE_BACKWARD', 'SET_PROGRESS', 'PLAY_TRACK'].includes(action)) {
                bridge.startPlaybackTransitionGuard();
            }

            const control = window.musicDesktop?.pulsesync.station.control;
            const commandRouteId = routeId;
            const commandPlayer = getPlayerInstance();

            return (control?.(action, payload, bridge.activeSpeakerId) ?? Promise.resolve({ ok: false }))
                .then((result) => {
                    if (commandRouteId !== routeId) {
                        return SUPERSEDED;
                    }

                    if (result?.ok && options.syncLocalPlayback !== false && commandPlayer === getPlayerInstance()) {
                        if (action === 'PLAY') {
                            syncLocalPlaybackState(true);
                        }

                        if (action === 'PAUSE') {
                            syncLocalPlaybackState(false);
                        }
                    }

                    return result;
                })
                .catch((error) => {
                    console.warn('Yandex Station command failed', error);

                    return { ok: false, reason: error instanceof Error ? error.message : undefined };
                });
        },
        flushPendingVolume() {
            bridge.volumeThrottleTimer = null;

            const nextVolume = bridge.pendingVolume;

            bridge.pendingVolume = null;

            if (!nextVolume || nextVolume.percent === bridge.lastVolumePercent) {
                return;
            }

            bridge.lastVolumePercent = nextVolume.percent;
            bridge.lastVolumeSentAt = Date.now();
            void bridge.sendCommand('SET_VOLUME', { volume: nextVolume.normalized });
            bridge.startMuteGuard();
        },
        sendVolume(value: unknown) {
            const volume = normalizeVolume(value);

            if (!volume) {
                return;
            }

            if (volume.percent === bridge.lastVolumePercent) {
                bridge.pendingVolume = null;

                return;
            }

            const elapsed = Date.now() - bridge.lastVolumeSentAt;

            if (!bridge.lastVolumeSentAt || elapsed >= VOLUME_THROTTLE_MS) {
                clearTimeout(bridge.volumeThrottleTimer);
                bridge.volumeThrottleTimer = null;
                bridge.pendingVolume = null;
                bridge.lastVolumePercent = volume.percent;
                bridge.lastVolumeSentAt = Date.now();
                void bridge.sendCommand('SET_VOLUME', { volume: volume.normalized });
                bridge.startMuteGuard();

                return;
            }

            bridge.pendingVolume = volume;

            if (bridge.volumeThrottleTimer) {
                return;
            }

            bridge.volumeThrottleTimer = setTimeout(() => bridge.flushPendingVolume(), VOLUME_THROTTLE_MS - elapsed);
        },
        applyStationVolume(value: unknown) {
            const volume = normalizeVolume(value);

            if (!volume || volume.percent === bridge.lastVolumePercent) {
                return;
            }

            bridge.lastVolumePercent = volume.percent;
            bridge.pendingVolume = null;
            clearTimeout(bridge.volumeThrottleTimer);
            bridge.volumeThrottleTimer = null;
            bridge.suppressVolumeSync = true;

            try {
                setVolume(getPlayerInstance(), volume.normalized);
            } finally {
                bridge.suppressVolumeSync = false;
            }
        },
        seekFromPlayer(player: PulseSyncPlayer, position: number, compensateLatency = true) {
            if (!isCastEnabled()) {
                return;
            }

            const positionSampledAt = Date.now();
            const trackId = getCurrentTrackId(player);
            const active = bridge.isActive();
            const deferred =
                delayedSeek?.routeId === routeId &&
                delayedSeek.commandId === trackCommandId &&
                delayedSeek.trackId === trackId;

            lastSeek = {
                player,
                trackId,
                sentRouteId: active && !deferred ? routeId : null,
                position,
                positionSampledAt,
            };

            if (active) {
                if (!deferred) {
                    void bridge.sendCommand('SET_PROGRESS', {
                        position,
                        positionSampledAt,
                        compensateLatency: compensateLatency && isPlaying(player),
                    });
                }

                bridge.startMuteGuard();
            }
        },
        async sendTrackFromEntity(entity: any, syncPosition = false, seekBeforeTrack = lastSeek) {
            const trackId = getPlayableTrackId(entity);

            if (!trackId) {
                return { ok: false, reason: 'Track id is missing' };
            }

            const trackRouteId = routeId;
            const commandId = ++trackCommandId;
            const response = await bridge.sendCommand('PLAY_TRACK', {
                type: 'track',
                trackId,
            });

            if (trackRouteId !== routeId || commandId !== trackCommandId) {
                return SUPERSEDED;
            }

            if (response?.ok) {
                bridge.initialTrackSent = true;
            }

            if (response?.ok && syncPosition) {
                void bridge.seekTrackPosition(trackId, trackRouteId, commandId, seekBeforeTrack);
            }

            return response;
        },
        async seekTrackPosition(
            trackId: string,
            trackRouteId: number,
            commandId: number,
            seekBeforeTrack: SeekRequest | null,
        ) {
            const scheduledSeek = { trackId, routeId: trackRouteId, commandId };

            delayedSeek = scheduledSeek;
            await new Promise((resolve) => setTimeout(resolve, SYNC_SEEK_DELAY_MS));

            if (delayedSeek !== scheduledSeek) {
                return;
            }

            delayedSeek = null;

            const player = getPlayerInstance();

            if (trackRouteId !== routeId || commandId !== trackCommandId || getCurrentTrackId(player) !== trackId) {
                return;
            }

            const seek =
                lastSeek !== seekBeforeTrack && lastSeek?.player === player && lastSeek.trackId === trackId
                    ? lastSeek
                    : undefined;

            if (seek?.sentRouteId === trackRouteId) {
                return;
            }

            const position = seek?.position ?? getProgress(player);

            if (seek || position > 0) {
                await bridge.sendCommand('SET_PROGRESS', {
                    position,
                    positionSampledAt: seek?.positionSampledAt ?? Date.now(),
                    compensateLatency: isPlaying(player),
                });
            }
        },
        sendInitialCurrentTrack(seekBeforeTrack = lastSeek) {
            return bridge.sendCurrentTrack(true, seekBeforeTrack);
        },
        sendCurrentTrack(syncPosition = false, seekBeforeTrack = lastSeek) {
            const player = getPlayerInstance();
            const entity = getQueuePairEntity(player?.state?.queueState?.currentEntity?.value);

            return bridge.sendTrackFromEntity(entity, syncPosition, seekBeforeTrack);
        },
    };

    return bridge;
}

export function ensureYandexStationCastBridge() {
    if (!window.pulseSyncYandexStationCast) {
        window.pulseSyncYandexStationCast = createBridge();
    }

    return window.pulseSyncYandexStationCast;
}

export async function requestPlaybackState(player: PulseSyncPlayer, playing: boolean) {
    const binding = automaticTrackSync;

    if (!binding || binding.player !== player) {
        if (player === getPlayerInstance() && wouldPauseOnToggle(player) !== playing) {
            await player.togglePause?.();
        }

        return;
    }

    const bridge = ensureYandexStationCastBridge();
    const route = bridge.getRouteId();
    const revision = binding.contextRevision;
    const pending = binding.requestedPlayback;

    if (
        pending &&
        pending.route === route &&
        pending.revision === revision &&
        (pending.playing === playing || binding.transition || wouldPauseOnToggle(player) === playing)
    ) {
        pending.playing = playing;

        return;
    }

    const request = { playing, route, revision };

    binding.requestedPlayback = request;

    try {
        while (
            binding === automaticTrackSync &&
            binding.requestedPlayback === request &&
            getPlayerInstance() === player &&
            binding.contextRevision === revision &&
            bridge.getRouteId() === route
        ) {
            if (binding.transition) {
                await binding.transition.catch(() => undefined);
                continue;
            }

            const desired = request.playing;

            if (wouldPauseOnToggle(player) === desired) {
                return;
            }

            await player.togglePause?.();

            if (request.playing === desired) {
                return;
            }
        }
    } finally {
        if (binding.requestedPlayback === request) {
            binding.requestedPlayback = undefined;
        }
    }
}

function wrapPlayerMethod(
    player: PulseSyncPlayer,
    methodName: string,
    playbackIdIndex: 0 | 1,
    handler: (player: PulseSyncPlayer, args: any[]) => unknown,
) {
    if (typeof player[methodName] !== 'function') {
        return;
    }

    let originals = originalPlayerMethods.get(player);

    if (!originals) {
        originalPlayerMethods.set(player, (originals = new Map()));
    }

    if (originals.has(methodName)) {
        return;
    }

    originals.set(methodName, player[methodName]);

    const transition = ['moveForward', 'moveBackward', 'setEntityByIndex', 'togglePause'].includes(methodName);
    const volume = methodName === 'setVolume' || methodName === 'setExponentVolume';
    const blocked = (playbackId: unknown) =>
        (!volume && performance.now() < (window.__pulseSyncListeningLockUntil ?? 0)) ||
        (window.pulseSyncYandexStationCast?.activeSpeakerId &&
            player.playbackController?.checkPlaybackBlockingStatus?.(playbackId)?.status === 'blocked');

    player[methodName] = (...args: any[]) => {
        const playbackId = args[playbackIdIndex];

        if (
            player !== getPlayerInstance() ||
            (playbackId !== undefined && playbackId !== 'MAIN') ||
            blocked(playbackId)
        ) {
            return callOriginalPlayerMethod(player, methodName, args);
        }

        const binding = automaticTrackSync;
        const bridge = window.pulseSyncYandexStationCast;

        if (!binding || !transition || !bridge?.isActive()) {
            return handler(player, args);
        }

        const revision = binding.contextRevision;
        const route = bridge.getRouteId();
        const run = () => {
            if (
                binding === automaticTrackSync &&
                revision === binding.contextRevision &&
                route === bridge.getRouteId() &&
                bridge.isActive() &&
                !blocked(playbackId)
            ) {
                return handler(player, args);
            }
        };
        // Resolve the neighbor after the preceding native move has updated Sonata's queue.
        const result = binding.transition ? binding.transition.then(run, run) : Promise.resolve(handler(player, args));
        const done = () => {
            if (binding.transition === result) {
                binding.transition = undefined;
            }
        };

        binding.transition = result;
        void result.then(done, done);

        return result;
    };
}

function installAutomaticTrackSync(player: PulseSyncPlayer) {
    let lastSentKey: string | null = null;
    const syncNext = () => {
        const bridge = ensureYandexStationCastBridge();

        if (player !== getPlayerInstance() || !bridge.isActive()) {
            return;
        }

        const current = getQueuePairEntity(player.state?.queueState?.currentEntity?.value);
        const next = getAutomaticEntity(player);
        const nextId = getPlayableTrackId(next);

        if (!nextId) {
            return;
        }

        const key = `${bridge.getRouteId()}:${getPlayableTrackId(current)}->${nextId}`;

        if (lastSentKey === key) {
            return;
        }

        lastSentKey = next === current ? null : key;
        void bridge.sendTrackFromEntity(next);
        bridge.startMuteGuard();
    };
    const eventUnsubscribe = player.state?.playerState?.event?.onChange?.(
        (event: string) => event === CROSSFADE_EVENT && syncNext(),
        { skipFirstChange: true },
    );
    const entityUnsubscribe = player.state?.queueState?.currentEntity?.onChange?.(() => (lastSentKey = null));

    automaticTrackSync = {
        player,
        contextRevision: 0,
        dispose() {
            eventUnsubscribe?.();
            entityUnsubscribe?.();
            window.pulseSyncYandexStationCast?.detachPlayer?.();
        },
    };
}

export function installYandexStationPlayerProxy(player: PulseSyncPlayer | null) {
    if (automaticTrackSync?.player === player) {
        return;
    }

    automaticTrackSync?.dispose();
    automaticTrackSync = undefined;

    if (!player) {
        return;
    }

    installAutomaticTrackSync(player);

    if (originalPlayerMethods.has(player)) {
        return;
    }

    wrapPlayerMethod(player, 'togglePause', 0, (current, args) => {
        const bridge = ensureYandexStationCastBridge();

        if (bridge.isActive()) {
            const action = wouldPauseOnToggle(current) ? 'PAUSE' : 'PLAY';

            bridge.startMuteGuard();

            if (action === 'PLAY' && !bridge.initialTrackSent) {
                return runAfterStationStart(current, bridge.sendInitialCurrentTrack(), () =>
                    callOriginalPlayerMethod(current, 'togglePause', args),
                );
            }

            void bridge.sendCommand(action, {}, { syncLocalPlayback: false });
        }

        return callOriginalPlayerMethod(current, 'togglePause', args);
    });

    for (const [method, offset] of [
        ['moveForward', 1],
        ['moveBackward', -1],
    ] as const) {
        wrapPlayerMethod(player, method, 0, (current, args) => {
            const bridge = ensureYandexStationCastBridge();

            if (!bridge.isActive()) {
                return callOriginalPlayerMethod(current, method, args);
            }

            if (
                method === 'moveBackward' &&
                args[1]?.restartCurrentTrack !== false &&
                getProgress(current) > BACK_THRESHOLD_SECONDS &&
                !current.playbackController?.getPlayback?.()?.mediaController?.isPendingBurstDebounce
            ) {
                bridge.seekFromPlayer(current, 0, false);

                return callOriginalPlayerMethod(current, method, args);
            }

            const entity = getAdjacentEntity(current, offset);

            bridge.startMuteGuard();

            const stationStartPromise = entity
                ? bridge.sendTrackFromEntity(entity)
                : Promise.resolve({
                      ok: false,
                      reason:
                          method === 'moveForward'
                              ? 'Next queue entity is missing'
                              : 'Previous queue entity is missing',
                  });

            return runAfterStationStart(current, stationStartPromise, () =>
                callOriginalPlayerMethod(current, method, args),
            );
        });
    }

    wrapPlayerMethod(player, 'setProgress', 1, (current, args) => {
        const bridge = ensureYandexStationCastBridge();

        bridge.seekFromPlayer(current, Math.max(Number(args[0]) || 0, 0));

        return callOriginalPlayerMethod(current, 'setProgress', args);
    });

    for (const method of ['setVolume', 'setExponentVolume']) {
        wrapPlayerMethod(player, method, 1, (current, args) => {
            const bridge = ensureYandexStationCastBridge();

            if (bridge.isActive() && !bridge.suppressVolumeSync) {
                bridge.sendVolume(args[0]);
            }

            return callOriginalPlayerMethod(current, method, args);
        });
    }

    wrapPlayerMethod(player, 'setEntityByIndex', 1, (current, args) => {
        const bridge = ensureYandexStationCastBridge();

        if (!bridge.isActive()) {
            return callOriginalPlayerMethod(current, 'setEntityByIndex', args);
        }

        bridge.startMuteGuard();

        return runAfterStationStart(current, bridge.sendTrackFromEntity(getQueueEntity(current, Number(args[0]))), () =>
            callOriginalPlayerMethod(current, 'setEntityByIndex', args),
        );
    });

    wrapPlayerMethod(player, 'playContext', 1, (current, args) => {
        const bridge = ensureYandexStationCastBridge();
        const binding = automaticTrackSync;

        if (!binding || !bridge.isActive()) {
            return callOriginalPlayerMethod(current, 'playContext', args);
        }

        binding.transition = undefined;

        const revision = ++binding.contextRevision;
        const route = bridge.getRouteId();
        const before = current.state?.queueState?.currentEntity?.value;
        const playing = wouldPauseOnToggle(current);
        const result = callOriginalPlayerMethod(current, 'playContext', args);

        bridge.startMuteGuard();
        void Promise.resolve(result).then(
            () => {
                if (
                    binding !== automaticTrackSync ||
                    revision !== binding.contextRevision ||
                    current !== getPlayerInstance() ||
                    !bridge.isActive() ||
                    route !== bridge.getRouteId()
                ) {
                    return;
                }

                const nowPlaying = wouldPauseOnToggle(current);
                const sameEntity = before === current.state?.queueState?.currentEntity?.value;

                if (nowPlaying && (!sameEntity || (!playing && !bridge.initialTrackSent))) {
                    void bridge.sendCurrentTrack();
                } else if (sameEntity && playing !== nowPlaying) {
                    void bridge.sendCommand(nowPlaying ? 'PLAY' : 'PAUSE', {}, { syncLocalPlayback: false });
                }
            },
            () => {},
        );

        return result;
    });
}

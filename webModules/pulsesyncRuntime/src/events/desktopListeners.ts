import type { PulseSyncApi } from '../contracts';
import {
    NATIVE_AUDIO_CHUNK_TAP_SETTING_KEY,
    WASAPI_EXCLUSIVE_OUTPUT_SETTING_KEY,
    WASAPI_PRELOAD_SETTING_KEY,
    YANDEX_STATION_CAST_SETTING_KEY,
} from '../config';
import {
    applyAddonSettingsSnapshot,
    applyAddonSettingsUpdate,
    requestInitialAddonSettingsSnapshot,
} from '../api/addonSettingsBridge';
import { applyWasapiOutputState, syncWasapiCrossfadePolicy } from '../audio/wasapi';
import { refreshYaspTapMode } from '../audio/yasp';
import { syncLocalAudioGainMute } from '../audio/webAudioGraph';
import { cloneValue, isPlainObject } from '../core/values';
import { syncLocalPlaybackState } from '../features/playerMethods';
import { ensureYandexStationCastBridge, requestPlaybackState } from '../features/yandexStation';
import { callWithPlayer } from '../features/player';

function playerId(value: unknown): string | undefined {
    if (typeof value === 'string') {
        return value.trim() || undefined;
    }

    return typeof value === 'number' && Number.isSafeInteger(value) ? String(value) : undefined;
}

function dispatchPlayerRequest(api: PulseSyncApi, payload: unknown) {
    if (!isPlainObject(payload)) {
        return;
    }

    const { action, args } = payload;

    if (args !== undefined && !Array.isArray(args)) {
        return;
    }

    const first = args ? args[0] : payload.options;
    const client = api.client;

    switch (action) {
        case 'play':
        case 'pause':
            return callWithPlayer((player) => requestPlaybackState(player, action === 'play'));
        case 'togglePlayPause':
        case 'next':
        case 'previous':
        case 'toggleShuffle':
            return client[action]();
        case 'setVolume':
        case 'setProgress':
            return typeof first === 'number' && Number.isFinite(first) ? client[action](first) : undefined;
        case 'setRepeatMode':
            return typeof first === 'string' && ['none', 'context', 'all', 'one'].includes(first)
                ? client.setRepeatMode(first)
                : undefined;
        case 'playVibe':

        case 'playVibeNative': {
            const params = first ?? {};

            if (
                !isPlainObject(params) ||
                ['seed', 'screen', 'from', 'parentContextId'].some(
                    (key) => params[key] !== undefined && typeof params[key] !== 'string',
                ) ||
                (params.seeds !== undefined &&
                    (!Array.isArray(params.seeds) || !params.seeds.every((seed) => typeof seed === 'string')))
            ) {
                return;
            }

            if (action === 'playVibeNative') {
                return typeof api.playVibeNative === 'function' ? api.playVibeNative(params) : undefined;
            }

            return client.playVibe(params);
        }

        case 'playPlaylistById':
        case 'playTrackById':
        case 'addTrackToQueueById':
        case 'reloadPlayer':
        case 'likeTrack':
        case 'unlikeTrack':
        case 'dislikeTrack':

        case 'undislikeTrack': {
            const rawId = args ? args[0] : action === 'playPlaylistById' ? payload.playlistId : payload.trackId;
            const id = playerId(rawId);
            const options = (args ? args[1] : payload.options) ?? {};

            if (
                (rawId !== undefined && !id) ||
                !isPlainObject(options) ||
                ['from', 'position', 'uuid', 'utmLink'].some(
                    (key) => options[key] !== undefined && typeof options[key] !== 'string',
                )
            ) {
                return;
            }

            const album = args ? options.albumId : (payload.albumId ?? options.albumId);
            const albumId = playerId(album);

            if (album != null && !albumId) {
                return;
            }

            const selector = albumId ? { ...options, albumId } : options;

            if (action === 'reloadPlayer') {
                return client.reloadPlayer(id);
            }

            if (action === 'playPlaylistById' || action === 'playTrackById' || action === 'addTrackToQueueById') {
                return id ? client[action](id, selector) : undefined;
            }

            return client[action](id, selector);
        }
    }
}

export function registerDesktopListeners(ensureApi: () => PulseSyncApi) {
    if (window.__pulsesyncDesktopListenerRegistered) {
        return;
    }

    const desktop = window.musicDesktop?.pulsesync;

    if (!desktop) {
        window.setTimeout(() => registerDesktopListeners(ensureApi), 500);

        return;
    }

    window.__pulsesyncDesktopListenerRegistered = true;
    desktop.player.onApiRequest((payload) => {
        const reportError = () => console.warn('[PulseSync] Desktop playback command failed');

        try {
            void Promise.resolve(dispatchPlayerRequest(ensureApi(), payload)).catch(reportError);
        } catch {
            reportError();
        }
    });
    desktop.settings.onAddonChange((payload: Record<string, any>) => {
        ensureApi();

        if (payload?.type === 'snapshot') {
            applyAddonSettingsSnapshot(payload.settings);
        } else if (payload?.type === 'update') {
            applyAddonSettingsUpdate(payload.addon, payload.settings);
        }
    });
    void requestInitialAddonSettingsSnapshot(ensureApi);
    desktop.audio.onWasapiStateChanged((state) => applyWasapiOutputState(state));
    desktop.settings.onChange((key: string, value: unknown) => {
        if (typeof key !== 'string') {
            return;
        }

        const listeners = ensureApi()._modSettingsListeners.get(key);
        const reportListenerError = (error: unknown) => {
            console.error('[PulseSync] Mod setting listener failed:', key, error);
        };

        for (const listener of [...(listeners ?? [])]) {
            if (!listeners?.has(listener)) {
                continue;
            }

            try {
                void Promise.resolve(listener(cloneValue(value))).catch(reportListenerError);
            } catch (error) {
                reportListenerError(error);
            }
        }

        if (key.startsWith('modSettings.vibeAnimationEnhancement.')) {
            window.dispatchEvent(
                new CustomEvent('pulse-sync-vibe-setting-change', { detail: { key, value: cloneValue(value) } }),
            );
        }

        if (
            [
                NATIVE_AUDIO_CHUNK_TAP_SETTING_KEY,
                WASAPI_EXCLUSIVE_OUTPUT_SETTING_KEY,
                WASAPI_PRELOAD_SETTING_KEY,
            ].includes(key)
        ) {
            refreshYaspTapMode();
        }

        if (key === NATIVE_AUDIO_CHUNK_TAP_SETTING_KEY) {
            syncWasapiCrossfadePolicy(
                Boolean(value === true && window.nativeSettings?.get?.(WASAPI_EXCLUSIVE_OUTPUT_SETTING_KEY)),
            );

            if (value === true) {
                syncLocalAudioGainMute();
            } else {
                applyWasapiOutputState({ enabled: false, active: false, captureActive: false, session: null });
            }

            return;
        }

        if (key === WASAPI_EXCLUSIVE_OUTPUT_SETTING_KEY) {
            syncWasapiCrossfadePolicy(
                Boolean(value === true && window.nativeSettings?.get?.(NATIVE_AUDIO_CHUNK_TAP_SETTING_KEY)),
            );

            if (value !== true) {
                applyWasapiOutputState({ enabled: false, active: false, captureActive: false, session: null });
            } else {
                syncLocalAudioGainMute();
            }

            return;
        }

        const settings = value as
            | { enableYandexStationCast?: unknown; playerBarEnhancement?: { enableYandexStationCast?: unknown } }
            | undefined;
        let enabled;

        if (key === YANDEX_STATION_CAST_SETTING_KEY) {
            enabled = value !== false;
        } else if (key === 'modSettings.playerBarEnhancement') {
            enabled = settings?.enableYandexStationCast !== false;
        } else if (key === 'modSettings') {
            enabled = settings?.playerBarEnhancement?.enableYandexStationCast !== false;
        } else {
            return;
        }

        if (window.__pulseSyncYandexStationCastEnabled === enabled) {
            return;
        }

        window.__pulseSyncYandexStationCastEnabled = enabled;

        if (!enabled) {
            ensureYandexStationCastBridge().resetLocalCast();
        }

        window.dispatchEvent(new CustomEvent('pulse-sync-yandex-station-cast-setting-change', { detail: { enabled } }));
    });
    desktop.station.onPlaybackState((payload: Record<string, any>) => {
        const bridge = ensureYandexStationCastBridge();

        if (!bridge.isActive() || payload?.speakerId !== bridge.activeSpeakerId) {
            return;
        }

        if (Number.isFinite(Number(payload.volume))) {
            bridge.applyStationVolume(payload.volume);
        }

        if (payload.playbackState === 'paused') {
            if (bridge.playbackTransitionGuardTimer) {
                bridge.pendingStationPause = true;
            } else {
                syncLocalPlaybackState(false);
            }
        } else if (payload.playbackState === 'playing') {
            bridge.stopPlaybackTransitionGuard();
        }
    });
}

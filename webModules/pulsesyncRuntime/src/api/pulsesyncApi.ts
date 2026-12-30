import {
    setLibraryOverrides,
    removeLibraryOverride,
    clearLibraryOverrides,
    hasLibraryAlbum,
} from '../features/libraryOverrides';
import {
    registerNativeResourceResolver,
    readResource,
    getNativeLyrics,
    getNativeLyricsWithMetadata,
} from '../features/resourceReads';
import {
    executeResourceCall,
    registerResourceHook,
    clearResourceHooks,
    isInternalResourceCall,
} from '../features/resourceHooks';
import {
    setMetadataOverrides,
    removeMetadataOverride,
    clearMetadataOverrides,
    applyMetadataResponse,
} from '../features/metadataOverrides';
import { registerNativeMetadataModel, releasePlayerMetadata } from '../features/metadataLive';
import { registerNativeMetadataRoot } from '../features/libraryLive';
import { registerNativeLocalTracks, listLocalTracks, onLocalTracksChange } from '../features/localTracks';
import { navigate } from '../features/navigation';
import {
    getNativeLyricsSnapshot,
    onNativeLyricsChange,
    setNativeLyricsTimings,
    clearNativeLyricsTimings,
    setNativeLyricsOverride,
    clearNativeLyricsOverride,
} from '../features/nativeLyrics';
import {
    getFullscreenPlayerSnapshot,
    onFullscreenPlayerChange,
    openFullscreenPlayer,
    closeFullscreenPlayer,
    setFullscreenPlayerMode,
} from '../features/fullscreenPlayer';
import {
    registerNativeTrackDownloads,
    startTrackDownloads,
    getTrackDownload,
    cancelTrackDownload,
    onTrackDownloadProgress,
    clearTrackDownloads,
} from '../features/downloads';
import type { DownloadsClient } from '../../../shared/downloads';
import { notifySubscriptionListeners, type SubscriptionListener } from '../../../shared/subscription';
import type { PulseSyncToastOptions } from '@pulsesync/yamusic-types';
import type { AddonSettings, PulseSyncApi, PulseSyncClient, PulseSyncPlayer, RuntimeServices } from '../contracts';
import { clamp, cloneValue, createEntityId, getPlayerInstance, normalizeAddonId } from '../core/values';
import { callWithPlayer, flushPlayerCalls, tryStoreMethod } from '../features/player';
import { wouldPauseOnToggle } from '../features/playerMethods';
import { enableNativeSlotTooltips } from '../features/nativeUi';
import { injectNativeSlotItems } from '../features/nativeSlots';
import { createNativeControlsRenderer } from '../features/nativeControls';
import { getListeningRoomPanel, subscribeListeningRoomPanel } from '../features/listening/roomPanel';
import {
    clearAddonNotifications,
    registerNativeNotifications,
    showNotification,
} from '../features/nativeNotifications';
import {
    clearAddonModals,
    closeModal,
    getNativeModal,
    registerNativeModals,
    showModal,
    showFormModal,
} from '../features/nativeModals';
import { normalizeVibeSeeds, playVibeBySeeds, type VibeParams } from '../features/vibe';
import {
    clearTrackReplacementsForOwner,
    getPageEntity,
    getPlayerSnapshot,
    getQueueSnapshot,
    getRouteSnapshot,
    getTrackReplacement,
    onPageEntityChange,
    onPlayerSnapshotChange,
    onQueueChange,
    onRouteChange,
    publishPageEntity,
    removeTrackReplacement,
    setTrackReplacement,
    setTrackReplacements,
    subscribePlayer,
    updatePlayerBindings,
} from '../features/addonCapabilities';

function getCurrentEntity() {
    return getPlayerInstance()?.state?.queueState?.currentEntity?.value?.entity;
}

const LEGACY_MOD_SETTING_KEYS = new Set([
    'enableYnisonPlayerRemoteControl',
    'ynisonInterceptPlayback',
    'sendModAnonymizedMetrics',
    'devMode',
]);

function normalizeModSettingKey(key: unknown) {
    const normalizedKey = String(key ?? '').trim();

    if (!normalizedKey.startsWith('modSettings.') && !LEGACY_MOD_SETTING_KEYS.has(normalizedKey)) {
        throw new Error('PulseSync mod settings API rejected unsupported key');
    }

    return normalizedKey;
}

function getDesktopBridge() {
    const bridge = window.musicDesktop?.pulsesync;

    if (!bridge) {
        throw new Error('PulseSync desktop bridge is unavailable');
    }

    return bridge;
}

function getScrobbleMethod(method: 'lastfmGetUser' | 'lastfmLogin' | 'lastfmLogout') {
    const handler = window.scrobble?.[method];

    if (typeof handler !== 'function') {
        throw new Error('Last.fm bridge is unavailable');
    }

    return handler;
}

function callLikeStore(methodNames: string[], trackId?: unknown, options: Record<string, any> = {}) {
    const entity = getCurrentEntity();
    const entityId = trackId ? createEntityId(trackId, options.albumId) : entity?.entityData?.meta?.id;

    return tryStoreMethod(entity?.likeStore, methodNames, entityId);
}

export function ensurePulseSyncApi(services: RuntimeServices): PulseSyncApi {
    if (window.pulsesyncApi) {
        if (window.__pulseSyncPendingPlayerInstance) {
            services.installStationPlayerProxy(window.__pulseSyncPendingPlayerInstance);
        }

        services.syncWasapiPlayerHold(services.getLastWasapiOutputState());

        return window.pulsesyncApi;
    }

    const subscriptionListeners = new Set<SubscriptionListener>();
    let currentPlayer: PulseSyncPlayer | null = null;
    let unsubscribeSubscription: (() => void) | undefined;

    const client: PulseSyncClient &
        DownloadsClient & {
            navigate: typeof navigate;
            setNativeLyricsOverride: typeof setNativeLyricsOverride;
            clearNativeLyricsOverride: typeof clearNativeLyricsOverride;
        } = {
        navigate,
        getNativeLyricsSnapshot,
        onNativeLyricsChange,
        setNativeLyricsTimings,
        clearNativeLyricsTimings,
        setNativeLyricsOverride,
        clearNativeLyricsOverride,
        getFullscreenPlayerSnapshot,
        onFullscreenPlayerChange,
        openFullscreenPlayer,
        closeFullscreenPlayer,
        setFullscreenPlayerMode,
        listLocalTracks,
        onLocalTracksChange,
        startTrackDownloads,
        getTrackDownload,
        cancelTrackDownload,
        onTrackDownloadProgress,
        clearTrackDownloads,
        showNotification,
        showModal,
        showFormModal,
        closeModal,
        playVibe(params: VibeParams = { screen: 'landing' }) {
            if (normalizeVibeSeeds(params).length) {
                return playVibeBySeeds(params);
            }

            const nativePlayVibe = window.pulsesyncApi?.playVibeNative;

            return typeof nativePlayVibe === 'function' ? nativePlayVibe(params) : playVibeBySeeds(params);
        },
        play: () => callWithPlayer((player) => player.togglePause?.()),
        pause: () => callWithPlayer((player) => player.togglePause?.()),
        togglePlayPause: () => callWithPlayer((player) => player.togglePause?.()),
        next: () => callWithPlayer((player) => player.moveForward?.()),
        previous: () => callWithPlayer((player) => player.moveBackward?.()),
        setRepeatMode: (mode: unknown) =>
            callWithPlayer((player) => player.setRepeatMode?.(mode === 'all' ? 'context' : mode)),
        toggleShuffle: () => callWithPlayer((player) => player.toggleShuffle?.()),
        setVolume(volume: number) {
            if (Number.isFinite(volume)) {
                const normalized = clamp(volume > 1 ? volume / 100 : volume, 0, 1);

                callWithPlayer((player) => player.setExponentVolume?.(normalized));
            }
        },
        setProgress(progress: number) {
            if (Number.isFinite(progress)) {
                callWithPlayer((player) => player.setProgress?.(Math.max(progress, 0)));
            }
        },
        async reloadPlayer(trackId?: string) {
            const state = getPlayerInstance()?.state;
            const entity = state?.queueState?.currentEntity?.value?.entity;
            const mediaPlayer = state?.currentMediaPlayer?.value;

            if (
                !entity ||
                (trackId !== undefined && String(entity.entityData?.meta?.id) !== String(trackId)) ||
                typeof mediaPlayer?.reload !== 'function' ||
                !['playing', 'paused', 'mediaElementError'].includes(mediaPlayer.state?.status?.value)
            ) {
                return false;
            }

            await mediaPlayer.reload(entity);

            return true;
        },
        playTrackById(trackId: unknown, options: Record<string, any> = {}) {
            if (trackId == null || !String(trackId).trim()) {
                return;
            }

            callWithPlayer((player) => {
                const entityId = String(createEntityId(trackId, options.albumId));
                const queue = player.state?.queueState;
                const matches = (item: any) => {
                    const meta = item?.entity?.entityData?.meta ?? item?.entity?.data?.meta;

                    return meta?.id != null && String(meta.id) === entityId;
                };

                if (matches(queue?.currentEntity?.value)) {
                    const seek = player.setProgress?.(0);

                    return wouldPauseOnToggle(player) ? seek : Promise.all([seek, player.togglePause?.()]);
                }

                const trackIndex = queue?.entityList?.value?.findIndex(matches) ?? -1;

                if (trackIndex !== -1) {
                    return player.setEntityByIndex?.(trackIndex);
                }

                const from = options.from || player.state?.currentContext?.value?.contextData?.from || 'external';

                return player.playContext?.({
                    contextData: { type: 'various', meta: { id: entityId }, from },
                    queueParams: { entityId },
                    loadContextMeta: true,
                    entitiesData: [{ type: 'unloaded', meta: { id: entityId } }],
                });
            });
        },
        playPlaylistById(playlistId: unknown, options: Record<string, any> = {}) {
            callWithPlayer((player) => {
                const from = options.from || player.state?.currentContext?.value?.contextData?.from || 'external';
                const meta = options.uuid ? { id: playlistId, uuid: options.uuid } : { id: playlistId };

                return player.playContext?.({
                    contextData: {
                        type: 'playlist',
                        meta,
                        from,
                        ...(options.utmLink ? { utmLink: options.utmLink } : {}),
                    },
                    loadContextMeta: true,
                });
            });
        },
        addTrackToQueueById(trackId: unknown, options: Record<string, any> = {}) {
            callWithPlayer((player) => {
                const entitiesData = [{ type: 'unloaded', meta: { id: createEntityId(trackId, options.albumId) } }];

                if (options.position === 'next' && typeof player.injectNext === 'function') {
                    return player.injectNext({ entitiesData });
                }

                return player.injectLast?.({ entitiesData });
            });
        },
        likeTrack: (trackId?: unknown, options?: Record<string, any>) =>
            callLikeStore(['likeTrack', 'setTrackLiked', 'addTrackLike', 'toggleTrackLike'], trackId, options),
        unlikeTrack: (trackId?: unknown, options?: Record<string, any>) =>
            callLikeStore(['unlikeTrack', 'removeTrackLike', 'setTrackUnliked'], trackId, options),
        dislikeTrack: (trackId?: unknown, options?: Record<string, any>) =>
            callLikeStore(
                ['dislikeTrack', 'setTrackDisliked', 'addTrackDislike', 'toggleTrackDislike'],
                trackId,
                options,
            ),
        undislikeTrack: (trackId?: unknown, options?: Record<string, any>) =>
            callLikeStore(['undislikeTrack', 'removeTrackDislike', 'setTrackUndisliked'], trackId, options),
        isTrackLiked(trackId?: unknown, albumId?: unknown) {
            const entity = getCurrentEntity();
            const entityId = trackId ? createEntityId(trackId, albumId) : entity?.entityData?.meta?.id;

            return entityId ? Boolean(entity?.likeStore?.isTrackLiked?.(entityId)) : false;
        },
        isTrackDisliked(trackId?: unknown, albumId?: unknown) {
            const entity = getCurrentEntity();
            const entityId = trackId ? createEntityId(trackId, albumId) : entity?.entityData?.meta?.id;

            return entityId ? Boolean(entity?.likeStore?.isTrackDisliked?.(entityId)) : false;
        },
        getState: () => getPlayerInstance()?.state,
        isPlaying: () => getPlayerInstance()?.state?.playerState?.status?.value === 'playing',
        getPlayerSnapshot,
        getQueueSnapshot,
        getRouteSnapshot,
        getCurrentTrack: () => getCurrentEntity()?.entityData?.meta,
        getQueue: () => getPlayerInstance()?.state?.queueState?.entityList?.value,
        getPageEntity,
        getProgress: () => getPlayerInstance()?.state?.playerState?.progress?.value,
        getDuration: () => getCurrentEntity()?.entityData?.meta?.duration,
        getVolume: () => getPlayerInstance()?.state?.playerState?.volume?.value,
        getRepeatMode: () => getPlayerInstance()?.state?.queueState?.repeat?.value,
        isShuffle: () => getPlayerInstance()?.state?.queueState?.shuffle?.value,
        getSettings<TSettings extends AddonSettings = AddonSettings>(addonId: string) {
            const key = normalizeAddonId(addonId);

            return {
                getCurrent: () => cloneValue(window.pulsesyncApi?._addonSettings[key] ?? {}) as TSettings,
                onChange(callback: (settings: TSettings) => void) {
                    const currentApi = window.pulsesyncApi;

                    if (!key || !currentApi || typeof callback !== 'function') {
                        return () => {};
                    }

                    let listeners = currentApi._addonSettingsListeners.get(key);

                    if (!listeners) {
                        currentApi._addonSettingsListeners.set(key, (listeners = new Set()));
                    }

                    const listener = (settings: AddonSettings) => callback(settings as TSettings);

                    listeners.add(listener);

                    const unsubscribe = () => {
                        listeners.delete(listener);

                        if (!listeners.size && currentApi._addonSettingsListeners.get(key) === listeners) {
                            currentApi._addonSettingsListeners.delete(key);
                        }
                    };

                    if (Object.hasOwn(currentApi._addonSettings, key)) {
                        try {
                            void Promise.resolve(listener(cloneValue(currentApi._addonSettings[key]))).catch((error) =>
                                console.error('[PulseSync] Addon settings listener failed:', key, error),
                            );
                        } catch (error) {
                            unsubscribe();
                            throw error;
                        }
                    }

                    return unsubscribe;
                },
            };
        },
        getDisplayMaxFps() {
            const value = Number(window.DISPLAY_MAX_FPS);

            return Number.isFinite(value) ? Math.max(value, 1) : 60;
        },
        getPlatform() {
            return String(window.musicDesktop?.runtime.platform ?? '');
        },
        async getUserLogin() {
            const login = await window.musicDesktop?.authorization?.getPassportLogin();

            return typeof login === 'string' && login.length > 0 ? login : null;
        },
        async getPremiumStatus() {
            return Boolean(await getDesktopBridge().app.isPremiumUser());
        },
        getSubscription() {
            return getDesktopBridge().app.getSubscription();
        },
        onSubscriptionChange(listener) {
            if (typeof listener !== 'function') {
                return () => {};
            }

            unsubscribeSubscription ??= getDesktopBridge().app.onSubscriptionChange((subscription) => {
                notifySubscriptionListeners(subscriptionListeners, subscription, (error) =>
                    console.error('[PulseSync] Subscription listener failed', error),
                );
            });

            const callback: SubscriptionListener = (subscription) => listener(subscription);

            subscriptionListeners.add(callback);

            return () => {
                if (subscriptionListeners.delete(callback) && subscriptionListeners.size === 0) {
                    unsubscribeSubscription?.();
                    unsubscribeSubscription = undefined;
                }
            };
        },
        async showToast(message: string, options: PulseSyncToastOptions | null = {}, ownerId?: string) {
            await getDesktopBridge().notifications.show({
                message: String(message ?? '').trim(),
                durationMs: options?.durationMs,
                ownerId: String(ownerId ?? '').trim(),
            });
        },
        onCurrentTrackChange(listener) {
            if (typeof listener !== 'function') {
                return () => {};
            }

            return subscribePlayer(
                () => listener(cloneValue(getCurrentEntity()?.entityData?.meta ?? null)),
                (player) => [player.state?.queueState?.currentEntity],
            );
        },
        onPlayerSnapshotChange,
        onQueueChange,
        onRouteChange,
        onPageEntityChange,
        setLibraryOverrides,
        removeLibraryOverride,
        clearLibraryOverrides,
        setMetadataOverrides,
        removeMetadataOverride,
        clearMetadataOverrides,
        setTrackReplacement,
        setTrackReplacements,
        removeTrackReplacement,
        clearTrackReplacements: clearTrackReplacementsForOwner,
        refreshPlayerBar() {
            window.setTimeout(() => window.forcePlayerBarRerender?.(), 100);
        },
    };

    const api: PulseSyncApi = {
        ...client,
        registerNativeLocalTracks,
        registerNativeTrackDownloads,
        client: Object.freeze(client),
        get playerInstance() {
            return currentPlayer;
        },
        set playerInstance(player) {
            const next = player ?? null;

            if (next === currentPlayer) {
                return;
            }

            if (currentPlayer) {
                releasePlayerMetadata();
            }

            currentPlayer = next;
            services.installStationPlayerProxy(next);
            services.bindWasapiCrossfadePlayer(next);
            updatePlayerBindings(next);
        },
        _pendingCalls: [],
        _addonSettings: Object.create(null),
        _addonSettingsListeners: new Map(),
        _modSettingsListeners: new Map(),
        _waitForPlayer: callWithPlayer,
        enableNativeSlotTooltips,
        injectNativeSlotItems,
        createNativeControlsRenderer,
        getListeningRoomPanel,
        subscribeListeningRoomPanel,
        registerNativeNotifications,
        clearAddonNotifications,
        clearAddonModals,
        getNativeModal,
        registerNativeModals,
        applyR128Normalization(enabled: unknown) {
            window.__PULSESYNC_APPLY_R128_NORMALIZATION__?.(Boolean(enabled));
        },
        getTrackReplacement,
        async getModSetting(key: unknown) {
            const normalizedKey = normalizeModSettingKey(key);

            return cloneValue(await getDesktopBridge().settings.get(normalizedKey));
        },
        getModSettingSnapshot(key: unknown) {
            const normalizedKey = normalizeModSettingKey(key);

            return cloneValue(window.nativeSettings?.get?.(normalizedKey));
        },
        async getLastFmUser() {
            try {
                return cloneValue(await getScrobbleMethod('lastfmGetUser')());
            } catch (error) {
                if (error instanceof Error && error.message.includes('No session found')) {
                    return null;
                }

                throw error;
            }
        },
        async getLastFmYnisonAvailability() {
            try {
                const response = await fetch('https://api.music.yandex.net/tracks/138005337:36143630');

                return response.ok;
            } catch {
                return false;
            }
        },
        async getSelectedWasapiExclusiveDeviceId() {
            return cloneValue(await window.nativeAudioOutput?.getSelectedWasapiExclusiveDeviceId?.());
        },
        async getWasapiExclusiveStatus() {
            return cloneValue(await window.nativeAudioOutput?.getWasapiExclusiveStatus?.());
        },
        async listWasapiExclusiveDevices() {
            return cloneValue(
                await window.nativeAudioOutput?.listWasapiExclusiveDevices?.({
                    includeDisabled: true,
                    includeFormats: true,
                }),
            );
        },
        async loginLastFm() {
            return cloneValue(await getScrobbleMethod('lastfmLogin')());
        },
        async logoutLastFm() {
            return cloneValue(await getScrobbleMethod('lastfmLogout')());
        },
        onLastFmUserInfoChange(listener) {
            if (typeof listener !== 'function') {
                return () => {};
            }

            return (
                window.musicDesktop?.pulsesync.lastfm.onUserInfoChanged?.((value) => listener(cloneValue(value))) ??
                (() => {})
            );
        },
        publishPageEntity,
        registerNativeResourceResolver,
        readResource,
        getNativeLyrics,
        getNativeLyricsWithMetadata,
        isInternalResourceCall,
        executeResourceCall,
        registerResourceHook,
        clearResourceHooks,
        applyMetadataResponse,
        registerNativeMetadataModel,
        registerNativeMetadataRoot,
        hasLibraryAlbum,
        async selectWasapiExclusiveDevice(deviceId: unknown) {
            return cloneValue(await window.nativeAudioOutput?.selectWasapiExclusiveDevice?.(deviceId || null));
        },
        setAutoStartupStatus(isEnabled: unknown) {
            window.musicDesktop?.pulsesync.settings.setAutoStartup?.(Boolean(isEnabled));
        },
        async setModSetting(key: unknown, value: unknown) {
            const normalizedKey = normalizeModSettingKey(key);

            return cloneValue(await getDesktopBridge().settings.set(normalizedKey, cloneValue(value)));
        },
        async selectModSettingDirectory(key: unknown) {
            const normalizedKey = normalizeModSettingKey(key);

            return getDesktopBridge().settings.selectDirectory(normalizedKey);
        },
        async configureShortcutsHelper(action) {
            return getDesktopBridge().settings.configureShortcutsHelper?.(action);
        },
        supportsShortcutsHelper() {
            return window.musicDesktop?.pulsesync.settings.supportsShortcutsHelper?.() ?? false;
        },
        setGlobalShortcutsRecording(isRecording: unknown) {
            window.musicDesktop?.pulsesync.settings.setShortcutsRecording?.(Boolean(isRecording));
        },
        onModSettingChange(key: unknown, listener) {
            const normalizedKey = normalizeModSettingKey(key);

            if (typeof listener !== 'function') {
                return () => {};
            }

            let listeners = api._modSettingsListeners.get(normalizedKey);

            if (!listeners) {
                api._modSettingsListeners.set(normalizedKey, (listeners = new Set()));
            }

            const callback = (value: unknown) => listener(value);

            listeners.add(callback);

            return () => {
                listeners.delete(callback);

                if (!listeners.size && api._modSettingsListeners.get(normalizedKey) === listeners) {
                    api._modSettingsListeners.delete(normalizedKey);
                }
            };
        },
        setPlayerInstance(player: PulseSyncPlayer) {
            api.playerInstance = player;
            services.syncWasapiCrossfadePolicy();
            services.syncWasapiPlayerHold(services.getLastWasapiOutputState());
            flushPlayerCalls(player);
        },
    };

    window.pulsesyncApi = api;

    const downloadSource = window.__pulseSyncPendingDownloadSource;

    const localTracksSource = window.__pulseSyncPendingLocalTracksSource;

    if (localTracksSource) {
        localTracksSource.cleanup = registerNativeLocalTracks(localTracksSource.source);
        delete window.__pulseSyncPendingLocalTracksSource;
    }

    if (downloadSource) {
        downloadSource.cleanup = registerNativeTrackDownloads(downloadSource.source);
        delete window.__pulseSyncPendingDownloadSource;
    }

    for (const descriptor of window.__pulseSyncPendingMetadataModels?.splice(0) ?? []) {
        try {
            if (descriptor.adapter.isAlive(descriptor.model)) {
                descriptor.cleanup = registerNativeMetadataModel(descriptor.kind, descriptor.model, descriptor.adapter);
            }
        } catch (error) {
            console.warn('[PulseSync] Metadata model registration failed', error);
        }
    }

    for (const descriptor of window.__pulseSyncPendingMetadataRoots?.splice(0) ?? []) {
        try {
            if (descriptor.adapter.isAlive(descriptor.model)) {
                descriptor.cleanup = registerNativeMetadataRoot(
                    descriptor.model,
                    descriptor.getEnvironment,
                    descriptor.adapter,
                );
            }
        } catch (error) {
            console.warn('[PulseSync] Metadata root registration failed', error);
        }
    }

    if (window.__pulseSyncPendingPlayerInstance) {
        api.setPlayerInstance(window.__pulseSyncPendingPlayerInstance);
    }

    return api;
}

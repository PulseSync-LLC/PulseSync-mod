import type { MusicDesktopBridge, ShortcutsHelperAction, ShortcutsHelperResult } from '../../shared/musicDesktop';
import type { PulseSyncSubscriptionApi } from '../../shared/subscription';
import type { DownloadsClient } from '../../shared/downloads';
import type { PulseSyncApi as PublicPulseSyncApi } from '@pulsesync/yamusic-types';
import type { NativeControlTools, NativeControlsRenderer } from './features/nativeControls';
import type { NativeNotificationTools } from './features/nativeNotifications';
import type { NativeModal } from './features/nativeModals';
import type { findNcsTrack, resolveNcsAnimationVariant } from './features/ncsCatalog';

export type Cleanup = () => void;
export type UnknownRecord = Record<string, unknown>;
export type AddonSettings = Record<string, unknown>;
export type AddonSettingsSnapshot = Record<string, AddonSettings>;
export type ModSettingListener = (value: unknown) => void;
export type NativeSlotRenderItem = {
    addonId: string;
    itemId: string;
    key: string;
    payload: unknown;
    position: number;
    positionIndex: number;
    activate: () => void;
};
export type NativeSlotTools = {
    eventDetail: unknown;
    renderItem: (item: NativeSlotRenderItem) => unknown;
};

export type PulseSyncPlayer = Record<string, any> & {
    state?: Record<string, any>;
    togglePause?: (...args: unknown[]) => unknown;
};

export type PulseSyncClient = PublicPulseSyncApi & PulseSyncSubscriptionApi;

export type PulseSyncApi = PulseSyncClient &
    DownloadsClient &
    UnknownRecord & {
        readonly client: Readonly<PulseSyncClient>;
        _addonSettings: AddonSettingsSnapshot;
        _addonSettingsListeners: Map<string, Set<(settings: AddonSettings) => void>>;
        _modSettingsListeners: Map<string, Set<ModSettingListener>>;
        _pendingCalls: Array<(player: PulseSyncPlayer) => void>;
        playerInstance?: PulseSyncPlayer | null;
        enableNativeSlotTooltips: () => Cleanup;
        createNativeControlsRenderer: (tools: NativeControlTools) => NativeControlsRenderer;
        registerNativeNotifications: (tools: NativeNotificationTools) => Cleanup;
        clearAddonNotifications: (ownerId: string) => void;
        registerNativeModals: (listener: () => void) => Cleanup;
        getNativeModal: () => NativeModal | undefined;
        getListeningRoomPanel: typeof import('./features/listening/roomPanel').getListeningRoomPanel;
        subscribeListeningRoomPanel: typeof import('./features/listening/roomPanel').subscribeListeningRoomPanel;
        clearAddonModals: (ownerId: string) => void;
        getModSetting: (key: unknown) => Promise<unknown>;
        getModSettingSnapshot: (key: unknown) => unknown;
        getLastFmUser: () => Promise<unknown>;
        getLastFmYnisonAvailability: () => Promise<boolean>;
        registerNativeResourceResolver: typeof import('./features/resourceReads').registerNativeResourceResolver;
        readResource: typeof import('./features/resourceReads').readResource;
        getNativeLyrics: typeof import('./features/resourceReads').getNativeLyrics;
        getNativeLyricsWithMetadata: typeof import('./features/resourceReads').getNativeLyricsWithMetadata;
        isInternalResourceCall: typeof import('./features/resourceHooks').isInternalResourceCall;
        executeResourceCall: typeof import('./features/resourceHooks').executeResourceCall;
        registerResourceHook: typeof import('./features/resourceHooks').registerResourceHook;
        clearResourceHooks: typeof import('./features/resourceHooks').clearResourceHooks;
        applyMetadataResponse: (kind: string, value: unknown) => unknown;
        registerNativeMetadataModel: typeof import('./features/metadataLive').registerNativeMetadataModel;
        registerNativeMetadataRoot: typeof import('./features/libraryLive').registerNativeMetadataRoot;
        hasLibraryAlbum: typeof import('./features/libraryOverrides').hasLibraryAlbum;
        registerNativeTrackDownloads: typeof import('./features/downloads').registerNativeTrackDownloads;
        registerNativeLocalTracks: typeof import('./features/localTracks').registerNativeLocalTracks;
        getTrackReplacement: (trackId: unknown) => string | null;
        injectNativeSlotItems: (slotName: string, nativeItems: unknown[], tools: NativeSlotTools) => unknown[];
        getSelectedWasapiExclusiveDeviceId: () => Promise<unknown>;
        getWasapiExclusiveStatus: () => Promise<unknown>;
        listWasapiExclusiveDevices: () => Promise<unknown>;
        loginLastFm: () => Promise<unknown>;
        logoutLastFm: () => Promise<unknown>;
        onLastFmUserInfoChange: (listener: (value: unknown) => void) => Cleanup;
        publishPageEntity: (
            type: unknown,
            entity: unknown,
            resolveArtistBrief?: unknown,
            artistBriefComplete?: boolean,
        ) => UnknownRecord | null;
        selectWasapiExclusiveDevice: (deviceId: unknown) => Promise<unknown>;
        setAutoStartupStatus: (isEnabled: unknown) => void;
        setModSetting: (key: unknown, value: unknown) => Promise<unknown>;
        selectModSettingDirectory: (key: unknown) => Promise<unknown>;
        setGlobalShortcutsRecording: (isRecording: unknown) => void;
        configureShortcutsHelper: (action: ShortcutsHelperAction) => Promise<ShortcutsHelperResult | undefined>;
        supportsShortcutsHelper: () => boolean;
        onModSettingChange: (key: unknown, listener: ModSettingListener) => Cleanup;
        setPlayerInstance: (player: PulseSyncPlayer) => void;
    };

export type RuntimeServices = {
    getLastWasapiOutputState: () => unknown;
    installStationPlayerProxy: (player: PulseSyncPlayer | null) => void;
    bindWasapiCrossfadePlayer: (player: PulseSyncPlayer | null) => void;
    syncWasapiCrossfadePolicy: () => void;
    syncWasapiPlayerHold: (state: unknown) => void;
};

export type TrackFormat = UnknownRecord & {
    bitrate?: unknown;
    bitsPerSample?: unknown;
    codec?: unknown;
    lossless?: boolean;
    quality?: unknown;
    sampleRate?: unknown;
    source?: unknown;
    updatedAt?: unknown;
};

export type TrackQualityInfo = {
    quality: string | null;
    codec: string | null;
    bitsPerSample: number | null;
    sampleRate: number | null;
    bitrateKbits: number | null;
    label: string;
    source: unknown;
    updatedAt: unknown;
};

export type PulseSyncTrackQualityApi = {
    buildInfo: (format?: TrackFormat | null, fallback?: TrackFormat | null) => TrackQualityInfo | null;
    updateFromFormat: (format?: TrackFormat | null, fallback?: TrackFormat | null) => TrackQualityInfo | null;
    format: (format?: TrackFormat | null, fallback?: TrackFormat | null) => string | null;
    getLastInfo: () => TrackQualityInfo | null;
    subscribeToCurrentTrack: (
        player: PulseSyncPlayer,
        listener: (info: TrackQualityInfo | null, trackId: unknown) => void,
    ) => Cleanup;
    getCurrentInfo: (fallback?: TrackFormat | null) => Promise<TrackQualityInfo | null>;
    getCurrentLabel: (fallback?: TrackFormat | null) => Promise<string | null>;
};

export type NativeAudioOutputBridge = UnknownRecord & {
    getYaspAudioFormat?: () => Promise<TrackFormat | null>;
    reportWasapiExclusiveAudioParking?: (state: UnknownRecord) => void;
    isWasapiExclusiveOutputEnabled?: () => boolean;
    reportWasapiExclusivePlayerSeek?: (state: UnknownRecord) => void;
    getWasapiExclusiveStatus?: () => Promise<{
        available?: boolean;
        supported?: boolean;
        outputState?: UnknownRecord | null;
    }>;
    getSelectedWasapiExclusiveDeviceId?: () => Promise<unknown>;
    listWasapiExclusiveDevices?: (options?: UnknownRecord) => Promise<unknown>;
    selectWasapiExclusiveDevice?: (deviceId: unknown) => Promise<unknown>;
    isYaspChunkTapEnabled?: () => boolean;
    pushYaspChunk?: (meta: UnknownRecord, chunk: ArrayBuffer) => void;
    configureYaspSource?: (source: UnknownRecord) => void;
};

export type ScrobbleBridge = {
    lastfmGetUser?: () => Promise<unknown>;
    lastfmLogin?: () => Promise<unknown>;
    lastfmLogout?: () => Promise<unknown>;
};

declare global {
    interface Window {
        __pulseSyncPendingLocalTracksSource?: {
            source: import('./features/localTracks').NativeLocalTracksSource;
            cleanup?: Cleanup;
        };
        __pulseSyncPendingDownloadSource?: {
            source: import('./features/downloads').NativeSource;
            cleanup?: () => void;
        };
        __pulsesyncBridgeInitialized?: boolean;
        __pulseSyncPendingPlayerInstance?: PulseSyncPlayer;
        __pulseSyncPendingMetadataModels?: Array<{
            kind: import('@pulsesync/yamusic-types').PulseSyncMetadataEntityType;
            model: Record<string, any>;
            adapter: import('./features/metadataLive').NativeMetadataAdapter;
            cleanup?: Cleanup;
        }>;
        __pulseSyncPendingMetadataRoots?: Array<{
            model: Record<string, any>;
            adapter: import('./features/nativePlayer').NativePlayerAdapter;
            getEnvironment: (model: Record<string, any>) => Record<string, any>;
            cleanup?: Cleanup;
        }>;
        __pulseSyncNativeAudioOutputGainMuteMonitorInstalled?: boolean;
        __pulseSyncReportWasapiSeek?: (position: number, trackId: unknown) => void;
        nativeSettings?: { get?: (key: string) => unknown };
        __PULSESYNC_NATIVE_AUDIO_CHUNK_TAP?: boolean;
        __PULSESYNC_YASP_AUDIO_FORMAT_TAP?: boolean;
        __pulseSyncYaspNativeAudioWorkerPatchInstalled?: boolean;
        __pulseSyncYaspNativeAudioSourceConfigHookInstalled?: boolean;
        Ya?: { YaspAudioElement?: Record<string, any> };
        __pulseSyncYandexStationCastEnabled?: boolean;
        __pulseSyncListeningLockUntil?: number;
        ENABLE_YANDEX_STATION_CAST?: () => boolean;
        pulseSyncYandexStationCast?: Record<string, any>;
        __pulsesyncDesktopListenerRegistered?: boolean;
        __pulseSyncYandexStationAudioGraphMonitorInstalled?: boolean;
        __pulseSyncYandexStationOriginalAudioNodeConnect?: (...args: any[]) => unknown;
        __pulseSyncYandexStationOriginalAudioNodeDisconnect?: (...args: any[]) => unknown;
        musicDesktop?: MusicDesktopBridge;
        forcePlayerBarRerender?: () => void;
        DISPLAY_MAX_FPS?: number;
        __PULSESYNC_APPLY_R128_NORMALIZATION__?: (enabled: boolean) => void;
        nativeAudioOutput?: NativeAudioOutputBridge;
        scrobble?: ScrobbleBridge;
        pulsesyncApi?: PulseSyncApi;
        PulseSyncTrackQuality?: PulseSyncTrackQualityApi;
        PulseSyncNcs?: { findTrack: typeof findNcsTrack; resolveAnimationVariant: typeof resolveNcsAnimationVariant };
    }
}

import type { DownloadOperation } from './downloads';
import type { PulseSyncSubscriptionApi } from './subscription';

type Cleanup = () => void;
type Subscription<Args extends unknown[]> = (listener: (...args: Args) => void) => Cleanup;
type Snapshot = Record<string, unknown>;

export type ListeningUgcLink = {
    roomId: string;
    epoch: number;
    streamId: string;
    peerId: string;
    requestId: string;
} & ({ type: 'request'; transport: 'raw' } | { type: 'link' | 'offer'; url: string } | { type: 'unavailable' });

export type ListeningUgcSourceStatus =
    | 'ok'
    | 'missing'
    | 'source_error'
    | 'replacement'
    | 'track_mismatch'
    | 'not_raw'
    | 'not_mp3'
    | 'has_key'
    | 'no_url'
    | 'invalid_url'
    | 'local_only';

export type ListeningUgcDiagnostic = {
    active: ListeningUgcSourceStatus | 'no_provider' | 'lookup_error';
    online?:
        | ListeningUgcSourceStatus
        | 'provider_changed'
        | 'signing_failed'
        | 'access_denied'
        | 'not_found'
        | 'rate_limited'
        | 'server_error'
        | 'request_failed'
        | 'timeout';
};

export type ListeningUgcPlaybackDiagnostic = {
    kind: 'listening-ugc';
    reason:
        | 'player_changed'
        | 'controller_changed'
        | 'context_changed'
        | 'entity_changed'
        | 'media_error'
        | 'playback_timeout'
        | 'operation_error'
        | 'frame_expired'
        | 'device_taken_over'
        | 'invalid_link'
        | 'ynison_restore';
    action: 'recover' | 'recovered' | 'retry_link' | 'failed' | 'reset';
    operation: 'install' | 'release' | 'play' | 'pause' | 'resume' | 'speed' | 'seek' | 'sync';
    attempt: number;
    status:
        | 'idle'
        | 'playing'
        | 'paused'
        | 'loadingMediaSource'
        | 'buffering'
        | 'stopped'
        | 'ended'
        | 'error'
        | 'unknown';
};

export interface SuggestedListeningTrack {
    trackId: string;
    albumId: string | null;
    title: string;
}

export interface ListeningRoomDetails {
    roomId: string;
    connected: boolean;
    participants: {
        userId: string;
        name: string;
        avatarUrl: string | null;
        role: 'host' | 'listener';
        self: boolean;
        connection: 'online' | 'reconnecting';
        canTransfer?: boolean;
        canKick?: boolean;
    }[];
}
type StationResult = { ok?: boolean; reason?: string; [key: string]: unknown };

export type ShortcutsHelperAction = 'status' | 'install' | 'uninstall';
export type ShortcutsHelperStatus = { available: boolean; installed: boolean };
export type ShortcutsHelperResult = ShortcutsHelperStatus | { error: string };

export type UgcLoudnessTrack = {
    id: string | number;
    durationMs: number;
    title: string;
    version?: string | null;
    trackSource: string;
    sharedRequestId?: string;
    cacheOnly?: boolean;
};

export type UgcLoudnessProgress = {
    operationId: string;
    track: UgcLoudnessTrack;
    stage: 'queued' | 'downloading' | 'analyzing' | 'saving' | 'ready' | 'error' | 'cancelled';
    progress: number | null;
    r128: { i: number; tp: number } | null;
};

export type PulseSyncDesktopBridge = {
    downloads: {
        startAddon: (trackIds: string[], ownerId: string, operationId: string) => Promise<DownloadOperation>;
        cancelAddon: (operationId: string, ownerId: string) => Promise<boolean>;
        onAddonProgress: Subscription<[ownerId: string, operation: DownloadOperation]>;
        currentTrack: (trackId?: unknown) => void;
        track: (trackId: unknown, name?: string) => void;
        tracks: (trackIds: string[], type: string, name: string) => void;
        cancel: (operation: unknown) => void;
        onProgress: Subscription<[id: string, progress: number, nonce?: number, label?: string, createNonce?: number]>;
    };
    settings: {
        get: (key: string) => Promise<unknown>;
        set: (key: string, value: unknown) => Promise<unknown>;
        selectDirectory: (key: string) => Promise<unknown>;
        getAddonSnapshot: <T = unknown>() => Promise<T>;
        setAddonValue?: (addonId: string, key: string, value: string | number | boolean) => Promise<boolean>;
        onAddonAction?: Subscription<[request: { requestId: string; addonId: string; actionId: string }]>;
        completeAddonAction?: (requestId: string, ok: boolean) => void;
        setAutoStartup: (enabled: boolean) => void;
        setShortcutsRecording: (recording: boolean) => void;
        configureShortcutsHelper?: (action: ShortcutsHelperAction) => Promise<ShortcutsHelperResult>;
        supportsShortcutsHelper?: () => boolean;
        onChange: Subscription<[key: string, value: unknown]>;
        onAddonChange: Subscription<[payload: Snapshot]>;
        onOpenDeeplink: Subscription<[pathname: string]>;
    };
    addons: {
        getLegacySnapshot: <T = unknown>() => Promise<T>;
        getWebHostSnapshot: <T = unknown>() => Promise<T>;
        recover: <T = unknown>(
            request:
                | {
                      runtime: 'webhost';
                      action: 'quarantine' | 'retry' | 'complete';
                      addonId: string;
                      fingerprint: string;
                      reason?: string;
                      details?: string;
                  }
                | {
                      runtime: 'legacy';
                      action: 'begin' | 'complete' | 'failure';
                      asset: { id: string; fingerprint: string; name: string; kind: string; isSystem: boolean };
                      reason?: string;
                  },
        ) => Promise<T>;
        onLegacyChange: Subscription<[snapshot: unknown]>;
        onWebHostChange: Subscription<[snapshot: unknown]>;
    };
    webHost: {
        reportHealth: (state: {
            status: 'booting' | 'ready' | 'failed';
            apiVersion?: number;
            message?: string;
        }) => void;
    };
    station: {
        getState: () => Promise<unknown>;
        selectSpeaker: (deviceId: string, trackId?: string | null) => Promise<StationResult>;
        clearSpeaker: () => Promise<StationResult>;
        control: (action: string, payload: Snapshot, speakerId?: string) => Promise<StationResult>;
        onState: Subscription<[state: unknown]>;
        onPlaybackState: Subscription<[state: Snapshot]>;
    };
    audio: {
        getUgcLoudness: (track: UgcLoudnessTrack) => Promise<{ i: number; tp: number } | null>;
        onUgcLoudnessProgress: Subscription<[state: UgcLoudnessProgress]>;
        onFormatChanged: Subscription<[format: unknown]>;
        onWasapiStateChanged: Subscription<[state: unknown]>;
    };
    notifications: {
        show: (options: { ownerId?: string; message: string; durationMs?: number }) => Promise<unknown>;
        onCreate: Subscription<
            [
                id: string,
                message: string,
                buttonLabel: string | false,
                nonce?: number,
                action?: string,
                payload?: unknown,
            ]
        >;
        onDismiss: Subscription<[id: string, nonce?: number, createNonce?: number]>;
        onValidationConnectionError: Subscription<[state: { failed: boolean; blocking: boolean }]>;
    };
    updates: {
        download: () => void;
        install: () => void;
        onAvailable: Subscription<[currentVersion: string, newVersion: string, nonce?: number]>;
    };
    app: PulseSyncSubscriptionApi & {
        restart: () => void;
        cancelStallRestart: () => void;
        isPremiumUser: () => Promise<unknown>;
        onGpuStall: Subscription<[reason?: string, nonce?: number]>;
        onStall: Subscription<[state: unknown]>;
    };
    player: {
        listeningReady?: () => void;
        onListeningFrame?: Subscription<[frame: unknown]>;
        onListeningUgcLink?: Subscription<[link: ListeningUgcLink]>;
        sendListeningUgcLink?: (
            link: ListeningUgcLink,
            diagnostic?: ListeningUgcDiagnostic,
        ) => Promise<{ ok: boolean; error?: string }>;
        onListeningTrackSuggestion?: Subscription<[suggestion: unknown]>;
        suggestListeningTrack?: (
            roomId: string,
            epoch: number,
            track: SuggestedListeningTrack,
        ) => Promise<{ ok: boolean; error?: string }>;
        reportListeningSource?: (source: unknown) => void;
        reportListeningApplied?: (result: { commandId: string; ok: boolean; source?: unknown }) => void;
        openListeningRoom?: () => void;
        leaveListeningRoom?: (roomId: string) => Promise<{ ok: boolean; error?: string }>;
        getListeningRoom?: (roomId: string) => Promise<{ ok: boolean; room?: ListeningRoomDetails }>;
        changeListeningMember?: (
            roomId: string,
            userId: string,
            action: 'transfer' | 'kick',
        ) => Promise<{ ok: boolean; error?: string }>;
        onApiRequest: Subscription<[request: Snapshot]>;
        onCurrentTrackRequest: Subscription<[]>;
        reportYnisonState: (state: Snapshot) => void;
    };
    metrics: { reportExperiments: (metrics: unknown) => void };
    lastfm: { onUserInfoChanged: Subscription<[user: unknown]> };
    miniplayer: { toggle: () => void };
};

export type MusicDesktopBridge = {
    runtime: { platform: string };
    authorization?: { getPassportLogin: () => Promise<string | undefined> };
    player?: { reportDiagnostic?: (diagnostic: ListeningUgcPlaybackDiagnostic) => void };
    pulsesync: PulseSyncDesktopBridge;
};

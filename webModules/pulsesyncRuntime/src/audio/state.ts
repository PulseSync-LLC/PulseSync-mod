type AudioConnection = {
    output: number;
    input: number;
};

export type AudioDestinationGraph = {
    sources: Map<AudioNode, AudioConnection[]>;
    muteGain: GainNode | null;
};

export type AudioSinkId = string | { type: 'none' };

export const audioState = {
    destinationGraphs: new WeakMap<BaseAudioContext, AudioDestinationGraph>(),
    originalSinkIds: new WeakMap<AudioContext, AudioSinkId>(),
    localMuted: false,
    wasapiOutputActive: false,
    parkingRequested: false,
    parkingSignature: null as string | null,
    parkingInFlightSignature: null as string | null,
    parkingAcknowledgedSignature: null as string | null,
    parkingGeneration: 0,
    lastWasapiOutputState: null as Record<string, any> | null,
    playerHold: { active: false, resumeOnRelease: false },
    progressSync: {
        correction: null as { position: number; trackId: string | null } | null,
        lastSyncAt: 0,
        manualSeekUntil: 0,
    },
    crossfadePolicy: {
        enabled: false,
        restoreEnabled: null as boolean | null,
        ownsForceStop: false,
        playerInstance: null as Record<string, any> | null,
        crossfadePlayer: null as Record<string, any> | null,
        crossfadeEnabledUnsubscribe: null as (() => void) | null,
        currentMediaPlayerUnsubscribe: null as (() => void) | null,
        mediaPlayersStoreUnsubscribe: null as (() => void) | null,
        applying: false,
    },
};

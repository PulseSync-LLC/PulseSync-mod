import type { UnknownRecord } from '../contracts';
import { audioState, type AudioDestinationGraph, type AudioSinkId } from './state';

type RuntimeAudioContext = AudioContext & {
    sinkId?: AudioSinkId;
    setSinkId?: (sinkId: AudioSinkId) => Promise<void>;
};

type RuntimeAudioContextConstructor = new (
    options?: AudioContextOptions & { sinkId?: AudioSinkId },
) => RuntimeAudioContext;
type AudioMethod = (this: AudioNode, ...args: any[]) => unknown;

const contextRefs = new Set<WeakRef<BaseAudioContext>>();
const refsByContext = new WeakMap<BaseAudioContext, WeakRef<BaseAudioContext>>();
const contextSinkOperations = new WeakMap<RuntimeAudioContext, Promise<void>>();
const contextFinalizer = new FinalizationRegistry<WeakRef<BaseAudioContext>>((ref) => contextRefs.delete(ref));

function getOriginalConnect() {
    return (window.__pulseSyncYandexStationOriginalAudioNodeConnect ?? window.AudioNode?.prototype.connect) as
        | AudioMethod
        | undefined;
}

function getOriginalDisconnect() {
    return (window.__pulseSyncYandexStationOriginalAudioNodeDisconnect ?? window.AudioNode?.prototype.disconnect) as
        | AudioMethod
        | undefined;
}

function cloneSinkId(sinkId: unknown): AudioSinkId {
    return sinkId && typeof sinkId === 'object'
        ? ({ ...(sinkId as object) } as { type: 'none' })
        : typeof sinkId === 'string'
          ? sinkId
          : '';
}

function isSilentSinkId(sinkId: unknown): sinkId is { type: 'none' } {
    return Boolean(sinkId && typeof sinkId === 'object' && (sinkId as { type?: unknown }).type === 'none');
}

function areSinkIdsEqual(left: unknown, right: unknown) {
    if (isSilentSinkId(left) || isSilentSinkId(right)) {
        return isSilentSinkId(left) && isSilentSinkId(right);
    }

    return String(left ?? '') === String(right ?? '');
}

function rememberContextSinkId(context: RuntimeAudioContext, initialSinkId?: AudioSinkId) {
    if (!audioState.originalSinkIds.has(context)) {
        audioState.originalSinkIds.set(context, initialSinkId ?? cloneSinkId(context.sinkId));
    }
}

function applyContextSinkId(context: RuntimeAudioContext) {
    const generation = audioState.parkingGeneration;
    const previousOperation = contextSinkOperations.get(context) ?? Promise.resolve();
    const operation = previousOperation
        .catch(() => undefined)
        .then(async () => {
            if (generation !== audioState.parkingGeneration || context.state === 'closed') {
                return;
            }

            const shouldPark = audioState.parkingRequested;

            if (shouldPark) {
                rememberContextSinkId(context);
            }

            const sinkId = shouldPark ? { type: 'none' as const } : audioState.originalSinkIds.get(context);

            if (sinkId === undefined) {
                return;
            }

            if (typeof context.setSinkId !== 'function') {
                if (shouldPark) {
                    throw new Error('AudioContext.setSinkId is unavailable; cannot release the exclusive endpoint');
                }

                return;
            }

            if (!areSinkIdsEqual(context.sinkId, sinkId)) {
                await context.setSinkId(sinkId).catch((error: unknown) => {
                    if (context.state !== 'closed') {
                        throw error;
                    }
                });
            }

            if (!shouldPark) {
                audioState.originalSinkIds.delete(context);
            }
        });

    contextSinkOperations.set(context, operation);

    return operation;
}

function reportParking(state: UnknownRecord) {
    window.nativeAudioOutput?.reportWasapiExclusiveAudioParking?.(state);
}

function isRealtimeContext(context: BaseAudioContext): context is RuntimeAudioContext {
    return typeof (context as AudioContext).close === 'function';
}

function forgetClosedContext(event: Event) {
    const context = event.currentTarget as BaseAudioContext;

    if (context.state === 'closed') {
        forgetContext(context);
    }
}

function forgetContext(context: BaseAudioContext) {
    const ref = refsByContext.get(context);

    if (ref) {
        contextRefs.delete(ref);
        contextFinalizer.unregister(ref);
        refsByContext.delete(context);
    }

    audioState.destinationGraphs.delete(context);
    context.removeEventListener('statechange', forgetClosedContext);
}

function* getLiveContexts() {
    for (const ref of contextRefs) {
        const context = ref.deref();

        if (!context) {
            contextRefs.delete(ref);
        } else if (context.state === 'closed') {
            forgetContext(context);
        } else {
            yield context;
        }
    }
}

function registerContext(context: BaseAudioContext, initialSinkId?: AudioSinkId) {
    if (context.state === 'closed' || refsByContext.has(context)) {
        return;
    }

    const ref = new WeakRef(context);

    contextRefs.add(ref);
    refsByContext.set(context, ref);
    contextFinalizer.register(context, ref, ref);
    context.addEventListener('statechange', forgetClosedContext);

    if (!isRealtimeContext(context)) {
        return;
    }

    if (initialSinkId !== undefined) {
        rememberContextSinkId(context, initialSinkId);
    }

    if (!audioState.parkingRequested) {
        return;
    }

    const generation = audioState.parkingGeneration;

    void applyContextSinkId(context).catch((error: unknown) => {
        console.warn('[PulseSync] Failed to park a new WebAudio context for WASAPI exclusive:', error);

        if (generation === audioState.parkingGeneration && audioState.parkingSignature) {
            reportParking({
                signature: audioState.parkingSignature,
                ready: false,
                error: error instanceof Error ? error.message : String(error),
                updatedAt: Date.now(),
            });
        }
    });
}

function createContextOptions(options: unknown) {
    if (!audioState.parkingRequested) {
        return options;
    }

    if (options == null) {
        return { sinkId: { type: 'none' as const } };
    }

    if (
        typeof options !== 'object' ||
        Array.isArray(options) ||
        Object.prototype.hasOwnProperty.call(options, 'sinkId')
    ) {
        return options;
    }

    return { ...options, sinkId: { type: 'none' as const } };
}

function wrapContextConstructor(propertyName: 'AudioContext' | 'webkitAudioContext') {
    const runtimeWindow = window as typeof window & Record<string, any>;
    const OriginalAudioContext = runtimeWindow[propertyName] as RuntimeAudioContextConstructor | undefined;

    if (
        typeof OriginalAudioContext !== 'function' ||
        (OriginalAudioContext as any).__pulseSyncWasapiSilentSinkWrapped
    ) {
        return;
    }

    const PulseSyncAudioContext = function (this: unknown, ...args: any[]) {
        const options = createContextOptions(args[0]);
        let context: RuntimeAudioContext;
        let initialSinkId: AudioSinkId | undefined;

        try {
            const constructorArgs = args.length ? [options, ...args.slice(1)] : options === undefined ? [] : [options];

            context = new OriginalAudioContext(...(constructorArgs as [AudioContextOptions]));

            if (options !== args[0] && isSilentSinkId(context.sinkId)) {
                initialSinkId = '';
            }
        } catch (error) {
            if (options === args[0]) {
                throw error;
            }

            context = new OriginalAudioContext(...(args as [AudioContextOptions]));
        }

        registerContext(context, initialSinkId);

        return context;
    } as unknown as RuntimeAudioContextConstructor;

    Object.defineProperty(PulseSyncAudioContext, '__pulseSyncWasapiSilentSinkWrapped', { value: true });
    Object.setPrototypeOf(PulseSyncAudioContext, OriginalAudioContext);
    PulseSyncAudioContext.prototype = OriginalAudioContext.prototype;
    runtimeWindow[propertyName] = PulseSyncAudioContext;
}

function installSilentSinkMonitor() {
    wrapContextConstructor('AudioContext');
    wrapContextConstructor('webkitAudioContext');
}

async function syncWebAudioSink() {
    installSilentSinkMonitor();

    const contexts = [...getLiveContexts()].filter(isRealtimeContext);

    if (audioState.parkingRequested && !contexts.length) {
        throw new Error('No live AudioContext was discovered for WASAPI parking');
    }

    await Promise.all(contexts.map((context) => applyContextSinkId(context)));

    return contexts.length;
}

export function syncWasapiAudioParking(state: Record<string, any> | null) {
    const session = state?.session;
    const parkingSignature = session?.parkingSignature ?? session?.signature;
    const shouldPark = Boolean(
        state?.captureActive === true && session?.audioParkingRequired === true && parkingSignature,
    );

    if (!shouldPark) {
        if (!audioState.parkingRequested) {
            return;
        }

        audioState.parkingRequested = false;
        audioState.parkingSignature = null;
        audioState.parkingInFlightSignature = null;
        audioState.parkingAcknowledgedSignature = null;
        audioState.parkingGeneration += 1;
        void syncWebAudioSink().catch((error) =>
            console.warn('[PulseSync] Failed to restore WebAudio sink after WASAPI exclusive:', error),
        );

        return;
    }

    const signature = parkingSignature as string;

    if (audioState.parkingSignature !== signature) {
        audioState.parkingRequested = true;
        audioState.parkingSignature = signature;
        audioState.parkingInFlightSignature = null;
        audioState.parkingAcknowledgedSignature = null;
        audioState.parkingGeneration += 1;
    }

    if (
        session.waitingForAudioParking !== true ||
        audioState.parkingInFlightSignature === signature ||
        audioState.parkingAcknowledgedSignature === signature
    ) {
        return;
    }

    const generation = audioState.parkingGeneration;

    audioState.parkingInFlightSignature = signature;
    void syncWebAudioSink()
        .then((contextCount) => {
            if (generation !== audioState.parkingGeneration || audioState.parkingSignature !== signature) {
                return;
            }

            audioState.parkingInFlightSignature = null;
            audioState.parkingAcknowledgedSignature = signature;
            reportParking({ signature, ready: true, contextCount, updatedAt: Date.now() });
        })
        .catch((error: unknown) => {
            if (generation !== audioState.parkingGeneration || audioState.parkingSignature !== signature) {
                return;
            }

            audioState.parkingInFlightSignature = null;
            reportParking({
                signature,
                ready: false,
                error: error instanceof Error ? error.message : String(error),
                updatedAt: Date.now(),
            });
        });
}

function isGainMuted() {
    return audioState.localMuted || audioState.wasapiOutputActive;
}

function audioIndex(value: any) {
    return +value >>> 0;
}

function hasAudioBrand(value: object, getter: ((this: object) => unknown) | undefined) {
    if (!getter) {
        return false;
    }

    try {
        getter.call(value);

        return true;
    } catch {
        return false;
    }
}

function createMuteGain(context: BaseAudioContext, connect: AudioMethod) {
    const gain = context.createGain();

    gain.gain.value = 0;
    connect.call(gain, context.destination, 0, 0);

    return gain;
}

function forgetConnections(
    context: BaseAudioContext,
    graph: AudioDestinationGraph,
    source: AudioNode,
    disconnect: AudioMethod,
    output?: number,
    input?: number,
) {
    const connections = graph.sources.get(source);

    if (!connections) {
        return;
    }

    const remaining =
        output === undefined
            ? []
            : connections.filter(
                  (connection) => connection.output !== output || (input !== undefined && connection.input !== input),
              );

    if (remaining.length) {
        graph.sources.set(source, remaining);

        return;
    }

    graph.sources.delete(source);

    if (!graph.sources.size) {
        audioState.destinationGraphs.delete(context);

        if (graph.muteGain) {
            disconnect.call(graph.muteGain, context.destination);
        }
    }
}

function moveConnections(
    context: BaseAudioContext,
    graph: AudioDestinationGraph,
    muted: boolean,
    connect: AudioMethod,
    disconnect: AudioMethod,
) {
    const destination = context.destination;
    const gain = graph.muteGain ?? createMuteGain(context, connect);
    const from = muted ? destination : gain;
    const to = muted ? gain : destination;
    const moved: { source: AudioNode; output: number; input: number }[] = [];

    try {
        for (const [source, connections] of graph.sources) {
            for (const { output, input } of connections) {
                connect.call(source, to, output, input);

                try {
                    disconnect.call(source, from, output, input);
                } catch (error) {
                    disconnect.call(source, to, output, input);
                    throw error;
                }

                moved.push({ source, output, input });
            }
        }
    } catch (error) {
        for (const { source, output, input } of moved) {
            connect.call(source, from, output, input);
            disconnect.call(source, to, output, input);
        }

        if (muted) {
            disconnect.call(gain, destination);
        }

        throw error;
    }

    graph.muteGain = muted ? gain : null;

    if (!muted) {
        disconnect.call(gain, destination);
    }
}

export function installWebAudioGraphMonitor() {
    const prototype = window.AudioNode?.prototype;

    if (!prototype || window.__pulseSyncYandexStationAudioGraphMonitorInstalled) {
        return;
    }

    const originalConnect = prototype.connect as AudioMethod;
    const originalDisconnect = prototype.disconnect as AudioMethod;
    const contextGetter = Object.getOwnPropertyDescriptor(prototype, 'context')?.get;
    const paramGetter =
        window.AudioParam && Object.getOwnPropertyDescriptor(window.AudioParam.prototype, 'defaultValue')?.get;
    const getContext = (source: AudioNode) =>
        (contextGetter?.call(source) ?? source?.context) as BaseAudioContext | undefined;
    const isOutputArgument = (value: unknown) => {
        if (value == null || (typeof value !== 'object' && typeof value !== 'function')) {
            return true;
        }

        return (
            !(contextGetter ? hasAudioBrand(value, contextGetter) : value instanceof window.AudioNode) &&
            !(paramGetter ? hasAudioBrand(value, paramGetter) : window.AudioParam && value instanceof window.AudioParam)
        );
    };

    window.__pulseSyncYandexStationAudioGraphMonitorInstalled = true;
    window.__pulseSyncYandexStationOriginalAudioNodeConnect = originalConnect;
    window.__pulseSyncYandexStationOriginalAudioNodeDisconnect = originalDisconnect;
    prototype.connect = function (this: AudioNode, ...args: any[]) {
        const context = getContext(this);

        if (!context || args[0] !== context.destination) {
            const result = originalConnect.apply(this, args);

            if (context) {
                registerContext(context);
            }

            return result;
        }

        // Normalize the Web IDL indices before looking up the graph. Their conversion can call user code.
        const output = audioIndex(args[1]);
        const input = audioIndex(args[2]);
        const destination = context.destination;

        if (context.state === 'closed') {
            return originalConnect.call(this, destination, output, input);
        }

        let graph = audioState.destinationGraphs.get(context);
        const newGain = !graph && isGainMuted() ? createMuteGain(context, originalConnect) : null;

        try {
            originalConnect.call(this, graph?.muteGain ?? newGain ?? destination, output, input);
        } catch (error) {
            if (newGain) {
                originalDisconnect.call(newGain, destination);
            }

            throw error;
        }

        if (!graph) {
            graph = { sources: new Map(), muteGain: newGain };
            audioState.destinationGraphs.set(context, graph);
        }

        const connections = graph.sources.get(this) ?? [];

        if (!connections.some((connection) => connection.output === output && connection.input === input)) {
            connections.push({ output, input });
            graph.sources.set(this, connections);
        }

        registerContext(context);

        return destination;
    } as typeof AudioNode.prototype.connect;

    prototype.disconnect = function (this: AudioNode, ...args: any[]) {
        const context = getContext(this);

        if (!context) {
            return originalDisconnect.apply(this, args);
        }

        let output: number | undefined;
        let input: number | undefined;
        const isDestination = args[0] === context.destination;
        const isOutput = args.length === 1 && !isDestination && isOutputArgument(args[0]);

        if (isDestination) {
            if (args.length > 1) {
                output = args[1] = audioIndex(args[1]);
            }

            if (args.length > 2) {
                input = args[2] = audioIndex(args[2]);
            }
        } else if (isOutput) {
            output = args[0] = audioIndex(args[0]);
        }

        const graph = audioState.destinationGraphs.get(context);

        if (isDestination && graph?.muteGain && graph.sources.has(this)) {
            // AudioDestinationNode and GainNode each have one input and belong to this context.
            args[0] = graph.muteGain;
        }

        const result = originalDisconnect.apply(this, args);

        if (graph && (!args.length || isDestination || isOutput)) {
            forgetConnections(context, graph, this, originalDisconnect, output, input);
        }

        return result;
    } as typeof AudioNode.prototype.disconnect;
}

export function syncLocalAudioGainMute() {
    installWebAudioGraphMonitor();

    const connect = getOriginalConnect();
    const disconnect = getOriginalDisconnect();

    if (!connect || !disconnect) {
        return;
    }

    const muted = isGainMuted();

    for (const context of getLiveContexts()) {
        const graph = audioState.destinationGraphs.get(context);

        if (!graph || Boolean(graph.muteGain) === muted) {
            continue;
        }

        try {
            moveConnections(context, graph, muted, connect, disconnect);
        } catch (error) {
            console.warn('[PulseSync] Failed to update WebAudio mute routing:', error);
        }
    }
}

export function setLocalAudioMuted(muted: boolean) {
    audioState.localMuted = muted;
    syncLocalAudioGainMute();
}

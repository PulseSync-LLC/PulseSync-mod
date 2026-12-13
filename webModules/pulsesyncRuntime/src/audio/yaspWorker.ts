export const YASP_METADATA_PROBE_CHUNK_LIMIT = 8;

export function pulseSyncYaspWorkerBootstrap(
    sourceUrl: string,
    inlineSource: string | null,
    workerId: string,
    tapMode: string,
    probeLimit: number,
) {
    const worker = self as any;
    const messageMarker = '__pulseSyncNativeAudio';
    let mode = tapMode;
    const metadataProbeLimit = Number.isFinite(Number(probeLimit)) ? Number(probeLimit) : 8;
    const feederStates = new WeakMap<
        object,
        { feederId: number; currentTrack: unknown; streamGeneration: number; probes: number }
    >();
    let nextFeederId = 1;
    let nextAppendSequence = 1;

    const normalizeNumber = (value: unknown) => {
        const number = Number(value);

        return Number.isFinite(number) ? number : null;
    };
    const normalizeBitsPerSample = (value: unknown) => {
        const number = normalizeNumber(value);

        return number !== null && [8, 16, 24, 32].includes(number) ? number : null;
    };
    const safeRead = <T>(reader: () => T): T | undefined => {
        try {
            return reader();
        } catch {
            return undefined;
        }
    };
    // Only the initialization boxes are needed for format detection and a later hot switch.
    const getProbeLength = (bytes: Uint8Array) => {
        const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
        let offset = 0;

        while (offset + 8 <= bytes.length) {
            let size = view.getUint32(offset);
            const type = view.getUint32(offset + 4);

            if (type === 0x6d646174 || type === 0x6d6f6f66) {
                break;
            } // mdat, moof

            if (size === 1 && offset + 16 <= bytes.length) {
                size = Number(view.getBigUint64(offset + 8));
            }

            if (size < 8 || size > bytes.length - offset || offset + size > 4 * 1024 * 1024) {
                break;
            }

            offset += size;

            if (type === 0x6d6f6f76) {
                return offset;
            } // moov
        }

        return 0;
    };
    const getChunkView = (chunk: unknown) => {
        if (chunk instanceof ArrayBuffer) {
            return new Uint8Array(chunk);
        }

        if (ArrayBuffer.isView(chunk)) {
            return new Uint8Array(chunk.buffer, chunk.byteOffset, chunk.byteLength);
        }

        return null;
    };
    const getFeederIdentity = (feeder: any, currentTrack: unknown) => {
        if (!feeder || typeof feeder !== 'object') {
            return null;
        }

        let state = feederStates.get(feeder);

        if (!state) {
            state = { feederId: nextFeederId++, currentTrack, streamGeneration: 1, probes: 0 };
            feederStates.set(feeder, state);
        } else if (currentTrack == null && state.currentTrack != null) {
            state.currentTrack = null;
            state.streamGeneration += 1;
            state.probes = 0;
        } else if (currentTrack != null && currentTrack !== state.currentTrack) {
            if (state.currentTrack != null) {
                state.streamGeneration += 1;
                state.probes = 0;
            }

            state.currentTrack = currentTrack;
        }

        return state;
    };
    const getCurrentAudioTrack = (feeder: any, stream: any) => {
        const timeline = feeder?.timeline;
        const currentTrack = stream?.currentTrack;

        if (!timeline || currentTrack == null) {
            return null;
        }

        return (
            safeRead(() => timeline.findTrackById(currentTrack, 'audio')) ??
            safeRead(() => timeline.audio?.find((track: any) => track?.id === currentTrack)) ??
            null
        );
    };
    const getCurrentSegmentMetadata = (feeder: any, stream: any) => {
        const timeline = feeder?.timeline;
        const streamTime = normalizeNumber(stream?.time);

        if (!timeline || streamTime === null || typeof timeline.getSegment !== 'function') {
            return null;
        }

        const segment = safeRead(() => timeline.getSegment(stream.type, streamTime)?.segment);

        if (!segment) {
            return null;
        }

        return {
            number: segment.number ?? null,
            start: normalizeNumber(segment.start),
            end: normalizeNumber(segment.end),
        };
    };
    const getAudioFormatMetadata = (track: any, mimeType: unknown) => {
        if (!track) {
            return null;
        }

        return {
            mimeType: track.mimeType ?? mimeType ?? null,
            codec: track.codecs ?? track.codec ?? null,
            bitrate: normalizeNumber(track.bitrate ?? track.bandwidth),
            channels: normalizeNumber(track.channels),
            sampleRate: normalizeNumber(track.sampleRate ?? track.audioSamplingRate ?? track.samplerate),
            bitsPerSample: normalizeBitsPerSample(track.bitsPerSample ?? track.bitDepth ?? track.bit_depth),
        };
    };
    const postMessage = (message: Record<string, unknown>) =>
        worker.postMessage({ [messageMarker]: true, sourceUrl, workerId, ...message });

    worker.addEventListener(
        'message',
        (event: MessageEvent) => {
            const message = event.data;

            if (message?.[messageMarker] !== true || message.workerId !== workerId || message.event !== 'set-mode') {
                return;
            }

            event.stopImmediatePropagation();

            if (!['stream', 'metadata', 'off'].includes(message.mode)) {
                return;
            }

            mode = message.mode;
            postMessage({ event: 'mode-changed', mode });
        },
        true,
    );

    worker.__pulseSyncYaspNativeAudioTap = (
        feeder: any,
        stream: any,
        chunk: unknown,
        appendSequence: number | null = null,
        tapStage = 'stream-read',
    ) => {
        try {
            if (!stream || stream.type !== 'audio' || !chunk) {
                return;
            }

            const identity = getFeederIdentity(feeder, stream.currentTrack);

            if (!identity || mode === 'off') {
                return;
            }

            if (mode === 'metadata' && identity.probes >= metadataProbeLimit) {
                return;
            }

            const bytes = getChunkView(chunk);

            if (!bytes) {
                return;
            }

            if (mode === 'metadata') {
                identity.probes++;
            }

            const length = mode === 'metadata' ? getProbeLength(bytes) : bytes.length;
            const copiedChunk = bytes.slice(0, length).buffer;

            const mimeTypes = safeRead(() => feeder.timeline.getMimeTypes());
            const mediaState = feeder?.mediaState ?? {};
            const segment = getCurrentSegmentMetadata(feeder, stream);
            const meta = {
                feederId: identity.feederId,
                streamGeneration: identity.streamGeneration,
                tapMode: mode,
                tapStage,
                appendSequence,
                currentTrack: stream.currentTrack ?? null,
                audioFormat: getAudioFormatMetadata(
                    getCurrentAudioTrack(feeder, stream),
                    mimeTypes?.audio?.[0] ?? null,
                ),
                timelineStartMs: segment?.start ?? normalizeNumber(stream.time),
                timelineEndMs: segment?.end ?? normalizeNumber(stream.nextTimeToSet),
                segmentNumber: segment?.number ?? null,
                playbackTime: normalizeNumber(mediaState.currentTime),
                mimeType: mimeTypes?.audio?.[0] ?? null,
            };

            worker.postMessage(
                { [messageMarker]: true, event: 'chunk', sourceUrl, workerId, meta, chunk: copiedChunk },
                [copiedChunk],
            );
        } catch (error) {
            postMessage({ event: 'tap-error', message: String((error as { message?: unknown })?.message ?? error) });
        }
    };

    worker.__pulseSyncYaspNativeAudioStreamChunkTap = (feeder: any, stream: any, chunk: unknown) =>
        worker.__pulseSyncYaspNativeAudioTap?.(feeder, stream, chunk, nextAppendSequence++, 'stream-read');

    const patchMetadata = (source: string) =>
        source
            .replace(
                /(bitrate:\s*n\.bandwidth,\s*)language:\s*e\.lang/,
                '$1sampleRate:n.audioSamplingRate,language:e.lang',
            )
            .replace(/(V\(G\(r\),\s*"channels",\s*void 0\),)/, '$1V(G(r),"sampleRate",void 0),')
            .replace(
                /(r\.channels\s*=\s*e\.channels,\s*)r(\s*)/,
                '$1r.sampleRate=e.sampleRate||e.audioSamplingRate,$2r',
            )
            .replace(
                /(this\.bitrate\s*=\s*e\.bitrate,\s*)this\.initialization/,
                '$1this.sampleRate=e.sampleRate||e.audioSamplingRate||this.sampleRate,this.initialization',
            )
            .replace(/channels:\s*r\.channels/g, 'channels:r.channels,sampleRate:r.sampleRate');
    const patchWorkerSource = (source: string) => {
        const metadataSource = patchMetadata(source);
        const marker = /(return\s+e\.next\s*=\s*15\s*,\s*)cf\.race\(\[this\.appendChunk\(t\s*,\s*o\)\s*,\s*n\]\)/;
        const patched = metadataSource.replace(
            marker,
            '$1(self.__pulseSyncYaspNativeAudioStreamChunkTap&&self.__pulseSyncYaspNativeAudioStreamChunkTap(this,t,o),cf.race([this.appendChunk(t,o),n]))',
        );

        postMessage({
            event: 'patch-status',
            mode,
            patched: patched !== metadataSource,
            reason:
                patched === metadataSource
                    ? 'appendStream chunk marker not found'
                    : `appendStream stream-read tap patched, track metadata ${metadataSource === source ? 'not patched' : 'patched'}`,
        });

        return patched;
    };

    let workerSource = typeof inlineSource === 'string' ? inlineSource : '';

    if (!workerSource) {
        const request = new XMLHttpRequest();

        request.open('GET', sourceUrl, false);
        request.send(null);
        workerSource = request.responseText;
    }

    if (!workerSource) {
        throw new Error(`Failed to load worker source for PulseSync native audio tap: ${sourceUrl}`);
    }

    (0, eval)(`${patchWorkerSource(workerSource)}\n//# sourceURL=${sourceUrl}?pulsesync-native-audio-tap`);
}

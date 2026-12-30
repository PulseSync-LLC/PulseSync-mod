import { getYnison, ownedByOtherDevice } from './nativeYnison';
import { controlUpload, currentUpload, localPlaybackStatus, sameUpload, watchUpload } from './ugcAudio';
import { NativeUploadPlayer, reportUploadPlayback } from './ugcPlayer';
import { isUploadLink, resolveUploadLink } from './ugcSource';
import type { ListeningUgcLink, MusicDesktopBridge } from '../../../../shared/musicDesktop';
import type { YnisonLocalSnapshot } from './nativeYnison';
import type { ListeningFrame } from './protocol';
import type { Upload } from './ugcAudio';
import type { UploadPlaybackFailure } from './ugcPlayer';
import type { UploadResolution } from './ugcSource';

type Desktop = MusicDesktopBridge['pulsesync']['player'];
type Selection = {
    roomId: string;
    epoch: number;
    hostUserId: string;
    streamId: string;
    state: 'active' | 'stopped' | 'failed';
};
type Scope = Selection & { upload: Upload | null };
type Request = Extract<ListeningUgcLink, { type: 'request' }>;
type Attempt = {
    request: Request;
    phase: 'offer' | 'pending' | 'sent' | 'loading';
    offerTimer?: number;
    retryAt?: number;
    deadline: number;
    expiresAt: number;
    output?: NativeUploadPlayer;
};

const owner = 'pulsesync-listening-ugc';
const playbackError = 'Не удалось воспроизвести трек по ссылке. Повторить можно в меню комнаты.';
const recoveryError = 'Не удалось восстановить воспроизведение трека. Повторить можно в меню комнаты.';
const connectionError = 'Не удалось связаться с ведущим. Повторить можно в меню комнаты.';
const offerWaitMs = 1000;

function source(scope: Scope, status: string, position: number, duration: number | null, rate: number) {
    const durationMs = duration && Number.isFinite(duration) && duration > 0 ? Math.round(duration) : null;

    return {
        ugc: { roomId: scope.roomId, epoch: scope.epoch, metadata: scope.upload?.metadata },
        capturedAtMs: Date.now(),
        items: [{ trackId: 'ugc-' + scope.streamId, albumId: null }],
        currentIndex: 0,
        repeatMode: 'none',
        shuffle: false,
        status,
        positionMs: Math.round(Math.max(0, Math.min(durationMs ?? 86400000, position))),
        durationMs,
        playbackRate: rate,
        reason: null,
        synchronization: null,
        confirmedTargetId: null,
    };
}

export function installUgc(desktop: Desktop, currentFrame: () => ListeningFrame | null, update: () => void) {
    let scope: Scope | undefined;
    let previous: (Selection & { playId: string | null }) | undefined;
    let unwatch: (() => void) | undefined;
    let sharing: AbortController | undefined;
    let resolving: Promise<UploadResolution> | undefined;
    let releaseTimer: number | undefined;
    let attempt: Attempt | undefined;
    let restoring = 0;
    const requests = new Map<string, Omit<Request, 'type' | 'transport'>>();
    const offered = new Set<string>();

    function listenerStream(frame: ListeningFrame) {
        const streamId = frame.ugc?.streamId;
        const marker = 'ugc-' + streamId;

        return frame.role === 'listener' &&
            streamId &&
            frame.queue.some((item) => item.trackId === marker) &&
            (!frame.target || frame.target.item.trackId === marker)
            ? streamId
            : null;
    }

    function valid(session: Scope, frame = currentFrame()) {
        return Boolean(
            scope === session &&
            frame?.ugc &&
            frame.roomId === session.roomId &&
            frame.epoch === session.epoch &&
            frame.ugc.hostUserId === session.hostUserId &&
            !ownedByOtherDevice() &&
            (session.upload
                ? frame.role === 'host' && sameUpload(session.upload)
                : listenerStream(frame) === session.streamId),
        );
    }

    function releaseOutput(current: Attempt) {
        const output = current.output;

        if (!output) {
            return;
        }

        current.output = undefined;
        restoring++;
        void output
            .close()
            .catch(() => {
                console.warn('[PulseSync] Unable to restore the previous playback queue');
            })
            .finally(() => {
                restoring--;
                update();
            });
    }

    function stopPlayback() {
        const previous = attempt;

        attempt = undefined;
        window.clearTimeout(previous?.offerTimer);

        if (previous) {
            releaseOutput(previous);
        }
    }

    function stop() {
        if (scope) {
            scope.state = 'stopped';
        }

        unwatch?.();
        unwatch = undefined;
        sharing?.abort();
        sharing = undefined;
        window.clearTimeout(releaseTimer);
        releaseTimer = undefined;
        resolving = undefined;
        requests.clear();
        offered.clear();
        stopPlayback();
    }

    function reset(reason?: 'frame_expired' | 'device_taken_over') {
        if (scope) {
            if (reason) {
                attempt?.output?.report(reason, 'reset');
            }

            const { upload, ...selection } = scope;

            previous = { ...selection, playId: upload?.playId ?? null };
            scope = undefined;
            stop();
        }
    }

    function fail(session: Scope, message: string) {
        if (scope !== session) {
            return;
        }

        stop();
        session.state = 'failed';
        void window.pulsesyncApi?.showToast(message, {}, owner).catch(() => undefined);
        update();
    }

    function activate(session: Scope, streamId?: string) {
        session.state = 'active';

        if (session.upload) {
            try {
                session.streamId = streamId || crypto.randomUUID();
                sharing = new AbortController();
                unwatch = watchUpload(session.upload, () => {
                    if (scope === session) {
                        reset();
                        update();
                    }
                });

                if (currentFrame()?.ugc?.listenerIds.length) {
                    void rawLink(session.upload, sharing);
                }
            } catch {
                fail(session, 'Не удалось поделиться треком. Повторить можно в меню комнаты.');
            }
        }
    }

    function rawLink(upload: Upload, grant: AbortController) {
        if (!resolving) {
            const signal = AbortSignal.any([grant.signal, AbortSignal.timeout(8000)]);

            resolving = resolveUploadLink(upload, signal).catch((): UploadResolution => ({
                diagnostic: { active: 'lookup_error' },
            }));
            void resolving.then(({ url }) => {
                if (grant.signal.aborted) {
                    return;
                }

                if (url) {
                    releaseTimer = window.setTimeout(() => {
                        resolving = undefined;
                        releaseTimer = undefined;
                    }, 5000);
                } else {
                    resolving = undefined;
                }
            });
        }

        return resolving;
    }

    async function respond(session: Scope, peerId: string, requestId?: string) {
        const grant = sharing;
        const { upload, roomId, epoch, streamId } = session;
        const audience = currentFrame()?.ugc;

        if (!grant || !upload || audience?.streamId !== streamId || !audience.listenerIds.includes(peerId)) {
            return;
        }

        const base = { roomId, epoch, streamId, peerId, requestId: requestId ?? streamId };
        const retry = requestId && offered.has(peerId) && !requests.has(peerId);

        offered.add(peerId);
        requests.set(peerId, base);

        const { url: primaryUrl, alternateUrl, diagnostic } = await rawLink(upload, grant);
        const url = retry && alternateUrl ? alternateUrl : primaryUrl;
        const frame = currentFrame();

        if (
            grant.signal.aborted ||
            !valid(session, frame) ||
            session.state !== 'active' ||
            frame?.ugc?.streamId !== streamId ||
            !frame.ugc.listenerIds.includes(peerId) ||
            requests.get(peerId) !== base
        ) {
            return;
        }

        requests.delete(peerId);

        if (url) {
            await desktop.sendListeningUgcLink!({ ...base, type: requestId ? 'link' : 'offer', url }, diagnostic);
        } else if (requestId) {
            await desktop.sendListeningUgcLink!({ ...base, type: 'unavailable' }, diagnostic);
        }
    }

    function start(session: Scope, waitForOffer: boolean) {
        stopPlayback();

        const now = performance.now();
        const { roomId, epoch, streamId, hostUserId } = session;
        const request: Request = {
            roomId,
            epoch,
            streamId,
            peerId: hostUserId,
            requestId: waitForOffer ? streamId : crypto.randomUUID(),
            type: 'request',
            transport: 'raw',
        };

        attempt = {
            request,
            phase: waitForOffer ? 'offer' : 'pending',
            offerTimer: waitForOffer ? window.setTimeout(update, offerWaitMs) : undefined,
            deadline: now + offerWaitMs,
            expiresAt: now + 15000,
        };
    }

    function queueRequest(current: Attempt, retryAt?: number) {
        window.clearTimeout(current.offerTimer);
        current.phase = 'pending';
        current.request = { ...current.request, requestId: crypto.randomUUID() };
        current.retryAt = retryAt;
    }

    function retryRequest(session: Scope, current: Attempt, delayMs: number) {
        if (attempt !== current || current.phase !== 'sent' || !valid(session)) {
            return;
        }

        const retryAt = performance.now() + delayMs;

        if (current.retryAt === undefined && retryAt < current.expiresAt) {
            queueRequest(current, retryAt);
            update();
        } else {
            fail(session, connectionError);
        }
    }

    function sendRequest() {
        const current = attempt;
        const session = scope;

        if (
            !session ||
            !current ||
            current.phase !== 'pending' ||
            performance.now() < (current.retryAt ?? 0) ||
            !valid(session)
        ) {
            return;
        }

        const request = current.request;
        const rejected = () => {
            if (request === current.request) {
                retryRequest(session, current, 500);
            }
        };

        current.phase = 'sent';
        current.deadline =
            current.retryAt === undefined ? Math.min(performance.now() + 3000, current.expiresAt) : current.expiresAt;
        void desktop.sendListeningUgcLink!(request).then((result) => {
            if (!result.ok) {
                rejected();
            }
        }, rejected);
    }

    function receive(session: Scope, current: Attempt, reply: Exclude<ListeningUgcLink, Request>) {
        if (reply.type === 'unavailable') {
            fail(session, 'Ведущему не удалось получить ссылку на MP3. Повторить можно в меню комнаты.');

            return;
        }

        if (!isUploadLink(reply.url)) {
            if (reply.type !== 'offer') {
                reportUploadPlayback('invalid_link', 'failed');
                fail(session, playbackError);
            }

            return;
        }

        window.clearTimeout(current.offerTimer);
        current.phase = 'loading';
        current.deadline = performance.now() + 12000;

        try {
            const active = () => attempt === current && current.phase === 'loading' && valid(session);
            const failed: UploadPlaybackFailure = (reason, operation) => {
                if (!active()) {
                    return;
                }

                const sourceError = reason === 'operation_error' || reason === 'media_error';

                if (sourceError && reply.type === 'offer' && performance.now() < current.expiresAt) {
                    current.output?.report(reason, 'retry_link', operation);
                    releaseOutput(current);
                    queueRequest(current);
                    update();
                } else {
                    current.output?.report(reason, 'failed', operation);
                    fail(session, sourceError ? playbackError : recoveryError);
                }
            };

            current.output = new NativeUploadPlayer(reply.url, active, failed, update);
            update();
        } catch {
            reportUploadPlayback('operation_error', 'failed', 'install');
            fail(session, playbackError);
        }
    }

    const unsubscribe = desktop.onListeningUgcLink?.((link) => {
        const session = scope;
        const frame = currentFrame();

        if (
            !session ||
            session.state !== 'active' ||
            !valid(session, frame) ||
            link.roomId !== session.roomId ||
            link.epoch !== session.epoch ||
            link.streamId !== session.streamId ||
            frame?.ugc?.streamId !== session.streamId
        ) {
            return;
        }

        if (link.type === 'request' && link.transport === 'raw' && session.upload) {
            void respond(session, link.peerId, link.requestId).catch(() => undefined);
        } else if (
            link.type !== 'request' &&
            !session.upload &&
            link.peerId === session.hostUserId &&
            attempt &&
            (link.type === 'offer' ? attempt.phase === 'offer' : attempt.phase === 'sent') &&
            link.requestId === attempt.request.requestId &&
            performance.now() < attempt.deadline
        ) {
            receive(session, attempt, link);
        }
    });

    function hostSource(snapshot = getYnison()?.getLocalPlaybackSnapshot?.()) {
        const session = scope;
        const status = snapshot?.status;

        if (
            !session?.upload ||
            !sharing ||
            !valid(session) ||
            session.state !== 'active' ||
            snapshot?.localTrackId !== session.upload.id ||
            !status ||
            !Number.isFinite(status.progress_ms)
        ) {
            return null;
        }

        const state = snapshot.playbackStatus;

        return source(
            session,
            state === 'playing' || state === 'paused' ? state : 'buffering',
            status.progress_ms,
            status.duration_ms,
            status.playback_speed,
        );
    }

    function prepare(frame: ListeningFrame, snapshot?: YnisonLocalSnapshot) {
        if (scope && !valid(scope, frame)) {
            reset(ownedByOtherDevice() ? 'device_taken_over' : undefined);
        }

        const { roomId, epoch, ugc } = frame;

        if (!roomId || !ugc || ownedByOtherDevice() || !unsubscribe || !desktop.sendListeningUgcLink) {
            return null;
        }

        if (!scope) {
            const upload =
                frame.role === 'host' && snapshot?.localTrackId ? currentUpload(snapshot.localTrackId) : null;

            const streamId = listenerStream(frame);

            if (!upload && !streamId) {
                return null;
            }

            const resume =
                previous?.roomId === roomId &&
                previous.epoch === epoch &&
                previous.hostUserId === ugc.hostUserId &&
                (upload ? previous.playId === upload.playId : !previous.playId && previous.streamId === ugc.streamId)
                    ? previous
                    : undefined;

            scope = {
                roomId,
                epoch,
                hostUserId: ugc.hostUserId,
                streamId: streamId ?? '',
                upload,
                state: resume?.state ?? 'active',
            };
            previous = undefined;

            if (scope.state === 'active') {
                activate(scope, resume?.streamId);

                if (!upload) {
                    start(scope, !resume);
                }
            }
        }

        return scope;
    }

    function sync(frame: ListeningFrame, snapshot: YnisonLocalSnapshot | undefined, receivedAt: number) {
        const session = prepare(frame, snapshot);
        const { roomId, epoch, ugc } = frame;

        if (!session || !roomId || !ugc) {
            return null;
        }

        if (session.upload) {
            for (const id of offered) {
                if (!ugc.listenerIds.includes(id) || session.streamId !== ugc.streamId) {
                    offered.delete(id);
                    requests.delete(id);
                }
            }

            if (session.state === 'active' && session.streamId === ugc.streamId) {
                for (const id of ugc.listenerIds) {
                    if (!offered.has(id)) {
                        void respond(session, id).catch(() => undefined);
                    }
                }
            }

            return hostSource(snapshot);
        }

        const target = frame.target?.confirmationId ? frame.target : null;
        let actual: ReturnType<NativeUploadPlayer['sync']> = null;
        const current = attempt;

        if (current) {
            try {
                const output = current.output;

                if (!restoring && output && (output.hasBinding || localPlaybackStatus(snapshot) !== 'playing')) {
                    actual = output.sync(frame, receivedAt);
                }

                const now = performance.now();

                if (current.phase === 'loading') {
                    if (actual || !target || target.status === 'buffering') {
                        current.deadline = now + 12000;
                    } else if (attempt === current && now >= current.deadline) {
                        output?.report('playback_timeout', 'failed');
                        fail(session, playbackError);
                    }
                } else if (now >= current.expiresAt) {
                    fail(session, connectionError);
                } else if (current.phase === 'offer' && now >= current.deadline) {
                    queueRequest(current);
                } else if (current.phase === 'sent' && now >= current.deadline) {
                    retryRequest(session, current, 0);
                }
            } catch {
                current.output?.report('operation_error', 'failed');
                fail(session, playbackError);
            }
        }

        const failed = session.state === 'failed';
        const stopped = session.state === 'stopped';
        const durationMs = actual?.durationMs ?? target?.durationMs ?? null;

        return {
            ...source(
                session,
                actual && target ? target.status : 'buffering',
                actual?.positionMs ?? 0,
                durationMs,
                actual?.rate ?? target?.playbackRate ?? 1,
            ),
            ugc: { roomId, epoch, requestId: attempt?.request.requestId },
            reason: failed ? 'playback_failed' : stopped ? 'track_unavailable' : null,
            synchronization: actual || failed || stopped ? null : ('preparing' as const),
            confirmedTargetId: actual ? (target?.confirmationId ?? null) : null,
        };
    }

    return {
        prepare,
        sync,
        sendRequest,
        reset,
        hostSource,
        async applyCommand(frame: ListeningFrame, current: () => boolean) {
            const session = scope;

            if (
                !session?.upload ||
                !valid(session) ||
                !sharing ||
                frame.ugc?.streamId !== session.streamId ||
                !frame.command ||
                (frame.command.item && frame.command.item.trackId !== 'ugc-' + session.streamId)
            ) {
                throw new Error('upload_changed');
            }

            await controlUpload(frame.command.action, session.upload, current);

            if (!valid(session) || !sharing) {
                throw new Error('upload_changed');
            }
        },
        get hasUpload() {
            return Boolean(scope?.upload);
        },
        get controlsPlayer() {
            return restoring > 0 || Boolean(attempt?.output?.ownsPlayer);
        },
        get action() {
            if (!scope) {
                return null;
            }

            const active = scope.state === 'active';

            if (scope.upload) {
                return active ? 'Перестать делиться' : 'Поделиться треком';
            }

            return active ? 'Пропустить трек' : 'Слушать трек';
        },
        toggle() {
            if (!scope || !valid(scope)) {
                return;
            }

            if (scope.state === 'active') {
                stop();
            } else {
                activate(scope);

                if (!scope.upload) {
                    start(scope, false);
                }
            }

            update();
        },
        dispose() {
            reset();
            previous = undefined;
            unsubscribe?.();
        },
    };
}

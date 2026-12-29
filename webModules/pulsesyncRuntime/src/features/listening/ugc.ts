import { getYnison, ownedByOtherDevice } from './nativeYnison';
import {
    controlUpload,
    currentUpload,
    localPlaybackStatus,
    sameUpload,
    UploadOutput,
    uploadOutputState,
    watchUpload,
} from './ugcAudio';
import { NativeUploadState } from './ugcPlayer';
import { isUploadLink, resolveUploadLink } from './ugcSource';
import type { ListeningUgcLink, MusicDesktopBridge } from '../../../../shared/musicDesktop';
import type { YnisonLocalSnapshot } from './nativeYnison';
import type { ListeningFrame } from './protocol';
import type { Upload } from './ugcAudio';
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
    nativeState: NativeUploadState;
    phase: 'waiting' | 'pending' | 'sent' | 'loading';
    retryAt?: number;
    deadline: number;
    output?: UploadOutput;
};

const owner = 'pulsesync-listening-ugc';
const playbackError = 'Не удалось воспроизвести трек по ссылке. Повторить можно в меню комнаты.';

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
    let attempt: Attempt | undefined;
    const requests = new Map<string, string>();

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
                : frame.role === 'listener' && frame.ugc.streamId === session.streamId),
        );
    }

    function stopPlayback() {
        const previous = attempt;

        attempt = undefined;
        previous?.output?.close();
        previous?.nativeState.close();
    }

    function stop() {
        if (scope) {
            scope.state = 'stopped';
        }

        unwatch?.();
        unwatch = undefined;
        sharing?.abort();
        sharing = undefined;
        resolving = undefined;
        requests.clear();
        stopPlayback();
    }

    function reset() {
        if (scope) {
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
            } catch {
                fail(session, 'Не удалось поделиться треком. Повторить можно в меню комнаты.');
            }
        }
    }

    function rawLink(upload: Upload, grant: AbortController) {
        if (!resolving) {
            const signal = AbortSignal.any([grant.signal, AbortSignal.timeout(8000)]);

            resolving = resolveUploadLink(upload, signal)
                .catch((): UploadResolution => ({ diagnostic: { active: 'lookup_error' } }))
                .finally(() => {
                    if (sharing === grant) {
                        resolving = undefined;
                    }
                });
        }

        return resolving;
    }

    async function respond(session: Scope, request: Request) {
        const { roomId, epoch, streamId, peerId, requestId } = request;
        const grant = sharing;
        const { upload } = session;

        if (!grant || !upload || !currentFrame()?.ugc?.listenerIds.includes(peerId)) {
            return;
        }

        requests.set(peerId, requestId);

        const { url, diagnostic } = await rawLink(upload, grant);
        const frame = currentFrame();

        if (
            grant.signal.aborted ||
            !valid(session, frame) ||
            session.state !== 'active' ||
            frame?.ugc?.streamId !== streamId ||
            !frame.ugc.listenerIds.includes(peerId) ||
            requests.get(peerId) !== requestId
        ) {
            return;
        }

        requests.delete(peerId);

        const base = { roomId, epoch, streamId, peerId, requestId };

        await desktop.sendListeningUgcLink!(
            url ? { ...base, type: 'link', url } : { ...base, type: 'unavailable' },
            diagnostic,
        );
    }

    function start(session: Scope, retryAt?: number) {
        stopPlayback();

        const { roomId, epoch, streamId, hostUserId } = session;
        const request: Request = {
            roomId,
            epoch,
            streamId,
            peerId: hostUserId,
            requestId: crypto.randomUUID(),
            type: 'request',
            transport: 'raw',
        };

        attempt = {
            request,
            nativeState: new NativeUploadState(),
            retryAt,
            phase: 'waiting',
            deadline: performance.now() + 15000,
        };
    }

    function retryRequest(session: Scope, current: Attempt) {
        if (attempt !== current || current.phase !== 'sent' || !valid(session)) {
            return;
        }

        if (current.retryAt === undefined) {
            start(session, performance.now() + 500);
            update();
        } else {
            fail(session, 'Не удалось связаться с ведущим. Повторить можно в меню комнаты.');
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
            !valid(session) ||
            !currentFrame()?.target
        ) {
            return;
        }

        current.phase = 'sent';
        current.deadline = performance.now() + 15000;

        const rejected = () => retryRequest(session, current);

        void desktop.sendListeningUgcLink!(current.request).then((result) => {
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
            fail(session, playbackError);

            return;
        }

        current.phase = 'loading';
        current.deadline = performance.now() + 12000;

        try {
            current.output = new UploadOutput(reply.url, () => {
                if (attempt === current && valid(session)) {
                    fail(session, playbackError);
                }
            });
            update();
        } catch {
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
            void respond(session, link).catch(() => undefined);
        } else if (
            (link.type === 'link' || link.type === 'unavailable') &&
            !session.upload &&
            link.peerId === session.hostUserId &&
            attempt?.phase === 'sent' &&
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

    function sync(frame: ListeningFrame, snapshot: YnisonLocalSnapshot | undefined, receivedAt: number) {
        if (scope && !valid(scope, frame)) {
            reset();
        }

        const { roomId, epoch, ugc } = frame;

        if (!roomId || !ugc || ownedByOtherDevice() || !unsubscribe || !desktop.sendListeningUgcLink) {
            return null;
        }

        if (!scope) {
            const upload =
                frame.role === 'host' && snapshot?.localTrackId ? currentUpload(snapshot.localTrackId) : null;

            if (
                !upload &&
                !(frame.role === 'listener' && ugc.streamId && frame.target?.item.trackId === 'ugc-' + ugc.streamId)
            ) {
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
                streamId: upload ? '' : ugc.streamId!,
                upload,
                state: resume?.state ?? 'active',
            };
            previous = undefined;

            if (scope.state === 'active') {
                activate(scope, resume?.streamId);
            }
        }

        const session = scope;

        if (session.upload) {
            for (const id of requests.keys()) {
                if (!ugc.listenerIds.includes(id) || session.streamId !== ugc.streamId) {
                    requests.delete(id);
                }
            }

            return hostSource(snapshot);
        }

        const target = frame.target?.item.trackId === 'ugc-' + session.streamId ? frame.target : null;
        const silent = ['idle', 'paused', 'stopped', 'ended'].includes(localPlaybackStatus(snapshot) ?? '');

        if (session.state === 'active' && !attempt && target) {
            start(session);
        }

        let actual: ReturnType<UploadOutput['sync']> = null;
        const current = attempt;

        if (current) {
            const output = uploadOutputState(silent);

            if (current.phase === 'waiting' || current.phase === 'pending') {
                current.phase = output.error || !target ? 'waiting' : 'pending';
            }

            try {
                actual = current.output?.sync(frame, receivedAt, target ? output.volume : null) ?? null;

                if (current.phase === 'sent') {
                    if (performance.now() >= current.deadline) {
                        retryRequest(session, current);
                    }
                } else if (actual || !target || target.status === 'buffering') {
                    current.deadline = performance.now() + 12000;
                } else if (performance.now() >= current.deadline) {
                    fail(session, output.error ?? playbackError);
                }
            } catch {
                fail(session, playbackError);
            }
        }

        const failed = session.state === 'failed';
        const stopped = session.state === 'stopped';
        const durationMs = actual?.durationMs ?? target?.durationMs ?? null;

        if (session.state === 'active' && silent) {
            attempt?.nativeState.sync(ugc.metadata, target, actual);
        }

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

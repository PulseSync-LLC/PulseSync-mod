import { getPlayerInstance } from '../../core/values';
import { removeTrackReplacement, setTrackReplacement } from '../addonCapabilities';
import { getYnison, ownedByOtherDevice } from './nativeYnison';
import { waitForPlayback } from './playbackWait';
import { record } from './protocol';
import { targetPositionTolerance } from './ynison';
import type { ListeningUgcPlaybackDiagnostic } from '../../../../shared/musicDesktop';
import type { ListeningFrame, UploadMetadata } from './protocol';
import type { PulseSyncPlayer } from '../../contracts';
import type { YnisonController } from './nativeYnison';

const coverPattern =
    /^(?:avatars\.(?:mds\.yandex\.net|yandex\.net|yandex\.ru)|music-avatars\.music\.yandex\.net)\/get-music[\w-]*\/(?:[\w-][\w.-]*\/){1,6}%%$/u;

function label(value: unknown): string | undefined {
    const text = typeof value === 'string' ? value.trim() : '';

    if (!text || /[\p{Cc}\u2028\u2029\u202a-\u202e\u2066-\u2069]|:\/\/|\\|^\//u.test(text)) {
        return;
    }

    return (
        text
            .slice(0, 160)
            .replace(/\p{Cs}/gu, '')
            .trimEnd() || undefined
    );
}

export function uploadMetadata(value: unknown): UploadMetadata | undefined {
    const meta = record(value);
    const title = label(meta.title);

    if (!title) {
        return;
    }

    const artists = label(
        Array.isArray(meta.artists)
            ? meta.artists
                  .map((artist) => label(record(artist).name))
                  .filter(Boolean)
                  .join(', ')
            : meta.artists,
    );
    const result: UploadMetadata = { title };

    if (artists) {
        result.artists = artists;
    }

    const album = Array.isArray(meta.albums) ? record(meta.albums[0]) : {};

    for (const uri of [meta.coverUri, meta.ogImage, album.coverUri, meta.imageUrl]) {
        if (typeof uri !== 'string' || uri.length > 540) {
            continue;
        }

        const cover = uri.replace(/^(?:https?:)?\/\//u, '').replace(/\/(?:%25%25|orig|\d+x\d+)$/u, '/%%');

        if (cover.length <= 512 && coverPattern.test(cover)) {
            result.coverUri = cover;
            break;
        }
    }

    return result;
}

type Target = NonNullable<ListeningFrame['target']>;
type Playback = Record<string, any>;
type Operation = ListeningUgcPlaybackDiagnostic['operation'];
type Reason = ListeningUgcPlaybackDiagnostic['reason'];
export type UploadPlaybackFailure = (reason: Reason, operation: Operation) => void;

const recoveryDelays = [0, 250, 750];
const recoveryWindowMs = 12000;

export function reportUploadPlayback(
    reason: Reason,
    action: ListeningUgcPlaybackDiagnostic['action'],
    operation: Operation = 'sync',
    attempt = 0,
) {
    try {
        const status = getPlayerInstance()?.state?.playerState?.status?.value;

        window.musicDesktop?.player?.reportDiagnostic?.({
            kind: 'listening-ugc',
            reason,
            action,
            operation,
            attempt,
            status: status === 'mediaElementError' ? 'error' : (status ?? 'unknown'),
        });
    } catch {}
}

function mainPlayback(player: PulseSyncPlayer | null): Playback | undefined {
    try {
        return player?.playbackController?.getPlayback?.();
    } catch {
        return undefined;
    }
}

function captureQueue(playback: Playback) {
    const { currentContext, queueState, playerState } = playback.state;

    return {
        context: currentContext.value,
        contextEntityPairs: queueState.entityList.value,
        order: queueState.order.value,
        index: queueState.index.value,
        targetRepeat: queueState.repeat.value,
        targetShuffle: queueState.shuffle.value,
        liveIndex: queueState.livePlayableIndex.value,
        canBePlayedParams: { filterParams: queueState.filterParams.value },
        progress: { ...playerState.progress.value },
        speed: playerState.speed.value,
    };
}

function restoreQueue(playback: Playback, saved: ReturnType<typeof captureQueue>) {
    const { queueController, contextController, hooks, state } = playback;

    playback.unbindPlayer();

    try {
        contextController.currentContext = saved.context;
        playback.lastStableContext = saved.context;
        hooks.afterContextSet.call();

        // Reuse the native pairs and order. Recreating the old context from ids would reshuffle it.
        if (saved.contextEntityPairs.length) {
            queueController.setupQueueWithBatch(saved);
            state.queueState.livePlayableIndex.value = saved.liveIndex;
            state.queueState.currentEntity.value.positionSec = saved.progress.position;
        } else {
            queueController.queue.setEntityList([]);
            queueController.queue.setOrder([]);
            queueController.queue.setRepeatMode(saved.targetRepeat);
            state.queueState.shuffle.value = saved.targetShuffle;
        }

        state.playerState.progress.value = saved.progress;

        if (saved.context) {
            hooks.afterSetupQueue.call();
        }
    } finally {
        playback.bindPlayer();
    }
}

function expectedPosition(target: Target, receivedAt: number) {
    const elapsed = target.status === 'playing' ? Math.max(0, performance.now() - receivedAt) * target.playbackRate : 0;

    return Math.min(target.durationMs ?? 86400000, target.positionMs + elapsed);
}

function trackMeta(id: string, metadata: UploadMetadata | undefined, durationMs: number) {
    const { title = 'Загруженный трек', artists, coverUri } = metadata ?? {};

    return {
        id,
        realId: '',
        type: 'music',
        trackSource: 'UGC',
        available: true,
        title,
        artists: artists ? [{ id: '', name: artists, available: false }] : [],
        albums: [],
        coverUri,
        duration: durationMs / 1000,
        durationMs,
    };
}

function refreshTrack(playback: Playback, metadata: UploadMetadata | undefined, durationMs: number) {
    const { queueController, state } = playback;
    const pair = state.queueState.currentEntity.value;
    const { meta } = pair.entity.data;
    const next = metadata && trackMeta(meta.id, metadata, durationMs);

    if (
        meta.durationMs === durationMs &&
        (!next ||
            (meta.title === next.title &&
                meta.artists[0]?.name === next.artists[0]?.name &&
                meta.coverUri === next.coverUri))
    ) {
        return pair;
    }

    // A link may arrive before its metadata. Notify the native currentEntity observers without restarting the audio.
    const updated = queueController.factory.createContextEntityPair(pair.context, pair.entity);

    updated.positionSec = pair.positionSec;
    updated.lastSeekPosition = pair.lastSeekPosition;
    updated.lastChangeMethod = pair.lastChangeMethod;
    pair.entity.data.meta = next ?? { ...meta, duration: durationMs / 1000, durationMs };
    playback.unbindPlayer();

    try {
        queueController.queue.setEntityList([updated]);
    } finally {
        playback.bindPlayer();
    }

    return updated;
}

export class NativeUploadPlayer {
    private readonly id = crypto.randomUUID();
    private readonly requestId: string;
    private readonly active: () => boolean;
    private readonly failed: UploadPlaybackFailure;
    private readonly update: () => void;
    private binding?: {
        player: PulseSyncPlayer;
        controller?: YnisonController;
        playback: Playback;
        context: Playback;
        saved: ReturnType<typeof captureQueue>;
    };
    private setup?: Promise<void>;
    private closed = false;
    private pending?: { operation: Promise<unknown>; name: Operation; start: boolean; cleanup?: () => void };
    private recovery?: { reason: Reason; operation: Operation; retryAt: number };
    private recoveries: number[] = [];
    private readonly speedOverrides = new WeakMap<Playback, { original: number; applied: number }>();
    private metadata?: UploadMetadata;
    private latest?: { frame: ListeningFrame; receivedAt: number };
    private readonly metadataDeadline = performance.now() + 200;
    private nextSeekAt = 0;

    constructor(
        link: { url: string; requestId: string },
        active: () => boolean,
        failed: UploadPlaybackFailure,
        update: () => void,
    ) {
        this.requestId = link.requestId;
        this.active = active;
        this.failed = failed;
        this.update = update;
        setTrackReplacement(this.id, link.url, this.id);
    }

    private bindingLoss(): Reason | undefined {
        const binding = this.binding;

        if (!binding) {
            return;
        }

        const { player, controller, playback, context } = binding;

        if (player !== getPlayerInstance() || playback !== mainPlayback(player)) {
            return 'player_changed';
        }

        if (controller !== getYnison()) {
            return 'controller_changed';
        }

        const current = playback.state.currentContext.value;

        if (current !== context) {
            return current && current === context.pulseSyncYnisonSuccessor ? 'ynison_restore' : 'context_changed';
        }

        if (playback.state.queueState.currentEntity.value?.entity.data.meta.id !== this.id) {
            return 'entity_changed';
        }
    }

    get hasBinding() {
        return Boolean(this.binding);
    }

    get ownsPlayer() {
        return this.hasBinding && !this.bindingLoss();
    }

    private get hasMediaError() {
        const state = this.binding?.playback.state;
        const player = state?.currentMediaPlayer.value;
        const owner = player?.currentMediaPlayer ?? player;
        const playId = state?.queueState.currentEntity.value?.entity.playId;

        return Boolean(
            state?.playerState.status.value === 'mediaElementError' ||
            (playId && owner?.activePlayId === playId && owner.currentAudioElement?.value?.error),
        );
    }

    report(reason: Reason, action: ListeningUgcPlaybackDiagnostic['action'], operation = this.pending?.name ?? 'sync') {
        const issue = reason === 'playback_timeout' && this.hasMediaError ? 'media_error' : reason;

        reportUploadPlayback(issue, action, operation, this.recoveries.length);
    }

    private recover(reason: Reason) {
        const now = performance.now();
        const operation = this.pending?.name ?? 'sync';

        this.recoveries = this.recoveries.filter((time) => now - time < recoveryWindowMs);

        const delay = recoveryDelays[this.recoveries.length];

        if (delay === undefined) {
            this.failed(reason, operation);

            return;
        }

        this.recoveries.push(now);
        this.recovery = { reason, operation, retryAt: now + delay };
        this.report(reason, 'recover', operation);
        this.nextSeekAt = 0;
        this.setup = this.releaseBinding(this.setup);
        this.run(this.setup, 'release');
    }

    private recovered() {
        if (this.recovery) {
            this.report(this.recovery.reason, 'recovered', this.recovery.operation);
            this.recovery = undefined;
        }
    }

    private current = () => !this.closed && this.active();

    private async install(target: Target, receivedAt: number) {
        const controller = getYnison();
        const current = () => this.current() && controller === getYnison();

        if (controller && !(await waitForPlayback(controller, current, performance.now() + 5000))) {
            return;
        }

        const player = getPlayerInstance();
        const playback = mainPlayback(player);

        if (!player?.factory || !playback || !current() || ownedByOtherDevice()) {
            return;
        }

        const context = player.factory.createContext({
            data: { type: 'various', from: 'pulsesync-listening', meta: { id: this.id }, pulseSyncSharedUpload: true },
        });
        const saved = captureQueue(playback);
        const override = this.speedOverrides.get(playback);

        if (override && saved.speed === override.applied) {
            saved.speed = override.original;
        }

        const stillCurrent = () =>
            current() &&
            player === getPlayerInstance() &&
            playback === mainPlayback(player) &&
            playback.state.currentContext.value === saved.context &&
            !ownedByOtherDevice();

        try {
            await playback.stop({ triggerAfterMediaEndPlaying: false });
        } catch (error) {
            if (stillCurrent()) {
                throw error;
            }

            return;
        }

        if (!stillCurrent()) {
            return;
        }

        this.binding = { player, controller, playback, context, saved };

        const meta = trackMeta(this.id, this.metadata, target.durationMs ?? 0);

        await playback.setContext({
            context,
            entitiesData: [
                {
                    type: 'music',
                    meta,
                    loadEntityMeta: false,
                    pulseSyncSharedUpload: true,
                    pulseSyncSharedRequestId: this.requestId,
                },
            ],
            loadContextMeta: false,
            queueParams: { index: 0, repeat: 'none', shuffle: false },
            progress: { position: expectedPosition(target, receivedAt) / 1000, duration: meta.durationMs / 1000 },
        });

        if (this.current() && this.ownsPlayer) {
            const position = expectedPosition(target, receivedAt) / 1000;

            playback.state.queueState.currentEntity.value.positionSec = position;
            playback.state.playerState.progress.value = { position, duration: meta.durationMs / 1000, loaded: 0 };
        }
    }

    private play(playback: Playback, entity: Playback) {
        const player = playback.mediaController.getMediaPlayerForEntity(entity);
        const owner = player?.currentMediaPlayer ?? player;
        const audio: HTMLMediaElement | undefined = owner?.currentAudioElement?.value;
        const operation = playback.play();

        if (!audio?.addEventListener || !owner?.setProgress) {
            this.run(operation, 'play');

            return;
        }

        const align = async () => {
            const latest = this.latest;
            const target = latest?.frame.target;

            if (
                this.pending?.operation !== operation ||
                !this.current() ||
                !this.ownsPlayer ||
                !latest ||
                !target?.confirmationId ||
                target.status !== 'playing' ||
                !entity.playId ||
                owner.activePlayId !== entity.playId ||
                playback.state.currentMediaPlayer.value !== player ||
                (player.currentMediaPlayer ?? player) !== owner ||
                owner.currentAudioElement.value !== audio ||
                audio.seeking ||
                audio.error
            ) {
                return;
            }

            const expected = expectedPosition(target, latest.receivedAt);

            if (Math.abs(audio.currentTime * 1000 - expected) > targetPositionTolerance(latest.frame)) {
                // Sonata's top-level seek restarts a pending play. Seek the loaded media instead.
                await owner.setProgress(expected / 1000);
            }
        };
        const onReady = () => void align().catch(() => {});
        const options = { capture: true, once: true };

        audio.addEventListener('canplay', onReady, options);
        this.run(operation, 'play', () => audio.removeEventListener('canplay', onReady, options));
    }

    private run(operation: Promise<unknown>, name: Operation, cleanup?: () => void) {
        const start = name === 'play' || name === 'resume';

        this.pending?.cleanup?.();
        this.pending = { operation, name, start, cleanup };

        void operation
            .catch((error: unknown) => {
                if (
                    this.pending?.operation === operation &&
                    this.current() &&
                    !(error instanceof DOMException && error.name === 'AbortError')
                ) {
                    const lost = this.bindingLoss();

                    if (lost) {
                        this.recover(lost);
                    } else {
                        this.failed(this.hasMediaError ? 'media_error' : 'operation_error', name);
                    }
                }
            })
            .finally(() => {
                if (this.pending?.operation !== operation) {
                    return;
                }

                this.pending.cleanup?.();
                this.pending = undefined;

                const installed = name === 'install' && this.hasBinding;
                const playing = start && this.binding?.playback.state.playerState.status.value === 'playing';

                if (this.current() && (name === 'release' || installed || playing)) {
                    this.update();
                }
            });
    }

    sync(frame: ListeningFrame, receivedAt: number) {
        const target = frame.target?.confirmationId ? frame.target : null;
        const playing = target?.status === 'playing';

        if (!this.current()) {
            return null;
        }

        this.latest = { frame, receivedAt };
        this.metadata = uploadMetadata(frame.ugc?.metadata) ?? this.metadata;

        if (this.pending?.name === 'install') {
            return null;
        }

        const lost = this.bindingLoss();

        if (lost) {
            this.recover(lost);

            return null;
        }

        if (this.pending && (!this.pending.start || playing)) {
            return null;
        }

        if (!this.binding) {
            if (
                target &&
                target.status !== 'buffering' &&
                performance.now() >= (this.recovery?.retryAt ?? 0) &&
                (this.metadata || performance.now() >= this.metadataDeadline)
            ) {
                this.setup = this.install(target, receivedAt);
                this.run(this.setup, 'install');
            }

            return null;
        }

        const { playback } = this.binding;
        const { playerState, queueState } = playback.state;

        const status = playerState.status.value;

        if (!playing && (this.pending?.start || ['playing', 'loadingMediaSource', 'buffering'].includes(status))) {
            this.run(playback.pause(), 'pause');

            return null;
        }

        if (!target || target.status === 'buffering') {
            return null;
        }

        if (Math.abs(playerState.speed.value - target.playbackRate) > 0.001) {
            this.speedOverrides.set(playback, { original: this.binding.saved.speed, applied: target.playbackRate });
            this.run(playback.setSpeed(target.playbackRate), 'speed');

            return null;
        }

        const expected = expectedPosition(target, receivedAt);
        const progress = playerState.progress.value;
        const tolerance = targetPositionTolerance(frame);

        const player = playback.state.currentMediaPlayer.value;
        const owner = player?.currentMediaPlayer ?? player;
        const audio = owner?.currentAudioElement?.value;
        const entity = queueState.currentEntity.value.entity;
        const ready = owner?.activePlayId === entity.playId && owner?.isActiveSourceReady;
        const durationMs =
            target.durationMs ??
            (ready && Number.isFinite(audio?.duration) && audio.duration > 0
                ? Math.round(audio.duration * 1000)
                : entity.data.meta.durationMs);
        const pair = refreshTrack(playback, this.metadata, durationMs);

        if (['idle', 'stopped', 'ended'].includes(status) || (status === 'paused' && !ready)) {
            if (status === 'ended' && playing && target.durationMs && expected >= target.durationMs - tolerance) {
                return null;
            }

            pair.positionSec = expected / 1000;

            if (playing) {
                this.play(playback, entity);

                return null;
            }

            if (progress.position !== pair.positionSec || progress.duration !== durationMs / 1000) {
                playerState.progress.value = { ...progress, position: pair.positionSec, duration: durationMs / 1000 };
            }

            // Sonata ignores pause() until the first play. Joining a paused room must not start audio.
            if (!ready && (status === 'idle' || status === 'stopped')) {
                playerState.status.value = 'paused';
            }

            this.recovered();

            return { positionMs: expected, durationMs, rate: playerState.speed.value };
        }

        if ((status !== 'playing' && status !== 'paused') || !ready || !audio || audio.error) {
            return null;
        }

        const positionMs = audio.currentTime * 1000;

        if (Math.abs(positionMs - expected) > tolerance) {
            if (
                (status === 'paused' || audio.readyState >= 2) &&
                !audio.seeking &&
                performance.now() >= this.nextSeekAt
            ) {
                this.nextSeekAt = performance.now() + 250;
                this.run(playback.setProgress(expected / 1000), 'seek');
            }

            return null;
        }

        if (playing && status === 'paused') {
            this.run(playback.resume(), 'resume');

            return null;
        }

        if (audio.seeking || audio.ended || audio.readyState < 2 || audio.paused === playing) {
            return null;
        }

        this.recovered();

        return {
            positionMs,
            durationMs:
                Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration * 1000 : target.durationMs,
            rate: playerState.speed.value,
        };
    }

    async close() {
        this.closed = true;
        this.pending?.cleanup?.();
        this.pending = undefined;
        removeTrackReplacement(this.id, this.id);

        await this.releaseBinding(this.setup);

        const playback = mainPlayback(getPlayerInstance());
        const override = playback && this.speedOverrides.get(playback);

        if (
            this.recoveries.length &&
            playback &&
            override &&
            override.original !== override.applied &&
            playback.state.playerState.speed.value === override.applied &&
            ['idle', 'stopped', 'paused'].includes(playback.state.playerState.status.value) &&
            !ownedByOtherDevice()
        ) {
            await playback.setSpeed(override.original);
        }
    }

    private async releaseBinding(setup: Promise<void> | undefined) {
        const binding = this.binding;

        this.binding = undefined;
        await setup?.catch(() => {});

        if (!binding) {
            return;
        }

        const { playback, context, saved } = binding;
        const stillInstalled = () => playback.state.currentContext.value === context;

        if (!stillInstalled()) {
            return;
        }

        try {
            await playback.interrupt();
        } catch {
            if (!stillInstalled()) {
                return;
            }

            try {
                await playback.stop({ triggerAfterMediaEndPlaying: false });
            } catch {
                console.warn('[PulseSync] Unable to stop shared audio before restoring the queue');
            }
        }

        if (!stillInstalled()) {
            return;
        }

        playback.pulseSyncRestoringQueue = true;

        try {
            restoreQueue(playback, saved);

            if (playback.state.playerState.speed.value !== saved.speed) {
                await playback.setSpeed(saved.speed);
            }
        } finally {
            delete playback.pulseSyncRestoringQueue;
        }
    }
}

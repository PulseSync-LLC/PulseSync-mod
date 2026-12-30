import { applyListeningFrame, targetPositionTolerance } from './ynison';
import {
    lockListeningControls,
    ownedByOtherDevice,
    readListeningSource,
    reclaimLocalPlayback,
    currentLocalTrack,
    getYnison,
} from './nativeYnison';
import { isUgcTrack, parseFrame } from './protocol';
import { ListeningRoomPanel } from './roomPanel';
import { installTrackSuggestions } from './trackSuggestions';
import { installUgc } from './ugc';
import { localPlaybackStatus, pauseForUpload } from './ugcAudio';
import type { ListeningFrame } from './protocol';
import type { ListeningSynchronization } from './nativeYnison';

// Only the desktop client can enable the feature. No ticket or raw Ynison state is sent
// through this bridge; Ynison ownership is reduced to a local following failure reason.
export function installListeningRuntime(): void {
    const desktop = window.musicDesktop?.pulsesync.player;

    if (!desktop?.onListeningFrame || !desktop.listeningReady) {
        return;
    }

    let latest: ListeningFrame | null = null;
    let receivedAt = 0;
    let generation = 0;
    let busy = false;
    let retryAt = 0;
    let reason: string | null = null;
    let synchronization: ListeningSynchronization = null;
    let confirmedTargetId: string | null = null;
    let allowTakeover = false;
    let button: HTMLSpanElement | undefined;
    let leavingRoomId: string | null = null;
    let buttonAt = -Infinity;
    let intent = '';
    let scheduled = false;
    let disposed = false;
    const currentFrame = () =>
        !disposed && latest && performance.now() - receivedAt < latest.validForMs ? latest : null;
    const trackSuggestions = installTrackSuggestions(desktop, currentFrame);
    const ugc = installUgc(desktop, currentFrame, () => scheduleProcess());
    const listeningWindow = window as Window & { pulseSyncListeningRole?: ListeningFrame['role'] };
    const publishRole = (frame: ListeningFrame | null) => {
        const role = frame?.enabled && frame.roomId ? frame.role : null;

        if ((listeningWindow.pulseSyncListeningRole ?? null) === role) {
            return;
        }

        listeningWindow.pulseSyncListeningRole = role;
        window.dispatchEvent(new Event('pulsesync:listening-role-change'));
    };
    let warnedLocalTrack: string | null = null;
    let waitingForUpload: { id: string; since: number } | null = null;
    let lastSource: ReturnType<typeof readListeningSource> = null;
    let lastSourceAt = 0;
    const commands = new Set<string>();
    const disable = () => {
        latest = null;
        ugc.reset();
        trackSuggestions.sync();
        intent = '';
        lastSource = null;
        warnedLocalTrack = null;
        waitingForUpload = null;
        roomPanel.close();
        publishRole(null);
        generation++;
        reason = null;
        synchronization = null;
        confirmedTargetId = null;
        allowTakeover = false;
        lockListeningControls(0);
        button?.remove();
        button = undefined;
    };
    const resumePlayback = () => {
        try {
            if (reclaimLocalPlayback()) {
                allowTakeover = true;
                reason = null;
                generation++;
                roomPanel.close();
            }
        } catch {
            reason = 'device_taken_over';
            roomPanel.error('Не удалось продолжить воспроизведение на этом устройстве.');
        }
    };
    const roomPanel = new ListeningRoomPanel({
        getRoom: async (roomId) => desktop.getListeningRoom?.(roomId) ?? { ok: false },
        leave: () => leaveRoom(),
        openClient: () => {
            roomPanel.close();
            desktop.openListeningRoom?.();
        },
        resume: resumePlayback,
        toggleUgc: () => {
            roomPanel.close();
            ugc.toggle();
        },
        member: async (roomId, userId, action) =>
            desktop.changeListeningMember?.(roomId, userId, action) ?? { ok: false },
    });
    const openRoom = (anchor?: HTMLElement) => {
        if (anchor) {
            roomPanel.toggle(anchor, latest?.roomId ?? null);
        }
    };
    const onRoomClick = (event: Event) => {
        const anchor = (event as CustomEvent<{ anchor?: unknown }>).detail?.anchor;

        openRoom(anchor instanceof HTMLElement ? anchor : button);
    };
    const leaveRoom = () => {
        const frame = latest;
        const roomId = frame?.roomId;

        if (
            !roomId ||
            frame.canLeave !== true ||
            leavingRoomId ||
            !desktop.leaveListeningRoom ||
            performance.now() - receivedAt >= frame.validForMs
        ) {
            return;
        }

        leavingRoomId = roomId;
        ugc.reset();
        updateButton(true);
        void desktop
            .leaveListeningRoom(roomId)
            .then((result) => {
                if (!result.ok) {
                    throw new Error('Leave failed');
                }
            })
            .catch(() => {
                if (latest?.roomId !== roomId || disposed) {
                    return;
                }

                roomPanel.error('Не удалось выйти из комнаты. Проверьте соединение с PulseSync и попробуйте ещё раз.');
            })
            .finally(() => {
                leavingRoomId = null;

                if (!disposed && latest) {
                    updateButton(true);
                }
            });
    };
    const updateButton = (force = false) => {
        roomPanel.sync(latest?.roomId ?? null, leavingRoomId !== null, reason === 'device_taken_over', ugc.action);

        if (!force && performance.now() - buttonAt < 1000) {
            return;
        }

        buttonAt = performance.now();

        const target = document.querySelector('[data-test-id="PLAYERBAR_DESKTOP_PLAY_QUEUE_BUTTON"]')?.parentElement;

        if (!target) {
            return;
        }

        if (!button?.isConnected) {
            button = document.createElement('span');
            button.dataset.pulsesyncListening = 'true';
            button.addEventListener('pulsesync:native-control-activate', () => {
                openRoom(button);
            });
            target.append(button);
        }

        const label = latest?.roomId ? 'Открыть комнату совместного прослушивания' : 'Совместное прослушивание';
        const control = JSON.stringify({
            kind: 'icon-button',
            icon: 'twoUsers',
            disabled: leavingRoomId !== null,
            label,
            tooltip: label,
            variant: 'text',
            size: 's',
        });

        if (button.getAttribute('data-pulsesync-native-control') !== control) {
            button.setAttribute('data-pulsesync-native-control', control);
        }
    };
    const onFrame = (value: unknown) => {
        const frame = parseFrame(value);

        if (!frame || !frame.enabled) {
            disable();

            return;
        }

        const nextIntent = JSON.stringify([
            frame.roomId,
            frame.epoch,
            frame.role,
            frame.ugc?.streamId,
            frame.queue,
            frame.repeatMode,
            frame.shuffle,
            frame.command,
            frame.target?.item.itemId,
            frame.target?.status,
            frame.target?.playbackRate,
            frame.target?.confirmationId,
        ]);
        const now = performance.now();

        if (!frame.ugc || (latest && now - receivedAt >= latest.validForMs)) {
            ugc.reset();
        }

        const expected = latest?.target
            ? latest.target.positionMs +
              (latest.target.status === 'playing' ? (now - receivedAt) * latest.target.playbackRate : 0)
            : 0;
        const seek =
            frame.target &&
            latest?.target &&
            Math.abs(frame.target.positionMs - expected) > targetPositionTolerance(frame);

        if (nextIntent !== intent || seek || (latest && now - receivedAt >= latest.validForMs)) {
            generation++;
            synchronization = frame.target || frame.command ? 'preparing' : null;
            confirmedTargetId = null;
            retryAt = 0;

            if (reason !== 'device_taken_over') {
                reason = null;
            }
        }

        intent = nextIntent;

        if (frame.role === 'host' && !frame.command && reason !== 'device_taken_over') {
            reason = null;
        }

        if (latest?.roomId !== frame.roomId || latest?.epoch !== frame.epoch) {
            commands.clear();
            lastSource = null;
            waitingForUpload = null;
            reason = null;
            allowTakeover = false;
        }

        latest = frame;
        receivedAt = performance.now();

        if (frame.role === 'listener' && frame.roomId !== leavingRoomId && currentFrame()) {
            ugc.prepare(frame);
        }

        trackSuggestions.sync();
        publishRole(frame);
        lockListeningControls(frame.role === 'listener' ? receivedAt + frame.validForMs : 0);
        updateButton(true);
        scheduleProcess();
    };
    const processFrame = () => {
        const frame = latest;

        if (!frame) {
            return;
        }

        if (performance.now() - receivedAt >= frame.validForMs) {
            disable();

            return;
        }

        const remote = ownedByOtherDevice();

        if (!remote) {
            allowTakeover = false;
        }

        if (remote && !allowTakeover) {
            reason = 'device_taken_over';
            confirmedTargetId = null;
        } else if (reason === 'device_taken_over') {
            reason = null;
        }

        lockListeningControls(
            frame.role === 'listener' && reason !== 'device_taken_over' ? receivedAt + frame.validForMs : 0,
        );

        if (!frame.roomId) {
            ugc.reset();
            updateButton();

            return;
        }

        const snapshot = getYnison()?.getLocalPlaybackSnapshot?.();
        const localTrack = frame.role === 'host' && frame.roomId ? currentLocalTrack(snapshot) : null;
        const marked = frame.queue.some((item) => isUgcTrack(item.trackId));
        const receiving = frame.role === 'listener' && marked;
        const uploadSource = leavingRoomId === frame.roomId ? null : ugc.sync(frame, snapshot, receivedAt);
        const pendingUpload =
            localTrack &&
            snapshot?.localTrackId &&
            frame.ugc &&
            !ugc.hasUpload &&
            !remote &&
            leavingRoomId !== frame.roomId;

        if (!pendingUpload || ['error', 'failed', 'stopped', 'ended'].includes(snapshot.playbackStatus)) {
            waitingForUpload = null;
        } else if (waitingForUpload?.id !== localTrack) {
            waitingForUpload = { id: localTrack, since: performance.now() };
        }

        const preparing = waitingForUpload && performance.now() - waitingForUpload.since < 2000;
        const unavailable =
            localTrack &&
            !ugc.hasUpload &&
            !remote &&
            (!pendingUpload || (!preparing && snapshot?.playbackStatus === 'playing'));

        updateButton();

        if (!unavailable) {
            warnedLocalTrack = null;
        } else if (warnedLocalTrack !== localTrack && leavingRoomId !== frame.roomId) {
            warnedLocalTrack = localTrack;
            void window.pulsesyncApi
                ?.showToast(
                    'Не удалось поделиться локальным треком. Проверьте подключение и версии PulseSync и мода.',
                    {},
                    'pulsesync-listening',
                )
                .catch(() => undefined);
        }

        const nativeSource =
            !uploadSource && !localTrack
                ? readListeningSource(reason, snapshot, synchronization, confirmedTargetId)
                : null;
        const source =
            uploadSource ??
            nativeSource ??
            (localTrack || (frame.role === 'host' && marked)
                ? {
                      capturedAtMs: Date.now(),
                      items: [],
                      currentIndex: 0,
                      status: 'buffering' as const,
                      positionMs: 0,
                      durationMs: null,
                      playbackRate: 1,
                      reason: 'track_unavailable' as const,
                      synchronization: preparing ? ('preparing' as const) : null,
                      confirmedTargetId: null,
                  }
                : null);

        if (source && frame.roomId) {
            const now = performance.now();
            const changed =
                !lastSource ||
                lastSource.reason !== source.reason ||
                lastSource.synchronization !== source.synchronization ||
                lastSource.confirmedTargetId !== source.confirmedTargetId ||
                lastSource.status !== source.status ||
                lastSource.currentIndex !== source.currentIndex ||
                ('repeatMode' in source && lastSource.repeatMode !== source.repeatMode) ||
                ('shuffle' in source && lastSource.shuffle !== source.shuffle) ||
                lastSource.playbackRate !== source.playbackRate ||
                lastSource.durationMs !== source.durationMs ||
                JSON.stringify('ugc' in lastSource ? lastSource.ugc : null) !==
                    JSON.stringify('ugc' in source ? source.ugc : null) ||
                JSON.stringify(lastSource.items) !== JSON.stringify(source.items) ||
                Math.abs(
                    source.positionMs -
                        (lastSource.positionMs +
                            (source.status === 'playing' ? (now - lastSourceAt) * source.playbackRate : 0)),
                ) > 100;

            if (changed || now - lastSourceAt >= 1000) {
                desktop.reportListeningSource?.(source);
                lastSource = {
                    ...source,
                    repeatMode: 'repeatMode' in source ? source.repeatMode : 'none',
                    shuffle: 'shuffle' in source ? source.shuffle : false,
                };
                lastSourceAt = now;
            }

            if (receiving && uploadSource) {
                ugc.sendRequest();
            }
        }

        if (
            busy ||
            ugc.controlsPlayer ||
            performance.now() < retryAt ||
            reason === 'device_taken_over' ||
            (localTrack && !uploadSource && !marked) ||
            (receiving && localPlaybackStatus(snapshot) !== 'playing') ||
            (!receiving &&
                !frame.target &&
                frame.role === 'listener' &&
                (!snapshot?.playerState || snapshot.playerState.status.paused)) ||
            (!frame.target && !frame.command && frame.role !== 'listener')
        ) {
            return;
        }

        if (frame.command && commands.has(frame.command.commandId)) {
            return;
        }

        const currentGeneration = generation,
            capturedAt = receivedAt;
        const current = () =>
            latest !== null && generation === currentGeneration && performance.now() - receivedAt < latest.validForMs;
        const targetId = frame.target?.confirmationId ?? null;

        busy = true;

        const uploadCommand = frame.role === 'host' && (marked || Boolean(uploadSource));
        const applying = receiving
            ? pauseForUpload(() => current() && !ugc.controlsPlayer)
            : uploadCommand
              ? ugc.applyCommand(frame, current)
              : applyListeningFrame(frame, capturedAt, current, snapshot, targetId !== confirmedTargetId);

        void applying
            .then(() => {
                if (!current()) {
                    return;
                }

                reason = null;
                synchronization = null;
                confirmedTargetId = targetId;

                if (receiving && localPlaybackStatus(getYnison()?.getLocalPlaybackSnapshot?.()) !== 'playing') {
                    scheduleProcess();
                }

                if (frame.command) {
                    commands.add(frame.command.commandId);

                    if (commands.size > 32) {
                        commands.delete(commands.values().next().value!);
                    }

                    const actual = uploadCommand ? ugc.hostSource() : readListeningSource(null);

                    if (actual) {
                        desktop.reportListeningSource?.(actual);
                    }

                    desktop.reportListeningApplied?.({
                        commandId: frame.command.commandId,
                        ok: !uploadCommand || Boolean(actual),
                        source: actual,
                    });
                }
            })
            .catch((error: unknown) => {
                if (!current()) {
                    return;
                }

                retryAt = performance.now() + 2000;
                confirmedTargetId = null;

                const code = error instanceof Error ? error.message : null;

                synchronization =
                    code === 'sync_timeout' ? 'timeout' : code === 'ynison_unavailable' ? 'preparing' : null;
                reason =
                    code === 'ynison_unavailable' || (code === 'sync_timeout' && frame.role === 'listener')
                        ? null
                        : 'playback_failed';

                if (frame.command) {
                    desktop.reportListeningApplied?.({ commandId: frame.command.commandId, ok: false });
                }
            })
            .finally(() => {
                busy = false;
            });
    };
    const scheduleProcess = () => {
        if (scheduled || disposed) {
            return;
        }

        scheduled = true;
        queueMicrotask(() => {
            scheduled = false;

            if (!disposed) {
                processFrame();
            }
        });
    };
    const timer = window.setInterval(scheduleProcess, 250);
    const unsubscribe = desktop.onListeningFrame(onFrame);

    window.addEventListener('pulsesync:local-playback-change', scheduleProcess);
    window.addEventListener('pulsesync:listening-room', onRoomClick);

    window.addEventListener(
        'pagehide',
        () => {
            disposed = true;
            window.clearInterval(timer);
            window.removeEventListener('pulsesync:local-playback-change', scheduleProcess);
            window.removeEventListener('pulsesync:listening-room', onRoomClick);
            unsubscribe();
            disable();
            trackSuggestions.dispose();
            ugc.dispose();
        },
        { once: true },
    );
    desktop.listeningReady();
}

import { createEntityId, getPlayerInstance } from '../../core/values';
import { closeModal, showTrackModal } from '../nativeModals';
import { readResource } from '../resourceReads';
import { ownedByOtherDevice } from './nativeYnison';
import { record, uuid } from './protocol';

import type { MusicDesktopBridge, SuggestedListeningTrack } from '../../../../shared/musicDesktop';
import type { ListeningFrame } from './protocol';

const owner = 'pulsesync-listening-suggestion';
const menuSlot = 'listeningTrackContextMenu';
const catalogId = (id: unknown): id is string => typeof id === 'string' && /^\d{1,32}$/u.test(id);

function notifyMenuChange() {
    document.dispatchEvent(new CustomEvent('pulsesync:native-slot-change', { detail: menuSlot }));
}

function readTrack(value: unknown): SuggestedListeningTrack | null {
    const { trackId, albumId, title } = record(value);

    if (!catalogId(trackId) || !(albumId === null || catalogId(albumId)) || typeof title !== 'string') {
        return null;
    }

    const label = title.trim();

    return label && label.length <= 160 && !/\p{Cc}/u.test(label) ? { trackId, albumId, title: label } : null;
}

async function loadTrackDetails(track: SuggestedListeningTrack, signal: AbortSignal) {
    const response = await readResource(
        { resource: 'tracks', method: 'getTracksMeta' },
        { trackIds: [createEntityId(track.trackId, track.albumId)] },
        signal,
    );
    const details = record(Array.isArray(response) ? response[0] : null);
    const artists = Array.isArray(details.artists)
        ? details.artists
              .map((artist) => record(artist).name)
              .filter((name): name is string => typeof name === 'string' && Boolean(name.trim()))
              .join(', ')
        : undefined;
    const album = record(Array.isArray(details.albums) ? details.albums[0] : null);
    const cover = details.coverUri || album.coverUri;

    return { artists, coverUri: typeof cover === 'string' && cover ? cover : undefined };
}

function toast(message: string) {
    void window.pulsesyncApi?.showToast(message, {}, owner).catch(() => undefined);
}

export function installTrackSuggestions(
    desktop: MusicDesktopBridge['pulsesync']['player'],
    currentFrame: () => ListeningFrame | null,
) {
    let menu: HTMLSpanElement | undefined;
    let sending: { roomId: string; epoch: number } | undefined;
    let pending: { id: string; roomId: string; epoch: number; timer: number; catalog: AbortController } | undefined;

    const close = () => {
        if (pending) {
            const { id, timer, catalog } = pending;

            pending = undefined;
            window.clearTimeout(timer);
            catalog.abort();
            void closeModal(id, owner);
        }
    };

    const frameFor = (role: ListeningFrame['role']) => {
        const frame = currentFrame();

        return frame?.trackSuggestions && frame.role === role && frame.roomId ? frame : null;
    };

    const isCurrent = (roomId: string, epoch: number, role: ListeningFrame['role']) => {
        const frame = frameFor(role);

        return frame?.roomId === roomId && frame.epoch === epoch;
    };

    const send = async (event: Event) => {
        const frame = frameFor('listener');

        if (!frame?.roomId || !desktop.suggestListeningTrack || sending) {
            return;
        }

        const { roomId, epoch } = frame;
        const request = { roomId, epoch };

        sending = request;

        try {
            const context = record(JSON.parse((event as CustomEvent<string>).detail));
            const track = readTrack({ trackId: context.id, albumId: context.albumId ?? null, title: context.title });

            if (!track) {
                toast('Можно предложить только трек из каталога Яндекс Музыки');

                return;
            }

            const result = await desktop.suggestListeningTrack(roomId, epoch, track);

            if (sending !== request || !isCurrent(roomId, epoch, 'listener')) {
                return;
            }

            if (result.ok) {
                toast('Трек предложен ведущему');
            } else if (result.error === 'RATE_LIMITED') {
                toast('Подождите немного, прежде чем предлагать следующий трек');
            } else {
                toast('Ведущий сейчас не может получить предложение');
            }
        } catch {
            if (sending === request && isCurrent(roomId, epoch, 'listener')) {
                toast('Не удалось отправить предложение');
            }
        } finally {
            if (sending === request) {
                sending = undefined;
            }
        }
    };

    const receive = async (value: unknown) => {
        const { roomId, epoch, suggestionId, validForMs, track: rawTrack } = record(value);
        const track = readTrack(rawTrack);

        if (
            pending ||
            !uuid(suggestionId) ||
            !track ||
            !Number.isSafeInteger(validForMs) ||
            validForMs < 1 ||
            validForMs > 30000 ||
            !isCurrent(roomId, epoch, 'host')
        ) {
            return;
        }

        const deadline = performance.now() + validForMs;
        const catalog = new AbortController();

        pending = { id: suggestionId, roomId, epoch, timer: window.setTimeout(close, validForMs), catalog };

        try {
            const accepted = await showTrackModal(
                {
                    title: 'Предложение трека',
                    message: track.title,
                    confirmLabel: 'Поставить следующим',
                    cancelLabel: 'Отклонить',
                },
                () => loadTrackDetails(track, catalog.signal),
                owner,
                suggestionId,
            );

            if (
                !accepted ||
                pending?.id !== suggestionId ||
                performance.now() >= deadline ||
                !isCurrent(roomId, epoch, 'host')
            ) {
                return;
            }

            const player = getPlayerInstance();

            if (ownedByOtherDevice() || typeof player?.injectNext !== 'function') {
                throw new Error('Queue unavailable');
            }

            await player.injectNext({
                entitiesData: [{ type: 'unloaded', meta: { id: createEntityId(track.trackId, track.albumId) } }],
            });
        } catch {
            if (isCurrent(roomId, epoch, 'host')) {
                toast('Не удалось поставить предложенный трек следующим');
            }
        } finally {
            if (pending?.id === suggestionId) {
                close();
            }
        }
    };

    const unsubscribe = desktop.onListeningTrackSuggestion?.((value) => void receive(value));
    const onActivate = (event: Event) => void send(event);
    const removeMenu = () => {
        const wasConnected = menu?.isConnected;

        menu?.removeEventListener('pulsesync:native-slot-activate', onActivate);
        menu?.remove();
        menu = undefined;

        if (wasConnected) {
            notifyMenuChange();
        }
    };

    return {
        sync() {
            if (sending && !isCurrent(sending.roomId, sending.epoch, 'listener')) {
                sending = undefined;
            }

            if (pending && !isCurrent(pending.roomId, pending.epoch, 'host')) {
                close();
            }

            if (!frameFor('listener') || !desktop.suggestListeningTrack) {
                removeMenu();
            } else if (!menu?.isConnected) {
                removeMenu();
                menu = document.createElement('span');
                menu.hidden = true;
                menu.dataset.pulsesyncAddonId = owner;
                menu.dataset.pulsesyncNativeSlot = menuSlot;
                menu.dataset.pulsesyncNativeSlotItemId = 'suggest-track';
                menu.dataset.pulsesyncNativeSlotPayload = JSON.stringify({
                    label: 'Предложить трек',
                    icon: 'playNext',
                });
                menu.addEventListener('pulsesync:native-slot-activate', onActivate);
                document.body.append(menu);
                notifyMenuChange();
            }
        },
        dispose() {
            sending = undefined;
            unsubscribe?.();
            removeMenu();
            close();
        },
    };
}

import type { ListeningRoomDetails } from '../../../../shared/musicDesktop';

type Options = {
    getRoom: (roomId: string) => Promise<{ ok: boolean; room?: ListeningRoomDetails }>;
    leave: () => void;
    openClient: () => void;
    resume: () => void;
    toggleUgc: () => void;
    member: (roomId: string, userId: string, action: 'transfer' | 'kick') => Promise<{ ok: boolean; error?: string }>;
};

export type ListeningPanelSnapshot = {
    anchor: HTMLElement;
    roomId: string | null;
    room?: ListeningRoomDetails;
    loading: boolean;
    busy: boolean;
    remote: boolean;
    ugcAction: string | null;
    toggleUgc: () => void;
    error: string | null;
    close: () => void;
    leave: () => void;
    openClient: () => void;
    resume: () => void;
    member: (userId: string, action: 'transfer' | 'kick') => void;
};

const listeners = new Set<() => void>();
let snapshot: ListeningPanelSnapshot | null = null;

export const getListeningRoomPanel = () => snapshot;

export function subscribeListeningRoomPanel(listener: () => void): () => void {
    listeners.add(listener);

    return () => listeners.delete(listener);
}

function publish(value: ListeningPanelSnapshot | null): void {
    snapshot = value;
    listeners.forEach((listener) => listener());
}

function validRoom(value: unknown, roomId: string): value is ListeningRoomDetails {
    const room = value as ListeningRoomDetails | undefined;

    return Boolean(
        room &&
        room.roomId === roomId &&
        typeof room.connected === 'boolean' &&
        Array.isArray(room.participants) &&
        room.participants.length <= 10 &&
        room.participants.every(
            (participant) =>
                participant &&
                typeof participant.userId === 'string' &&
                participant.userId.length <= 128 &&
                typeof participant.name === 'string' &&
                participant.name.length > 0 &&
                participant.name.length <= 128 &&
                (participant.avatarUrl === null ||
                    (typeof participant.avatarUrl === 'string' && participant.avatarUrl.length <= 1024)) &&
                ['host', 'listener'].includes(participant.role) &&
                typeof participant.self === 'boolean' &&
                ['online', 'reconnecting'].includes(participant.connection) &&
                (participant.canTransfer === undefined || typeof participant.canTransfer === 'boolean') &&
                (participant.canKick === undefined || typeof participant.canKick === 'boolean'),
        ),
    );
}

export class ListeningRoomPanel {
    private timer?: number;
    private generation = 0;
    private pending = false;
    private busy = false;
    private remote = false;
    private ugcAction: string | null = null;
    private memberBusy = false;
    private readonly options: Options;

    constructor(options: Options) {
        this.options = options;
    }

    toggle(anchor: HTMLElement, roomId: string | null): void {
        if (snapshot) {
            this.close();

            return;
        }

        publish({
            anchor,
            roomId,
            loading: Boolean(roomId),
            busy: this.busy,
            remote: this.remote,
            ugcAction: this.ugcAction,
            toggleUgc: this.options.toggleUgc,
            error: null,
            close: () => this.close(),
            leave: this.options.leave,
            openClient: this.options.openClient,
            resume: this.options.resume,
            member: (userId, action) => void this.changeMember(userId, action),
        });

        if (roomId) {
            this.timer = window.setInterval(() => void this.refresh(), 5000);
            void this.refresh();
        }
    }

    sync(roomId: string | null, busy: boolean, remote: boolean, ugcAction: string | null): void {
        this.busy = busy;
        this.remote = remote;
        this.ugcAction = ugcAction;

        if (!snapshot) {
            return;
        }

        if (snapshot.roomId !== roomId) {
            this.close();

            return;
        }

        const combinedBusy = busy || this.memberBusy;

        if (snapshot.busy !== combinedBusy || snapshot.remote !== remote || snapshot.ugcAction !== ugcAction) {
            publish({ ...snapshot, busy: combinedBusy, remote, ugcAction });
        }
    }

    error(message: string): void {
        if (snapshot) {
            publish({ ...snapshot, error: message });
        }
    }

    close(): void {
        if (!snapshot) {
            return;
        }

        this.generation++;
        window.clearInterval(this.timer);
        this.pending = false;
        this.memberBusy = false;
        publish(null);
    }

    private async changeMember(userId: string, action: 'transfer' | 'kick'): Promise<void> {
        if (!snapshot?.roomId || snapshot.busy || !snapshot.room?.connected) {
            return;
        }

        const participant = snapshot.room.participants.find((entry) => entry.userId === userId);

        if (
            !participant ||
            (action === 'transfer'
                ? participant.canTransfer !== true || participant.connection !== 'online'
                : participant.canKick !== true)
        ) {
            return;
        }

        const roomId = snapshot.roomId;
        const generation = this.generation;

        this.memberBusy = true;
        publish({ ...snapshot, busy: true, error: null });

        try {
            const result = await this.options.member(roomId, userId, action);

            if (!result.ok) {
                throw new Error('Member action failed');
            }
        } catch {
            if (snapshot && generation === this.generation) {
                this.error(
                    action === 'kick'
                        ? 'Не удалось исключить участника. Попробуйте ещё раз.'
                        : 'Не удалось передать управление. Попробуйте ещё раз.',
                );
            }
        } finally {
            if (generation === this.generation) {
                this.memberBusy = false;

                if (snapshot) {
                    publish({ ...snapshot, busy: this.busy });
                }

                if (!snapshot?.error) {
                    await this.refresh();
                }
            }
        }
    }

    private async refresh(): Promise<void> {
        if (!snapshot?.roomId || this.pending || this.busy || this.memberBusy) {
            return;
        }

        if (!snapshot.anchor.isConnected) {
            this.close();

            return;
        }

        this.pending = true;

        const generation = this.generation;
        const roomId = snapshot.roomId;

        try {
            const result = await this.options.getRoom(roomId);

            if (!snapshot || generation !== this.generation) {
                return;
            }

            if (!result.ok || !validRoom(result.room, roomId)) {
                throw new Error('Room unavailable');
            }

            if (snapshot.loading || snapshot.error || JSON.stringify(snapshot.room) !== JSON.stringify(result.room)) {
                publish({ ...snapshot, room: result.room, loading: false, error: null });
            }
        } catch {
            if (snapshot && generation === this.generation) {
                publish({
                    ...snapshot,
                    loading: false,
                    error: 'Не удалось загрузить участников. Повторяем подключение…',
                });
            }
        } finally {
            if (generation === this.generation) {
                this.pending = false;
            }
        }
    }
}

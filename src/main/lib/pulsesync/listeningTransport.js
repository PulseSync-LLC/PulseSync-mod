'use strict';

const CHANNELS = {
    ready: 'pulsesync:listening:ready',
    source: 'pulsesync:listening:source',
    applied: 'pulsesync:listening:applied',
    open: 'pulsesync:listening:open',
    leave: 'pulsesync:listening:leave',
    room: 'pulsesync:listening:room',
    member: 'pulsesync:listening:member',
    suggest: 'pulsesync:listening:suggest',
    suggestion: 'pulsesync:listening:suggestion',
    frame: 'pulsesync:listening:frame',
};
const disabled = () => ({ protocolVersion: 1, enabled: false, role: null, roomId: null, epoch: 0, revision: 0, validForMs: 0, target: null, command: null, queue: [] });
const hello = { protocolVersion: 1, targetConfirmation: true, trackSuggestions: true };

function bindListeningSocket(manager, socket) {
    socket.on('connect', () => {
        if (manager.listeningReady) socket.emit('LISTENING_HELLO', hello);
    });
    socket.on('LISTENING_FRAME', (frame) => {
        if (!manager.clientAuthorized || frame?.protocolVersion !== 1 || JSON.stringify(frame).length > 16384) return;
        if (!manager.webContents.isDestroyed()) manager.webContents.send(CHANNELS.frame, frame);
    });
    socket.on('LISTENING_TRACK_SUGGESTION', (suggestion) => {
        if (!manager.clientAuthorized || !suggestion || JSON.stringify(suggestion).length > 2048) return;
        if (!manager.webContents.isDestroyed()) manager.webContents.send(CHANNELS.suggestion, suggestion);
    });
    socket.on('disconnect', () => {
        if (!manager.webContents.isDestroyed()) manager.webContents.send(CHANNELS.frame, disabled());
    });
}

function registerListeningIpc(registry, manager, window) {
    const trusted = (event) => !window.isDestroyed() && event.sender === window.webContents && event.senderFrame === window.webContents.mainFrame;
    registry.on(CHANNELS.ready, (event) => {
        if (!trusted(event)) return;
        manager.listeningReady = true;
        if (manager.socket?.connected) manager.socket.emit('LISTENING_HELLO', hello);
    });
    for (const [channel, message] of [
        [CHANNELS.leave, 'LISTENING_LEAVE'],
        [CHANNELS.room, 'LISTENING_ROOM'],
        [CHANNELS.member, 'LISTENING_MEMBER'],
        [CHANNELS.suggest, 'LISTENING_TRACK_SUGGEST'],
    ])
        registry.handle(channel, async (event, value) => {
            if (!trusted(event) || !manager.socket?.connected || !manager.clientAuthorized) return { ok: false, error: 'UNAVAILABLE' };
            if (typeof value?.roomId !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value.roomId))
                return { ok: false, error: 'INVALID_PAYLOAD' };
            try {
                const payload = { roomId: value.roomId };
                if (message === 'LISTENING_MEMBER') {
                    if (
                        typeof value.userId !== 'string' ||
                        !value.userId.trim() ||
                        value.userId.trim() !== value.userId ||
                        value.userId.length > 128 ||
                        !['transfer', 'kick'].includes(value.action)
                    )
                        return { ok: false, error: 'INVALID_PAYLOAD' };
                    payload.userId = value.userId;
                    payload.action = value.action;
                }
                if (message === 'LISTENING_TRACK_SUGGEST') {
                    const { epoch, track } = value;
                    const catalogId = (id) => typeof id === 'string' && /^\d{1,32}$/u.test(id);
                    if (
                        !Number.isSafeInteger(epoch) ||
                        epoch < 1 ||
                        !catalogId(track?.trackId) ||
                        !(track.albumId === null || catalogId(track.albumId)) ||
                        typeof track.title !== 'string' ||
                        !track.title.trim() ||
                        track.title.length > 160
                    )
                        return { ok: false, error: 'INVALID_PAYLOAD' };
                    payload.epoch = epoch;
                    payload.track = { trackId: track.trackId, albumId: track.albumId, title: track.title };
                }
                const result = await manager.socket.volatile.timeout(15000).emitWithAck(message, payload);
                return typeof result?.ok === 'boolean' && JSON.stringify(result).length <= 16384 ? result : { ok: false, error: 'UNAVAILABLE' };
            } catch {
                return { ok: false, error: 'UNAVAILABLE' };
            }
        });
    for (const [channel, message] of [
        [CHANNELS.source, 'LISTENING_SOURCE'],
        [CHANNELS.applied, 'LISTENING_APPLIED'],
        [CHANNELS.open, 'LISTENING_OPEN'],
    ]) {
        registry.on(channel, (event, value) => {
            if (!trusted(event) || !manager.socket?.connected || !manager.clientAuthorized) return;
            try {
                if (JSON.stringify(value ?? null).length > 16384) return;
                if (message === 'LISTENING_SOURCE') manager.socket.volatile.emit(message, value);
                else manager.socket.emit(message, value);
            } catch {
                /* Non-serializable player data never crosses the desktop bridge. */
            }
        });
    }
}

module.exports = { bindListeningSocket, registerListeningIpc };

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
    ugcLink: 'pulsesync:listening:ugc-link',
    frame: 'pulsesync:listening:frame',
};
const disabled = () => ({ protocolVersion: 1, enabled: false, role: null, roomId: null, epoch: 0, revision: 0, validForMs: 0, target: null, command: null, queue: [] });
const hello = { protocolVersion: 1, targetConfirmation: true, trackSuggestions: true, ugcLinks: true };
const listenerScopes = new WeakMap();
const uploadStatuses = new Set([
    'ok',
    'missing',
    'source_error',
    'replacement',
    'track_mismatch',
    'not_raw',
    'not_mp3',
    'has_key',
    'no_url',
    'invalid_url',
    'local_only',
    'no_provider',
    'lookup_error',
    'provider_changed',
    'signing_failed',
    'access_denied',
    'not_found',
    'rate_limited',
    'server_error',
    'request_failed',
    'timeout',
]);
const uploadStatus = (value) => (uploadStatuses.has(value) ? value : 'unknown');
const uuid = (id) => typeof id === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/iu.test(id);

function ugcLink(value) {
    const { roomId, epoch, streamId, peerId, requestId, type, transport, url } = value ?? {};
    if (
        !uuid(roomId) ||
        !uuid(streamId) ||
        !uuid(requestId) ||
        (type === 'offer' ? requestId !== streamId : requestId.toLowerCase() === streamId.toLowerCase()) ||
        !Number.isSafeInteger(epoch) ||
        epoch < 1 ||
        typeof peerId !== 'string' ||
        !peerId ||
        peerId.length > 128 ||
        peerId.trim() !== peerId ||
        Object.keys(value).length !== (type === 'unavailable' ? 6 : 7)
    )
        return null;
    const base = { roomId, epoch, streamId, peerId, requestId, type };
    if (type === 'request' && transport === 'raw') return { ...base, transport };
    if ((type === 'offer' || type === 'link') && typeof url === 'string' && url.length <= 4096 && url.startsWith('https://')) return { ...base, url };
    return type === 'unavailable' ? base : null;
}

function sendLive(socket, message, value, acknowledge = false) {
    const buffered = socket.sendBuffer?.length ?? 0;
    const result = acknowledge ? socket.timeout(5000).emitWithAck(message, value) : socket.emit(message, value);
    if (socket.sendBuffer?.length > buffered) {
        socket.sendBuffer.splice(buffered, 1);
        if (acknowledge) void result.catch(() => {});
        return null;
    }
    return result;
}

function releaseUpload(scope) {
    const upload = scope?.upload;
    if (!upload) return;
    scope.upload = undefined;
    upload.url = undefined;
    upload.controller.abort();
}

function getListeningUpload(manager, requestId) {
    const socket = manager?.socket;
    const scope = listenerScopes.get(socket);
    if (manager?.clientAuthorized && socket?.connected && scope?.requestId === requestId && scope?.expiresAt > Date.now()) return scope.upload;
}

function bindListeningSocket(manager, socket) {
    let expiry;
    const clearFrame = () => {
        clearTimeout(expiry);
        releaseUpload(listenerScopes.get(socket));
        listenerScopes.delete(socket);
    };
    socket.on('connect', () => {
        if (manager.listeningReady) socket.emit('LISTENING_HELLO', hello);
    });
    socket.on('LISTENING_FRAME', (value) => {
        if (!manager.clientAuthorized || value?.protocolVersion !== 1 || JSON.stringify(value).length > 16384) return;
        const now = Date.now();
        const remaining = Math.min(value.validForMs, 8000) - Math.max(0, now - value.capturedAtMs);
        if (value.enabled && value.role === 'listener' && uuid(value.ugc?.streamId) && remaining > 0) {
            const { roomId, epoch, ugc } = value;
            const { streamId, hostUserId } = ugc;
            let scope = listenerScopes.get(socket);
            if (!scope || scope.roomId !== roomId || scope.epoch !== epoch || scope.streamId !== streamId || scope.hostUserId !== hostUserId) {
                releaseUpload(scope);
                scope = { roomId, epoch, streamId, hostUserId, requestId: streamId };
                listenerScopes.set(socket, scope);
            }
            scope.expiresAt = now + remaining;
            clearTimeout(expiry);
            expiry = setTimeout(clearFrame, remaining);
            expiry.unref?.();
        } else clearFrame();
        if (!manager.webContents.isDestroyed()) manager.webContents.send(CHANNELS.frame, value);
    });
    socket.on('LISTENING_TRACK_SUGGESTION', (suggestion) => {
        if (!manager.clientAuthorized || !suggestion || JSON.stringify(suggestion).length > 2048) return;
        if (!manager.webContents.isDestroyed()) manager.webContents.send(CHANNELS.suggestion, suggestion);
    });
    socket.on('LISTENING_UGC_LINK', (value) => {
        if (!manager.clientAuthorized || manager.webContents.isDestroyed()) return;
        const link = ugcLink(value);
        if (link?.type === 'unavailable') manager.logger.info('Listening UGC listener received host_unavailable');
        const scope = listenerScopes.get(socket);
        if (
            link?.url &&
            scope?.requestId === link.requestId &&
            !scope.upload &&
            scope.roomId === link.roomId &&
            scope.epoch === link.epoch &&
            scope.streamId === link.streamId &&
            scope.hostUserId === link.peerId
        ) {
            scope.upload = { requestId: link.requestId, url: link.url, controller: new AbortController() };
        }
        if (link) manager.webContents.send(CHANNELS.ugcLink, link);
    });
    socket.on('disconnect', () => {
        clearFrame();
        if (!manager.webContents.isDestroyed()) manager.webContents.send(CHANNELS.frame, disabled());
    });
}

function registerListeningIpc(registry, manager, window) {
    let upload = null;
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
        [CHANNELS.ugcLink, 'LISTENING_UGC_LINK'],
    ])
        registry.handle(channel, async (event, value, diagnostic) => {
            if (!trusted(event) || !manager.socket?.connected || !manager.clientAuthorized) return { ok: false, error: 'UNAVAILABLE' };
            if (!uuid(value?.roomId)) return { ok: false, error: 'INVALID_PAYLOAD' };
            try {
                const payload = message === 'LISTENING_UGC_LINK' ? ugcLink(value) : { roomId: value.roomId };
                if (!payload) return { ok: false, error: 'INVALID_PAYLOAD' };
                if (message === 'LISTENING_UGC_LINK' && payload.type !== 'request') {
                    const active = uploadStatus(diagnostic?.active);
                    const online = diagnostic?.online === undefined ? 'skipped' : uploadStatus(diagnostic.online);
                    manager.logger.info(`Listening UGC host ${payload.type} active=${active} online=${online}`);
                }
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
                const result =
                    message === 'LISTENING_UGC_LINK'
                        ? await sendLive(manager.socket, message, payload, true)
                        : await manager.socket.volatile.timeout(15000).emitWithAck(message, payload);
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
                const socket = manager.socket;
                if (message !== 'LISTENING_SOURCE') {
                    socket.emit(message, value);
                    return;
                }
                const scope = listenerScopes.get(socket);
                if (
                    scope &&
                    (value?.reason === 'device_taken_over' ||
                        (value?.ugc?.roomId === scope.roomId && value.ugc.epoch === scope.epoch && value.items?.[0]?.trackId === 'ugc-' + scope.streamId))
                ) {
                    const requestId = !value.reason && uuid(value.ugc.requestId) ? value.ugc.requestId : null;
                    if (scope.requestId !== requestId) {
                        releaseUpload(scope);
                        scope.requestId = requestId;
                    }
                }
                const next = value?.ugc ? JSON.stringify([value.ugc, value.items?.[0]?.trackId, value.reason]) : null;
                if (next === upload) {
                    socket.volatile.emit(message, value);
                    return;
                }
                if (sendLive(socket, message, value)) upload = next;
            } catch {
                /* Non-serializable player data never crosses the desktop bridge. */
            }
        });
    }
}

module.exports = { bindListeningSocket, getListeningUpload, registerListeningIpc };

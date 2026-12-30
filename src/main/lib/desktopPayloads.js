'use strict';
const { config } = require('../config.js');
const isApplicationLanguage = (value) => {
    return typeof value === 'string' && config.app.systemLanguages.includes(value);
};
const isRecord = (value) => {
    return typeof value === 'object' && value !== null;
};
const isOptionalBoolean = (value) => {
    return typeof value === 'undefined' || typeof value === 'boolean';
};
const isDesktopPlayerState = (value) => {
    return (
        isRecord(value) &&
        !Array.isArray(value) &&
        isOptionalBoolean(value.isPlaying) &&
        isOptionalBoolean(value.canMoveBackward) &&
        isOptionalBoolean(value.canMoveForward)
    );
};
const isDesktopTheme = (value) => {
    return value === 'light' || value === 'dark';
};
const PLAYBACK_TIMING_KEYS = new Set(['entityHooksMs', 'mediaSourceMs', 'mediaHooksMs', 'preloadHooksMs', 'preparationWaitMs', 'canplayMs', 'playMs']);
const LISTENING_UGC_DIAGNOSTIC_KEYS = new Set(['kind', 'reason', 'action', 'operation', 'attempt', 'status']);
const LISTENING_UGC_REASONS = new Set([
    'player_changed',
    'controller_changed',
    'context_changed',
    'entity_changed',
    'media_error',
    'playback_timeout',
    'operation_error',
    'frame_expired',
    'device_taken_over',
    'invalid_link',
    'ynison_restore',
]);
const isDesktopPlaybackDiagnostic = (value) => {
    if (!isRecord(value) || Array.isArray(value)) return false;
    if (value.kind === 'listening-ugc') {
        const keys = Reflect.ownKeys(value);
        return (
            keys.length === LISTENING_UGC_DIAGNOSTIC_KEYS.size &&
            keys.every((key) => LISTENING_UGC_DIAGNOSTIC_KEYS.has(key)) &&
            LISTENING_UGC_REASONS.has(value.reason) &&
            ['recover', 'recovered', 'retry_link', 'failed', 'reset'].includes(value.action) &&
            ['install', 'release', 'play', 'pause', 'resume', 'speed', 'seek', 'sync'].includes(value.operation) &&
            Number.isInteger(value.attempt) &&
            value.attempt >= 0 &&
            value.attempt <= 3 &&
            ['idle', 'playing', 'paused', 'loadingMediaSource', 'buffering', 'stopped', 'ended', 'error', 'unknown'].includes(value.status)
        );
    }
    if (!['transition', 'prepare'].includes(value.kind) || !['standard', 'prepared', 'crossfade'].includes(value.mode)) return false;
    if (!['playing', 'ready', 'cancelled', 'error', 'fallback'].includes(value.outcome)) return false;
    if (typeof value.requestId !== 'string' || !/^\d{1,12}$/.test(value.requestId)) return false;
    if (value.trackId !== null && (typeof value.trackId !== 'string' || !/^[\w:-]{1,128}$/.test(value.trackId))) return false;
    if (typeof value.method !== 'string' || !/^[a-zA-Z]{0,32}$/.test(value.method)) return false;
    if (typeof value.cacheHit !== 'boolean' || !Number.isFinite(value.durationMs) || value.durationMs < 0 || value.durationMs > 3600000) return false;
    if (!isRecord(value.timings) || Array.isArray(value.timings)) return false;
    return Object.entries(value.timings).every(([key, duration]) => PLAYBACK_TIMING_KEYS.has(key) && Number.isFinite(duration) && duration >= 0 && duration <= 3600000);
};
const MAX_PNG_DEFAULT_PATH_LENGTH = 1024;
const MAX_PNG_BUFFER_SIZE = 50 * 1024 * 1024;
const isPngSavePayload = (value) => {
    if (!isRecord(value)) {
        return false;
    }
    const { defaultPath, buffer } = value;
    return (
        typeof defaultPath === 'string' &&
        defaultPath.length > 0 &&
        defaultPath.length <= MAX_PNG_DEFAULT_PATH_LENGTH &&
        !defaultPath.includes('\0') &&
        buffer instanceof ArrayBuffer &&
        buffer.byteLength > 0 &&
        buffer.byteLength <= MAX_PNG_BUFFER_SIZE
    );
};

module.exports = { isApplicationLanguage, isDesktopPlayerState, isDesktopTheme, isPngSavePayload, isDesktopPlaybackDiagnostic };

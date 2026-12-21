const { session: electronSession } = require('electron');
const { EventEmitter } = require('events');
const { DEFAULTS } = require('./constants.js');
const { YandexGlagolError } = require('./errors.js');
const { YandexStationService } = require('./YandexStationService.js');
const { sanitizeJson } = require('./sanitize.js');

const YANDEX_COOKIE_DOMAIN_PATTERN = /(^|\.)yandex\.|(^|\.)ya\.ru$/i;
const COOKIE_REFRESH_DEBOUNCE_MS = 15000;
const SELECTION_SUPERSEDED = { ok: false, code: 'STATION_SELECTION_SUPERSEDED', reason: 'Yandex Station selection was superseded' };
const YANDEX_COOKIE_URLS = [
    'https://iot.quasar.yandex.ru',
    'https://quasar.yandex.net',
    'https://yandex.ru',
    'https://ya.ru',
    'https://music.yandex.ru',
    'https://passport.yandex.ru',
];

function isYandexCookie(cookie) {
    const domain = String(cookie?.domain ?? '').replace(/^\./, '');
    return YANDEX_COOKIE_DOMAIN_PATTERN.test(domain);
}

function cloneCache(value) {
    if (typeof structuredClone === 'function') {
        return structuredClone(value);
    }

    return JSON.parse(JSON.stringify(value));
}

function getCookieKey(cookie) {
    return [cookie.name, cookie.domain, cookie.path].join('|');
}

function normalizePlaybackStateValue(value) {
    if (typeof value !== 'string') return null;

    const state = value.toLowerCase();
    if (['playing', 'play', 'running'].includes(state)) return 'playing';
    if (['paused', 'pause', 'stopped', 'stop', 'idle'].includes(state)) return 'paused';

    return null;
}

function extractStationPlaybackState(value, depth = 0) {
    if (!value || typeof value !== 'object' || depth > 4) return null;

    const directCandidates = [
        value.playerState?.status?.value,
        value.playerState?.status,
        value.player_state?.status?.value,
        value.player_state?.status,
        value.playbackState?.value,
        value.playbackState,
        value.playback_state?.value,
        value.playback_state,
        value.status?.value,
        value.status,
    ];

    for (const candidate of directCandidates) {
        const normalized = normalizePlaybackStateValue(candidate);
        if (normalized) return normalized;
    }

    for (const [key, nestedValue] of Object.entries(value)) {
        const normalizedKey = key.toLowerCase();

        if ((normalizedKey === 'playing' || normalizedKey === 'isplaying') && typeof nestedValue === 'boolean') {
            return nestedValue ? 'playing' : 'paused';
        }

        if ((normalizedKey === 'paused' || normalizedKey === 'ispaused') && typeof nestedValue === 'boolean') {
            return nestedValue ? 'paused' : 'playing';
        }

        if (/playback|player|status|playing|paused/.test(normalizedKey)) {
            const normalized = normalizePlaybackStateValue(nestedValue);
            if (normalized) return normalized;

            const nested = extractStationPlaybackState(nestedValue, depth + 1);
            if (nested) return nested;
        }
    }

    return null;
}

function normalizeStationVolume(value) {
    const numericValue = Number(value);
    if (!Number.isFinite(numericValue)) return null;

    return Math.max(0, Math.min(1, numericValue > 1 ? numericValue / 100 : numericValue));
}

function extractStationVolume(value, depth = 0) {
    if (!value || typeof value !== 'object' || depth > 4) return null;

    const directCandidates = [
        value.volume?.value,
        value.volume,
        value.playerState?.volume?.value,
        value.playerState?.volume,
        value.playerState?.exponentVolume?.value,
        value.playerState?.exponentVolume,
        value.player_state?.volume?.value,
        value.player_state?.volume,
        value.playbackState?.volume?.value,
        value.playbackState?.volume,
        value.playback_state?.volume?.value,
        value.playback_state?.volume,
    ];

    for (const candidate of directCandidates) {
        const normalized = normalizeStationVolume(candidate);
        if (normalized !== null) return normalized;
    }

    for (const [key, nestedValue] of Object.entries(value)) {
        const normalizedKey = key.toLowerCase();

        if (/volume/.test(normalizedKey)) {
            const normalized = normalizeStationVolume(nestedValue);
            if (normalized !== null) return normalized;
        }

        if (/playback|player|state/.test(normalizedKey)) {
            const nested = extractStationVolume(nestedValue, depth + 1);
            if (nested !== null) return nested;
        }
    }

    return null;
}

function getVolumePercent(volume) {
    const normalized = normalizeStationVolume(volume);
    return normalized === null ? null : Math.round(normalized * 100);
}

function hasSameLocalEndpoint(speaker, other) {
    return speaker.localSpeaker.host === other.localSpeaker.host && speaker.localSpeaker.port === other.localSpeaker.port;
}

class YandexStationRuntime extends EventEmitter {
    constructor(options = {}) {
        super();
        this.logger = options.logger ?? console;
        this.session = options.session ?? electronSession.defaultSession;
        this.service =
            options.service ??
            new YandexStationService({
                logger: this.logger,
                mdnsTimeoutMs: options.mdnsTimeoutMs,
                requestTimeoutMs: options.requestTimeoutMs,
            });

        this.accountSpeakersCache = [];
        this.localSpeakersCache = [];
        this.accountSpeakersPromise = null;
        this.localSpeakersPromise = null;
        this.localSpeakersRefreshIntervalMs = options.localSpeakersRefreshIntervalMs ?? DEFAULTS.localSpeakersRefreshIntervalMs;
        this.localSpeakersRefreshInterval = null;
        this.localSpeakersLastLoggedCount = null;
        this.activeSpeakerId = null;
        this.activeSpeaker = null;
        this.speakerSelectionId = 0;
        this.requestedSpeakerId = null;
        this.playbackOperation = Promise.resolve();
        this.suppressPlaybackEventsFor = null;
        this.cookieRefreshTimer = null;
        this.cookieChangedHandler = null;
        this.enabled = false;
        this.runId = 0;
        this.accountSpeakersReady = false;
        this.localSpeakersReady = false;
        this.accountSpeakersRefreshing = false;
        this.localSpeakersRefreshing = false;
        this.activeConnectionInfo = null;
        this.stateMonitorSocket = null;
        this.stateMonitorReconnectTimer = null;
        this.stateMonitorToken = 0;
        this.lastStationPlaybackState = null;
        this.lastStationVolumePercent = null;
    }

    start() {
        if (this.enabled) return;

        this.enabled = true;
        this.runId += 1;
        this.accountSpeakersReady = false;
        this.localSpeakersReady = false;
        this.attachCookieRefresh();
        this.emitStateChanged();

        void this.refreshAccountSpeakers();
        void this.refreshLocalSpeakers();

        this.localSpeakersRefreshInterval = setInterval(() => {
            void this.refreshLocalSpeakers();
        }, this.localSpeakersRefreshIntervalMs);
        this.localSpeakersRefreshInterval.unref?.();
    }

    async stop() {
        if (!this.enabled) return;

        const speaker = this.activeSpeaker && this.getCurrentSpeaker(this.activeSpeaker);
        this.enabled = false;
        this.runId += 1;
        this.speakerSelectionId += 1;
        this.requestedSpeakerId = null;
        this.dispose();
        this.accountSpeakersCache = [];
        this.localSpeakersCache = [];
        this.localSpeakersLastLoggedCount = null;
        this.accountSpeakersPromise = null;
        this.localSpeakersPromise = null;
        this.resetActiveSpeaker();
        const pause = this.enqueuePlaybackOperation(() => this.restoreSpeakerPlayback(speaker, 'PAUSE'));
        this.accountSpeakersReady = false;
        this.localSpeakersReady = false;
        this.accountSpeakersRefreshing = false;
        this.localSpeakersRefreshing = false;
        this.logger.info?.('Yandex Station runtime stopped');
        this.emitStateChanged();
        await pause;
    }

    getState() {
        const accountSpeakers = this.getAccountSpeakersCache();
        const localSpeakers = this.getLocalSpeakersCache();

        return {
            enabled: this.enabled,
            accountSpeakers,
            localSpeakers,
            activeSpeaker: this.getActiveSpeaker(),
            accountSpeakersReady: this.enabled && this.accountSpeakersReady,
            localSpeakersReady: this.enabled && this.localSpeakersReady,
            firstFlowCompleted: this.enabled && this.accountSpeakersReady && this.localSpeakersReady,
            accountSpeakersRefreshing: this.enabled && this.accountSpeakersRefreshing,
            localSpeakersRefreshing: this.enabled && this.localSpeakersRefreshing,
            refreshing: this.enabled && (this.accountSpeakersRefreshing || this.localSpeakersRefreshing),
        };
    }

    emitStateChanged() {
        this.emit('stateChanged', this.getState());
    }

    emitPlaybackStateChanged(detail) {
        this.emit('playbackStateChanged', {
            speakerId: this.activeSpeakerId,
            ...detail,
        });
    }

    getAccountSpeakersCache() {
        if (!this.enabled) return [];
        return cloneCache(this.accountSpeakersCache);
    }

    getLocalSpeakersCache() {
        if (!this.enabled) return [];
        return cloneCache(this.localSpeakersCache);
    }

    getResolvedSpeakersCache() {
        if (!this.enabled) return [];
        const usedLocalSpeakers = new Set();

        return this.accountSpeakersCache.map((accountSpeaker) => {
            const localSpeaker = this.service.findMatchingLocalSpeaker(accountSpeaker, this.localSpeakersCache, usedLocalSpeakers);
            if (localSpeaker) usedLocalSpeakers.add(localSpeaker);

            return {
                accountSpeaker,
                localSpeaker: localSpeaker ?? undefined,
                canUseCloud: true,
                canUseLocal: Boolean(localSpeaker),
                canCast: Boolean(localSpeaker && accountSpeaker.isCastCandidate),
                reason: localSpeaker ? undefined : 'No matching local _yandexio._tcp.local speaker was discovered',
            };
        });
    }

    getActiveSpeaker() {
        return this.activeSpeakerId ? this.resolveSpeaker(this.activeSpeakerId) : null;
    }

    resolveSpeaker(iotDeviceId) {
        return this.getResolvedSpeakersCache().find((speaker) => speaker.accountSpeaker?.id === iotDeviceId) ?? null;
    }

    getCurrentSpeaker(speaker) {
        const resolved = this.resolveSpeaker(speaker.accountSpeaker.id);
        return resolved?.canUseLocal ? resolved : speaker;
    }

    enqueuePlaybackOperation(operation) {
        const result = this.playbackOperation.then(operation);
        this.playbackOperation = result.catch(() => undefined);
        return result;
    }

    async selectSpeaker(iotDeviceId, trackId) {
        if (!this.enabled) {
            return {
                ok: false,
                reason: 'Yandex Station cast is disabled',
            };
        }

        const selectionId = ++this.speakerSelectionId;
        this.requestedSpeakerId = iotDeviceId;
        const speaker = this.resolveSpeaker(iotDeviceId);

        if (!speaker?.canUseLocal) {
            return {
                ok: false,
                reason: 'Yandex Station is not available in the local network',
            };
        }

        if (this.activeSpeakerId === iotDeviceId) {
            const activeSpeaker = this.activeSpeaker;
            const result = await this.enqueuePlaybackOperation(() => {
                if (selectionId !== this.speakerSelectionId) return SELECTION_SUPERSEDED;
                if (this.activeSpeaker !== activeSpeaker) return null;
                return {
                    ok: true,
                    speaker: cloneCache(this.getCurrentSpeaker(activeSpeaker)),
                    volume: this.lastStationVolumePercent === null ? undefined : this.lastStationVolumePercent / 100,
                };
            });
            if (result) return result;
        }

        if (trackId === null) {
            return { ok: false, code: 'TRACK_ID_REQUIRED', reason: 'Track id is missing' };
        }

        let warmUpResult;

        try {
            warmUpResult = await this.service.warmUpLocalSpeaker(speaker);
        } catch (error) {
            if (selectionId !== this.speakerSelectionId) return SELECTION_SUPERSEDED;
            return this.reportCommandFailure('Yandex Station speaker selection failed', error);
        }

        return await this.enqueuePlaybackOperation(() => this.handoffToSpeaker(selectionId, speaker, warmUpResult, trackId));
    }

    async handoffToSpeaker(selectionId, speaker, warmUpResult, trackId) {
        if (selectionId !== this.speakerSelectionId) return SELECTION_SUPERSEDED;

        const iotDeviceId = speaker.accountSpeaker.id;
        const currentSpeaker = this.resolveSpeaker(iotDeviceId);
        if (!currentSpeaker?.canUseLocal || !hasSameLocalEndpoint(currentSpeaker, speaker)) {
            return { ok: false, reason: 'Yandex Station local endpoint changed during selection' };
        }

        const previousSpeaker = this.activeSpeaker;
        const previousWasPlaying = previousSpeaker && (this.lastStationPlaybackState === 'playing' || (!this.lastStationPlaybackState && Boolean(trackId)));
        let targetMayBePlaying = false;
        let previousPauseAttempted = false;
        let failure;

        this.suppressPlaybackEventsFor = previousSpeaker;
        try {
            if (trackId) {
                targetMayBePlaying = true;
                try {
                    await this.sendSpeakerCommand(currentSpeaker, 'PLAY_TRACK', { type: 'track', trackId });
                } catch (error) {
                    targetMayBePlaying = error.code !== 'GLAGOL_COMMAND_REJECTED';
                    throw error;
                }
            }

            if (selectionId === this.speakerSelectionId && previousSpeaker && !this.isActiveSpeakerPaused(previousSpeaker)) {
                previousPauseAttempted = true;
                await this.sendSpeakerCommand(previousSpeaker, 'PAUSE');
                if (this.activeSpeaker === previousSpeaker) this.lastStationPlaybackState = 'paused';
            }
        } catch (error) {
            failure = this.reportCommandFailure('Yandex Station speaker handoff failed', error);
        }

        if (failure || selectionId !== this.speakerSelectionId) {
            if (targetMayBePlaying) await this.restoreSpeakerPlayback(currentSpeaker, 'PAUSE');
            if (previousWasPlaying && this.activeSpeaker === previousSpeaker && this.requestedSpeakerId && previousPauseAttempted) {
                await this.restoreSpeakerPlayback(previousSpeaker, 'PLAY');
            }
            this.suppressPlaybackEventsFor = null;
            return selectionId === this.speakerSelectionId ? { ...failure, code: 'STATION_HANDOFF_FAILED' } : SELECTION_SUPERSEDED;
        }

        this.suppressPlaybackEventsFor = null;
        this.stopActiveStateMonitor();
        this.activeSpeakerId = iotDeviceId;
        this.activeSpeaker = currentSpeaker;
        this.activeConnectionInfo = warmUpResult?.connectionInfo ?? null;
        this.lastStationPlaybackState = trackId ? 'playing' : extractStationPlaybackState(warmUpResult?.state);
        this.lastStationVolumePercent = getVolumePercent(warmUpResult?.volume ?? extractStationVolume(warmUpResult?.state));
        this.startActiveStateMonitor();
        this.emitStateChanged();

        return {
            ok: true,
            speaker: cloneCache(currentSpeaker),
            state: warmUpResult?.state ? cloneCache(warmUpResult.state) : undefined,
            volume: warmUpResult?.volume,
            trackStarted: Boolean(trackId),
        };
    }

    async sendSpeakerCommand(speaker, action, payload) {
        const response = await this.service.sendLocalMediaCommand(this.getCurrentSpeaker(speaker), action, payload);
        if (response?.ok === false || response?.status === 'error' || response?.error) {
            throw new YandexGlagolError({
                code: 'GLAGOL_COMMAND_REJECTED',
                message: `Yandex Station rejected ${action}`,
            });
        }
        return response;
    }

    async restoreSpeakerPlayback(speaker, action) {
        if (!speaker) return;

        try {
            await this.sendSpeakerCommand(speaker, action);
            if (this.activeSpeaker === speaker) {
                this.lastStationPlaybackState = action === 'PAUSE' ? 'paused' : 'playing';
            }
        } catch (error) {
            this.reportCommandFailure('Yandex Station playback cleanup failed', error, action);
        }
    }

    reportCommandFailure(message, error, action) {
        this.logger.warn?.(message, sanitizeJson({ action, code: error.code, statusCode: error.statusCode, endpoint: error.endpoint, message: error.message }));
        return { ok: false, code: error.code, reason: error.message };
    }

    resetActiveSpeaker() {
        this.activeSpeakerId = null;
        this.activeSpeaker = null;
        this.activeConnectionInfo = null;
        this.stopActiveStateMonitor();
    }

    isActiveSpeakerPaused(speaker) {
        return this.lastStationPlaybackState === 'paused' && hasSameLocalEndpoint(speaker, this.getCurrentSpeaker(speaker));
    }

    async clearSpeaker() {
        const selectionId = ++this.speakerSelectionId;
        this.requestedSpeakerId = null;
        return await this.enqueuePlaybackOperation(async () => {
            if (selectionId !== this.speakerSelectionId) return SELECTION_SUPERSEDED;

            const speaker = this.activeSpeaker;
            if (speaker && !this.isActiveSpeakerPaused(speaker)) {
                this.suppressPlaybackEventsFor = speaker;
                try {
                    await this.sendSpeakerCommand(speaker, 'PAUSE');
                } catch (error) {
                    const failure = this.reportCommandFailure('Yandex Station speaker clear failed', error, 'PAUSE');
                    return selectionId === this.speakerSelectionId ? failure : SELECTION_SUPERSEDED;
                } finally {
                    this.suppressPlaybackEventsFor = null;
                }
            }

            if (this.activeSpeaker !== speaker) return SELECTION_SUPERSEDED;
            this.resetActiveSpeaker();
            this.emitStateChanged();
            return { ok: true };
        });
    }

    async sendMediaCommand(action, payload = {}, expectedSpeakerId) {
        const activeSpeaker = this.activeSpeaker;
        const send = () => this.executeMediaCommand(activeSpeaker, expectedSpeakerId, action, payload);
        return await (action === 'SET_VOLUME' ? send() : this.enqueuePlaybackOperation(send));
    }

    async executeMediaCommand(activeSpeaker, expectedSpeakerId, action, payload) {
        if (!this.enabled) {
            return {
                ok: false,
                reason: 'Yandex Station cast is disabled',
            };
        }

        if (this.activeSpeaker !== activeSpeaker || (expectedSpeakerId && expectedSpeakerId !== this.activeSpeakerId)) {
            return { ok: false, reason: 'Active Yandex Station changed' };
        }

        const speaker = this.getActiveSpeaker();
        if (!speaker?.canUseLocal) {
            return {
                ok: false,
                reason: 'No active local Yandex Station speaker',
            };
        }

        try {
            const response = await this.sendSpeakerCommand(speaker, action, payload);
            if (this.activeSpeaker !== activeSpeaker) {
                return { ok: false, reason: 'Active Yandex Station changed' };
            }
            if (action === 'PLAY' || action === 'PAUSE' || action === 'PLAY_TRACK') {
                this.lastStationPlaybackState = action === 'PAUSE' ? 'paused' : 'playing';
            }
            if (action === 'SET_VOLUME') {
                this.lastStationVolumePercent = getVolumePercent(payload.volume);
            }

            return {
                ok: true,
                response,
            };
        } catch (error) {
            return this.reportCommandFailure('Yandex Station media command failed', error, action);
        }
    }

    startActiveStateMonitor() {
        if (!this.enabled || !this.activeSpeakerId || !this.activeConnectionInfo) return;

        const monitorToken = ++this.stateMonitorToken;
        let socket;

        try {
            socket = this.service.connectLocalStateEvents(this.activeConnectionInfo, (message) => {
                if (monitorToken !== this.stateMonitorToken || !this.enabled || !this.activeSpeakerId) return;

                const playbackState = extractStationPlaybackState(message?.state);
                const volume = extractStationVolume(message?.state);
                const volumePercent = getVolumePercent(volume);
                const detail = {};

                if (playbackState && playbackState !== this.lastStationPlaybackState) {
                    this.lastStationPlaybackState = playbackState;
                    if (this.suppressPlaybackEventsFor !== this.activeSpeaker) detail.playbackState = playbackState;
                }

                if (volumePercent !== null && volumePercent !== this.lastStationVolumePercent) {
                    this.lastStationVolumePercent = volumePercent;
                    detail.volume = volumePercent / 100;
                    detail.volumePercent = volumePercent;
                }

                if (detail.playbackState || detail.volumePercent !== undefined) {
                    this.emitPlaybackStateChanged(detail);
                }
            });
        } catch (error) {
            this.logger.debug?.('Yandex Station state monitor start failed', sanitizeJson({ code: error.code, message: error.message }));
            return;
        }

        this.stateMonitorSocket = socket;

        socket.on('error', (error) => {
            if (monitorToken !== this.stateMonitorToken) return;
            this.logger.debug?.('Yandex Station state monitor socket failed', sanitizeJson({ message: error.message }));
        });

        socket.on('close', () => {
            if (monitorToken !== this.stateMonitorToken || !this.enabled || !this.activeSpeakerId || !this.activeConnectionInfo) return;

            clearTimeout(this.stateMonitorReconnectTimer);
            this.stateMonitorReconnectTimer = setTimeout(() => {
                if (monitorToken === this.stateMonitorToken) this.startActiveStateMonitor();
            }, 3000);
            this.stateMonitorReconnectTimer.unref?.();
        });
    }

    stopActiveStateMonitor() {
        this.stateMonitorToken += 1;
        clearTimeout(this.stateMonitorReconnectTimer);
        this.stateMonitorReconnectTimer = null;

        const socket = this.stateMonitorSocket;
        this.stateMonitorSocket = null;
        this.lastStationPlaybackState = null;
        this.lastStationVolumePercent = null;

        if (socket?.readyState === 0 || socket?.readyState === 1) {
            socket.close();
        }
    }

    async getYandexCookiesFromSession() {
        const cookiesByKey = new Map();

        for (const url of YANDEX_COOKIE_URLS) {
            const cookies = await this.session.cookies.get({ url });
            cookies.filter(isYandexCookie).forEach((cookie) => cookiesByKey.set(getCookieKey(cookie), cookie));
        }

        if (cookiesByKey.size === 0) {
            const cookies = await this.session.cookies.get({});
            cookies.filter(isYandexCookie).forEach((cookie) => cookiesByKey.set(getCookieKey(cookie), cookie));
        }

        return Array.from(cookiesByKey.values());
    }

    async refreshAccountSpeakers() {
        if (!this.enabled) return this.accountSpeakersCache;
        if (this.accountSpeakersPromise) return await this.accountSpeakersPromise;

        this.accountSpeakersPromise = (async () => {
            const runId = this.runId;
            this.accountSpeakersRefreshing = true;
            this.emitStateChanged();
            try {
                if (!this.enabled || runId !== this.runId) return this.accountSpeakersCache;
                const cookies = await this.getYandexCookiesFromSession();

                if (!this.enabled || runId !== this.runId) return this.accountSpeakersCache;

                if (!cookies.length) {
                    this.logger.info?.('Yandex Station account speakers prewarm skipped: no Yandex cookies in Electron session');
                    this.accountSpeakersReady = true;
                    this.emitStateChanged();
                    return this.accountSpeakersCache;
                }

                this.logger.info?.('Yandex Station account speakers prewarm started', { cookies: cookies.length });
                this.service.setCookies(cookies);
                const accountSpeakers = await this.service.getAccountSpeakers();
                if (!this.enabled || runId !== this.runId) return this.accountSpeakersCache;
                this.accountSpeakersCache = accountSpeakers;
                this.accountSpeakersReady = true;
                this.logger.info?.('Yandex Station account speakers cache updated', { count: this.accountSpeakersCache.length });
                this.emitStateChanged();

                return this.accountSpeakersCache;
            } catch (error) {
                this.logger.warn?.(
                    'Yandex Station account speakers prewarm failed',
                    sanitizeJson({
                        code: error.code,
                        statusCode: error.statusCode,
                        endpoint: error.endpoint,
                        message: error.message,
                    }),
                );

                if (this.enabled && runId === this.runId) {
                    this.accountSpeakersReady = true;
                    this.emitStateChanged();
                }

                return this.accountSpeakersCache;
            } finally {
                if (this.enabled && runId === this.runId) {
                    this.accountSpeakersPromise = null;
                    this.accountSpeakersRefreshing = false;
                    this.emitStateChanged();
                }
            }
        })();

        return await this.accountSpeakersPromise;
    }

    async refreshLocalSpeakers() {
        if (!this.enabled) return this.localSpeakersCache;
        if (this.localSpeakersPromise) return await this.localSpeakersPromise;

        this.localSpeakersPromise = (async () => {
            const runId = this.runId;
            this.localSpeakersRefreshing = true;
            this.emitStateChanged();
            try {
                if (!this.enabled || runId !== this.runId) return this.localSpeakersCache;
                const localSpeakers = await this.service.discoverLocalSpeakers();
                if (!this.enabled || runId !== this.runId) return this.localSpeakersCache;
                this.localSpeakersCache = localSpeakers;
                this.localSpeakersReady = true;
                const count = this.localSpeakersCache.length;

                if (this.localSpeakersLastLoggedCount !== count) {
                    this.logger.info?.('Yandex Station local speakers cache updated', { count });
                    this.localSpeakersLastLoggedCount = count;
                } else {
                    this.logger.debug?.('Yandex Station local speakers cache refreshed', { count });
                }

                this.emitStateChanged();

                return this.localSpeakersCache;
            } catch (error) {
                this.logger.warn?.(
                    'Yandex Station local speakers discovery failed',
                    sanitizeJson({
                        code: error.code,
                        message: error.message,
                    }),
                );

                if (this.enabled && runId === this.runId) {
                    this.localSpeakersReady = true;
                    this.emitStateChanged();
                }

                return this.localSpeakersCache;
            } finally {
                if (this.enabled && runId === this.runId) {
                    this.localSpeakersPromise = null;
                    this.localSpeakersRefreshing = false;
                    this.emitStateChanged();
                }
            }
        })();

        return await this.localSpeakersPromise;
    }

    scheduleAccountSpeakersRefresh() {
        if (!this.enabled) return;
        clearTimeout(this.cookieRefreshTimer);
        this.cookieRefreshTimer = setTimeout(() => {
            void this.refreshAccountSpeakers();
        }, COOKIE_REFRESH_DEBOUNCE_MS);
        this.cookieRefreshTimer.unref?.();
    }

    attachCookieRefresh() {
        if (this.cookieChangedHandler) return;

        this.cookieChangedHandler = (event, cookie) => {
            if (!isYandexCookie(cookie)) return;
            this.scheduleAccountSpeakersRefresh();
        };
        this.session.cookies.on('changed', this.cookieChangedHandler);
    }

    dispose() {
        clearTimeout(this.cookieRefreshTimer);
        clearInterval(this.localSpeakersRefreshInterval);
        this.localSpeakersRefreshInterval = null;

        if (this.cookieChangedHandler) {
            this.session.cookies.off('changed', this.cookieChangedHandler);
            this.cookieChangedHandler = null;
        }
    }
}

let runtime;

function getYandexStationRuntime(options = {}) {
    if (!runtime) {
        runtime = new YandexStationRuntime(options);
    }

    return runtime;
}

module.exports = {
    YandexStationRuntime,
    getYandexStationRuntime,
};

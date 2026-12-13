'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.LastFmScrobbler = void 0;
const electron_1 = require('electron');
const Logger_1 = require('../../../../packages/logger/Logger');
const store_js_1 = require('../../../store');
const events_js_1 = require('../../../../events');
const electron_store_1 = require('electron-store');
const trackInfo_1 = require('./utils/trackInfo');
const LastFmApi_1 = require('./api/LastFmApi');
const scrobblerTypeEnum_1 = require('../../constants/scrobblerTypeEnum');
const node_path_1 = require('node:path');
const node_fs_1 = require('node:fs');
const env_paths_1 = require('env-paths');
function normalizeLike(value) {
    if (value === true || value === 1 || value === '1' || value === 'true') return true;
    if (value === false || value === 0 || value === '0' || value === 'false') return false;
    return undefined;
}

class LastFmScrobbler {
    /* #endregion */
    constructor(apiKey, sharedSecret, baseUrl) {
        this.type = scrobblerTypeEnum_1.ScrobblerTypeEnum.LastFm;
        this.logger = new Logger_1.Logger('LastFmScrobbler');
        this.SESSION_STORE_KEY = 'session';
        this.store = new electron_store_1.default({
            name: 'lastfm',
            encryptionKey: 'lastfm-session-key',
        });
        this.migrateLegacySessionStore();
        /* #region Current track state */
        this.currentTrack = null;
        this.currentTrackStartTime = null;
        this.currentTrackPlayedTime = 0;
        this.likeState = null;
        this.API_KEY = apiKey;
        this.api = new LastFmApi_1.LastFmApi(this.API_KEY, sharedSecret, baseUrl, () => this.getStoredSession());
    }
    migrateLegacySessionStore() {
        const currentSession = this.store.get(this.SESSION_STORE_KEY);
        if (currentSession?.key) {
            return;
        }
        const legacyStoreNames = ['lastfm', 'config'];
        for (const legacyStoreName of legacyStoreNames) {
            const migratedSession = this.readLegacySession(legacyStoreName);
            if (!migratedSession?.key) {
                continue;
            }
            this.store.set(this.SESSION_STORE_KEY, migratedSession);
            this.logger.info(`Migrated Last.fm session from legacy store "${legacyStoreName}.json"`);
            return;
        }
    }
    readLegacySession(legacyStoreName) {
        try {
            const envPaths = env_paths_1.default || env_paths_1;
            const legacyConfigPath = envPaths('electron-store', { suffix: 'nodejs' }).config;
            const legacyStorePath = (0, node_path_1.join)(legacyConfigPath, `${legacyStoreName}.json`);
            if (!(0, node_fs_1.existsSync)(legacyStorePath) || legacyStorePath === this.store.path) {
                return undefined;
            }
            const legacyStore = new electron_store_1.default({
                cwd: legacyConfigPath,
                name: legacyStoreName,
                encryptionKey: 'lastfm-session-key',
            });
            return legacyStore.get(this.SESSION_STORE_KEY);
        } catch (error) {
            this.logger.debug(`Failed to read legacy Last.fm store "${legacyStoreName}.json"`, error);
            return undefined;
        }
    }
    isEnabled() {
        let isLastFmEnabled = store_js_1.getModSettings()?.scrobblers?.lastfm.enable;
        return this.isLoggedIn() && isLastFmEnabled;
    }
    isLoggedIn() {
        const session = this.store.get(this.SESSION_STORE_KEY);
        return !!session && !!session.key;
    }
    async login() {
        await this.api.configureSystemProxy();

        const token = await this.api.getToken();

        return await new Promise((resolve) => {
            const childWindow = new electron_1.BrowserWindow({
                resizable: false,
                maximizable: false,
                minimizable: false,
                width: 400,
                height: 400,
                titleBarStyle: 'hidden',
                ...(process.platform !== 'darwin'
                    ? {
                          titleBarOverlay: {
                              color: '#000',
                              symbolColor: '#fff',
                              height: 48,
                          },
                      }
                    : {}),
                contextIsolation: true,
                nodeIntegration: false,
                webPreferences: {
                    preload: node_path_1.join(__dirname, 'preload.js'),
                    devTools: true,
                },
            });

            childWindow.loadURL(`https://www.last.fm/api/auth/?api_key=${this.API_KEY}&token=${token}`);

            childWindow.on('closed', async () => {
                await this.fetchAndStoreSession(token);
                events_js_1.sendLastFmUserInfoUpdated(undefined, await this.api.getUserInfo());
                resolve(undefined);
            });
        });
    }
    async logout() {
        this.likeState = null;
        this.store.delete(this.SESSION_STORE_KEY);
        const session = electron_1.session;
        await session.defaultSession.clearStorageData({ origin: 'https://www.last.fm' });

        const cookies = await session.defaultSession.cookies.get({});
        await Promise.all(
            cookies
                .filter((c) => (c.domain || '').includes('last.fm'))
                .map((c) => session.defaultSession.cookies.remove(`https://${c.domain.replace(/^\./, '')}`, c.name)),
        );

        this.logger.info('Logged out');
        events_js_1.sendLastFmUserInfoUpdated(undefined, undefined);
    }
    handleEvent(playingState) {
        if (this.isTrackChanged(playingState.track)) {
            this.handleTrackChange(playingState);
        } else if (this.isPlaybackStateChanged(playingState)) {
            this.handlePlaybackStateChange(playingState);
        }
        this.handleLikeState(playingState);
    }
    isTrackChanged(newTrack) {
        return this.currentTrack?.id !== newTrack.id;
    }
    finishPlayback() {
        this.pauseTrackPlayback();
        if (this.currentTrack && this.isEnabled()) this.maybeScrobbleCurrentTrack();
        this.currentTrack = null;
        this.currentTrackPlayedTime = 0;
        this.likeState = null;
    }
    handleTrackChange(playingState) {
        this.finishPlayback();
        this.currentTrack = playingState.track;
        if (playingState.isPlaying) this.startTrackPlayback();
    }
    handleLikeState(playingState) {
        const state = this.likeState;
        const liked = normalizeLike(playingState.actionsStore?.isLiked);
        if (!state || state.id !== playingState.track?.id || liked === undefined || !store_js_1.getModSettings()?.scrobblers?.lastfm?.autoLike) return;
        state.desired = liked;
        void this.syncLikeState(state);
    }
    async syncLikeState(state) {
        if (!state.track || state.pending) return;
        state.pending = true;
        try {
            while (state === this.likeState && state.desired !== undefined && state.desired !== normalizeLike(state.track.loved)) {
                if (!this.isEnabled() || !store_js_1.getModSettings()?.scrobblers?.lastfm?.autoLike) return;
                const desired = state.desired;
                const method = desired ? 'like' : 'unlike';
                await this.api[method](state.track.name, state.track.artist.name);
                state.track.loved = desired ? '1' : '0';
            }
        } catch (error) {
            this.logger.error('Failed to sync Last.fm like state', error);
        } finally {
            state.pending = false;
        }
    }
    isPlaybackStateChanged(playingState) {
        return this.currentTrack?.id === playingState.track?.id && (playingState.isPlaying ? this.currentTrackStartTime === null : this.currentTrackStartTime !== null);
    }
    handlePlaybackStateChange(playingState) {
        if (playingState.isPlaying) {
            this.startTrackPlayback();
        } else {
            this.pauseTrackPlayback();

            const isScrobbled = this.maybeScrobbleCurrentTrack();
            if (isScrobbled) {
                this.currentTrackPlayedTime = 0;
            }
        }
    }
    startTrackPlayback() {
        if (!this.currentTrack) return;
        this.currentTrackStartTime = Date.now();
        if (this.likeState) return;
        const track = this.currentTrack;
        const state = (this.likeState = { id: track.id });
        void this.updateNowPlaying(track)
            .then((remote) => {
                if (!remote || this.likeState !== state || this.currentTrack !== track) return;
                const expected = (0, trackInfo_1.getTrackInfo)(track);
                if (remote.name !== expected.track || remote.artist?.name !== expected.artist || normalizeLike(remote.loved) === undefined) return;
                state.track = remote;
                void this.syncLikeState(state);
            })
            .catch((error) => this.logger.error('Failed to validate Last.fm track', error));
    }
    pauseTrackPlayback() {
        if (!this.currentTrack || !this.currentTrackStartTime) return;
        this.currentTrackPlayedTime += Date.now() - this.currentTrackStartTime;
        this.currentTrackStartTime = null;
    }
    maybeScrobbleCurrentTrack() {
        if (!this.currentTrack) return false;
        const totalPlayedTime = this.calculateTotalPlayedTime();
        if (!this.isTrackEligibleForScrobble(this.currentTrack, totalPlayedTime)) return false;

        void this.sendScrobble(this.currentTrack);
        return true;
    }
    calculateTotalPlayedTime() {
        let totalTime = this.currentTrackPlayedTime;
        if (this.currentTrackStartTime) {
            totalTime += Date.now() - this.currentTrackStartTime;
        }
        return totalTime;
    }
    /**
     * Checks if a track is eligible for scrobbling
     *
     * @see https://www.last.fm/api/scrobbling#when-is-a-scrobble-a-scrobble
     *
     * @param track The track to check
     * @param {number} playedTimeMs The total played time of the track
     * @returns {boolean} result of the eligibility check
     */
    isTrackEligibleForScrobble(track, playedTimeMs) {
        if (track.durationMs < LastFmScrobbler.MIN_TRACK_DURATION_MS) {
            this.logger.info('Track is too short to scrobble');
            return false;
        }
        const minPlayTimeMs = Math.min(track.durationMs / 2, LastFmScrobbler.MAX_SCROBBLE_TIME_MS);
        if (playedTimeMs < minPlayTimeMs) {
            this.logger.info('Track is not played long enough to scrobble');
            return false;
        }
        return true;
    }
    async updateNowPlaying(track) {
        this.logger.info('Updating now playing: ', track.title);
        try {
            return await this.api.updateNowPlaying((0, trackInfo_1.getTrackInfo)(track));
        } catch (error) {
            this.logger.error(`Failed to update now playing for track: "${track.title}":`, error);
        }
    }
    async sendScrobble(track) {
        this.logger.info('Scrobbling track:', track.title);
        try {
            await this.api.scrobble((0, trackInfo_1.getTrackInfo)(track));
        } catch (error) {
            this.logger.error(`Failed to send scrobble for track: "${track.title}":`, error);
        } finally {
            events_js_1.sendLastFmUserInfoUpdated(undefined, await this.api.getUserInfo());
        }
    }
    async fetchAndStoreSession(token) {
        try {
            const session = await this.api.getSession(token);
            this.store.set(this.SESSION_STORE_KEY, session);
            this.logger.info('Session fetched and stored');
        } catch (error) {
            this.logger.error('Failed to get and store session', error);
        }
    }
    getStoredSession() {
        const session = this.store.get(this.SESSION_STORE_KEY);
        if (!session) throw new Error('No session found');
        return session;
    }
}
exports.LastFmScrobbler = LastFmScrobbler;
LastFmScrobbler.MIN_TRACK_DURATION_MS = 30000; // 30 seconds
LastFmScrobbler.MAX_SCROBBLE_TIME_MS = 420000; // 7 minutes

'use strict';
var __importDefault =
    (this && this.__importDefault) ||
    function (mod) {
        return mod && mod.__esModule ? mod : { default: mod };
    };
Object.defineProperty(exports, '__esModule', { value: true });
exports.getDefaultExperimentOverrides =
    exports.updateCache =
    exports.fetchDefaultExperimentOverrides =
    exports.setWindowMonitor =
    exports.getWindowMonitor =
    exports.setWindowPosition =
    exports.getWindowPosition =
    exports.setWindowDimensions =
    exports.getWindowDimensions =
    exports.getAutoUpdatesStatus =
    exports.set =
    exports.get =
    exports.getGlobalShortcuts =
    exports.getDevMode =
    exports.getEnableYnisonForRpc =
    exports.getEnableYnisonRemoteControl =
    exports.repositoryMetaUpdatedAt =
    exports.tracksAvailabilityUpdatedAt =
    exports.getDeviceId =
    exports.deviceId =
    exports.getUuid =
    exports.isRevisionChanged =
    exports.isFirstLaunch =
    exports.needToShowReleaseNotes =
    exports.init =
    exports.useCachedValue =
    exports.setDisplayMaxFps =
    exports.getDisplayMaxFps =
    exports.setAutoUpdates =
    exports.getAutoUpdates =
    exports.setModSettings =
    exports.getModSettings =
        void 0;
const uuid_1 = require('uuid');
const semver_1 = require('semver');
const electron_1 = require('electron');
const electron_store_1 = __importDefault(require('electron-store'));
const Logger_js_1 = require('../packages/logger/Logger.js');
const generateDeviceId_js_1 = require('./generateDeviceId.js');
const store_js_1 = require('../types/store.js');
const config_js_1 = require('../config.js');
const isRenderer = process.type === 'renderer';
const store = new electron_store_1.default({ cache: !isRenderer, watch: !isRenderer });
const logger = new Logger_js_1.Logger('Store');
const CACHE_MISS = Symbol('cache-miss');
const cloneStoreValue = (value) => (value !== null && typeof value === 'object' ? structuredClone(value) : value);
const mainOnlyStoreKeys = new Set([store_js_1.StoreKeys.USER_VALIDATION_TOKEN, store_js_1.StoreKeys.PREMIUM_CHECK_TOKEN]);
const isRendererStoreKey = (key) => {
    if (typeof key !== 'string' || !key) return false;
    const [root] = key.split(/\.|\[/, 1);
    return !mainOnlyStoreKeys.has(root.replaceAll('\\', ''));
};
exports.isRendererStoreKey = isRendererStoreKey;

// Preload receives immediate IPC updates, including values that are not persisted in the store.
class RendererStoreCache {
    constructor(data = {}) {
        this._data = structuredClone(Object.fromEntries(Object.entries(data).filter(([key]) => isRendererStoreKey(key))));
    }

    get(path, defaultValue) {
        let current = this._data;
        for (const key of path.split('.')) {
            if (!current || typeof current !== 'object' || !Object.prototype.hasOwnProperty.call(current, key)) {
                return defaultValue;
            }
            current = current[key];
        }
        return current;
    }

    set(path, value) {
        const keys = path.split('.');
        const lastKey = keys.pop();

        let current = this._data;
        for (const key of keys) {
            if (current[key] === null || typeof current[key] !== 'object') {
                current[key] = {};
            }
            current = current[key];
        }
        current[lastKey] = cloneStoreValue(value);
        return this;
    }
}

const rendererStoreCache = isRenderer ? new RendererStoreCache(store.store) : null;
let storeRevision = 0;
store.events.addEventListener('change', () => {
    storeRevision += 1;
});
let cachedDefaultExperimentOverrides = null;
let cachedDefaultExperimentOverridesRevision = -1;

let defaultExperimentOverrides = {
    WebNextPromoVeryBestRecommendations: 'off',
    WebNextYnisonActivityInterception: 'on',
    WebNextEnableVibeRepeatControl: 'on',
    WebNextUseWaveQueue: 'on',
    WebNextInsertAlbumPlaylistIntoContext: 'on',
    WebNextCustomThumb: 'on',
    WebNextWaveScreenWordsInWave: 'on',
};

const useCachedValue = (key) => [() => getStore(key), (value) => setStore(key, value)];
exports.useCachedValue = useCachedValue;

const ignoreList = [
    {
        path: `${store_js_1.StoreKeys.MOD_SETTINGS}.globalShortcuts`,
        keyList: ['enable'],
        keyListMode: 'whitelist', // 'whitelist' | 'blacklist' Режим работы keyList. Whitelist - только ключи из keyList будут инициализированы. Blacklist - все ключи кроме указанных в keyList будут инициализированы.
    },
];

const init = () => {
    initField(store_js_1.StoreKeys.WINDOW_DIMENSIONS, {
        width: 1280,
        height: 800,
        maximized: false,
    });
    initField(store_js_1.StoreKeys.WINDOW_MONITOR_ID, null);
    initField(store_js_1.StoreKeys.MOD_SETTINGS, {
        discordRPC: {
            enable: true,
            fromYnison: false,
            applicationIDForRPC: '1124055337234858005',
            statusDisplayType: 0,
            showButtons: true,
            showSmallIcon: false,
            showAlbum: true,
            showVersion: true,
            overrideDeepLinksExperiment: false,
            showGitHubButton: true,
            afkTimeout: 15,
            reconnectInterval: 30,
            hideBranding: false,
        },

        taskBarExtensions: {
            enable: true,
            coverAsThumbnail: true,
            thumbnailMode: 'tab',
        },
        window: {
            toTray: false,
            autoStartup: false,
            minimizedStart: false,
            backgroundThrottling: true,
            preventDisplaySleep: false,
            startupPage: '/',
            saveWindowDimensionsOnRestart: false,
            saveWindowPositionOnRestart: false,
            hidePulseSyncVersionInTitleBar: false,
        },
        globalShortcuts: {
            enable: true,
            TOGGLE_PLAY: 'Ctrl+/',
            MOVE_FORWARD: 'Ctrl+,',
            MOVE_BACKWARD: 'Ctrl+.',
            TOGGLE_REPEAT: 'Ctrl+?',
            TOGGLE_SHUFFLE: "Ctrl+'",
        },
        playerBarEnhancement: {
            showCodecInsteadOfQualityMark: true,
            alwaysShowTimestamps: false,
            changeDislikeButtonPos: true,
            disablePerTrackColors: false,
            enableYandexStationCast: true,
            alwaysWideBar: false,
            showOldPlayerBarOnNewWave: false,
            playButtonType: 'yellow',
        },
        nativeAudioOutput: {
            enableYaspChunkTap: true,
            preloadWasapiExclusiveOutput: false,
            enableWasapiExclusiveOutput: false,
            forceWasapiExclusiveFullVolume: false,
            wasapiExclusiveDeviceId: null,
        },
        playlist: {
            addTracksToEndFromContextMenu: false,
        },
        vibeAnimationEnhancement: {
            maxFPS: 60,
            canvasResolution: 650,
            vibeIntensityCoefficient: 1.3,
            useDynamicEnergy: true,
            smoothDynamicEnergy: false,
            smoothDynamicEnergyCoefficient: 0.2,
            useVibeWidgetColors: false,
            disableRendering: false,
            autoLaunchOnAppStartup: false,
            enableEndlessMusic: true,
            improvedWaveLayout: true,
            forceOldSettingsInWheel: true,
            swapVibeAnimationAndWheel: false,
            hideArtistCoverOnNewWave: false,
            showAudioQualityOnNewWave: true,
        },
        appAutoUpdates: {
            enableAppAutoUpdate: store.get(store_js_1.StoreKeys.AUTO_UPDATES) ?? true,
            enableAppAutoUpdateByProbability: false,
            enableModAutoUpdate: true,
        },
        scrobblers: {
            lastfm: {
                enable: true,
                fromYnison: false,
                separatorType: 1,
            },
        },
        downloader: {
            useDefaultPath: false,
            defaultPath: '',
            useMP3: false,
            useCustomPathForSessionStorage: false,
            customPathForSessionStorage: '',
            useSyncLyrics: true,
            addM3UToPlaylists: false,
            concurrencyPreset: 'adaptive',
            downloadConcurrency: 24,
            speedLimitMbps: 0,
            ytDlpCookiesBrowserSource: null,
        },
        lrclib: {
            useText: true,
            preferLrclib: false,
            useWordSync: true,
            lookupMode: 'search',
            useTitleOnlyFallback: true,
            useTrackVersion: true,
        },
        miniplayer: {
            skipTaskbar: false,
            savePosition: false,
            saveDimensions: false,
            alwaysShowPlayerTimestamps: store.get(store_js_1.StoreKeys.MOD_SETTINGS)?.playerBarEnhancement?.alwaysShowPlayerTimestamps ?? false,
            window: {
                alwaysOnTop: false,
                width: 380,
                height: 590,
                x: 0,
                y: 0,
            },
        },
        r128Normalization: false,
        crossfade: {
            enabled: false,
            mode: 'custom',
            durationSec: 5,
            curve: 'equalPower',
            fadeInOffsetSec: 0,
            fadeOutOffsetSec: 0,
            adjustmentCurve: 'original',
        },
        enableSurroundAudioCompatibility: false,
        showNonMusicPage: true,
        showConcertsTab: true,
        enableHardwareAcceleration: true,
        hardwareAcceleration: {
            angleEngine: 'default', // 'default' | 'd3d11' | 'd3d9' | 'gl' | 'd3d11on12'
        },
    });
    initField(store_js_1.StoreKeys.IS_DEVTOOLS_ENABLED, false);
    initField(store_js_1.StoreKeys.SEND_ANONYMIZED_METRICS, true);
    initField(store_js_1.StoreKeys.ENABLE_YNISON_REMOTE_CONTROL, true);
    initField(store_js_1.StoreKeys.YNISON_INTERCEPT_PLAYBACK, false);
    initField(store_js_1.StoreKeys.DISPLAY_MAX_FPS, 60);
    if (getModSettings()?.scrobblers?.lastfm?.enable === undefined)
        initField(
            `${store_js_1.StoreKeys.MOD_SETTINGS}.scrobblers`,
            {
                lastfm: {
                    enable: true,
                    fromYnison: false,
                },
            },
            true,
        );

    fetchDefaultExperimentOverrides().then((data) => {
        initField(store_js_1.StoreKeys.DEFAULT_MUSIC_EXPERIMENT_OVERRIDES, data ?? defaultExperimentOverrides, true);
    });
    if (store.get(`${store_js_1.StoreKeys.MOD_SETTINGS}.discordRPC.applicationIDForRPC`) === '1270726237605855395') {
        initField(`${store_js_1.StoreKeys.MOD_SETTINGS}.discordRPC.applicationIDForRPC`, '1124055337234858005', true);
    }
};
exports.init = init;

const initField = (fieldKey, defaultValue, force = false) => {
    if (typeof defaultValue === 'object' && defaultValue !== null) {
        logger.log('Object found checking if values inited');
        const ignoreRule = ignoreList.find((item) => item.path === fieldKey);
        for (let key in defaultValue) {
            if (ignoreRule) {
                if (ignoreRule.keyList && ignoreRule.keyList.length === 0) {
                    logger.log(`Ignoring all keys in ${fieldKey} due to empty keyList rule`);
                    continue;
                }
                if (ignoreRule.keyListMode === 'blacklist' && ignoreRule.keyList.includes(key)) {
                    logger.log(`Ignoring key ${fieldKey}.${key} due to blacklist rule`);
                    continue;
                }
                if (ignoreRule.keyListMode === 'whitelist' && !ignoreRule.keyList.includes(key)) {
                    logger.log(`Ignoring key ${fieldKey}.${key} due to whitelist rule`);
                    continue;
                }
            }
            initField(`${fieldKey}.${key}`, defaultValue[key], force);
        }
        return;
    }
    if (force || typeof store.get(fieldKey) === 'undefined') {
        store.set(fieldKey, defaultValue);
        rendererStoreCache?.set(fieldKey, store.get(fieldKey));
        logger.log('Inited', fieldKey, 'to', defaultValue);
        return;
    }
    logger.log(fieldKey, 'is already inited');
};

const needToShowReleaseNotes = () => {
    const currentVersion = electron_1.app.getVersion();
    const storeVersion = String(getStore(store_js_1.StoreKeys.VERSION));
    setStore(store_js_1.StoreKeys.VERSION, currentVersion);
    if (!(0, semver_1.valid)(storeVersion) || (0, semver_1.gt)(currentVersion, storeVersion)) {
        if (config_js_1.config.common.SHOW_RELEASE_NOTES) {
            return true;
        }
    }
    return false;
};
exports.needToShowReleaseNotes = needToShowReleaseNotes;

const isFirstLaunch = () => {
    const storeVersion = getStore(store_js_1.StoreKeys.VERSION);
    const hasRecentlyLaunched = Boolean(getStore(store_js_1.StoreKeys.HAS_RECENTLY_LAUNCHED));
    if (storeVersion) {
        setStore(store_js_1.StoreKeys.HAS_RECENTLY_LAUNCHED, true);
        return false;
    }
    if (!hasRecentlyLaunched) {
        setStore(store_js_1.StoreKeys.HAS_RECENTLY_LAUNCHED, true);
    }
    return !hasRecentlyLaunched;
};
exports.isFirstLaunch = isFirstLaunch;

const isRevisionChanged = (type, revision) => {
    const storeRevision = getStore(type);
    setStore(type, revision);
    return storeRevision !== revision;
};
exports.isRevisionChanged = isRevisionChanged;

const getUuid = () => {
    let uuid = getStore(store_js_1.StoreKeys.UUID);
    if (typeof uuid !== 'string' || uuid.length === 0) {
        uuid = (0, uuid_1.v4)();
        setStore(store_js_1.StoreKeys.UUID, uuid);
    }
    return uuid;
};
exports.getUuid = getUuid;

exports.deviceId = (0, exports.useCachedValue)(store_js_1.StoreKeys.DEVICE_ID);
const getDeviceId = () => {
    const [get, set] = exports.deviceId;
    let deviceIdValue = get();
    if (deviceIdValue) {
        return String(deviceIdValue);
    }
    deviceIdValue = (0, generateDeviceId_js_1.generateDeviceId)();
    set(deviceIdValue);
    return String(deviceIdValue);
};
exports.getDeviceId = getDeviceId;

exports.tracksAvailabilityUpdatedAt = (0, exports.useCachedValue)(store_js_1.StoreKeys.TRACKS_AVAILABILITY_UPDATED_AT);
exports.repositoryMetaUpdatedAt = (0, exports.useCachedValue)(store_js_1.StoreKeys.REPOSITORY_META_UPDATED_AT);

const getEnableYnisonRemoteControl = () => {
    return Boolean(getStore(store_js_1.StoreKeys.ENABLE_YNISON_REMOTE_CONTROL));
};
exports.getEnableYnisonRemoteControl = getEnableYnisonRemoteControl;

const getYnisonInterceptPlayback = () => {
    return Boolean(getStore(store_js_1.StoreKeys.YNISON_INTERCEPT_PLAYBACK));
};
exports.getYnisonInterceptPlayback = getYnisonInterceptPlayback;

const getDevMode = () => {
    return Boolean(getStore(store_js_1.StoreKeys.IS_DEVTOOLS_ENABLED));
};
exports.getDevMode = getDevMode;

const getGlobalShortcuts = () => {
    return getStore(store_js_1.StoreKeys.GLOBAL_SHORTCUTS);
};
exports.getGlobalShortcuts = getGlobalShortcuts;

const getStore = (key) => {
    if (isRenderer && !isRendererStoreKey(key)) return undefined;
    const cachedValue = rendererStoreCache ? rendererStoreCache.get(key, CACHE_MISS) : CACHE_MISS;
    return cloneStoreValue(cachedValue === CACHE_MISS ? store.get(key) : cachedValue);
};
exports.get = getStore;

const setStore = (key, value) => {
    if (!isRendererStoreKey(key)) return isRenderer ? undefined : store.set(key, value);
    const result = store.set(key, value);
    rendererStoreCache?.set(key, store.get(key));
    const { sendNativeStoreUpdate } = require('../events.js');
    sendNativeStoreUpdate(key, value);
    return result;
};
exports.set = setStore;
const updateCache = (key, value) => {
    if (!isRendererStoreKey(key)) return;
    rendererStoreCache?.set(key, value);
    storeRevision += 1;
};
exports.updateCache = updateCache;

const getAutoUpdatesStatus = () => {
    return Boolean(getStore(store_js_1.StoreKeys.AUTO_UPDATES));
};
exports.getAutoUpdatesStatus = getAutoUpdatesStatus;

const getWindowDimensions = () => {
    return getStore(store_js_1.StoreKeys.WINDOW_DIMENSIONS);
};
exports.getWindowDimensions = getWindowDimensions;

const setWindowDimensions = (width, height, maximized = false) => {
    return setStore(store_js_1.StoreKeys.WINDOW_DIMENSIONS, {
        width: width,
        height: height,
        maximized: maximized,
    });
};
exports.setWindowDimensions = setWindowDimensions;

const getWindowPosition = () => {
    return getStore(store_js_1.StoreKeys.WINDOW_POSITION);
};
exports.getWindowPosition = getWindowPosition;

const setWindowPosition = (x, y) => {
    return setStore(store_js_1.StoreKeys.WINDOW_POSITION, {
        x: x,
        y: y,
    });
};
exports.setWindowPosition = setWindowPosition;

const getWindowMonitor = () => {
    return getStore(store_js_1.StoreKeys.WINDOW_MONITOR_ID);
};
exports.getWindowMonitor = getWindowMonitor;

const setWindowMonitor = (monitorId) => {
    return setStore(store_js_1.StoreKeys.WINDOW_MONITOR_ID, monitorId);
};
exports.setWindowMonitor = setWindowMonitor;

const getModSettings = () => {
    return getStore(store_js_1.StoreKeys.MOD_SETTINGS);
};
exports.getModSettings = getModSettings;

const getDisplayMaxFps = () => {
    return getStore(store_js_1.StoreKeys.DISPLAY_MAX_FPS) ?? 60;
};
exports.getDisplayMaxFps = getDisplayMaxFps;

const setDisplayMaxFps = (value) => {
    return setStore(store_js_1.StoreKeys.DISPLAY_MAX_FPS, Math.min(Math.max(value ?? 60, 30), 1024));
};
exports.setDisplayMaxFps = setDisplayMaxFps;

const fetchDefaultExperimentOverrides = async () => {
    try {
        const response = await fetch('https://worker.pulsesync.dev/experiments/overrides/default');

        if (!response.ok) {
            console.warn(`Fetch returned non-OK status: ${response.status}`);
            return undefined;
        }

        const contentType = response.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
            console.warn(`Expected JSON but got Content-Type: ${contentType}`);
            return undefined;
        }

        const data = await response.json();
        console.log('Fetched remote default experiment overrides');
        console.log('Remote default experiment overrides:', data);
        return data;
    } catch (e) {
        console.log('Failed to fetch remote default experiment overrides. Using local one', e);
        return undefined;
    }
};
exports.fetchDefaultExperimentOverrides = fetchDefaultExperimentOverrides;

const getDefaultExperimentOverrides = () => {
    if (cachedDefaultExperimentOverrides && cachedDefaultExperimentOverridesRevision === storeRevision) {
        return cachedDefaultExperimentOverrides;
    }

    const modSettings = getStore(store_js_1.StoreKeys.MOD_SETTINGS) ?? {};
    const data = {
        ...(getStore(store_js_1.StoreKeys.DEFAULT_MUSIC_EXPERIMENT_OVERRIDES) ?? defaultExperimentOverrides),
        WebNextYnisonActivityInterception: getStore(store_js_1.StoreKeys.ENABLE_YNISON_REMOTE_CONTROL) ? 'on' : 'off',
        WebNextDisableConcertsTab: modSettings.showConcertsTab ? 'off' : 'on',
        WebNextDisableNonMusic: modSettings.showNonMusicPage ? 'off' : 'on',
        WebNextPlayerBarYellowButton: modSettings.playerBarEnhancement?.playButtonType === 'yellow' ? 'on' : 'off',
    };

    cachedDefaultExperimentOverrides = Object.freeze(data);
    cachedDefaultExperimentOverridesRevision = storeRevision;
    return cachedDefaultExperimentOverrides;
};
exports.getDefaultExperimentOverrides = getDefaultExperimentOverrides;

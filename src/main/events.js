'use strict';
const { getListeningUpload, registerListeningIpc } = require('./lib/pulsesync/listeningTransport.js');
var __importDefault =
    (this && this.__importDefault) ||
    function (mod) {
        return mod && mod.__esModule ? mod : { default: mod };
    };
Object.defineProperty(exports, '__esModule', { value: true });
exports.sendRefreshRepositoryMeta =
    exports.sendRefreshTracksAvailability =
    exports.sendAnalyticsOnFirstLaunch =
    exports.sendOpenModSettingsDeeplink =
    exports.sendOpenDeeplink =
    exports.sendPlayerAction =
    exports.sendRefreshApplicationData =
    exports.sendUpdateAvailable =
    exports.sendLoadReleaseNotes =
    exports.sendProbabilityBucket =
    exports.handleApplicationEvents =
    exports.sendNativeStoreUpdate =
        void 0;
const electron_1 = require('electron');
const { createIpcEventRegistry, sendToApplicationRenderer } = require('./lib/desktopIpc.js');
const { IpcChannel, RendererTrustProfile } = require('./types/desktop.js');
const { authDiagnostics, readPassportLoginWithDiagnostics } = require('./lib/authDiagnostics.js');
const { isPngSavePayload } = require('./lib/desktopPayloads.js');
const { handleSavePngImageToLocalDisk } = require('./lib/savePng.js');
const { setOfflineSyncConfig } = require('./lib/offlineSyncConfig.js');
let ipcRegistry;
const events_js_1 = require('./types/events.js');
const cookies_js_1 = require('./constants/cookies.js');
const Logger_js_1 = require('./packages/logger/Logger.js');
const updater_js_1 = require('./lib/updater.js');
const tray_js_1 = require('./lib/tray.js');
const appSuspension_js_1 = require('./lib/appSuspension.js');
const store_js_1 = require('./lib/store.js');
const state_js_1 = require('./lib/state.js');
const toggleWindowVisibility_js_1 = require('./lib/window/toggleWindowVisibility.js');
const toggleMaximize_js_1 = require('./lib/window/toggleMaximize.js');
const minimize_js_1 = require('./lib/window/minimize.js');
const handleDeeplink_js_1 = require('./lib/handlers/handleDeeplink.js');
const loadReleaseNotes_js_1 = require('./lib/loadReleaseNotes.js');
const deviceInfo_js_1 = require('./lib/deviceInfo.js');
const pulsesyncDevConfig_js_1 = require('./lib/pulsesyncDevConfig.js');

const { registerShortcuts } = require('./lib/globalShortcuts/registration.js');
const windowsHotkeys = require('./lib/globalShortcuts/windowsHelper.js');
const modUpdater_js_1 = require('./lib/modUpdater.js');

const { getAllowedUrls } = require('./lib/handlers/handleHeadersReceived/corsHandler');
const trackDownloader_js_1 = require('./lib/trackDownloader/trackDownloader.js');
const { YandexMusicUploader } = require('./lib/trackDownloader/yandexMusicUploader.js');
const { getFfmpegUpdater } = require('./lib/ffmpegInstaller.js');
const { getYtDlpInstaller } = require('./lib/ytDlpInstaller.js');
const { getPulseSyncAppInstaller } = require('./lib/pulsesyncAppInstaller.js');
const taskBarExtension_js_1 = require('./lib/taskBarExtension/taskBarExtension.js');
const scrobbleManager_js_1 = require('./lib/scrobble/index.js');
const { getPulseSyncManager } = require('./lib/pulsesync/PulseSyncManager.js');
const { IsolatedAddonExecutionStore, resolveCanonicalAddon, validateChannelToken } = require('./lib/pulsesync/isolatedAddonExecution.js');
const miniPlayer_js_1 = require('./lib/miniplayer/miniplayer.js');
const discordRichPresence_js_1 = require('./lib/discordRichPresence.js');
const { getYandexStationRuntime } = require('./lib/yandexStation/YandexStationRuntime.js');
const { registerYandexStationIpc } = require('./lib/yandexStation/registerYandexStationIpc.js');
const nativeAudioOutput = require('./lib/nativeAudioOutput.js');
const { UgcLoudness } = require('./lib/ugcLoudness.js');

const playerActions_js_1 = require('./types/playerActions.js');
const platform_js_1 = require('./types/platform.js');
const config_js_1 = require('./config.js');
const getSortedDescReleaseNotesKeys_js_1 = require('./lib/releaseNotes/getSortedDescReleaseNotesKeys.js');
const removeNewerReleaseNotes_js_1 = require('./lib/releaseNotes/removeNewerReleaseNotes.js');
const formatters_js_1 = require('./lib/i18n/formatters.js');
const stringToAST_js_1 = require('./lib/i18n/stringToAST.js');
const { sendFeaturesMetric, sendDownloadTracksMetric, sendExperimentsMetric } = require('./lib/metrics.js');
const gt_js_1 = __importDefault(require('semver/functions/gt.js'));
const valid_js_1 = __importDefault(require('semver/functions/valid.js'));
const i18nKeys_js_1 = require('./constants/i18nKeys.js');
const dateToDDMonthYYYYProps_js_1 = require('./lib/date/dateToDDMonthYYYYProps.js');
const eventsLogger = new Logger_js_1.Logger('Events');
const yandexStationLogger = new Logger_js_1.Logger('YandexStation');
const { throttle } = require('./lib/utils.js');
const crypto = require('crypto');
const fs = require('fs');
const nodePath = require('node:path');
const iconv = require('iconv-lite');

let mainWindow = undefined;
let isPlayerReady = false;
const downloadQueue = new Map();
let processingTrackDownloads = false;
let isGlobalShortcutsRecordingActive = false;
let toastOperationNonce = 0;
let unsubscribePulseSyncValidationConnectionError = null;
let unsubscribeYaspAudioFormatChanged = null;
let unsubscribeWasapiExclusiveOutputStateChanged = null;
const activeTrackDownloadControllers = new Map();
const addonTrackDownloads = new Map();

async function drainTrackDownloads() {
    if (processingTrackDownloads) return;
    processingTrackDownloads = true;
    try {
        for (const [nonce, run] of downloadQueue) {
            downloadQueue.delete(nonce);
            try {
                await Promise.resolve().then(run);
            } catch (error) {
                eventsLogger.error('Download queue error:', error);
            } finally {
                activeTrackDownloadControllers.delete(nonce);
            }
        }
    } finally {
        processingTrackDownloads = false;
    }
}

const BACKGROUND_THROTTLING_KEY = 'modSettings.window.backgroundThrottling';
const WASAPI_EXCLUSIVE_DEVICE_ID_SETTING_KEY = 'modSettings.nativeAudioOutput.wasapiExclusiveDeviceId';
const WASAPI_EXCLUSIVE_OUTPUT_ENABLED_SETTING_KEY = 'modSettings.nativeAudioOutput.enableWasapiExclusiveOutput';
const WASAPI_EXCLUSIVE_FORCE_FULL_VOLUME_SETTING_KEY = 'modSettings.nativeAudioOutput.forceWasapiExclusiveFullVolume';
const YASP_CHUNK_TAP_ENABLED_SETTING_KEY = 'modSettings.nativeAudioOutput.enableYaspChunkTap';
const ISOLATED_ADDON_WORLD_ID_START = 10000;
const isolatedAddonWorldIds = new Map();
let nextIsolatedAddonWorldId = ISOLATED_ADDON_WORLD_ID_START;
let isolatedAddonRuntimeSource = null;
const isolatedAddonExecutionStore = new IsolatedAddonExecutionStore();
const addonSecretScopes = new Map();
const { AddonModuleHost } = require('./lib/pulsesync/addonModuleHost.js');
const addonModuleHost = new AddonModuleHost(() => nextIsolatedAddonWorldId++);

const getIsolatedAddonWorldId = (webContents, addonId) => {
    const key = `${webContents.id}:${addonId}`;
    let worldId = isolatedAddonWorldIds.get(key);
    if (!worldId) {
        worldId = nextIsolatedAddonWorldId++;
        isolatedAddonWorldIds.set(key, worldId);
    }
    return worldId;
};

const getIsolatedAddonRuntimeSource = () => {
    if (!pulsesyncDevConfig_js_1.pulseSyncDevConfig.enabled && isolatedAddonRuntimeSource) return isolatedAddonRuntimeSource;
    const runtimePath = nodePath.join(electron_1.app.getAppPath(), 'app', 'pulsesync-web', 'isolated.js');
    const runtimeSource = fs.readFileSync(runtimePath, 'utf8');
    if (!pulsesyncDevConfig_js_1.pulseSyncDevConfig.enabled) isolatedAddonRuntimeSource = runtimeSource;
    return runtimeSource;
};

const MiniPlayer = miniPlayer_js_1.getMiniPlayer();

MiniPlayer.updateSettingsState(store_js_1.getModSettings());

const PROGRESS_BAR_THROTTLE_MS = 200;
const PULSESYNC_APP_AUTO_INSTALL_ENABLED = false;
const PLAYLIST_LINK_IMPORT_PROGRESS = 'PLAYLIST_LINK_IMPORT_PROGRESS';
const activePlaylistLinkImports = new Map();
let pulseSyncManager_js_1;
const repairPlaylistLinkImportMessage = (value) => {
    let text = String(value || '');

    for (let attempt = 0; attempt < 2 && /(?:Р.|С.){2,}/.test(text); attempt += 1) {
        const repaired = iconv.encode(text, 'windows-1251').toString('utf8');
        if (!repaired || repaired.includes('\uFFFD') || repaired === text) break;
        text = repaired;
    }

    return text;
};
const isBoolean = (value) => {
    return typeof value === 'boolean';
};

const getLastFmScrobbler = () => scrobbleManager_js_1.scrobblerManager.getScrobblerByType('Last.fm');

const normalizeSubstitutedTrack = (track) => {
    if (!track) return;

    const substituted = track.substituted;
    if (substituted) {
        track.title = substituted.title ?? track.title;
        track.artists = substituted.artists ?? track.artists;
        track.version = substituted.version ?? track.version;
        track.derivedColors = substituted.derivedColors ?? track.derivedColors;
        track.ogImage = substituted.ogImage ?? substituted.coverUri ?? track.ogImage;
        track.isSubstituted = true;
    }

    track.coverUri =
        substituted?.coverUri ||
        substituted?.ogImage ||
        substituted?.cover?.uri ||
        substituted?.albums?.[0]?.coverUri ||
        track.albums?.[0]?.coverUri ||
        track.ogImage ||
        track.cover?.uri ||
        track.coverUri;
};

const getLastFmScrobblingState = () => {
    const lastFmEnabled = Boolean(store_js_1.getModSettings()?.scrobblers?.lastfm?.enable);
    if (!lastFmEnabled) {
        return 'disabled';
    }

    const lastFmScrobbler = getLastFmScrobbler();
    return lastFmScrobbler?.isLoggedIn?.() ? 'enabled_logged_in' : 'enabled_logged_out';
};

const withDerivedFeatureMetrics = (modSettings) => ({
    ...modSettings,
    scrobblers: {
        ...modSettings?.scrobblers,
        lastfm: {
            ...modSettings?.scrobblers?.lastfm,
            scrobblingState: getLastFmScrobblingState(),
        },
    },
});

const buildLastFmScrobblingStatePatch = () => ({
    modSettings: {
        scrobblers: {
            lastfm: {
                scrobblingState: getLastFmScrobblingState(),
            },
        },
    },
});

const buildFeaturesSnapshot = () => {
    return {
        sendModAnonymizedMetrics: store_js_1.get('sendModAnonymizedMetrics'),
        enableYnisonPlayerRemoteControl: store_js_1.get('enableYnisonPlayerRemoteControl'),
        ynisonInterceptPlayback: store_js_1.get('ynisonInterceptPlayback'),
        autoUpdates: store_js_1.get('autoUpdates'),
        modSettings: withDerivedFeatureMetrics(store_js_1.getModSettings()),
    };
};

const CUSTOM_SHADER_SOURCE_KEY = 'modSettings.vibeAnimationEnhancement.customShaderSource';
const VIBE_ANIMATION_VARIANT_KEY = 'modSettings.vibeAnimationEnhancement.animationVariant';
const VIBE_PREVIOUS_ANIMATION_VARIANT_KEY = 'modSettings.vibeAnimationEnhancement.previousAnimationVariant';

const buildFeaturesPatch = (path, value) => {
    if (!path || typeof path !== 'string' || path === CUSTOM_SHADER_SOURCE_KEY) {
        return null;
    }

    if (path.startsWith('modSettings.globalShortcuts.') && path !== 'modSettings.globalShortcuts.enable' && path !== 'modSettings.globalShortcuts.enabled') {
        return null;
    }

    const patch = {};
    const keys = path.split('.');
    const lastKey = keys.pop();
    let current = patch;

    for (const key of keys) {
        current[key] = {};
        current = current[key];
    }

    current[lastKey] = value;

    if (path.startsWith('modSettings.scrobblers.lastfm.')) {
        patch.modSettings = patch.modSettings || {};
        patch.modSettings.scrobblers = patch.modSettings.scrobblers || {};
        patch.modSettings.scrobblers.lastfm = {
            ...(patch.modSettings.scrobblers.lastfm || {}),
            scrobblingState: getLastFmScrobblingState(),
        };
    }

    return patch;
};

const updateGlobalShortcuts = (settings = store_js_1.getModSettings()?.globalShortcuts) =>
    registerShortcuts(settings, {
        globalShortcut: electron_1.globalShortcut,
        windowsHotkeys,
        sendAction: (action, value) => sendPlayerAction(mainWindow, action, value),
        logger: eventsLogger,
        recording: isGlobalShortcutsRecordingActive,
    });

const restartApplication = () => {
    electron_1.app.relaunch();
    electron_1.app.exit();
};

const handleApplicationEvents = (window) => {
    ipcRegistry?.dispose();
    ipcRegistry = createIpcEventRegistry(window);
    window.once('closed', ipcRegistry.dispose);
    let applicationInitFinishedAt = 0;
    const updateBackgroundThrottling = () => {
        // Keep the window unthrottled until the initial load finishes, even when starting in the tray.
        if (applicationInitFinishedAt) window.webContents.setBackgroundThrottling(store_js_1.get(BACKGROUND_THROTTLING_KEY) !== false);
    };
    const updateSuspension = () => {
        const playing = state_js_1.state.player.isPlaying;
        (0, appSuspension_js_1.toggleAppSuspension)(playing, playing && window.isVisible() && store_js_1.get('modSettings.window.preventDisplaySleep'));
    };
    window.on('show', updateSuspension);
    window.on('hide', updateSuspension);
    window.once('closed', () => (0, appSuspension_js_1.toggleAppSuspension)(false));
    let quietPlaybackSince = null;
    const resetIdleUpdatePlayback = () => {
        quietPlaybackSince = null;
    };
    const observedAddonWebContents = window.webContents;
    const observedAddonSenderId = observedAddonWebContents.id;
    const clearAddonSecretScopes = () => {
        isolatedAddonExecutionStore.clearSender(observedAddonSenderId);
        for (const [worldId, scope] of addonSecretScopes) {
            if (scope.sender === observedAddonWebContents) addonSecretScopes.delete(worldId);
        }
    };
    window.webContents.on('did-start-navigation', (_event, _url, isInPlace, isMainFrame) => {
        if (isMainFrame && !isInPlace) {
            resetIdleUpdatePlayback();
            clearAddonSecretScopes();
        }
    });
    window.webContents.on('render-process-gone', () => {
        resetIdleUpdatePlayback();
        clearAddonSecretScopes();
    });
    window.webContents.once('destroyed', clearAddonSecretScopes);
    let lastAudioChangeAt = 0;
    window.webContents.on('audio-state-changed', () => {
        lastAudioChangeAt = performance.now();
    });
    let startupPlaybackHandled = false;
    let startupPlaybackTimer;
    const startPlaybackOnStartup = () => {
        if (startupPlaybackHandled) return;
        startupPlaybackHandled = true;
        clearTimeout(startupPlaybackTimer);
        if (window.isDestroyed() || !store_js_1.getModSettings()?.vibeAnimationEnhancement?.autoLaunchOnAppStartup || state_js_1.state.player.isPlaying) return;
        eventsLogger.info('Auto launch enabled: requesting playback');
        exports.sendPlayerAction(window, playerActions_js_1.PlayerActions.PLAY);
    };
    window.once('closed', () => clearTimeout(startupPlaybackTimer));
    mainWindow = window;
    registerGlobalApplicationEvents();
    addonModuleHost.register(ipcRegistry);
    authDiagnostics.startAppAttempt();
    ipcRegistry.on(IpcChannel.BOOTSTRAP, (event) => {
        event.returnValue = deviceInfo_js_1.getDesktopRuntimeInfo();
    });
    ipcRegistry.on(IpcChannel.AUTH_DIAGNOSTIC, (_event, payload) => authDiagnostics.recordRenderer(payload));
    ipcRegistry.on(IpcChannel.OFFLINE_SYNC_CONFIG, (_event, config) => setOfflineSyncConfig(config));
    ipcRegistry.on(IpcChannel.SAVE_PNG_IMAGE_TO_LOCAL_DISK, async (_event, payload) => {
        if (isPngSavePayload(payload)) await handleSavePngImageToLocalDisk(payload.defaultPath, payload.buffer);
    });
    eventsLogger.info('Application events handler initialized');

    const updater = (0, updater_js_1.getUpdater)();
    const trackDownloader = new trackDownloader_js_1.TrackDownloader(window);
    let ugcLoudnessToast = null;
    const ugcLoudness = new UgcLoudness({
        downloader: trackDownloader,
        cachePath: nodePath.join(electron_1.app.getPath('userData'), 'ugc-loudness-v1.json'),
        tempPath: electron_1.app.getPath('temp'),
        isEnabled: () => store_js_1.getModSettings()?.r128Normalization === true,
        logger: new Logger_js_1.Logger('UgcLoudness'),
        onProgress: (state) => {
            if (window.isDestroyed()) return;
            sendToApplicationRenderer(window, events_js_1.Events.UGC_LOUDNESS_PROGRESS, state);
            if (state.stage === 'queued') return;
            const toastId = 'ugc-loudness';
            if (state.stage === 'cancelled') {
                if (ugcLoudnessToast?.operationId === state.operationId) {
                    sendBasicToastDismiss(window, toastId, ugcLoudnessToast.nonce);
                    ugcLoudnessToast = null;
                }
                return;
            }
            if (ugcLoudnessToast?.operationId !== state.operationId) {
                ugcLoudnessToast = {
                    operationId: state.operationId,
                    nonce: sendBasicToastCreate(window, toastId, `Нормализация R128: #s\n${state.track.title}`, false),
                };
            }
            const percent = state.progress === null ? '' : `: ${state.progress}%`;
            const labels = {
                downloading: `Загрузка файла${percent}`,
                analyzing: `Анализ громкости${percent}`,
                saving: 'Сохранение в кеш',
                ready: state.r128 ? 'Готово, сохранено в кеш' : 'В треке нет измеримого звука',
                error: 'Не удалось рассчитать громкость',
            };
            const progress =
                state.stage === 'downloading'
                    ? (state.progress ?? 0) / 2
                    : state.stage === 'analyzing'
                      ? 50 + (state.progress ?? 0) * 0.49
                      : state.stage === 'ready'
                        ? 100
                        : state.stage === 'saving'
                          ? 99
                          : -1;
            const notification = ugcLoudnessToast;
            sendProgressBarChange(window, toastId, progress, labels[state.stage], notification.nonce);
            if (state.stage === 'ready' || state.stage === 'error') {
                const timer = setTimeout(() => {
                    if (ugcLoudnessToast !== notification) return;
                    sendBasicToastDismiss(window, toastId, notification.nonce);
                    ugcLoudnessToast = null;
                }, 4000);
                timer.unref?.();
            }
        },
    });
    window.once('closed', () => ugcLoudness.dispose());
    const yandexStationRuntime = getYandexStationRuntime({
        logger: yandexStationLogger,
        session: window.webContents.session,
    });

    registerYandexStationIpc(ipcRegistry, {
        runtime: yandexStationRuntime,
    });
    yandexStationRuntime.on('stateChanged', (state) => {
        if (window?.webContents && typeof window.webContents.send === 'function') {
            sendToApplicationRenderer(window, events_js_1.Events.YANDEX_STATION_STATE, state);
        }
    });
    yandexStationRuntime.on('playbackStateChanged', (state) => {
        if (window?.webContents && typeof window.webContents.send === 'function') {
            sendToApplicationRenderer(window, events_js_1.Events.YANDEX_STATION_PLAYBACK_STATE, state);
        }
    });
    unsubscribeYaspAudioFormatChanged?.();
    unsubscribeYaspAudioFormatChanged = nativeAudioOutput.onYaspAudioFormatChanged((format) => {
        if (window?.webContents && typeof window.webContents.send === 'function') {
            sendToApplicationRenderer(window, events_js_1.Events.NATIVE_AUDIO_OUTPUT_YASP_AUDIO_FORMAT_CHANGED, format);
        }
    });
    unsubscribeWasapiExclusiveOutputStateChanged?.();
    unsubscribeWasapiExclusiveOutputStateChanged = nativeAudioOutput.onWasapiExclusiveOutputStateChanged((state) => {
        if (window?.webContents && typeof window.webContents.send === 'function') {
            sendToApplicationRenderer(window, events_js_1.Events.NATIVE_AUDIO_OUTPUT_WASAPI_EXCLUSIVE_OUTPUT_STATE_CHANGED, state);
        }
    });
    const syncYandexStationEnabled = () => {
        if (store_js_1.getModSettings()?.playerBarEnhancement?.enableYandexStationCast !== false) {
            yandexStationRuntime.start();
        } else {
            void yandexStationRuntime.stop();
        }
    };
    syncYandexStationEnabled();

    updateGlobalShortcuts();

    pulseSyncManager_js_1 = getPulseSyncManager(window);
    unsubscribePulseSyncValidationConnectionError?.();
    const pulseSyncManager = pulseSyncManager_js_1;
    registerListeningIpc(ipcRegistry, pulseSyncManager, window);
    ipcRegistry.handle(events_js_1.Events.GET_UGC_LOUDNESS, (event, track) => {
        if (track?.sharedRequestId === undefined) return ugcLoudness.get(track);
        if (window.isDestroyed() || event.sender !== window.webContents || event.senderFrame !== window.webContents.mainFrame) return null;
        const upload = getListeningUpload(pulseSyncManager, track.sharedRequestId);
        return upload ? ugcLoudness.get(track, upload) : null;
    });
    const canApplyIdleUpdate = () =>
        !state_js_1.state.willQuit &&
        !window.isDestroyed() &&
        !window.webContents.isDestroyed() &&
        !window.webContents.isLoadingMainFrame() &&
        !window.webContents.isCurrentlyAudible() &&
        !yandexStationRuntime.activeSpeakerId &&
        quietPlaybackSince !== null &&
        performance.now() - Math.max(quietPlaybackSince, lastAudioChangeAt) >= 20_000 &&
        electron_1.powerMonitor.getSystemIdleTime() >= 5 * 60;
    const modAutoUpdateEnabled = () => store_js_1.getModSettings()?.appAutoUpdates?.enableModAutoUpdate === true;
    let quitForModUpdateScheduled = false;
    pulseSyncManager.getIdleUpdateStatus = () => ({
        pid: process.pid,
        safe: !quitForModUpdateScheduled && canApplyIdleUpdate(),
        modEnabled: !pulsesyncDevConfig_js_1.pulseSyncDevConfig.enabled && modAutoUpdateEnabled(),
    });
    pulseSyncManager.quitForIdleModUpdate = (pid) => {
        if (pid !== process.pid || quitForModUpdateScheduled || pulsesyncDevConfig_js_1.pulseSyncDevConfig.enabled || !modAutoUpdateEnabled() || !canApplyIdleUpdate()) {
            return false;
        }
        quitForModUpdateScheduled = true;
        setImmediate(() => {
            quitForModUpdateScheduled = false;
            if (modAutoUpdateEnabled() && canApplyIdleUpdate()) updater.quitForModUpdate();
        });
        return true;
    };
    const validationErrorToastId = 'pulsesync-validation-connection-error';
    const validationErrorMessage = 'Не удалось проверить авторизацию PulseSync. Проверьте доступ к ru-node-1.pulsesync.dev через VPN, прокси или zapret.';
    let validationNotificationsReady = false;
    let validationErrorToastPending = false;
    let validationErrorToastNonce;
    const showValidationErrorToast = () => {
        if (!validationErrorToastPending || !validationNotificationsReady || window.isDestroyed() || window.webContents.isDestroyed()) return;
        validationErrorToastPending = false;
        validationErrorToastNonce = sendBasicToastCreate(window, validationErrorToastId, validationErrorMessage, 'Ясно');
        sendToApplicationRenderer(window, events_js_1.Events.PULSESYNC_VALIDATION_CONNECTION_ERROR, {
            failed: true,
            blocking: !pulseSyncManager.userValidationTokenValidated,
        });
    };
    const onValidationConnectionError = (hasError) => {
        if (window.isDestroyed() || window.webContents.isDestroyed()) return;
        validationErrorToastPending = hasError;
        if (!hasError) {
            if (validationErrorToastNonce) sendBasicToastDismiss(window, validationErrorToastId, validationErrorToastNonce);
            validationErrorToastNonce = undefined;
            if (validationNotificationsReady) {
                sendToApplicationRenderer(window, events_js_1.Events.PULSESYNC_VALIDATION_CONNECTION_ERROR, { failed: false, blocking: false });
            }
            return;
        }
        showValidationErrorToast();
    };
    pulseSyncManager.on('user-validation-connection-error', onValidationConnectionError);
    const unsubscribeValidationConnectionError = () => pulseSyncManager.off('user-validation-connection-error', onValidationConnectionError);
    unsubscribePulseSyncValidationConnectionError = unsubscribeValidationConnectionError;
    window.once('closed', unsubscribeValidationConnectionError);
    if (pulseSyncManager.userValidationConnectionError) onValidationConnectionError(true);
    addonModuleHost.attach(pulseSyncManager_js_1, window.webContents);
    pulseSyncManager_js_1.start();
    scrobbleManager_js_1.handleRegisterPulseSyncScrobbler(pulseSyncManager_js_1);

    ipcRegistry.on(events_js_1.Events.DOWNLOAD_CURRENT_TRACK, async (event, trackId) => {
        let callback = (progressRenderer, progressWindow) => {
            sendProgressBarChange(window, 'trackDownloadCurrent', progressRenderer * 100);
            window.setProgressBar(progressWindow);
        };

        eventsLogger.info('Event received', events_js_1.Events.DOWNLOAD_CURRENT_TRACK);
        await trackDownloader.downloadSingleTrack(trackId, throttle(callback, PROGRESS_BAR_THROTTLE_MS));
    });

    ipcRegistry.on(events_js_1.Events.DOWNLOAD_TRACK, async (event, trackId, trackName = '') => {
        const toastID = `trackDownload|${trackId}`;
        const toastNonce = sendBasicToastCreate(window, toastID, trackName ? 'Загрузка трека: ' + trackName : 'Загрузка трека...', false);

        let callback = (progressRenderer, progressWindow) => {
            sendProgressBarChange(window, toastID, progressRenderer * 100, undefined, toastNonce);
            window.setProgressBar(progressWindow);
        };

        eventsLogger.info('Event received', events_js_1.Events.DOWNLOAD_TRACK);
        await trackDownloader.downloadSingleTrack(trackId, throttle(callback, PROGRESS_BAR_THROTTLE_MS));
        setTimeout(() => sendBasicToastDismiss(window, toastID, toastNonce), 2000);
    });

    const startTrackDownload = (trackIds, dirType = undefined, dirName = undefined, addonRequest = undefined) => {
        if (!trackIds?.length) return;

        const hash = crypto
            .createHash('md5')
            .update([dirType, ...trackIds].join('|'))
            .digest('hex');

        let message = 'Загрузка треков...';
        if (dirName) {
            switch (dirType) {
                case 'album':
                    message = `Загрузка альбома | #s | ${dirName}`;
                    break;
                case 'playlist':
                    message = `Загрузка плейлиста | #s | ${dirName}`;
                    break;
                case 'single':
                    message = `Загрузка сингла | #s | ${dirName}`;
                    break;
                case 'podcast':
                    message = `Загрузка подкаста | #s | ${dirName}`;
                    break;
                case 'audiobook':
                    message = `Загрузка аудиокниги | #s | ${dirName}`;
                    break;
                default:
                    message = `Загрузка треков | #s | ${dirName}`;
            }
        }

        const toastID = addonRequest ? `addonTrackDownload|${addonRequest.operationId}` : `trackDownload|${hash}`;
        const abortController = new AbortController();
        const toastNonce = sendBasicToastCreate(window, toastID, message, 'Отменить', events_js_1.Events.DOWNLOAD_TRACKS_CANCEL, (operationNonce) => ({
            toastID,
            operationNonce,
        }));
        activeTrackDownloadControllers.set(toastNonce, abortController);
        const addonOperation = addonRequest
            ? {
                  ownerId: addonRequest.ownerId,
                  windowId: window.webContents.id,
                  nonce: toastNonce,
                  snapshot: { id: addonRequest.operationId, mode: 'file', status: 'queued', trackIds: [...trackIds], progress: 0 },
              }
            : null;
        const publishAddonProgress = (status, progress, error) => {
            if (!addonOperation) return;
            if (['completed', 'failed', 'cancelled'].includes(addonOperation.snapshot.status)) return;
            addonOperation.snapshot.status = status;
            addonOperation.snapshot.progress = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : addonOperation.snapshot.progress;
            if (error) addonOperation.snapshot.error = error;
            sendToApplicationRenderer(window, events_js_1.Events.ADDON_DOWNLOAD_PROGRESS, addonOperation.ownerId, { ...addonOperation.snapshot });
            if (status === 'queued' || status === 'downloading') return;
            delete addonOperation.publish;
            const finished = [...addonTrackDownloads.values()].filter((operation) => ['completed', 'failed', 'cancelled'].includes(operation.snapshot.status));
            while (finished.length > 128) addonTrackDownloads.delete(finished.shift().snapshot.id);
        };
        if (addonOperation) {
            addonOperation.publish = publishAddonProgress;
            addonTrackDownloads.set(addonOperation.snapshot.id, addonOperation);
            publishAddonProgress('queued', 0);
        }

        eventsLogger.info('Event received', events_js_1.Events.DOWNLOAD_TRACKS);

        const resetProgress = (statusLabel) => {
            sendProgressBarChange(window, toastID, -1, statusLabel, toastNonce);
            window.setProgressBar(-1);
        };

        const callback = (progressRenderer, progressWindow, statusLabel) => {
            if (abortController.signal.aborted || progressRenderer < 0 || progressWindow < 0) {
                resetProgress(statusLabel);
                return;
            }

            sendProgressBarChange(window, toastID, progressRenderer * 100, statusLabel, toastNonce);
            publishAddonProgress('downloading', progressRenderer);
            window.setProgressBar(progressWindow);
        };

        const queuedAt = Date.now();
        downloadQueue.set(toastNonce, async () => {
            try {
                const startedAt = Date.now();
                let failed = false;
                let downloadResult;

                try {
                    if (abortController.signal.aborted) {
                        return;
                    }
                    publishAddonProgress('downloading', 0);

                    downloadResult = await trackDownloader.downloadMultipleTracks(trackIds, dirName, throttle(callback, PROGRESS_BAR_THROTTLE_MS), {
                        signal: abortController.signal,
                    });
                } catch (e) {
                    if (abortController.signal.aborted) {
                        eventsLogger.info('Multiple track download canceled:', toastID);
                    } else {
                        failed = true;
                        eventsLogger.error('Error downloading multiple tracks:', e, e.stack);
                    }
                } finally {
                    publishAddonProgress(
                        abortController.signal.aborted
                            ? 'cancelled'
                            : failed || downloadResult?.queueMetrics?.failed > 0
                              ? 'failed'
                              : !downloadResult
                                ? 'cancelled'
                                : 'completed',
                        downloadResult && !failed && !abortController.signal.aborted && !downloadResult.queueMetrics?.failed
                            ? 1
                            : (addonOperation?.snapshot.progress ?? 0),
                        failed || downloadResult?.queueMetrics?.failed > 0 ? 'Не удалось скачать все треки' : undefined,
                    );
                    const elapsedMs = Date.now() - startedAt;
                    const timingMetric = {
                        toastID,
                        dirType,
                        dirName,
                        tracksCount: trackIds.length,
                        elapsedMs,
                        elapsedSeconds: Number((elapsedMs / 1000).toFixed(3)),
                        queueWaitMs: startedAt - queuedAt,
                        canceled: abortController.signal.aborted,
                        failed,
                    };
                    eventsLogger.info('DOWNLOAD_TRACKS timing', timingMetric);

                    const downloaderSettings = store_js_1.getModSettings()?.downloader ?? {};
                    if (downloadResult?.queueMetrics || timingMetric.canceled || timingMetric.failed) {
                        void sendDownloadTracksMetric({
                            timing: {
                                dirType,
                                tracksCount: trackIds.length,
                                elapsedMs: timingMetric.elapsedMs,
                                elapsedSeconds: timingMetric.elapsedSeconds,
                                queueWaitMs: timingMetric.queueWaitMs,
                                canceled: timingMetric.canceled,
                                failed: timingMetric.failed,
                            },
                            pipeline: downloadResult?.queueMetrics ?? null,
                            settings: {
                                concurrencyPreset: downloaderSettings.concurrencyPreset ?? 'adaptive',
                                useMP3: downloaderSettings.useMP3 ?? false,
                                addM3UToPlaylists: downloaderSettings.addM3UToPlaylists ?? false,
                            },
                        });
                    }
                    resetProgress(abortController.signal.aborted ? 'Отменено' : undefined);
                    setTimeout(() => {
                        sendBasicToastDismiss(window, toastID, toastNonce);
                    }, 2000);
                }
            } catch (err) {
                publishAddonProgress('failed', addonOperation?.snapshot.progress ?? 0, 'Не удалось запустить загрузку');
                throw err;
            }
        });
        void drainTrackDownloads();
        return addonOperation?.snapshot;
    };
    ipcRegistry.on(events_js_1.Events.DOWNLOAD_TRACKS, (_event, ids, dirType, dirName) => startTrackDownload(ids, dirType, dirName));
    ipcRegistry.handle(events_js_1.Events.ADDON_DOWNLOAD_START, (_event, request) => {
        const ownerId = request?.ownerId;
        const operationId = request?.operationId;
        const ids = request?.trackIds;
        if (typeof ownerId !== 'string' || !ownerId.trim() || ownerId.length > 200 || typeof operationId !== 'string' || !/^[a-f0-9-]{36}$/.test(operationId)) {
            throw new Error('Invalid addon download identity');
        }
        if (!Array.isArray(ids) || !ids.length || ids.length > 500 || ids.some((id) => typeof id !== 'string' || !/^[\w.:-]{1,200}$/.test(id))) {
            throw new Error('Invalid addon download tracks');
        }
        if (addonTrackDownloads.has(operationId)) throw new Error('Download operation already exists');
        const active = [...addonTrackDownloads.values()].filter((operation) => operation.publish);
        if (active.length >= 16 || active.filter((operation) => operation.ownerId === ownerId).length >= 4) throw new Error('Too many active addon downloads');
        return startTrackDownload([...new Set(ids)], undefined, undefined, { ownerId, operationId });
    });
    const cancelTrackDownload = (toastID, nonce, operation, reason) => {
        const controller = activeTrackDownloadControllers.get(nonce);
        if (!controller || controller.signal.aborted) return false;
        const queued = downloadQueue.delete(nonce);
        activeTrackDownloadControllers.delete(nonce);
        controller.abort(new Error(reason));
        operation?.publish?.('cancelled', operation.snapshot.progress);
        if (queued) {
            sendBasicToastDismiss(window, toastID, nonce);
        } else {
            sendProgressBarChange(window, toastID, -1, 'Отменено', nonce);
            window.setProgressBar(-1);
        }
        return true;
    };
    ipcRegistry.handle(events_js_1.Events.ADDON_DOWNLOAD_CANCEL, (_event, request) => {
        const operation = addonTrackDownloads.get(request?.operationId);
        if (!operation?.publish || operation.ownerId !== request?.ownerId || operation.windowId !== window.webContents.id) return false;
        return cancelTrackDownload(`addonTrackDownload|${operation.snapshot.id}`, operation.nonce, operation, 'Addon track download cancelled');
    });

    ipcRegistry.on(events_js_1.Events.DOWNLOAD_TRACKS_CANCEL, (event, payload = {}) => {
        const toastID = payload?.toastID;
        const operationNonce = payload?.operationNonce;
        const abortController = operationNonce ? activeTrackDownloadControllers.get(operationNonce) : undefined;

        if (!abortController) {
            eventsLogger.warn('No active multiple track download to cancel:', toastID, operationNonce);
            return;
        }

        eventsLogger.info('Canceling multiple track download:', toastID);
        const addonOperation = [...addonTrackDownloads.values()].find((operation) => operation.nonce === operationNonce);
        cancelTrackDownload(toastID, operationNonce, addonOperation, 'Multiple track download canceled by user');
    });

    electron_1.app.on('will-quit', () => {
        activePlaylistLinkImports.forEach(({ controller }) => controller.abort(new Error('Application is closing')));
        activeTrackDownloadControllers.forEach((abortController) => {
            if (!abortController.signal.aborted) {
                abortController.abort(new Error('Application is closing'));
            }
        });
        downloadQueue.clear();
        activeTrackDownloadControllers.clear();
        trackDownloader.abortActiveDownloads(new Error('Application is closing'));
        ugcLoudness.dispose();
        windowsHotkeys.stop();
        electron_1.globalShortcut.unregisterAll();
    });

    electron_1.app.on('child-process-gone', (event, { type, reason }) => {
        if (type === 'GPU') mainWindow?.webContents.send(events_js_1.Events.GPU_STALL, reason);
    });

    ipcRegistry.on(events_js_1.Events.APPLICATION_RESTART, () => {
        eventsLogger.info('Event received', events_js_1.Events.APPLICATION_RESTART);
        restartApplication();
    });

    ipcRegistry.handle('scrobble-login', () => {
        scrobbleManager_js_1.scrobblerManager.getScrobblers().forEach((scrobbler) => {
            scrobbler.login();
        });
    });
    ipcRegistry.handle('scrobble-logout', () => {
        scrobbleManager_js_1.scrobblerManager.getScrobblers().forEach((scrobbler) => {
            scrobbler.logout();
        });
    });
    ipcRegistry.handle('scrobble-lastfm-login', async () => {
        await getLastFmScrobbler().login();
        void sendFeaturesMetric(buildLastFmScrobblingStatePatch());
    });

    ipcRegistry.handle('scrobble-lastfm-logout', async () => {
        await getLastFmScrobbler().logout();
        void sendFeaturesMetric(buildLastFmScrobblingStatePatch());
    });

    ipcRegistry.handle('scrobble-lastfm-get-user', () => getLastFmScrobbler().getUserInfo());
    ipcRegistry.handle('openConfigFile', async () => {
        return await electron_1.shell.openPath(electron_1.app.getPath('userData') + '/config.json');
    });
    ipcRegistry.handle('setPathWithNativeDialog', async (event, key, defaultPath = undefined, properties = undefined) => {
        if (!store_js_1.isRendererStoreKey(key)) return;
        const { canceled, filePaths } = await electron_1.dialog.showOpenDialog({
            defaultPath: defaultPath,
            properties: properties,
        });
        if (canceled || !filePaths) return;

        store_js_1.set(key, filePaths[0]);

        sendNativeStoreUpdate(key, filePaths[0], mainWindow);
    });
    ipcRegistry.handle('playlist-import-track-from-link', async (event, payload) => {
        const link = typeof payload?.url === 'string' ? payload.url.trim() : '';
        const importID = payload?.importID;
        const playlistKind = payload?.playlistKind;
        if (!/^https?:\/\//i.test(link) || typeof importID !== 'string' || !importID || !Number.isSafeInteger(playlistKind) || playlistKind < 0) {
            throw new Error('Некорректные параметры импорта');
        }
        const api = await trackDownloader.waitUntilReady();
        const controller = new AbortController();
        const uploader = new YandexMusicUploader(api, {
            signal: controller.signal,
            onState: (state) => sendToApplicationRenderer(window, PLAYLIST_LINK_IMPORT_PROGRESS, { importID, ...state }),
        });
        await uploader.initialize(playlistKind);
        if (String(payload?.playlistUid) !== uploader.uid) {
            uploader.dispose();
            throw new Error('Импорт доступен только в собственные плейлисты');
        }
        const operationKey = `${uploader.uid}:${playlistKind}:${link}`;
        const activeImport = activePlaylistLinkImports.get(operationKey);
        if (activeImport) {
            uploader.dispose();
            return { ...(await activeImport.promise), importID };
        }
        const toastID = `trackImport|${crypto.createHash('md5').update(`${link}|${Date.now()}`).digest('hex')}`;

        eventsLogger.info('Event received playlist-import-track-from-link', link);
        const toastNonce = sendBasicToastCreate(window, toastID, 'Импорт треков по ссылке | #s', false);

        const progressCallback = (progressRenderer, progressWindow, statusLabel) => {
            sendProgressBarChange(window, toastID, Math.max(progressRenderer, 0) * 100, statusLabel, toastNonce);
            window.setProgressBar(progressWindow);
        };

        const operation = (async () => {
            try {
                let waitingForProcessing = false;
                const downloadProgress = throttle((progressRenderer, progressWindow, statusLabel) => {
                    if (!waitingForProcessing) progressCallback(Math.min(progressRenderer, 0.99), Math.min(progressWindow, 0.99), statusLabel);
                }, PROGRESS_BAR_THROTTLE_MS);
                const importedTracks = await trackDownloader.importTracksFromUrl(link, downloadProgress, {
                    collectTracks: false,
                    signal: controller.signal,
                    onTrackReady: (importedTrack) => uploader.uploadTrack(importedTrack),
                });
                waitingForProcessing = true;
                progressCallback(0.99, 0.99, 'Ожидание обработки в Яндекс Музыке...');
                const uploadResult = await uploader.finish();
                const errors = [...importedTracks.errors, ...uploadResult.errors];
                const failedCount = importedTracks.failedCount + uploadResult.errors.length;
                const successLabel =
                    uploadResult.unconfirmedCount > 0
                        ? `Требуют проверки: ${uploadResult.unconfirmedCount}`
                        : uploadResult.processingCount > 0
                          ? `Обрабатывается: ${uploadResult.processingCount}`
                          : failedCount > 0
                            ? uploadResult.importedCount > 0
                                ? `${uploadResult.importedCount} / ${importedTracks.totalCount}`
                                : 'Ошибка'
                            : 'Готово';

                progressCallback(1, 1, successLabel);
                setTimeout(() => {
                    sendBasicToastDismiss(window, toastID, toastNonce);
                    window.setProgressBar(-1);
                }, 2000);

                if (failedCount > 0) {
                    eventsLogger.warn(`Import from link completed with skipped tracks: ${failedCount}/${importedTracks.totalCount}`, errors);
                }
                eventsLogger.info('Playlist link import completed', {
                    importID,
                    importedCount: uploadResult.importedCount,
                    processingCount: uploadResult.processingCount,
                    unconfirmedCount: uploadResult.unconfirmedCount,
                    skippedCount: uploadResult.skippedCount,
                    failedCount,
                });

                return {
                    importID,
                    importedCount: uploadResult.importedCount,
                    totalCount: importedTracks.totalCount,
                    failedCount,
                    processingCount: uploadResult.processingCount,
                    unconfirmedCount: uploadResult.unconfirmedCount,
                    skippedCount: uploadResult.skippedCount,
                    errors: errors.map(repairPlaylistLinkImportMessage),
                };
            } catch (error) {
                const rawMessage = error instanceof Error ? error.message : 'Не удалось импортировать треки по ссылке';
                const errorMessage = repairPlaylistLinkImportMessage(
                    String(rawMessage)
                        .split(/\r\n|[\r\n]/)
                        .map((line) => line.trim())
                        .filter(Boolean)
                        .at(-1),
                );

                sendProgressBarChange(window, toastID, 0, 'Ошибка', toastNonce);
                window.setProgressBar(-1);
                setTimeout(() => {
                    sendBasicToastDismiss(window, toastID, toastNonce);
                }, 2500);
                eventsLogger.error('Error importing tracks from link:', error, error?.stack);
                throw new Error(errorMessage || 'Не удалось импортировать треки по ссылке');
            } finally {
                uploader.dispose();
            }
        })();
        activePlaylistLinkImports.set(operationKey, { promise: operation, controller });
        try {
            return await operation;
        } finally {
            activePlaylistLinkImports.delete(operationKey);
        }
    });
    ipcRegistry.handle('playlist-prefetch-track-from-link', async (event, payload) => {
        const link = payload?.url;

        eventsLogger.info('Event received playlist-prefetch-track-from-link', link);

        try {
            const prefetchedInfo = await trackDownloader.prefetchTracksFromUrl(link);

            return {
                isAvailable: true,
                trackCount: prefetchedInfo.trackCount,
                isPlaylist: prefetchedInfo.isPlaylist,
                artist: prefetchedInfo.artist,
                title: prefetchedInfo.title,
            };
        } catch (error) {
            const rawMessage = error instanceof Error ? error.message : 'Не удалось проверить ссылку';
            const errorMessage = repairPlaylistLinkImportMessage(
                String(rawMessage)
                    .split(/\r\n|[\r\n]/)
                    .map((line) => line.trim())
                    .filter(Boolean)
                    .at(-1),
            );

            eventsLogger.warn('Prefetch for link import failed:', errorMessage);
            return {
                isAvailable: false,
                trackCount: 0,
                isPlaylist: false,
                title: null,
                message: errorMessage || 'Не удалось проверить ссылку',
            };
        }
    });
    ipcRegistry.on('autoStartupStatus', async (event, data) => {
        electron_1.app.setLoginItemSettings({
            openAtLogin: data ?? false,
            path: electron_1.app.getPath('exe'),
        });
    });
    ipcRegistry.on(IpcChannel.WINDOW_MINIMIZE, () => {
        eventsLogger.info('Event received', IpcChannel.WINDOW_MINIMIZE);
        (0, minimize_js_1.minimize)(window);
    });
    ipcRegistry.on(IpcChannel.WINDOW_MAXIMIZE, () => {
        eventsLogger.info('Event received', IpcChannel.WINDOW_MAXIMIZE);
        (0, toggleMaximize_js_1.toggleMaximize)(window);
    });
    const closeWindow = () => {
        eventsLogger.info('Event received', IpcChannel.WINDOW_CLOSE);
        if ([platform_js_1.Platform.WINDOWS, platform_js_1.Platform.LINUX].includes(deviceInfo_js_1.devicePlatform)) {
            if (store_js_1.getModSettings()?.window?.toTray ?? state_js_1.state.player.isPlaying) {
                (0, toggleWindowVisibility_js_1.toggleWindowVisibility)(window, false);
            } else {
                electron_1.app.quit();
            }
        } else {
            electron_1.app.quit();
        }
    };
    ipcRegistry.on(IpcChannel.WINDOW_CLOSE, closeWindow);
    ipcRegistry.on(IpcChannel.COMMON_WINDOW_CLOSE, closeWindow, RendererTrustProfile.AUTH);
    ipcRegistry.on(IpcChannel.INSTALL_UPDATE, () => {
        eventsLogger.info('Event received', IpcChannel.INSTALL_UPDATE);
        updater.install();
    });
    ipcRegistry.on(events_js_1.Events.APP_STALL_CANCEL_RESTART, () => {
        eventsLogger.info('Event received', events_js_1.Events.APP_STALL_CANCEL_RESTART);
    });
    ipcRegistry.on(events_js_1.Events.PULSESYNC_WEBHOST_HEALTH, (event, payload) => {
        if (event.sender !== window.webContents) return;
        const status = ['booting', 'ready', 'failed'].includes(payload?.status) ? payload.status : 'unknown';
        eventsLogger.info('PulseSync WebHost health update', status);
    });
    ipcRegistry.handle(events_js_1.Events.PULSESYNC_ADDON_RECOVERY, (event, payload) => {
        if (event.sender !== window.webContents) throw new Error('PulseSync addon recovery rejected an unknown sender');
        return pulseSyncManager_js_1.handleAddonRecoveryRequest(payload);
    });
    ipcRegistry.on(IpcChannel.APPLICATION_READY, async (event, language) => {
        eventsLogger.info('Event received', IpcChannel.APPLICATION_READY);
        void sendFeaturesMetric(buildFeaturesSnapshot());

        isPlayerReady = false;
        validationNotificationsReady = false;
        validationErrorToastPending = pulseSyncManager.userValidationConnectionError;
        clearTimeout(startupPlaybackTimer);

        (0, pulseSyncManager_js_1.readyEvent)();
        (0, deviceInfo_js_1.logHardwareInfo)();
        (0, pulseSyncManager_js_1.validatePremium)();

        if (state_js_1.state.deeplink) {
            (0, handleDeeplink_js_1.navigateToDeeplink)(window, state_js_1.state.deeplink);
        }
        if (updater.latestAvailableVersion) {
            (0, exports.sendUpdateAvailable)(window, updater.latestAvailableVersion);
        }
        if ((0, store_js_1.isFirstLaunch)()) {
            (0, exports.sendAnalyticsOnFirstLaunch)(window);
        }
        (0, exports.sendProbabilityBucket)(window, updater.getProbabilityBucket());
        if (!startupPlaybackHandled && store_js_1.getModSettings()?.vibeAnimationEnhancement?.autoLaunchOnAppStartup) {
            startupPlaybackTimer = setTimeout(startPlaybackOnStartup, 4000);
        }

        const version = electron_1.app.getVersion();
        const releaseNotes = await (0, loadReleaseNotes_js_1.loadReleaseNotes)(language);
        if (!releaseNotes) {
            return;
        }
        const { [`${i18nKeys_js_1.KEY_DESKTOP_RELEASE_NOTES_DEFAULT}`]: defaultReleaseNote, ...otherNotes } = releaseNotes;
        let translationsReleaseNotes = (0, removeNewerReleaseNotes_js_1.removeNewerReleaseNotes)(otherNotes, version);
        const sortedDescReleaseNotesKeys = (0, getSortedDescReleaseNotesKeys_js_1.getSortedDescReleaseNotesKeys)(translationsReleaseNotes);
        const latestVersion = sortedDescReleaseNotesKeys[0];
        if (!latestVersion) {
            return;
        }
        const extractedVersion = (0, getSortedDescReleaseNotesKeys_js_1.extractVersion)(latestVersion);
        if (
            (0, valid_js_1.default)(extractedVersion) &&
            (0, valid_js_1.default)(version) &&
            (0, gt_js_1.default)(version, extractedVersion) &&
            Array.isArray(defaultReleaseNote)
        ) {
            const dateString = `<date>${(0, formatters_js_1.formatDate)({
                date: config_js_1.config.buildInfo.BUILD_TIME,
                options: (0, dateToDDMonthYYYYProps_js_1.dateToDDMonthYYYYProps)(),
                language,
            })}</date>\n`;
            const dateAST = (0, stringToAST_js_1.stringToAST)(dateString);
            translationsReleaseNotes = {
                ...translationsReleaseNotes,
                [`${i18nKeys_js_1.RELEASE_NOTES_KEY_PREFIX}${version}`]: [...dateAST, ...defaultReleaseNote],
            };
            sortedDescReleaseNotesKeys.unshift(`${i18nKeys_js_1.RELEASE_NOTES_KEY_PREFIX}${version}`);
        }
        (0, exports.sendLoadReleaseNotes)({
            window,
            needToShowReleaseNotes: (0, store_js_1.needToShowReleaseNotes)(),
            sortedDescReleaseNotesKeys,
            translationsReleaseNotes,
        });
        const ffmpegInstaller = getFfmpegUpdater();

        if (!(await ffmpegInstaller.isInstalled())) {
            const ffmpegToastNonce = sendBasicToastCreate(window, 'ffmpeg', 'Обновление компонента: ffmpeg', false);

            let callback = (progressRenderer, progressWindow) => {
                sendProgressBarChange(window, 'ffmpeg', progressRenderer * 100, undefined, ffmpegToastNonce);
                window.setProgressBar(progressWindow);
            };
            ffmpegInstaller
                .ensureInstalled(throttle(callback, PROGRESS_BAR_THROTTLE_MS))
                .then(() => {
                    sendBasicToastDismiss(window, 'ffmpeg', ffmpegToastNonce);
                })
                .catch((err) => {
                    sendProgressBarChange(window, 'ffmpeg', -1, undefined, ffmpegToastNonce);
                    eventsLogger.error(err);
                    setTimeout(() => {
                        sendBasicToastDismiss(window, 'ffmpeg', ffmpegToastNonce);
                    }, 2500);
                });
        }

        const ytDlpInstaller = getYtDlpInstaller();
        if (await ytDlpInstaller.hasInstalledBinary()) {
            const isInstalled = await ytDlpInstaller.isInstalled();
            if (!isInstalled) {
                const ytDlpToastNonce = sendBasicToastCreate(window, 'yt-dlp', 'Обновление компонента: yt-dlp', false);

                let callback = (progressRenderer, progressWindow) => {
                    sendProgressBarChange(window, 'yt-dlp', progressRenderer * 100, undefined, ytDlpToastNonce);
                    window.setProgressBar(progressWindow);
                };
                ytDlpInstaller
                    .ensureInstalled(throttle(callback, PROGRESS_BAR_THROTTLE_MS))
                    .then(() => {
                        sendBasicToastDismiss(window, 'yt-dlp', ytDlpToastNonce);
                    })
                    .catch((err) => {
                        sendProgressBarChange(window, 'yt-dlp', -1, undefined, ytDlpToastNonce);
                        eventsLogger.error(err);
                        setTimeout(() => {
                            sendBasicToastDismiss(window, 'yt-dlp', ytDlpToastNonce);
                        }, 2500);
                    });
            }
        }

        if (PULSESYNC_APP_AUTO_INSTALL_ENABLED) {
            const pulseSyncInstaller = getPulseSyncAppInstaller();
            if (!(await pulseSyncInstaller.isInstalled())) {
                const pulseSyncAppToastNonce = sendBasicToastCreate(window, 'pulsesync-app', 'Установка PulseSync', false);
                let callback = (progressRenderer, progressWindow) => {
                    sendProgressBarChange(window, 'pulsesync-app', progressRenderer * 100, undefined, pulseSyncAppToastNonce);
                    window.setProgressBar(progressWindow);
                };
                try {
                    await pulseSyncInstaller.ensureInstalled(throttle(callback, PROGRESS_BAR_THROTTLE_MS));
                } catch (e) {
                    eventsLogger.error('PulseSync app installation failed:', e, e.stack);
                } finally {
                    sendBasicToastDismiss(window, 'pulsesync-app', pulseSyncAppToastNonce);
                }
            }
        }
    });
    ipcRegistry.on(events_js_1.Events.APPLICATION_INIT_FINISHED, () => {
        eventsLogger.info('Event received', events_js_1.Events.APPLICATION_INIT_FINISHED);

        applicationInitFinishedAt = Date.now();
        updateBackgroundThrottling();
        validationNotificationsReady = true;
        showValidationErrorToast();
        pulseSyncManager_js_1.markApplicationInitFinished();
        const recoveryNotice = pulseSyncManager_js_1.consumeAddonRecoveryNotice();
        if (recoveryNotice?.runtime === 'legacy') {
            sendBasicToastCreate(
                window,
                `legacy-addon-recovery:${recoveryNotice.id}`,
                `Аддон «${recoveryNotice.name}» заблокирован после сбоя запуска. Повторить запуск можно на странице «Аддоны» в PulseSync.`,
                'Ясно',
            );
        }
    });
    ipcRegistry.on(IpcChannel.APPLICATION_THEME, (event, theme) => {
        eventsLogger.info('Event received', IpcChannel.APPLICATION_THEME);
        window.setBackgroundColor(theme === 'light' ? '#FFFFFF' : '#000000');
    });
    ipcRegistry.on(IpcChannel.TRACKS_AVAILABILITY_UPDATED, (event) => {
        const [, setTracksAvailabilityUpdatedAt] = store_js_1.tracksAvailabilityUpdatedAt;
        eventsLogger.info('Event received', IpcChannel.TRACKS_AVAILABILITY_UPDATED);
        setTracksAvailabilityUpdatedAt(Date.now());
    });
    ipcRegistry.on(IpcChannel.REPOSITORY_META_UPDATED, (event) => {
        const [, setRepositoryMetaUpdatedAtStoreValue] = store_js_1.repositoryMetaUpdatedAt;
        eventsLogger.info('Event received', IpcChannel.REPOSITORY_META_UPDATED);
        setRepositoryMetaUpdatedAtStoreValue(Date.now());
    });
    ipcRegistry.on(events_js_1.Events.DOWNLOAD_INFO, (event, data) => {
        eventsLogger.info('Event received', events_js_1.Events.DOWNLOAD_INFO, data);
        (0, pulseSyncManager_js_1.updateDownloadInfo)(data);
    });
    ipcRegistry.handle(events_js_1.Events.GET_CORS, () => {
        return getAllowedUrls();
    });
    ipcRegistry.on(IpcChannel.PLAYER_DIAGNOSTIC, (_event, data) => {
        if (data.kind === 'listening-ugc') {
            const { reason, action, operation, attempt, status } = data;
            eventsLogger.info('Listening UGC playback', { reason, action, operation, attempt, status });
            return;
        }
        eventsLogger.info('Playback transition diagnostic', {
            kind: data.kind,
            requestId: data.requestId,
            trackId: data.trackId,
            method: data.method,
            mode: data.mode,
            outcome: data.outcome,
            cacheHit: data.cacheHit,
            durationMs: data.durationMs,
            timings: data.timings,
        });
    });
    let lastReportedPlayback;
    ipcRegistry.on(IpcChannel.PLAYER_STATE, (event, data) => {
        const sharedUpload = data.pulseSyncSharedUpload === true;
        const terminal = data.status === 'ended' || data.status === 'idle' || (data.status === 'stopped' && (sharedUpload || lastReportedPlayback?.pulseSyncSharedUpload));
        if (data.isPlaying === false && (data.status === 'paused' || terminal)) {
            quietPlaybackSince ??= performance.now();
        } else {
            resetIdleUpdatePlayback();
        }
        eventsLogger.info('Event received', IpcChannel.PLAYER_STATE, {
            status: data?.status,
            trackId: data?.track?.id,
            position: data?.progress?.position,
            seekEventSequence: data?.seekEventSequence,
        });

        try {
            nativeAudioOutput.updateWasapiExclusivePlayerState(data);
            if (isBoolean(data.isPlaying)) {
                state_js_1.state.player.isPlaying = data.isPlaying;
                updateSuspension();
            }
            if (isBoolean(data.canMoveBackward)) {
                state_js_1.state.player.canMoveBackward = data.canMoveBackward;
            }
            if (isBoolean(data.canMoveForward)) {
                state_js_1.state.player.canMoveForward = data.canMoveForward;
            }

            normalizeSubstitutedTrack(data?.track);
            normalizeSubstitutedTrack(data?.previousTrack);
            normalizeSubstitutedTrack(data?.nextTrack);

            (0, tray_js_1.updateTrayMenu)(window);
            const isActiveState = ['paused', 'playing'].includes(data?.status);
            const isPlayable = (isPlayerReady || sharedUpload) && isActiveState;

            MiniPlayer.updatePlayerState(structuredClone(data));
            (0, taskBarExtension_js_1.onPlayerStateChange)(window, data);

            if (terminal && lastReportedPlayback) {
                // During auto-advance the queue can already point at the next track.
                const stopped = { ...lastReportedPlayback, status: 'ended', isPlaying: false };
                lastReportedPlayback = undefined;
                (0, scrobbleManager_js_1.handlePlayingStateEvent)(structuredClone(stopped));
                if (data.status === 'ended' && stopped.progress?.duration) stopped.progress = { ...stopped.progress, position: stopped.progress.duration };
                (0, pulseSyncManager_js_1.updatePlayerState)({ ...structuredClone(stopped), status: 'paused' });
                (0, discordRichPresence_js_1.discordRichPresence)(stopped);
                return;
            }
            if (isPlayable) {
                if (data.track) lastReportedPlayback = data;
                (0, scrobbleManager_js_1.handlePlayingStateEvent)(structuredClone(data));
                (0, pulseSyncManager_js_1.updatePlayerState)(structuredClone(data));
                (0, discordRichPresence_js_1.discordRichPresence)(structuredClone(data));
                return;
            }
        } catch (e) {
            eventsLogger.error('Error handling player state event:', e, e.stack);
        }

        if (data.track && !isPlayerReady && !sharedUpload) {
            isPlayerReady = true;
            startPlaybackOnStartup();
        }
    });
    ipcRegistry.on(events_js_1.Events.YNISON_STATE, (event, data) => {
        eventsLogger.info(`Event received`, events_js_1.Events.YNISON_STATE, data);
        (0, scrobbleManager_js_1.handlePlayingStateEventFromYnison)(structuredClone(data));
        (0, discordRichPresence_js_1.fromYnisonState)(structuredClone(data));
    });

    ipcRegistry.on(events_js_1.Events.DOWNLOAD_MOD_UPDATE, async (event, data) => {
        eventsLogger.info(`Event received`, events_js_1.Events.DOWNLOAD_MOD_UPDATE);

        let callback = (progressRenderer, progressWindow) => {
            sendProgressBarChange(window, 'modUpdateToast', progressRenderer * 100);
            window.setProgressBar(progressWindow);
        };
        await (0, modUpdater_js_1.getModUpdater)().onUpdateDownload(throttle(callback, PROGRESS_BAR_THROTTLE_MS));
    });

    ipcRegistry.on(events_js_1.Events.INSTALL_MOD_UPDATE, async (event, data) => {
        eventsLogger.info(`Event received`, events_js_1.Events.INSTALL_MOD_UPDATE);
        await (0, modUpdater_js_1.getModUpdater)().onInstallUpdate();
    });

    const setNativeStoreValue = (key, value) => {
        if (key === VIBE_ANIMATION_VARIANT_KEY && value === 'custom') {
            const currentVariant = store_js_1.get(key);
            if (currentVariant !== 'custom') {
                store_js_1.set(VIBE_PREVIOUS_ANIMATION_VARIANT_KEY, currentVariant ?? null);
            }
        }
        if (key === CUSTOM_SHADER_SOURCE_KEY && value === '' && store_js_1.get(VIBE_ANIMATION_VARIANT_KEY) === 'custom') {
            const previous = store_js_1.get(VIBE_PREVIOUS_ANIMATION_VARIANT_KEY);
            const fallback = previous === 'vibe' || previous === 'ncs' || previous === null ? previous : 'auto';
            setNativeStoreValue(VIBE_ANIMATION_VARIANT_KEY, fallback);
        }
        if (key === 'modSettings.window.hidePulseSyncVersionInTitleBar') {
            const isPremium = Boolean(getPulseSyncManager()?.isPremiumUser);
            if (value && !isPremium) {
                eventsLogger.warn('Blocked non-premium attempt to hide PulseSync version in title bar');
                value = false;
            }
        }
        if (key === 'modSettings.globalShortcuts') {
            try {
                if (isGlobalShortcutsRecordingActive) throw new Error('Сначала завершите запись сочетания клавиш.');
                const failure = updateGlobalShortcuts(value);
                if (failure) throw new Error(failure);
                store_js_1.set(key, value);
            } catch (error) {
                updateGlobalShortcuts();
                throw error;
            }
        } else {
            store_js_1.set(key, value);
        }
        if (key === BACKGROUND_THROTTLING_KEY || key === 'modSettings.window' || key === 'modSettings') updateBackgroundThrottling();
        if (key === 'modSettings.window.preventDisplaySleep' || key === 'modSettings.window' || key === 'modSettings') updateSuspension();
        if (key === 'modSettings.r128Normalization' && value !== true) ugcLoudness.cancelPending();
        if (typeof key === 'string' && key.startsWith('modSettings.globalShortcuts.')) {
            updateGlobalShortcuts();
        }
        if (key === 'modSettings' || key === 'modSettings.playerBarEnhancement' || key === 'modSettings.playerBarEnhancement.enableYandexStationCast') {
            syncYandexStationEnabled();
        }
        if (key === WASAPI_EXCLUSIVE_OUTPUT_ENABLED_SETTING_KEY || key === YASP_CHUNK_TAP_ENABLED_SETTING_KEY || key === 'modSettings.nativeAudioOutput.preloadWasapiExclusiveOutput') {
            nativeAudioOutput.applyWasapiExclusiveOutputSetting();
        }
        if (key === WASAPI_EXCLUSIVE_DEVICE_ID_SETTING_KEY) {
            nativeAudioOutput.switchWasapiExclusiveOutputDevice(value);
        }
        if (key === WASAPI_EXCLUSIVE_OUTPUT_ENABLED_SETTING_KEY || key === YASP_CHUNK_TAP_ENABLED_SETTING_KEY || key === WASAPI_EXCLUSIVE_DEVICE_ID_SETTING_KEY) {
            nativeAudioOutput.refreshWasapiExclusiveDefaultDeviceMonitor();
        }
        if (key === WASAPI_EXCLUSIVE_FORCE_FULL_VOLUME_SETTING_KEY) {
            nativeAudioOutput.refreshWasapiExclusiveVolumePolicy();
        }
        const featurePatch = buildFeaturesPatch(key, value);
        if (featurePatch) {
            void sendFeaturesMetric(featurePatch);
        }
        return value;
    };
    ipcRegistry.handle(events_js_1.Events.NATIVE_STORE_GET, (event, key) => {
        if (!store_js_1.isRendererStoreKey(key)) return undefined;
        eventsLogger.info(`Event received`, events_js_1.Events.NATIVE_STORE_GET, key);
        return store_js_1.get(key);
    });
    ipcRegistry.handle(events_js_1.Events.NATIVE_STORE_SET, (event, key, value) => {
        if (!store_js_1.isRendererStoreKey(key)) return undefined;
        if (key === CUSTOM_SHADER_SOURCE_KEY && (typeof value !== 'string' || Buffer.byteLength(value, 'utf8') > 64 * 1024)) {
            throw new Error('Некорректный исходный код пользовательского шейдера');
        }
        eventsLogger.info(`Event received`, events_js_1.Events.NATIVE_STORE_SET, key, key === CUSTOM_SHADER_SOURCE_KEY ? undefined : value);
        return setNativeStoreValue(key, value);
    });
    ipcRegistry.on(events_js_1.Events.NATIVE_STORE_SET, (event, key, value) => {
        if (!store_js_1.isRendererStoreKey(key) || key === CUSTOM_SHADER_SOURCE_KEY) return;
        eventsLogger.info(`Event received`, events_js_1.Events.NATIVE_STORE_SET, key, value);
        setNativeStoreValue(key, value);
    });
    ipcRegistry.on(events_js_1.Events.EXPERIMENTS_METRIC, (event, experiments) => {
        eventsLogger.info(`Event received`, events_js_1.Events.EXPERIMENTS_METRIC);
        void sendExperimentsMetric(experiments);
    });
    ipcRegistry.on(events_js_1.Events.NATIVE_AUDIO_OUTPUT_CONFIGURE_YASP_SOURCE, (event, payload) => {
        nativeAudioOutput.configureYaspSource(payload);
    });
    ipcRegistry.on(events_js_1.Events.NATIVE_AUDIO_OUTPUT_YASP_CHUNK, (event, payload, chunk) => {
        nativeAudioOutput.receiveYaspChunk(payload, chunk);
    });
    ipcRegistry.on(events_js_1.Events.NATIVE_AUDIO_OUTPUT_RESET_YASP_SOURCE, (event, payload) => {
        nativeAudioOutput.resetYaspSource(payload);
    });
    ipcRegistry.on(events_js_1.Events.NATIVE_AUDIO_OUTPUT_WASAPI_AUDIO_PARKING_STATE, (event, payload) => {
        nativeAudioOutput.updateWasapiExclusiveAudioParkingState(payload);
    });
    ipcRegistry.on(events_js_1.Events.NATIVE_AUDIO_OUTPUT_WASAPI_PLAYER_SEEK, (event, payload) => {
        eventsLogger.info('Event received', events_js_1.Events.NATIVE_AUDIO_OUTPUT_WASAPI_PLAYER_SEEK, payload);
        nativeAudioOutput.seekWasapiExclusiveOutput(payload);
    });
    ipcRegistry.handle(events_js_1.Events.NATIVE_AUDIO_OUTPUT_GET_YASP_AUDIO_FORMAT, () => {
        eventsLogger.info(`Event received`, events_js_1.Events.NATIVE_AUDIO_OUTPUT_GET_YASP_AUDIO_FORMAT);
        return nativeAudioOutput.getYaspAudioFormat();
    });
    ipcRegistry.handle(events_js_1.Events.NATIVE_AUDIO_OUTPUT_GET_WASAPI_EXCLUSIVE_STATUS, () => {
        eventsLogger.info(`Event received`, events_js_1.Events.NATIVE_AUDIO_OUTPUT_GET_WASAPI_EXCLUSIVE_STATUS);
        return {
            ...nativeAudioOutput.getWasapiExclusiveStatus(),
            selectedDeviceId: store_js_1.get(WASAPI_EXCLUSIVE_DEVICE_ID_SETTING_KEY) ?? null,
        };
    });
    ipcRegistry.handle(events_js_1.Events.NATIVE_AUDIO_OUTPUT_LIST_WASAPI_EXCLUSIVE_DEVICES, (event, options = {}) => {
        eventsLogger.info(`Event received`, events_js_1.Events.NATIVE_AUDIO_OUTPUT_LIST_WASAPI_EXCLUSIVE_DEVICES);
        return nativeAudioOutput.listWasapiExclusiveDevices({
            includeDisabled: Boolean(options?.includeDisabled),
            includeFormats: options?.includeFormats !== false,
        });
    });
    ipcRegistry.handle(events_js_1.Events.NATIVE_AUDIO_OUTPUT_GET_WASAPI_EXCLUSIVE_DEVICE, () => {
        eventsLogger.info(`Event received`, events_js_1.Events.NATIVE_AUDIO_OUTPUT_GET_WASAPI_EXCLUSIVE_DEVICE);
        return store_js_1.get(WASAPI_EXCLUSIVE_DEVICE_ID_SETTING_KEY) ?? null;
    });
    ipcRegistry.handle(events_js_1.Events.NATIVE_AUDIO_OUTPUT_SELECT_WASAPI_EXCLUSIVE_DEVICE, (event, deviceId) => {
        eventsLogger.info(`Event received`, events_js_1.Events.NATIVE_AUDIO_OUTPUT_SELECT_WASAPI_EXCLUSIVE_DEVICE);
        const normalizedDeviceId = typeof deviceId === 'string' && deviceId.trim() ? deviceId.trim() : null;

        if (normalizedDeviceId) {
            const device = nativeAudioOutput.listWasapiExclusiveDevices({ includeDisabled: true, includeFormats: false }).find((item) => item.id === normalizedDeviceId);
            if (!device) {
                throw new Error('WASAPI exclusive device not found');
            }
            if (device.state !== 'active') {
                throw new Error(`WASAPI exclusive device is not active: ${device.state}`);
            }
        }

        store_js_1.set(WASAPI_EXCLUSIVE_DEVICE_ID_SETTING_KEY, normalizedDeviceId);
        nativeAudioOutput.switchWasapiExclusiveOutputDevice(normalizedDeviceId);
        nativeAudioOutput.refreshWasapiExclusiveDefaultDeviceMonitor();
        return normalizedDeviceId;
    });
    ipcRegistry.on(events_js_1.Events.GLOBAL_SHORTCUTS_RECORDING_STATE, (_event, value) => {
        const isRecording = Boolean(value);
        if (isGlobalShortcutsRecordingActive === isRecording) return;
        eventsLogger.info(`Event received`, events_js_1.Events.GLOBAL_SHORTCUTS_RECORDING_STATE, isRecording);
        isGlobalShortcutsRecordingActive = isRecording;
        updateGlobalShortcuts();
    });
    ipcRegistry.handle(events_js_1.Events.GLOBAL_SHORTCUTS_HELPER, async (_event, action) => {
        if (action === 'status') return windowsHotkeys.getStatus();
        if (action !== 'install' && action !== 'uninstall') throw new Error('Unknown hotkey helper action');
        try {
            return await windowsHotkeys.configure(action);
        } catch (error) {
            return { error: error.message };
        } finally {
            updateGlobalShortcuts();
        }
    });

    ipcRegistry.on(events_js_1.Events.TOGGLE_MINIPLAYER, (event) => {
        eventsLogger.info(`Event received`, events_js_1.Events.TOGGLE_MINIPLAYER);
        MiniPlayer.toggle();
    });

    ipcRegistry.handle(IpcChannel.GET_PASSPORT_LOGIN, async () => {
        eventsLogger.info('Event handle', IpcChannel.GET_PASSPORT_LOGIN);
        const attempt = authDiagnostics.captureAttempt();
        return readPassportLoginWithDiagnostics({
            readPassportCookies: () => electron_1.session.defaultSession.cookies.get({ name: cookies_js_1.PASSPORT_LOGIN, domain: cookies_js_1.PASSPORT_LOGIN_DOMAIN }),
            readSessionCookies: () => electron_1.session.defaultSession.cookies.get({ name: cookies_js_1.PASSPORT_SESSION, domain: cookies_js_1.PASSPORT_LOGIN_DOMAIN }),
            record: (payload) => authDiagnostics.recordForAttempt(attempt, payload),
            onPassportReadError: () => eventsLogger.error('Passport cookie read failed'),
            onSessionReadError: () => eventsLogger.error('Session cookie read failed'),
        });
    });
    ipcRegistry.handle(IpcChannel.GET_YANDEX_UID, async () => {
        eventsLogger.info('Event handle', IpcChannel.GET_YANDEX_UID);
        try {
            const cookie = await electron_1.session.defaultSession.cookies.get({
                name: cookies_js_1.YANDEX_ID,
                domain: cookies_js_1.PASSPORT_LOGIN_DOMAIN,
            });
            return cookie?.[0]?.value;
        } catch (error) {
            eventsLogger.error(`${IpcChannel.GET_YANDEX_UID} event failed.`, error);
            return;
        }
    });
};
const sendProgressBarChange = (window, elementType, progress, statusLabel, operationNonce) => {
    sendToApplicationRenderer(window, events_js_1.Events.PROGRESS_BAR_CHANGE, elementType, progress, Date.now(), statusLabel, operationNonce);
    eventsLogger.info('Event sent', events_js_1.Events.PROGRESS_BAR_CHANGE, elementType, progress);
};

exports.sendProgressBarChange = sendProgressBarChange;
const sendLastFmUserInfoUpdated = (window = mainWindow, userinfo) => {
    sendToApplicationRenderer(window, events_js_1.Events.LASTFM_USERINFO_UPDATE, userinfo);
    eventsLogger.info('Event sent', events_js_1.Events.LASTFM_USERINFO_UPDATE, userinfo);
};

exports.sendLastFmUserInfoUpdated = sendLastFmUserInfoUpdated;
exports.handleApplicationEvents = handleApplicationEvents;
const sendProbabilityBucket = (window, bucket) => {
    sendToApplicationRenderer(window, IpcChannel.PROBABILITY_BUCKET, bucket);
    eventsLogger.info('Event sent', IpcChannel.PROBABILITY_BUCKET, bucket);
};
exports.sendProbabilityBucket = sendProbabilityBucket;
const sendLoadReleaseNotes = ({ window, needToShowReleaseNotes, sortedDescReleaseNotesKeys, translationsReleaseNotes }) => {
    sendToApplicationRenderer(window, IpcChannel.LOAD_RELEASE_NOTES, {
        needToShowReleaseNotes,
        sortedDescReleaseNotesKeys,
        translationsReleaseNotes,
    });
    eventsLogger.info('Event sent', IpcChannel.LOAD_RELEASE_NOTES);
};
exports.sendLoadReleaseNotes = sendLoadReleaseNotes;
const sendUpdateAvailable = (window, version) => {
    sendToApplicationRenderer(window, IpcChannel.UPDATE_AVAILABLE, version);
    eventsLogger.info('Event sent', IpcChannel.UPDATE_AVAILABLE, version);
};
exports.sendUpdateAvailable = sendUpdateAvailable;
const sendModUpdateAvailable = (window, currVersion, newVersion) => {
    sendToApplicationRenderer(window, events_js_1.Events.MOD_UPDATE_AVAILABLE, currVersion, newVersion, Date.now());
    eventsLogger.info('Event sent', events_js_1.Events.MOD_UPDATE_AVAILABLE, currVersion, newVersion);
};
exports.sendModUpdateAvailable = sendModUpdateAvailable;
const sendBasicToastCreate = (window = mainWindow, toastID, message, dismissable, actionEvent, actionPayload) => {
    const operationNonce = `${Date.now()}:${++toastOperationNonce}`;
    const resolvedActionPayload = typeof actionPayload === 'function' ? actionPayload(operationNonce) : actionPayload;
    sendToApplicationRenderer(window, events_js_1.Events.BASIC_TOAST_CREATE, toastID, message, dismissable, operationNonce, actionEvent, resolvedActionPayload);
    eventsLogger.info('Event sent', events_js_1.Events.BASIC_TOAST_CREATE, toastID, message);
    return operationNonce;
};
exports.sendBasicToastCreate = sendBasicToastCreate;
const sendBasicToastDismiss = (window = mainWindow, toastID, operationNonce) => {
    sendToApplicationRenderer(window, events_js_1.Events.BASIC_TOAST_DISMISS, toastID, Date.now(), operationNonce);
    eventsLogger.info('Event sent', events_js_1.Events.BASIC_TOAST_DISMISS, toastID);
};
exports.sendBasicToastDismiss = sendBasicToastDismiss;
const sendRefreshApplicationData = (window) => {
    sendToApplicationRenderer(window, IpcChannel.REFRESH_APPLICATION_DATA);
    eventsLogger.info('Event sent', IpcChannel.REFRESH_APPLICATION_DATA);
};
exports.sendRefreshApplicationData = sendRefreshApplicationData;
const sendPlayerAction = (window, action, value) => {
    sendToApplicationRenderer(window, IpcChannel.PLAYER_ACTION, action, value, Date.now());
    eventsLogger.info('Event sent', IpcChannel.PLAYER_ACTION, action, value, Date.now());
};
exports.sendPlayerAction = sendPlayerAction;
const sendOpenDeeplink = (window, pathname) => {
    sendToApplicationRenderer(window, IpcChannel.OPEN_DEEPLINK, pathname);
    eventsLogger.info('Event sent', IpcChannel.OPEN_DEEPLINK);
};
exports.sendOpenDeeplink = sendOpenDeeplink;
const sendOpenModSettingsDeeplink = (window, pathname) => {
    sendToApplicationRenderer(window, events_js_1.Events.PULSESYNC_OPEN_SETTINGS_DEEPLINK, pathname);
    eventsLogger.info('Event sent', events_js_1.Events.PULSESYNC_OPEN_SETTINGS_DEEPLINK);
};
exports.sendOpenModSettingsDeeplink = sendOpenModSettingsDeeplink;
const sendAnalyticsOnFirstLaunch = (window) => {
    sendToApplicationRenderer(window, IpcChannel.FIRST_LAUNCH);
    eventsLogger.info('Event send', IpcChannel.FIRST_LAUNCH);
};
exports.sendAnalyticsOnFirstLaunch = sendAnalyticsOnFirstLaunch;
const sendRefreshTracksAvailability = (window) => {
    sendToApplicationRenderer(window, IpcChannel.REFRESH_TRACKS_AVAILABILITY);
    eventsLogger.info('Event sent', IpcChannel.REFRESH_TRACKS_AVAILABILITY);
};
exports.sendRefreshTracksAvailability = sendRefreshTracksAvailability;
const sendRefreshRepositoryMeta = (window) => {
    sendToApplicationRenderer(window, IpcChannel.REFRESH_REPOSITORY_META);
    eventsLogger.info('Event send', IpcChannel.REFRESH_REPOSITORY_META);
};
exports.sendRefreshRepositoryMeta = sendRefreshRepositoryMeta;

const sendNativeStoreUpdate = (key, value, window = undefined) => {
    if (!store_js_1.isRendererStoreKey(key)) return;
    if (
        key === 'modSettings' ||
        key === 'modSettings.miniplayer' ||
        key === 'modSettings.playerBarEnhancement' ||
        (typeof key === 'string' && (key.startsWith('modSettings.miniplayer.') || key.startsWith('modSettings.playerBarEnhancement.')))
    ) {
        MiniPlayer.updateSettingsState(store_js_1.getModSettings());
    }
    const win = window ?? mainWindow;
    if (win && win.webContents && typeof win.webContents.send === 'function') {
        sendToApplicationRenderer(win, events_js_1.Events.NATIVE_STORE_UPDATE, key, value);
        eventsLogger.info('Event sent', events_js_1.Events.NATIVE_STORE_UPDATE, key, key === CUSTOM_SHADER_SOURCE_KEY ? undefined : value);
        if (key === 'modSettings' || key === 'modSettings.taskBarExtensions' || (typeof key === 'string' && key.startsWith('modSettings.taskBarExtensions.'))) {
            taskBarExtension_js_1.onPlayerStateChange(win, undefined);
        }
        if (key === 'modSettings' || key === 'modSettings.discordRPC' || (typeof key === 'string' && key.startsWith('modSettings.discordRPC.'))) {
            discordRichPresence_js_1.refreshSettings();
        }
    } else {
        eventsLogger.warn(
            'Event not sent, window is undefined or does not support webContents.send',
            events_js_1.Events.NATIVE_STORE_UPDATE,
            key,
            key === CUSTOM_SHADER_SOURCE_KEY ? undefined : value,
        );
    }
};
exports.sendNativeStoreUpdate = sendNativeStoreUpdate;

const zoomIn = () => {
    eventsLogger.info('Event handle', 'zoom-in');
    return (mainWindow.webContents.zoomFactor = Math.min(mainWindow.webContents.zoomFactor + 0.05, 2.0));
};

exports.zoomIn = zoomIn;

const zoomOut = () => {
    eventsLogger.info('Event handle', 'zoom-out');
    return (mainWindow.webContents.zoomFactor = Math.max(mainWindow.webContents.zoomFactor - 0.05, 0.75));
};
exports.zoomOut = zoomOut;

const resetZoom = () => {
    eventsLogger.info('Event handle', 'reset-zoom');
    return (mainWindow.webContents.zoomFactor = 1.0);
};

exports.resetZoom = resetZoom;

const getZoomLevel = () => {
    eventsLogger.info('Event handle', 'get-zoom-level');
    return mainWindow.webContents.zoomFactor;
};

exports.getZoomLevel = getZoomLevel;

const setZoomLevel = (event, level) => {
    eventsLogger.info('Event handle', 'set-zoom-level', level);
    return (mainWindow.webContents.zoomFactor = Math.min(Math.max(level ?? 1.0, 0.75), 2.0));
};

const registerGlobalApplicationEvents = () => {
    ipcRegistry.handle('get-enabled-addons', () => {
        eventsLogger.info('Event handle', 'get-enabled-addons');
        try {
            const mgr = pulseSyncManager_js_1 || (mainWindow ? (0, getPulseSyncManager)(mainWindow) : null);
            if (!mgr) {
                return { addons: [], themes: [] };
            }
            return mgr.getEnabledAddons();
        } catch (err) {
            eventsLogger.error('get-enabled-addons handler failed:', err);
            return { addons: [], themes: [] };
        }
    });

    ipcRegistry.handle(events_js_1.Events.PULSESYNC_ADDON_SETTING_SET, (event, payload) => {
        if (!mainWindow || event.sender !== mainWindow.webContents || event.senderFrame !== event.sender.mainFrame) {
            throw new Error('PulseSync rejected an unknown addon settings sender');
        }

        const manager = pulseSyncManager_js_1 || getPulseSyncManager(mainWindow);
        const addon = resolveCanonicalAddon(manager.getWebHostAddonsSnapshot(), payload?.addonId);
        return manager.setAddonSetting(addon.id, payload?.key, payload?.value);
    });

    ipcRegistry.on(events_js_1.Events.PULSESYNC_ADDON_SETTINGS_ACTION_RESULT, (event, requestId, ok) => {
        if (!mainWindow || event.sender !== mainWindow.webContents || event.senderFrame !== event.sender.mainFrame) return;

        const manager = pulseSyncManager_js_1 || getPulseSyncManager(mainWindow);
        manager.completeAddonSettingsAction(requestId, ok);
    });

    const getAddonSecretScope = (event, payload) => {
        if (!mainWindow || event.sender !== mainWindow.webContents || event.senderFrame !== event.sender.mainFrame) return;
        const scope = addonSecretScopes.get(payload?.worldId);
        if (scope?.sender === event.sender && scope.frame === event.senderFrame && scope.capability === payload?.capability) return scope;
    };

    ipcRegistry.handle(events_js_1.Events.PULSESYNC_ADDON_SECRET_GET, async (event, payload) => {
        const scope = getAddonSecretScope(event, payload);
        if (!scope) throw new Error('PulseSync addon secret access denied');

        const manager = pulseSyncManager_js_1 || getPulseSyncManager(mainWindow);
        const assertCurrent = () => {
            if (addonSecretScopes.get(payload.worldId) !== scope || manager.authorizationRevision !== scope.authorizationRevision) {
                throw new Error('PulseSync addon secret access ended');
            }
            isolatedAddonExecutionStore.assertCurrent(scope.activation);
            const current = resolveCanonicalAddon(manager.getWebHostAddonsSnapshot(), scope.addon.id);
            if (current.code !== scope.addon.code || current.directoryName !== scope.addon.directoryName || current.fingerprint !== scope.addon.fingerprint) {
                throw new Error('PulseSync addon secret access ended');
            }
        };
        assertCurrent();
        const value = await manager.getAddonSecret(scope.addon.id, payload?.key);
        assertCurrent();
        return value;
    });

    ipcRegistry.on(events_js_1.Events.PULSESYNC_ADDON_SECRET_RELEASE, (event, payload) => {
        const scope = getAddonSecretScope(event, payload);
        if (!scope) return;
        isolatedAddonExecutionStore.finish(scope.activation);
        addonSecretScopes.delete(payload.worldId);
    });

    ipcRegistry.handle(events_js_1.Events.PULSESYNC_SETTINGS_SNAPSHOT, () => {
        try {
            const mgr = pulseSyncManager_js_1 || (mainWindow ? (0, getPulseSyncManager)(mainWindow) : null);
            if (!mgr) throw new Error('PulseSync manager is unavailable');
            return mgr.getAddonSettingsSnapshot();
        } catch (err) {
            eventsLogger.error('PULSESYNC_SETTINGS_SNAPSHOT handler failed:', err);
            throw err;
        }
    });

    ipcRegistry.handle(events_js_1.Events.PULSESYNC_LEGACY_ASSETS_SNAPSHOT, () => {
        try {
            const mgr = pulseSyncManager_js_1 || (mainWindow ? (0, getPulseSyncManager)(mainWindow) : null);
            if (!mgr) throw new Error('PulseSync manager is unavailable');
            return mgr.getLegacyAssetsSnapshot();
        } catch (err) {
            eventsLogger.error('PULSESYNC_LEGACY_ASSETS_SNAPSHOT handler failed:', err);
            throw new Error('PulseSync legacy snapshot is unavailable');
        }
    });

    ipcRegistry.handle(events_js_1.Events.PULSESYNC_WEBHOST_ADDONS_SNAPSHOT, () => {
        try {
            const mgr = pulseSyncManager_js_1 || (mainWindow ? (0, getPulseSyncManager)(mainWindow) : null);
            if (!mgr) throw new Error('PulseSync manager is unavailable');
            return mgr.getWebHostAddonsSnapshot();
        } catch (err) {
            eventsLogger.error('PULSESYNC_WEBHOST_ADDONS_SNAPSHOT handler failed:', err);
            throw new Error('PulseSync WebHost snapshot is unavailable');
        }
    });

    ipcRegistry.handle(events_js_1.Events.PULSESYNC_SHOW_TOAST, (event, payload) => {
        if (!mainWindow || event.sender !== mainWindow.webContents) throw new Error('PulseSync toast rejected an unknown sender');

        const message = typeof payload?.message === 'string' ? payload.message.trim().slice(0, 500) : '';
        if (!message) throw new TypeError('PulseSync toast message is required');

        const requestedDuration = Number(payload?.durationMs);
        const durationMs = Number.isFinite(requestedDuration) ? Math.min(Math.max(requestedDuration, 1500), 10_000) : 4000;
        const ownerId =
            typeof payload?.ownerId === 'string'
                ? payload.ownerId
                      .trim()
                      .replace(/[^a-z0-9._-]/gi, '')
                      .slice(0, 100)
                : '';
        const toastId = `pulsesync-addon:${ownerId || crypto.randomUUID()}`;
        const operationNonce = sendBasicToastCreate(mainWindow, toastId, message, 'Закрыть');
        const dismissTimer = setTimeout(() => sendBasicToastDismiss(mainWindow, toastId, operationNonce), durationMs);
        dismissTimer.unref?.();
    });

    const addonStartupCancelled = (error) => error?.name === 'AbortError' || error?.code === 'aborted' || error?.category === 'inactive-addon';

    ipcRegistry.handle(events_js_1.Events.PULSESYNC_ISOLATED_ADDON_PREPARE, async (event, payload) => {
        if (!mainWindow || event.sender !== mainWindow.webContents || event.senderFrame !== event.sender.mainFrame)
            throw new Error('PulseSync isolated addon rejected an unknown sender');

        let activation;
        let moduleContext;
        try {
            const manager = pulseSyncManager_js_1 || getPulseSyncManager(mainWindow);
            const authorizationRevision = manager.authorizationRevision;
            const addon = resolveCanonicalAddon(manager.getWebHostAddonsSnapshot(), payload?.addonId);
            if (payload?.fingerprint !== addon.fingerprint || payload?.directoryName !== addon.directoryName.trim()) return null;
            const channelToken = validateChannelToken(addon.id, payload?.channelToken);
            const frame = event.senderFrame;
            activation = isolatedAddonExecutionStore.begin(event.sender.id, addon.id);
            const settingsSnapshot = manager.getAddonSettingsSnapshot();
            const initialSettings = settingsSnapshot?.[addon.id] ?? {};
            moduleContext = addon.securityManifest ? await addonModuleHost.prepare(addon, event.sender.id) : null;
            if (frame !== event.senderFrame || manager.authorizationRevision !== authorizationRevision) {
                throw new DOMException('PulseSync isolated addon session changed', 'AbortError');
            }
            const worldId = moduleContext?.activation?.worldId ?? getIsolatedAddonWorldId(event.sender, addon.id);
            const executionToken = isolatedAddonExecutionStore.prepare({
                senderId: event.sender.id,
                activation,
                authorizationRevision,
                frame,
                worldId,
                addon,
                channelToken,
                initialSettings,
                moduleContext,
            });
            const policy = require('./lib/pulsesync/addonNetworkPolicy.js').registerAddonNetworkPolicy(event.sender, worldId, addon, () =>
                manager.authorizationRevision === authorizationRevision ? manager.getWebHostAddonsSnapshot() : null,
            );
            activation.release = () => {
                policy.dispose();
                if (addonSecretScopes.get(worldId)?.activation === activation) addonSecretScopes.delete(worldId);
                if (moduleContext?.activation) addonModuleHost.invalidate(moduleContext.activation);
            };

            return {
                executionToken,
                worldId,
                securityOrigin: policy.origin,
                worldName: `PulseSync addon ${addon.id}`,
                hasModuleActivation: Boolean(moduleContext?.activation),
            };
        } catch (error) {
            if (activation) isolatedAddonExecutionStore.finish(activation);
            if (moduleContext?.activation) addonModuleHost.invalidate(moduleContext.activation);
            if (addonStartupCancelled(error)) return null;
            eventsLogger.error('PULSESYNC_ISOLATED_ADDON_PREPARE handler failed:', error);
            throw error;
        }
    });

    ipcRegistry.handle(events_js_1.Events.PULSESYNC_ISOLATED_ADDON_EXECUTE, async (event, payload) => {
        if (!mainWindow || event.sender !== mainWindow.webContents || event.senderFrame !== event.sender.mainFrame)
            throw new Error('PulseSync isolated addon rejected an unknown sender');

        const prepared = isolatedAddonExecutionStore.consume(payload?.executionToken, event.sender.id);
        const clientMethods = payload?.clientMethods;
        const { activation, addon, authorizationRevision, channelToken, initialSettings, worldId, moduleContext } = prepared;
        const assertCurrentAddon = () => {
            isolatedAddonExecutionStore.assertCurrent(activation);
            const manager = pulseSyncManager_js_1 || getPulseSyncManager(mainWindow);
            if (manager.authorizationRevision !== authorizationRevision) throw new DOMException('PulseSync addon session changed', 'AbortError');
            const current = resolveCanonicalAddon(manager.getWebHostAddonsSnapshot(), addon.id);
            if (current.code !== addon.code || current.fingerprint !== addon.fingerprint || current.directoryName !== addon.directoryName) {
                throw new DOMException('PulseSync addon changed during activation', 'AbortError');
            }
        };
        const secretScope = {
            activation,
            addon,
            sender: event.sender,
            frame: event.senderFrame,
            capability: crypto.randomUUID(),
            authorizationRevision,
        };
        const init = {
            addon: {
                id: addon.id,
                name: addon.name,
                directoryName: addon.directoryName,
                ...(addon.version ? { version: addon.version } : {}),
                cssScope: addon.cssScope,
            },
            initialSettings,
            channelToken,
            clientMethods,
            secretCapability: secretScope.capability,
            capabilities: require('./lib/pulsesync/webHostRequirements.js').WEB_HOST_CAPABILITIES,
            ...(moduleContext ? { modules: moduleContext.init } : {}),
            ...(moduleContext?.activation ? { moduleCapability: moduleContext.activation.capability } : {}),
        };
        try {
            if (!Array.isArray(clientMethods) || clientMethods.some((method) => typeof method !== 'string')) {
                throw new TypeError('PulseSync isolated addon client methods are invalid');
            }
            if (prepared.frame !== event.senderFrame) throw new DOMException('PulseSync isolated addon document changed', 'AbortError');
            assertCurrentAddon();
            if (moduleContext?.activation) {
                await addonModuleHost.waitForWorldDisposal(moduleContext.activation);
                assertCurrentAddon();
            }
            const initCode = `delete globalThis.__PULSESYNC_ISOLATED_RUNTIME_READY__;\nObject.defineProperty(globalThis, '__PULSESYNC_ISOLATED_INIT__', { value: ${JSON.stringify(init)}, configurable: true });\nnull;`;
            const runtimeCode = `${getIsolatedAddonRuntimeSource()}\n;null;`;
            const addonCode = addon.code;
            const sourceBase = `pulsesync-isolated://${encodeURIComponent(addon.id)}`;
            addonSecretScopes.set(worldId, secretScope);
            await event.sender.executeJavaScriptInIsolatedWorld(worldId, [
                { code: initCode, url: `${sourceBase}/bootstrap.js` },
                { code: runtimeCode, url: `${sourceBase}/runtime.js` },
            ]);
            const runtimeReady = await event.sender.executeJavaScriptInIsolatedWorld(worldId, [
                { code: 'globalThis.__PULSESYNC_ISOLATED_RUNTIME_READY__ === true;', url: `${sourceBase}/runtime-ready.js` },
            ]);
            if (runtimeReady !== true) throw new Error(`[PulseSync Addons] Isolated addon ${addon.id} runtime initialization failed`);
            assertCurrentAddon();
            if (moduleContext?.activation) addonModuleHost.assertCurrent(moduleContext.activation);
            await event.sender.executeJavaScriptInIsolatedWorld(worldId, [{ code: addonCode, url: `${sourceBase}/addon.js` }]);
            assertCurrentAddon();
            if (moduleContext?.activation) addonModuleHost.assertCurrent(moduleContext.activation);
        } catch (error) {
            isolatedAddonExecutionStore.finish(activation);
            if (addonStartupCancelled(error)) return null;
            eventsLogger.error(`[PulseSync Addons] Isolated addon ${addon.id} execution failed:`, error);
            throw error;
        }

        return { runtime: 'isolated', worldId };
    });

    exports.setZoomLevel = setZoomLevel;
    exports.pulseSyncManager = pulseSyncManager_js_1;
    ipcRegistry.handle('zoom-in', zoomIn);
    ipcRegistry.handle('zoom-out', zoomOut);
    ipcRegistry.handle('reset-zoom', resetZoom);
    ipcRegistry.handle('get-zoom-level', getZoomLevel);
    ipcRegistry.handle('set-zoom-level', setZoomLevel);

    ipcRegistry.handle(events_js_1.Events.PULSESYNC_SUBSCRIPTION_SNAPSHOT, () => getPulseSyncManager()?.getSubscription() ?? null);
    ipcRegistry.handle('isPremiumUser', () => {
        eventsLogger.info('Event handle', 'isPremiumUser');
        return getPulseSyncManager().isPremiumUser;
    });
    ipcRegistry.on('isPremiumUserSync', (event) => {
        event.returnValue = Boolean(getPulseSyncManager()?.isPremiumUser);
    });
};

MiniPlayer.onPlayerAction((action, value) => {
    sendPlayerAction(mainWindow, action, value);
});

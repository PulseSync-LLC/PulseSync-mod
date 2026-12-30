const electron = require('electron');
const path = require('path');
const fs = require('fs');
const { isDeepStrictEqual } = require('node:util');
const store_js_1 = require('../store.js');
const pulsesyncDevConfig_js_1 = require('../pulsesyncDevConfig.js');
const hex2hsl = require('./hex2hsl.js');
const { getMiniPlayerBounds } = require('./windowBounds.js');
const isMacOS = process.platform === 'darwin';

class MiniPlayer {
    constructor() {
        this.window = null;
        this.onPlayerActionCallback = null;
        this.lastPlayerState = null;
        this.lastSettingsState = null;
        this.windowSettings = null;
        this.appliedWindowSettings = null;
        this.windowReady = false;
        this.handleMiniPlayerEvents();
    }

    destroy() {
        if (this.window && !this.window.isDestroyed()) {
            this.window.close();
        } else {
            this.window = null;
        }
    }

    handleMiniPlayerEvents() {
        const isMiniPlayerEvent = (event) => this.window && !this.window.isDestroyed() && event.sender === this.window.webContents;

        electron.ipcMain.on('MINIPLAYER_TOGGLE_PIN', (event) => {
            if (!isMiniPlayerEvent(event)) return;
            this.togglePinned();
        });
        electron.ipcMain.on('MINIPLAYER_PLAYER_ACTION', (event, action, value) => {
            if (!isMiniPlayerEvent(event)) return;
            this.onPlayerActionCallback?.(action, value);
        });
        electron.ipcMain.on('MINIPLAYER_READY', (event) => {
            if (!isMiniPlayerEvent(event)) return;
            event.sender.send('MINIPLAYER_PLAYER_STATE', this.lastPlayerState);
            event.sender.send('MINIPLAYER_SETTINGS_STATE', this.lastSettingsState);
        });
    }

    createMiniPlayer() {
        if (this.window && !this.window.isDestroyed()) {
            if (this.window.isMinimized()) this.window.restore();
            this.window.show();
            this.window.focus();
            return this.window;
        }

        const allowedTrackColors = !this.lastSettingsState?.playerBarEnhancement?.disablePerTrackColors;
        const trackColor = this.lastPlayerState?.track?.derivedColors?.average;

        const backgroundColor = trackColor && allowedTrackColors ? hex2hsl(trackColor, 20).css : '#141414';

        const miniPlayerWindow = new electron.BrowserWindow({
            ...getMiniPlayerBounds(this.windowSettings, electron.screen),
            backgroundColor: backgroundColor,
            frame: isMacOS,
            resizable: true,
            minimizable: false,
            ...(isMacOS
                ? {
                      show: false,
                      titleBarStyle: 'hiddenInset',
                      trafficLightPosition: { x: 12, y: 10 },
                      maximizable: false,
                      fullscreenable: false,
                  }
                : {}),
            webPreferences: {
                devTools: true,
                webSecurity: true,
                nodeIntegration: false,
                contextIsolation: true,
                preload: path.join(__dirname, 'preload.js'),
            },
        });
        this.window = miniPlayerWindow;

        if (isMacOS) miniPlayerWindow.setWindowButtonVisibility(true);

        let saveTimer;
        const saveBounds = () => {
            clearTimeout(saveTimer);
            if (miniPlayerWindow.isDestroyed()) return;
            const settings = this.windowSettings;
            if (!settings?.saveDimensions && !settings?.savePosition) return;
            const { x, y, width, height } = miniPlayerWindow.getNormalBounds();
            const changes = {
                ...(settings.saveDimensions ? { width, height } : {}),
                ...(settings.savePosition ? { x, y } : {}),
            };
            if (Object.entries(changes).some(([key, value]) => settings.window?.[key] !== value)) {
                store_js_1.set('modSettings.miniplayer.window', { ...settings.window, ...changes });
            }
        };
        const scheduleSave = () => {
            clearTimeout(saveTimer);
            saveTimer = setTimeout(saveBounds, 150);
        };
        miniPlayerWindow.on('resize', scheduleSave);
        miniPlayerWindow.on('move', scheduleSave);
        miniPlayerWindow.on('close', saveBounds);

        miniPlayerWindow.once('ready-to-show', () => {
            if (miniPlayerWindow.isDestroyed() || this.window !== miniPlayerWindow) return;
            this.windowReady = true;
            if (isMacOS) {
                this.applySettings();
                miniPlayerWindow.show();
            } else {
                miniPlayerWindow.show();
                this.applySettings();
            }
        });

        miniPlayerWindow.on('closed', () => {
            clearTimeout(saveTimer);
            if (this.window === miniPlayerWindow) {
                this.window = null;
                this.windowReady = false;
                this.appliedWindowSettings = null;
            }
        });

        const devUrl = pulsesyncDevConfig_js_1.pulseSyncDevConfig.miniPlayerUrl;
        const builtIndex = path.join(__dirname, 'renderer', 'index.html');

        if (devUrl) {
            miniPlayerWindow.loadURL(devUrl);
        } else if (fs.existsSync(builtIndex)) {
            miniPlayerWindow.loadFile(builtIndex);
        }

        return miniPlayerWindow;
    }

    applySettings() {
        if (!this.windowReady || !this.window || this.window.isDestroyed()) return;

        const alwaysOnTop = this.windowSettings?.window?.alwaysOnTop ?? true;
        const skipTaskbar = alwaysOnTop && (this.windowSettings?.skipTaskbar ?? false);
        const previous = this.appliedWindowSettings;
        this.appliedWindowSettings = { alwaysOnTop, skipTaskbar };

        if (previous?.alwaysOnTop !== alwaysOnTop) {
            this.window.setAlwaysOnTop(alwaysOnTop, isMacOS ? 'floating' : 'normal');
            if (isMacOS) {
                this.window.setVisibleOnAllWorkspaces(alwaysOnTop, { visibleOnFullScreen: alwaysOnTop });
            }
        }
        if (!isMacOS && previous?.skipTaskbar !== skipTaskbar) this.window.setSkipTaskbar(skipTaskbar, 'normal');
    }

    updatePlayerState(data) {
        this.lastPlayerState = data;
        this.lastPlayerState.progress = data.progress.position;
        this.lastPlayerState.timestamp = Date.now();
        if (this.window && !this.window.isDestroyed()) {
            this.window.webContents.send('MINIPLAYER_PLAYER_STATE', this.lastPlayerState);
        }
    }

    updateSettingsState(data) {
        const { miniplayer = {}, playerBarEnhancement = {} } = data ?? {};
        const { window, savePosition, saveDimensions, skipTaskbar } = miniplayer ?? {};
        const previous = this.windowSettings;
        this.windowSettings = { window, savePosition, saveDimensions, skipTaskbar };
        if (previous?.window?.alwaysOnTop !== window?.alwaysOnTop || previous?.skipTaskbar !== skipTaskbar) {
            this.applySettings();
        }

        const { disablePerTrackColors, alwaysShowPlayerTimestamps, changeDislikeButtonPos, playButtonType } = playerBarEnhancement ?? {};
        const settings = {
            miniplayer: { window: { alwaysOnTop: window?.alwaysOnTop }, alwaysShowPlayerTimestamps: miniplayer?.alwaysShowPlayerTimestamps },
            playerBarEnhancement: { disablePerTrackColors, alwaysShowPlayerTimestamps, changeDislikeButtonPos, playButtonType },
        };
        if (isDeepStrictEqual(settings, this.lastSettingsState)) return;

        this.lastSettingsState = settings;
        if (this.window && !this.window.isDestroyed()) {
            this.window.webContents.send('MINIPLAYER_SETTINGS_STATE', settings);
        }
    }

    onPlayerAction(callback) {
        this.onPlayerActionCallback = callback;
    }

    toggle() {
        if (this.window && !this.window.isDestroyed()) {
            if (isMacOS && this.window.isMinimized()) {
                this.createMiniPlayer();
                return;
            }
            this.destroy();
        } else {
            this.createMiniPlayer();
        }
    }

    togglePinned() {
        if (this.windowSettings?.window?.alwaysOnTop ?? true) {
            store_js_1.set('modSettings.miniplayer.window.alwaysOnTop', false);
        } else {
            store_js_1.set('modSettings.miniplayer.window.alwaysOnTop', true);
        }
    }
}

exports.MiniPlayer = MiniPlayer;
exports.getMiniPlayer = (() => {
    let miniPlayer;
    return () => {
        if (!miniPlayer) {
            miniPlayer = new MiniPlayer();
        }
        return miniPlayer;
    };
})();

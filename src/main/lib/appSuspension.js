'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.toggleAppSuspension = void 0;
const electron_1 = require('electron');
const Logger_js_1 = require('../packages/logger/Logger.js');
const appSuspensionLogger = new Logger_js_1.Logger('AppSuspension');
let blocker = null;
const toggleAppSuspension = (enable, preventDisplaySleep = false) => {
    const mode = enable ? (preventDisplaySleep ? 'prevent-display-sleep' : 'prevent-app-suspension') : null;
    if ((blocker?.mode ?? null) === mode) return;
    if (blocker) {
        electron_1.powerSaveBlocker.stop(blocker.id);
        blocker = null;
        appSuspensionLogger.info('App suspension blocker is disabled');
    }
    if (mode) {
        blocker = { mode, id: electron_1.powerSaveBlocker.start(mode) };
        appSuspensionLogger.info('App suspension blocker is enabled');
    }
};
exports.toggleAppSuspension = toggleAppSuspension;

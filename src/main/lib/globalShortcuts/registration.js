'use strict';
const isAccelerator = require('electron-is-accelerator');
const { PlayerActions } = require('../../types/playerActions.js');
const { windowsAccelerator } = require('./windowsAccelerator.js');

const volumeActions = new Set([PlayerActions.SET_VOLUME, PlayerActions.INCREASE_VOLUME, PlayerActions.DECREASE_VOLUME]);

function parseCommand(command) {
    const [action, raw, ...extra] = command.split('|');
    if (!Object.hasOwn(PlayerActions, action) || extra.length) return null;
    if (action !== PlayerActions.SET_PROGRESS && !volumeActions.has(action)) return { action };
    const value = Number(raw);
    if (!raw?.trim() || !Number.isFinite(value)) return null;
    if (action === PlayerActions.SET_PROGRESS) return value < 0 ? null : { action, value };
    return { action, value: Math.min(Math.max(value, 0), 100) / 100 };
}

function registerShortcuts(settings, { globalShortcut, windowsHotkeys, sendAction, logger, recording }) {
    globalShortcut.unregisterAll();
    if (!settings?.enable) {
        windowsHotkeys.stop();
        return;
    }
    if (recording) {
        windowsHotkeys.pause();
        return;
    }

    let failure;
    const reject = (message) => {
        logger.warn('(GlobalShortcuts)', message);
        failure ??= message;
    };
    const entries = [];
    const seen = new Set();
    for (const [commands, accelerator] of Object.entries(settings)) {
        if (commands === 'enable') continue;
        if (typeof accelerator !== 'string' || !isAccelerator(accelerator)) {
            reject(`Недопустимое сочетание клавиш «${accelerator}».`);
            continue;
        }
        const key = process.platform === 'win32' ? (windowsAccelerator(accelerator) ?? accelerator) : accelerator;
        if (seen.has(key)) {
            reject(`Сочетание «${accelerator}» назначено нескольким действиям.`);
            continue;
        }
        const actions = commands.trim().split(/\s+/).map(parseCommand);
        if (actions.includes(null)) {
            reject(`Некорректная команда «${commands}».`);
            continue;
        }
        seen.add(key);
        entries.push({
            accelerator,
            callback: () => {
                for (const { action, value } of actions) sendAction(action, value);
            },
        });
    }
    const registerElectron = (shortcuts) => {
        for (const { accelerator, callback } of shortcuts) {
            try {
                if (!globalShortcut.register(accelerator, callback)) reject(`Сочетание «${accelerator}» занято или недоступно в системе.`);
            } catch (error) {
                reject(`Не удалось зарегистрировать «${accelerator}». ${error.message}`);
            }
        }
    };
    const registerRemaining = (shortcuts) => {
        globalShortcut.unregisterAll();
        registerElectron(shortcuts);
    };
    const remaining = windowsHotkeys.setBindings(entries, { onReady: registerRemaining, onFallback: () => registerRemaining(entries) });
    registerElectron(remaining);
    return failure;
}

module.exports = { registerShortcuts };

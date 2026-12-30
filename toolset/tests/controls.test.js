'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { readdirSync, readFileSync } = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { registerShortcuts } = require('../../src/main/lib/globalShortcuts/registration.js');
const { getMiniPlayerBounds } = require('../../src/main/lib/miniplayer/windowBounds.js');

const source = (relative) => readFileSync(path.resolve(__dirname, '../../src', relative), 'utf8');

function register(settings, register, actions = []) {
    return registerShortcuts(
        { enable: true, ...settings },
        {
            globalShortcut: { unregisterAll() {}, register },
            windowsHotkeys: { setBindings: (entries) => entries },
            sendAction: (...args) => actions.push(args),
            logger: { warn() {} },
        },
    );
}

test('multi-command shortcuts dispatch seconds, explicit shuffle and normalized volume', () => {
    const actions = [];
    const settings = { 'SET_PROGRESS|45 SHUFFLE SHUFFLE SHUFFLE_NONE SHUFFLE_NONE SET_VOLUME|45': 'Ctrl+Shift+P' };
    const error = register(
        settings,
        (accelerator, callback) => {
            assert.equal(accelerator, 'Ctrl+Shift+P');
            callback();
            return true;
        },
        actions,
    );
    assert.equal(error, undefined);
    assert.deepEqual(actions, [
        ['SET_PROGRESS', 45],
        ['SHUFFLE', undefined],
        ['SHUFFLE', undefined],
        ['SHUFFLE_NONE', undefined],
        ['SHUFFLE_NONE', undefined],
        ['SET_VOLUME', 0.45],
    ]);
    const product = 'app/_next/static/chunks/app/(product)';
    const layoutFile = readdirSync(path.resolve(__dirname, '../../src', product)).find((name) => /^layout-[a-f0-9]+\.js$/.test(name));
    assert.ok(layoutFile, 'Missing product layout chunk');
    const layout = source(`${product}/${layoutFile}`);
    const handler = layout.slice(layout.indexOf('const onAction =', layout.indexOf('BEGIN desktop player action handler')));
    const start = handler.indexOf('(action, value) =>');
    const end = handler.indexOf('// for PulseSync: BEGIN refresh the desktop action handler');
    const actionSource = handler.slice(start, end);
    const actionEnum = actionSource.match(/\bcase\s+([\w$]+)\.PLAY\s*:/)?.[1];
    assert.ok(actionEnum, 'Missing desktop action enum');
    const received = [];
    const e = {
        setShuffle: (value) => received.push(value),
        setProgress: (value) => received.push(value),
        setExponentVolume: (value) => received.push(value),
    };
    const [onAction] = vm.runInNewContext('[' + actionSource + ']', { e, [actionEnum]: {} });
    for (const action of actions) onAction(...action);
    assert.deepEqual(received, [45, true, true, false, false, 0.45]);
});

test('a failed replacement re-registers the saved bindings without overwriting them', () => {
    const events = source('main/events.js');
    const start = events.indexOf('const setNativeStoreValue =');
    const end = events.indexOf('ipcRegistry.handle(events_js_1.Events.NATIVE_STORE_GET', start);
    const saved = { enable: true, PLAY: 'Ctrl+A' };
    const registered = [];
    const save = vm.runInNewContext(events.slice(start, end) + '\nsetNativeStoreValue', {
        VIBE_ANIMATION_VARIANT_KEY: 'animation',
        CUSTOM_SHADER_SOURCE_KEY: 'shader',
        isGlobalShortcutsRecordingActive: false,
        store_js_1: { set: () => assert.fail('refused assignment persisted') },
        updateGlobalShortcuts: (value = saved) =>
            register(value, (accelerator) => {
                registered.push(accelerator);
                return accelerator === 'Ctrl+A';
            }),
    });
    assert.throws(() => save('modSettings.globalShortcuts', { enable: true, PLAY: 'Ctrl+B' }), /занято/);
    assert.deepEqual(registered, ['Ctrl+B', 'Ctrl+A']);
});

test('invalid seeks, duplicate and unavailable accelerators return a registration error', () => {
    for (const raw of ['', 'NaN', 'Infinity', '-1', '45|1']) {
        assert.match(
            register({ [`SET_PROGRESS|${raw}`]: 'Ctrl+P' }, () => assert.fail('invalid seek registered')),
            /Некорректная команда/,
        );
    }
    assert.match(
        register({ PLAY: 'Ctrl+З' }, () => true),
        /Недопустимое/,
    );
    assert.match(
        register({ PLAY: 'Ctrl+P', PAUSE: 'Ctrl+P' }, () => true),
        /нескольким/,
    );
    assert.match(
        register({ PLAY: 'Ctrl+P' }, () => false),
        /занято/,
    );
    assert.match(
        register({ PLAY: 'Ctrl+P' }, () => {
            throw new Error('test failure');
        }),
        /test failure/,
    );
});

test('mini-player restores dimensions independently of position and display scaling', () => {
    for (const scaleFactor of [1, 1.25, 1.5]) {
        const primary = { scaleFactor, workArea: { x: 0, y: 30, width: 1400, height: 900 } };
        const secondary = { scaleFactor, workArea: { x: -1200, y: -50, width: 1200, height: 900 } };
        const screen = { getAllDisplays: () => [primary, secondary], getPrimaryDisplay: () => primary };
        for (const saveDimensions of [true, false]) {
            for (const savePosition of [true, false]) {
                let window = { x: -10, y: 800, width: 500, height: 700 };
                for (let cycle = 0; cycle < 4; cycle++) {
                    window = getMiniPlayerBounds({ saveDimensions, savePosition, window }, screen);
                    assert.equal(window.width, saveDimensions ? 500 : 380);
                    assert.equal(window.height, saveDimensions ? 700 : 590);
                    if (savePosition) {
                        assert.equal(window.x + window.width, 0);
                        assert.equal(window.y + window.height, 850);
                    } else {
                        assert.equal(window.center, true);
                    }
                }
            }
        }
        screen.getAllDisplays = () => [primary];
        const removed = getMiniPlayerBounds({ saveDimensions: true, savePosition: true, window: { x: -900, y: 10, width: 500, height: 700 } }, screen);
        assert.equal(removed.center, true);
        assert.deepEqual([removed.width, removed.height], [500, 700]);
    }
});

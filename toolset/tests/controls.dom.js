// Optional local integration checks: node --test toolset/tests/controls.dom.js
// Requires Node 24, jsdom 24 (available in the toolset install), and installed
// pulsesyncSettings and miniplayer dependencies. No browser or Electron launch.
const test = require('node:test');
const assert = require('node:assert/strict');
const { JSDOM } = require('jsdom');
const { createRequire, registerHooks } = require('node:module');
const { readFileSync, existsSync } = require('node:fs');
const { fileURLToPath } = require('node:url');
const path = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');

const moduleRequire = (name) => createRequire(path.resolve(__dirname, '../../webModules', name, 'package.json'));
const settings = moduleRequire('pulsesyncSettings');
const mini = moduleRequire('miniplayer');
const { transformSync } = settings('rolldown/experimental');

registerHooks({
    resolve(specifier, context, next) {
        if (specifier.startsWith('.') && !path.extname(specifier)) {
            for (const ext of ['.ts', '.tsx']) {
                const url = new URL(specifier + ext, context.parentURL);
                if (existsSync(url)) return { url: url.href, shortCircuit: true };
            }
        }
        return next(specifier, context);
    },
    load(url, context, next) {
        if (/\.s?css$/.test(url)) {
            return { format: 'module', source: 'export default new Proxy({}, {get: (_, name) => name});', shortCircuit: true };
        }
        if (/\.(tsx?|jsx)$/.test(url)) {
            const result = transformSync(fileURLToPath(url), readFileSync(new URL(url), 'utf8'), { define: { 'import.meta.env.DEV': 'false' } });
            assert.deepEqual(result.errors, []);
            return { format: 'module', source: result.code, shortCircuit: true };
        }
        return next(url, context);
    },
});

const { window } = new JSDOM('<button id="open">Open</button><main></main>', { pretendToBeVisual: true });
const { document, HTMLElement, MutationObserver } = window;
Object.assign(globalThis, { window, document, HTMLElement, MutationObserver, IS_REACT_ACT_ENVIRONMENT: true });
window.matchMedia = () => ({ matches: true });
window.HTMLElement.prototype.setPointerCapture = () => {};
const find = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const button = (text) => all('button').find((item) => item.textContent === text);
const input = (target, value) => {
    Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(target, value);
    target.dispatchEvent(new window.Event('input', { bubbles: true }));
};
const key = (target, key, props) => target.dispatchEvent(new window.KeyboardEvent('keydown', { bubbles: true, cancelable: true, key, ...props }));

async function openSettings(t) {
    const { act, createElement } = settings('react');
    const { createRoot } = settings('react-dom/client');
    const App = settings('./src/App.tsx').default;
    const root = createRoot(find('main'));
    const run = (fn) =>
        act(async () => {
            fn();
        });
    t.after(() => run(() => root.unmount()));
    const listeners = new Set();
    const writes = [];
    let shortcuts = { enable: true, TOGGLE_PLAY: 'Ctrl+A' };
    let recording = false;
    const api = new Proxy(
        {
            getPlatform: async () => 'win32',
            getLastFmUser: async () => ({ name: 'TestScrobbler' }),
            onLastFmUserInfoChange: (listener) => {
                listeners.add(listener);
                return () => listeners.delete(listener);
            },
            listWasapiExclusiveDevices: async () => [{ id: 'test', name: 'TestHeadphones', state: 'active' }],
            getModSettingSnapshot: () => undefined,
            getModSetting: async (name) => (name === 'modSettings.globalShortcuts' ? shortcuts : undefined),
            setGlobalShortcutsRecording: (value) => {
                recording = value;
            },
            setModSetting: async (_key, value) => {
                assert.equal(recording, false);
                if (value.TOGGLE_PLAY === 'Ctrl+B') throw new Error('Сочетание занято');
                writes.push(value);
                shortcuts = value;
            },
            onModSettingChange(_name, listener) {
                listeners.add(listener);
                return () => listeners.delete(listener);
            },
        },
        { get: (target, key) => target[key] ?? (async () => undefined) },
    );
    find('#open').focus();
    await run(() => root.render(createElement(App, { api: { pulsesyncApi: api } })));
    await run(() => window.dispatchEvent(new window.Event('pulsesync-open-settings')));
    const query = (value) => run(() => input(find('input[type="search"]'), value));
    return { run, query, listeners, writes, act };
}

test('ten search cycles release listeners, keep focus, and restore one selected section', async (t) => {
    const { query, listeners, run } = await openSettings(t);
    const initial = [all('*').length, listeners.size];
    for (let i = 0; i < 10; i++) {
        await query(i % 2 ? 'кроссфейд' : 'zzzz-missing');
        assert.equal(find('[aria-current]'), null);
        assert.equal(find('nav [data-active="true"]'), null);
        assert.equal(all('.sectionPane').length, i % 2 ? 1 : 0);
        assert.equal(find('[aria-live="polite"]').textContent, i % 2 ? 'Найдено настроек: 1' : 'Настройки не найдены');
        await run(() => find('[aria-label="Очистить поиск"]').click());
        assert.equal(document.activeElement, find('input[type="search"]'));
        assert.equal(find('[aria-current]').textContent, 'Плейлисты');
        assert.deepEqual([all('*').length, listeners.size], initial);
    }
    await query('сохранять размер окна');
    assert.equal(all('.sectionPane').length, 2);
    assert.equal(find('[aria-live="polite"]').textContent, 'Найдено настроек: 2');
});

test('keyboard navigation and two Escapes dismiss listbox then dialog, restoring both focus targets', async (t) => {
    const { run, act } = await openSettings(t);
    await run(() => button('Кроссфейд').click());
    const trigger = find('[aria-haspopup="listbox"]');
    await run(() => key(trigger, 'ArrowDown'));
    assert.equal(document.activeElement, find('[aria-selected="true"]'));
    await run(() => key(document.activeElement, 'ArrowDown'));
    assert.equal(document.activeElement, all('[role="option"]')[1]);
    await run(() => key(document.activeElement, 'Escape'));
    assert.equal(find('[role="listbox"]'), null);
    assert.equal(document.activeElement, trigger);
    assert.ok(find('[role="dialog"]'));
    await act(async () => {
        key(trigger, 'Escape');
        await delay(15);
    });
    assert.equal(find('[role="dialog"]'), null);
    assert.equal(document.activeElement, find('#open'));
});

test('dynamic names remain searchable without leaving their sections subscribed', async (t) => {
    const { query, listeners, act } = await openSettings(t);
    const initial = listeners.size;
    await query('TestScrobbler');
    await act(() => delay(360));
    assert.ok(find('[data-pulsesync-setting-id="lastfm-account"]'));
    await query('TestHeadphones');
    assert.ok(find('[data-pulsesync-setting-id="wasapi-device"]'));
    await query('');
    assert.equal(listeners.size, initial);
});

test('shortcut capture uses physical letters, keeps drafts and requires explicit conflict replacement', async (t) => {
    const { run, query, writes } = await openSettings(t);
    const record = async (letter, code, shiftKey = true) => {
        await run(() => find('[data-recording]').click());
        await run(() => key(document, letter, { code, ctrlKey: true, shiftKey }));
    };
    await run(() => button('Горячие клавиши').click());
    await run(() => find('[data-recording]').click());
    await run(() => key(document, 'Escape'));
    assert.ok(find('[role="dialog"]'));
    assert.equal(find('[data-recording]').textContent, 'Ctrl + A');
    for (const [letter, code, expected] of [
        ['P', 'KeyP', 'Ctrl+Shift+P'],
        ['З', 'KeyP', 'Ctrl+Shift+P'],
        ['+', 'Equal', 'Ctrl+Plus'],
        ['!', 'Digit1', 'Ctrl+Shift+1'],
    ]) {
        await record(letter, code);
        assert.equal(writes.at(-1).TOGGLE_PLAY, expected);
    }
    await record('b', 'KeyB', false);
    assert.match(find('[role="alert"]').textContent, /занято/);
    assert.equal(find('[data-recording]').textContent, 'Ctrl + Shift + 1');
    await run(() => button('+ Добавить хоткей').click());
    await query('кроссфейд');
    await query('');
    assert.equal(all('article').length, 2);
    await record('p', 'KeyP', false);
    const before = writes.length;
    await run(() => find('[aria-haspopup="listbox"]').click());
    await run(() =>
        all('[role="option"]')
            .find((item) => item.textContent.startsWith('Плей/Пауза'))
            .click(),
    );
    assert.equal(all('article [role="alert"]').length, 2);
    assert.equal(writes.length, before);
    await run(() => button('Оставить только это сочетание').click());
    assert.deepEqual(writes.at(-1), { enable: true, TOGGLE_PLAY: 'Ctrl+P' });
    assert.equal(all('article').length, 1);
});

test('mini-player seeks from keyboard input and ignores unrelated progress updates during drag', async (t) => {
    const { act, createElement } = mini('react');
    const { createRoot } = mini('react-dom/client');
    const ProgressBar = mini('./src/components/layout/Controls/components/ProgressBar/ProgressBar.jsx').default;
    const root = createRoot(find('main'));
    const run = (fn) =>
        act(async () => {
            fn();
        });
    t.after(() => run(() => root.unmount()));
    const seeks = [];
    const render = (initialProgress, isPlaying = false) =>
        run(() =>
            root.render(
                createElement(ProgressBar, {
                    initialProgress,
                    duration: 180000,
                    initialTimestamp: Date.now(),
                    isPlaying,
                    onSeeked: (value) => seeks.push(value),
                }),
            ),
        );
    await render(12);
    const slider = find('[type="range"]');
    const pointer = (type) => run(() => slider.dispatchEvent(Object.assign(new window.MouseEvent(type, { bubbles: true }), { pointerId: 1 })));
    for (const value of [13, 0, 180]) {
        await run(() => input(slider, value));
        assert.equal(seeks.at(-1), value);
        await render(value);
    }
    await pointer('pointerdown');
    await run(() => input(slider, 45));
    await render(28, true);
    assert.equal(slider.value, '45');
    await pointer('pointerup');
    assert.deepEqual(seeks, [13, 0, 180, 45]);
    await render(29, true);
    assert.equal(slider.value, '45');
    await render(45);
    await pointer('pointerdown');
    await run(() => input(slider, 65));
    await pointer('pointercancel');
    assert.equal(slider.value, '45');
    assert.equal(seeks.length, 4);
});

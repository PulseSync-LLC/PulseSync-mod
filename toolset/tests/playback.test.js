'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { stripTypeScriptTypes } = require('node:module');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const read = (file) => fs.readFileSync(path.join(__dirname, '../..', file), 'utf8');
const readRuntime = (file) =>
    stripTypeScriptTypes(read('webModules/pulsesyncRuntime/src/' + file))
        .replace(/^import [^;]*;/gm, '')
        .replace(/^export /gm, '');

class Logger {
    info() {}
    debug() {}
    error(...args) {
        assert.fail(args.join(' '));
    }
}

function loadMain(file, globals = {}) {
    const store = { getModSettings: () => ({ scrobblers: { lastfm: { enable: true, autoLike: true } } }), get: (key) => key.endsWith('fromYnison') };
    const exports = {};
    vm.runInNewContext(read('src/main/lib/' + file), {
        exports,
        require(name) {
            if (name.includes('logger/Logger')) return { Logger };
            if (name.includes('scrobblerTypeEnum')) return { ScrobblerTypeEnum: {} };
            if (name.includes('utils/trackInfo')) return { getTrackInfo: (track) => ({ track: track.title, artist: track.artists[0].name }) };
            if (name === 'electron-store')
                return {
                    default: class {
                        get() {
                            return { key: 'dummy', name: 'Listener' };
                        }
                    },
                };
            if (name.endsWith('LastFmApi')) return loadMain('scrobble/services/lastfm/api/LastFmApi.js');
            if (name.includes('store')) return store;
            if (name === './yaspAudioFormat.js') return require('../../src/main/lib/yaspAudioFormat.js');
            if (['crypto', 'events'].includes(name)) return require(name);
            return {};
        },
        URL,
        Buffer,
        ArrayBuffer,
        structuredClone,
        setTimeout,
        clearTimeout,
        process: { platform: 'win32' },
        ...globals,
    });
    return exports;
}

const playback = (id, liked, status = 'playing') => ({
    track: { id, title: id, durationMs: 180000, artists: [{ name: 'artist' }] },
    status,
    isPlaying: status === 'playing',
    actionsStore: { isLiked: liked },
});
const drain = () => new Promise((resolve) => setImmediate(resolve));

function setup() {
    let now = 100000;
    const globals = { Date: { now: () => now } };
    const { ScrobblerManager } = loadMain('scrobble/ScrobblerManager.js', globals);
    const { LastFmScrobbler } = loadMain('scrobble/services/lastfm/LastFmScrobbler.js', globals);
    const { PulseSyncScrobbler } = loadMain('pulsesync/PulseSyncScrobbler.js', globals);
    const calls = [];
    const manager = new ScrobblerManager();
    const last = new LastFmScrobbler();
    const methods = [];
    last.api.request = async (method, params) => {
        methods.push(method);
        const result = { ignoredMessage: { code: '0' } };
        if (method === 'track.updateNowPlaying') return { nowplaying: result };
        if (method === 'track.scrobble') {
            calls.push('last:' + params.track);
            return { scrobbles: { scrobble: result } };
        }
        assert.fail('Unexpected Last.fm request: ' + method);
    };
    manager.registerScrobbler(last, new PulseSyncScrobbler({ updateTrackInfo: (track) => calls.push('ps:' + track.id) }));
    return {
        manager,
        last,
        methods,
        calls,
        advance: (seconds) => {
            now += seconds * 1000;
        },
    };
}

test('queue end cancels pending reports, excludes five minutes of silence and resets repeats', () => {
    const { manager, advance, calls } = setup();
    manager.processPlayingState(playback('A'));
    advance(3);
    manager.handlePlayingState(playback('A', undefined, 'paused'));
    manager.handlePlayingState(playback('A'));
    assert.ok(manager.debounceTimeout);
    manager.handlePlayingState(playback('A', undefined, 'ended'));
    assert.equal(manager.debounceTimeout, null);
    advance(300);
    manager.processPlayingState(playback('A'));
    advance(88);
    manager.handlePlayingState(playback('A', undefined, 'ended'));
    assert.deepEqual(calls, []);
    manager.processPlayingState(playback('B'));
    advance(95);
    manager.processPlayingState(playback('C'));
    advance(92);
    manager.processPlayingState(playback('C', false, 'paused'));
    manager.handlePlayingState(playback('C', false, 'ended'));
    manager.handlePlayingState(playback('C', false, 'ended'));
    assert.deepEqual(calls, ['last:B', 'ps:B', 'last:C', 'ps:C']);
});

test('local end leaves remote playback intact, empty Ynison queue closes its own clock', async () => {
    const { manager, advance, calls } = setup();
    manager.processPlayingState(playback('A'), true);
    manager.handlePlayingState(playback('A', false, 'ended'));
    assert.equal(manager.currentTrackId, 'A');
    advance(95);
    await manager.handlePlayingStateFromYnison({ rawData: { player_state: { player_queue: { playable_list: [] } } } });
    advance(300);
    assert.deepEqual(calls, ['last:A', 'ps:A']);
    assert.equal(manager.currentTrackId, null);
});

test('Last.fm uses only token and session requests for authentication and reads the stored username locally', async () => {
    const { last, methods } = setup();
    last.api.request = async (method, params) => {
        methods.push(method);
        if (method === 'auth.getToken') return { token: 'token' };
        assert.equal(method, 'auth.getSession');
        assert.equal(params.token, 'token');
        return { session: { name: 'Listener', key: 'dummy' } };
    };

    const token = await last.api.getToken();
    const session = await last.api.getSession(token);
    assert.deepEqual({ ...last.getUserInfo().user }, { name: session.name });
    assert.deepEqual(methods, ['auth.getToken', 'auth.getSession']);
});

test('legacy autoLike and like changes leave Last.fm requests limited to now playing and scrobbling', async () => {
    const { manager, methods, advance } = setup();
    manager.processPlayingState(playback('A', false));
    await drain();
    for (const liked of [true, true, undefined, '0', false]) manager.handlePlayingState(playback('A', liked));
    advance(95);
    manager.handlePlayingState(playback('A', false, 'ended'));
    await drain();
    assert.deepEqual(methods, ['track.updateNowPlaying', 'track.scrobble']);
});

function loadPlayerSignals() {
    const chunks = 'src/app/_next/static/chunks';
    const chunk = fs.readdirSync(path.resolve(__dirname, '../..', chunks)).find((name) => {
        if (!name.endsWith('.js')) return false;
        const code = read(`${chunks}/${name}`);
        return /^\s*82141: /m.test(code) && /^\s*43297: /m.test(code);
    });
    assert.ok(chunk, 'Missing player signals chunk');
    const self = {};
    vm.runInNewContext(read(`${chunks}/${chunk}`), { self });
    const modules = self.webpackChunk_N_E[0][1];
    const signals = {};
    const exports = {};
    const loader = Object.assign(() => signals, {
        d: (obj, defs) => {
            for (const [name, get] of Object.entries(defs)) Object.defineProperty(obj, name, { get });
        },
    });
    modules[43297]({}, signals, loader);
    modules[82141]({}, exports, loader);
    return exports;
}

test('observable subscriptions have independent lifetimes, including repeated callbacks and skipFirstChange', () => {
    const { cJ: Observable, rm: Computed } = loadPlayerSignals();
    for (const computed of [false, true]) {
        const input = new Observable('first');
        const source = computed ? new Computed(() => input.value) : input;
        const calls = [];
        const listener = (v) => calls.push(v);
        const first = source.onChange(listener);
        const second = source.onChange(listener, { skipFirstChange: true });
        input.value = 'next';
        first();
        second();
        source.onChange(listener)();
        assert.deepEqual(calls, ['first', 'next', 'next', 'next']);
        for (let i = 0; i < 500; i++) source.onChange(() => {})();
        input.value = 'detached';
        assert.equal(calls.length, 4);
        assert.equal(source.prevValueByListener, undefined);
    }
});

test('unsubscribed player callbacks are collectible after 100 and 500 transitions', { skip: !global.gc }, async () => {
    const { cJ: Observable, rm: Computed } = loadPlayerSignals();
    const input = new Observable('track');
    const computed = new Computed(() => input.value);
    const refs = [];
    function bind() {
        for (const signal of [input, computed]) {
            const handler = () => signal.value;
            refs.push(new WeakRef(handler));
            signal.onChange(handler)();
        }
    }
    for (const count of [100, 400]) {
        for (let i = 0; i < count; i++) bind();
        // A successful deref() keeps its target alive until the end of the current turn.
        // Give V8 separate turns to finish collection, allowing one recent callback per signal.
        let retained;
        for (let attempt = 0; attempt < 8; attempt++) {
            await drain();
            await global.gc({ type: 'major', execution: 'async' });
            retained = refs.filter((entry) => entry.deref()).length;
            if (retained <= 2) break;
        }
        assert.ok(retained <= 2, `Retained ${retained} of ${refs.length} unsubscribed callbacks after collection`);
        assert.equal(computed.value, 'track');
    }
});

test('shuffled queue uses a bounded window, skips missing metadata and tracks order changes', () => {
    const entities = Array.from({ length: 802 }, (_, id) => ({ entity: { data: { meta: { id } } } }));
    entities[4] = {};
    let notify;
    const order = {
        value: [1, 0, ...entities.slice(2).map((_, i) => i + 2)],
        onChange(cb) {
            notify = cb;
            return () => {
                notify = null;
            };
        },
    };
    const queueState = { entityList: { value: entities }, index: { value: 0 }, order };
    const player = { state: { queueState } };
    let copies = 0;
    const runtime = {
        getPlayerInstance: () => player,
        callWithPlayer: (cb) => cb(player),
        cloneValue: (v) => {
            copies++;
            return structuredClone(v);
        },
    };
    vm.runInNewContext(readRuntime('features/addonCapabilities.ts'), runtime);
    let queue;
    const dispose = runtime.onQueueChange((snapshot) => {
        queue = snapshot;
    });
    assert.equal(queue.items[queue.currentIndex].id, 1);
    assert.equal(copies, 500);
    queueState.index.value = 501;
    notify();
    assert.equal(queue.items.length, 500);
    assert.equal(queue.total, 801);
    assert.equal(queue.offset + queue.currentIndex, 500);
    assert.equal(queue.items[queue.currentIndex].id, 501);
    queueState.index.value = 4;
    notify();
    assert.equal(queue.currentIndex, null);
    dispose();
    assert.equal(notify, null);
});

test('YASP worker probes only initialization, switches both ways after eight chunks and keeps the feeder identity', () => {
    const messages = [];
    const controls = [];
    const self = { postMessage: (msg) => messages.push(msg), addEventListener: (_, listener) => controls.push(listener) };
    const runtime = { self, ArrayBuffer, Uint8Array, DataView };
    vm.runInNewContext(readRuntime('audio/yaspWorker.ts'), runtime);
    runtime.pulseSyncYaspWorkerBootstrap('worker.js', 'void 0;', 'w1', 'metadata', 8);
    const feeder = { timeline: { audio: [{ id: 'A', sampleRate: 48000, channels: 2, codec: 'aac' }] } };
    const stream = { type: 'audio', currentTrack: 'A' };
    const chunk = Buffer.concat([Buffer.from('000000086d6f6f76000000006d646174', 'hex'), Buffer.alloc(65536)]);
    const append = () => self.__pulseSyncYaspNativeAudioStreamChunkTap(feeder, stream, chunk);
    const mode = (value) => controls[0]({ data: { __pulseSyncNativeAudio: true, workerId: 'w1', event: 'set-mode', mode: value }, stopImmediatePropagation() {} });
    for (let i = 0; i < 10; i++) append();
    const probes = messages.filter((message) => message.event === 'chunk');
    assert.equal(probes.length, 8);
    assert(probes.every((probe) => probe.chunk.byteLength === 8));
    const native = loadMain('nativeAudioOutput.js');
    for (let i = 0; i < 500; i++) native.configureYaspSource({ source: 'https://test.invalid/' + i });
    native.receiveYaspChunk(probes[0], probes[0].chunk);
    assert.equal(native.getYaspAudioFormat().sampleRate, 48000);
    assert.equal(native.getWasapiExclusiveOutputState().preloadedStreams.length, 0);
    mode('stream');
    assert.equal(messages.at(-1).event, 'mode-changed');
    append();
    assert.equal(messages.at(-1).chunk.byteLength, chunk.length);
    assert.equal(messages.at(-1).meta.feederId, probes[0].meta.feederId);
    mode('metadata');
    append();
    assert.equal(messages.at(-1).event, 'mode-changed');
    stream.currentTrack = 'B';
    append();
    assert.equal(messages.at(-1).meta.streamGeneration, 2);
    assert.equal(controls.length, 1);
});

test('unsupported platforms and Windows without a consumer use metadata only', () => {
    const settings = { tap: true, output: false, warmup: false };
    const window = { musicDesktop: { runtime: { platform: 'win32' } }, nativeSettings: { get: (name) => settings[name] } };
    const runtime = { window, NATIVE_AUDIO_CHUNK_TAP_SETTING_KEY: 'tap', WASAPI_EXCLUSIVE_OUTPUT_SETTING_KEY: 'output', WASAPI_PRELOAD_SETTING_KEY: 'warmup' };
    vm.runInNewContext(readRuntime('audio/yasp.ts'), runtime);
    assert.equal(runtime.getTapMode(), 'metadata');
    settings.warmup = true;
    assert.equal(runtime.getTapMode(), 'stream');
    settings.output = true;
    settings.warmup = false;
    assert.equal(runtime.getTapMode(), 'stream');
    settings.tap = false;
    assert.equal(runtime.getTapMode(), 'metadata');
    settings.tap = true;
    for (const platform of ['darwin', 'linux']) {
        window.musicDesktop.runtime.platform = platform;
        assert.equal(runtime.getTapMode(), 'metadata');
    }
});

test('desktop end closes the previous track exactly once even when the queue has already advanced', () => {
    const source = read('src/main/events.js');
    const start = source.indexOf('let lastReportedPlayback;');
    const end = source.indexOf('ipcRegistry.on(events_js_1.Events.YNISON_STATE', start);
    assert.ok(start > 0 && end > start);
    const calls = [];
    let report;
    const noop = () => {};
    const capture = (name) => (data) => calls.push([name, data.status, data.track.id, data.isPlaying]);
    vm.runInNewContext(source.slice(start, end), {
        ipcRegistry: {
            on: (_, listener) => {
                report = (state) => listener({}, state);
            },
        },
        IpcChannel: { PLAYER_STATE: 'state' },
        scrobbleManager_js_1: { handlePlayingStateEvent: capture('scrobble') },
        pulseSyncManager_js_1: { updatePlayerState: capture('socket') },
        discordRichPresence_js_1: { discordRichPresence: capture('rpc') },
        isPlayerReady: true,
        isBoolean: (value) => typeof value === 'boolean',
        structuredClone,
        performance,
        window: {},
        quietPlaybackSince: null,
        resetIdleUpdatePlayback: noop,
        updateSuspension: noop,
        normalizeSubstitutedTrack: noop,
        state_js_1: { state: { player: {} } },
        eventsLogger: new Logger(),
        taskBarExtension_js_1: { onPlayerStateChange: noop },
        nativeAudioOutput: { updateWasapiExclusivePlayerState: noop },
        tray_js_1: { updateTrayMenu: noop },
        MiniPlayer: { updatePlayerState: noop },
    });
    report(playback('A'));
    calls.length = 0;
    report(playback('B', false, 'ended'));
    report({ status: 'idle', isPlaying: false });
    assert.deepEqual(calls, [
        ['scrobble', 'ended', 'A', false],
        ['socket', 'paused', 'A', false],
        ['rpc', 'ended', 'A', false],
    ]);
    report(playback('B'));
    assert.equal(calls.at(-1)[2], 'B');
});

test('YASP renderer ignores stream data until acknowledged and drops late chunks immediately on disable', () => {
    const settings = { tap: true, output: false, warmup: false };
    const messages = [];
    const received = [];
    class Worker {
        addEventListener(type, cb) {
            assert.equal(type, 'message');
            assert.equal(this.cb, undefined);
            this.cb = cb;
        }
        postMessage(message) {
            messages.push(message);
        }
        emit(data) {
            this.cb({
                currentTarget: this,
                data: { __pulseSyncNativeAudio: true, workerId: messages[0].workerId, ...data },
                stopImmediatePropagation() {},
                stopPropagation() {},
                preventDefault() {},
            });
        }
    }
    const window = {
        Worker,
        location: { href: 'https://test.invalid/' },
        setTimeout() {},
        nativeSettings: { get: (name) => settings[name] },
        musicDesktop: { runtime: { platform: 'win32' } },
        nativeAudioOutput: { pushYaspChunk: (_, value) => received.push(value) },
    };
    class TestURL extends URL {
        static createObjectURL() {
            return 'blob:worker';
        }
    }
    const runtime = {
        window,
        URL: TestURL,
        Blob,
        NATIVE_AUDIO_CHUNK_TAP_SETTING_KEY: 'tap',
        WASAPI_EXCLUSIVE_OUTPUT_SETTING_KEY: 'output',
        WASAPI_PRELOAD_SETTING_KEY: 'warmup',
        pulseSyncYaspWorkerBootstrap() {},
        YASP_METADATA_PROBE_CHUNK_LIMIT: 8,
    };
    vm.runInNewContext(readRuntime('audio/yasp.ts'), runtime);
    runtime.installWorkerPatch();
    runtime.installWorkerPatch();
    const worker = new window.Worker('yasp.js');
    settings.output = true;
    runtime.refreshYaspTapMode();
    const chunk = { event: 'chunk', meta: { tapMode: 'stream' }, chunk: 'stream' };
    worker.emit(chunk);
    worker.emit({ event: 'mode-changed', mode: 'stream' });
    worker.emit(chunk);
    runtime.refreshYaspTapMode();
    settings.tap = false;
    runtime.refreshYaspTapMode();
    worker.emit(chunk);
    worker.emit({ event: 'mode-changed', mode: 'metadata' });
    worker.emit({ event: 'chunk', meta: { tapMode: 'metadata' }, chunk: 'metadata' });
    assert.deepEqual(
        messages.map((message) => message.mode),
        ['stream', 'metadata'],
    );
    assert.deepEqual(received, ['stream', 'metadata']);
});

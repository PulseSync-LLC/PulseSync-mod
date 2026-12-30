'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2499],
    {
        8438: (e, t, n) => {
            n.d(t, { y: () => s });
            var i = n(30282),
                o = n(12149),
                r = n(44702);
            let s = () => ''.concat(i.sK.DESKTOP).concat((0, r.$)((0, o.u)()));
        },
        27253: (e, t, n) => {
            n.d(t, { L: () => i });
            let i = 'mocksConfiguration';
        },
        44702: (e, t, n) => {
            n.d(t, { $: () => o });
            var i = n(55956);
            let o = (e) => {
                switch (e) {
                    case 'win32':
                        return i.V.WINDOWS;
                    case 'darwin':
                        return i.V.MACOS;
                    case 'linux':
                        return i.V.LINUX;
                }
                return null;
            };
        },
        51646: (e, t, n) => {
            var i;
            (n.d(t, { r: () => i }),
                (function (e) {
                    ((e.TRACK = 'track'), (e.SET = 'set'), (e.TRAILER = 'trailer'), (e.NON_MUSIC = 'non_music'));
                })(i || (i = {})));
        },
        53793: (e, t, n) => {
            (n.d(t, { o$: () => s, Xt: () => l, pM: () => o, qK: () => a, A: () => c, Jd: () => m, y1: () => u }),
                (function (e) {
                    ((e.UNSPECIFIED = 'UNSPECIFIED'),
                        (e.WEB = 'WEB'),
                        (e.ANDROID = 'ANDROID'),
                        (e.IOS = 'IOS'),
                        (e.SMART_SPEAKER = 'SMART_SPEAKER'),
                        (e.WEB_TV = 'WEB_TV'),
                        (e.ANDROID_TV = 'ANDROID_TV'),
                        (e.APPLE_TV = 'APPLE_TV'),
                        (e.ANDROID_WEAR = 'ANDROID_WEAR'),
                        (e.WEB_DESKTOP = 'WEB_DESKTOP'),
                        (e.UNRECOGNIZED = 'UNRECOGNIZED'));
                })(i || (i = {})),
                (function (e) {
                    ((e.REPEAT_MODE_NONE_BY_DEFAULT = 'REPEAT_MODE_NONE_BY_DEFAULT'),
                        (e.REPEAT_MODE_ONE = 'REPEAT_MODE_ONE'),
                        (e.REPEAT_MODE_ALL = 'REPEAT_MODE_ALL'),
                        (e.UNRECOGNIZED = 'UNRECOGNIZED'));
                })(o || (o = {})),
                (function (e) {
                    ((e.SHUFFLE_MODE_OFF_BY_DEFAULT = 'SHUFFLE_MODE_OFF_BY_DEFAULT'), (e.SHUFFLE_MODE_ON = 'SHUFFLE_MODE_ON'), (e.UNRECOGNIZED = 'UNRECOGNIZED'));
                })(r || (r = {})),
                (function (e) {
                    ((e.ALBUM_TYPE_UNKNOWN = 'ALBUM_TYPE_UNKNOWN'),
                        (e.ALBUM_TYPE_SINGLE = 'ALBUM_TYPE_SINGLE'),
                        (e.ALBUM_TYPE_COMPILATION = 'ALBUM_TYPE_COMPILATION'),
                        (e.ALBUM_TYPE_PODCAST = 'ALBUM_TYPE_PODCAST'),
                        (e.ALBUM_TYPE_FAIRY_TALE = 'ALBUM_TYPE_FAIRY_TALE'),
                        (e.ALBUM_TYPE_AUDIOBOOK = 'ALBUM_TYPE_AUDIOBOOK'),
                        (e.ALBUM_TYPE_VIDEO_SINGLE = 'ALBUM_TYPE_VIDEO_SINGLE'),
                        (e.ALBUM_TYPE_VIDEO_ALBUM = 'ALBUM_TYPE_VIDEO_ALBUM'),
                        (e.ALBUM_TYPE_RADIO = 'ALBUM_TYPE_RADIO'),
                        (e.ALBUM_TYPE_ASMR = 'ALBUM_TYPE_ASMR'),
                        (e.ALBUM_TYPE_NOISE = 'ALBUM_TYPE_NOISE'),
                        (e.UNRECOGNIZED = 'UNRECOGNIZED'));
                })(s || (s = {})),
                (function (e) {
                    ((e.BASED_ON_ENTITY_BY_DEFAULT = 'BASED_ON_ENTITY_BY_DEFAULT'),
                        (e.USER_TRACKS = 'USER_TRACKS'),
                        (e.DOWNLOADED_TRACKS = 'DOWNLOADED_TRACKS'),
                        (e.SEARCH = 'SEARCH'),
                        (e.MUSIC_HISTORY = 'MUSIC_HISTORY'),
                        (e.MUSIC_HISTORY_SEARCH = 'MUSIC_HISTORY_SEARCH'),
                        (e.ARTIST_MY_COLLECTION = 'ARTIST_MY_COLLECTION'),
                        (e.ARTIST_FAMILIAR_FROM_WAVE = 'ARTIST_FAMILIAR_FROM_WAVE'),
                        (e.SIMILAR_TRACKS = 'SIMILAR_TRACKS'),
                        (e.UNRECOGNIZED = 'UNRECOGNIZED'));
                })(a || (a = {})),
                (function (e) {
                    ((e.ONLINE_BY_DEFAULT = 'ONLINE_BY_DEFAULT'), (e.OFFLINE = 'OFFLINE'), (e.UNRECOGNIZED = 'UNRECOGNIZED'));
                })(c || (c = {})),
                (function (e) {
                    ((e.UNSPECIFIED = 'UNSPECIFIED'),
                        (e.RECOMMENDED = 'RECOMMENDED'),
                        (e.ON_DEMAND = 'ON_DEMAND'),
                        (e.SEARCH = 'SEARCH'),
                        (e.ARTIST = 'ARTIST'),
                        (e.OWN = 'OWN'),
                        (e.EDITORIAL_CHOICE = 'EDITORIAL_CHOICE'),
                        (e.UNRECOGNIZED = 'UNRECOGNIZED'));
                })(E || (E = {})),
                (function (e) {
                    ((e.UNSPECIFIED_TYPE = 'UNSPECIFIED_TYPE'),
                        (e.STANDARD = 'STANDARD'),
                        (e.PRIVATE_GROUP = 'PRIVATE_GROUP'),
                        (e.SPECTATOR = 'SPECTATOR'),
                        (e.UNRECOGNIZED = 'UNRECOGNIZED'));
                })(l || (l = {})),
                (function (e) {
                    ((e.DO_NOT_INTERCEPT_BY_DEFAULT = 'DO_NOT_INTERCEPT_BY_DEFAULT'),
                        (e.INTERCEPT_IF_NO_ONE_ACTIVE = 'INTERCEPT_IF_NO_ONE_ACTIVE'),
                        (e.INTERCEPT_EAGER = 'INTERCEPT_EAGER'),
                        (e.UNRECOGNIZED = 'UNRECOGNIZED'));
                })(_ || (_ = {})));
            var i,
                o,
                r,
                s,
                a,
                c,
                E,
                l,
                _,
                u,
                d = n(93398),
                C = n(83097),
                O = n(35440),
                A = n(24345),
                T = n(94449),
                g = n(55138),
                v = n(77928),
                R = n(54020);
            function S() {
                let { activityInterceptionType: e, targetApiVersion: t } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                return { rid: (0, R.A)(), activity_interception_type: e || _.DO_NOT_INTERCEPT_BY_DEFAULT, target_api_version: t || { version: '0.0.1' } };
            }
            class h {
                on(e, t) {
                    return (
                        this.emitter.on(e, t),
                        () => {
                            this.emitter.off(e, t);
                        }
                    );
                }
                get config() {
                    return (0, g.h2)(this.connectorConfig);
                }
                connect(e) {
                    let { oauth: t, multiAuthUserId: n } = e;
                    (void 0 !== t && (this.connectorConfig.oauth = t),
                        void 0 !== n && (this.connectorConfig.multiAuthUserId = n),
                        this.socketController.connect({ oauth: this.connectorConfig.oauth, multiAuthUserId: this.connectorConfig.multiAuthUserId }));
                }
                disconnect(e) {
                    this.socketController.disconnect(e);
                }
                sendConnectCommand(e) {
                    let { data: t, options: n } = e,
                        i = Object.assign({ connect_command: t }, S(n));
                    this.sendRequest(i);
                }
                sendPlayerStateCommand(e) {
                    let { data: t, options: n } = e,
                        i = Object.assign({ player_state_command: t }, S(n));
                    this.sendRequest(i);
                }
                sendSessionParamsCommand(e) {
                    let { data: t, options: n } = e,
                        i = Object.assign({ session_params_command: t }, S(n));
                    this.sendRequest(i);
                }
                sendActiveDeviceCommand(e) {
                    let { data: t, options: n } = e,
                        i = Object.assign({ active_device_command: t }, S(n));
                    this.sendRequest(i);
                }
                sendRequest(e) {
                    this.socketController.send(JSON.stringify(e)) ? this.emitter.emit(C.H.MESSAGE_SENT, e) : this.emitter.emit(C.H.MESSAGE_LOST, e);
                }
                constructor(e) {
                    (Object.defineProperty(this, 'connectorConfig', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'socketController', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'emitter', { enumerable: !0, configurable: !0, writable: !0, value: new g.bk() }),
                        Object.defineProperty(this, 'state', {
                            enumerable: !0,
                            configurable: !0,
                            writable: !0,
                            value: new T.n({ redirectorResponse: null, connectionState: d.i.DISCONNECTED }),
                        }),
                        (this.connectorConfig = e.config),
                        (this.socketController = new v.C({
                            config: {
                                device: this.connectorConfig.device,
                                redirectorConnectionConfig: this.connectorConfig.redirectorConnectionConfig,
                                hubConnectionConfig: this.connectorConfig.hubConnectionConfig,
                                sessionId: this.connectorConfig.sessionId,
                            },
                            callbacks: {
                                onStateChange: (e) => {
                                    this.state.connectionState.value = e;
                                },
                                onConnectionAttempt: () => {
                                    this.emitter.emit(C.H.NEW_CONNECTION_ATTEMPT, {});
                                },
                                onRedirectorResponse: (e) => {
                                    this.state.redirectorResponse.value = e;
                                },
                                onConnected: () => {
                                    this.emitter.emit(C.H.CONNECTED, {});
                                },
                                onDisconnected: (e, t) => {
                                    this.emitter.emit(C.H.DISCONNECTED, { trigger: t ? O.d.CLIENT : O.d.SERVER, event: e });
                                },
                                onRedirectorError: (e, t) => {
                                    this.emitter.emit(C.H.CONNECTION_ERROR, { destination: A.t.REDIRECTOR, error: e, shouldReconnect: t });
                                },
                                onHubConnectionError: (e, t) => {
                                    this.emitter.emit(C.H.CONNECTION_ERROR, { destination: A.t.HUB, error: e, shouldReconnect: t });
                                },
                                onHubError: (e, t) => {
                                    this.emitter.emit(C.H.HUB_ERROR, { error: e, shouldReconnect: t });
                                },
                                onMessageParsingError: (e) => {
                                    this.emitter.emit(C.H.HUB_MESSAGE_PARSING_ERROR, { error: e });
                                },
                                onMessage: (e) => {
                                    this.emitter.emit(C.H.RECEIVE_MESSAGE, e);
                                },
                            },
                        })));
                }
            }
            !(function (e) {
                ((e.SEND_CONNECT_COMMAND = 'SEND_CONNECT_COMMAND'),
                    (e.FULL_STATE_RECIEVED = 'FULL_STATE_RECIEVED'),
                    (e.DEVICE_STATES_UPDATE_RECIEVED = 'DEVICE_STATES_UPDATE_RECIEVED'),
                    (e.ACTIVE_DEVICE_UPDATE_RECIEVED = 'ACTIVE_DEVICE_UPDATE_RECIEVED'));
            })(u || (u = {}));
            var N = n(80926),
                D = n(37761),
                I = n(2369);
            class f {
                get fullState() {
                    return this.currentFullState;
                }
                isRevisionSynced(e) {
                    return !!e && e === this.lastSyncedRevision;
                }
                confirmSyncedRevision(e) {
                    var t, n;
                    let i = (null == (n = null == (t = this.currentFullState.player_state) ? void 0 : t.version) ? void 0 : n.revision) || null;
                    (e || null) === i && (this.lastSyncedRevision = i);
                }
                setFullState(e) {
                    this.currentFullState = e;
                }
                setDevices(e) {
                    this.currentFullState = Object.assign(Object.assign({}, this.currentFullState), { devices: e });
                }
                applyActiveDeviceUpdate(e) {
                    e.full_state && (this.currentFullState = e.full_state);
                }
                setPlayerState(e) {
                    var t, n;
                    let i = (null == (t = e.version) ? void 0 : t.revision) || null;
                    if (e.update_state) {
                        ((this.currentFullState = Object.assign(Object.assign({}, this.currentFullState), {
                            player_state: { state: e.update_state, version: e.version },
                        })),
                            (this.lastSyncedRevision = i));
                        return;
                    }
                    let o = this.currentFullState.player_state;
                    if (!(null == o ? void 0 : o.state)) return;
                    let r = this.isRevisionSynced(null == (n = o.version) ? void 0 : n.revision);
                    if (e.update_options) {
                        ((this.currentFullState = Object.assign(Object.assign({}, this.currentFullState), {
                            player_state: Object.assign(Object.assign({}, o), {
                                state: Object.assign(Object.assign({}, o.state), { options: e.update_options }),
                                version: e.version,
                            }),
                        })),
                            r && (this.lastSyncedRevision = i));
                        return;
                    }
                    e.update_playing_status &&
                        ((this.currentFullState = Object.assign(Object.assign({}, this.currentFullState), {
                            player_state: Object.assign(Object.assign({}, o), {
                                state: Object.assign(Object.assign({}, o.state), { playing_status: e.update_playing_status }),
                                version: e.version,
                            }),
                        })),
                        r && (this.lastSyncedRevision = i));
                }
                setConnectionType(e) {
                    this.connectionType = e;
                }
                setActiveDevice(e) {
                    this.currentFullState = Object.assign(Object.assign({}, this.currentFullState), { active_device_id: e });
                }
                get isActive() {
                    return this.currentFullState.active_device_id === this.deviceConfig.info.device_id;
                }
                get isStandart() {
                    return this.connectionType === l.STANDARD;
                }
                get isSpectator() {
                    return this.connectionType === l.SPECTATOR;
                }
                get hasActiveDevice() {
                    return void 0 !== this.currentFullState.active_device_id;
                }
                constructor(e) {
                    (Object.defineProperty(this, 'currentFullState', {
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                        value: {
                            player_state: {
                                state: {
                                    playing_status: { duration_ms: 0, paused: !0, playback_speed: 1, progress_ms: 0 },
                                    queue: { empty_queue: {}, analytics_context: { from: 'mock-from' } },
                                    options: { repeat_mode: o.REPEAT_MODE_NONE_BY_DEFAULT },
                                    fallback_meta: { title: '', cover_url: '' },
                                },
                                version: { action_timestamp_ms: 0, revision: (0, R.A)() },
                            },
                            devices: [],
                        },
                    }),
                        Object.defineProperty(this, 'lastSyncedRevision', { enumerable: !0, configurable: !0, writable: !0, value: null }),
                        Object.defineProperty(this, 'connectionType', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'deviceConfig', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        (this.deviceConfig = e));
                }
            }
            class m {
                get state() {
                    return this.stateController;
                }
                connect(e) {
                    this.connector.connect(e);
                }
                disconnect() {
                    this.connector.disconnect();
                }
                interceptActivity() {
                    this.stateController.isActive ||
                        (this.stateController.isSpectator && this.sendSessionParamsCommand({ data: { connection_type: l.STANDARD, mute_events_if_passive: !1 } }),
                        this.sendActiveDeviceCommand({ data: { device_id: this.deviceConfig.info.device_id } }));
                }
                sendConnectCommand(e) {
                    var t;
                    (this.connector.sendConnectCommand(e), this.stateController.setConnectionType(null == (t = e.data.device_snapshot) ? void 0 : t.connection_type));
                }
                sendPlayerStateCommand(e) {
                    !this.stateController.isSpectator &&
                        this.stateController.isActive &&
                        (this.connector.sendPlayerStateCommand(e), this.stateController.setPlayerState(e.data));
                }
                sendSessionParamsCommand(e) {
                    (this.connector.sendSessionParamsCommand(e), this.stateController.setConnectionType(e.data.connection_type));
                }
                sendActiveDeviceCommand(e) {
                    (this.connector.sendActiveDeviceCommand(e), this.stateController.setActiveDevice(e.data.device_id));
                }
                onMessageReceived(e) {
                    (e.full_state && this.onFullState(e.full_state),
                        e.device_states_update && this.onDeviceStatesUpdate(e.device_states_update),
                        e.active_device_update && this.onActiveDeviceUpdate(e.active_device_update));
                }
                onFullState(e) {
                    (this.stateController.setFullState(e), this.emitter.emit(u.FULL_STATE_RECIEVED, { data: e }));
                }
                onDeviceStatesUpdate(e) {
                    (this.stateController.setDevices(e.devices), this.emitter.emit(u.DEVICE_STATES_UPDATE_RECIEVED, { data: e }));
                }
                onActiveDeviceUpdate(e) {
                    (this.stateController.applyActiveDeviceUpdate(e), this.emitter.emit(u.ACTIVE_DEVICE_UPDATE_RECIEVED, { data: e }));
                }
                onConnected() {
                    this.emitter.emit(u.SEND_CONNECT_COMMAND, {});
                }
                updateVariables(e) {
                    Object.assign(this.variables, e);
                }
                updateDeviceInfo(e) {
                    Object.assign(this.deviceConfig.info, e);
                }
                constructor(e) {
                    (Object.defineProperty(this, 'connector', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'deviceConfig', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'logger', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'emitter', { enumerable: !0, configurable: !0, writable: !0, value: new I.b() }),
                        Object.defineProperty(this, 'variables', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'stateController', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        (this.deviceConfig = e.deviceConfig),
                        (this.variables = e.variables),
                        (this.logger = e.logger));
                    let t = (0, D.c)();
                    ((this.connector = new h({
                        config: {
                            device: this.deviceConfig.info,
                            oauth: e.oauth,
                            multiAuthUserId: e.variables.puid,
                            redirectorConnectionConfig: { protocol: 'wss://', host: e.ynisonConnectionConfig.ynisonHost, path: e.ynisonConnectionConfig.redirectorPath },
                            hubConnectionConfig: { protocol: 'wss://', path: e.ynisonConnectionConfig.hubConnectioPath },
                            defaultReconnectTimeoutMS: e.ynisonConnectionConfig.reconnectTimeout,
                            reconnectAttemptsLimit: e.ynisonConnectionConfig.reconnectAttempts,
                            historyLimit: e.ynisonConnectionConfig.historyLimit,
                            sessionId: t,
                        },
                    })),
                        (this.stateController = new f(this.deviceConfig)),
                        this.connector.on(N.HB.RECEIVE_MESSAGE, this.onMessageReceived.bind(this)),
                        this.connector.state.connectionState.onChange((e) => {
                            e === N.iv.CONNECTED && this.onConnected();
                        }),
                        this.connector.on(N.HB.CONNECTION_ERROR, (e) => {
                            this.logger.error('[Ynison] Connection error: '.concat(e.error.message), Object.assign({}, e));
                        }),
                        this.connector.on(N.HB.HUB_MESSAGE_PARSING_ERROR, (e) => {
                            this.logger.error('[Ynison] Hub message error: '.concat(e.error.message), Object.assign({}, e));
                        }),
                        this.connector.on(N.HB.HUB_ERROR, (e) => {
                            this.logger.error('[Ynison] Hub error: '.concat(e.error.message), Object.assign({}, e));
                        }));
                }
            }
        },
        55956: (e, t, n) => {
            n.d(t, { V: () => i });
            var i = (function (e) {
                return ((e.WINDOWS = 'Windows'), (e.MACOS = 'MacOS'), (e.LINUX = 'Linux'), e);
            })({});
        },
        56717: (e, t, n) => {
            n.d(t, { F: () => o, Z: () => i });
            let i = Math.floor(2147483.647),
                o = (e) => 'number' == typeof e && Number.isInteger(e) && e > 0 && e <= i;
        },
        72542: (e, t, n) => {
            n.d(t, { Xn: () => r, cy: () => o, pE: () => i });
            let i = {
                    yandex: {
                        regions: ['RU', 'BY', 'KZ', 'UZ', 'KG'],
                        regionLangs: {
                            RU: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                            BY: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                            KZ: { langs: ['kk', 'en', 'ru', 'uz'], defaultLang: 'kk' },
                            UZ: { langs: ['uz', 'en', 'ru', 'kk'], defaultLang: 'uz' },
                            KG: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                        },
                        langs: ['ru', 'en', 'uz', 'kk'],
                        defaultLang: 'ru',
                    },
                    yango: {
                        regions: ['AE', 'BH', 'EG', 'IQ', 'JO', 'KW', 'OM', 'QA', 'SA'],
                        regionLangs: {
                            AE: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            BH: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            EG: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            IQ: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            JO: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            KW: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            OM: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            QA: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            SA: { langs: ['ar', 'en'], defaultLang: 'ar' },
                        },
                        langs: ['en', 'ar'],
                        defaultLang: 'en',
                    },
                },
                o = 'yandex',
                r = 'ru-RU';
        },
        83210: (e, t, n) => {
            n.d(t, { B: () => i });
            function i() {
                var e;
                return null == (e = window.musicDesktop) ? void 0 : e.runtime.version;
            }
        },
        85230: (e, t, n) => {
            n.d(t, { _: () => s });
            var i = n(30282),
                o = n(83210),
                r = n(8438);
            let s = () => {
                let e = (0, o.B)(),
                    t = (0, r.y)();
                return (0, i.CP)(t, e);
            };
        },
        89319: (e, t, n) => {
            n.d(t, { Ke: () => c, wS: () => a });
            var i = n(94846),
                o = n(16399),
                r = n(42668);
            let s = [i.$, o.Y].map((e) =>
                e
                    .split(r.B)
                    .map((e) => e.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
                    .join('[a-z]+'),
            );
            function a(e) {
                let t,
                    n,
                    i,
                    o = { enabled: !1 },
                    r = (e) => !!e && new URL(e.scriptURL).href === n.href,
                    s = () => {
                        let e = null == t ? void 0 : t.controller;
                        return e && r(e) ? e : void 0;
                    },
                    a = (e) => {
                        let t = { type: 'SET_CACHE_CONFIG', payload: r(e) ? o : { enabled: !1 } };
                        e.postMessage(t);
                    },
                    c = () => {
                        let e = null == t ? void 0 : t.controller;
                        e && (!o.enabled || r(e)) && a(e);
                    },
                    E = (e) => {
                        ((o = { ...o, ...e }), c());
                    },
                    l = async (e, t) =>
                        new Promise((n, i) => {
                            if (t.aborted) return void i(t.reason);
                            let o = setTimeout(() => {
                                    (c(), i(Error('Service worker did not take control of this page')));
                                }, 1e4),
                                r = () => {
                                    (c(), i(t.reason));
                                },
                                a = () => {
                                    let e = s();
                                    e && (c(), n(e));
                                };
                            function c() {
                                (clearTimeout(o), e.removeEventListener('controllerchange', a), t.removeEventListener('abort', r));
                            }
                            (t.addEventListener('abort', r, { once: !0 }), e.addEventListener('controllerchange', a), a());
                        }),
                    _ = async () => (null == i || i.abort(), (i = void 0), E({ enabled: !1 }), Promise.resolve()),
                    u = async () => {
                        null == i || i.abort();
                        let n = new AbortController(),
                            { signal: o } = n;
                        i = n;
                        try {
                            if (!t) throw Error('Service worker is not initialized');
                            if ((E({ enabled: !0 }), s())) return;
                            let n = await t.getRegistrations();
                            if (
                                o.aborted ||
                                (n.some((e) => location.href.startsWith(e.scope) && [e.active, e.waiting, e.installing].some(r)) || (await t.register(e)), o.aborted)
                            )
                                return;
                            let i = await l(t, o);
                            if (o.aborted) return;
                            a(i);
                        } catch (e) {
                            if (o.aborted) return;
                            throw (await _(), e);
                        } finally {
                            i === n && (i = void 0);
                        }
                    };
                return {
                    initialize: () => {
                        !t &&
                            'undefined' != typeof navigator &&
                            'undefined' != typeof location &&
                            'serviceWorker' in navigator &&
                            ((n = new URL(e, location.href)),
                            (t = navigator.serviceWorker).addEventListener('controllerchange', c),
                            t.addEventListener('message', (e) => {
                                var t;
                                let n = s();
                                (null == (t = e.data) ? void 0 : t.type) === 'GET_CACHE_CONFIG' && n && e.source === n && a(n);
                            }));
                    },
                    setWorkerConfig: E,
                    start: u,
                    stop: _,
                };
            }
            new RegExp('^(?:'.concat(s.join('|'), ')$'));
            let c = ['music-landing-blocks', 'music-landing-skeletons', 'music-images', 'music-account-about', 'music-account-experiments'];
        },
        94746: (e, t, n) => {
            var i;
            (n.d(t, { p: () => i }),
                (function (e) {
                    ((e.SKIPPED = 'SKIPPED'), (e.NEXT = 'NEXT'), (e.FROM_QUEUE = 'FROM_QUEUE'), (e.OTHER = 'OTHER'));
                })(i || (i = {})));
        },
    },
]);

'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9622],
    {
        2369: (e, t, i) => {
            i.d(t, { b: () => o });
            var n = i(83579);
            class o extends n.TinyEmitter {
                on(e, t, i) {
                    return (super.on(e, t, i), this);
                }
                once(e, t, i) {
                    return (super.once(e, t, i), this);
                }
                emit(e, t, i) {
                    return (super.emit(e, t, i), this);
                }
                off(e, t) {
                    return (super.off(e, t), this);
                }
            }
        },
        5226: (e, t, i) => {
            i.d(t, { m: () => r });
            var n = i(27092),
                o = i(49282);
            function r(e, t) {
                let { type: i, app_name: r, app_version: s, device_id: a } = t,
                    { session_id: c, redirect_ticket: l } = e,
                    u = (0, o.Y)(i);
                return {
                    [n.o.ynisonDeviceId]: a,
                    [n.o.ynisonRedirectTicket]: l,
                    [n.o.ynisonSessionId]: c,
                    [n.o.ynisonDeviceInfo]: JSON.stringify({ app_name: r, app_version: s, type: u }),
                };
            }
        },
        24086: (e, t, i) => {
            i.d(t, { q: () => r });
            var n = i(39499),
                o = function (e, t) {
                    var i = {};
                    for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && 0 > t.indexOf(n) && (i[n] = e[n]);
                    if (null != e && 'function' == typeof Object.getOwnPropertySymbols)
                        for (var o = 0, n = Object.getOwnPropertySymbols(e); o < n.length; o++)
                            0 > t.indexOf(n[o]) && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (i[n[o]] = e[n[o]]);
                    return i;
                };
            class r extends n.t {
                constructor(e, t = {}) {
                    var { code: i = 'E_HUB_MESSAGE_EXCEPTION' } = t;
                    (super(e, Object.assign({ code: i }, o(t, ['code']))),
                        Object.defineProperty(this, 'name', { enumerable: !0, configurable: !0, writable: !0, value: 'HubMessageException' }),
                        Object.setPrototypeOf(this, r.prototype));
                }
            }
        },
        24345: (e, t, i) => {
            var n;
            (i.d(t, { t: () => n }),
                (function (e) {
                    ((e.REDIRECTOR = 'REDIRECTOR'), (e.HUB = 'HUB'));
                })(n || (n = {})));
        },
        27092: (e, t, i) => {
            var n;
            (i.d(t, { o: () => n }),
                (function (e) {
                    ((e.ynisonDeviceId = 'Ynison-Device-Id'),
                        (e.ynisonRedirectTicket = 'Ynison-Redirect-Ticket'),
                        (e.ynisonSessionId = 'Ynison-Session-Id'),
                        (e.ynisonDeviceInfo = 'Ynison-Device-Info'),
                        (e.multiAuthUserId = 'X-Yandex-Music-Multi-Auth-User-Id'));
                })(n || (n = {})));
        },
        30706: (e, t, i) => {
            i.d(t, { C: () => r });
            var n = i(27092),
                o = i(49282);
            function r(e) {
                let { device_id: t, app_name: i, app_version: r, type: s } = e,
                    a = (0, o.Y)(s);
                return { [n.o.ynisonDeviceId]: t, [n.o.ynisonDeviceInfo]: JSON.stringify({ app_name: i, app_version: r, type: a }) };
            }
        },
        35440: (e, t, i) => {
            var n;
            (i.d(t, { d: () => n }),
                (function (e) {
                    ((e.CLIENT = 'CLIENT'), (e.SERVER = 'SERVER'));
                })(n || (n = {})));
        },
        37761: (e, t, i) => {
            i.d(t, { c: () => n });
            let n = () => {
                let e = Math.floor(0x225c17d02 * Math.random() + 1).toString();
                return (e + Math.floor(0x3b9ac9fe * Math.random() + 1).toString()).slice(0, 19);
            };
        },
        39216: (e, t, i) => {
            i.d(t, { I: () => r });
            var n = i(54020),
                o = i(55322);
            let r = (e, t) => {
                let i = (0, n.A)(),
                    r = Object.assign(Object.assign({}, e), { rid: i });
                if (t) {
                    let { player_action_timestamp_ms: e = Date.now(), activity_interception_type: i = o.sO.DO_NOT_INTERCEPT_BY_DEFAULT } = t;
                    ((r.player_action_timestamp_ms = e), (r.activity_interception_type = i));
                } else ((r.player_action_timestamp_ms = Date.now()), (r.activity_interception_type = o.sO.DO_NOT_INTERCEPT_BY_DEFAULT));
                return { request: r, rid: i };
            };
        },
        49282: (e, t, i) => {
            i.d(t, { Y: () => o });
            var n = i(55322);
            function o(e) {
                let t;
                switch (e) {
                    case n.bq.WEB:
                        t = 1;
                        break;
                    case n.bq.WEB_TV:
                        t = 5;
                        break;
                    default:
                        t = 1;
                }
                return t;
            }
        },
        52735: (e, t, i) => {
            i.d(t, { K: () => b });
            var n = i(93398),
                o = i(75553),
                r = i(83097),
                s = i(35440),
                a = i(24345),
                c = i(24086),
                l = i(94449),
                u = i(27092),
                d = i(93581),
                h = i(30706),
                E = i(55138);
            class v {
                getHub(e) {
                    var t, i, n, o;
                    return (
                        (t = this),
                        (i = void 0),
                        (n = void 0),
                        (o = function* () {
                            return new Promise((t, i) => {
                                let { oauth: n, multiAuthUserId: o, sessionId: r } = e,
                                    s = (0, h.C)(this.device);
                                (void 0 !== n && (s.authorization = 'OAuth '.concat(n)),
                                    void 0 !== o && (s[u.o.multiAuthUserId] = String(o)),
                                    void 0 !== r && (s[u.o.ynisonSessionId] = r));
                                let a = new WebSocket(Object.values(this.connectionConfig).join(''), ['Bearer', 'v2', encodeURIComponent(JSON.stringify(s))]),
                                    c = (e) => {
                                        try {
                                            let n = JSON.parse(e.data);
                                            'error' in n
                                                ? (a.close(), i(new d.P('Error message from redirector', { data: { redirectorResponse: n.error } })))
                                                : (a.close(), t(n));
                                        } catch (e) {
                                            new d.P('Error while processing message from redirector', { data: { redirectorResponse: {} }, cause: (0, E.y0)(e) });
                                        }
                                    },
                                    l = () => {
                                        i(new d.P('Error in connection to redirector', { data: { redirectorResponse: {} } }));
                                    },
                                    v = () => {
                                        (a.removeEventListener('message', c), a.removeEventListener('error', l), a.removeEventListener('close', v));
                                    };
                                (a.addEventListener('message', c), a.addEventListener('error', l), a.addEventListener('close', v));
                            });
                        }),
                        new (n || (n = Promise))(function (e, r) {
                            function s(e) {
                                try {
                                    c(o.next(e));
                                } catch (e) {
                                    r(e);
                                }
                            }
                            function a(e) {
                                try {
                                    c(o.throw(e));
                                } catch (e) {
                                    r(e);
                                }
                            }
                            function c(t) {
                                var i;
                                t.done
                                    ? e(t.value)
                                    : ((i = t.value) instanceof n
                                          ? i
                                          : new n(function (e) {
                                                e(i);
                                            })
                                      ).then(s, a);
                            }
                            c((o = o.apply(t, i || [])).next());
                        })
                    );
                }
                constructor(e) {
                    (Object.defineProperty(this, 'device', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'connectionConfig', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        (this.device = e.device),
                        (this.connectionConfig = e.connectionConfig));
                }
            }
            var p = i(5226),
                f = i(39216),
                _ = i(71125),
                C = i(77771);
            let S = '[CLIENT-REASON] ';
            class b {
                on(e, t) {
                    return (
                        this.emitter.on(e, t),
                        () => {
                            this.emitter.off(e, t);
                        }
                    );
                }
                get config() {
                    return (0, E.h2)(this.connectorConfig);
                }
                updateFullState(e, t) {
                    let i = Object.assign({}, e),
                        { request: n, rid: o } = (0, f.I)({ update_full_state: i }, Object.assign({ player_action_timestamp_ms: 0 }, t));
                    return (this.sendRequest(n), this.historyController.onMessageSent(o, { ignoreResponse: !1 }), o);
                }
                updatePlayingStatus(e, t) {
                    let i = Object.assign({}, e),
                        { request: n, rid: o } = (0, f.I)({ update_playing_status: i }, t);
                    return (this.sendRequest(n), this.historyController.onMessageSent(o, { ignoreResponse: !0 }), o);
                }
                updateActiveDevice(e, t) {
                    let { request: i, rid: n } = (0, f.I)({ update_active_device: e }, t);
                    return (this.sendRequest(i), this.historyController.onMessageSent(n, { ignoreResponse: !0 }), n);
                }
                updateSessionParams(e, t) {
                    let { request: i, rid: n } = (0, f.I)({ update_session_params: e }, t);
                    return (this.sendRequest(i), this.historyController.onMessageSent(n, { ignoreResponse: !0 }), n);
                }
                updatePlayerState(e, t) {
                    let i = Object.assign({}, e),
                        { request: n, rid: o } = (0, f.I)({ update_player_state: i }, t);
                    return (this.sendRequest(n), this.historyController.onMessageSent(o, { ignoreResponse: !0 }), o);
                }
                updateVolumeInfo(e, t) {
                    let i = Object.assign({}, e),
                        { request: n, rid: o } = (0, f.I)({ update_volume_info: i }, t);
                    return (this.sendRequest(n), this.historyController.onMessageSent(o, { ignoreResponse: !0 }), o);
                }
                connect(e) {
                    let { oauth: t, multiAuthUserId: i } = e;
                    (void 0 !== t && (this.connectorConfig.oauth = t),
                        void 0 !== i && (this.connectorConfig.multiAuthUserId = i),
                        [n.i.DISCONNECTED, n.i.READY_TO_RECONNECT].includes(this.state.connectionState.value) &&
                            ((this.state.connectionState.value = n.i.CONNECTING),
                            this.emitter.emit(r.H.NEW_CONNECTION_ATTEMPT, {}),
                            this.redirectorSocket
                                .getHub({
                                    oauth: this.connectorConfig.oauth,
                                    multiAuthUserId: this.connectorConfig.multiAuthUserId,
                                    sessionId: this.connectorConfig.sessionId,
                                })
                                .then((e) => {
                                    ((this.state.redirectorResponse.value = e), this.connectToHub());
                                })
                                .catch((e) => {
                                    let t =
                                        (16 !== e.data.redirectorResponse.grpc_code || 401 !== e.data.redirectorResponse.http_code) &&
                                        this.reconnectAttempts < this.connectorConfig.reconnectAttemptsLimit;
                                    if ((this.emitter.emit(r.H.CONNECTION_ERROR, { destination: a.t.REDIRECTOR, error: e, shouldReconnect: t }), t)) {
                                        let t =
                                            e.data.redirectorResponse.extra_headers && e.data.redirectorResponse.extra_headers[o.F.ynisonGoAwayForSeconds]
                                                ? 1e3 * Number(e.data.redirectorResponse.extra_headers[o.F.ynisonGoAwayForSeconds])
                                                : this.connectorConfig.defaultReconnectTimeoutMS;
                                        this.reconnect({ timeout: t });
                                    } else ((this.state.connectionState.value = n.i.DISCONNECTED), (this.reconnectAttempts = 0));
                                })));
                }
                disconnect(e) {
                    (this.reconnectTimeout && (clearTimeout(this.reconnectTimeout), (this.reconnectTimeout = null)),
                        (this.reconnectAttempts = 0),
                        this.closeConnection(1e3, ''.concat(S).concat(e)),
                        (this.state.connectionState.value = n.i.DISCONNECTED));
                }
                closeConnection(e, t) {
                    var i, n;
                    ((null == (i = this.socket) ? void 0 : i.readyState) === WebSocket.CONNECTING ||
                        (null == (n = this.socket) ? void 0 : n.readyState) === WebSocket.OPEN) &&
                        this.socket.close(e, t);
                }
                clearConnection() {
                    ((this.socket = null), this.historyController.clear());
                }
                connectToHub() {
                    let { oauth: e, device: t, multiAuthUserId: i } = this.connectorConfig,
                        { protocol: o, path: c } = this.connectorConfig.hubConnectionConfig;
                    if (!this.state.redirectorResponse.value) return;
                    let { host: l } = this.state.redirectorResponse.value,
                        u = (0, p.m)(this.state.redirectorResponse.value, t);
                    (void 0 !== e && (u.authorization = 'OAuth '.concat(e)), void 0 !== i && (u['X-Yandex-Music-Multi-Auth-User-Id'] = String(i)));
                    let d = ''.concat(o).concat(l).concat(c),
                        h = ['Bearer', 'v2', encodeURIComponent(JSON.stringify(u))];
                    ((this.socket = new WebSocket(d, h)),
                        this.socket.addEventListener('message', (e) => {
                            this.onReceiveMessage(e);
                        }),
                        this.socket.addEventListener('error', () => {
                            let e = this.state.connectionState.value,
                                t = this.reconnectAttempts < this.connectorConfig.reconnectAttemptsLimit,
                                i = new C.Z('Error in connection to hub', {
                                    data: { redirectorResponse: this.state.redirectorResponse.value || {}, connectingState: e },
                                });
                            (this.emitter.emit(r.H.CONNECTION_ERROR, { destination: a.t.HUB, error: i, shouldReconnect: t }),
                                t ? this.reconnect() : ((this.state.connectionState.value = n.i.DISCONNECTED), (this.reconnectAttempts = 0)));
                        }),
                        this.socket.addEventListener('open', () => {
                            ((this.state.connectionState.value = n.i.CONNECTED), this.emitter.emit(r.H.CONNECTED, {}));
                        }),
                        this.socket.addEventListener('close', (e) => {
                            ((this.state.connectionState.value = n.i.DISCONNECTED), this.clearConnection());
                            let t = e.reason.includes(S);
                            this.emitter.emit(r.H.DISCONNECTED, { trigger: t ? s.d.CLIENT : s.d.SERVER, event: e });
                        }));
                }
                reconnect() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        { timeout: t = this.connectorConfig.defaultReconnectTimeoutMS } = e;
                    this.reconnectAttempts += 1;
                    let i = () => this.connect({});
                    ((this.reconnectTimeout = setTimeout(() => {
                        ((this.state.connectionState.value = n.i.READY_TO_RECONNECT), i());
                    }, t)),
                        (this.state.connectionState.value = n.i.WAITING_FOR_RECONNECT));
                }
                onReceiveMessage(e) {
                    try {
                        let t = JSON.parse(e.data);
                        if ('error' in t) {
                            let i = this.reconnectAttempts < this.connectorConfig.reconnectAttemptsLimit;
                            this.closeConnection(1e3, ''.concat(S, 'Error in message'));
                            let s = new c.q('Error message from hub', {
                                data: { redirectorResponse: this.state.redirectorResponse.value || {}, hubResponse: t.error, hubResponseRaw: e.data },
                            });
                            if ((this.emitter.emit(r.H.HUB_ERROR, { error: s, shouldReconnect: i }), i)) {
                                let e = t.error.details[o.F.ynisonGoAwayForSeconds]
                                    ? 1e3 * Number(t.error.details[o.F.ynisonGoAwayForSeconds])
                                    : this.connectorConfig.defaultReconnectTimeoutMS;
                                this.reconnect({ timeout: e });
                            } else ((this.state.connectionState.value = n.i.DISCONNECTED), (this.reconnectAttempts = 0));
                        } else
                            ((this.reconnectAttempts = 0),
                                this.historyController.shouldIgnoreIncomingMessage(t.rid) || this.emitter.emit(r.H.RECEIVE_MESSAGE, { rawData: t }));
                    } catch (i) {
                        let t = new c.q('Error while processing message from hub', {
                            data: { redirectorResponse: this.state.redirectorResponse.value || {}, hubResponse: {}, hubResponseRaw: e.data },
                            cause: (0, E.y0)(i),
                        });
                        this.emitter.emit(r.H.HUB_MESSAGE_PARSING_ERROR, { error: t });
                    }
                }
                sendRequest(e) {
                    null !== this.socket && this.socket.readyState === WebSocket.OPEN && this.state.connectionState.value === n.i.CONNECTED
                        ? (this.socket.send(JSON.stringify(e)), this.emitter.emit(r.H.MESSAGE_SENT, e))
                        : this.emitter.emit(r.H.MESSAGE_LOST, e);
                }
                constructor(e) {
                    (Object.defineProperty(this, 'connectorConfig', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'socket', { enumerable: !0, configurable: !0, writable: !0, value: null }),
                        Object.defineProperty(this, 'redirectorSocket', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'reconnectTimeout', { enumerable: !0, configurable: !0, writable: !0, value: null }),
                        Object.defineProperty(this, 'reconnectAttempts', { enumerable: !0, configurable: !0, writable: !0, value: 0 }),
                        Object.defineProperty(this, 'historyController', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'emitter', { enumerable: !0, configurable: !0, writable: !0, value: new E.bk() }),
                        Object.defineProperty(this, 'state', {
                            enumerable: !0,
                            configurable: !0,
                            writable: !0,
                            value: new l.n({ redirectorResponse: null, connectionState: n.i.DISCONNECTED }),
                        }),
                        (this.connectorConfig = e.config),
                        (this.redirectorSocket = new v({ device: this.connectorConfig.device, connectionConfig: this.connectorConfig.redirectorConnectionConfig })),
                        (this.historyController = new _.Z({ limit: this.connectorConfig.historyLimit })));
                }
            }
        },
        55138: (e, t, i) => {
            i.d(t, { Hz: () => s, yV: () => a, bk: () => c.b, h2: () => o, y0: () => r, fD: () => n });
            let n = (e, t) => ({ device_id: e, version: Math.floor(0x8000000000000000 * Math.random()) + 0, timestamp_ms: void 0 !== t ? t : Date.now() });
            function o(e) {
                return JSON.parse(JSON.stringify(e));
            }
            function r(e) {
                return e instanceof Error ? { name: e.name, message: e.message, stack: e.stack, cause: e.cause } : { data: e };
            }
            let s = 0.5,
                a = 16;
            var c = i(2369);
        },
        55322: (e, t, i) => {
            var n, o, r, s, a, c, l, u, d, h, E;
            (i.d(t, { Xt: () => h, bq: () => n, si: () => o, az: () => c, lv: () => a, XF: () => u, Fz: () => l, Ye: () => d, sO: () => E }),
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
                })(n || (n = {})),
                (function (e) {
                    ((e.UNSPECIFIED = 'UNSPECIFIED'),
                        (e.TRACK = 'TRACK'),
                        (e.LOCAL_TRACK = 'LOCAL_TRACK'),
                        (e.INFINITE = 'INFINITE'),
                        (e.VIDEO_CLIP = 'VIDEO_CLIP'),
                        (e.UNRECOGNIZED = 'UNRECOGNIZED'));
                })(o || (o = {})),
                (function (e) {
                    ((e.UNSPECIFIED = 'UNSPECIFIED'),
                        (e.RECOMMENDED = 'RECOMMENDED'),
                        (e.ON_DEMAND = 'ON_DEMAND'),
                        (e.SEARCH = 'SEARCH'),
                        (e.ARTIST = 'ARTIST'),
                        (e.OWN = 'OWN'),
                        (e.EDITORIAL_CHOICE = 'EDITORIAL_CHOICE'),
                        (e.UNRECOGNIZED = 'UNRECOGNIZED'));
                })(r || (r = {})),
                (function (e) {
                    ((e.UNSPECIFIED = 'UNSPECIFIED'), (e.ALICE_SHOT = 'ALICE_SHOT'), (e.AD = 'AD'), (e.PREROLL = 'PREROLL'), (e.UNRECOGNIZED = 'UNRECOGNIZED'));
                })(s || (s = {})),
                (function (e) {
                    ((e.UNSPECIFIED = 'UNSPECIFIED'),
                        (e.ARTIST = 'ARTIST'),
                        (e.PLAYLIST = 'PLAYLIST'),
                        (e.ALBUM = 'ALBUM'),
                        (e.RADIO = 'RADIO'),
                        (e.VARIOUS = 'VARIOUS'),
                        (e.GENERATIVE = 'GENERATIVE'),
                        (e.FM_RADIO = 'FM_RADIO'),
                        (e.VIDEO_WAVE = 'VIDEO_WAVE'),
                        (e.LOCAL_TRACKS = 'LOCAL_TRACKS'),
                        (e.UNRECOGNIZED = 'UNRECOGNIZED'));
                })(a || (a = {})),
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
                })(c || (c = {})),
                (function (e) {
                    ((e.ONLINE_BY_DEFAULT = 'ONLINE_BY_DEFAULT'), (e.OFFLINE = 'OFFLINE'), (e.UNRECOGNIZED = 'UNRECOGNIZED'));
                })(l || (l = {})),
                (function (e) {
                    ((e.UNKNOWN = 'UNKNOWN'),
                        (e.SINGLE = 'SINGLE'),
                        (e.COMPILATION = 'COMPILATION'),
                        (e.PODCAST = 'PODCAST'),
                        (e.FAIRY_TALE = 'FAIRY_TALE'),
                        (e.AUDIOBOOK = 'AUDIOBOOK'),
                        (e.VIDEO_SINGLE = 'VIDEO_SINGLE'),
                        (e.VIDEO_ALBUM = 'VIDEO_ALBUM'),
                        (e.RADIO = 'RADIO'),
                        (e.ASMR = 'ASMR'),
                        (e.NOISE = 'NOISE'),
                        (e.SOUNDSCAPE = 'SOUNDSCAPE'),
                        (e.PRACTICE = 'PRACTICE'),
                        (e.UNRECOGNIZED = 'UNRECOGNIZED'));
                })(u || (u = {})),
                (function (e) {
                    ((e.UNSPECIFIED = 'UNSPECIFIED'), (e.NONE = 'NONE'), (e.ONE = 'ONE'), (e.ALL = 'ALL'), (e.UNRECOGNIZED = 'UNRECOGNIZED'));
                })(d || (d = {})),
                (function (e) {
                    ((e.UNSPECIFIED_TYPE = 'UNSPECIFIED_TYPE'),
                        (e.STANDARD = 'STANDARD'),
                        (e.PRIVATE_GROUP = 'PRIVATE_GROUP'),
                        (e.SPECTATOR = 'SPECTATOR'),
                        (e.UNRECOGNIZED = 'UNRECOGNIZED'));
                })(h || (h = {})),
                (function (e) {
                    ((e.DO_NOT_INTERCEPT_BY_DEFAULT = 'DO_NOT_INTERCEPT_BY_DEFAULT'),
                        (e.INTERCEPT_IF_NO_ONE_ACTIVE = 'INTERCEPT_IF_NO_ONE_ACTIVE'),
                        (e.INTERCEPT_EAGER = 'INTERCEPT_EAGER'),
                        (e.UNRECOGNIZED = 'UNRECOGNIZED'));
                })(E || (E = {})));
        },
        71125: (e, t, i) => {
            i.d(t, { Z: () => n });
            class n {
                onMessageSent(e, t) {
                    (this.history.set(e, t), this.deleteOldRecords());
                }
                shouldIgnoreIncomingMessage(e) {
                    var t;
                    let i = this.history.get(e);
                    return null != (t = null == i ? void 0 : i.ignoreResponse) && t;
                }
                clear() {
                    this.history.clear();
                }
                deleteOldRecords() {
                    let e = this.history.keys();
                    for (; this.history.size >= this.limit;) this.history.delete(e.next().value);
                }
                constructor(e) {
                    (Object.defineProperty(this, 'history', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'limit', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        (this.limit = e.limit),
                        (this.history = new Map()));
                }
            }
        },
        75553: (e, t, i) => {
            var n;
            (i.d(t, { F: () => n }),
                (function (e) {
                    ((e.ynisonBackoffMillis = 'ynison-backoff-millis'),
                        (e.ynisonErrorCode = 'ynison-error-code'),
                        (e.ynisonGoAwayForSeconds = 'ynison-go-away-for-seconds'));
                })(n || (n = {})));
        },
        77771: (e, t, i) => {
            i.d(t, { Z: () => r });
            var n = i(39499),
                o = function (e, t) {
                    var i = {};
                    for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && 0 > t.indexOf(n) && (i[n] = e[n]);
                    if (null != e && 'function' == typeof Object.getOwnPropertySymbols)
                        for (var o = 0, n = Object.getOwnPropertySymbols(e); o < n.length; o++)
                            0 > t.indexOf(n[o]) && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (i[n[o]] = e[n[o]]);
                    return i;
                };
            class r extends n.t {
                constructor(e, t = {}) {
                    var { code: i = 'E_HUB_CONNECTION_EXCEPTION' } = t;
                    (super(e, Object.assign({ code: i }, o(t, ['code']))),
                        Object.defineProperty(this, 'name', { enumerable: !0, configurable: !0, writable: !0, value: 'HubConnectionException' }),
                        Object.setPrototypeOf(this, r.prototype));
                }
            }
        },
        77928: (e, t, i) => {
            i.d(t, { C: () => p });
            var n = i(93398),
                o = i(27092),
                r = i(75553),
                s = i(55138),
                a = i(77771),
                c = i(24086),
                l = i(93581),
                u = i(5226),
                d = i(30706);
            let h = (e, t, i) =>
                    'undefined' != typeof CloseEvent
                        ? new CloseEvent('close', { code: e, reason: t, wasClean: i })
                        : Object.assign(new Event('close'), { code: e, reason: t, wasClean: i }),
                E = '[CLIENT-REASON] ',
                v = [1e3, 5e3, 3e4];
            class p {
                connect(e) {
                    this.updateConnectParams(e);
                    let t = [n.i.DISCONNECTED, n.i.READY_TO_RECONNECT];
                    null === this.reconnectTimeout &&
                        t.includes(this.connectionState) &&
                        (this.closeHubSocket(), this.setConnectionState(n.i.CONNECTING), this.callbacks.onConnectionAttempt(), this.getHub());
                }
                disconnect(e) {
                    let t = this.connectionState !== n.i.DISCONNECTED;
                    this.reconnectTimeout && (clearTimeout(this.reconnectTimeout), (this.reconnectTimeout = null));
                    let i = ''.concat(E).concat(e);
                    (this.resetReconnectSequence(),
                        this.closeRedirectorSocket(1e3, i),
                        this.closeHubSocket(1e3, i),
                        this.setConnectionState(n.i.DISCONNECTED),
                        t && this.callbacks.onDisconnected(h(1e3, i, !0), !0));
                }
                send(e) {
                    return null !== this.socket && this.socket.readyState === WebSocket.OPEN && this.connectionState === n.i.CONNECTED && (this.socket.send(e), !0);
                }
                getHub() {
                    let { oauth: e, multiAuthUserId: t } = this.connectParams,
                        { sessionId: i } = this.config,
                        n = (0, d.C)(this.config.device);
                    (void 0 !== e && (n.authorization = 'OAuth '.concat(e)),
                        void 0 !== t && (n[o.o.multiAuthUserId] = String(t)),
                        void 0 !== i && (n[o.o.ynisonSessionId] = i));
                    let r = Object.values(this.config.redirectorConnectionConfig).join(''),
                        s = ['Bearer', 'v2', encodeURIComponent(JSON.stringify(n))];
                    (this.closeRedirectorSocket(),
                        (this.redirectorSocket = new WebSocket(r, s)),
                        this.redirectorSocket.addEventListener('message', this.onRedirectorMessage),
                        this.redirectorSocket.addEventListener('error', this.onRedirectorError),
                        this.redirectorSocket.addEventListener('close', this.onRedirectorClose));
                }
                onRedirectorMessage(e) {
                    let t;
                    if (null !== this.redirectorSocket && e.currentTarget === this.redirectorSocket) {
                        try {
                            t = JSON.parse(e.data);
                        } catch (t) {
                            let e = new l.P('Error while processing message from redirector', { data: { redirectorResponse: {} }, cause: (0, s.y0)(t) });
                            (this.closeRedirectorSocket(), this.callbacks.onRedirectorError(e, !1), this.finishReconnectSequence());
                            return;
                        }
                        if ((this.closeRedirectorSocket(), 'error' in t)) {
                            let e = new l.P('Error message from redirector', { data: { redirectorResponse: t.error } });
                            this.handleErrorResponse(t.error.extra_headers, (t) => {
                                this.callbacks.onRedirectorError(e, t);
                            });
                        } else ((this.redirectorResponse = t), this.callbacks.onRedirectorResponse(t), this.connectToHub(t));
                    }
                }
                onRedirectorError(e) {
                    if (null === this.redirectorSocket || e.currentTarget !== this.redirectorSocket) return;
                    this.closeRedirectorSocket();
                    let t = new l.P('Error in connection to redirector', { data: { redirectorResponse: {} } });
                    this.handleErrorResponse(void 0, (e) => {
                        this.callbacks.onRedirectorError(t, e);
                    });
                }
                onRedirectorClose(e) {
                    if (null === this.redirectorSocket || e.currentTarget !== this.redirectorSocket) return;
                    this.closeRedirectorSocket();
                    let t = new l.P('Connection to redirector closed before response', { data: { redirectorResponse: {} } });
                    (this.callbacks.onRedirectorError(t, !1), this.finishReconnectSequence());
                }
                clearRedirectorSocket() {
                    null !== this.redirectorSocket &&
                        (this.redirectorSocket.removeEventListener('message', this.onRedirectorMessage),
                        this.redirectorSocket.removeEventListener('error', this.onRedirectorError),
                        this.redirectorSocket.removeEventListener('close', this.onRedirectorClose),
                        (this.redirectorSocket = null));
                }
                closeRedirectorSocket(e, t) {
                    if (null === this.redirectorSocket) return;
                    let i = this.redirectorSocket;
                    (this.clearRedirectorSocket(), (i.readyState === WebSocket.CONNECTING || i.readyState === WebSocket.OPEN) && i.close(e, t));
                }
                connectToHub(e) {
                    let { oauth: t, multiAuthUserId: i } = this.connectParams,
                        { device: n } = this.config,
                        { protocol: r, path: s } = this.config.hubConnectionConfig,
                        { host: a } = e,
                        c = (0, u.m)(e, n);
                    (void 0 !== t && (c.authorization = 'OAuth '.concat(t)), void 0 !== i && (c[o.o.multiAuthUserId] = String(i)));
                    let l = ''.concat(r).concat(a).concat(s),
                        d = ['Bearer', 'v2', encodeURIComponent(JSON.stringify(c))];
                    ((this.socket = new WebSocket(l, d)),
                        this.socket.addEventListener('message', this.onHubMessage),
                        this.socket.addEventListener('error', this.onHubError),
                        this.socket.addEventListener('open', this.onHubOpen),
                        this.socket.addEventListener('close', this.onHubClose));
                }
                onHubMessage(e) {
                    if (null !== this.socket && e.currentTarget === this.socket)
                        try {
                            let t = JSON.parse(e.data);
                            if ('error' in t) {
                                let i = ''.concat(E, 'Error in message');
                                this.closeHubSocket(1e3, i);
                                let o = new c.q('Error message from hub', {
                                    data: { redirectorResponse: this.redirectorResponse || {}, hubResponse: t.error, hubResponseRaw: e.data },
                                });
                                (this.handleErrorResponse(t.error.details, (e) => {
                                    this.callbacks.onHubError(o, e);
                                }),
                                    this.setConnectionState(n.i.DISCONNECTED),
                                    this.callbacks.onDisconnected(h(1e3, i, !0), !1));
                            } else (this.resetReconnectSequence(), this.callbacks.onMessage(t));
                        } catch (i) {
                            let t = new c.q('Error while processing message from hub', {
                                data: { redirectorResponse: this.redirectorResponse || {}, hubResponse: {}, hubResponseRaw: e.data },
                                cause: (0, s.y0)(i),
                            });
                            this.callbacks.onMessageParsingError(t);
                        }
                }
                onHubError(e) {
                    if (null === this.socket || e.currentTarget !== this.socket) return;
                    let t = this.connectionState;
                    (this.closeHubSocket(),
                        this.handleHubConnectionFailure(t),
                        this.setConnectionState(n.i.DISCONNECTED),
                        this.callbacks.onDisconnected(h(1006, '', !1), !1));
                }
                onHubOpen(e) {
                    null !== this.socket &&
                        e.currentTarget === this.socket &&
                        this.connectionState === n.i.CONNECTING &&
                        (this.setConnectionState(n.i.CONNECTED), this.callbacks.onConnected());
                }
                onHubClose(e) {
                    null !== this.socket &&
                        e.currentTarget === this.socket &&
                        (this.clearHubSocket(), this.resetReconnectSequence(), this.setConnectionState(n.i.DISCONNECTED), this.callbacks.onDisconnected(e, !1));
                }
                clearHubSocket() {
                    null !== this.socket &&
                        (this.socket.removeEventListener('message', this.onHubMessage),
                        this.socket.removeEventListener('error', this.onHubError),
                        this.socket.removeEventListener('open', this.onHubOpen),
                        this.socket.removeEventListener('close', this.onHubClose),
                        (this.socket = null));
                }
                closeHubSocket(e, t) {
                    if (null === this.socket) return;
                    let i = this.socket;
                    (this.clearHubSocket(), (i.readyState === WebSocket.CONNECTING || i.readyState === WebSocket.OPEN) && i.close(e, t));
                }
                handleHubConnectionFailure(e) {
                    let t = this.canReconnect(),
                        i = new a.Z('Error in connection to hub', { data: { redirectorResponse: this.redirectorResponse || {}, connectingState: e } });
                    (this.callbacks.onHubConnectionError(i, t), t ? this.reconnect() : this.finishReconnectSequence());
                }
                handleErrorResponse(e, t) {
                    let i = null == e ? void 0 : e[r.F.ynisonErrorCode],
                        n = null == e ? void 0 : e[r.F.ynisonGoAwayForSeconds],
                        o = null == e ? void 0 : e[r.F.ynisonBackoffMillis],
                        s = void 0 === i || !i.startsWith('4');
                    if (void 0 !== n) this.resetReconnectSequence();
                    else if (s && void 0 !== o) {
                        let e,
                            t = o.split(':').map(Number);
                        (null !== this.temporaryReconnectTimeoutsMS &&
                            ((e = this.temporaryReconnectTimeoutsMS), e.length === t.length && e.every((e, i) => e === t[i]))) ||
                            ((this.temporaryReconnectTimeoutsMS = t), (this.reconnectAttempts = 0));
                    }
                    let a = s && this.canReconnect();
                    return (t(a), a) ? (void 0 !== n ? void this.scheduleReconnect(1e3 * Number(n)) : void this.reconnect()) : void this.finishReconnectSequence();
                }
                reconnect() {
                    let e = this.getReconnectTimeoutsMS()[this.reconnectAttempts];
                    if (void 0 === e) return void this.finishReconnectSequence();
                    ((this.reconnectAttempts += 1), this.scheduleReconnect(e));
                }
                scheduleReconnect(e) {
                    let t = () => this.connect({});
                    ((this.reconnectTimeout = setTimeout(() => {
                        ((this.reconnectTimeout = null), this.setConnectionState(n.i.READY_TO_RECONNECT), t());
                    }, e)),
                        this.setConnectionState(n.i.WAITING_FOR_RECONNECT));
                }
                finishReconnectSequence() {
                    (this.setConnectionState(n.i.DISCONNECTED), this.resetReconnectSequence());
                }
                resetReconnectSequence() {
                    ((this.reconnectAttempts = 0), (this.temporaryReconnectTimeoutsMS = null));
                }
                getReconnectTimeoutsMS() {
                    var e;
                    return null != (e = this.temporaryReconnectTimeoutsMS) ? e : v;
                }
                canReconnect() {
                    return this.reconnectAttempts < this.getReconnectTimeoutsMS().length;
                }
                setConnectionState(e) {
                    ((this.connectionState = e), this.callbacks.onStateChange(e));
                }
                updateConnectParams(e) {
                    let { oauth: t, multiAuthUserId: i } = e;
                    (void 0 !== t && (this.connectParams.oauth = t), void 0 !== i && (this.connectParams.multiAuthUserId = i));
                }
                constructor(e) {
                    (Object.defineProperty(this, 'config', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'callbacks', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'socket', { enumerable: !0, configurable: !0, writable: !0, value: null }),
                        Object.defineProperty(this, 'redirectorSocket', { enumerable: !0, configurable: !0, writable: !0, value: null }),
                        Object.defineProperty(this, 'connectionState', { enumerable: !0, configurable: !0, writable: !0, value: n.i.DISCONNECTED }),
                        Object.defineProperty(this, 'reconnectTimeout', { enumerable: !0, configurable: !0, writable: !0, value: null }),
                        Object.defineProperty(this, 'reconnectAttempts', { enumerable: !0, configurable: !0, writable: !0, value: 0 }),
                        Object.defineProperty(this, 'temporaryReconnectTimeoutsMS', { enumerable: !0, configurable: !0, writable: !0, value: null }),
                        Object.defineProperty(this, 'connectParams', { enumerable: !0, configurable: !0, writable: !0, value: {} }),
                        Object.defineProperty(this, 'redirectorResponse', { enumerable: !0, configurable: !0, writable: !0, value: null }),
                        (this.config = e.config),
                        (this.callbacks = e.callbacks),
                        (this.onRedirectorMessage = this.onRedirectorMessage.bind(this)),
                        (this.onRedirectorError = this.onRedirectorError.bind(this)),
                        (this.onRedirectorClose = this.onRedirectorClose.bind(this)),
                        (this.onHubMessage = this.onHubMessage.bind(this)),
                        (this.onHubError = this.onHubError.bind(this)),
                        (this.onHubOpen = this.onHubOpen.bind(this)),
                        (this.onHubClose = this.onHubClose.bind(this)));
                }
            }
        },
        80926: (e, t, i) => {
            (i.d(t, { HB: () => r.H, iv: () => o.i }),
                (function (e) {
                    ((e.PRODUCTION = 'ynison.music.yandex.ru'), (e.QA = 'qa.ynison.music.yandex.ru'));
                })(n || (n = {})));
            var n,
                o = i(93398),
                r = i(83097);
            (i(52735), i(94821));
        },
        83097: (e, t, i) => {
            var n;
            (i.d(t, { H: () => n }),
                (function (e) {
                    ((e.RECEIVE_MESSAGE = 'RECEIVE_MESSAGE'),
                        (e.NEW_CONNECTION_ATTEMPT = 'NEW_CONNECTION_ATTEMPT'),
                        (e.CONNECTED = 'CONNECTED'),
                        (e.CONNECTION_ERROR = 'CONNECTION_ERROR'),
                        (e.HUB_ERROR = 'HUB_ERROR'),
                        (e.HUB_MESSAGE_PARSING_ERROR = 'HUB_MESSAGE_PARSING_ERROR'),
                        (e.DISCONNECTED = 'DISCONNECTED'),
                        (e.MESSAGE_SENT = 'MESSAGE_SENT'),
                        (e.MESSAGE_LOST = 'MESSAGE_LOST'));
                })(n || (n = {})));
        },
        89622: (e, t, i) => {
            (i.d(t, {
                Xt: () => u.Xt,
                iv: () => _.iv,
                bq: () => u.bq,
                O5: () => n,
                si: () => u.si,
                az: () => u.az,
                lv: () => u.lv,
                XF: () => u.XF,
                Fz: () => u.Fz,
                Ye: () => u.Ye,
                p$: () => o,
                Jd: () => O,
                gv: () => T,
                qP: () => R,
                zT: () => N,
                F4: () => E,
                fD: () => d.fD,
            }),
                (function (e) {
                    ((e.UPDATED = 'UPDATED'), (e.PARSING_ERROR = 'PARSING_ERROR'));
                })(o || (o = {})));
            let n = 1;
            var o,
                r,
                s,
                a,
                c,
                l,
                u = i(55322),
                d = i(55138);
            function h(e) {
                let t = (0, d.fD)(e, 0);
                return {
                    player_state: {
                        player_queue: {
                            current_playable_index: -1,
                            entity_id: '',
                            entity_type: u.lv.VARIOUS,
                            playable_list: [],
                            options: { repeat_mode: u.Ye.NONE },
                            shuffle_optional: null,
                            entity_context: u.az.BASED_ON_ENTITY_BY_DEFAULT,
                            version: t,
                            from_optional: '',
                            initial_entity_optional: null,
                            adding_options_optional: null,
                            queue: null,
                        },
                        status: { duration_ms: 0, paused: !0, playback_speed: 1, progress_ms: 0, version: t },
                        player_queue_inject_optional: null,
                    },
                    devices: [],
                    active_device_id_optional: '',
                };
            }
            let E = (e, t) => Number((Math.round(e * t) / t).toFixed(4));
            var v = i(39499);
            function p() {
                let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
                    t = arguments.length > 1 ? arguments[1] : void 0,
                    i = arguments.length > 2 ? arguments[2] : void 0;
                return !!e || !t || !i || Number(t.timestamp_ms) < Number(i.timestamp_ms);
            }
            class f {
                on(e, t, i) {
                    let n = function (e, i) {
                        (this.trigger && this.trigger === (null == i ? void 0 : i.trigger)) || t(e);
                    };
                    return (
                        this.emitter.on(e, n, { trigger: i }),
                        () => {
                            this.emitter.off(e, n);
                        }
                    );
                }
                get currentState() {
                    return (0, d.h2)(this.state);
                }
                get remoteControllerDevice() {
                    return this.lastActiveRemoteControllerDevice || this.onlineRemoteControllerDevice;
                }
                get fullState() {
                    return (0, d.h2)({ state: this.state, prevState: this.prevState, diff: this.diff, remoteControllerDevice: this.remoteControllerDevice });
                }
                updateState(e) {
                    let t = [this.diffCalculators];
                    this.diff = {};
                    try {
                        let { isSetNewState: i = !0 } = e;
                        for (; t.length > 0;) {
                            let i = t.pop();
                            for (let n of Object.keys(i)) {
                                let o = i[n];
                                'function' == typeof o ? o(e) : t.push(o);
                            }
                        }
                        let n = Object.keys(this.diff);
                        if (i && n.length) {
                            let t = (0, d.h2)(this.state);
                            (n.forEach((i) => {
                                (i in e.newState || i in this.state) && (t[i] = e.newState[i]);
                            }),
                                (this.prevState = (0, d.h2)(this.state)),
                                (this.state = t));
                        }
                        this.updateLastRemoteControllerDevice();
                        let r = Object.assign(Object.assign({}, this.fullState), { options: e });
                        this.emitter.emit(o.UPDATED, r, { trigger: e.trigger });
                    } catch (t) {
                        let e = new v.t('YnisonStateController. Parsing error', { cause: (0, d.y0)(t) });
                        this.emitter.emit(o.PARSING_ERROR, { error: e });
                        return;
                    }
                }
                calculateActiveDeviceDiff(e) {
                    let {
                            newState: { active_device_id_optional: t },
                        } = e,
                        { active_device_id_optional: i } = this.state;
                    t !== i && (this.diff.active_device_id_optional = t);
                }
                calculateDevicesDiff(e) {
                    let { newState: t, skipVersionCompare: i = !1 } = e,
                        n = this.state.devices.find((e) => {
                            var t;
                            return (null == (t = e.info) ? void 0 : t.device_id) === this.options.deviceConfig.info.device_id;
                        }),
                        o = t.devices.find((e) => {
                            var t;
                            return (null == (t = e.info) ? void 0 : t.device_id) === this.options.deviceConfig.info.device_id;
                        }),
                        { isVolumeChanged: r, isNewVersion: s } = (function (e, t, i) {
                            if (!t || !i) return { isVolumeChanged: !1, isNewVersion: !1 };
                            let { volume_info: n } = t,
                                { volume_info: o } = i,
                                r = p(e, n.version, o.version),
                                s = E(n.volume, t.capabilities.volume_granularity);
                            return { isVolumeChanged: s !== E(o.volume, i.capabilities.volume_granularity), isNewVersion: r };
                        })(i, n, o);
                    r && s && o && (this.diff.deviceVolume = o.volume_info);
                    let { isAnyoneConnectionChanged: a, changedConnectionStatusDevice: c } = (function (e, t) {
                        for (let i of t) {
                            let t = e.find((e) => e.info.device_id === i.info.device_id);
                            if (!t || t.is_offline !== i.is_offline) return { isAnyoneConnectionChanged: !0, changedConnectionStatusDevice: i };
                        }
                        return { isAnyoneConnectionChanged: !1 };
                    })(this.state.devices, t.devices);
                    (c && (this.diff.changedConnectionStatusDevice = c), ((r && s) || a) && (this.diff.devices = t.devices));
                }
                calculateEntityIdDiff(e) {
                    let {
                            newState: {
                                player_state: { player_queue: t },
                            },
                            skipVersionCompare: i = !1,
                        } = e,
                        { entity_id: n, version: o } = t,
                        {
                            player_state: {
                                player_queue: { entity_id: r, version: s },
                            },
                        } = this.state;
                    p(i, s, o) &&
                        r !== n &&
                        (this.initPlayerState(!0, !1),
                        this.diff.player_state && this.diff.player_state.player_queue && (this.diff.player_state.player_queue.entity_id = n));
                }
                calculateEntityTypeDiff(e) {
                    let {
                            newState: {
                                player_state: {
                                    player_queue: { entity_type: t, version: i },
                                },
                            },
                            skipVersionCompare: n = !1,
                        } = e,
                        {
                            player_state: {
                                player_queue: { entity_type: o, version: r },
                            },
                        } = this.state;
                    p(n, r, i) &&
                        o !== t &&
                        (this.initPlayerState(!0, !1),
                        this.diff.player_state && this.diff.player_state.player_queue && (this.diff.player_state.player_queue.entity_type = t));
                }
                calculateCurrentPlayableIndexDiff(e) {
                    let {
                            newState: {
                                player_state: { player_queue: t },
                            },
                            skipVersionCompare: i = !1,
                        } = e,
                        { entity_id: n, current_playable_index: o, version: r } = t,
                        {
                            player_state: {
                                player_queue: { entity_id: s, current_playable_index: a, version: c },
                            },
                        } = this.state;
                    p(i, c, r) &&
                        s === n &&
                        a !== o &&
                        (this.initPlayerState(!0, !1),
                        this.diff.player_state && this.diff.player_state.player_queue && (this.diff.player_state.player_queue.current_playable_index = o));
                }
                calculatePlayableListDiff(e) {
                    let {
                            newState: {
                                player_state: { player_queue: t },
                            },
                            skipVersionCompare: i = !1,
                        } = e,
                        { playable_list: n, version: o } = t,
                        {
                            player_state: {
                                player_queue: { playable_list: r, version: s },
                            },
                        } = this.state,
                        a = p(i, s, o),
                        c = (function (e, t) {
                            var i, n;
                            if (e.length === t.length) {
                                let o = e.length;
                                for (let r = 0; r < o; r++)
                                    if (t[r] && (null == (i = e[r]) ? void 0 : i.playable_id) !== (null == (n = t[r]) ? void 0 : n.playable_id)) return !1;
                                return !0;
                            }
                            return !1;
                        })(r, n);
                    a &&
                        !c &&
                        (this.initPlayerState(!0, !1),
                        this.diff.player_state && this.diff.player_state.player_queue && (this.diff.player_state.player_queue.playable_list = n));
                }
                calculateShuffleDiff(e) {
                    let {
                            newState: {
                                player_state: {
                                    player_queue: { shuffle_optional: t, version: i },
                                },
                            },
                            skipVersionCompare: n = !1,
                        } = e,
                        {
                            player_state: {
                                player_queue: { shuffle_optional: o, version: r },
                            },
                        } = this.state,
                        s = p(n, r, i),
                        a = (function (e, t) {
                            if (!e && !t) return !0;
                            if (e && t && e.playable_indices.length === t.playable_indices.length) {
                                let i = !0;
                                for (let n = 0; n <= e.playable_indices.length; n++)
                                    if (e.playable_indices[n] !== t.playable_indices[n]) {
                                        i = !1;
                                        break;
                                    }
                                return i;
                            }
                            return !1;
                        })(o, t);
                    s &&
                        !a &&
                        (this.initPlayerState(!0, !1),
                        this.diff.player_state &&
                            this.diff.player_state.player_queue &&
                            (t
                                ? (this.diff.player_state.player_queue.shuffle_optional = t)
                                : (this.diff.player_state.player_queue.shuffle_optional = { playable_indices: [] })));
                }
                calculateRepeatDiff(e) {
                    let {
                            newState: {
                                player_state: {
                                    player_queue: { options: t, version: i },
                                },
                            },
                            skipVersionCompare: n = !1,
                        } = e,
                        { repeat_mode: o } = t,
                        {
                            player_state: {
                                player_queue: { options: r, version: s },
                            },
                        } = this.state,
                        { repeat_mode: a } = r;
                    p(n, s, i) &&
                        a !== o &&
                        (this.initPlayerState(!0, !1),
                        this.diff.player_state && this.diff.player_state.player_queue && (this.diff.player_state.player_queue.options = t));
                }
                calculateProgressMsDiff(e) {
                    var t, i;
                    let {
                            newState: {
                                player_state: { status: o },
                            },
                            skipVersionCompare: r = !1,
                        } = e,
                        { progress_ms: s, version: a } = o,
                        {
                            player_state: {
                                status: { progress_ms: c, version: l },
                            },
                        } = this.state,
                        u = p(r, l, a),
                        d = (t = Number(s)) !== (i = Number(c)) && (i < 1500 || Math.abs(t - i) > n);
                    u && d && (this.initPlayerState(!1, !0), this.diff.player_state && this.diff.player_state.status && (this.diff.player_state.status.progress_ms = s));
                }
                calculateSpeedDiff(e) {
                    let {
                            newState: {
                                player_state: {
                                    status: { playback_speed: t, version: i },
                                },
                            },
                            skipVersionCompare: n = !1,
                        } = e,
                        {
                            player_state: {
                                status: { playback_speed: o, version: r },
                            },
                        } = this.state;
                    p(n, r, i) &&
                        o !== t &&
                        (this.initPlayerState(!1, !0), this.diff.player_state && this.diff.player_state.status && (this.diff.player_state.status.playback_speed = t));
                }
                calculatePausedDiff(e) {
                    let {
                            newState: {
                                player_state: { status: t },
                            },
                            skipVersionCompare: i = !1,
                        } = e,
                        { paused: n, version: o } = t,
                        {
                            player_state: {
                                status: { paused: r, version: s },
                            },
                        } = this.state;
                    p(i, s, o) &&
                        r !== n &&
                        (this.initPlayerState(!1, !0), this.diff.player_state && this.diff.player_state.status && (this.diff.player_state.status.paused = n));
                }
                initPlayerState(e, t) {
                    (this.diff.player_state || (this.diff.player_state = {}),
                        e && !this.diff.player_state.player_queue && (this.diff.player_state.player_queue = {}),
                        t && !this.diff.player_state.status && (this.diff.player_state.status = {}));
                }
                getLastActiveRemoteControllerDevice() {
                    var e, t;
                    let i = this.options.deviceConfig.info.device_id,
                        n = this.state.active_device_id_optional,
                        o = this.state.devices.find((e) => {
                            var t;
                            return (null == (t = e.info) ? void 0 : t.device_id) === n;
                        }),
                        r = [this.state.player_state.player_queue.version, this.state.player_state.status.version];
                    (null == (e = null == o ? void 0 : o.volume_info) ? void 0 : e.version) &&
                        r.push(null == (t = null == o ? void 0 : o.volume_info) ? void 0 : t.version);
                    let s = r
                        .sort((e, t) => t.timestamp_ms - e.timestamp_ms)
                        .find((e) => {
                            var t;
                            if (e.device_id === i || 0 === e.timestamp_ms) return !1;
                            let n = this.state.devices.find((t) => {
                                var i, n;
                                return (
                                    (null == (i = t.info) ? void 0 : i.device_id) === e.device_id && (null == (n = t.capabilities) ? void 0 : n.can_be_remote_controller)
                                );
                            });
                            return !!(n && (null == (t = null == n ? void 0 : n.capabilities) ? void 0 : t.can_be_remote_controller));
                        });
                    if (s)
                        return this.state.devices.find((e) => {
                            var t;
                            return (null == (t = e.info) ? void 0 : t.device_id) === (null == s ? void 0 : s.device_id);
                        });
                }
                getOnlineRemoteControllerDevice() {
                    var e, t, i, n, o;
                    let r;
                    for (let s of this.state.devices)
                        if (!s.is_offline && (null == (e = s.capabilities) ? void 0 : e.can_be_remote_controller)) {
                            if (
                                this.lastActiveRemoteControllerDevice &&
                                (null == (t = s.info) ? void 0 : t.device_id) === (null == (i = this.lastActiveRemoteControllerDevice.info) ? void 0 : i.device_id)
                            )
                                return s;
                            (this.onlineRemoteControllerDevice &&
                                (null == (n = s.info) ? void 0 : n.device_id) === (null == (o = this.onlineRemoteControllerDevice.info) ? void 0 : o.device_id) &&
                                (r = s),
                                r || (r = s));
                        }
                    return r;
                }
                updateLastRemoteControllerDevice() {
                    let e = this.getLastActiveRemoteControllerDevice();
                    (e ? (this.onlineRemoteControllerDevice = void 0) : (this.onlineRemoteControllerDevice = this.getOnlineRemoteControllerDevice()),
                        (this.lastActiveRemoteControllerDevice = e));
                }
                constructor(e) {
                    (Object.defineProperty(this, 'state', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'prevState', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'diff', { enumerable: !0, configurable: !0, writable: !0, value: {} }),
                        Object.defineProperty(this, 'options', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'diffCalculators', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'lastActiveRemoteControllerDevice', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'onlineRemoteControllerDevice', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'emitter', { enumerable: !0, configurable: !0, writable: !0, value: new d.bk() }),
                        (this.options = e),
                        (this.state = h(e.deviceConfig.info.device_id)),
                        (this.prevState = h(e.deviceConfig.info.device_id)),
                        (this.diffCalculators = {
                            active_device_id_optional: this.calculateActiveDeviceDiff.bind(this),
                            devices: this.calculateDevicesDiff.bind(this),
                            player_state: {
                                player_queue: {
                                    entity_id: this.calculateEntityIdDiff.bind(this),
                                    entity_type: this.calculateEntityTypeDiff.bind(this),
                                    entity_context: () => {},
                                    current_playable_index: this.calculateCurrentPlayableIndexDiff.bind(this),
                                    playable_list: this.calculatePlayableListDiff.bind(this),
                                    options: { repeat_mode: this.calculateRepeatDiff.bind(this) },
                                    version: () => {},
                                    shuffle_optional: this.calculateShuffleDiff.bind(this),
                                    from_optional: () => {},
                                    initial_entity_optional: () => {},
                                    adding_options_optional: () => {},
                                    queue: () => {},
                                },
                                status: {
                                    progress_ms: this.calculateProgressMsDiff.bind(this),
                                    duration_ms: () => {},
                                    paused: this.calculatePausedDiff.bind(this),
                                    playback_speed: this.calculateSpeedDiff.bind(this),
                                    version: () => {},
                                },
                                player_queue_inject_optional: () => {},
                            },
                        }));
                }
            }
            var _ = i(80926),
                C = i(52735),
                S = i(94821);
            let b = function (e, t) {
                let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                return { player_state: t, device: e, is_currently_active: !!i.isActive, sync_state_from_eov_optional: null };
            };
            var g = i(37761);
            // for PulseSync: BEGIN persist and restore account-scoped local Ynison state
            function createLocalYnisonState(client) {
                let accountId = null;
                let serverStateReceived = false;
                let localFallback = false;
                let applyingLocalState = false;
                let restoreTimer = null;
                let saveTimer = null;
                let savedQueue = null;
                const getStorageKey = () => {
                    const userId = client.variables.puid;
                    if ((typeof userId !== 'string' && typeof userId !== 'number') || !String(userId).trim()) return null;
                    const id = String(userId);
                    accountId ??= id;
                    return accountId === id ? `pulsesync.ynison-state.v1:${id}` : null;
                };
                const positionKey = () => `pulsesync.ynison-position.v1:${accountId}`;
                const isNumber = (value) => (typeof value === 'number' || (typeof value === 'string' && value.trim())) && Number.isFinite(Number(value));
                const isPlaybackStatus = (status) =>
                    typeof status?.paused === 'boolean' &&
                    isNumber(status.progress_ms) &&
                    Number(status.progress_ms) >= 0 &&
                    isNumber(status.duration_ms) &&
                    Number(status.duration_ms) >= 0 &&
                    isNumber(status.playback_speed) &&
                    Number(status.playback_speed) > 0;
                const isPlayerState = (state) => {
                    const queue = state?.player_queue;
                    return Boolean(
                        Array.isArray(queue?.playable_list) &&
                        queue.playable_list.every((entry) => typeof entry?.playable_id === 'string') &&
                        Number.isInteger(queue.current_playable_index) &&
                        (queue.playable_list.length
                            ? queue.current_playable_index >= 0 && queue.current_playable_index < queue.playable_list.length
                            : queue.current_playable_index === -1) &&
                        typeof queue.entity_id === 'string' &&
                        typeof queue.entity_type === 'string' &&
                        typeof queue.options?.repeat_mode === 'string' &&
                        isPlaybackStatus(state.status),
                    );
                };
                const isInitialPlayer = (state) => {
                    const queue = state?.player_queue;
                    return (
                        queue?.current_playable_index === -1 &&
                        queue.entity_id === '' &&
                        queue.entity_type === u.lv.VARIOUS &&
                        Array.isArray(queue.playable_list) &&
                        !queue.playable_list.length &&
                        !queue.initial_entity_optional &&
                        !queue.adding_options_optional &&
                        !queue.queue &&
                        !state.player_queue_inject_optional
                    );
                };
                const save = () => {
                    clearTimeout(saveTimer);
                    saveTimer = null;
                    if (applyingLocalState) return;
                    try {
                        const local = client.stateController.getLocalPlaybackSnapshot?.();
                        if (!local?.canRestore) return;
                        const key = getStorageKey();
                        if (!key) {
                            if (accountId === null && local.queueInputs) saveTimer = setTimeout(save, 1000);
                            return;
                        }
                        // currentState clones the entire queue. The persistence path only reads the controller's state.
                        const state = client.stateController.state;
                        const remoteQueue = state.player_state.player_queue;
                        const version = remoteQueue.version;
                        const inputs = local?.queueInputs ?? [
                            version?.device_id ?? remoteQueue,
                            version?.version,
                            version?.timestamp_ms,
                            remoteQueue.playable_list.length,
                            remoteQueue.current_playable_index,
                            state.player_state.player_queue_inject_optional,
                        ];
                        const sameQueue =
                            (local?.queueInputs || !local || !('playerState' in local)) &&
                            savedQueue?.inputs.length === inputs.length &&
                            savedQueue.inputs.every((saved, index) =>
                                saved instanceof WeakRef ? inputs[index] !== undefined && saved.deref() === inputs[index] : saved === inputs[index],
                            );
                        const playerState = sameQueue ? null : (local?.playerState ?? state.player_state);
                        if (playerState && !isPlayerState(playerState)) return;
                        if (playerState && !playerState.player_queue.playable_list.length) {
                            savedQueue = null;
                            if (serverStateReceived || localFallback) {
                                window.localStorage.removeItem(key);
                                window.localStorage.removeItem(positionKey());
                            }
                            return;
                        }
                        const status = { ...(playerState?.status ?? local?.status ?? state.player_state.status) };
                        if (!isPlaybackStatus(status)) return;
                        const playback = window.sonataState;
                        const currentId = playback?.queueState?.currentEntity?.value?.entity?.data?.meta?.id;
                        const savedId = playerState
                            ? playerState.player_queue.playable_list[playerState.player_queue.current_playable_index]?.playable_id
                            : savedQueue.playableId;
                        const pending = playback?.queueState?.currentEntity?.value?.positionSec;
                        const position = status.paused && Number.isFinite(pending) ? pending : playback?.playerState?.progress?.value?.position;
                        if (currentId != null && String(currentId) === String(savedId) && Number.isFinite(position) && position >= 0)
                            status.progress_ms = Math.round(position * 1000);
                        const device = state.devices.find((device) => device.info?.device_id === client.deviceConfig.info.device_id);
                        const volume = local?.volume ?? playback?.playerState?.exponentVolume?.value ?? device?.volume_info?.volume ?? client.deviceConfig.defaultVolume;
                        const writeQueue = (fullState) => {
                            // The base is independently restorable if the app exits before the next checkpoint.
                            const queueId = crypto.randomUUID();
                            window.localStorage.setItem(key, JSON.stringify({ queueId, playerState: { ...fullState, status }, volume }));
                            const savedInputs = inputs.map((value) => (value !== null && typeof value === 'object' ? new WeakRef(value) : value));
                            savedQueue = { queueId, inputs: savedInputs, playableId: savedId };
                        };
                        if (playerState) {
                            writeQueue(playerState);
                        } else {
                            try {
                                window.localStorage.setItem(positionKey(), JSON.stringify({ queueId: savedQueue.queueId, status, volume }));
                            } catch (error) {
                                if (error.name !== 'QuotaExceededError') throw error;
                                writeQueue(local?.playerState ?? state.player_state);
                            }
                        }
                        if (!status.paused) saveTimer = setTimeout(save, 5000);
                    } catch (error) {
                        client.logger.error('[PulseSync] Failed to save local playback state', { error: (0, d.y0)(error) });
                    }
                };
                const restore = async () => {
                    clearTimeout(restoreTimer);
                    restoreTimer = null;
                    if (serverStateReceived || localFallback) return;
                    try {
                        const key = getStorageKey();
                        const local = client.stateController.getLocalPlaybackSnapshot?.();
                        if (!key || !local?.canRestore) {
                            restoreTimer = setTimeout(restore, 1000);
                            return;
                        }
                        localFallback = true;
                        const player = local.playerState;
                        if ((player && !isInitialPlayer(player)) || !isInitialPlayer(client.stateController.state.player_state)) return;
                        const cached = JSON.parse(window.localStorage.getItem(key));
                        if (!isPlayerState(cached?.playerState) || !cached.playerState.player_queue.playable_list.length) return;
                        if (cached.queueId) {
                            try {
                                const checkpoint = JSON.parse(window.localStorage.getItem(positionKey()));
                                if (checkpoint?.queueId === cached.queueId && isPlaybackStatus(checkpoint.status)) {
                                    cached.playerState.status = checkpoint.status;
                                    cached.volume = checkpoint.volume;
                                }
                            } catch {
                                // A damaged checkpoint still leaves the full queue and its initial position available.
                            }
                        }
                        const deviceId = client.deviceConfig.info.device_id;
                        const state = client.stateController.currentState;
                        state.player_state = cached.playerState;
                        state.player_state.status.paused = true;
                        state.player_state.status.version = (0, d.fD)(deviceId, 0);
                        applyingLocalState = true;
                        try {
                            client.stateController.updateState({
                                newState: state,
                                skipVersionCompare: true,
                                trigger: 'PulseSyncLocalRestore',
                                localVolume: typeof cached.volume === 'number' && cached.volume >= 0 && cached.volume <= 1 ? cached.volume : undefined,
                            });
                            await client.stateController.whenPlaybackSettled?.();
                        } finally {
                            // Native player events project the restored queue on the next timer tick.
                            setTimeout(() => {
                                applyingLocalState = false;
                                if (!saveTimer) saveTimer = setTimeout(save, 1000);
                            }, 0);
                        }
                    } catch (error) {
                        client.logger.error('[PulseSync] Failed to restore local playback state', { error: (0, d.y0)(error) });
                    }
                };
                client.stateController.on(o.UPDATED, (event) => {
                    if (event?.diff?.player_state?.player_queue) savedQueue = null;
                    if (!saveTimer) saveTimer = setTimeout(save, 1000);
                });
                window.addEventListener('storage', (event) => {
                    if (event.key === null || event.key === getStorageKey()) savedQueue = null;
                });
                client.connector.on(_.HB.CONNECTION_ERROR, restore);
                client.connector.on(_.HB.HUB_ERROR, restore);
                client.connector.on(_.HB.HUB_MESSAGE_PARSING_ERROR, restore);
                client.stateController.on(o.PARSING_ERROR, restore);
                client.connector.state.connectionState.onChange((state) => {
                    if (state === _.iv.DISCONNECTED) restore();
                });
                window.addEventListener('pagehide', save);
                window.addEventListener('beforeunload', save);
                clearTimeout(restoreTimer);
                restoreTimer = setTimeout(restore, 5000);
                const acceptServerState = () => {
                    serverStateReceived = true;
                    clearTimeout(restoreTimer);
                    restoreTimer = null;
                };
                return {
                    get awaitingServerState() {
                        return localFallback && !serverStateReceived;
                    },
                    get applyingLocalState() {
                        return applyingLocalState;
                    },
                    onInitialState: restore,
                    isInitialState(state, isFullStateResponse) {
                        return (!serverStateReceived || isFullStateResponse) && Array.isArray(state?.devices) && isInitialPlayer(state.player_state);
                    },
                    isFirstServerPlayer(state) {
                        return !serverStateReceived && Array.isArray(state?.devices) && isPlayerState(state.player_state) && !isInitialPlayer(state.player_state);
                    },
                    onConnectionDisabled() {
                        if (serverStateReceived || localFallback) return;
                        restore();
                    },
                    onServerState(state) {
                        if (!isPlayerState(state?.player_state) || !Array.isArray(state.devices)) return;
                        acceptServerState();
                    },
                    onV2ServerState(data) {
                        const state = data?.player_state?.state;
                        const queue = state?.queue;
                        if (
                            !Array.isArray(data?.devices) ||
                            !data.devices.every((device) => device && typeof device === 'object' && !Array.isArray(device) && Object.keys(device).length) ||
                            !isPlaybackStatus(state?.playing_status) ||
                            !queue ||
                            queue.empty_queue
                        )
                            return false;
                        const wave = queue.wave_queue;
                        if (wave) {
                            const { playable_list: list, current_playable_index: index, live_playable_index: liveIndex } = wave;
                            if (!Array.isArray(list) || !Number.isInteger(index) || index < 0 || index >= list.length) return false;
                            if (!list.every((entry) => typeof entry?.track?.id === 'string' && entry.track.id.trim())) return false;
                            if (wave.wave_entity && (!Number.isInteger(liveIndex) || liveIndex < index || liveIndex >= list.length)) return false;
                        } else if (queue.generative_queue) {
                            const id = queue.generative_queue.id;
                            if (typeof id !== 'string' || !id.trim()) return false;
                        } else {
                            const fallback = queue.fm_radio_queue ?? queue.video_wave_queue;
                            if (!fallback || typeof fallback !== 'object' || Array.isArray(fallback) || !Object.keys(fallback).length) return false;
                        }
                        acceptServerState();
                        return true;
                    },
                };
            }
            // for PulseSync: END persist and restore account-scoped local Ynison state

            class O {
                // for PulseSync: BEGIN expose the Ynison connector and state to the mod runtime
                bindListeningBridge({ ownedByOtherDevice, interceptActivity }) {
                    const bridge = { connector: this.connector, state: this.stateController, ownedByOtherDevice, interceptActivity };
                    window.ynison = bridge;
                    return () => {
                        if (window.ynison === bridge) delete window.ynison;
                    };
                }
                // for PulseSync: END expose the Ynison connector and state to the mod runtime
                get isActive() {
                    let e = this.stateController.currentState.active_device_id_optional;
                    return !!(e && e === this.deviceConfig.info.device_id);
                }
                get isSpectator() {
                    return ((e) => {
                        let { connectionType: t, isShadow: i } = e;
                        return void 0 !== t ? t === u.Xt.SPECTATOR : !!i;
                    })(this.variables);
                }
                get isShadow() {
                    return this.isSpectator;
                }
                registerMetrics() {
                    (this.connector.on(_.HB.NEW_CONNECTION_ATTEMPT, this.metricsController.onNewConnectionAttempt.bind(this.metricsController)),
                        this.connector.on(_.HB.CONNECTED, this.metricsController.onConnected.bind(this.metricsController)),
                        this.connector.on(_.HB.CONNECTION_ERROR, this.metricsController.onConnectionError.bind(this.metricsController)),
                        this.connector.on(_.HB.HUB_ERROR, this.metricsController.onHubError.bind(this.metricsController)),
                        this.connector.on(_.HB.HUB_MESSAGE_PARSING_ERROR, this.metricsController.onHubMessageParsingError.bind(this.metricsController)),
                        this.connector.on(_.HB.DISCONNECTED, this.metricsController.onDisconnected.bind(this.metricsController)),
                        this.connector.on(_.HB.MESSAGE_SENT, this.metricsController.onMessageSent.bind(this.metricsController)),
                        this.connector.on(_.HB.MESSAGE_LOST, this.metricsController.onMessageLost.bind(this.metricsController)),
                        this.stateController.on(o.PARSING_ERROR, this.metricsController.onYnisonStateParsingError.bind(this.metricsController)));
                }
                // for PulseSync: BEGIN coordinate server state with local Ynison restoration
                onMessageReceived(e) {
                    // for PulseSync: BEGIN forward state changes from other Ynison devices to the desktop bridge
                    const sourceDeviceId = e.rawData?.player_state?.status?.version?.device_id;
                    if (sourceDeviceId && sourceDeviceId !== this.deviceConfig.info.device_id) {
                        window.musicDesktop?.pulsesync?.player?.reportYnisonState?.({ rawData: e.rawData });
                    }
                    // for PulseSync: END forward state changes from other Ynison devices to the desktop bridge
                    let t = this.getMessageContext(e);
                    this.updateFullStateCompletion(t);
                    if (this.localState?.isInitialState(e.rawData, t.isCurrentUpdateFullStateMessage)) {
                        // Startup device notifications can repeat the empty handshake player under different request IDs.
                        this.stateController.updateState(this.createActiveDeviceStateUpdate(this.overrideIncomingDeviceVolume(e.rawData)));
                        this.localState.onInitialState();
                        return;
                    }
                    if (this.isUpdateFullStateCompleted && !t.isCurrentUpdateFullStateMessage && this.localState?.isFirstServerPlayer(e.rawData))
                        t.isCurrentUpdateFullStateMessage = true;
                    if (!this.shouldIgnoreMessage(t)) {
                        let i = this.processMessageState(e, t);
                        if (this.localState?.awaitingServerState && t.isCurrentUpdateFullStateMessage) i.skipVersionCompare = true;
                        this.stateController.updateState(Object.assign(Object.assign({}, i), { isStateForRestore: t.isCurrentUpdateFullStateMessage }));
                    }
                    if (this.isUpdateFullStateCompleted) this.localState?.onServerState(e.rawData);
                }
                getMessageContext(e) {
                    return {
                        isCurrentUpdateFullStateMessage: this.updateFullStateMessageRid != null && e.rawData.rid === this.updateFullStateMessageRid,
                        deviceTransition: this.getDeviceStateTransition(e),
                    };
                }
                // for PulseSync: END coordinate server state with local Ynison restoration

                getDeviceStateTransition(e) {
                    let t = e.rawData.active_device_id_optional === this.deviceConfig.info.device_id,
                        i = e.rawData.active_device_id_optional !== this.stateController.currentState.active_device_id_optional;
                    return {
                        willBecomeActive: !this.isActive && t,
                        willBecomePassive: this.isActive && !t,
                        willStayPassive: !this.isActive && !t,
                        isAnotherActiveDeviceUpdated: !this.isActive && !t && i,
                    };
                }
                shouldIgnoreMessage(e) {
                    return !e.deviceTransition.isAnotherActiveDeviceUpdated && this.shouldIgnorePlayerStateUpdate(e);
                }
                shouldIgnorePlayerStateUpdate(e) {
                    return (
                        !this.isUpdateFullStateCompleted ||
                        (e.isCurrentUpdateFullStateMessage
                            ? !1 === this.stateController.currentState.player_state.status.paused
                            : this.isSpectator || e.deviceTransition.willStayPassive)
                    );
                }
                processMessageState(e, t) {
                    let i = e.rawData;
                    return (this.isActive || (i = this.overrideIncomingDeviceVolume(i)), this.shouldIgnorePlayerStateUpdate(t))
                        ? this.createActiveDeviceStateUpdate(i)
                        : this.shouldOverridePauseState(t)
                          ? this.createPausedStateUpdate(i)
                          : { newState: i, trigger: 'WSConnector' };
                }
                updateFullStateCompletion(e) {
                    this.isUpdateFullStateCompleted = this.isUpdateFullStateCompleted || e.isCurrentUpdateFullStateMessage;
                }
                shouldOverridePauseState(e) {
                    return (e.isCurrentUpdateFullStateMessage && e.deviceTransition.willStayPassive) || e.deviceTransition.willBecomePassive;
                }
                createPausedStateUpdate(e) {
                    let t = (0, d.h2)(e);
                    return (
                        (t.player_state.status.paused = !0),
                        (t.player_state.status.version = (0, d.fD)(this.deviceConfig.info.device_id, 0)),
                        { newState: t, skipVersionCompare: !0, trigger: 'WSConnector' }
                    );
                }
                overrideIncomingDeviceVolume(e) {
                    var t, i, n, o, r;
                    let s = (0, d.h2)(e),
                        a = this.stateController.currentState,
                        c = s.devices.find((e) => {
                            var t;
                            return (null == (t = e.info) ? void 0 : t.device_id) === this.deviceConfig.info.device_id;
                        }),
                        l = a.devices.find((e) => {
                            var t;
                            return (null == (t = e.info) ? void 0 : t.device_id) === this.deviceConfig.info.device_id;
                        });
                    if (c) {
                        let e = {
                            volume:
                                null != (n = null != (i = null == (t = null == l ? void 0 : l.volume_info) ? void 0 : t.volume) ? i : this.deviceConfig.defaultVolume)
                                    ? n
                                    : d.Hz,
                            version: null != (r = null == (o = null == l ? void 0 : l.volume_info) ? void 0 : o.version) ? r : null,
                        };
                        ((c.volume = e.volume), (c.volume_info = e));
                    }
                    return s;
                }
                createActiveDeviceStateUpdate(e) {
                    let t = (0, d.h2)(e);
                    return (
                        (t.player_state = (0, d.h2)(this.stateController.currentState.player_state)), { newState: t, skipVersionCompare: !0, trigger: 'WSConnector' }
                    );
                }
                processOutgoingPlayerState(e) {
                    return Object.assign(Object.assign({}, e), { status: this.processOutgoingPlayerStatus(e.status) });
                }
                processOutgoingPlayerStatus(e) {
                    // for PulseSync: BEGIN bound outgoing Ynison progress and preserve passive playback
                    const duration = Number.isFinite(Number(e.duration_ms)) ? Math.max(0, Math.round(Number(e.duration_ms))) : 0;
                    const progress = Number.isFinite(Number(e.progress_ms)) ? Math.max(0, Math.round(Number(e.progress_ms))) : 0;
                    return Object.assign({}, e, {
                        duration_ms: duration,
                        progress_ms: Math.min(duration, progress),
                        ...(this.isSpectator || !this.isActive ? { paused: !0 } : {}),
                    });
                    // for PulseSync: END bound outgoing Ynison progress and preserve passive playback
                }
                createOutgoingDeviceData() {
                    var e, t;
                    let i = this.stateController.currentState.devices.find((e) => {
                        var t;
                        return (null == (t = e.info) ? void 0 : t.device_id) === this.deviceConfig.info.device_id;
                    });
                    return ((e, t, i) => {
                        var n, o, r;
                        let s = {
                            volume: null != (n = t.value) ? n : d.Hz,
                            capabilities: { can_be_player: !0, can_be_remote_controller: !1, volume_granularity: null != (o = t.granularity) ? o : d.yV },
                            info: e,
                            volume_info: { volume: null != (r = t.value) ? r : d.Hz, version: null },
                        };
                        return void 0 !== i.connectionType
                            ? Object.assign(Object.assign({}, s), { connection_type: i.connectionType })
                            : Object.assign(Object.assign({}, s), { is_shadow: !!i.isShadow });
                    })(
                        this.deviceConfig.info,
                        {
                            value: null != (t = null == (e = null == i ? void 0 : i.volume_info) ? void 0 : e.volume) ? t : this.deviceConfig.defaultVolume,
                            granularity: this.deviceConfig.volumeGranularity,
                        },
                        { connectionType: this.variables.connectionType, isShadow: this.variables.isShadow },
                    );
                }
                onStateChanged(e) {
                    // for PulseSync: BEGIN keep local restore and its paused playback updates off the network
                    if (e.options?.trigger === 'PulseSyncLocalRestore' || this.localState?.applyingLocalState) return;
                    // for PulseSync: END keep local restore and its paused playback updates off the network
                    let t = !!(this.stateController.currentState.active_device_id_optional && !this.isActive);
                    if (this.isUpdateFullStateCompleted && !t) {
                        var i, n;
                        ((i = e.diff).player_state && i.player_state.player_queue
                            ? this.connector.updatePlayerState({ player_state: this.processOutgoingPlayerState(e.state.player_state) })
                            : (n = e.diff).player_state &&
                              n.player_state.status &&
                              this.connector.updatePlayingStatus({ playing_status: this.processOutgoingPlayerStatus(e.state.player_state.status) }),
                            e.diff.deviceVolume &&
                                this.isActive &&
                                this.connector.updateVolumeInfo({ device_id: this.deviceConfig.info.device_id, volume_info: e.diff.deviceVolume }));
                    }
                }
                // for PulseSync: BEGIN keep remote state isolated while local restoration is pending
                onConnected() {
                    this.updateFullStateMessageRid = this.connector.updateFullState(
                        b(
                            this.createOutgoingDeviceData(),
                            this.processOutgoingPlayerState(
                                this.localState?.awaitingServerState ? h(this.deviceConfig.info.device_id).player_state : this.stateController.currentState.player_state,
                            ),
                        ),
                    );
                }
                // for PulseSync: END keep remote state isolated while local restoration is pending

                onDisconnected() {
                    ((this.isUpdateFullStateCompleted = !1), (this.updateFullStateMessageRid = null));
                }
                interceptActivity() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : u.sO.INTERCEPT_EAGER;
                    this.connector.updatePlayerState({ player_state: this.stateController.currentState.player_state }, { activity_interception_type: e });
                    let t = this.stateController.currentState;
                    ((t.active_device_id_optional = this.deviceConfig.info.device_id), this.stateController.updateState({ newState: t, trigger: 'WSConnector' }));
                }
                becomePassive() {
                    this.connector.updateActiveDevice({ device_id_optional: null });
                    let e = this.stateController.currentState;
                    ((e.active_device_id_optional = null),
                        (e.player_state.status.paused = !0),
                        (e.player_state.status.version = (0, d.fD)(this.deviceConfig.info.device_id)),
                        this.stateController.updateState({ newState: e, trigger: 'WSConnector' }));
                }
                updateVariables(e) {
                    Object.assign(this.variables, e);
                }
                updateDeviceInfo(e) {
                    Object.assign(this.deviceConfig.info, e);
                }
                constructor(e) {
                    (Object.defineProperty(this, 'stateController', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'connector', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'metricsController', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'deviceConfig', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'logger', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'variables', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'updateFullStateMessageRid', { enumerable: !0, configurable: !0, writable: !0, value: null }),
                        Object.defineProperty(this, 'isUpdateFullStateCompleted', { enumerable: !0, configurable: !0, writable: !0, value: !1 }),
                        (this.deviceConfig = e.deviceConfig),
                        (this.variables = e.variables),
                        (this.logger = e.logger));
                    let t = (0, g.c)();
                    this.stateController = new f({ deviceConfig: this.deviceConfig });
                    let i = !0 === e.variables.newConnector ? S.P : C.K;
                    this.connector = new i({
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
                    });
                    let n = () => this.isActive,
                        r = () => this.isSpectator;
                    ((this.metricsController = new T({
                        transports: e.metricsTransport,
                        sessionId: t,
                        variables: {
                            get puid() {
                                return e.variables.puid;
                            },
                            get isSpectator() {
                                return r();
                            },
                            get isActive() {
                                return n();
                            },
                            get enableDebugMode() {
                                return e.variables.enableDebugMode;
                            },
                        },
                    })),
                        this.registerMetrics(),
                        this.connector.on(_.HB.RECEIVE_MESSAGE, this.onMessageReceived.bind(this)),
                        this.stateController.on(o.UPDATED, this.onStateChanged.bind(this), 'WSConnector'),
                        this.connector.state.connectionState.onChange((e) => {
                            switch (e) {
                                case _.iv.CONNECTED:
                                    this.onConnected();
                                    break;
                                case _.iv.DISCONNECTED:
                                    this.onDisconnected();
                            }
                        }),
                        this.connector.on(_.HB.CONNECTION_ERROR, (e) => {
                            this.logger.error('[Ynison] Connection error: '.concat(e.error.message), Object.assign({}, e));
                        }),
                        this.connector.on(_.HB.HUB_MESSAGE_PARSING_ERROR, (e) => {
                            this.logger.error('[Ynison] Hub message error: '.concat(e.error.message), Object.assign({}, e));
                        }),
                        this.connector.on(_.HB.HUB_ERROR, (e) => {
                            this.logger.error('[Ynison] Hub error: '.concat(e.error.message), Object.assign({}, e));
                        }));
                    // for PulseSync: BEGIN initialize the local Ynison state lifecycle
                    this.localState = createLocalYnisonState(this);
                    // for PulseSync: END initialize the local Ynison state lifecycle
                }
            }
            class R {
                send(e) {
                    var t, i, n, o;
                    return (
                        (t = this),
                        (i = void 0),
                        (n = void 0),
                        (o = function* () {
                            return this.transport.send(e, { service: 'Ynison' });
                        }),
                        new (n || (n = Promise))(function (e, r) {
                            function s(e) {
                                try {
                                    c(o.next(e));
                                } catch (e) {
                                    r(e);
                                }
                            }
                            function a(e) {
                                try {
                                    c(o.throw(e));
                                } catch (e) {
                                    r(e);
                                }
                            }
                            function c(t) {
                                var i;
                                t.done
                                    ? e(t.value)
                                    : ((i = t.value) instanceof n
                                          ? i
                                          : new n(function (e) {
                                                e(i);
                                            })
                                      ).then(s, a);
                            }
                            c((o = o.apply(t, i || [])).next());
                        })
                    );
                }
                constructor(e) {
                    Object.defineProperty(this, 'transport', { enumerable: !0, configurable: !0, writable: !0, value: e });
                }
            }
            class N {
                send(e) {
                    var t, i, n, o;
                    return (
                        (t = this),
                        (i = void 0),
                        (n = void 0),
                        (o = function* () {
                            return this.transport.send(e, { topLevelParameter: 'tech-metrics' });
                        }),
                        new (n || (n = Promise))(function (e, r) {
                            function s(e) {
                                try {
                                    c(o.next(e));
                                } catch (e) {
                                    r(e);
                                }
                            }
                            function a(e) {
                                try {
                                    c(o.throw(e));
                                } catch (e) {
                                    r(e);
                                }
                            }
                            function c(t) {
                                var i;
                                t.done
                                    ? e(t.value)
                                    : ((i = t.value) instanceof n
                                          ? i
                                          : new n(function (e) {
                                                e(i);
                                            })
                                      ).then(s, a);
                            }
                            c((o = o.apply(t, i || [])).next());
                        })
                    );
                }
                constructor(e) {
                    Object.defineProperty(this, 'transport', { enumerable: !0, configurable: !0, writable: !0, value: e });
                }
            }
            (!(function (e) {
                ((e.YNISON_START = 'YNISON_START'),
                    (e.YNISON_CONNECTED = 'YNISON_CONNECTED'),
                    (e.YNISON_CONNECTING_ERROR = 'YNISON_CONNECTING_ERROR'),
                    (e.YNISON_CLIENT_DISCONNECTED = 'YNISON_CLIENT_DISCONNECTED'),
                    (e.YNISON_EVENT_SENDED = 'YNISON_EVENT_SENDED'),
                    (e.YNISON_EVENT_LOST = 'YNISON_EVENT_LOST'),
                    (e.YNISON_CHANNEL_ERROR = 'YNISON_CHANNEL_ERROR'),
                    (e.YNISON_STATE_ERROR = 'YNISON_STATE_ERROR'));
            })(r || (r = {})),
                (function (e) {
                    ((e.ACTIVE = 'active'), (e.PASSIVE = 'passive'), (e.SHADOW = 'shadow'));
                })(s || (s = {})),
                (function (e) {
                    ((e.MOBILE = 'mobile'), (e.WIFI = 'wifi'), (e.UNKNOWN = 'unknown'));
                })(a || (a = {})),
                (function (e) {
                    ((e.WS = 'other'), (e.IO = 'io'), (e.SERVER = 'server'), (e.OTHER = 'other'));
                })(c || (c = {})),
                (function (e) {
                    ((e.REDIRECTOR = 'redirector'), (e.HUB = 'hub'));
                })(l || (l = {})));
            var m = i(35440),
                y = i(24345);
            let I = [
                'update_full_state',
                'update_active_device',
                'update_playing_status',
                'update_player_state',
                'update_player_queue_inject',
                'update_session_params',
                'update_volume_info',
            ];
            class T {
                onYnisonStateParsingError(e) {
                    this.sendEvent({
                        name: r.YNISON_STATE_ERROR,
                        data: Object.assign(Object.assign({}, this.getBaseEventPayload()), { errorType: c.OTHER, errorDescription: e.error.message }),
                    });
                }
                onNewConnectionAttempt() {
                    ((this.state.connectionStartTimestamp = Date.now()), this.sendEvent({ name: r.YNISON_START, data: this.getBaseEventPayload() }));
                }
                onConnected() {
                    let e = 0;
                    (this.state.connectionStartTimestamp && ((e = Date.now() - this.state.connectionStartTimestamp), delete this.state.connectionStartTimestamp),
                        this.sendEvent({ name: r.YNISON_CONNECTED, data: Object.assign(Object.assign({}, this.getBaseEventPayload()), { time: e }) }));
                }
                onConnectionError(e) {
                    switch (e.destination) {
                        case y.t.REDIRECTOR:
                            this.onRedirectorConnectionError(e);
                            break;
                        case y.t.HUB:
                            this.onHubConnectionError(e);
                    }
                }
                onRedirectorConnectionError(e) {
                    var t;
                    let i = e.error.data.redirectorResponse.http_code,
                        n = e.error.message,
                        o = null != (t = e.error.data.redirectorResponse.message) ? t : '',
                        s = c.OTHER;
                    (void 0 !== i && (s = c.WS),
                        this.sendEvent({
                            name: r.YNISON_CONNECTING_ERROR,
                            data: Object.assign(Object.assign({}, this.getBaseEventPayload()), {
                                destination: l.REDIRECTOR,
                                errorType: s,
                                code: i,
                                errorDescription: ''.concat(n, ' ').concat(o),
                            }),
                        }));
                }
                onHubConnectionError(e) {
                    if (e.error.data.connectingState === _.iv.CONNECTING)
                        return void this.sendEvent({
                            name: r.YNISON_CONNECTING_ERROR,
                            data: Object.assign(Object.assign({}, this.getBaseEventPayload()), {
                                destination: l.HUB,
                                errorType: c.WS,
                                errorDescription: e.error.message,
                            }),
                        });
                    this.sendEvent({
                        name: r.YNISON_CHANNEL_ERROR,
                        data: Object.assign(Object.assign({}, this.getBaseEventPayload()), { errorType: c.WS, errorDescription: e.error.message }),
                    });
                }
                onHubError(e) {
                    var t;
                    let i = e.error.data.hubResponse.http_code,
                        n = e.error.message,
                        o = null != (t = e.error.data.hubResponse.message) ? t : '';
                    this.sendEvent({
                        name: r.YNISON_CHANNEL_ERROR,
                        data: Object.assign(Object.assign({}, this.getBaseEventPayload()), { errorType: c.WS, code: i, errorDescription: ''.concat(n, ' ').concat(o) }),
                    });
                }
                onHubMessageParsingError(e) {
                    this.sendEvent({
                        name: r.YNISON_STATE_ERROR,
                        data: Object.assign(Object.assign({}, this.getBaseEventPayload()), { errorType: c.OTHER, errorDescription: e.error.message }),
                    });
                }
                onDisconnected(e) {
                    switch (e.trigger) {
                        case m.d.CLIENT:
                            return this.onDisconnectedByClient(e.event);
                        case m.d.SERVER:
                            return this.onDisconnectedByServer(e.event);
                    }
                }
                onDisconnectedByServer(e) {
                    this.sendEvent({
                        name: r.YNISON_CHANNEL_ERROR,
                        data: Object.assign(Object.assign({}, this.getBaseEventPayload()), { errorType: c.SERVER, code: e.code, errorDescription: e.reason }),
                    });
                }
                onDisconnectedByClient(e) {
                    this.sendEvent({ name: r.YNISON_CLIENT_DISCONNECTED, data: Object.assign(Object.assign({}, this.getBaseEventPayload()), { reason: e.reason }) });
                }
                onMessageSent(e) {
                    let t = this.getMessageType(e);
                    t && this.sendEvent({ name: r.YNISON_EVENT_SENDED, data: Object.assign(Object.assign({}, this.getBaseEventPayload()), { type: t }) });
                }
                onMessageLost(e) {
                    let t = this.getMessageType(e);
                    t && this.sendEvent({ name: r.YNISON_EVENT_LOST, data: Object.assign(Object.assign({}, this.getBaseEventPayload()), { type: t }) });
                }
                getMessageType(e) {
                    return Object.keys(e).find((e) => I.includes(e));
                }
                getBaseEventPayload() {
                    let e = s.PASSIVE;
                    return (
                        this.variables.isSpectator ? (e = s.SHADOW) : this.variables.isActive && (e = s.ACTIVE),
                        { uuid: this.state.uuid, puid: String(this.variables.puid), mode: e, connectionType: a.UNKNOWN }
                    );
                }
                logEvent(e) {
                    let { event: t, eventName: i } = e;
                    this.variables.enableDebugMode &&
                        (t
                            ? (console.group(''.concat(null != i ? i : 'Untitled Log Metrics Event Info')),
                              console.table(t.data),
                              console.group('Raw event'),
                              console.dir(t),
                              console.groupEnd(),
                              console.groupEnd())
                            : console.error('Event in logEvent method not provided'));
                }
                sendEvent(e) {
                    (this.logEvent({ event: e, eventName: e.name }),
                        this.transports.forEach((t) => {
                            t.send(e);
                        }));
                }
                constructor(e) {
                    (Object.defineProperty(this, 'transports', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'state', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'variables', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        (this.transports = e.transports),
                        (this.variables = e.variables),
                        (this.state = { uuid: e.sessionId }));
                }
            }
        },
        93398: (e, t, i) => {
            var n;
            (i.d(t, { i: () => n }),
                (function (e) {
                    ((e.CONNECTING = 'CONNECTING'),
                        (e.CONNECTED = 'CONNECTED'),
                        (e.DISCONNECTED = 'DISCONNECTED'),
                        (e.WAITING_FOR_RECONNECT = 'WAITING_FOR_RECONNECT'),
                        (e.READY_TO_RECONNECT = 'READY_TO_RECONNECT'));
                })(n || (n = {})));
        },
        93581: (e, t, i) => {
            i.d(t, { P: () => r });
            var n = i(39499),
                o = function (e, t) {
                    var i = {};
                    for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && 0 > t.indexOf(n) && (i[n] = e[n]);
                    if (null != e && 'function' == typeof Object.getOwnPropertySymbols)
                        for (var o = 0, n = Object.getOwnPropertySymbols(e); o < n.length; o++)
                            0 > t.indexOf(n[o]) && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (i[n[o]] = e[n[o]]);
                    return i;
                };
            class r extends n.t {
                constructor(e, t = {}) {
                    var { code: i = 'E_REDIRECTOR_EXCEPTION' } = t;
                    (super(e, Object.assign({ code: i }, o(t, ['code']))),
                        Object.defineProperty(this, 'name', { enumerable: !0, configurable: !0, writable: !0, value: 'RedirectorException' }),
                        Object.setPrototypeOf(this, r.prototype));
                }
            }
        },
        94449: (e, t, i) => {
            i.d(t, { n: () => o });
            var n = i(82141);
            class o {
                constructor(e) {
                    (Object.defineProperty(this, 'redirectorResponse', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'connectionState', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        (this.redirectorResponse = new n.cJ(e.redirectorResponse)),
                        (this.connectionState = new n.cJ(e.connectionState)));
                }
            }
        },
        94821: (e, t, i) => {
            i.d(t, { P: () => h });
            var n = i(93398),
                o = i(83097),
                r = i(35440),
                s = i(24345),
                a = i(94449),
                c = i(55138),
                l = i(39216),
                u = i(71125),
                d = i(77928);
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
                    return (0, c.h2)(this.connectorConfig);
                }
                updateFullState(e, t) {
                    let i = Object.assign({}, e),
                        { request: n, rid: o } = (0, l.I)({ update_full_state: i }, Object.assign({ player_action_timestamp_ms: 0 }, t));
                    return (this.sendRequest(n), this.historyController.onMessageSent(o, { ignoreResponse: !1 }), o);
                }
                updatePlayingStatus(e, t) {
                    let i = Object.assign({}, e),
                        { request: n, rid: o } = (0, l.I)({ update_playing_status: i }, t);
                    return (this.sendRequest(n), this.historyController.onMessageSent(o, { ignoreResponse: !0 }), o);
                }
                updateActiveDevice(e, t) {
                    let { request: i, rid: n } = (0, l.I)({ update_active_device: e }, t);
                    return (this.sendRequest(i), this.historyController.onMessageSent(n, { ignoreResponse: !0 }), n);
                }
                updateSessionParams(e, t) {
                    let { request: i, rid: n } = (0, l.I)({ update_session_params: e }, t);
                    return (this.sendRequest(i), this.historyController.onMessageSent(n, { ignoreResponse: !0 }), n);
                }
                updatePlayerState(e, t) {
                    let i = Object.assign({}, e),
                        { request: n, rid: o } = (0, l.I)({ update_player_state: i }, t);
                    return (this.sendRequest(n), this.historyController.onMessageSent(o, { ignoreResponse: !0 }), o);
                }
                updateVolumeInfo(e, t) {
                    let i = Object.assign({}, e),
                        { request: n, rid: o } = (0, l.I)({ update_volume_info: i }, t);
                    return (this.sendRequest(n), this.historyController.onMessageSent(o, { ignoreResponse: !0 }), o);
                }
                connect(e) {
                    let { oauth: t, multiAuthUserId: i } = e;
                    (void 0 !== t && (this.connectorConfig.oauth = t),
                        void 0 !== i && (this.connectorConfig.multiAuthUserId = i),
                        this.socketController.connect({ oauth: this.connectorConfig.oauth, multiAuthUserId: this.connectorConfig.multiAuthUserId }));
                }
                disconnect(e) {
                    this.socketController.disconnect(e);
                }
                sendRequest(e) {
                    this.socketController.send(JSON.stringify(e)) ? this.emitter.emit(o.H.MESSAGE_SENT, e) : this.emitter.emit(o.H.MESSAGE_LOST, e);
                }
                constructor(e) {
                    (Object.defineProperty(this, 'connectorConfig', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'socketController', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'historyController', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                        Object.defineProperty(this, 'emitter', { enumerable: !0, configurable: !0, writable: !0, value: new c.bk() }),
                        Object.defineProperty(this, 'state', {
                            enumerable: !0,
                            configurable: !0,
                            writable: !0,
                            value: new a.n({ redirectorResponse: null, connectionState: n.i.DISCONNECTED }),
                        }),
                        (this.connectorConfig = e.config),
                        (this.historyController = new u.Z({ limit: this.connectorConfig.historyLimit })),
                        (this.socketController = new d.C({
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
                                    this.emitter.emit(o.H.NEW_CONNECTION_ATTEMPT, {});
                                },
                                onRedirectorResponse: (e) => {
                                    this.state.redirectorResponse.value = e;
                                },
                                onConnected: () => {
                                    this.emitter.emit(o.H.CONNECTED, {});
                                },
                                onDisconnected: (e, t) => {
                                    (this.historyController.clear(), this.emitter.emit(o.H.DISCONNECTED, { trigger: t ? r.d.CLIENT : r.d.SERVER, event: e }));
                                },
                                onRedirectorError: (e, t) => {
                                    this.emitter.emit(o.H.CONNECTION_ERROR, { destination: s.t.REDIRECTOR, error: e, shouldReconnect: t });
                                },
                                onHubConnectionError: (e, t) => {
                                    this.emitter.emit(o.H.CONNECTION_ERROR, { destination: s.t.HUB, error: e, shouldReconnect: t });
                                },
                                onHubError: (e, t) => {
                                    this.emitter.emit(o.H.HUB_ERROR, { error: e, shouldReconnect: t });
                                },
                                onMessageParsingError: (e) => {
                                    this.emitter.emit(o.H.HUB_MESSAGE_PARSING_ERROR, { error: e });
                                },
                                onMessage: (e) => {
                                    this.historyController.shouldIgnoreIncomingMessage(e.rid) || this.emitter.emit(o.H.RECEIVE_MESSAGE, { rawData: e });
                                },
                            },
                        })));
                }
            }
        },
    },
]);

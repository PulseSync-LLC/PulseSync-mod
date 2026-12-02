(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3270],
    {
        197: (e, t, s) => {
            'use strict';
            var i;
            (s.d(t, { M: () => i }),
                (function (e) {
                    ((e.OPEN = 'session:open'), (e.INIT = 'session:init'));
                })(i || (i = {})));
        },
        895: (e, t, s) => {
            'use strict';
            s.d(t, { gq: () => n, ho: () => o, oq: () => a, q5: () => r, vs: () => l });
            var i = s(54607);
            let r = (0, i.R)()('player:play'),
                n = (0, i.R)()('player:pause'),
                o = (0, i.R)()('player:mute'),
                a = (0, i.R)()('player:unmute'),
                l = [r, n, o, a];
        },
        14567: (e, t) => {
            (e.exports = function (e, t, i, r) {
                return JSON.stringify(e, s(t, r), i);
            }).getSerialize = s;
            function s(e, t) {
                var s = [],
                    i = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return s[0] === t ? '[Circular ~]' : '[Circular ~.' + i.slice(0, s.indexOf(t)).join('.') + ']';
                        }),
                    function (r, n) {
                        if (s.length > 0) {
                            var o = s.indexOf(this);
                            (~o ? s.splice(o + 1) : s.push(this), ~o ? i.splice(o, 1 / 0, r) : i.push(r), ~s.indexOf(n) && (n = t.call(this, r, n)));
                        } else s.push(n);
                        return null == e ? n : e.call(this, r, n);
                    }
                );
            }
        },
        15816: (e, t, s) => {
            'use strict';
            s.d(t, { u: () => p });
            var i = s(53548),
                r = s(32384),
                n = s(92009),
                o = s(90796),
                a = s(6890),
                l = s(62939),
                d = s(19025),
                c = s(58096),
                h = s(84429);
            let p = (0, n.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, i.useContext)(o.I),
                    { hash: t } = (0, d.g)(),
                    { screen: s, tab: n } = (0, c.j)(),
                    p = (0, i.useContext)(l.k)?.session,
                    { current: u } = (0, i.useRef)(Symbol()),
                    g = !!s,
                    f = (i) => {
                        if (!e || !p || !s?.pageId || void 0 === t || !g) return !1;
                        let o = {
                            hash: t,
                            pageId: s.pageId,
                            pageStyle: s.pageStyle,
                            pagePlacement: s.pagePlacement,
                            mainObjectType: s.mainObjectType,
                            mainObjectId: s.mainObjectId,
                            skeletonId: s.skeletonId,
                            viewUuid: s.screenViewUuid,
                            ...(n ?? a.Ve),
                        };
                        return (i ? p.open(u, () => (0, r.Fn)(e, o)) : p.close(u, () => (0, r.PO)(e, o)), !0);
                    },
                    [m, b] = (0, i.useState)(() => ({ session: p, send: f, opened: !1 })),
                    y = m;
                (m.session !== p && b((y = { session: p, send: f, opened: !1 })),
                    (0, i.useInsertionEffect)(() => {
                        g && void 0 !== t && (y.send = f);
                    }, [y, t, g, f]));
                let I = (0, h.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, i.useEffect)(
                    () => (
                        I(y, !0),
                        () => {
                            (y.opened && I(y, !1), y.session?.release(u));
                        }
                    ),
                    [u, y, I],
                ),
                    (0, i.useEffect)(() => {
                        I(y, !0);
                    }, [y, t, g, I]));
            });
        },
        16482: (e, t, s) => {
            'use strict';
            var i;
            (s.d(t, { A: () => i }),
                (function (e) {
                    ((e.TRACK = 'TRACK'), (e.ARTIST = 'ARTIST'), (e.ALBUM = 'ALBUM'), (e.CLIP = 'CLIP'), (e.PLAYLIST = 'PLAYLIST'));
                })(i || (i = {})));
        },
        23877: (e, t, s) => {
            'use strict';
            var i;
            (s.d(t, { Q: () => r, c: () => i }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(i || (i = {})));
            let r = { [i.ERROR]: 'error', [i.WARNING]: 'warn', [i.INFO]: 'info', [i.DEBUG]: 'debug', [i.TRACE]: 'trace' };
        },
        26627: (e, t, s) => {
            'use strict';
            s.d(t, { Nf: () => d, OW: () => l, P$: () => a, ZR: () => o });
            var i = s(84447),
                r = s(54607);
            let n = (0, i.N)()('system:haptic'),
                o = (0, r.R)()('system:share'),
                a = (0, r.R)()('system:refreshAuth'),
                l = (0, i.N)()('system:visibilityChange'),
                d = [n, o, a, l, (0, i.N)()('system:safeAreaChange'), (0, i.N)()('system:screenshot')];
        },
        27992: (e, t, s) => {
            'use strict';
            s.d(t, { t: () => i });
            class i extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: s = 'E_INTERNAL', data: r = {}, ...n } = t,
                        o = e || 'Internal error';
                    (super(o, n), (this.message = o), (this.code = s), (this.data = r), (this.stack = Error(o).stack), Object.setPrototypeOf(this, i.prototype));
                }
            }
        },
        35540: (e, t, s) => {
            'use strict';
            s.d(t, { Y: () => r, r: () => i });
            let i = (0, s(84447).N)()('navigation:open'),
                r = [i];
        },
        44084: (e, t, s) => {
            'use strict';
            s.d(t, { r: () => n });
            var i = s(23877),
                r = s(74021);
            class n extends r.q {
                disableLogToConsole;
                constructor(e) {
                    (super(e), (this.disableLogToConsole = e.disableLogToConsole));
                }
                info(e, t) {
                    this.maxLogLevel >= i.c.INFO && this.logToConsole(i.c.INFO, e, t);
                }
                debug(e, t) {
                    this.maxLogLevel >= i.c.DEBUG && this.logToConsole(i.c.DEBUG, e, t);
                }
                trace(e, t) {
                    this.maxLogLevel >= i.c.TRACE && this.logToConsole(i.c.TRACE, e, t);
                }
                warn(e, t) {
                    (this.maxLogLevel >= i.c.WARNING && this.logToConsole(i.c.WARNING, e, t), this.sendToErrorBooster(i.c.WARNING, e, t));
                }
                error(e, t) {
                    (this.maxLogLevel >= i.c.ERROR && this.logToConsole(i.c.ERROR, e, t), this.sendToErrorBooster(i.c.ERROR, e, t));
                }
                log(e, t) {
                    this.logToConsole(i.c.INFO, e, t);
                }
                logToConsole(e, t, s) {
                    if (this.disableLogToConsole) return;
                    let r = i.Q[e];
                    console[r](...this.formatMessage(e, t, s));
                }
                sendToErrorBooster(e, t, s) {
                    window.Ya.Rum.logError({ message: t, level: e, additional: { data: s ? this.obfuscateData({ ...this.additionalData, ...s }) : {} } });
                }
            }
        },
        45232: (e, t, s) => {
            'use strict';
            s.d(t, { D: () => y });
            var i,
                r = s(197),
                n = s(48769),
                o = s(27992),
                a = s(59270),
                l = s(60834);
            let d =
                    (e, t, { session: s, logger: i }) =>
                    async (r) => {
                        try {
                            s.assertReady();
                            let e = await t(r);
                            return void 0 === e ? null : e;
                        } catch (t) {
                            if ((i?.error('WebView SDK request handler failed', { ...s.getLogData(t), action: e }), t instanceof o.t))
                                throw Object.assign(new o.t(t.message, { code: t.code, cause: t }), { details: t.data });
                            throw t;
                        }
                    },
                c = (e, t, { session: s, logger: i }) => {
                    let r = (t) => {
                        i?.error('WebView SDK command handler failed', { ...s.getLogData(t), action: e });
                    };
                    return (e) => {
                        try {
                            (s.assertReady(), Promise.resolve(t(e)).catch(r));
                        } catch (e) {
                            r(e);
                        }
                    };
                },
                h = async () => {
                    if ('undefined' == typeof AbortSignal || 'function' == typeof AbortSignal.any) return;
                    let { abortSignalAny: e } = await s.e(2623).then(s.bind(s, 42623));
                    'function' != typeof AbortSignal.any && Object.defineProperty(AbortSignal, 'any', { value: e, configurable: !0, writable: !0 });
                },
                p = (e, t, s) => {
                    let i,
                        r = new AbortController(),
                        n = r.signal,
                        l = [],
                        d = !1,
                        c = () => {
                            for (let e of (void 0 !== i && clearTimeout(i), (i = void 0), n.removeEventListener('abort', c), l.splice(0))) e();
                        };
                    for (let e of (n.addEventListener('abort', c, { once: !0 }), s ? [t, s] : [t])) {
                        if (e.aborted) {
                            r.abort(e.reason);
                            break;
                        }
                        let t = () => r.abort(e.reason);
                        (e.addEventListener('abort', t, { once: !0 }), l.push(() => e.removeEventListener('abort', t)));
                    }
                    return (
                        n.aborted ||
                            (i = setTimeout(() => {
                                ((d = !0), r.abort(new o.t('Request timed out', { code: a.O.TIMEOUT })));
                            }, e)),
                        {
                            signal: n,
                            cleanup: c,
                            get timedOut() {
                                return d;
                            },
                        }
                    );
                },
                u = async (e, t, s, i) => {
                    try {
                        return await e.sendRequest(t, s, { timeout: 0, signal: i });
                    } catch (e) {
                        if (i?.aborted) throw i.reason;
                        if (e instanceof o.t) throw e;
                        if ((0, n.kY)(e)) throw new o.t(e.message, { code: e.code, cause: e });
                        throw e;
                    }
                },
                g = (e) => ({
                    client: { ...e.client },
                    theme: e.theme,
                    locale: e.locale,
                    safeArea: { ...e.safeArea },
                    capabilities: [...e.capabilities],
                    appSessionId: e.appSessionId,
                });
            !(function (e) {
                ((e.CREATED = 'created'), (e.STARTING = 'starting'), (e.READY = 'ready'), (e.FAILED = 'failed'), (e.DISPOSED = 'disposed'));
            })(i || (i = {}));
            class f {
                constructor(e) {
                    ((this.options = e),
                        (this.lifetime = new AbortController()),
                        (this.state = i.CREATED),
                        (this.peerCapabilities = []),
                        (this.startedAt = 0),
                        (this.resolveStartup = () => {}),
                        (this.rejectStartup = () => {}),
                        (this.removeStartupAbort = () => {}));
                }
                get signal() {
                    return this.lifetime.signal;
                }
                get handshakeSignal() {
                    return this.handshakeScope?.signal;
                }
                start() {
                    if (this.state === i.DISPOSED) return Promise.reject(new o.t('SDK is disposed', { code: a.O.DISPOSED }));
                    if (
                        this.startup ||
                        ((this.state = i.STARTING),
                        (this.startedAt = Date.now()),
                        (this.startup = new Promise((e, t) => {
                            ((this.resolveStartup = e), (this.rejectStartup = t));
                        })),
                        this.options.logger?.info('WebView SDK starting'),
                        this.lifetime.signal.aborted)
                    )
                        return this.startup;
                    try {
                        this.handshakeScope = p(this.options.timeout, this.lifetime.signal);
                        let e = this.handshakeScope.signal,
                            t = () => this.fail(e.reason);
                        (e.addEventListener('abort', t, { once: !0 }),
                            (this.removeStartupAbort = () => e.removeEventListener('abort', t)),
                            this.onStart?.().catch((e) => this.fail(e)));
                    } catch (e) {
                        this.fail(e);
                    }
                    return this.startup;
                }
                ready() {
                    this.state === i.STARTING &&
                        this.context &&
                        ((this.state = i.READY),
                        this.removeStartupAbort(),
                        this.handshakeScope?.cleanup(),
                        this.resolveStartup(this.context),
                        this.options.logger?.info('WebView SDK ready', { ...this.getLogData(), elapsedMs: Date.now() - this.startedAt }));
                }
                fail(e) {
                    this.state === i.STARTING &&
                        ((this.state = i.FAILED),
                        this.lifetime.abort(e),
                        this.rejectStartup(e),
                        this.cleanup(),
                        this.options.logger?.error('WebView SDK startup failed', { ...this.getLogData(e), elapsedMs: Date.now() - this.startedAt }));
                }
                dispose() {
                    if (this.state === i.DISPOSED) return;
                    this.state = i.DISPOSED;
                    let e = new o.t('SDK is disposed', { code: a.O.DISPOSED });
                    (this.lifetime.abort(e), this.rejectStartup(e), this.cleanup(), this.options.logger?.info('WebView SDK disposed', this.getLogData()));
                }
                acceptContext(e, t) {
                    ((this.context = g(e)), (this.peerCapabilities = [...t]));
                }
                assertReady() {
                    if (this.state === i.DISPOSED) throw new o.t('SDK is disposed', { code: a.O.DISPOSED });
                    if (this.state !== i.READY) throw new o.t('SDK is not ready', { code: a.O.NOT_READY });
                }
                supports(e) {
                    return this.state === i.READY && this.peerCapabilities.includes(e);
                }
                getLogData(e) {
                    return { ...(this.context && { appSessionId: this.context.appSessionId }), ...(e instanceof o.t && { code: e.code }) };
                }
                cleanup() {
                    (this.removeStartupAbort(), this.handshakeScope?.cleanup(), this.onStop?.());
                }
            }
            class m {
                constructor(e) {
                    ((this.options = e), (this.pending = new Set()), (this.active = !1));
                }
                start() {
                    if (!this.active) {
                        this.active = !0;
                        try {
                            this.options.transport.start();
                        } catch (e) {
                            throw (this.options.onFailure(e), e);
                        }
                    }
                }
                stop() {
                    if (!this.active) return;
                    for (let e of ((this.active = !1), this.pending)) clearTimeout(e);
                    this.pending.clear();
                    let e = this.unsubscribe;
                    this.unsubscribe = void 0;
                    try {
                        e?.();
                    } catch (e) {
                        this.options.onFailure(e);
                    } finally {
                        try {
                            this.options.transport.stop();
                        } catch (e) {
                            this.options.onFailure(e);
                        }
                    }
                }
                post(e) {
                    if (this.active) {
                        try {
                            this.options.transport.post(e);
                        } catch (e) {
                            throw (this.options.onFailure(e), e);
                        }
                        this.onPosted?.();
                    }
                }
                onMessage(e) {
                    let t = this.options.transport.onMessage((t) => {
                        if (!this.active) return;
                        let s = setTimeout(() => {
                            (this.pending.delete(s),
                                this.active &&
                                    Promise.resolve()
                                        .then(() => e(t))
                                        .catch(this.options.onFailure));
                        }, 0);
                        this.pending.add(s);
                    });
                    return (
                        (this.unsubscribe = () => {
                            ((this.unsubscribe = void 0), t());
                        }),
                        this.unsubscribe
                    );
                }
            }
            class b {
                constructor(e, t) {
                    this.handshakeRegistrations = [];
                    let { handshakeTimeout: s = 1e4, requestTimeout: i = 1e4, logger: h } = e,
                        { actions: g, handlers: b } = ((e) => {
                            let t = new Map();
                            for (let s of e.actions ?? []) {
                                if (t.has(s.name) || s.name === r.M.OPEN || s.name === r.M.INIT)
                                    throw new o.t(`Duplicate or reserved action: ${s.name}`, { code: a.O.INVALID_CONFIGURATION });
                                t.set(s.name, { ...s });
                            }
                            let s = new Map();
                            for (let [i, r] of Object.entries(e.handlers ?? {}))
                                if (void 0 !== r) {
                                    if (!t.has(i)) throw new o.t(`Invalid incoming handler: ${i}`, { code: a.O.INVALID_CONFIGURATION });
                                    s.set(i, r);
                                }
                            return { actions: t, handlers: s };
                        })(e);
                    ((this.command = this.command.bind(this)),
                        (this.supports = this.supports.bind(this)),
                        (this.actions = g),
                        (this.logger = h),
                        (this.session = new f({ timeout: s, logger: h })),
                        (this.transport = new m({ transport: e.transport, onFailure: this.onTransportFailure.bind(this) })),
                        (this.bridge = (0, n.OO)({ transport: this.transport, compatibility: { supports: this.supportsBridgeAction.bind(this) } })),
                        (this.unregisterHandlers = ((e) => {
                            let { bridge: t, actions: s, handlers: i } = e,
                                r = [];
                            for (let [n, o] of i)
                                if (s.get(n)?.type === l.X.REQUEST) {
                                    let s = d(n, o, e);
                                    r.push(t.registerRequest(n, s));
                                } else {
                                    let s = c(n, o, e);
                                    r.push(t.registerCommand(n, s));
                                }
                            return () => {
                                for (let e of r.splice(0)) e();
                            };
                        })({ bridge: this.bridge, actions: g, handlers: b, session: this.session, logger: h })),
                        (this.handshake = t(this.createSessionController([...b.keys()]))),
                        (this.session.onStart = this.onStart.bind(this)),
                        (this.session.onStop = this.onStop.bind(this)),
                        (this.transport.onPosted = this.handshake.posted),
                        (this.start = this.session.start.bind(this.session)),
                        (this.dispose = this.session.dispose.bind(this.session)),
                        (this.request = (
                            ({ bridge: e, session: t, timeout: s, supports: i, logger: r }) =>
                            async (n, d, c = {}) => {
                                let h,
                                    g = Date.now();
                                try {
                                    if ((t.assertReady(), !i(n, l.X.REQUEST))) throw new o.t(`Bridge request is not supported: ${n}`, { code: a.O.NO_HANDLER });
                                    if ((h = p(void 0 === c.timeout ? s : c.timeout, t.signal, c.signal)).signal.aborted) throw h.signal.reason;
                                    let f = await u(e, n, d, h.signal);
                                    return (r?.debug('WebView SDK request completed', { ...t.getLogData(), action: n, elapsedMs: Date.now() - g }), f);
                                } catch (s) {
                                    let e = 'WebView SDK request failed';
                                    throw (
                                        h?.timedOut ? (e = 'WebView SDK request timed out') : h?.signal.aborted && (e = 'WebView SDK request cancelled'),
                                        r?.error(e, { ...t.getLogData(s), action: n, elapsedMs: Date.now() - g }),
                                        s
                                    );
                                } finally {
                                    h?.cleanup();
                                }
                            }
                        )({ bridge: this.bridge, session: this.session, timeout: i, supports: this.supports, logger: h })));
                }
                command(e, t) {
                    (this.session.assertReady(), this.supports(e, l.X.COMMAND) && this.bridge.sendCommand(e, t));
                }
                supports(e, t) {
                    let s = this.actions.get(e);
                    return void 0 !== s && (void 0 === t || s.type === t) && this.session.supports(e);
                }
                supportsBridgeAction(e, t) {
                    return e === r.M.OPEN || e === r.M.INIT || this.supports(e, t);
                }
                async onStart() {
                    (this.bridge.start(), (this.polyfillsReady = h()), await this.polyfillsReady, this.session.signal.aborted || this.handshake.start?.());
                }
                onStop() {
                    for (let e of (this.bridge.stop(), this.transport.stop(), this.unregisterHandlers(), this.handshakeRegistrations.splice(0))) e();
                }
                onTransportFailure(e) {
                    (this.logger?.error('WebView SDK transport failed', this.session.getLogData(e)), this.session.fail(e));
                }
                createSessionController(e) {
                    return {
                        capabilities: e,
                        registerCommand: (e, t) => {
                            this.handshakeRegistrations.push(this.bridge.registerCommand(e, t));
                        },
                        registerRequest: (e, t) => {
                            this.handshakeRegistrations.push(this.bridge.registerRequest(e, async (e) => await t(e)));
                        },
                        sendCommand: (e, t) => this.bridge.sendCommand(e, t),
                        sendRequest: async (e, t) => {
                            await this.polyfillsReady;
                            let s = this.session.handshakeSignal;
                            if (s?.aborted) throw s.reason;
                            return await u(this.bridge, e, t, s);
                        },
                        acceptContext: this.session.acceptContext.bind(this.session),
                        ready: this.session.ready.bind(this.session),
                        fail: this.session.fail.bind(this.session),
                    };
                }
            }
            let y = (e) =>
                new b(e, (t) => {
                    let s = g({ ...e.context, capabilities: t.capabilities }),
                        i = !1;
                    return (
                        t.registerCommand(r.M.OPEN, (e) => {
                            i || ((i = !0), t.acceptContext(s, e.capabilities), t.sendRequest(r.M.INIT, s).then(t.ready, t.fail));
                        }),
                        {}
                    );
                });
        },
        48769: (e, t, s) => {
            'use strict';
            s.d(t, { OO: () => o, kY: () => r });
            let i = { NO_HANDLER: 40401, INTERNAL: 5e4 };
            function r(e) {
                return null != e && 'object' == typeof e && 'code' in e && 'message' in e;
            }
            function n() {
                return 'u' > typeof crypto && 'randomUUID' in crypto
                    ? crypto.randomUUID()
                    : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (e) => {
                          let t = (16 * Math.random()) | 0;
                          return ('x' === e ? t : (3 & t) | 8).toString(16);
                      });
            }
            function o(e) {
                let { timeout: t, transport: s, compatibility: o } = e,
                    a = t ?? 1e4,
                    l = new Map(),
                    d = (function () {
                        let e = new Map();
                        return {
                            enqueue(t, s) {
                                let i,
                                    r,
                                    n = e.get(t);
                                if (n) return n.promise;
                                let o = new Promise((e, t) => {
                                    let n,
                                        o = (e, t) => {
                                            (n && (n(), (n = void 0)), e(t));
                                        };
                                    ((i = (t) => o(e, t)),
                                        (r = (e) => o(t, e)),
                                        s?.signal &&
                                            (n = (function (e, t) {
                                                if (e.aborted) return (t(e.reason ?? new DOMException('Aborted', 'AbortError')), () => {});
                                                let s = () => {
                                                    t(e.reason ?? new DOMException('Aborted', 'AbortError'));
                                                };
                                                return (
                                                    e.addEventListener('abort', s, { once: !0 }),
                                                    () => {
                                                        e.removeEventListener('abort', s);
                                                    }
                                                );
                                            })(s.signal, r)));
                                }).finally(() => {
                                    e.delete(t);
                                });
                                return (e.set(t, { promise: o, resolve: i, reject: r }), o);
                            },
                            resolve(t, s) {
                                let i = e.get(t);
                                return !!i && (i.resolve(s), !0);
                            },
                            reject(t, s) {
                                let i = e.get(t);
                                return !!i && (i.reject(s), !0);
                            },
                            clear() {
                                if (!e.size) return;
                                let t = new DOMException('Aborted', 'AbortError');
                                for (let s of e.values()) s.reject(t);
                            },
                        };
                    })(),
                    c = async (e) => {
                        let t = JSON.parse(e);
                        if (!('object' == typeof t && 'id' in t && 'refId' in t && 'type' in t && 'action' in t && 'payload' in t && 'error' in t)) return;
                        if ('res' === t.type && t.refId) return void (t.error ? d.reject(t.refId, t.error) : d.resolve(t.refId, t.payload));
                        let s = l.get(t.action);
                        if (!s || s.type !== t.type) {
                            if ('req' !== t.type) return;
                            let e = { code: i.NO_HANDLER, message: `No handler for action "${t.action}"` };
                            h({ id: n(), type: 'res', refId: t.id, action: t.action, payload: null, error: e });
                            return;
                        }
                        if ('cmd' === t.type) return void s.callback(t.payload);
                        try {
                            let e = await s.callback(t.payload);
                            h({ id: n(), type: 'res', refId: t.id, action: t.action, payload: e, error: null });
                        } catch (s) {
                            let e;
                            ((e = r(s) ? { code: s.code, message: s.message, details: s.details } : { code: i.INTERNAL, message: 'Internal error' }),
                                h({ id: n(), type: 'res', refId: t.id, action: t.action, payload: null, error: e }));
                        }
                    },
                    h = (e) => {
                        let t = JSON.stringify(e);
                        s.post(t);
                    },
                    p = (e, t) => o?.supports(e, t) ?? !0,
                    u = !1;
                return {
                    registerRequest: (e, t) => (l.set(e, { type: 'req', action: e, callback: t }), () => l.delete(e)),
                    sendRequest(e, t, s) {
                        if (!p(e, 'req')) return Promise.reject(Error(`Bridge request is not supported: ${e}`));
                        let i = n();
                        h({ id: i, refId: null, error: null, type: 'req', action: e, payload: t });
                        let r = [];
                        return (
                            s?.timeout !== 0 && r.push(AbortSignal.timeout(s?.timeout ?? a)), s?.signal && r.push(s.signal), d.enqueue(i, { signal: AbortSignal.any(r) })
                        );
                    },
                    registerCommand: (e, t) => (l.set(e, { type: 'cmd', action: e, callback: t }), () => l.delete(e)),
                    sendCommand(e, t) {
                        p(e, 'cmd') && h({ id: n(), refId: null, error: null, type: 'cmd', action: e, payload: t });
                    },
                    start() {
                        u || (s.onMessage(c), s.start(), (u = !0));
                    },
                    stop() {
                        u && (s.stop(), d.clear(), (u = !1));
                    },
                    supports: p,
                };
            }
        },
        49950: (e, t, s) => {
            'use strict';
            s.d(t, { LZ: () => n, Qc: () => r, X7: () => o, cD: () => a });
            var i = s(54607);
            let r = (0, i.R)()('collection:like'),
                n = (0, i.R)()('collection:unlike'),
                o = (0, i.R)()('collection:getEntityState'),
                a = [r, n, o];
        },
        50267: (e, t, s) => {
            'use strict';
            var i;
            (s.d(t, { Y: () => i }),
                (function (e) {
                    ((e.MAIN = 'MAIN'), (e.TRAILER = 'TRAILER'));
                })(i || (i = {})));
        },
        54607: (e, t, s) => {
            'use strict';
            s.d(t, { R: () => r });
            var i = s(81767);
            let r = () => (e) => ({ name: e, type: i.X.REQUEST });
        },
        59270: (e, t, s) => {
            'use strict';
            var i;
            (s.d(t, { O: () => i }),
                (function (e) {
                    ((e[(e.NOT_READY = 40001)] = 'NOT_READY'),
                        (e[(e.INVALID_CONFIGURATION = 40003)] = 'INVALID_CONFIGURATION'),
                        (e[(e.DISPOSED = 40004)] = 'DISPOSED'),
                        (e[(e.INVALID_HANDSHAKE = 40005)] = 'INVALID_HANDSHAKE'),
                        (e[(e.NO_HANDLER = 40401)] = 'NO_HANDLER'),
                        (e[(e.TIMEOUT = 40801)] = 'TIMEOUT'),
                        (e[(e.INTERNAL = 5e4)] = 'INTERNAL'),
                        (e[(e.TRANSPORT_UNAVAILABLE = 50301)] = 'TRANSPORT_UNAVAILABLE'));
                })(i || (i = {})));
        },
        60834: (e, t, s) => {
            'use strict';
            var i;
            (s.d(t, { X: () => i }),
                (function (e) {
                    ((e.COMMAND = 'cmd'), (e.REQUEST = 'req'));
                })(i || (i = {})));
        },
        65338: (e, t, s) => {
            'use strict';
            s.d(t, { a: () => u });
            var i = s(88800),
                r = s(53548),
                n = s(62939),
                o = s(92009),
                a = s(67890),
                l = s(7356),
                d = s(32384),
                c = s(19025);
            let h = new WeakMap();
            class p {
                screenViewUuid;
                queue;
                consumers = new Set();
                loadedTabs = new Set();
                opened = !1;
                pendingOpen = !1;
                closed = !1;
                pendingClose = null;
                constructor(e, t) {
                    this.screenViewUuid = e;
                    let s =
                        h.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                s = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                i = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                s();
                                            } finally {
                                                ((t = !1), e.length > 0 && i());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (s(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), i());
                                },
                            };
                        })();
                    (h.set(t, s), (this.queue = s));
                }
                open(e, t) {
                    ((this.pendingClose = null),
                        this.opened ||
                            this.pendingOpen ||
                            ((this.pendingOpen = !0),
                            this.queue.open(() => {
                                try {
                                    (t(), (this.opened = !0));
                                } finally {
                                    this.pendingOpen = !1;
                                }
                            })),
                        this.consumers.add(e));
                }
                close(e, t) {
                    (this.consumers.delete(e), this.closed || this.pendingClose?.scheduled || ((this.pendingClose = { send: t, scheduled: !1 }), this.scheduleClose()));
                }
                release(e) {
                    (this.consumers.delete(e), this.scheduleClose());
                }
                loadTab(e, t) {
                    this.loadedTabs.has(e) || (t(), this.loadedTabs.add(e));
                }
                scheduleClose() {
                    let e = this.pendingClose;
                    !e ||
                        e.scheduled ||
                        this.consumers.size > 0 ||
                        ((e.scheduled = !0),
                        this.queue.defer(() => {
                            this.pendingClose !== e || this.consumers.size > 0 || ((this.pendingClose = null), e.send(), (this.closed = !0));
                        }));
                }
            }
            let u = (0, o.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...s }) => {
                    let o = (0, a.N)(),
                        h = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === l.DomainObjectType.NonApplicable))))(
                            s,
                        ),
                        [u, g] = (0, r.useState)(() => {
                            let e = new p(o.createScreenSession().screenViewUuid, o);
                            return { client: o, input: s, isReady: h, scope: h ? o.createScreenScope(s, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: s, to: i }) => {
                            let { hash: n } = (0, c.g)(),
                                o = (0, r.useRef)(void 0);
                            (0, r.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === o.current) {
                                    let { href: e, search: t } = window.location;
                                    o.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let r = o.current;
                                r &&
                                    s &&
                                    n &&
                                    ((o.current = null),
                                    (0, d.ID)(e, {
                                        pageId: l.AppScreen.Link,
                                        from: l.AppScreen.Link,
                                        to: i,
                                        hash: n,
                                        deepLink: r,
                                        entityType: l.EntityTypes.Deeplink,
                                        entityId: l.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, n, s, i]);
                        })({ client: o, enabled: t, isScreenReady: h, to: s.pageId }),
                        u.client !== o || u.input.pageId !== s.pageId || u.input.skeletonId !== s.skeletonId)
                    ) {
                        let t = new p(o.createScreenSession().screenViewUuid, o),
                            r = { client: o, input: s, isReady: h, scope: h ? o.createScreenScope(s, t) : null, session: t };
                        return (g(r), (0, i.jsx)(n.k, { value: r, children: e }));
                    }
                    if (
                        u.isReady !== h ||
                        u.input.mainObjectType !== s.mainObjectType ||
                        u.input.mainObjectId !== s.mainObjectId ||
                        u.input.displayReasonId !== s.displayReasonId ||
                        u.input.pageIdForFrom !== s.pageIdForFrom ||
                        u.input.pagePlacement !== s.pagePlacement ||
                        u.input.pageStyle !== s.pageStyle
                    ) {
                        let t = { ...u, input: s, isReady: h, scope: h ? o.createScreenScope(s, u.session) : null };
                        return (g(t), (0, i.jsx)(n.k, { value: t, children: e }));
                    }
                    return (0, i.jsx)(n.k, { value: u, children: e });
                },
            );
        },
        71296: (e, t, s) => {
            'use strict';
            s.d(t, { _: () => d });
            var i = s(27992),
                r = s(59270);
            let n = () => !0;
            var o = s(60834),
                a = s(197);
            class l {
                constructor({ targetWindow: e, expectedOrigin: t = n }) {
                    if (
                        ((this.listeners = new Set()),
                        'function' != typeof e?.postMessage ||
                            ('function' != typeof t &&
                                !((e) => {
                                    try {
                                        let t = new URL(e).origin;
                                        return 'null' !== t && t === e;
                                    } catch {
                                        return !1;
                                    }
                                })(t)))
                    )
                        throw new i.t('Invalid iframe transport configuration', { code: r.O.INVALID_CONFIGURATION });
                    ((this.targetWindow = e),
                        (this.targetOrigin = 'string' == typeof t ? t : void 0),
                        (this.expectedOrigin =
                            'string' == typeof t
                                ? ((...e) => {
                                      let t = new Set(e);
                                      return (e) => t.has(e);
                                  })(t)
                                : t),
                        (this.handleMessage = this.handleMessage.bind(this)));
                }
                start() {
                    window.addEventListener('message', this.handleMessage);
                }
                stop() {
                    (window.removeEventListener('message', this.handleMessage), this.listeners.clear(), (this.origin = void 0));
                }
                post(e) {
                    this.targetWindow.postMessage(e, this.origin ?? this.targetOrigin ?? '*');
                }
                onMessage(e) {
                    return (this.listeners.add(e), () => this.listeners.delete(e));
                }
                handleMessage(e) {
                    if (e.source !== this.targetWindow || 'string' != typeof e.data) return;
                    let { origin: t } = e;
                    if (void 0 !== this.origin) {
                        if (t !== this.origin) return;
                    } else {
                        if (
                            (void 0 === this.targetOrigin &&
                                (!t ||
                                    'null' === t ||
                                    !((e) => {
                                        try {
                                            let t = JSON.parse(e);
                                            return 'object' == typeof t && null !== t && 'type' in t && t.type === o.X.REQUEST && 'action' in t && t.action === a.M.INIT;
                                        } catch {
                                            return !1;
                                        }
                                    })(e.data))) ||
                            !(0, this.expectedOrigin)(t)
                        )
                            return;
                        this.origin = t;
                    }
                    for (let t of this.listeners) t(e.data);
                }
            }
            let d = (e) => new l(e);
        },
        74021: (e, t, s) => {
            'use strict';
            s.d(t, { q: () => l });
            var i = s(14567),
                r = s(243),
                n = s(62151),
                o = s(33396);
            let a = () => 'SECRET';
            class l {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: s }) {
                    ((this.maxLogLevel = t), (this.secureFields = s), (this.additionalData = e));
                }
                formatMessage(e, t, s = {}, r) {
                    let n,
                        a = String(t instanceof Error && t.stack ? t.stack : t),
                        l = (0, o.A)({ ...this.additionalData, ...s });
                    return (Object.keys(l).length && (n = this.obfuscateData(l)), r) ? `${a} ${i(n)}` : [a, n];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, r.A)(e, t) && (0, n.A)(e, t, a());
                    return e;
                }
            }
        },
        78309: (e, t, s) => {
            'use strict';
            var i;
            (s.d(t, { U: () => i }),
                (function (e) {
                    ((e.LIKE = 'like'), (e.DISLIKE = 'dislike'), (e.NEUTRAL = 'neutral'));
                })(i || (i = {})));
        },
        78540: (e, t, s) => {
            'use strict';
            s.d(t, { Z: () => r });
            var i = s(60834);
            let r = { name: 'session:close', type: i.X.COMMAND };
        },
        81767: (e, t, s) => {
            'use strict';
            var i;
            (s.d(t, { X: () => i }),
                (function (e) {
                    ((e.COMMAND = 'cmd'), (e.REQUEST = 'req'));
                })(i || (i = {})));
        },
        84447: (e, t, s) => {
            'use strict';
            s.d(t, { N: () => r });
            var i = s(81767);
            let r = () => (e) => ({ name: e, type: i.X.COMMAND });
        },
        94159: (e, t, s) => {
            'use strict';
            s.d(t, { I: () => h });
            var i = s(53548),
                r = s(32384),
                n = s(92009),
                o = s(90796),
                a = s(6890),
                l = s(19025),
                d = s(58096),
                c = s(84429);
            let h = (0, n.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, i.useContext)(o.I),
                    { hash: t } = (0, l.g)(),
                    { screen: s, tab: n } = (0, d.j)();
                return (0, c.c)((i) => {
                    e &&
                        s &&
                        void 0 !== t &&
                        (0, r.rw)(e, {
                            ...i,
                            hash: t,
                            pageId: s.pageId,
                            pageStyle: s.pageStyle,
                            pagePlacement: s.pagePlacement,
                            skeletonId: s.skeletonId,
                            mainObjectType: s.mainObjectType,
                            mainObjectId: s.mainObjectId,
                            ...(n ?? a.Ve),
                        });
                });
            });
        },
    },
]);

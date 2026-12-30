'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1019],
    {
        40763: (t, e, s) => {
            var i;
            (s.d(e, { X: () => i }),
                (function (t) {
                    ((t.COMMAND = 'cmd'), (t.REQUEST = 'req'));
                })(i || (i = {})));
        },
        48565: (t, e, s) => {
            s.d(e, { _: () => l });
            var i = s(25126),
                r = s(62999);
            let n = () => !0;
            var o = s(40763),
                a = s(78784);
            class h {
                constructor({ targetWindow: t, expectedOrigin: e = n }) {
                    if (
                        ((this.listeners = new Set()),
                        'function' != typeof t?.postMessage ||
                            ('function' != typeof e &&
                                !((t) => {
                                    try {
                                        let e = new URL(t).origin;
                                        return 'null' !== e && e === t;
                                    } catch {
                                        return !1;
                                    }
                                })(e)))
                    )
                        throw new i.t('Invalid iframe transport configuration', { code: r.O.INVALID_CONFIGURATION });
                    ((this.targetWindow = t),
                        (this.targetOrigin = 'string' == typeof e ? e : void 0),
                        (this.expectedOrigin =
                            'string' == typeof e
                                ? ((...t) => {
                                      let e = new Set(t);
                                      return (t) => e.has(t);
                                  })(e)
                                : e),
                        (this.handleMessage = this.handleMessage.bind(this)));
                }
                start() {
                    window.addEventListener('message', this.handleMessage);
                }
                stop() {
                    (window.removeEventListener('message', this.handleMessage), this.listeners.clear(), (this.origin = void 0));
                }
                post(t) {
                    this.targetWindow.postMessage(t, this.origin ?? this.targetOrigin ?? '*');
                }
                onMessage(t) {
                    return (this.listeners.add(t), () => this.listeners.delete(t));
                }
                handleMessage(t) {
                    if (t.source !== this.targetWindow || 'string' != typeof t.data) return;
                    let { origin: e } = t;
                    if (void 0 !== this.origin) {
                        if (e !== this.origin) return;
                    } else {
                        if (
                            (void 0 === this.targetOrigin &&
                                (!e ||
                                    'null' === e ||
                                    !((t) => {
                                        try {
                                            let e = JSON.parse(t);
                                            return 'object' == typeof e && null !== e && 'type' in e && e.type === o.X.REQUEST && 'action' in e && e.action === a.M.INIT;
                                        } catch {
                                            return !1;
                                        }
                                    })(t.data))) ||
                            !(0, this.expectedOrigin)(e)
                        )
                            return;
                        this.origin = e;
                    }
                    for (let e of this.listeners) e(t.data);
                }
            }
            let l = (t) => new h(t);
        },
        62999: (t, e, s) => {
            var i;
            (s.d(e, { O: () => i }),
                (function (t) {
                    ((t[(t.NOT_READY = 40001)] = 'NOT_READY'),
                        (t[(t.INVALID_CONFIGURATION = 40003)] = 'INVALID_CONFIGURATION'),
                        (t[(t.DISPOSED = 40004)] = 'DISPOSED'),
                        (t[(t.INVALID_HANDSHAKE = 40005)] = 'INVALID_HANDSHAKE'),
                        (t[(t.NO_HANDLER = 40401)] = 'NO_HANDLER'),
                        (t[(t.TIMEOUT = 40801)] = 'TIMEOUT'),
                        (t[(t.INTERNAL = 5e4)] = 'INTERNAL'),
                        (t[(t.TRANSPORT_UNAVAILABLE = 50301)] = 'TRANSPORT_UNAVAILABLE'));
                })(i || (i = {})));
        },
        78784: (t, e, s) => {
            var i;
            (s.d(e, { M: () => i }),
                (function (t) {
                    ((t.OPEN = 'session:open'), (t.INIT = 'session:init'));
                })(i || (i = {})));
        },
        87917: (t, e, s) => {
            s.d(e, { D: () => I });
            var i,
                r = s(78784);
            let n = { NO_HANDLER: 40401, INTERNAL: 5e4 };
            function o(t) {
                return null != t && 'object' == typeof t && 'code' in t && 'message' in t;
            }
            function a() {
                return 'u' > typeof crypto && 'randomUUID' in crypto
                    ? crypto.randomUUID()
                    : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (t) => {
                          let e = (16 * Math.random()) | 0;
                          return ('x' === t ? e : (3 & e) | 8).toString(16);
                      });
            }
            var h = s(25126),
                l = s(62999),
                d = s(40763);
            let c =
                    (t, { session: e }) =>
                    async (s) => {
                        try {
                            e.assertReady();
                            let i = await t(s);
                            return void 0 === i ? null : i;
                        } catch (t) {
                            if (t instanceof h.t) throw Object.assign(new h.t(t.message, { code: t.code, cause: t }), { details: t.data });
                            throw t;
                        }
                    },
                p = (t, e, { session: s, logger: i }) => {
                    let r = (e) => {
                        i?.error('[WebView SDK] Failed to handle an incoming command', { ...s.getLogData(e), action: t });
                    };
                    return (t) => {
                        try {
                            (s.assertReady(), Promise.resolve(e(t)).catch(r));
                        } catch (t) {
                            r(t);
                        }
                    };
                },
                u = async () => {
                    if ('undefined' == typeof AbortSignal || 'function' == typeof AbortSignal.any) return;
                    let { abortSignalAny: t } = await s.e(2623).then(s.bind(s, 42623));
                    'function' != typeof AbortSignal.any && Object.defineProperty(AbortSignal, 'any', { value: t, configurable: !0, writable: !0 });
                },
                g = (t, e, s) => {
                    let i,
                        r = new AbortController(),
                        n = r.signal,
                        o = [],
                        a = !1,
                        d = () => {
                            for (let t of (void 0 !== i && clearTimeout(i), (i = void 0), n.removeEventListener('abort', d), o.splice(0))) t();
                        };
                    for (let t of (n.addEventListener('abort', d, { once: !0 }), s ? [e, s] : [e])) {
                        if (t.aborted) {
                            r.abort(t.reason);
                            break;
                        }
                        let e = () => r.abort(t.reason);
                        (t.addEventListener('abort', e, { once: !0 }), o.push(() => t.removeEventListener('abort', e)));
                    }
                    return (
                        n.aborted ||
                            (i = setTimeout(() => {
                                ((a = !0), r.abort(new h.t('Request timed out', { code: l.O.TIMEOUT })));
                            }, t)),
                        {
                            signal: n,
                            cleanup: d,
                            get timedOut() {
                                return a;
                            },
                        }
                    );
                },
                f = async (t, e, s, i) => {
                    try {
                        return await t.sendRequest(e, s, { timeout: 0, signal: i });
                    } catch (t) {
                        if (i?.aborted) throw i.reason;
                        if (t instanceof h.t) throw t;
                        if (o(t)) throw new h.t(t.message, { code: t.code, cause: t });
                        throw t;
                    }
                },
                b = (t) => ({
                    client: { ...t.client },
                    theme: t.theme,
                    locale: t.locale,
                    safeArea: { ...t.safeArea },
                    capabilities: [...t.capabilities],
                    appSessionId: t.appSessionId,
                });
            !(function (t) {
                ((t.CREATED = 'created'), (t.STARTING = 'starting'), (t.READY = 'ready'), (t.FAILED = 'failed'), (t.DISPOSED = 'disposed'));
            })(i || (i = {}));
            class m {
                constructor(t) {
                    ((this.options = t),
                        (this.lifetime = new AbortController()),
                        (this.state = i.CREATED),
                        (this.peerCapabilities = []),
                        (this.startedAt = 0),
                        (this.resolveStartup = () => {}),
                        (this.rejectStartup = () => {}),
                        (this.removeStartupAbort = () => {}));
                }
                get appSessionId() {
                    return this.context?.appSessionId;
                }
                get signal() {
                    return this.lifetime.signal;
                }
                get handshakeSignal() {
                    return this.handshakeScope?.signal;
                }
                start() {
                    if (this.state === i.DISPOSED) return Promise.reject(new h.t('SDK is disposed', { code: l.O.DISPOSED }));
                    if (
                        this.startup ||
                        ((this.state = i.STARTING),
                        (this.startedAt = Date.now()),
                        (this.startup = new Promise((t, e) => {
                            ((this.resolveStartup = t), (this.rejectStartup = e));
                        })),
                        this.options.logger?.info('[WebView SDK] Starting the session'),
                        this.lifetime.signal.aborted)
                    )
                        return this.startup;
                    try {
                        this.handshakeScope = g(this.options.timeout, this.lifetime.signal);
                        let t = this.handshakeScope.signal,
                            e = () => this.fail(t.reason);
                        (t.addEventListener('abort', e, { once: !0 }),
                            (this.removeStartupAbort = () => t.removeEventListener('abort', e)),
                            this.onStart?.().catch((t) => this.fail(t)));
                    } catch (t) {
                        this.fail(t);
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
                        this.options.logger?.info('[WebView SDK] Session ready', { ...this.getLogData(), elapsedMs: Date.now() - this.startedAt }));
                }
                fail(t) {
                    this.state === i.STARTING && ((this.state = i.FAILED), this.lifetime.abort(t), this.rejectStartup(t), this.cleanup());
                }
                dispose() {
                    if (this.state === i.DISPOSED) return;
                    this.state = i.DISPOSED;
                    let t = new h.t('SDK is disposed', { code: l.O.DISPOSED });
                    (this.lifetime.abort(t), this.rejectStartup(t), this.cleanup(), this.options.logger?.info('[WebView SDK] Session closed', this.getLogData()));
                }
                acceptContext(t, e) {
                    ((this.context = b(t)), (this.peerCapabilities = [...e]));
                }
                assertReady() {
                    if (this.state === i.DISPOSED) throw new h.t('SDK is disposed', { code: l.O.DISPOSED });
                    if (this.state !== i.READY) throw new h.t('SDK is not ready', { code: l.O.NOT_READY });
                }
                supports(t) {
                    return this.state === i.READY && this.peerCapabilities.includes(t);
                }
                getLogData(t) {
                    return { ...(this.context && { appSessionId: this.context.appSessionId }), ...(t instanceof h.t && { code: t.code }) };
                }
                cleanup() {
                    (this.removeStartupAbort(), this.handshakeScope?.cleanup(), this.onStop?.());
                }
            }
            class y {
                constructor(t) {
                    ((this.options = t), (this.pending = new Set()), (this.active = !1));
                }
                start() {
                    if (!this.active) {
                        this.active = !0;
                        try {
                            this.options.transport.start();
                        } catch (t) {
                            throw (this.options.onFailure(t), t);
                        }
                    }
                }
                stop() {
                    if (!this.active) return;
                    for (let t of ((this.active = !1), this.pending)) clearTimeout(t);
                    this.pending.clear();
                    let t = this.unsubscribe;
                    this.unsubscribe = void 0;
                    try {
                        t?.();
                    } catch (t) {
                        this.options.onFailure(t);
                    } finally {
                        try {
                            this.options.transport.stop();
                        } catch (t) {
                            this.options.onFailure(t);
                        }
                    }
                }
                post(t) {
                    if (this.active) {
                        try {
                            this.options.transport.post(t);
                        } catch (t) {
                            throw (this.options.onFailure(t), t);
                        }
                        this.onPosted?.();
                    }
                }
                onMessage(t) {
                    let e = this.options.transport.onMessage((e) => {
                        if (!this.active) return;
                        let s = setTimeout(() => {
                            (this.pending.delete(s),
                                this.active &&
                                    Promise.resolve()
                                        .then(() => t(e))
                                        .catch(this.options.onFailure));
                        }, 0);
                        this.pending.add(s);
                    });
                    return (
                        (this.unsubscribe = () => {
                            ((this.unsubscribe = void 0), e());
                        }),
                        this.unsubscribe
                    );
                }
            }
            class S {
                constructor(t, e) {
                    this.handshakeRegistrations = [];
                    let { handshakeTimeout: s = 1e4, requestTimeout: i = 1e4, logger: u } = t,
                        { actions: b, handlers: S } = ((t) => {
                            let e = new Map();
                            for (let s of t.actions ?? []) {
                                if (e.has(s.name) || s.name === r.M.OPEN || s.name === r.M.INIT)
                                    throw new h.t(`Duplicate or reserved action: ${s.name}`, { code: l.O.INVALID_CONFIGURATION });
                                e.set(s.name, { ...s });
                            }
                            let s = new Map();
                            for (let [i, r] of Object.entries(t.handlers ?? {}))
                                if (void 0 !== r) {
                                    if (!e.has(i)) throw new h.t(`Invalid incoming handler: ${i}`, { code: l.O.INVALID_CONFIGURATION });
                                    s.set(i, r);
                                }
                            return { actions: e, handlers: s };
                        })(t);
                    ((this.command = this.command.bind(this)),
                        (this.supports = this.supports.bind(this)),
                        (this.actions = b),
                        (this.logger = u),
                        (this.session = new m({ timeout: s, logger: u })),
                        (this.transport = new y({ transport: t.transport, onFailure: this.onTransportFailure.bind(this) })),
                        (this.bridge = (function (t) {
                            let { timeout: e, transport: s, compatibility: i } = t,
                                r = e ?? 1e4,
                                h = new Map(),
                                l = (function () {
                                    let t = new Map();
                                    return {
                                        enqueue(e, s) {
                                            let i,
                                                r,
                                                n = t.get(e);
                                            if (n) return n.promise;
                                            let o = new Promise((t, e) => {
                                                let n,
                                                    o = (t, e) => {
                                                        (n && (n(), (n = void 0)), t(e));
                                                    };
                                                ((i = (e) => o(t, e)),
                                                    (r = (t) => o(e, t)),
                                                    s?.signal &&
                                                        (n = (function (t, e) {
                                                            if (t.aborted) return (e(t.reason ?? new DOMException('Aborted', 'AbortError')), () => {});
                                                            let s = () => {
                                                                e(t.reason ?? new DOMException('Aborted', 'AbortError'));
                                                            };
                                                            return (
                                                                t.addEventListener('abort', s, { once: !0 }),
                                                                () => {
                                                                    t.removeEventListener('abort', s);
                                                                }
                                                            );
                                                        })(s.signal, r)));
                                            }).finally(() => {
                                                t.delete(e);
                                            });
                                            return (t.set(e, { promise: o, resolve: i, reject: r }), o);
                                        },
                                        resolve(e, s) {
                                            let i = t.get(e);
                                            return !!i && (i.resolve(s), !0);
                                        },
                                        reject(e, s) {
                                            let i = t.get(e);
                                            return !!i && (i.reject(s), !0);
                                        },
                                        clear() {
                                            if (!t.size) return;
                                            let e = new DOMException('Aborted', 'AbortError');
                                            for (let s of t.values()) s.reject(e);
                                        },
                                    };
                                })(),
                                d = async (t) => {
                                    var e;
                                    let s;
                                    try {
                                        s = JSON.parse(t);
                                    } catch {
                                        return;
                                    }
                                    if (
                                        !(
                                            'object' == typeof (e = s) &&
                                            null !== e &&
                                            'id' in e &&
                                            'refId' in e &&
                                            'type' in e &&
                                            'action' in e &&
                                            'payload' in e &&
                                            'error' in e
                                        )
                                    )
                                        return;
                                    if ('res' === s.type && s.refId) return void (s.error ? l.reject(s.refId, s.error) : l.resolve(s.refId, s.payload));
                                    let i = h.get(s.action);
                                    if (!i || i.type !== s.type) {
                                        if ('req' !== s.type) return;
                                        let t = { code: n.NO_HANDLER, message: `No handler for action "${s.action}"` };
                                        c({ id: a(), type: 'res', refId: s.id, action: s.action, payload: null, error: t });
                                        return;
                                    }
                                    if ('cmd' === s.type) return void i.callback(s.payload);
                                    try {
                                        let t = await i.callback(s.payload);
                                        c({ id: a(), type: 'res', refId: s.id, action: s.action, payload: t, error: null });
                                    } catch (e) {
                                        let t;
                                        ((t = o(e) ? { code: e.code, message: e.message, details: e.details } : { code: n.INTERNAL, message: 'Internal error' }),
                                            c({ id: a(), type: 'res', refId: s.id, action: s.action, payload: null, error: t }));
                                    }
                                },
                                c = (t) => {
                                    let e = JSON.stringify(t);
                                    s.post(e);
                                },
                                p = (t, e) => i?.supports(t, e) ?? !0,
                                u = !1;
                            return {
                                registerRequest: (t, e) => (h.set(t, { type: 'req', action: t, callback: e }), () => h.delete(t)),
                                sendRequest(t, e, s) {
                                    if (!p(t, 'req')) return Promise.reject(Error(`Bridge request is not supported: ${t}`));
                                    let i = a();
                                    if ((c({ id: i, refId: null, error: null, type: 'req', action: t, payload: e }), s?.timeout === 0))
                                        return l.enqueue(i, { signal: s.signal });
                                    let n = [AbortSignal.timeout(s?.timeout ?? r)];
                                    return (s?.signal && n.push(s.signal), l.enqueue(i, { signal: AbortSignal.any(n) }));
                                },
                                registerCommand: (t, e) => (h.set(t, { type: 'cmd', action: t, callback: e }), () => h.delete(t)),
                                sendCommand(t, e) {
                                    p(t, 'cmd') && c({ id: a(), refId: null, error: null, type: 'cmd', action: t, payload: e });
                                },
                                start() {
                                    u || (s.onMessage(d), s.start(), (u = !0));
                                },
                                stop() {
                                    u && (s.stop(), l.clear(), (u = !1));
                                },
                                supports: p,
                            };
                        })({ transport: this.transport, compatibility: { supports: this.supportsBridgeAction.bind(this) } })),
                        (this.unregisterHandlers = ((t) => {
                            let { bridge: e, actions: s, handlers: i } = t,
                                r = [];
                            for (let [n, o] of i)
                                if (s.get(n)?.type === d.X.REQUEST) {
                                    let s = c(o, t);
                                    r.push(e.registerRequest(n, s));
                                } else {
                                    let s = p(n, o, t);
                                    r.push(e.registerCommand(n, s));
                                }
                            return () => {
                                for (let t of r.splice(0)) t();
                            };
                        })({ bridge: this.bridge, actions: b, handlers: S, session: this.session, logger: u })),
                        (this.handshake = e(this.createSessionController([...S.keys()]))),
                        (this.session.onStart = this.onStart.bind(this)),
                        (this.session.onStop = this.onStop.bind(this)),
                        (this.transport.onPosted = this.handshake.posted),
                        (this.start = this.session.start.bind(this.session)),
                        (this.dispose = this.session.dispose.bind(this.session)),
                        (this.request = (
                            ({ bridge: t, session: e, timeout: s, supports: i, logger: r }) =>
                            async (n, o, a = {}) => {
                                let c,
                                    p = Date.now();
                                try {
                                    if ((e.assertReady(), !i(n, d.X.REQUEST))) throw new h.t(`Bridge request is not supported: ${n}`, { code: l.O.NO_HANDLER });
                                    if ((c = g(void 0 === a.timeout ? s : a.timeout, e.signal, a.signal)).signal.aborted) throw c.signal.reason;
                                    let u = await f(t, n, o, c.signal);
                                    return (
                                        r?.debug('[WebView SDK] Outgoing request completed successfully', { ...e.getLogData(), action: n, elapsedMs: Date.now() - p }), u
                                    );
                                } catch (t) {
                                    throw (
                                        c?.timedOut && r?.debug('[WebView SDK] Outgoing request timed out', { ...e.getLogData(t), action: n, elapsedMs: Date.now() - p }),
                                        t
                                    );
                                } finally {
                                    c?.cleanup();
                                }
                            }
                        )({ bridge: this.bridge, session: this.session, timeout: i, supports: this.supports, logger: u })));
                }
                get appSessionId() {
                    return this.session.appSessionId;
                }
                command(t, e) {
                    (this.session.assertReady(), this.supports(t, d.X.COMMAND) && this.bridge.sendCommand(t, e));
                }
                supports(t, e) {
                    let s = this.actions.get(t);
                    return void 0 !== s && (void 0 === e || s.type === e) && this.session.supports(t);
                }
                supportsBridgeAction(t, e) {
                    return t === r.M.OPEN || t === r.M.INIT || this.supports(t, e);
                }
                async onStart() {
                    (this.bridge.start(), (this.polyfillsReady = u()), await this.polyfillsReady, this.session.signal.aborted || this.handshake.start?.());
                }
                onStop() {
                    for (let t of (this.bridge.stop(), this.transport.stop(), this.unregisterHandlers(), this.handshakeRegistrations.splice(0))) t();
                }
                onTransportFailure(t) {
                    (this.logger?.error('[WebView SDK] Transport operation failed', this.session.getLogData(t)), this.session.fail(t));
                }
                createSessionController(t) {
                    return {
                        capabilities: t,
                        registerCommand: (t, e) => {
                            this.handshakeRegistrations.push(this.bridge.registerCommand(t, e));
                        },
                        registerRequest: (t, e) => {
                            this.handshakeRegistrations.push(this.bridge.registerRequest(t, async (t) => await e(t)));
                        },
                        sendCommand: (t, e) => this.bridge.sendCommand(t, e),
                        sendRequest: async (t, e) => {
                            await this.polyfillsReady;
                            let s = this.session.handshakeSignal;
                            if (s?.aborted) throw s.reason;
                            return await f(this.bridge, t, e, s);
                        },
                        acceptContext: this.session.acceptContext.bind(this.session),
                        ready: this.session.ready.bind(this.session),
                        fail: this.session.fail.bind(this.session),
                    };
                }
            }
            let I = (t) =>
                new S(t, (e) => {
                    let s = b({ ...t.context, capabilities: e.capabilities }),
                        i = !1;
                    return (
                        e.acceptContext(s, []),
                        e.registerCommand(r.M.OPEN, (t) => {
                            i || ((i = !0), e.acceptContext(s, t.capabilities), e.sendRequest(r.M.INIT, s).then(e.ready, e.fail));
                        }),
                        {}
                    );
                });
        },
        88475: (t, e, s) => {
            s.d(e, { N: () => r });
            var i = s(40763);
            let r = () => (t) => ({ name: t, type: i.X.COMMAND });
        },
    },
]);

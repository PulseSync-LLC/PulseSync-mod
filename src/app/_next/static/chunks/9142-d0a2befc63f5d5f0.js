(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9142],
    {
        14567: (e, t) => {
            (e.exports = function (e, t, n, o) {
                return JSON.stringify(e, s(t, o), n);
            }).getSerialize = s;
            function s(e, t) {
                var s = [],
                    n = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return s[0] === t ? '[Circular ~]' : '[Circular ~.' + n.slice(0, s.indexOf(t)).join('.') + ']';
                        }),
                    function (o, i) {
                        if (s.length > 0) {
                            var r = s.indexOf(this);
                            (~r ? s.splice(r + 1) : s.push(this), ~r ? n.splice(r, 1 / 0, o) : n.push(o), ~s.indexOf(i) && (i = t.call(this, o, i)));
                        } else s.push(i);
                        return null == e ? i : e.call(this, o, i);
                    }
                );
            }
        },
        15816: (e, t, s) => {
            'use strict';
            s.d(t, { u: () => p });
            var n = s(53548),
                o = s(32384),
                i = s(92009),
                r = s(90796),
                c = s(6890),
                a = s(62939),
                l = s(19025),
                d = s(58096),
                u = s(84429);
            let p = (0, i.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(r.I),
                    { hash: t } = (0, l.g)(),
                    { screen: s, tab: i } = (0, d.j)(),
                    p = (0, n.useContext)(a.k)?.session,
                    { current: h } = (0, n.useRef)(Symbol()),
                    E = !!s,
                    O = (n) => {
                        if (!e || !p || !s?.pageId || void 0 === t || !E) return !1;
                        let r = {
                            hash: t,
                            pageId: s.pageId,
                            pageStyle: s.pageStyle,
                            pagePlacement: s.pagePlacement,
                            mainObjectType: s.mainObjectType,
                            mainObjectId: s.mainObjectId,
                            skeletonId: s.skeletonId,
                            viewUuid: s.screenViewUuid,
                            ...(i ?? c.Ve),
                        };
                        return (n ? p.open(h, () => (0, o.Fn)(e, r)) : p.close(h, () => (0, o.PO)(e, r)), !0);
                    },
                    [f, g] = (0, n.useState)(() => ({ session: p, send: O, opened: !1 })),
                    m = f;
                (f.session !== p && g((m = { session: p, send: O, opened: !1 })),
                    (0, n.useInsertionEffect)(() => {
                        E && void 0 !== t && (m.send = O);
                    }, [m, t, E, O]));
                let T = (0, u.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, n.useEffect)(
                    () => (
                        T(m, !0),
                        () => {
                            (m.opened && T(m, !1), m.session?.release(h));
                        }
                    ),
                    [h, m, T],
                ),
                    (0, n.useEffect)(() => {
                        T(m, !0);
                    }, [m, t, E, T]));
            });
        },
        17017: (e, t, s) => {
            'use strict';
            var n;
            (s.d(t, { Z: () => n }),
                (function (e) {
                    ((e.METHOD_NOT_SUPPORTED = 'E_BEACON_METHOD_NOT_SUPPORTED'),
                        (e.NOT_AVAILABLE = 'E_BEACON_NOT_AVAILABLE'),
                        (e.QUEUE_FAILED = 'E_BEACON_QUEUE_FAILED'),
                        (e.NO_RESPONSE_DATA = 'E_BEACON_NO_RESPONSE_DATA'),
                        (e.RETRY_EXHAUSTED = 'E_BEACON_RETRY_EXHAUSTED'));
                })(n || (n = {})));
        },
        19840: (e, t, s) => {
            'use strict';
            (s.d(t, { G: () => o }), s(46606));
            var n = s(91136);
            class o extends n.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(e, t) {
                    (super(e, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: t.cause }),
                        (this.statusCode = t.statusCode),
                        Object.setPrototypeOf(this, o.prototype));
                }
            }
        },
        19996: (e, t, s) => {
            'use strict';
            s.d(t, { F: () => d });
            var n = s(88800),
                o = s(53548),
                i = s(92009),
                r = s(62939),
                c = s(25356),
                a = s(67890);
            let l = (e, t, s) => {
                    let n = e.createBlockViewSession(),
                        o = !1;
                    return { claimLoadedSession: () => (o ? null : ((o = !0), n)), client: e, identity: t, loadedSession: n, screenSession: s };
                },
                d = (0, i.B)(
                    { kind: 'provider', requiredProps: ['blockId', 'blockType', 'blockPosX', 'blockPosY', 'objectsCount'], scope: 'block' },
                    ({ blockId: e, blockIdForFrom: t, blockPosX: s, blockPosY: i, blockType: d, children: u, objectsCount: p }) => {
                        let h = (0, a.N)(),
                            E = (0, o.useContext)(r.k)?.session,
                            O = [e, d, s, i].join(':'),
                            [f, g] = (0, o.useState)(() => l(h, O, E));
                        (f.client !== h || f.identity !== O || f.screenSession !== E) && g(l(h, O, E));
                        let m = (0, o.useMemo)(
                            () => ({
                                claimLoadedSession: f.claimLoadedSession,
                                loadedSession: f.loadedSession,
                                scope: { blockId: e, blockIdForFrom: t, blockPosX: s, blockPosY: i, blockType: d, objectsCount: p },
                            }),
                            [e, t, s, i, d, p, f.claimLoadedSession, f.loadedSession],
                        );
                        return (0, n.jsx)(c.p, { value: m, children: u });
                    },
                );
        },
        23248: (e, t, s) => {
            'use strict';
            s.d(t, { B: () => l });
            var n = s(88800),
                o = s(53548),
                i = s(92009),
                r = s(25356),
                c = s(69952),
                a = s(67890);
            let l = (0, i.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: t, objectPosX: s, objectPosY: i, objectType: l }) => {
                    let d = (0, a.N)(),
                        u = (0, o.useContext)(r.p)?.loadedSession,
                        p = [l, t, s, i].join(':'),
                        [h, E] = (0, o.useState)(() => ({ client: d, identity: p, blockSession: u, viewSession: d.createBlockViewSession() }));
                    (h.client !== d || h.identity !== p || h.blockSession !== u) &&
                        E({ client: d, identity: p, blockSession: u, viewSession: d.createBlockViewSession() });
                    let O = (0, o.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: t, objectPosX: s, objectPosY: i, objectType: l }, viewSession: h.viewSession }),
                        [t, s, i, l, h.viewSession],
                    );
                    return (0, n.jsx)(c.l, { value: O, children: e });
                },
            );
        },
        23877: (e, t, s) => {
            'use strict';
            var n;
            (s.d(t, { Q: () => o, c: () => n }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(n || (n = {})));
            let o = { [n.ERROR]: 'error', [n.WARNING]: 'warn', [n.INFO]: 'info', [n.DEBUG]: 'debug', [n.TRACE]: 'trace' };
        },
        44084: (e, t, s) => {
            'use strict';
            s.d(t, { r: () => i });
            var n = s(23877),
                o = s(74021);
            class i extends o.q {
                disableLogToConsole;
                constructor(e) {
                    (super(e), (this.disableLogToConsole = e.disableLogToConsole));
                }
                info(e, t) {
                    this.maxLogLevel >= n.c.INFO && this.logToConsole(n.c.INFO, e, t);
                }
                debug(e, t) {
                    this.maxLogLevel >= n.c.DEBUG && this.logToConsole(n.c.DEBUG, e, t);
                }
                trace(e, t) {
                    this.maxLogLevel >= n.c.TRACE && this.logToConsole(n.c.TRACE, e, t);
                }
                warn(e, t) {
                    (this.maxLogLevel >= n.c.WARNING && this.logToConsole(n.c.WARNING, e, t), this.sendToErrorBooster(n.c.WARNING, e, t));
                }
                error(e, t) {
                    (this.maxLogLevel >= n.c.ERROR && this.logToConsole(n.c.ERROR, e, t), this.sendToErrorBooster(n.c.ERROR, e, t));
                }
                log(e, t) {
                    this.logToConsole(n.c.INFO, e, t);
                }
                logToConsole(e, t, s) {
                    if (this.disableLogToConsole) return;
                    let o = n.Q[e];
                    console[o](...this.formatMessage(e, t, s));
                }
                sendToErrorBooster(e, t, s) {
                    window.Ya.Rum.logError({ message: t, level: e, additional: { data: s ? this.obfuscateData({ ...this.additionalData, ...s }) : {} } });
                }
            }
        },
        46606: (e, t, s) => {
            'use strict';
            var n;
            (s.d(t, { X: () => n }),
                (function (e) {
                    ((e[(e.NOT_MODIFIED = 304)] = 'NOT_MODIFIED'),
                        (e[(e.NOT_FOUND = 404)] = 'NOT_FOUND'),
                        (e[(e.BAD_REQUEST = 400)] = 'BAD_REQUEST'),
                        (e[(e.REQUEST_TIMEOUT = 408)] = 'REQUEST_TIMEOUT'),
                        (e[(e.PRECONDITION_FAILED = 412)] = 'PRECONDITION_FAILED'),
                        (e[(e.TEAPOT = 418)] = 'TEAPOT'));
                })(n || (n = {})));
        },
        59886: (e, t, s) => {
            'use strict';
            s.d(t, { w: () => d });
            var n = s(53548),
                o = s(25356),
                i = s(905),
                r = s(69952),
                c = s(62939),
                a = s(55490),
                l = s(6890);
            let d = () => {
                let e = (0, n.useContext)(c.k),
                    t = e?.isReady ? e.scope : null,
                    s = (0, n.useContext)(a.F) ?? l.Ve,
                    d = (0, n.useContext)(i.S),
                    u = (0, n.useContext)(o.p),
                    p = (0, n.useContext)(r.l),
                    h = (0, n.useMemo)(() => (t && u ? { block: u.scope, filter: d, object: p?.scope ?? null, screen: t, tab: s } : null), [u, d, p, t, s]);
                return (0, n.useMemo)(() => (u && h ? { block: u, object: p, snapshot: h } : null), [u, p, h]);
            };
        },
        65338: (e, t, s) => {
            'use strict';
            s.d(t, { a: () => h });
            var n = s(88800),
                o = s(53548),
                i = s(62939),
                r = s(92009),
                c = s(67890),
                a = s(7356),
                l = s(32384),
                d = s(19025);
            let u = new WeakMap();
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
                        u.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                s = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                n = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                s();
                                            } finally {
                                                ((t = !1), e.length > 0 && n());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (s(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), n());
                                },
                            };
                        })();
                    (u.set(t, s), (this.queue = s));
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
            let h = (0, r.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...s }) => {
                    let r = (0, c.N)(),
                        u = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === a.DomainObjectType.NonApplicable))))(
                            s,
                        ),
                        [h, E] = (0, o.useState)(() => {
                            let e = new p(r.createScreenSession().screenViewUuid, r);
                            return { client: r, input: s, isReady: u, scope: u ? r.createScreenScope(s, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: s, to: n }) => {
                            let { hash: i } = (0, d.g)(),
                                r = (0, o.useRef)(void 0);
                            (0, o.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === r.current) {
                                    let { href: e, search: t } = window.location;
                                    r.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let o = r.current;
                                o &&
                                    s &&
                                    i &&
                                    ((r.current = null),
                                    (0, l.ID)(e, {
                                        pageId: a.AppScreen.Link,
                                        from: a.AppScreen.Link,
                                        to: n,
                                        hash: i,
                                        deepLink: o,
                                        entityType: a.EntityTypes.Deeplink,
                                        entityId: a.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, i, s, n]);
                        })({ client: r, enabled: t, isScreenReady: u, to: s.pageId }),
                        h.client !== r || h.input.pageId !== s.pageId || h.input.skeletonId !== s.skeletonId)
                    ) {
                        let t = new p(r.createScreenSession().screenViewUuid, r),
                            o = { client: r, input: s, isReady: u, scope: u ? r.createScreenScope(s, t) : null, session: t };
                        return (E(o), (0, n.jsx)(i.k, { value: o, children: e }));
                    }
                    if (
                        h.isReady !== u ||
                        h.input.mainObjectType !== s.mainObjectType ||
                        h.input.mainObjectId !== s.mainObjectId ||
                        h.input.displayReasonId !== s.displayReasonId ||
                        h.input.pageIdForFrom !== s.pageIdForFrom ||
                        h.input.pagePlacement !== s.pagePlacement ||
                        h.input.pageStyle !== s.pageStyle
                    ) {
                        let t = { ...h, input: s, isReady: u, scope: u ? r.createScreenScope(s, h.session) : null };
                        return (E(t), (0, n.jsx)(i.k, { value: t, children: e }));
                    }
                    return (0, n.jsx)(i.k, { value: h, children: e });
                },
            );
        },
        67618: (e, t, s) => {
            'use strict';
            s.d(t, { S: () => a });
            var n = s(53548),
                o = s(92009),
                i = s(67890),
                r = s(59886),
                c = s(84429);
            let a = (0, o.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, i.N)(),
                    t = (0, r.w)(),
                    s = (0, n.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, c.c)((e) => {
                    t?.object &&
                        s &&
                        s.navigated({ ...e, from: e.from ?? t.snapshot.screen.pageId, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function s(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function n(e) {
                var n = [];
                return (function e(o) {
                    if (null === o || 'object' != typeof o) return o;
                    if (-1 !== n.indexOf(o)) return '[Circular]';
                    if ((n.push(o), 'function' == typeof o.toJSON))
                        try {
                            var i = e(o.toJSON());
                            return (n.pop(), i);
                        } catch (e) {
                            return s(e);
                        }
                    if (Array.isArray(o)) {
                        var r = o.map(e);
                        return (n.pop(), r);
                    }
                    var c = Object.keys(o).reduce(function (n, i) {
                        return (
                            (n[i] = e(
                                (function (e, n) {
                                    if (t.call(e, n))
                                        try {
                                            return e[n];
                                        } catch (e) {
                                            return s(e);
                                        }
                                    return e[n];
                                })(o, i),
                            )),
                            n
                        );
                    }, {});
                    return (n.pop(), c);
                })(e);
            }
            ((e.exports = function (e, t, s) {
                return JSON.stringify(n(e), t, s);
            }),
                (e.exports.ensureProperties = n));
        },
        74021: (e, t, s) => {
            'use strict';
            s.d(t, { q: () => a });
            var n = s(14567),
                o = s(243),
                i = s(62151),
                r = s(33396);
            let c = () => 'SECRET';
            class a {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: s }) {
                    ((this.maxLogLevel = t), (this.secureFields = s), (this.additionalData = e));
                }
                formatMessage(e, t, s = {}, o) {
                    let i,
                        c = String(t instanceof Error && t.stack ? t.stack : t),
                        a = (0, r.A)({ ...this.additionalData, ...s });
                    return (Object.keys(a).length && (i = this.obfuscateData(a)), o) ? `${c} ${n(i)}` : [c, i];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, o.A)(e, t) && (0, i.A)(e, t, c());
                    return e;
                }
            }
        },
        77451: (e, t, s) => {
            'use strict';
            s.d(t, { Jt: () => i, TF: () => c, hZ: () => r });
            var n = function () {
                return (n =
                    Object.assign ||
                    function (e) {
                        for (var t, s = 1, n = arguments.length; s < n; s++)
                            for (var o in (t = arguments[s])) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
                        return e;
                    }).apply(this, arguments);
            };
            function o(e, t) {
                if (!t) return '';
                var s = '; ' + e;
                return !0 === t ? s : s + '=' + t;
            }
            function i(e) {
                return (function (e) {
                    for (var t = {}, s = e ? e.split('; ') : [], n = 0; n < s.length; n++) {
                        var o = s[n].split('='),
                            i = o.slice(1).join('=');
                        '"' === i[0] && (i = i.slice(1, -1));
                        try {
                            t[decodeURIComponent(o[0])] = i.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
                        } catch (e) {}
                    }
                    return t;
                })(document.cookie)[e];
            }
            function r(e, t, s) {
                var i;
                document.cookie =
                    ((i = n({ path: '/' }, s)),
                    encodeURIComponent(e)
                        .replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent)
                        .replace(/\(/g, '%28')
                        .replace(/\)/g, '%29') +
                        '=' +
                        encodeURIComponent(t).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g, decodeURIComponent) +
                        (function (e) {
                            if ('number' == typeof e.expires) {
                                var t = new Date();
                                (t.setMilliseconds(t.getMilliseconds() + 864e5 * e.expires), (e.expires = t));
                            }
                            return (
                                o('Expires', e.expires ? e.expires.toUTCString() : '') +
                                o('Domain', e.domain) +
                                o('Path', e.path) +
                                o('Secure', e.secure) +
                                o('SameSite', e.sameSite)
                            );
                        })(i));
            }
            function c(e, t) {
                r(e, '', n(n({}, t), { expires: -1 }));
            }
        },
        89916: (e, t, s) => {
            'use strict';
            s.d(t, { GX: () => i.G, X1: () => n.X, m5: () => o.m });
            var n = s(46606),
                o = s(91136),
                i = s(19840);
            s(17017);
        },
        91136: (e, t, s) => {
            'use strict';
            s.d(t, { m: () => o });
            class n extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: s = 'E_INTERNAL', data: o = {}, ...i } = t,
                        r = e || 'Internal error';
                    (super(r, i), (this.message = r), (this.code = s), (this.data = o), (this.stack = Error(r).stack), Object.setPrototypeOf(this, n.prototype));
                }
            }
            class o extends n {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: t = 'E_HTTP_CLIENT', ...s } = {}) {
                    (super(e, { code: t, ...s }), Object.setPrototypeOf(this, o.prototype));
                }
            }
        },
    },
]);

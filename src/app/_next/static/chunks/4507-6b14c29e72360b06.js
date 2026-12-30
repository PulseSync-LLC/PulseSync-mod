(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4507],
    {
        662: (e, t, s) => {
            'use strict';
            s.d(t, { BL: () => d, Gv: () => u, L5: () => c });
            var n = s(53548),
                o = typeof window > 'u',
                i = !o,
                { innerWidth: r = 0, innerHeight: l = 0 } = o ? {} : window,
                a = { threshold: 0, preflightCheck: !0 };
            function c(e, t = 'data-intersection-property-id') {
                return e?.getAttribute?.(t) ?? e.attributes[0];
            }
            function u(e, t) {
                let s = new IntersectionObserver((t) => {
                    t.forEach((t) => {
                        e(t, s);
                    });
                }, t);
                return s;
            }
            function d(e, t, s) {
                let [{ freezeOnceVisible: d, preflightCheck: h, ..._ }, p = !1] = 'boolean' == typeof t || void 0 === t ? [a, t] : [{ ...a, ...t }, s],
                    [m, f] = (0, n.useState)({}),
                    g = (0, n.useRef)(new Set()),
                    v = (0, n.useMemo)(
                        () =>
                            p || o
                                ? null
                                : u((e) => {
                                      let t = c(e.target);
                                      if (t && v) {
                                          if (g.current.has(t)) return;
                                          (f((s) => ({ ...s, [t]: { isIntersecting: e.isIntersecting } })),
                                              d && e.isIntersecting && (g.current.add(t), v.unobserve(e.target)));
                                      }
                                  }, _),
                        [p],
                    );
                return (
                    i &&
                        (0, n.useLayoutEffect)(
                            () => (
                                v &&
                                    !p &&
                                    e.forEach((e) => {
                                        if (e.current) {
                                            let t = !1;
                                            if (
                                                h &&
                                                (t = (function (e) {
                                                    let { top: t, right: s, bottom: n, left: o } = e.getBoundingClientRect();
                                                    return ((t >= 0 && t <= l) || (n >= 0 && n <= l)) && ((o >= 0 && o <= r) || (s >= 0 && s <= r));
                                                })(e.current))
                                            ) {
                                                let t = c(e.current);
                                                f((e) => ({ ...e, [t]: { isIntersecting: !0 } }));
                                            }
                                            t || v.observe(e.current);
                                        }
                                    }),
                                () => {
                                    v && v.disconnect();
                                }
                            ),
                            [p, v, e.length],
                        ),
                    m
                );
            }
        },
        1952: (e, t, s) => {
            'use strict';
            s.d(t, { W: () => r });
            var n = s(12540),
                o = s(88800),
                i = {
                    root: '_root_7jbnn_1',
                    root_active: '_root_active_7jbnn_12',
                    'gradient-horizontal': '_gradient-horizontal_7jbnn_1',
                    root_radius_xs: '_root_radius_xs_7jbnn_20',
                    root_radius_s: '_root_radius_s_7jbnn_23',
                    root_radius_m: '_root_radius_m_7jbnn_26',
                    root_radius_l: '_root_radius_l_7jbnn_29',
                    root_radius_xl: '_root_radius_xl_7jbnn_32',
                    root_radius_xxl: '_root_radius_xxl_7jbnn_35',
                    root_radius_xxxl: '_root_radius_xxxl_7jbnn_38',
                    root_radius_round: '_root_radius_round_7jbnn_41',
                };
            function r(e) {
                let { isActive: t, className: s, radius: r = 'm', width: l, height: a, children: c, ...u } = e,
                    d = {};
                return (
                    void 0 !== l && (d.width = 'string' == typeof l ? l : ''.concat(l, 'px')),
                    void 0 !== a && (d.height = 'string' == typeof a ? a : ''.concat(a, 'px')),
                    (0, o.jsx)('div', {
                        className: (0, n.t)(i.root, i['root_radius_'.concat(r)], { [i.root_active]: t }, s),
                        'aria-live': t ? 'polite' : 'off',
                        'aria-busy': t,
                        ...u,
                        style: d,
                        children: c,
                    })
                );
            }
        },
        2111: (e, t, s) => {
            'use strict';
            var n, o;
            (s.d(t, { n: () => o, o: () => n }),
                (function (e) {
                    ((e.ARTIST = 'artist'),
                        (e.ALBUM = 'album'),
                        (e.TRACK = 'track'),
                        (e.PLAYLIST = 'playlist'),
                        (e.USER = 'user'),
                        (e.VIDEO = 'video'),
                        (e.CLIP = 'clip'),
                        (e.PODCAST = 'podcast'),
                        (e.PODCAST_EPISODE = 'podcast_episode'),
                        (e.WAVE = 'wave'),
                        (e.GENRE = 'genre'),
                        (e.SEARCH_PAGE = 'search-page'));
                })(n || (n = {})),
                (function (e) {
                    ((e.PLAY = 'play'), (e.FRIDGE = 'fridge'), (e.NAVIGATE = 'navigate'), (e.LIKE = 'like'));
                })(o || (o = {})));
        },
        7600: (e, t, s) => {
            'use strict';
            s.d(t, { S: () => a });
            var n = s(53548),
                o = s(58779),
                i = s(51360),
                r = s(74304),
                l = s(61647);
            let a = (0, o.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, i.N)(),
                    t = (0, r.w)(),
                    s = (0, n.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)((e) => {
                    t?.object &&
                        s &&
                        s.navigated({ ...e, from: e.from ?? t.snapshot.screen.pageId, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        10889: (e, t, s) => {
            'use strict';
            s.d(t, { C: () => i });
            var n = s(25005),
                o = s(53548),
                i = ({ isEnabled: e = !0, onClick: t, shouldStartFromUnscale: s }) => {
                    let { state: i, toggleFalse: r, toggleTrue: l } = (0, n.e)(!1),
                        { state: a, toggleFalse: c, toggleTrue: u } = (0, n.e)(!1),
                        d = (0, o.useCallback)(
                            (n) => {
                                (t?.(n), e && (s ? u() : l()), n.stopPropagation(), n.preventDefault());
                            },
                            [e, t, s, l, u],
                        );
                    return {
                        handleAnimationEnd: (0, o.useCallback)(() => {
                            (r(), c());
                        }, [r, c]),
                        handleClick: d,
                        scaleAnimation: i,
                        unscaleAnimation: a,
                    };
                };
        },
        11558: (e, t, s) => {
            'use strict';
            s.d(t, { A: () => u });
            var n = s(27403),
                o = s(21891),
                i = s(9330),
                r = 1 / 0;
            let l = function (e) {
                var t,
                    s = (t = e) ? ((t = (0, i.A)(t)) === r || t === -r ? (t < 0 ? -1 : 1) * 17976931348623157e292 : t == t ? t : 0) : 0 === t ? t : 0,
                    n = s % 1;
                return s == s ? (n ? s - n : s) : 0;
            };
            var a = Math.ceil,
                c = Math.max;
            let u = function (e, t, s) {
                t = (s ? (0, o.A)(e, t, s) : void 0 === t) ? 1 : c(l(t), 0);
                var i = null == e ? 0 : e.length;
                if (!i || t < 1) return [];
                for (var r = 0, u = 0, d = Array(a(i / t)); r < i;) d[u++] = (0, n.A)(e, r, (r += t));
                return d;
            };
        },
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
        16992: (e, t, s) => {
            'use strict';
            s.d(t, { $: () => a });
            var n = s(95958),
                o = s(3176),
                i = s(50273),
                r = s(57276);
            let l = function (e) {
                if (!(0, i.A)(e)) return !1;
                var t = (0, o.A)(e);
                return '[object Error]' == t || '[object DOMException]' == t || ('string' == typeof e.message && 'string' == typeof e.name && !(0, r.A)(e));
            };
            function a(e, t) {
                let s = ((e) => {
                        try {
                            return l(e) ? e : Error(String(e));
                        } catch {
                            return Error('Unknown error');
                        }
                    })(t),
                    o = { [n.R8]: s.message };
                return ('code' in s && ('string' == typeof s.code || 'number' == typeof s.code) && (o[n.Vj] = s.code), [{ name: s.name, message: e, stack: s.stack }, o]);
            }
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
        17533: (e, t, s) => {
            'use strict';
            s.d(t, { I: () => d });
            var n = s(53548),
                o = s(97342),
                i = s(58779),
                r = s(21450),
                l = s(98504),
                a = s(64179),
                c = s(21646),
                u = s(61647);
            let d = (0, i.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(r.I),
                    { hash: t } = (0, a.g)(),
                    { screen: s, tab: i } = (0, c.j)();
                return (0, u.c)((n) => {
                    e &&
                        s &&
                        void 0 !== t &&
                        (0, o.rw)(e, {
                            ...n,
                            hash: t,
                            pageId: s.pageId,
                            pageStyle: s.pageStyle,
                            pagePlacement: s.pagePlacement,
                            skeletonId: s.skeletonId,
                            mainObjectType: s.mainObjectType,
                            mainObjectId: s.mainObjectId,
                            ...(i ?? l.Ve),
                        });
                });
            });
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
        21377: (e, t, s) => {
            'use strict';
            var n;
            (s.d(t, { z: () => n }),
                (function (e) {
                    ((e.NOT_FOUND = 'NOT_FOUND'),
                        (e.INVALID_SEEDS = 'INVALID_SEEDS'),
                        (e.ROOM_DUPLICATION = 'ROOM_DUPLICATION'),
                        (e.ROOM_NOT_FOUND = 'ROOM_NOT_FOUND'),
                        (e.ROOM_LIMIT_EXCEEDED = 'ROOM_LIMIT_EXCEEDED'));
                })(n || (n = {})));
        },
        21891: (e, t, s) => {
            'use strict';
            s.d(t, { A: () => l });
            var n = s(44815),
                o = s(83169),
                i = s(19642),
                r = s(30918);
            let l = function (e, t, s) {
                if (!(0, r.A)(s)) return !1;
                var l = typeof t;
                return ('number' == l ? !!((0, o.A)(s) && (0, i.A)(t, s.length)) : 'string' == l && t in s) && (0, n.A)(s[t], e);
            };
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
        27403: (e, t, s) => {
            'use strict';
            s.d(t, { A: () => n });
            let n = function (e, t, s) {
                var n = -1,
                    o = e.length;
                (t < 0 && (t = -t > o ? 0 : o + t), (s = s > o ? o : s) < 0 && (s += o), (o = t > s ? 0 : (s - t) >>> 0), (t >>>= 0));
                for (var i = Array(o); ++n < o;) i[n] = e[n + t];
                return i;
            };
        },
        31266: (e, t, s) => {
            'use strict';
            s.d(t, { F: () => u });
            var n = s(88800),
                o = s(53548),
                i = s(58779),
                r = s(68573),
                l = s(86722),
                a = s(51360);
            let c = (e, t, s) => {
                    let n = e.createBlockViewSession(),
                        o = !1;
                    return { claimLoadedSession: () => (o ? null : ((o = !0), n)), client: e, identity: t, loadedSession: n, screenSession: s };
                },
                u = (0, i.B)(
                    { kind: 'provider', requiredProps: ['blockId', 'blockType', 'blockPosX', 'blockPosY', 'objectsCount'], scope: 'block' },
                    ({ blockId: e, blockIdForFrom: t, blockPosX: s, blockPosY: i, blockType: u, children: d, objectsCount: h }) => {
                        let _ = (0, a.N)(),
                            p = (0, o.useContext)(r.k)?.session,
                            m = [e, u, s, i].join(':'),
                            [f, g] = (0, o.useState)(() => c(_, m, p));
                        (f.client !== _ || f.identity !== m || f.screenSession !== p) && g(c(_, m, p));
                        let v = (0, o.useMemo)(
                            () => ({
                                claimLoadedSession: f.claimLoadedSession,
                                loadedSession: f.loadedSession,
                                scope: { blockId: e, blockIdForFrom: t, blockPosX: s, blockPosY: i, blockType: u, objectsCount: h },
                            }),
                            [e, t, s, i, u, h, f.claimLoadedSession, f.loadedSession],
                        );
                        return (0, n.jsx)(l.p, { value: v, children: d });
                    },
                );
        },
        37322: (e, t, s) => {
            'use strict';
            s.d(t, { t: () => l });
            var n = s(12540),
                o = s(24767),
                i = s(88800),
                r = { root: '_root_bjogd_1' },
                l = ({ children: e, className: t, size: s = 's', ...l }) =>
                    (0, i.jsx)(o.t, { variant: 'div', type: 'text', size: s, lineClamp: 1, className: (0, n.t)(r.root, t), ...l, children: e });
        },
        37848: (e, t, s) => {
            'use strict';
            s.d(t, { a: () => _ });
            var n = s(88800),
                o = s(53548),
                i = s(68573),
                r = s(58779),
                l = s(51360),
                a = s(80822),
                c = s(97342),
                u = s(64179);
            let d = new WeakMap();
            class h {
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
                        d.get(t) ??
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
                    (d.set(t, s), (this.queue = s));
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
            let _ = (0, r.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...s }) => {
                    let r = (0, l.N)(),
                        d = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === a.DomainObjectType.NonApplicable))))(
                            s,
                        ),
                        [_, p] = (0, o.useState)(() => {
                            let e = new h(r.createScreenSession().screenViewUuid, r);
                            return { client: r, input: s, isReady: d, scope: d ? r.createScreenScope(s, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: s, to: n }) => {
                            let { hash: i } = (0, u.g)(),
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
                                    (0, c.ID)(e, {
                                        pageId: a.AppScreen.Link,
                                        from: a.AppScreen.Link,
                                        to: n,
                                        hash: i,
                                        deepLink: o,
                                        entityType: a.EntityTypes.Deeplink,
                                        entityId: a.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, i, s, n]);
                        })({ client: r, enabled: t, isScreenReady: d, to: s.pageId }),
                        _.client !== r || _.input.pageId !== s.pageId || _.input.skeletonId !== s.skeletonId)
                    ) {
                        let t = new h(r.createScreenSession().screenViewUuid, r),
                            o = { client: r, input: s, isReady: d, scope: d ? r.createScreenScope(s, t) : null, session: t };
                        return (p(o), (0, n.jsx)(i.k, { value: o, children: e }));
                    }
                    if (
                        _.isReady !== d ||
                        _.input.mainObjectType !== s.mainObjectType ||
                        _.input.mainObjectId !== s.mainObjectId ||
                        _.input.displayReasonId !== s.displayReasonId ||
                        _.input.pageIdForFrom !== s.pageIdForFrom ||
                        _.input.pagePlacement !== s.pagePlacement ||
                        _.input.pageStyle !== s.pageStyle
                    ) {
                        let t = { ..._, input: s, isReady: d, scope: d ? r.createScreenScope(s, _.session) : null };
                        return (p(t), (0, n.jsx)(i.k, { value: t, children: e }));
                    }
                    return (0, n.jsx)(i.k, { value: _, children: e });
                },
            );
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
        46640: (e, t, s) => {
            'use strict';
            s.d(t, { D: () => a });
            var n = s(53548),
                o = s(58779),
                i = s(51360),
                r = s(74304),
                l = s(61647);
            let a = (0, o.n)({ event: 'LandingBlock.ActionPerformed', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, i.N)(),
                    t = (0, r.w)(),
                    s = (0, n.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)((e) => {
                    t?.object && s && s.actionPerformed({ ...e, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        52104: (e, t, s) => {
            'use strict';
            s.d(t, { g: () => a });
            var n = s(53548),
                o = s(58779),
                i = s(51360),
                r = s(74304),
                l = s(61647);
            let a = (0, o.n)({ event: 'LandingBlock.Started', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, i.N)(),
                    t = (0, r.w)(),
                    s = (0, n.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)(() => {
                    s?.started();
                });
            });
        },
        53470: (e, t, s) => {
            'use strict';
            var n;
            (s.d(t, { $: () => n }),
                (function (e) {
                    ((e.RU = 'ru'),
                        (e.EN = 'en'),
                        (e.UK = 'uk'),
                        (e.BE = 'be'),
                        (e.KK = 'kk'),
                        (e.HY = 'hy'),
                        (e.AZ = 'az'),
                        (e.KA = 'ka'),
                        (e.HE = 'he'),
                        (e.UZ = 'uz'),
                        (e.TG = 'tg'),
                        (e.TR = 'tr'),
                        (e.JA = 'ja'),
                        (e.ZH = 'zh'),
                        (e.KO = 'ko'),
                        (e.TH = 'th'),
                        (e.ID = 'id'),
                        (e.DE = 'de'),
                        (e.EL = 'el'),
                        (e.RO = 'ro'),
                        (e.MO = 'mo'),
                        (e.AR = 'ar'));
                })(n || (n = {})));
        },
        56949: (e, t, s) => {
            'use strict';
            s.d(t, { Te: () => O, XW: () => y });
            var n = s(53548),
                o = s(53405);
            function i(e, t, s) {
                let n,
                    o = s.initialDeps ?? [];
                function i() {
                    var i, r, l, a;
                    let c, u;
                    s.key && (null == (i = s.debug) ? void 0 : i.call(s)) && (c = Date.now());
                    let d = e();
                    if (!(d.length !== o.length || d.some((e, t) => o[t] !== e))) return n;
                    if (
                        ((o = d),
                        s.key && (null == (r = s.debug) ? void 0 : r.call(s)) && (u = Date.now()),
                        (n = t(...d)),
                        s.key && (null == (l = s.debug) ? void 0 : l.call(s)))
                    ) {
                        let e = Math.round((Date.now() - c) * 100) / 100,
                            t = Math.round((Date.now() - u) * 100) / 100,
                            n = t / 16,
                            o = (e, t) => {
                                for (e = String(e); e.length < t;) e = ' ' + e;
                                return e;
                            };
                        console.info(
                            `%c⏱ ${o(t, 5)} /${o(e, 5)} ms`,
                            `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * n, 120))}deg 100% 31%);`,
                            null == s ? void 0 : s.key,
                        );
                    }
                    return (null == (a = null == s ? void 0 : s.onChange) || a.call(s, n), n);
                }
                return (
                    (i.updateDeps = (e) => {
                        o = e;
                    }),
                    i
                );
            }
            function r(e, t) {
                if (void 0 !== e) return e;
                throw Error(`Unexpected undefined${t ? `: ${t}` : ''}`);
            }
            let l = (e, t, s) => {
                    let n;
                    return function (...o) {
                        (e.clearTimeout(n), (n = e.setTimeout(() => t.apply(this, o), s)));
                    };
                },
                a = (e) => e,
                c = (e) => {
                    let t = Math.max(e.startIndex - e.overscan, 0),
                        s = Math.min(e.endIndex + e.overscan, e.count - 1),
                        n = [];
                    for (let e = t; e <= s; e++) n.push(e);
                    return n;
                },
                u = (e, t) => {
                    let s = e.scrollElement;
                    if (!s) return;
                    let n = e.targetWindow;
                    if (!n) return;
                    let o = (e) => {
                        let { width: s, height: n } = e;
                        t({ width: Math.round(s), height: Math.round(n) });
                    };
                    if ((o(s.getBoundingClientRect()), !n.ResizeObserver)) return () => {};
                    let i = new n.ResizeObserver((t) => {
                        let n = () => {
                            let e = t[0];
                            if (null == e ? void 0 : e.borderBoxSize) {
                                let t = e.borderBoxSize[0];
                                if (t) return void o({ width: t.inlineSize, height: t.blockSize });
                            }
                            o(s.getBoundingClientRect());
                        };
                        e.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(n) : n();
                    });
                    return (
                        i.observe(s, { box: 'border-box' }),
                        () => {
                            i.unobserve(s);
                        }
                    );
                },
                d = { passive: !0 },
                h = (e, t) => {
                    let s = e.scrollElement;
                    if (!s) return;
                    let n = () => {
                        t({ width: s.innerWidth, height: s.innerHeight });
                    };
                    return (
                        n(),
                        s.addEventListener('resize', n, d),
                        () => {
                            s.removeEventListener('resize', n);
                        }
                    );
                },
                _ = 'undefined' == typeof window || 'onscrollend' in window,
                p = (e, t) => {
                    let s = e.scrollElement;
                    if (!s) return;
                    let n = e.targetWindow;
                    if (!n) return;
                    let o = 0,
                        i =
                            e.options.useScrollendEvent && _
                                ? () => void 0
                                : l(
                                      n,
                                      () => {
                                          t(o, !1);
                                      },
                                      e.options.isScrollingResetDelay,
                                  ),
                        r = (n) => () => {
                            let { horizontal: r, isRtl: l } = e.options;
                            ((o = r ? s.scrollLeft * ((l && -1) || 1) : s.scrollTop), i(), t(o, n));
                        },
                        a = r(!0),
                        c = r(!1);
                    (c(), s.addEventListener('scroll', a, d));
                    let u = e.options.useScrollendEvent && _;
                    return (
                        u && s.addEventListener('scrollend', c, d),
                        () => {
                            (s.removeEventListener('scroll', a), u && s.removeEventListener('scrollend', c));
                        }
                    );
                },
                m = (e, t) => {
                    let s = e.scrollElement;
                    if (!s) return;
                    let n = e.targetWindow;
                    if (!n) return;
                    let o = 0,
                        i =
                            e.options.useScrollendEvent && _
                                ? () => void 0
                                : l(
                                      n,
                                      () => {
                                          t(o, !1);
                                      },
                                      e.options.isScrollingResetDelay,
                                  ),
                        r = (n) => () => {
                            ((o = s[e.options.horizontal ? 'scrollX' : 'scrollY']), i(), t(o, n));
                        },
                        a = r(!0),
                        c = r(!1);
                    (c(), s.addEventListener('scroll', a, d));
                    let u = e.options.useScrollendEvent && _;
                    return (
                        u && s.addEventListener('scrollend', c, d),
                        () => {
                            (s.removeEventListener('scroll', a), u && s.removeEventListener('scrollend', c));
                        }
                    );
                },
                f = (e, t, s) => {
                    if (null == t ? void 0 : t.borderBoxSize) {
                        let e = t.borderBoxSize[0];
                        if (e) return Math.round(e[s.options.horizontal ? 'inlineSize' : 'blockSize']);
                    }
                    return Math.round(e.getBoundingClientRect()[s.options.horizontal ? 'width' : 'height']);
                },
                g = (e, { adjustments: t = 0, behavior: s }, n) => {
                    var o, i;
                    null == (i = null == (o = n.scrollElement) ? void 0 : o.scrollTo) || i.call(o, { [n.options.horizontal ? 'left' : 'top']: e + t, behavior: s });
                },
                v = (e, { adjustments: t = 0, behavior: s }, n) => {
                    var o, i;
                    null == (i = null == (o = n.scrollElement) ? void 0 : o.scrollTo) || i.call(o, { [n.options.horizontal ? 'left' : 'top']: e + t, behavior: s });
                };
            class E {
                constructor(e) {
                    ((this.unsubs = []),
                        (this.scrollElement = null),
                        (this.targetWindow = null),
                        (this.isScrolling = !1),
                        (this.scrollToIndexTimeoutId = null),
                        (this.measurementsCache = []),
                        (this.itemSizeCache = new Map()),
                        (this.pendingMeasuredCacheIndexes = []),
                        (this.scrollRect = null),
                        (this.scrollOffset = null),
                        (this.scrollDirection = null),
                        (this.scrollAdjustments = 0),
                        (this.elementsCache = new Map()),
                        (this.observer = (() => {
                            let e = null,
                                t = () =>
                                    e ||
                                    (this.targetWindow && this.targetWindow.ResizeObserver
                                        ? (e = new this.targetWindow.ResizeObserver((e) => {
                                              e.forEach((e) => {
                                                  let t = () => {
                                                      this._measureElement(e.target, e);
                                                  };
                                                  this.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(t) : t();
                                              });
                                          }))
                                        : null);
                            return {
                                disconnect: () => {
                                    var s;
                                    (null == (s = t()) || s.disconnect(), (e = null));
                                },
                                observe: (e) => {
                                    var s;
                                    return null == (s = t()) ? void 0 : s.observe(e, { box: 'border-box' });
                                },
                                unobserve: (e) => {
                                    var s;
                                    return null == (s = t()) ? void 0 : s.unobserve(e);
                                },
                            };
                        })()),
                        (this.range = null),
                        (this.setOptions = (e) => {
                            (Object.entries(e).forEach(([t, s]) => {
                                void 0 === s && delete e[t];
                            }),
                                (this.options = {
                                    debug: !1,
                                    initialOffset: 0,
                                    overscan: 1,
                                    paddingStart: 0,
                                    paddingEnd: 0,
                                    scrollPaddingStart: 0,
                                    scrollPaddingEnd: 0,
                                    horizontal: !1,
                                    getItemKey: a,
                                    rangeExtractor: c,
                                    onChange: () => {},
                                    measureElement: f,
                                    initialRect: { width: 0, height: 0 },
                                    scrollMargin: 0,
                                    gap: 0,
                                    indexAttribute: 'data-index',
                                    initialMeasurementsCache: [],
                                    lanes: 1,
                                    isScrollingResetDelay: 150,
                                    enabled: !0,
                                    isRtl: !1,
                                    useScrollendEvent: !1,
                                    useAnimationFrameWithResizeObserver: !1,
                                    ...e,
                                }));
                        }),
                        (this.notify = (e) => {
                            var t, s;
                            null == (s = (t = this.options).onChange) || s.call(t, this, e);
                        }),
                        (this.maybeNotify = i(
                            () => (this.calculateRange(), [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null]),
                            (e) => {
                                this.notify(e);
                            },
                            {
                                key: !1,
                                debug: () => this.options.debug,
                                initialDeps: [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null],
                            },
                        )),
                        (this.cleanup = () => {
                            (this.unsubs.filter(Boolean).forEach((e) => e()),
                                (this.unsubs = []),
                                this.observer.disconnect(),
                                (this.scrollElement = null),
                                (this.targetWindow = null));
                        }),
                        (this._didMount = () => () => {
                            this.cleanup();
                        }),
                        (this._willUpdate = () => {
                            var e;
                            let t = this.options.enabled ? this.options.getScrollElement() : null;
                            if (this.scrollElement !== t) {
                                if ((this.cleanup(), !t)) return void this.maybeNotify();
                                ((this.scrollElement = t),
                                    this.scrollElement && 'ownerDocument' in this.scrollElement
                                        ? (this.targetWindow = this.scrollElement.ownerDocument.defaultView)
                                        : (this.targetWindow = (null == (e = this.scrollElement) ? void 0 : e.window) ?? null),
                                    this.elementsCache.forEach((e) => {
                                        this.observer.observe(e);
                                    }),
                                    this._scrollToOffset(this.getScrollOffset(), { adjustments: void 0, behavior: void 0 }),
                                    this.unsubs.push(
                                        this.options.observeElementRect(this, (e) => {
                                            ((this.scrollRect = e), this.maybeNotify());
                                        }),
                                    ),
                                    this.unsubs.push(
                                        this.options.observeElementOffset(this, (e, t) => {
                                            ((this.scrollAdjustments = 0),
                                                (this.scrollDirection = t ? (this.getScrollOffset() < e ? 'forward' : 'backward') : null),
                                                (this.scrollOffset = e),
                                                (this.isScrolling = t),
                                                this.maybeNotify());
                                        }),
                                    ));
                            }
                        }),
                        (this.getSize = () =>
                            this.options.enabled
                                ? ((this.scrollRect = this.scrollRect ?? this.options.initialRect), this.scrollRect[this.options.horizontal ? 'width' : 'height'])
                                : ((this.scrollRect = null), 0)),
                        (this.getScrollOffset = () =>
                            this.options.enabled
                                ? ((this.scrollOffset =
                                      this.scrollOffset ?? ('function' == typeof this.options.initialOffset ? this.options.initialOffset() : this.options.initialOffset)),
                                  this.scrollOffset)
                                : ((this.scrollOffset = null), 0)),
                        (this.getFurthestMeasurement = (e, t) => {
                            let s = new Map(),
                                n = new Map();
                            for (let o = t - 1; o >= 0; o--) {
                                let t = e[o];
                                if (s.has(t.lane)) continue;
                                let i = n.get(t.lane);
                                if ((null == i || t.end > i.end ? n.set(t.lane, t) : t.end < i.end && s.set(t.lane, !0), s.size === this.options.lanes)) break;
                            }
                            return n.size === this.options.lanes
                                ? Array.from(n.values()).sort((e, t) => (e.end === t.end ? e.index - t.index : e.end - t.end))[0]
                                : void 0;
                        }),
                        (this.getMeasurementOptions = i(
                            () => [this.options.count, this.options.paddingStart, this.options.scrollMargin, this.options.getItemKey, this.options.enabled],
                            (e, t, s, n, o) => ((this.pendingMeasuredCacheIndexes = []), { count: e, paddingStart: t, scrollMargin: s, getItemKey: n, enabled: o }),
                            { key: !1 },
                        )),
                        (this.getMeasurements = i(
                            () => [this.getMeasurementOptions(), this.itemSizeCache],
                            ({ count: e, paddingStart: t, scrollMargin: s, getItemKey: n, enabled: o }, i) => {
                                if (!o) return ((this.measurementsCache = []), this.itemSizeCache.clear(), []);
                                0 === this.measurementsCache.length &&
                                    ((this.measurementsCache = this.options.initialMeasurementsCache),
                                    this.measurementsCache.forEach((e) => {
                                        this.itemSizeCache.set(e.key, e.size);
                                    }));
                                let r = this.pendingMeasuredCacheIndexes.length > 0 ? Math.min(...this.pendingMeasuredCacheIndexes) : 0;
                                this.pendingMeasuredCacheIndexes = [];
                                let l = this.measurementsCache.slice(0, r);
                                for (let o = r; o < e; o++) {
                                    let e = n(o),
                                        r = 1 === this.options.lanes ? l[o - 1] : this.getFurthestMeasurement(l, o),
                                        a = r ? r.end + this.options.gap : t + s,
                                        c = i.get(e),
                                        u = 'number' == typeof c ? c : this.options.estimateSize(o),
                                        d = a + u,
                                        h = r ? r.lane : o % this.options.lanes;
                                    l[o] = { index: o, start: a, size: u, end: d, key: e, lane: h };
                                }
                                return ((this.measurementsCache = l), l);
                            },
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.calculateRange = i(
                            () => [this.getMeasurements(), this.getSize(), this.getScrollOffset(), this.options.lanes],
                            (e, t, s, n) =>
                                (this.range =
                                    e.length > 0 && t > 0
                                        ? (function ({ measurements: e, outerSize: t, scrollOffset: s, lanes: n }) {
                                              let o = e.length - 1,
                                                  i = b(0, o, (t) => e[t].start, s),
                                                  r = i;
                                              if (1 === n) for (; r < o && e[r].end < s + t;) r++;
                                              else if (n > 1) {
                                                  let l = Array(n).fill(0);
                                                  for (; r < o && l.some((e) => e < s + t);) {
                                                      let t = e[r];
                                                      ((l[t.lane] = t.end), r++);
                                                  }
                                                  let a = Array(n).fill(s + t);
                                                  for (; i > 0 && a.some((e) => e >= s);) {
                                                      let t = e[i];
                                                      ((a[t.lane] = t.start), i--);
                                                  }
                                                  ((i = Math.max(0, i - (i % n))), (r = Math.min(o, r + (n - 1 - (r % n)))));
                                              }
                                              return { startIndex: i, endIndex: r };
                                          })({ measurements: e, outerSize: t, scrollOffset: s, lanes: n })
                                        : null),
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.getVirtualIndexes = i(
                            () => {
                                let e = null,
                                    t = null,
                                    s = this.calculateRange();
                                return (
                                    s && ((e = s.startIndex), (t = s.endIndex)),
                                    this.maybeNotify.updateDeps([this.isScrolling, e, t]),
                                    [this.options.rangeExtractor, this.options.overscan, this.options.count, e, t]
                                );
                            },
                            (e, t, s, n, o) => (null === n || null === o ? [] : e({ startIndex: n, endIndex: o, overscan: t, count: s })),
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.indexFromElement = (e) => {
                            let t = this.options.indexAttribute,
                                s = e.getAttribute(t);
                            return s ? parseInt(s, 10) : (console.warn(`Missing attribute name '${t}={index}' on measured element.`), -1);
                        }),
                        (this._measureElement = (e, t) => {
                            let s = this.indexFromElement(e),
                                n = this.measurementsCache[s];
                            if (!n) return;
                            let o = n.key,
                                i = this.elementsCache.get(o);
                            (i !== e && (i && this.observer.unobserve(i), this.observer.observe(e), this.elementsCache.set(o, e)),
                                e.isConnected && this.resizeItem(s, this.options.measureElement(e, t, this)));
                        }),
                        (this.resizeItem = (e, t) => {
                            let s = this.measurementsCache[e];
                            if (!s) return;
                            let n = t - (this.itemSizeCache.get(s.key) ?? s.size);
                            0 !== n &&
                                ((void 0 !== this.shouldAdjustScrollPositionOnItemSizeChange
                                    ? this.shouldAdjustScrollPositionOnItemSizeChange(s, n, this)
                                    : s.start < this.getScrollOffset() + this.scrollAdjustments) &&
                                    this._scrollToOffset(this.getScrollOffset(), { adjustments: (this.scrollAdjustments += n), behavior: void 0 }),
                                this.pendingMeasuredCacheIndexes.push(s.index),
                                (this.itemSizeCache = new Map(this.itemSizeCache.set(s.key, t))),
                                this.notify(!1));
                        }),
                        (this.measureElement = (e) => {
                            if (!e)
                                return void this.elementsCache.forEach((e, t) => {
                                    e.isConnected || (this.observer.unobserve(e), this.elementsCache.delete(t));
                                });
                            this._measureElement(e, void 0);
                        }),
                        (this.getVirtualItems = i(
                            () => [this.getVirtualIndexes(), this.getMeasurements()],
                            (e, t) => {
                                let s = [];
                                for (let n = 0, o = e.length; n < o; n++) {
                                    let o = t[e[n]];
                                    s.push(o);
                                }
                                return s;
                            },
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.getVirtualItemForOffset = (e) => {
                            let t = this.getMeasurements();
                            if (0 !== t.length) return r(t[b(0, t.length - 1, (e) => r(t[e]).start, e)]);
                        }),
                        (this.getOffsetForAlignment = (e, t, s = 0) => {
                            let n = this.getSize(),
                                o = this.getScrollOffset();
                            ('auto' === t && (t = e >= o + n ? 'end' : 'start'), 'center' === t ? (e += (s - n) / 2) : 'end' === t && (e -= n));
                            let i = this.options.horizontal ? 'scrollWidth' : 'scrollHeight';
                            return Math.max(
                                Math.min(
                                    (this.scrollElement
                                        ? 'document' in this.scrollElement
                                            ? this.scrollElement.document.documentElement[i]
                                            : this.scrollElement[i]
                                        : 0) - n,
                                    e,
                                ),
                                0,
                            );
                        }),
                        (this.getOffsetForIndex = (e, t = 'auto') => {
                            e = Math.max(0, Math.min(e, this.options.count - 1));
                            let s = this.measurementsCache[e];
                            if (!s) return;
                            let n = this.getSize(),
                                o = this.getScrollOffset();
                            if ('auto' === t)
                                if (s.end >= o + n - this.options.scrollPaddingEnd) t = 'end';
                                else {
                                    if (!(s.start <= o + this.options.scrollPaddingStart)) return [o, t];
                                    t = 'start';
                                }
                            let i = 'end' === t ? s.end + this.options.scrollPaddingEnd : s.start - this.options.scrollPaddingStart;
                            return [this.getOffsetForAlignment(i, t, s.size), t];
                        }),
                        (this.isDynamicMode = () => this.elementsCache.size > 0),
                        (this.cancelScrollToIndex = () => {
                            null !== this.scrollToIndexTimeoutId &&
                                this.targetWindow &&
                                (this.targetWindow.clearTimeout(this.scrollToIndexTimeoutId), (this.scrollToIndexTimeoutId = null));
                        }),
                        (this.scrollToOffset = (e, { align: t = 'start', behavior: s } = {}) => {
                            (this.cancelScrollToIndex(),
                                'smooth' === s && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'),
                                this._scrollToOffset(this.getOffsetForAlignment(e, t), { adjustments: void 0, behavior: s }));
                        }),
                        (this.scrollToIndex = (e, { align: t = 'auto', behavior: s } = {}) => {
                            ((e = Math.max(0, Math.min(e, this.options.count - 1))),
                                this.cancelScrollToIndex(),
                                'smooth' === s && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'));
                            let n = this.getOffsetForIndex(e, t);
                            if (!n) return;
                            let [o, i] = n;
                            (this._scrollToOffset(o, { adjustments: void 0, behavior: s }),
                                'smooth' !== s &&
                                    this.isDynamicMode() &&
                                    this.targetWindow &&
                                    (this.scrollToIndexTimeoutId = this.targetWindow.setTimeout(() => {
                                        if (((this.scrollToIndexTimeoutId = null), this.elementsCache.has(this.options.getItemKey(e)))) {
                                            let [t] = r(this.getOffsetForIndex(e, i));
                                            1 > Math.abs(t - this.getScrollOffset()) || this.scrollToIndex(e, { align: i, behavior: s });
                                        } else this.scrollToIndex(e, { align: i, behavior: s });
                                    })));
                        }),
                        (this.scrollBy = (e, { behavior: t } = {}) => {
                            (this.cancelScrollToIndex(),
                                'smooth' === t && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'),
                                this._scrollToOffset(this.getScrollOffset() + e, { adjustments: void 0, behavior: t }));
                        }),
                        (this.getTotalSize = () => {
                            var e;
                            let t,
                                s = this.getMeasurements();
                            if (0 === s.length) t = this.options.paddingStart;
                            else if (1 === this.options.lanes) t = (null == (e = s[s.length - 1]) ? void 0 : e.end) ?? 0;
                            else {
                                let e = Array(this.options.lanes).fill(null),
                                    n = s.length - 1;
                                for (; n > 0 && e.some((e) => null === e);) {
                                    let t = s[n];
                                    (null === e[t.lane] && (e[t.lane] = t.end), n--);
                                }
                                t = Math.max(...e.filter((e) => null !== e));
                            }
                            return Math.max(t - this.options.scrollMargin + this.options.paddingEnd, 0);
                        }),
                        (this._scrollToOffset = (e, { adjustments: t, behavior: s }) => {
                            this.options.scrollToFn(e, { behavior: s, adjustments: t }, this);
                        }),
                        (this.measure = () => {
                            ((this.itemSizeCache = new Map()), this.notify(!1));
                        }),
                        this.setOptions(e));
                }
            }
            let b = (e, t, s, n) => {
                    for (; e <= t;) {
                        let o = ((e + t) / 2) | 0,
                            i = s(o);
                        if (i < n) e = o + 1;
                        else {
                            if (!(i > n)) return o;
                            t = o - 1;
                        }
                    }
                    return e > 0 ? e - 1 : 0;
                },
                I = 'undefined' != typeof document ? n.useLayoutEffect : n.useEffect;
            function x(e) {
                let t = n.useReducer(() => ({}), {})[1],
                    s = {
                        ...e,
                        onChange: (s, n) => {
                            var i;
                            (n ? (0, o.flushSync)(t) : t(), null == (i = e.onChange) || i.call(e, s, n));
                        },
                    },
                    [i] = n.useState(() => new E(s));
                return (i.setOptions(s), I(() => i._didMount(), []), I(() => i._willUpdate()), i);
            }
            function O(e) {
                return x({ observeElementRect: u, observeElementOffset: p, scrollToFn: v, ...e });
            }
            function y(e) {
                return x({
                    getScrollElement: () => ('undefined' != typeof document ? window : null),
                    observeElementRect: h,
                    observeElementOffset: m,
                    scrollToFn: g,
                    initialOffset: () => ('undefined' != typeof document ? window.scrollY : 0),
                    ...e,
                });
            }
        },
        57276: (e, t, s) => {
            'use strict';
            s.d(t, { A: () => u });
            var n = s(3176),
                o = s(1812),
                i = s(50273),
                r = Object.prototype,
                l = Function.prototype.toString,
                a = r.hasOwnProperty,
                c = l.call(Object);
            let u = function (e) {
                if (!(0, i.A)(e) || '[object Object]' != (0, n.A)(e)) return !1;
                var t = (0, o.A)(e);
                if (null === t) return !0;
                var s = a.call(t, 'constructor') && t.constructor;
                return 'function' == typeof s && s instanceof s && l.call(s) == c;
            };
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
                    var l = Object.keys(o).reduce(function (n, i) {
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
                    return (n.pop(), l);
                })(e);
            }
            ((e.exports = function (e, t, s) {
                return JSON.stringify(n(e), t, s);
            }),
                (e.exports.ensureProperties = n));
        },
        71142: (e, t, s) => {
            'use strict';
            s.d(t, { M: () => h, h: () => _ });
            var n = s(12540),
                o = s(24767),
                i = s(12737),
                r = s(37322),
                l = s(53548),
                a = s(88800),
                c = {
                    root: '_root_1pv49_5',
                    top: '_top_1pv49_17',
                    bottom: '_bottom_1pv49_18',
                    bottom_left: '_bottom_left_1pv49_50',
                    bottom_right: '_bottom_right_1pv49_50',
                    label: '_label_1pv49_63',
                    controls: '_controls_1pv49_70',
                    controls_radius_default: '_controls_radius_default_1pv49_88',
                    controls_radius_round: '_controls_radius_round_1pv49_91',
                    controls_visible: '_controls_visible_1pv49_94',
                },
                u = {
                    root: '_root_yr9j2_5',
                    titleContainer: '_titleContainer_yr9j2_11',
                    wrapper: '_wrapper_yr9j2_16',
                    content: '_content_yr9j2_22',
                    content_left: '_content_left_yr9j2_30',
                    description: '_description_yr9j2_34',
                    content_center: '_content_center_yr9j2_37',
                    content_right: '_content_right_yr9j2_44',
                    title: '_title_yr9j2_11',
                    content_linesCount_1: '_content_linesCount_1_yr9j2_57',
                    content_linesCount_2: '_content_linesCount_2_yr9j2_60',
                    content_linesCount_3: '_content_linesCount_3_yr9j2_63',
                    content_linesCount_4: '_content_linesCount_4_yr9j2_66',
                },
                d = (e) => {
                    let {
                        forwardRef: t,
                        view: s,
                        className: r,
                        textPosition: l = 'left',
                        contentLinesCount: c = 2,
                        title: d,
                        description: h,
                        explicitMarkComponent: _,
                        chart: p,
                        children: m,
                        srTitle: f,
                        wrapperClassName: g,
                        ...v
                    } = e;
                    return (0, a.jsxs)('div', {
                        className: (0, n.t)(u.root, r),
                        ref: t,
                        ...v,
                        children: [
                            (0, a.jsx)(i.t, { children: null != f ? f : d }),
                            (0, a.jsx)('div', { className: u.viewContainer, children: s }),
                            (0, a.jsxs)('div', {
                                className: (0, n.t)(u.wrapper, g),
                                children: [
                                    p,
                                    (0, a.jsxs)('div', {
                                        className: (0, n.t)(u.content, u['content_'.concat(l)], u['content_linesCount_'.concat(c)]),
                                        children: [
                                            d &&
                                                (0, a.jsxs)('div', {
                                                    className: u.titleContainer,
                                                    children: [
                                                        (0, a.jsx)(o.t, {
                                                            className: u.title,
                                                            variant: 'div',
                                                            type: 'entity',
                                                            size: 's',
                                                            weight: 'medium',
                                                            lineClamp: 2,
                                                            children: d,
                                                        }),
                                                        _,
                                                    ],
                                                }),
                                            h,
                                            m,
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    });
                },
                h = (0, l.forwardRef)((e, t) => (0, a.jsx)(d, { forwardRef: t, ...e })),
                _ = (e) => {
                    let {
                            className: t,
                            playControl: s,
                            likeControl: o,
                            menuControl: i,
                            pinControl: l,
                            trailerControl: u,
                            isVisible: d,
                            radius: h = 'default',
                            bottomContainerClassName: _,
                            labelText: p,
                        } = e,
                        m = u || s,
                        f = i || o;
                    return (0, a.jsxs)('div', {
                        className: (0, n.t)(c.root, c.controls, { [c.controls_visible]: d }, c['controls_radius_'.concat(h)], t),
                        children: [
                            (0, a.jsx)('div', { className: c.top, children: l }),
                            (0, a.jsxs)('div', {
                                className: (0, n.t)(c.bottom, _),
                                children: [
                                    m && (0, a.jsxs)('div', { className: c.bottom_left, children: [u, s] }),
                                    f && (0, a.jsxs)('div', { className: c.bottom_right, children: [i, o] }),
                                ],
                            }),
                            !!p && (0, a.jsx)(r.t, { className: c.label, children: p }),
                        ],
                    });
                };
        },
        72113: (e, t, s) => {
            'use strict';
            s.d(t, { N: () => u });
            var n = s(12540),
                o = s(70767),
                i = s(5332),
                r = s(53548),
                l = s(88800),
                a = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                c = (e) => {
                    let { forwardRef: t, className: s, containerClassName: r, children: c, ...u } = e,
                        d = (0, o.y)(t, null),
                        h = (0, i.L)({ listenIsScrolling: !0, elementRef: d });
                    return (0, l.jsx)('div', {
                        className: (0, n.t)(a.root, { [a.root_scrolling]: h, [a.root_notScrolling]: !h }, s),
                        ref: d,
                        ...u,
                        children: (0, l.jsx)('div', { className: (0, n.t)(a.container, r), children: c }),
                    });
                },
                u = (0, r.forwardRef)((e, t) => (0, l.jsx)(c, { forwardRef: t, ...e }));
        },
        74021: (e, t, s) => {
            'use strict';
            s.d(t, { q: () => a });
            var n = s(14567),
                o = s(243),
                i = s(4199),
                r = s(33396);
            let l = () => 'SECRET';
            class a {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: s }) {
                    ((this.maxLogLevel = t), (this.secureFields = s), (this.additionalData = e));
                }
                formatMessage(e, t, s = {}, o) {
                    let i,
                        l = String(t instanceof Error && t.stack ? t.stack : t),
                        a = (0, r.A)({ ...this.additionalData, ...s });
                    return (Object.keys(a).length && (i = this.obfuscateData(a)), o) ? `${l} ${n(i)}` : [l, i];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, o.A)(e, t) && (0, i.A)(e, t, l());
                    return e;
                }
            }
        },
        74304: (e, t, s) => {
            'use strict';
            s.d(t, { w: () => u });
            var n = s(53548),
                o = s(86722),
                i = s(32395),
                r = s(63930),
                l = s(68573),
                a = s(6244),
                c = s(98504);
            let u = () => {
                let e = (0, n.useContext)(l.k),
                    t = e?.isReady ? e.scope : null,
                    s = (0, n.useContext)(a.F) ?? c.Ve,
                    u = (0, n.useContext)(i.S),
                    d = (0, n.useContext)(o.p),
                    h = (0, n.useContext)(r.l),
                    _ = (0, n.useMemo)(() => (t && d ? { block: d.scope, filter: u, object: h?.scope ?? null, screen: t, tab: s } : null), [d, u, h, t, s]);
                return (0, n.useMemo)(() => (d && _ ? { block: d, object: h, snapshot: _ } : null), [d, h, _]);
            };
        },
        78126: (e, t, s) => {
            'use strict';
            s.d(t, { u: () => h });
            var n = s(53548),
                o = s(97342),
                i = s(58779),
                r = s(21450),
                l = s(98504),
                a = s(68573),
                c = s(64179),
                u = s(21646),
                d = s(61647);
            let h = (0, i.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(r.I),
                    { hash: t } = (0, c.g)(),
                    { screen: s, tab: i } = (0, u.j)(),
                    h = (0, n.useContext)(a.k)?.session,
                    { current: _ } = (0, n.useRef)(Symbol()),
                    p = !!s,
                    m = (n) => {
                        if (!e || !h || !s?.pageId || void 0 === t || !p) return !1;
                        let r = {
                            hash: t,
                            pageId: s.pageId,
                            pageStyle: s.pageStyle,
                            pagePlacement: s.pagePlacement,
                            mainObjectType: s.mainObjectType,
                            mainObjectId: s.mainObjectId,
                            skeletonId: s.skeletonId,
                            viewUuid: s.screenViewUuid,
                            ...(i ?? l.Ve),
                        };
                        return (n ? h.open(_, () => (0, o.Fn)(e, r)) : h.close(_, () => (0, o.PO)(e, r)), !0);
                    },
                    [f, g] = (0, n.useState)(() => ({ session: h, send: m, opened: !1 })),
                    v = f;
                (f.session !== h && g((v = { session: h, send: m, opened: !1 })),
                    (0, n.useInsertionEffect)(() => {
                        p && void 0 !== t && (v.send = m);
                    }, [v, t, p, m]));
                let E = (0, d.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, n.useEffect)(
                    () => (
                        E(v, !0),
                        () => {
                            (v.opened && E(v, !1), v.session?.release(_));
                        }
                    ),
                    [_, v, E],
                ),
                    (0, n.useEffect)(() => {
                        E(v, !0);
                    }, [v, t, p, E]));
            });
        },
        81038: (e, t, s) => {
            'use strict';
            s.d(t, { y: () => r });
            var n = s(12540),
                o = s(88800),
                i = {
                    root: '_root_ltfos_1',
                    rotate: '_rotate_ltfos_1',
                    root_size_xxxs: '_root_size_xxxs_ltfos_6',
                    root_size_xxs: '_root_size_xxs_ltfos_9',
                    root_size_xs: '_root_size_xs_ltfos_12',
                    root_size_s: '_root_size_s_ltfos_15',
                    root_size_m: '_root_size_m_ltfos_18',
                    root_size_l: '_root_size_l_ltfos_21',
                    root_size_xl: '_root_size_xl_ltfos_24',
                    root_size_xxl: '_root_size_xxl_ltfos_27',
                    gradient: '_gradient_ltfos_39',
                },
                r = (e) => {
                    let { className: t, thicknessSizeRatio: s = 0.1, paddingSizeRatio: r = 0.08, size: l, ...a } = e,
                        c = 100 * s,
                        u = 50 - c / 2 - 100 * r,
                        d = ((3 * Math.PI) / 2) * u;
                    return (0, o.jsxs)('svg', {
                        viewBox: '0 0 '.concat(100, ' ').concat(100),
                        className: (0, n.t)(i.root, i['root_size_'.concat(l)], t),
                        'aria-hidden': !0,
                        ...a,
                        children: [
                            (0, o.jsx)('defs', {
                                children: (0, o.jsx)('mask', {
                                    id: 'mask',
                                    maskContentUnits: 'userSpaceOnUse',
                                    children: (0, o.jsx)('circle', {
                                        cx: 50,
                                        cy: 50,
                                        r: u,
                                        stroke: 'white',
                                        strokeLinecap: 'round',
                                        strokeWidth: c,
                                        strokeDasharray: d,
                                        fill: 'none',
                                    }),
                                }),
                            }),
                            (0, o.jsx)('foreignObject', {
                                x: '0',
                                y: '0',
                                width: 100,
                                height: 100,
                                mask: 'url(#mask)',
                                children: (0, o.jsx)('div', { className: i.gradient }),
                            }),
                        ],
                    });
                };
        },
        84188: (e, t, s) => {
            'use strict';
            s.d(t, { Sz: () => c, gu: () => u });
            var n = s(12540),
                o = s(19696),
                i = s(53548),
                r = s(88800),
                l = {
                    root: '_root_16yje_1',
                    root_center_ru: '_root_center_ru_16yje_9',
                    root_center_en: '_root_center_en_16yje_13',
                    root_left: '_root_left_16yje_17',
                    root_left_ru: '_root_left_ru_16yje_20',
                    root_left_en: '_root_left_en_16yje_24',
                    root_size_xxxs: '_root_size_xxxs_16yje_28',
                    root_size_xxs: '_root_size_xxs_16yje_31',
                    root_size_xs: '_root_size_xs_16yje_34',
                    root_size_s: '_root_size_s_16yje_37',
                    root_size_m: '_root_size_m_16yje_40',
                    root_size_l: '_root_size_l_16yje_43',
                    root_size_xl: '_root_size_xl_16yje_46',
                    root_size_xxl: '_root_size_xxl_16yje_49',
                    leftLogoContainer: '_leftLogoContainer_16yje_53',
                    leftIconContainer: '_leftIconContainer_16yje_59',
                    collapsedIconContainer: '_collapsedIconContainer_16yje_60',
                    leftIconContainer_collapsed: '_leftIconContainer_collapsed_16yje_74',
                    leftIconContainer_collapsed_animate: '_leftIconContainer_collapsed_animate_16yje_79',
                    leftIconContainer_animate: '_leftIconContainer_animate_16yje_89',
                    centerIcon: '_centerIcon_16yje_100',
                    leftIcon: '_leftIcon_16yje_59',
                    collapsedIcon: '_collapsedIcon_16yje_60',
                },
                a = (function (e) {
                    return ((e.LEFT = 'left'), (e.CENTER = 'center'), e);
                })({}),
                c = (function (e) {
                    return ((e.RU = 'Ru'), (e.EN = 'En'), e);
                })({}),
                u = (e) => {
                    let { size: t = 'xl', alignIcon: s = a.LEFT, lang: u = c.RU, collapsed: d, shownAnimation: h, className: _, ...p } = e,
                        m = (0, i.useMemo)(() => {
                            switch (s) {
                                case a.LEFT:
                                    return (0, r.jsxs)('div', {
                                        className: l.leftLogoContainer,
                                        children: [
                                            (0, r.jsx)('div', {
                                                className: (0, n.t)(l.leftIconContainer, { [l.leftIconContainer_collapsed]: d, [l.leftIconContainer_animate]: h }),
                                                children: (0, r.jsx)(o.t, { variant: 'musicLogoLeft'.concat(u), className: l.leftIcon }),
                                            }),
                                            (0, r.jsx)('div', {
                                                className: l.collapsedIconContainer,
                                                children: (0, r.jsx)(o.t, { variant: 'musicLogo', className: l.collapsedIcon }),
                                            }),
                                        ],
                                    });
                                case a.CENTER:
                                    return (0, r.jsx)(o.t, { variant: 'musicLogoCenter'.concat(u), className: l.centerIcon });
                                default:
                                    return;
                            }
                        }, [s, u, d, h]);
                    return (0, r.jsx)('div', {
                        className: (0, n.t)(l.root, l['root_size_'.concat(t)], l['root_'.concat(s)], l['root_'.concat(s, '_').concat(u.toLocaleLowerCase())], _),
                        ...p,
                        children: m,
                    });
                };
        },
        84807: (e, t, s) => {
            'use strict';
            s.d(t, { D: () => a });
            var n = s(53548),
                o = s(58779),
                i = s(51360),
                r = s(74304),
                l = s(61647);
            let a = (0, o.n)({ event: 'LandingBlock.Showed/Hidden', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e = {}) => {
                let { createObserver: t, delayMs: s = 1e3, enabled: o = !0, onVisibilityChange: a, threshold: c = 0.8 } = e,
                    u = (0, i.N)(),
                    d = (0, r.w)(),
                    h = d?.object,
                    _ = d?.block.claimLoadedSession,
                    p = !!d,
                    m = (0, l.c)((e, t) => (d && d.object === e && d.block.claimLoadedSession === t ? u.createBlockReporter(d.snapshot) : null)),
                    f = (0, n.useRef)(t),
                    g = (0, n.useRef)(a),
                    [v, E] = (0, n.useState)(null),
                    b = (0, l.c)((e) => E(e));
                ((f.current = t), (g.current = a));
                let I = !!t;
                return (
                    (0, n.useEffect)(() => {
                        if (!o || !v || !h || 'string' != typeof h.scope.objectId || !_ || !p || (!I && !v.ownerDocument.defaultView?.IntersectionObserver)) return;
                        let e = !1,
                            t = null,
                            n = null,
                            i = null,
                            r = () => {
                                i && (clearTimeout(i), (i = null));
                                let e = t?.hide();
                                (h.activeViewSession === t && (h.activeViewSession = null), (t = null), e && (n?.hidden({ viewUuid: e }), g.current?.(!1)), (n = null));
                            },
                            l = (
                                f.current ??
                                ((e, t, s) => {
                                    let n = s.ownerDocument.defaultView?.IntersectionObserver;
                                    if (!n) throw Error('IntersectionObserver is not available');
                                    return new n(e, t);
                                })
                            )(
                                (o) => {
                                    e ||
                                        o.forEach((e) => {
                                            if (!(e.isIntersecting && e.intersectionRatio >= c)) return void r();
                                            i ||
                                                t?.isVisible ||
                                                (i = setTimeout(() => {
                                                    i = null;
                                                    let e = m(h, _);
                                                    if (!e) return;
                                                    ((t ??= _() ?? h.viewSession), (h.activeViewSession = t));
                                                    let s = t.show();
                                                    s && ((n = e), e.showed({ viewUuid: s }), g.current?.(!0));
                                                }, s));
                                        });
                                },
                                { threshold: c },
                                v,
                            );
                        return (
                            l.observe(v),
                            () => {
                                ((e = !0), r(), l.unobserve(v), l.disconnect());
                            }
                        );
                    }, [v, _, h, s, o, I, c, p, m]),
                    b
                );
            });
        },
        88542: (e, t, s) => {
            'use strict';
            s.d(t, { d: () => o });
            var n = s(53548),
                o = () => {
                    let [e, t] = (0, n.useState)(null);
                    return [
                        e,
                        (0, n.useCallback)((e) => {
                            t((t) => (t === e ? t : e));
                        }, []),
                    ];
                };
        },
        88572: (e, t, s) => {
            'use strict';
            var n;
            (s.d(t, { _: () => n }),
                (function (e) {
                    ((e.ALBUM_ITEM = 'album_item'),
                        (e.ARTIST_ITEM = 'artist_item'),
                        (e.PLAYLIST_ITEM = 'playlist_item'),
                        (e.TRACK_ITEM = 'track_item'),
                        (e.LIKED_PLAYLIST_ITEM = 'liked_playlist_item'),
                        (e.PERSONAL_PLAYLIST_ITEM = 'personal_playlist_item'),
                        (e.WAVE_ITEM = 'wave_item'),
                        (e.WAVE_AGENT_ITEM = 'wave_agent_item'),
                        (e.MIX = 'mix'),
                        (e.MIX_CARD_ITEM = 'mix_card_item'),
                        (e.LIKED_ALBUM_ITEM = 'liked_album_item'),
                        (e.PRESAVED_ALBUM_ITEM = 'presaved_album_item'),
                        (e.CHART_ALBUM_ITEM = 'chart_album_item'),
                        (e.NON_MUSIC_ALBUM_ITEM = 'non_music_album_item'),
                        (e.MENU_ITEM = 'menu_item'),
                        (e.DONATION_ITEM = 'donation_item'),
                        (e.CLIP = 'clip'),
                        (e.CLIP_ITEM = 'clip_item'),
                        (e.CONCERT_ITEM = 'concert_item'),
                        (e.QUERY_TO_VIBE_ITEM = 'q2v_item'));
                })(n || (n = {})));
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
        94394: (e, t, s) => {
            'use strict';
            s.d(t, { B: () => c });
            var n = s(88800),
                o = s(53548),
                i = s(58779),
                r = s(86722),
                l = s(63930),
                a = s(51360);
            let c = (0, i.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: t, objectPosX: s, objectPosY: i, objectType: c }) => {
                    let u = (0, a.N)(),
                        d = (0, o.useContext)(r.p)?.loadedSession,
                        h = [c, t, s, i].join(':'),
                        [_, p] = (0, o.useState)(() => ({ client: u, identity: h, blockSession: d, viewSession: u.createBlockViewSession() }));
                    (_.client !== u || _.identity !== h || _.blockSession !== d) &&
                        p({ client: u, identity: h, blockSession: d, viewSession: u.createBlockViewSession() });
                    let m = (0, o.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: t, objectPosX: s, objectPosY: i, objectType: c }, viewSession: _.viewSession }),
                        [t, s, i, c, _.viewSession],
                    );
                    return (0, n.jsx)(l.l, { value: m, children: e });
                },
            );
        },
        95958: (e, t, s) => {
            'use strict';
            s.d(t, { J9: () => l, NU: () => i, R8: () => u, U_: () => o, VT: () => r, Vj: () => d, n4: () => c, uU: () => n, z9: () => a });
            var n = 'http.method',
                o = 'http.url',
                i = 'http.url.query',
                r = 'http.request.headers',
                l = 'http.response.headers',
                a = 'http.status_code',
                c = 'http.response.duration',
                u = 'exception.message',
                d = 'exception.code';
        },
        98331: (e, t, s) => {
            'use strict';
            function n({ component: e, status: t, method: s, path: n, host: o }) {
                let i = o ? `${o} ` : '';
                return `[${e}] Request ${t} ${s} ${i}${n}`;
            }
            s.d(t, { n: () => n });
        },
        99074: (e, t, s) => {
            'use strict';
            var n;
            (s.d(t, { h: () => n }),
                (function (e) {
                    ((e.ALBUM = 'album'), (e.PLAYLIST = 'playlist'), (e.TRACK = 'track'), (e.ARTIST = 'artist'));
                })(n || (n = {})));
        },
    },
]);

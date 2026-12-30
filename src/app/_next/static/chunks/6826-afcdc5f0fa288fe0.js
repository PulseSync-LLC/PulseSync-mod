(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6826],
    {
        662: (e, t, n) => {
            'use strict';
            n.d(t, { BL: () => u, Gv: () => d, L5: () => c });
            var o = n(53548),
                s = typeof window > 'u',
                i = !s,
                { innerWidth: r = 0, innerHeight: l = 0 } = s ? {} : window,
                a = { threshold: 0, preflightCheck: !0 };
            function c(e, t = 'data-intersection-property-id') {
                return e?.getAttribute?.(t) ?? e.attributes[0];
            }
            function d(e, t) {
                let n = new IntersectionObserver((t) => {
                    t.forEach((t) => {
                        e(t, n);
                    });
                }, t);
                return n;
            }
            function u(e, t, n) {
                let [{ freezeOnceVisible: u, preflightCheck: h, ..._ }, p = !1] = 'boolean' == typeof t || void 0 === t ? [a, t] : [{ ...a, ...t }, n],
                    [m, f] = (0, o.useState)({}),
                    v = (0, o.useRef)(new Set()),
                    g = (0, o.useMemo)(
                        () =>
                            p || s
                                ? null
                                : d((e) => {
                                      let t = c(e.target);
                                      if (t && g) {
                                          if (v.current.has(t)) return;
                                          (f((n) => ({ ...n, [t]: { isIntersecting: e.isIntersecting } })),
                                              u && e.isIntersecting && (v.current.add(t), g.unobserve(e.target)));
                                      }
                                  }, _),
                        [p],
                    );
                return (
                    i &&
                        (0, o.useLayoutEffect)(
                            () => (
                                g &&
                                    !p &&
                                    e.forEach((e) => {
                                        if (e.current) {
                                            let t = !1;
                                            if (
                                                h &&
                                                (t = (function (e) {
                                                    let { top: t, right: n, bottom: o, left: s } = e.getBoundingClientRect();
                                                    return ((t >= 0 && t <= l) || (o >= 0 && o <= l)) && ((s >= 0 && s <= r) || (n >= 0 && n <= r));
                                                })(e.current))
                                            ) {
                                                let t = c(e.current);
                                                f((e) => ({ ...e, [t]: { isIntersecting: !0 } }));
                                            }
                                            t || g.observe(e.current);
                                        }
                                    }),
                                () => {
                                    g && g.disconnect();
                                }
                            ),
                            [p, g, e.length],
                        ),
                    m
                );
            }
        },
        1812: (e, t, n) => {
            'use strict';
            n.d(t, { A: () => o });
            let o = (0, n(12284).A)(Object.getPrototypeOf, Object);
        },
        1952: (e, t, n) => {
            'use strict';
            n.d(t, { W: () => r });
            var o = n(12540),
                s = n(88800),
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
                let { isActive: t, className: n, radius: r = 'm', width: l, height: a, children: c, ...d } = e,
                    u = {};
                return (
                    void 0 !== l && (u.width = 'string' == typeof l ? l : ''.concat(l, 'px')),
                    void 0 !== a && (u.height = 'string' == typeof a ? a : ''.concat(a, 'px')),
                    (0, s.jsx)('div', {
                        className: (0, o.t)(i.root, i['root_radius_'.concat(r)], { [i.root_active]: t }, n),
                        'aria-live': t ? 'polite' : 'off',
                        'aria-busy': t,
                        ...d,
                        style: u,
                        children: c,
                    })
                );
            }
        },
        2111: (e, t, n) => {
            'use strict';
            var o, s;
            (n.d(t, { n: () => s, o: () => o }),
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
                })(o || (o = {})),
                (function (e) {
                    ((e.PLAY = 'play'), (e.FRIDGE = 'fridge'), (e.NAVIGATE = 'navigate'), (e.LIKE = 'like'));
                })(s || (s = {})));
        },
        7600: (e, t, n) => {
            'use strict';
            n.d(t, { S: () => a });
            var o = n(53548),
                s = n(58779),
                i = n(51360),
                r = n(74304),
                l = n(61647);
            let a = (0, s.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, i.N)(),
                    t = (0, r.w)(),
                    n = (0, o.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)((e) => {
                    t?.object &&
                        n &&
                        n.navigated({ ...e, from: e.from ?? t.snapshot.screen.pageId, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        10889: (e, t, n) => {
            'use strict';
            n.d(t, { C: () => i });
            var o = n(25005),
                s = n(53548),
                i = ({ isEnabled: e = !0, onClick: t, shouldStartFromUnscale: n }) => {
                    let { state: i, toggleFalse: r, toggleTrue: l } = (0, o.e)(!1),
                        { state: a, toggleFalse: c, toggleTrue: d } = (0, o.e)(!1),
                        u = (0, s.useCallback)(
                            (o) => {
                                (t?.(o), e && (n ? d() : l()), o.stopPropagation(), o.preventDefault());
                            },
                            [e, t, n, l, d],
                        );
                    return {
                        handleAnimationEnd: (0, s.useCallback)(() => {
                            (r(), c());
                        }, [r, c]),
                        handleClick: u,
                        scaleAnimation: i,
                        unscaleAnimation: a,
                    };
                };
        },
        11558: (e, t, n) => {
            'use strict';
            n.d(t, { A: () => d });
            var o = n(27403),
                s = n(21891),
                i = n(9330),
                r = 1 / 0;
            let l = function (e) {
                var t,
                    n = (t = e) ? ((t = (0, i.A)(t)) === r || t === -r ? (t < 0 ? -1 : 1) * 17976931348623157e292 : t == t ? t : 0) : 0 === t ? t : 0,
                    o = n % 1;
                return n == n ? (o ? n - o : n) : 0;
            };
            var a = Math.ceil,
                c = Math.max;
            let d = function (e, t, n) {
                t = (n ? (0, s.A)(e, t, n) : void 0 === t) ? 1 : c(l(t), 0);
                var i = null == e ? 0 : e.length;
                if (!i || t < 1) return [];
                for (var r = 0, d = 0, u = Array(a(i / t)); r < i;) u[d++] = (0, o.A)(e, r, (r += t));
                return u;
            };
        },
        16873: (e, t, n) => {
            'use strict';
            ((t.TV = function (e, t) {
                let { skeletonId: n = '', mainObjectType: i = s.DomainObjectType.NonApplicable, mainObjectId: r = '' } = t,
                    l = (0, o.makeMetaParams)(1),
                    a = { ...t, skeletonId: n, mainObjectType: i, mainObjectId: r, _meta: l };
                e.trackEvent('Tab.Opened', a);
            }),
                (t.hc = function (e, t) {
                    let { skeletonId: n = '', mainObjectType: i = s.DomainObjectType.NonApplicable, mainObjectId: r = '' } = t,
                        l = (0, o.makeMetaParams)(1),
                        a = { ...t, skeletonId: n, mainObjectType: i, mainObjectId: r, _meta: l };
                    e.trackEvent('Tab.Loaded', a);
                }));
            let o = n(69194),
                s = n(80822);
        },
        16992: (e, t, n) => {
            'use strict';
            n.d(t, { $: () => a });
            var o = n(95958),
                s = n(3176),
                i = n(50273),
                r = n(57276);
            let l = function (e) {
                if (!(0, i.A)(e)) return !1;
                var t = (0, s.A)(e);
                return '[object Error]' == t || '[object DOMException]' == t || ('string' == typeof e.message && 'string' == typeof e.name && !(0, r.A)(e));
            };
            function a(e, t) {
                let n = ((e) => {
                        try {
                            return l(e) ? e : Error(String(e));
                        } catch {
                            return Error('Unknown error');
                        }
                    })(t),
                    s = { [o.R8]: n.message };
                return ('code' in n && ('string' == typeof n.code || 'number' == typeof n.code) && (s[o.Vj] = n.code), [{ name: n.name, message: e, stack: n.stack }, s]);
            }
        },
        17017: (e, t, n) => {
            'use strict';
            var o;
            (n.d(t, { Z: () => o }),
                (function (e) {
                    ((e.METHOD_NOT_SUPPORTED = 'E_BEACON_METHOD_NOT_SUPPORTED'),
                        (e.NOT_AVAILABLE = 'E_BEACON_NOT_AVAILABLE'),
                        (e.QUEUE_FAILED = 'E_BEACON_QUEUE_FAILED'),
                        (e.NO_RESPONSE_DATA = 'E_BEACON_NO_RESPONSE_DATA'),
                        (e.RETRY_EXHAUSTED = 'E_BEACON_RETRY_EXHAUSTED'));
                })(o || (o = {})));
        },
        17513: (e, t, n) => {
            'use strict';
            var o;
            (n.d(t, { A: () => o }),
                (function (e) {
                    ((e.ENABLED = 'ENABLED'), (e.DISABLED = 'DISABLED'), (e.DRAFT = 'DRAFT'));
                })(o || (o = {})));
        },
        17533: (e, t, n) => {
            'use strict';
            n.d(t, { I: () => u });
            var o = n(53548),
                s = n(97342),
                i = n(58779),
                r = n(21450),
                l = n(98504),
                a = n(64179),
                c = n(21646),
                d = n(61647);
            let u = (0, i.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, o.useContext)(r.I),
                    { hash: t } = (0, a.g)(),
                    { screen: n, tab: i } = (0, c.j)();
                return (0, d.c)((o) => {
                    e &&
                        n &&
                        void 0 !== t &&
                        (0, s.rw)(e, {
                            ...o,
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            skeletonId: n.skeletonId,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            ...(i ?? l.Ve),
                        });
                });
            });
        },
        19388: (e, t, n) => {
            'use strict';
            var o;
            (n.d(t, { f: () => o }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(o || (o = {})));
        },
        19840: (e, t, n) => {
            'use strict';
            (n.d(t, { G: () => s }), n(46606));
            var o = n(91136);
            class s extends o.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(e, t) {
                    (super(e, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: t.cause }),
                        (this.statusCode = t.statusCode),
                        Object.setPrototypeOf(this, s.prototype));
                }
            }
        },
        21377: (e, t, n) => {
            'use strict';
            var o;
            (n.d(t, { z: () => o }),
                (function (e) {
                    ((e.NOT_FOUND = 'NOT_FOUND'),
                        (e.INVALID_SEEDS = 'INVALID_SEEDS'),
                        (e.ROOM_DUPLICATION = 'ROOM_DUPLICATION'),
                        (e.ROOM_NOT_FOUND = 'ROOM_NOT_FOUND'),
                        (e.ROOM_LIMIT_EXCEEDED = 'ROOM_LIMIT_EXCEEDED'));
                })(o || (o = {})));
        },
        21891: (e, t, n) => {
            'use strict';
            n.d(t, { A: () => l });
            var o = n(44815),
                s = n(83169),
                i = n(19642),
                r = n(30918);
            let l = function (e, t, n) {
                if (!(0, r.A)(n)) return !1;
                var l = typeof t;
                return ('number' == l ? !!((0, s.A)(n) && (0, i.A)(t, n.length)) : 'string' == l && t in n) && (0, o.A)(n[t], e);
            };
        },
        26732: (e, t, n) => {
            'use strict';
            n.d(t, { h: () => l });
            var o = n(88800),
                s = n(53548),
                i = n(58779),
                r = n(6244);
            let l = (0, i.B)(
                { kind: 'provider', requiredProps: ['tabId', 'tabPos', 'isTabSelectedByDefault'], scope: 'tab' },
                ({ children: e, isTabSelectedByDefault: t, tabId: n, tabPos: i }) => {
                    let l = (0, s.useMemo)(() => ({ isTabSelectedByDefault: t, tabId: n, tabPos: i }), [t, n, i]);
                    return (0, o.jsx)(r.F, { value: l, children: e });
                },
            );
        },
        27403: (e, t, n) => {
            'use strict';
            n.d(t, { A: () => o });
            let o = function (e, t, n) {
                var o = -1,
                    s = e.length;
                (t < 0 && (t = -t > s ? 0 : s + t), (n = n > s ? s : n) < 0 && (n += s), (s = t > n ? 0 : (n - t) >>> 0), (t >>>= 0));
                for (var i = Array(s); ++o < s;) i[o] = e[o + t];
                return i;
            };
        },
        27673: (e, t, n) => {
            'use strict';
            var o;
            (n.d(t, { y: () => o }),
                (function (e) {
                    ((e.DEFAULT = 'default'), (e.MIX = 'mix'), (e.Q2V = 'q2v'), (e.MULTIVIBE = 'multivibe'));
                })(o || (o = {})));
        },
        31266: (e, t, n) => {
            'use strict';
            n.d(t, { F: () => d });
            var o = n(88800),
                s = n(53548),
                i = n(58779),
                r = n(68573),
                l = n(86722),
                a = n(51360);
            let c = (e, t, n) => {
                    let o = e.createBlockViewSession(),
                        s = !1;
                    return { claimLoadedSession: () => (s ? null : ((s = !0), o)), client: e, identity: t, loadedSession: o, screenSession: n };
                },
                d = (0, i.B)(
                    { kind: 'provider', requiredProps: ['blockId', 'blockType', 'blockPosX', 'blockPosY', 'objectsCount'], scope: 'block' },
                    ({ blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: i, blockType: d, children: u, objectsCount: h }) => {
                        let _ = (0, a.N)(),
                            p = (0, s.useContext)(r.k)?.session,
                            m = [e, d, n, i].join(':'),
                            [f, v] = (0, s.useState)(() => c(_, m, p));
                        (f.client !== _ || f.identity !== m || f.screenSession !== p) && v(c(_, m, p));
                        let g = (0, s.useMemo)(
                            () => ({
                                claimLoadedSession: f.claimLoadedSession,
                                loadedSession: f.loadedSession,
                                scope: { blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: i, blockType: d, objectsCount: h },
                            }),
                            [e, t, n, i, d, h, f.claimLoadedSession, f.loadedSession],
                        );
                        return (0, o.jsx)(l.p, { value: g, children: u });
                    },
                );
        },
        37322: (e, t, n) => {
            'use strict';
            n.d(t, { t: () => l });
            var o = n(12540),
                s = n(24767),
                i = n(88800),
                r = { root: '_root_bjogd_1' },
                l = ({ children: e, className: t, size: n = 's', ...l }) =>
                    (0, i.jsx)(s.t, { variant: 'div', type: 'text', size: n, lineClamp: 1, className: (0, o.t)(r.root, t), ...l, children: e });
        },
        37848: (e, t, n) => {
            'use strict';
            n.d(t, { a: () => _ });
            var o = n(88800),
                s = n(53548),
                i = n(68573),
                r = n(58779),
                l = n(51360),
                a = n(80822),
                c = n(97342),
                d = n(64179);
            let u = new WeakMap();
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
                    let n =
                        u.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                n = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                o = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                n();
                                            } finally {
                                                ((t = !1), e.length > 0 && o());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (n(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), o());
                                },
                            };
                        })();
                    (u.set(t, n), (this.queue = n));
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
                ({ children: e, shouldTrackIncomingDeeplink: t, ...n }) => {
                    let r = (0, l.N)(),
                        u = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === a.DomainObjectType.NonApplicable))))(
                            n,
                        ),
                        [_, p] = (0, s.useState)(() => {
                            let e = new h(r.createScreenSession().screenViewUuid, r);
                            return { client: r, input: n, isReady: u, scope: u ? r.createScreenScope(n, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: n, to: o }) => {
                            let { hash: i } = (0, d.g)(),
                                r = (0, s.useRef)(void 0);
                            (0, s.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === r.current) {
                                    let { href: e, search: t } = window.location;
                                    r.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let s = r.current;
                                s &&
                                    n &&
                                    i &&
                                    ((r.current = null),
                                    (0, c.ID)(e, {
                                        pageId: a.AppScreen.Link,
                                        from: a.AppScreen.Link,
                                        to: o,
                                        hash: i,
                                        deepLink: s,
                                        entityType: a.EntityTypes.Deeplink,
                                        entityId: a.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, i, n, o]);
                        })({ client: r, enabled: t, isScreenReady: u, to: n.pageId }),
                        _.client !== r || _.input.pageId !== n.pageId || _.input.skeletonId !== n.skeletonId)
                    ) {
                        let t = new h(r.createScreenSession().screenViewUuid, r),
                            s = { client: r, input: n, isReady: u, scope: u ? r.createScreenScope(n, t) : null, session: t };
                        return (p(s), (0, o.jsx)(i.k, { value: s, children: e }));
                    }
                    if (
                        _.isReady !== u ||
                        _.input.mainObjectType !== n.mainObjectType ||
                        _.input.mainObjectId !== n.mainObjectId ||
                        _.input.displayReasonId !== n.displayReasonId ||
                        _.input.pageIdForFrom !== n.pageIdForFrom ||
                        _.input.pagePlacement !== n.pagePlacement ||
                        _.input.pageStyle !== n.pageStyle
                    ) {
                        let t = { ..._, input: n, isReady: u, scope: u ? r.createScreenScope(n, _.session) : null };
                        return (p(t), (0, o.jsx)(i.k, { value: t, children: e }));
                    }
                    return (0, o.jsx)(i.k, { value: _, children: e });
                },
            );
        },
        38528: (e, t, n) => {
            'use strict';
            n.d(t, { M: () => u });
            var o = n(53548),
                s = n(16873),
                i = n(58779),
                r = n(98504),
                l = n(21450),
                a = n(64179),
                c = n(21646),
                d = n(61647);
            let u = (0, i.n)({ event: 'Tab.Opened', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, o.useContext)(l.I),
                    { hash: t } = (0, a.g)(),
                    { screen: n, tab: i } = (0, c.j)();
                return (0, d.c)(({ tabId: o = i?.tabId ?? r.w, tabPos: l = i?.tabPos ?? r.Vn, isTabSelectedByDefault: a = i?.isTabSelectedByDefault ?? r.p6 } = {}) => {
                    e &&
                        n?.pageId &&
                        void 0 !== t &&
                        (0, s.TV)(e, {
                            hash: t,
                            pageId: n.pageId,
                            skeletonId: n.skeletonId,
                            mainObjectId: n.mainObjectId,
                            mainObjectType: n.mainObjectType,
                            tabId: o,
                            tabPos: l,
                            isTabSelectedByDefault: a,
                        });
                });
            });
        },
        46606: (e, t, n) => {
            'use strict';
            var o;
            (n.d(t, { X: () => o }),
                (function (e) {
                    ((e[(e.NOT_MODIFIED = 304)] = 'NOT_MODIFIED'),
                        (e[(e.NOT_FOUND = 404)] = 'NOT_FOUND'),
                        (e[(e.BAD_REQUEST = 400)] = 'BAD_REQUEST'),
                        (e[(e.REQUEST_TIMEOUT = 408)] = 'REQUEST_TIMEOUT'),
                        (e[(e.PRECONDITION_FAILED = 412)] = 'PRECONDITION_FAILED'),
                        (e[(e.TEAPOT = 418)] = 'TEAPOT'));
                })(o || (o = {})));
        },
        46640: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => a });
            var o = n(53548),
                s = n(58779),
                i = n(51360),
                r = n(74304),
                l = n(61647);
            let a = (0, s.n)({ event: 'LandingBlock.ActionPerformed', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, i.N)(),
                    t = (0, r.w)(),
                    n = (0, o.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)((e) => {
                    t?.object && n && n.actionPerformed({ ...e, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        49307: (e, t, n) => {
            'use strict';
            var o;
            (n.d(t, { h: () => o }),
                (function (e) {
                    ((e.ALL = 'all'), (e.LIKED = 'liked'), (e.ROOMS = 'rooms'));
                })(o || (o = {})));
        },
        52104: (e, t, n) => {
            'use strict';
            n.d(t, { g: () => a });
            var o = n(53548),
                s = n(58779),
                i = n(51360),
                r = n(74304),
                l = n(61647);
            let a = (0, s.n)({ event: 'LandingBlock.Started', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, i.N)(),
                    t = (0, r.w)(),
                    n = (0, o.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)(() => {
                    n?.started();
                });
            });
        },
        53470: (e, t, n) => {
            'use strict';
            var o;
            (n.d(t, { $: () => o }),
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
                })(o || (o = {})));
        },
        56949: (e, t, n) => {
            'use strict';
            n.d(t, { Te: () => O, XW: () => x });
            var o = n(53548),
                s = n(53405);
            function i(e, t, n) {
                let o,
                    s = n.initialDeps ?? [];
                function i() {
                    var i, r, l, a;
                    let c, d;
                    n.key && (null == (i = n.debug) ? void 0 : i.call(n)) && (c = Date.now());
                    let u = e();
                    if (!(u.length !== s.length || u.some((e, t) => s[t] !== e))) return o;
                    if (
                        ((s = u),
                        n.key && (null == (r = n.debug) ? void 0 : r.call(n)) && (d = Date.now()),
                        (o = t(...u)),
                        n.key && (null == (l = n.debug) ? void 0 : l.call(n)))
                    ) {
                        let e = Math.round((Date.now() - c) * 100) / 100,
                            t = Math.round((Date.now() - d) * 100) / 100,
                            o = t / 16,
                            s = (e, t) => {
                                for (e = String(e); e.length < t;) e = ' ' + e;
                                return e;
                            };
                        console.info(
                            `%c⏱ ${s(t, 5)} /${s(e, 5)} ms`,
                            `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * o, 120))}deg 100% 31%);`,
                            null == n ? void 0 : n.key,
                        );
                    }
                    return (null == (a = null == n ? void 0 : n.onChange) || a.call(n, o), o);
                }
                return (
                    (i.updateDeps = (e) => {
                        s = e;
                    }),
                    i
                );
            }
            function r(e, t) {
                if (void 0 !== e) return e;
                throw Error(`Unexpected undefined${t ? `: ${t}` : ''}`);
            }
            let l = (e, t, n) => {
                    let o;
                    return function (...s) {
                        (e.clearTimeout(o), (o = e.setTimeout(() => t.apply(this, s), n)));
                    };
                },
                a = (e) => e,
                c = (e) => {
                    let t = Math.max(e.startIndex - e.overscan, 0),
                        n = Math.min(e.endIndex + e.overscan, e.count - 1),
                        o = [];
                    for (let e = t; e <= n; e++) o.push(e);
                    return o;
                },
                d = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let o = e.targetWindow;
                    if (!o) return;
                    let s = (e) => {
                        let { width: n, height: o } = e;
                        t({ width: Math.round(n), height: Math.round(o) });
                    };
                    if ((s(n.getBoundingClientRect()), !o.ResizeObserver)) return () => {};
                    let i = new o.ResizeObserver((t) => {
                        let o = () => {
                            let e = t[0];
                            if (null == e ? void 0 : e.borderBoxSize) {
                                let t = e.borderBoxSize[0];
                                if (t) return void s({ width: t.inlineSize, height: t.blockSize });
                            }
                            s(n.getBoundingClientRect());
                        };
                        e.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(o) : o();
                    });
                    return (
                        i.observe(n, { box: 'border-box' }),
                        () => {
                            i.unobserve(n);
                        }
                    );
                },
                u = { passive: !0 },
                h = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let o = () => {
                        t({ width: n.innerWidth, height: n.innerHeight });
                    };
                    return (
                        o(),
                        n.addEventListener('resize', o, u),
                        () => {
                            n.removeEventListener('resize', o);
                        }
                    );
                },
                _ = 'undefined' == typeof window || 'onscrollend' in window,
                p = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let o = e.targetWindow;
                    if (!o) return;
                    let s = 0,
                        i =
                            e.options.useScrollendEvent && _
                                ? () => void 0
                                : l(
                                      o,
                                      () => {
                                          t(s, !1);
                                      },
                                      e.options.isScrollingResetDelay,
                                  ),
                        r = (o) => () => {
                            let { horizontal: r, isRtl: l } = e.options;
                            ((s = r ? n.scrollLeft * ((l && -1) || 1) : n.scrollTop), i(), t(s, o));
                        },
                        a = r(!0),
                        c = r(!1);
                    (c(), n.addEventListener('scroll', a, u));
                    let d = e.options.useScrollendEvent && _;
                    return (
                        d && n.addEventListener('scrollend', c, u),
                        () => {
                            (n.removeEventListener('scroll', a), d && n.removeEventListener('scrollend', c));
                        }
                    );
                },
                m = (e, t) => {
                    let n = e.scrollElement;
                    if (!n) return;
                    let o = e.targetWindow;
                    if (!o) return;
                    let s = 0,
                        i =
                            e.options.useScrollendEvent && _
                                ? () => void 0
                                : l(
                                      o,
                                      () => {
                                          t(s, !1);
                                      },
                                      e.options.isScrollingResetDelay,
                                  ),
                        r = (o) => () => {
                            ((s = n[e.options.horizontal ? 'scrollX' : 'scrollY']), i(), t(s, o));
                        },
                        a = r(!0),
                        c = r(!1);
                    (c(), n.addEventListener('scroll', a, u));
                    let d = e.options.useScrollendEvent && _;
                    return (
                        d && n.addEventListener('scrollend', c, u),
                        () => {
                            (n.removeEventListener('scroll', a), d && n.removeEventListener('scrollend', c));
                        }
                    );
                },
                f = (e, t, n) => {
                    if (null == t ? void 0 : t.borderBoxSize) {
                        let e = t.borderBoxSize[0];
                        if (e) return Math.round(e[n.options.horizontal ? 'inlineSize' : 'blockSize']);
                    }
                    return Math.round(e.getBoundingClientRect()[n.options.horizontal ? 'width' : 'height']);
                },
                v = (e, { adjustments: t = 0, behavior: n }, o) => {
                    var s, i;
                    null == (i = null == (s = o.scrollElement) ? void 0 : s.scrollTo) || i.call(s, { [o.options.horizontal ? 'left' : 'top']: e + t, behavior: n });
                },
                g = (e, { adjustments: t = 0, behavior: n }, o) => {
                    var s, i;
                    null == (i = null == (s = o.scrollElement) ? void 0 : s.scrollTo) || i.call(s, { [o.options.horizontal ? 'left' : 'top']: e + t, behavior: n });
                };
            class b {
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
                                    var n;
                                    (null == (n = t()) || n.disconnect(), (e = null));
                                },
                                observe: (e) => {
                                    var n;
                                    return null == (n = t()) ? void 0 : n.observe(e, { box: 'border-box' });
                                },
                                unobserve: (e) => {
                                    var n;
                                    return null == (n = t()) ? void 0 : n.unobserve(e);
                                },
                            };
                        })()),
                        (this.range = null),
                        (this.setOptions = (e) => {
                            (Object.entries(e).forEach(([t, n]) => {
                                void 0 === n && delete e[t];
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
                            var t, n;
                            null == (n = (t = this.options).onChange) || n.call(t, this, e);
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
                            let n = new Map(),
                                o = new Map();
                            for (let s = t - 1; s >= 0; s--) {
                                let t = e[s];
                                if (n.has(t.lane)) continue;
                                let i = o.get(t.lane);
                                if ((null == i || t.end > i.end ? o.set(t.lane, t) : t.end < i.end && n.set(t.lane, !0), n.size === this.options.lanes)) break;
                            }
                            return o.size === this.options.lanes
                                ? Array.from(o.values()).sort((e, t) => (e.end === t.end ? e.index - t.index : e.end - t.end))[0]
                                : void 0;
                        }),
                        (this.getMeasurementOptions = i(
                            () => [this.options.count, this.options.paddingStart, this.options.scrollMargin, this.options.getItemKey, this.options.enabled],
                            (e, t, n, o, s) => ((this.pendingMeasuredCacheIndexes = []), { count: e, paddingStart: t, scrollMargin: n, getItemKey: o, enabled: s }),
                            { key: !1 },
                        )),
                        (this.getMeasurements = i(
                            () => [this.getMeasurementOptions(), this.itemSizeCache],
                            ({ count: e, paddingStart: t, scrollMargin: n, getItemKey: o, enabled: s }, i) => {
                                if (!s) return ((this.measurementsCache = []), this.itemSizeCache.clear(), []);
                                0 === this.measurementsCache.length &&
                                    ((this.measurementsCache = this.options.initialMeasurementsCache),
                                    this.measurementsCache.forEach((e) => {
                                        this.itemSizeCache.set(e.key, e.size);
                                    }));
                                let r = this.pendingMeasuredCacheIndexes.length > 0 ? Math.min(...this.pendingMeasuredCacheIndexes) : 0;
                                this.pendingMeasuredCacheIndexes = [];
                                let l = this.measurementsCache.slice(0, r);
                                for (let s = r; s < e; s++) {
                                    let e = o(s),
                                        r = 1 === this.options.lanes ? l[s - 1] : this.getFurthestMeasurement(l, s),
                                        a = r ? r.end + this.options.gap : t + n,
                                        c = i.get(e),
                                        d = 'number' == typeof c ? c : this.options.estimateSize(s),
                                        u = a + d,
                                        h = r ? r.lane : s % this.options.lanes;
                                    l[s] = { index: s, start: a, size: d, end: u, key: e, lane: h };
                                }
                                return ((this.measurementsCache = l), l);
                            },
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.calculateRange = i(
                            () => [this.getMeasurements(), this.getSize(), this.getScrollOffset(), this.options.lanes],
                            (e, t, n, o) =>
                                (this.range =
                                    e.length > 0 && t > 0
                                        ? (function ({ measurements: e, outerSize: t, scrollOffset: n, lanes: o }) {
                                              let s = e.length - 1,
                                                  i = E(0, s, (t) => e[t].start, n),
                                                  r = i;
                                              if (1 === o) for (; r < s && e[r].end < n + t;) r++;
                                              else if (o > 1) {
                                                  let l = Array(o).fill(0);
                                                  for (; r < s && l.some((e) => e < n + t);) {
                                                      let t = e[r];
                                                      ((l[t.lane] = t.end), r++);
                                                  }
                                                  let a = Array(o).fill(n + t);
                                                  for (; i > 0 && a.some((e) => e >= n);) {
                                                      let t = e[i];
                                                      ((a[t.lane] = t.start), i--);
                                                  }
                                                  ((i = Math.max(0, i - (i % o))), (r = Math.min(s, r + (o - 1 - (r % o)))));
                                              }
                                              return { startIndex: i, endIndex: r };
                                          })({ measurements: e, outerSize: t, scrollOffset: n, lanes: o })
                                        : null),
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.getVirtualIndexes = i(
                            () => {
                                let e = null,
                                    t = null,
                                    n = this.calculateRange();
                                return (
                                    n && ((e = n.startIndex), (t = n.endIndex)),
                                    this.maybeNotify.updateDeps([this.isScrolling, e, t]),
                                    [this.options.rangeExtractor, this.options.overscan, this.options.count, e, t]
                                );
                            },
                            (e, t, n, o, s) => (null === o || null === s ? [] : e({ startIndex: o, endIndex: s, overscan: t, count: n })),
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.indexFromElement = (e) => {
                            let t = this.options.indexAttribute,
                                n = e.getAttribute(t);
                            return n ? parseInt(n, 10) : (console.warn(`Missing attribute name '${t}={index}' on measured element.`), -1);
                        }),
                        (this._measureElement = (e, t) => {
                            let n = this.indexFromElement(e),
                                o = this.measurementsCache[n];
                            if (!o) return;
                            let s = o.key,
                                i = this.elementsCache.get(s);
                            (i !== e && (i && this.observer.unobserve(i), this.observer.observe(e), this.elementsCache.set(s, e)),
                                e.isConnected && this.resizeItem(n, this.options.measureElement(e, t, this)));
                        }),
                        (this.resizeItem = (e, t) => {
                            let n = this.measurementsCache[e];
                            if (!n) return;
                            let o = t - (this.itemSizeCache.get(n.key) ?? n.size);
                            0 !== o &&
                                ((void 0 !== this.shouldAdjustScrollPositionOnItemSizeChange
                                    ? this.shouldAdjustScrollPositionOnItemSizeChange(n, o, this)
                                    : n.start < this.getScrollOffset() + this.scrollAdjustments) &&
                                    this._scrollToOffset(this.getScrollOffset(), { adjustments: (this.scrollAdjustments += o), behavior: void 0 }),
                                this.pendingMeasuredCacheIndexes.push(n.index),
                                (this.itemSizeCache = new Map(this.itemSizeCache.set(n.key, t))),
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
                                let n = [];
                                for (let o = 0, s = e.length; o < s; o++) {
                                    let s = t[e[o]];
                                    n.push(s);
                                }
                                return n;
                            },
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.getVirtualItemForOffset = (e) => {
                            let t = this.getMeasurements();
                            if (0 !== t.length) return r(t[E(0, t.length - 1, (e) => r(t[e]).start, e)]);
                        }),
                        (this.getOffsetForAlignment = (e, t, n = 0) => {
                            let o = this.getSize(),
                                s = this.getScrollOffset();
                            ('auto' === t && (t = e >= s + o ? 'end' : 'start'), 'center' === t ? (e += (n - o) / 2) : 'end' === t && (e -= o));
                            let i = this.options.horizontal ? 'scrollWidth' : 'scrollHeight';
                            return Math.max(
                                Math.min(
                                    (this.scrollElement
                                        ? 'document' in this.scrollElement
                                            ? this.scrollElement.document.documentElement[i]
                                            : this.scrollElement[i]
                                        : 0) - o,
                                    e,
                                ),
                                0,
                            );
                        }),
                        (this.getOffsetForIndex = (e, t = 'auto') => {
                            e = Math.max(0, Math.min(e, this.options.count - 1));
                            let n = this.measurementsCache[e];
                            if (!n) return;
                            let o = this.getSize(),
                                s = this.getScrollOffset();
                            if ('auto' === t)
                                if (n.end >= s + o - this.options.scrollPaddingEnd) t = 'end';
                                else {
                                    if (!(n.start <= s + this.options.scrollPaddingStart)) return [s, t];
                                    t = 'start';
                                }
                            let i = 'end' === t ? n.end + this.options.scrollPaddingEnd : n.start - this.options.scrollPaddingStart;
                            return [this.getOffsetForAlignment(i, t, n.size), t];
                        }),
                        (this.isDynamicMode = () => this.elementsCache.size > 0),
                        (this.cancelScrollToIndex = () => {
                            null !== this.scrollToIndexTimeoutId &&
                                this.targetWindow &&
                                (this.targetWindow.clearTimeout(this.scrollToIndexTimeoutId), (this.scrollToIndexTimeoutId = null));
                        }),
                        (this.scrollToOffset = (e, { align: t = 'start', behavior: n } = {}) => {
                            (this.cancelScrollToIndex(),
                                'smooth' === n && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'),
                                this._scrollToOffset(this.getOffsetForAlignment(e, t), { adjustments: void 0, behavior: n }));
                        }),
                        (this.scrollToIndex = (e, { align: t = 'auto', behavior: n } = {}) => {
                            ((e = Math.max(0, Math.min(e, this.options.count - 1))),
                                this.cancelScrollToIndex(),
                                'smooth' === n && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'));
                            let o = this.getOffsetForIndex(e, t);
                            if (!o) return;
                            let [s, i] = o;
                            (this._scrollToOffset(s, { adjustments: void 0, behavior: n }),
                                'smooth' !== n &&
                                    this.isDynamicMode() &&
                                    this.targetWindow &&
                                    (this.scrollToIndexTimeoutId = this.targetWindow.setTimeout(() => {
                                        if (((this.scrollToIndexTimeoutId = null), this.elementsCache.has(this.options.getItemKey(e)))) {
                                            let [t] = r(this.getOffsetForIndex(e, i));
                                            1 > Math.abs(t - this.getScrollOffset()) || this.scrollToIndex(e, { align: i, behavior: n });
                                        } else this.scrollToIndex(e, { align: i, behavior: n });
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
                                n = this.getMeasurements();
                            if (0 === n.length) t = this.options.paddingStart;
                            else if (1 === this.options.lanes) t = (null == (e = n[n.length - 1]) ? void 0 : e.end) ?? 0;
                            else {
                                let e = Array(this.options.lanes).fill(null),
                                    o = n.length - 1;
                                for (; o > 0 && e.some((e) => null === e);) {
                                    let t = n[o];
                                    (null === e[t.lane] && (e[t.lane] = t.end), o--);
                                }
                                t = Math.max(...e.filter((e) => null !== e));
                            }
                            return Math.max(t - this.options.scrollMargin + this.options.paddingEnd, 0);
                        }),
                        (this._scrollToOffset = (e, { adjustments: t, behavior: n }) => {
                            this.options.scrollToFn(e, { behavior: n, adjustments: t }, this);
                        }),
                        (this.measure = () => {
                            ((this.itemSizeCache = new Map()), this.notify(!1));
                        }),
                        this.setOptions(e));
                }
            }
            let E = (e, t, n, o) => {
                    for (; e <= t;) {
                        let s = ((e + t) / 2) | 0,
                            i = n(s);
                        if (i < o) e = s + 1;
                        else {
                            if (!(i > o)) return s;
                            t = s - 1;
                        }
                    }
                    return e > 0 ? e - 1 : 0;
                },
                I = 'undefined' != typeof document ? o.useLayoutEffect : o.useEffect;
            function y(e) {
                let t = o.useReducer(() => ({}), {})[1],
                    n = {
                        ...e,
                        onChange: (n, o) => {
                            var i;
                            (o ? (0, s.flushSync)(t) : t(), null == (i = e.onChange) || i.call(e, n, o));
                        },
                    },
                    [i] = o.useState(() => new b(n));
                return (i.setOptions(n), I(() => i._didMount(), []), I(() => i._willUpdate()), i);
            }
            function O(e) {
                return y({ observeElementRect: d, observeElementOffset: p, scrollToFn: g, ...e });
            }
            function x(e) {
                return y({
                    getScrollElement: () => ('undefined' != typeof document ? window : null),
                    observeElementRect: h,
                    observeElementOffset: m,
                    scrollToFn: v,
                    initialOffset: () => ('undefined' != typeof document ? window.scrollY : 0),
                    ...e,
                });
            }
        },
        57276: (e, t, n) => {
            'use strict';
            n.d(t, { A: () => d });
            var o = n(3176),
                s = n(1812),
                i = n(50273),
                r = Object.prototype,
                l = Function.prototype.toString,
                a = r.hasOwnProperty,
                c = l.call(Object);
            let d = function (e) {
                if (!(0, i.A)(e) || '[object Object]' != (0, o.A)(e)) return !1;
                var t = (0, s.A)(e);
                if (null === t) return !0;
                var n = a.call(t, 'constructor') && t.constructor;
                return 'function' == typeof n && n instanceof n && l.call(n) == c;
            };
        },
        64485: (e, t, n) => {
            'use strict';
            var o;
            (n.d(t, { _: () => o }),
                (function (e) {
                    ((e.UNKNOWN = 'unknown'),
                        (e.ALBUM = 'album'),
                        (e.SINGLE = 'single'),
                        (e.COMPILATION = 'compilation'),
                        (e.PODCAST = 'podcast'),
                        (e.PRACTICE = 'practice'),
                        (e.FAIRY_TALE = 'fairy-tale'),
                        (e.AUDIOBOOK = 'audiobook'),
                        (e.VIDEO_SINGLE = 'video-single'),
                        (e.VIDEO_ALBUM = 'video-album'),
                        (e.RADIO = 'radio'),
                        (e.ASMR = 'asmr'),
                        (e.NOISE = 'noise'),
                        (e.SOUNDSCAPE = 'soundscape'));
                })(o || (o = {})));
        },
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function n(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function o(e) {
                var o = [];
                return (function e(s) {
                    if (null === s || 'object' != typeof s) return s;
                    if (-1 !== o.indexOf(s)) return '[Circular]';
                    if ((o.push(s), 'function' == typeof s.toJSON))
                        try {
                            var i = e(s.toJSON());
                            return (o.pop(), i);
                        } catch (e) {
                            return n(e);
                        }
                    if (Array.isArray(s)) {
                        var r = s.map(e);
                        return (o.pop(), r);
                    }
                    var l = Object.keys(s).reduce(function (o, i) {
                        return (
                            (o[i] = e(
                                (function (e, o) {
                                    if (t.call(e, o))
                                        try {
                                            return e[o];
                                        } catch (e) {
                                            return n(e);
                                        }
                                    return e[o];
                                })(s, i),
                            )),
                            o
                        );
                    }, {});
                    return (o.pop(), l);
                })(e);
            }
            ((e.exports = function (e, t, n) {
                return JSON.stringify(o(e), t, n);
            }),
                (e.exports.ensureProperties = o));
        },
        71142: (e, t, n) => {
            'use strict';
            n.d(t, { M: () => h, h: () => _ });
            var o = n(12540),
                s = n(24767),
                i = n(12737),
                r = n(37322),
                l = n(53548),
                a = n(88800),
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
                d = {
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
                u = (e) => {
                    let {
                        forwardRef: t,
                        view: n,
                        className: r,
                        textPosition: l = 'left',
                        contentLinesCount: c = 2,
                        title: u,
                        description: h,
                        explicitMarkComponent: _,
                        chart: p,
                        children: m,
                        srTitle: f,
                        wrapperClassName: v,
                        ...g
                    } = e;
                    return (0, a.jsxs)('div', {
                        className: (0, o.t)(d.root, r),
                        ref: t,
                        ...g,
                        children: [
                            (0, a.jsx)(i.t, { children: null != f ? f : u }),
                            (0, a.jsx)('div', { className: d.viewContainer, children: n }),
                            (0, a.jsxs)('div', {
                                className: (0, o.t)(d.wrapper, v),
                                children: [
                                    p,
                                    (0, a.jsxs)('div', {
                                        className: (0, o.t)(d.content, d['content_'.concat(l)], d['content_linesCount_'.concat(c)]),
                                        children: [
                                            u &&
                                                (0, a.jsxs)('div', {
                                                    className: d.titleContainer,
                                                    children: [
                                                        (0, a.jsx)(s.t, {
                                                            className: d.title,
                                                            variant: 'div',
                                                            type: 'entity',
                                                            size: 's',
                                                            weight: 'medium',
                                                            lineClamp: 2,
                                                            children: u,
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
                h = (0, l.forwardRef)((e, t) => (0, a.jsx)(u, { forwardRef: t, ...e })),
                _ = (e) => {
                    let {
                            className: t,
                            playControl: n,
                            likeControl: s,
                            menuControl: i,
                            pinControl: l,
                            trailerControl: d,
                            isVisible: u,
                            radius: h = 'default',
                            bottomContainerClassName: _,
                            labelText: p,
                        } = e,
                        m = d || n,
                        f = i || s;
                    return (0, a.jsxs)('div', {
                        className: (0, o.t)(c.root, c.controls, { [c.controls_visible]: u }, c['controls_radius_'.concat(h)], t),
                        children: [
                            (0, a.jsx)('div', { className: c.top, children: l }),
                            (0, a.jsxs)('div', {
                                className: (0, o.t)(c.bottom, _),
                                children: [
                                    m && (0, a.jsxs)('div', { className: c.bottom_left, children: [d, n] }),
                                    f && (0, a.jsxs)('div', { className: c.bottom_right, children: [i, s] }),
                                ],
                            }),
                            !!p && (0, a.jsx)(r.t, { className: c.label, children: p }),
                        ],
                    });
                };
        },
        72113: (e, t, n) => {
            'use strict';
            n.d(t, { N: () => d });
            var o = n(12540),
                s = n(70767),
                i = n(5332),
                r = n(53548),
                l = n(88800),
                a = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                c = (e) => {
                    let { forwardRef: t, className: n, containerClassName: r, children: c, ...d } = e,
                        u = (0, s.y)(t, null),
                        h = (0, i.L)({ listenIsScrolling: !0, elementRef: u });
                    return (0, l.jsx)('div', {
                        className: (0, o.t)(a.root, { [a.root_scrolling]: h, [a.root_notScrolling]: !h }, n),
                        ref: u,
                        ...d,
                        children: (0, l.jsx)('div', { className: (0, o.t)(a.container, r), children: c }),
                    });
                },
                d = (0, r.forwardRef)((e, t) => (0, l.jsx)(c, { forwardRef: t, ...e }));
        },
        72346: (e, t, n) => {
            'use strict';
            n.d(t, { H: () => l });
            var o = n(18755),
                s = n(88542),
                i = n(87819),
                r = n(53548),
                l = function () {
                    var e;
                    let {
                            ref: t,
                            onLongPress: n,
                            delay: l = 500,
                            movementThreshold: a = 10,
                            disabled: c = !1,
                            allowMouse: d = !1,
                            scale: u,
                        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        [h, _] = (0, s.d)(),
                        p = null != (e = (0, i.SV)([_, t])) ? e : _,
                        [m, f] = (0, r.useState)(!1),
                        [v, g] = (0, r.useState)(!1),
                        b = (0, r.useRef)(void 0),
                        E = (0, o.c)((e, t) => (null == n ? void 0 : n(e, t))),
                        I = (0, o.c)(() => {
                            var e;
                            (null == (e = b.current) || e.call(b), g(!1));
                        });
                    return (
                        (0, r.useEffect)(() => {
                            if (!h || c) return;
                            let e = h.ownerDocument,
                                t = e.defaultView;
                            if (!t) return;
                            let n = new AbortController(),
                                o,
                                s,
                                i,
                                r;
                            function _() {
                                (t.clearTimeout(i), (i = void 0), null == r || r.cancel(), (r = void 0), (o = void 0), f(!1), null == s || s.abort(), (s = void 0));
                            }
                            function p(e) {
                                o && e.pointerId === o.pointerId && Math.hypot(e.clientX - o.clientX, e.clientY - o.clientY) > a && _();
                            }
                            function m(e) {
                                e.pointerId === (null == o ? void 0 : o.pointerId) && _();
                            }
                            function v(e) {
                                e.pointerId !== (null == o ? void 0 : o.pointerId) && _();
                            }
                            function I() {
                                'hidden' === e.visibilityState && _();
                            }
                            return (
                                (b.current = _),
                                h.addEventListener(
                                    'pointerdown',
                                    (n) => {
                                        var a;
                                        let c = 'touch' === n.pointerType || 'pen' === n.pointerType || (d && 'mouse' === n.pointerType);
                                        if (o || !n.isPrimary || 0 !== n.button || !c) return;
                                        ((o = n),
                                            (s = new AbortController()),
                                            f(!0),
                                            g(!1),
                                            void 0 !== u &&
                                                u > 0 &&
                                                Number.isFinite(u) &&
                                                !(null == (a = t.matchMedia) ? void 0 : a.call(t, '(prefers-reduced-motion: reduce)').matches) &&
                                                h.animate &&
                                                (r = h.animate([{ transform: 'scale(1)' }, { transform: 'scale('.concat(u, ')') }], {
                                                    duration: 150,
                                                    easing: 'ease-out',
                                                    fill: 'forwards',
                                                    composite: 'add',
                                                })));
                                        let b = s.signal;
                                        (e.addEventListener('pointermove', p, { capture: !0, passive: !0, signal: b }),
                                            e.addEventListener('pointerup', m, { capture: !0, signal: b }),
                                            e.addEventListener('pointercancel', m, { capture: !0, signal: b }),
                                            e.addEventListener('lostpointercapture', m, { capture: !0, signal: b }),
                                            e.addEventListener('pointerdown', v, { capture: !0, signal: b }),
                                            e.addEventListener('scroll', _, { capture: !0, passive: !0, signal: b }),
                                            e.addEventListener('visibilitychange', I, { signal: b }),
                                            t.addEventListener('scroll', _, { passive: !0, signal: b }),
                                            t.addEventListener('blur', _, { signal: b }),
                                            (i = t.setTimeout(() => {
                                                ((i = void 0),
                                                    h.isConnected
                                                        ? (((e, t) => {
                                                              let n = e.ownerDocument,
                                                                  o = n.defaultView;
                                                              if (!o) return;
                                                              let s = new AbortController(),
                                                                  i,
                                                                  r = !1;
                                                              function l() {
                                                                  (o.clearTimeout(i), s.abort());
                                                              }
                                                              function a(e) {
                                                                  e.pointerId === t.pointerId && ((r = !0), o.clearTimeout(i), (i = o.setTimeout(l, 750)));
                                                              }
                                                              i = o.setTimeout(l, 6e4);
                                                              let c = s.signal;
                                                              (n.addEventListener(
                                                                  'click',
                                                                  function (n) {
                                                                      let o = 'pointerId' in n ? n.pointerId === t.pointerId : n.composedPath().includes(e);
                                                                      0 !== n.detail && o && (n.preventDefault(), n.stopPropagation(), l());
                                                                  },
                                                                  { capture: !0, signal: c },
                                                              ),
                                                                  n.addEventListener(
                                                                      'pointerdown',
                                                                      function () {
                                                                          r && l();
                                                                      },
                                                                      { capture: !0, signal: c },
                                                                  ),
                                                                  n.addEventListener(
                                                                      'contextmenu',
                                                                      function (n) {
                                                                          'mouse' !== t.pointerType && n.composedPath().includes(e) && n.preventDefault();
                                                                      },
                                                                      { capture: !0, signal: c },
                                                                  ),
                                                                  n.addEventListener('pointerup', a, { capture: !0, signal: c }),
                                                                  n.addEventListener('pointercancel', a, { capture: !0, signal: c }),
                                                                  o.addEventListener('blur', l, { signal: c }));
                                                          })(h, n),
                                                          g(!0),
                                                          E(n, h))
                                                        : _());
                                            }, l)));
                                    },
                                    { passive: !0, signal: n.signal },
                                ),
                                h.addEventListener(
                                    'contextmenu',
                                    (e) => {
                                        o && 'mouse' !== o.pointerType && e.preventDefault();
                                    },
                                    { signal: n.signal },
                                ),
                                () => {
                                    (_(), (b.current = void 0), n.abort());
                                }
                            );
                        }, [h, c, l, a, d, u, E]),
                        { ref: p, isPressing: m, isLongPressed: v, reset: I }
                    );
                };
        },
        74304: (e, t, n) => {
            'use strict';
            n.d(t, { w: () => d });
            var o = n(53548),
                s = n(86722),
                i = n(32395),
                r = n(63930),
                l = n(68573),
                a = n(6244),
                c = n(98504);
            let d = () => {
                let e = (0, o.useContext)(l.k),
                    t = e?.isReady ? e.scope : null,
                    n = (0, o.useContext)(a.F) ?? c.Ve,
                    d = (0, o.useContext)(i.S),
                    u = (0, o.useContext)(s.p),
                    h = (0, o.useContext)(r.l),
                    _ = (0, o.useMemo)(() => (t && u ? { block: u.scope, filter: d, object: h?.scope ?? null, screen: t, tab: n } : null), [u, d, h, t, n]);
                return (0, o.useMemo)(() => (u && _ ? { block: u, object: h, snapshot: _ } : null), [u, h, _]);
            };
        },
        77451: (e, t, n) => {
            'use strict';
            n.d(t, { Jt: () => i, TF: () => l, hZ: () => r });
            var o = function () {
                return (o =
                    Object.assign ||
                    function (e) {
                        for (var t, n = 1, o = arguments.length; n < o; n++)
                            for (var s in (t = arguments[n])) Object.prototype.hasOwnProperty.call(t, s) && (e[s] = t[s]);
                        return e;
                    }).apply(this, arguments);
            };
            function s(e, t) {
                if (!t) return '';
                var n = '; ' + e;
                return !0 === t ? n : n + '=' + t;
            }
            function i(e) {
                return (function (e) {
                    for (var t = {}, n = e ? e.split('; ') : [], o = 0; o < n.length; o++) {
                        var s = n[o].split('='),
                            i = s.slice(1).join('=');
                        '"' === i[0] && (i = i.slice(1, -1));
                        try {
                            t[decodeURIComponent(s[0])] = i.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
                        } catch (e) {}
                    }
                    return t;
                })(document.cookie)[e];
            }
            function r(e, t, n) {
                var i;
                document.cookie =
                    ((i = o({ path: '/' }, n)),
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
                                s('Expires', e.expires ? e.expires.toUTCString() : '') +
                                s('Domain', e.domain) +
                                s('Path', e.path) +
                                s('Secure', e.secure) +
                                s('SameSite', e.sameSite)
                            );
                        })(i));
            }
            function l(e, t) {
                r(e, '', o(o({}, t), { expires: -1 }));
            }
        },
        78126: (e, t, n) => {
            'use strict';
            n.d(t, { u: () => h });
            var o = n(53548),
                s = n(97342),
                i = n(58779),
                r = n(21450),
                l = n(98504),
                a = n(68573),
                c = n(64179),
                d = n(21646),
                u = n(61647);
            let h = (0, i.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, o.useContext)(r.I),
                    { hash: t } = (0, c.g)(),
                    { screen: n, tab: i } = (0, d.j)(),
                    h = (0, o.useContext)(a.k)?.session,
                    { current: _ } = (0, o.useRef)(Symbol()),
                    p = !!n,
                    m = (o) => {
                        if (!e || !h || !n?.pageId || void 0 === t || !p) return !1;
                        let r = {
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            skeletonId: n.skeletonId,
                            viewUuid: n.screenViewUuid,
                            ...(i ?? l.Ve),
                        };
                        return (o ? h.open(_, () => (0, s.Fn)(e, r)) : h.close(_, () => (0, s.PO)(e, r)), !0);
                    },
                    [f, v] = (0, o.useState)(() => ({ session: h, send: m, opened: !1 })),
                    g = f;
                (f.session !== h && v((g = { session: h, send: m, opened: !1 })),
                    (0, o.useInsertionEffect)(() => {
                        p && void 0 !== t && (g.send = m);
                    }, [g, t, p, m]));
                let b = (0, u.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, o.useEffect)(
                    () => (
                        b(g, !0),
                        () => {
                            (g.opened && b(g, !1), g.session?.release(_));
                        }
                    ),
                    [_, g, b],
                ),
                    (0, o.useEffect)(() => {
                        b(g, !0);
                    }, [g, t, p, b]));
            });
        },
        81038: (e, t, n) => {
            'use strict';
            n.d(t, { y: () => r });
            var o = n(12540),
                s = n(88800),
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
                    let { className: t, thicknessSizeRatio: n = 0.1, paddingSizeRatio: r = 0.08, size: l, ...a } = e,
                        c = 100 * n,
                        d = 50 - c / 2 - 100 * r,
                        u = ((3 * Math.PI) / 2) * d;
                    return (0, s.jsxs)('svg', {
                        viewBox: '0 0 '.concat(100, ' ').concat(100),
                        className: (0, o.t)(i.root, i['root_size_'.concat(l)], t),
                        'aria-hidden': !0,
                        ...a,
                        children: [
                            (0, s.jsx)('defs', {
                                children: (0, s.jsx)('mask', {
                                    id: 'mask',
                                    maskContentUnits: 'userSpaceOnUse',
                                    children: (0, s.jsx)('circle', {
                                        cx: 50,
                                        cy: 50,
                                        r: d,
                                        stroke: 'white',
                                        strokeLinecap: 'round',
                                        strokeWidth: c,
                                        strokeDasharray: u,
                                        fill: 'none',
                                    }),
                                }),
                            }),
                            (0, s.jsx)('foreignObject', {
                                x: '0',
                                y: '0',
                                width: 100,
                                height: 100,
                                mask: 'url(#mask)',
                                children: (0, s.jsx)('div', { className: i.gradient }),
                            }),
                        ],
                    });
                };
        },
        84188: (e, t, n) => {
            'use strict';
            n.d(t, { Sz: () => c, gu: () => d });
            var o = n(12540),
                s = n(19696),
                i = n(53548),
                r = n(88800),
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
                d = (e) => {
                    let { size: t = 'xl', alignIcon: n = a.LEFT, lang: d = c.RU, collapsed: u, shownAnimation: h, className: _, ...p } = e,
                        m = (0, i.useMemo)(() => {
                            switch (n) {
                                case a.LEFT:
                                    return (0, r.jsxs)('div', {
                                        className: l.leftLogoContainer,
                                        children: [
                                            (0, r.jsx)('div', {
                                                className: (0, o.t)(l.leftIconContainer, { [l.leftIconContainer_collapsed]: u, [l.leftIconContainer_animate]: h }),
                                                children: (0, r.jsx)(s.t, { variant: 'musicLogoLeft'.concat(d), className: l.leftIcon }),
                                            }),
                                            (0, r.jsx)('div', {
                                                className: l.collapsedIconContainer,
                                                children: (0, r.jsx)(s.t, { variant: 'musicLogo', className: l.collapsedIcon }),
                                            }),
                                        ],
                                    });
                                case a.CENTER:
                                    return (0, r.jsx)(s.t, { variant: 'musicLogoCenter'.concat(d), className: l.centerIcon });
                                default:
                                    return;
                            }
                        }, [n, d, u, h]);
                    return (0, r.jsx)('div', {
                        className: (0, o.t)(l.root, l['root_size_'.concat(t)], l['root_'.concat(n)], l['root_'.concat(n, '_').concat(d.toLocaleLowerCase())], _),
                        ...p,
                        children: m,
                    });
                };
        },
        84807: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => a });
            var o = n(53548),
                s = n(58779),
                i = n(51360),
                r = n(74304),
                l = n(61647);
            let a = (0, s.n)({ event: 'LandingBlock.Showed/Hidden', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e = {}) => {
                let { createObserver: t, delayMs: n = 1e3, enabled: s = !0, onVisibilityChange: a, threshold: c = 0.8 } = e,
                    d = (0, i.N)(),
                    u = (0, r.w)(),
                    h = u?.object,
                    _ = u?.block.claimLoadedSession,
                    p = !!u,
                    m = (0, l.c)((e, t) => (u && u.object === e && u.block.claimLoadedSession === t ? d.createBlockReporter(u.snapshot) : null)),
                    f = (0, o.useRef)(t),
                    v = (0, o.useRef)(a),
                    [g, b] = (0, o.useState)(null),
                    E = (0, l.c)((e) => b(e));
                ((f.current = t), (v.current = a));
                let I = !!t;
                return (
                    (0, o.useEffect)(() => {
                        if (!s || !g || !h || 'string' != typeof h.scope.objectId || !_ || !p || (!I && !g.ownerDocument.defaultView?.IntersectionObserver)) return;
                        let e = !1,
                            t = null,
                            o = null,
                            i = null,
                            r = () => {
                                i && (clearTimeout(i), (i = null));
                                let e = t?.hide();
                                (h.activeViewSession === t && (h.activeViewSession = null), (t = null), e && (o?.hidden({ viewUuid: e }), v.current?.(!1)), (o = null));
                            },
                            l = (
                                f.current ??
                                ((e, t, n) => {
                                    let o = n.ownerDocument.defaultView?.IntersectionObserver;
                                    if (!o) throw Error('IntersectionObserver is not available');
                                    return new o(e, t);
                                })
                            )(
                                (s) => {
                                    e ||
                                        s.forEach((e) => {
                                            if (!(e.isIntersecting && e.intersectionRatio >= c)) return void r();
                                            i ||
                                                t?.isVisible ||
                                                (i = setTimeout(() => {
                                                    i = null;
                                                    let e = m(h, _);
                                                    if (!e) return;
                                                    ((t ??= _() ?? h.viewSession), (h.activeViewSession = t));
                                                    let n = t.show();
                                                    n && ((o = e), e.showed({ viewUuid: n }), v.current?.(!0));
                                                }, n));
                                        });
                                },
                                { threshold: c },
                                g,
                            );
                        return (
                            l.observe(g),
                            () => {
                                ((e = !0), r(), l.unobserve(g), l.disconnect());
                            }
                        );
                    }, [g, _, h, n, s, I, c, p, m]),
                    E
                );
            });
        },
        85491: (e, t, n) => {
            'use strict';
            n.d(t, { Kp: () => m, oz: () => _, tU: () => h, zb: () => d });
            var o = n(12540),
                s = n(31006),
                i = n(53548),
                r = n(88800),
                l = { root: '_root_v06d5_1', button: '_button_v06d5_5', button_active: '_button_active_v06d5_9' },
                a = { root: '_root_r0bjp_1' },
                c = { root: '_root_p7d48_1' },
                d = (e) => {
                    let [t, n] = (0, i.useState)(e);
                    (0, i.useLayoutEffect)(() => {
                        n(e);
                    }, [e]);
                    let o = (0, i.useCallback)((e) => {
                        n(e);
                    }, []);
                    return (0, i.useMemo)(() => ({ value: t, onTabChange: o }), [t, o]);
                },
                u = (e) => {
                    let { className: t, variant: n = 'default', value: s, disabled: l, onTabChange: a, children: d, forwardRef: u, elementId: h = '', ..._ } = e;
                    return (0, r.jsx)('ol', {
                        className: (0, o.t)(c.root, c['root_variant_'.concat(n)], t),
                        ref: u,
                        role: 'tablist',
                        ..._,
                        children: d && i.Children.map(d, (e) => (0, i.cloneElement)(e, { onTabChange: a, active: e.props.value === s, disabled: l, elementId: h })),
                    });
                },
                h = (0, i.forwardRef)((e, t) => (0, r.jsx)(u, { forwardRef: t, ...e })),
                _ = (e) => {
                    let { className: t, onTabChange: n, active: a, value: c, loadingComponent: d, isLoadingInProgress: u, children: h, elementId: _ = '', ...p } = e,
                        m = (0, i.useCallback)(() => {
                            null == n || n(c);
                        }, [n, c]);
                    return u
                        ? d
                        : (0, r.jsx)('li', {
                              className: l.root,
                              children: (0, r.jsx)(s.t, {
                                  className: (0, o.t)(l.button, { [l.button_active]: a }, t),
                                  onClick: m,
                                  role: 'tab',
                                  id: ''.concat(_, '-').concat(c, '-tab'),
                                  'aria-controls': ''.concat(_, '-').concat(c, '-tabpanel'),
                                  'aria-selected': a,
                                  ...p,
                                  children: h,
                              }),
                          });
                },
                p = (e) => {
                    let { className: t, name: n, value: s, children: i, elementId: l = '', forwardRef: c, ...d } = e;
                    return (0, r.jsx)('div', {
                        className: (0, o.t)(a.root, t),
                        role: 'tabpanel',
                        hidden: s !== n,
                        id: ''.concat(l, '-').concat(s, '-tabpanel'),
                        'aria-labelledby': ''.concat(l, '-').concat(s, '-tab'),
                        ref: c,
                        ...d,
                        children: s === n && i,
                    });
                },
                m = (0, i.forwardRef)((e, t) => (0, r.jsx)(p, { forwardRef: t, ...e }));
        },
        88542: (e, t, n) => {
            'use strict';
            n.d(t, { d: () => s });
            var o = n(53548),
                s = () => {
                    let [e, t] = (0, o.useState)(null);
                    return [
                        e,
                        (0, o.useCallback)((e) => {
                            t((t) => (t === e ? t : e));
                        }, []),
                    ];
                };
        },
        89882: (e, t, n) => {
            'use strict';
            var o;
            (n.d(t, { H: () => o }),
                (function (e) {
                    ((e.LIKED_WAVE = 'liked_wave_item'), (e.WAVE_ROOM = 'wave_room_item'));
                })(o || (o = {})));
        },
        89916: (e, t, n) => {
            'use strict';
            n.d(t, { GX: () => i.G, X1: () => o.X, m5: () => s.m });
            var o = n(46606),
                s = n(91136),
                i = n(19840);
            n(17017);
        },
        89939: (e, t, n) => {
            'use strict';
            var o;
            (n.d(t, { I: () => o }),
                (function (e) {
                    ((e.ACTIVE = 'ACTIVE'), (e.INACTIVE_EXIT = 'INACTIVE_EXIT'), (e.INACTIVE_SUBSCRIPTION = 'INACTIVE_SUBSCRIPTION'));
                })(o || (o = {})));
        },
        91136: (e, t, n) => {
            'use strict';
            n.d(t, { m: () => s });
            class o extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: n = 'E_INTERNAL', data: s = {}, ...i } = t,
                        r = e || 'Internal error';
                    (super(r, i), (this.message = r), (this.code = n), (this.data = s), (this.stack = Error(r).stack), Object.setPrototypeOf(this, o.prototype));
                }
            }
            class s extends o {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: t = 'E_HTTP_CLIENT', ...n } = {}) {
                    (super(e, { code: t, ...n }), Object.setPrototypeOf(this, s.prototype));
                }
            }
        },
        94394: (e, t, n) => {
            'use strict';
            n.d(t, { B: () => c });
            var o = n(88800),
                s = n(53548),
                i = n(58779),
                r = n(86722),
                l = n(63930),
                a = n(51360);
            let c = (0, i.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: t, objectPosX: n, objectPosY: i, objectType: c }) => {
                    let d = (0, a.N)(),
                        u = (0, s.useContext)(r.p)?.loadedSession,
                        h = [c, t, n, i].join(':'),
                        [_, p] = (0, s.useState)(() => ({ client: d, identity: h, blockSession: u, viewSession: d.createBlockViewSession() }));
                    (_.client !== d || _.identity !== h || _.blockSession !== u) &&
                        p({ client: d, identity: h, blockSession: u, viewSession: d.createBlockViewSession() });
                    let m = (0, s.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: t, objectPosX: n, objectPosY: i, objectType: c }, viewSession: _.viewSession }),
                        [t, n, i, c, _.viewSession],
                    );
                    return (0, o.jsx)(l.l, { value: m, children: e });
                },
            );
        },
        95958: (e, t, n) => {
            'use strict';
            n.d(t, { J9: () => l, NU: () => i, R8: () => d, U_: () => s, VT: () => r, Vj: () => u, n4: () => c, uU: () => o, z9: () => a });
            var o = 'http.method',
                s = 'http.url',
                i = 'http.url.query',
                r = 'http.request.headers',
                l = 'http.response.headers',
                a = 'http.status_code',
                c = 'http.response.duration',
                d = 'exception.message',
                u = 'exception.code';
        },
        97155: (e, t, n) => {
            'use strict';
            n.d(t, { YK: () => u });
            var o,
                s,
                i = n(88092),
                r = n(53548),
                l = n(50987);
            (!(function (e) {
                ((e.formatDate = 'FormattedDate'),
                    (e.formatTime = 'FormattedTime'),
                    (e.formatNumber = 'FormattedNumber'),
                    (e.formatList = 'FormattedList'),
                    (e.formatDisplayName = 'FormattedDisplayName'));
            })(o || (o = {})),
                (function (e) {
                    ((e.formatDate = 'FormattedDateParts'),
                        (e.formatTime = 'FormattedTimeParts'),
                        (e.formatNumber = 'FormattedNumberParts'),
                        (e.formatList = 'FormattedListParts'));
                })(s || (s = {})));
            var a = function (e) {
                var t = (0, l.A)(),
                    n = e.value,
                    o = e.children,
                    s = (0, i.__rest)(e, ['value', 'children']);
                return o(t.formatNumberToParts(n, s));
            };
            function c(e) {
                var t = function (t) {
                    var n = (0, l.A)(),
                        o = t.value,
                        s = t.children,
                        r = (0, i.__rest)(t, ['value', 'children']),
                        a = 'string' == typeof o ? new Date(o || 0) : o;
                    return s('formatDate' === e ? n.formatDateToParts(a, r) : n.formatTimeToParts(a, r));
                };
                return ((t.displayName = s[e]), t);
            }
            function d(e) {
                var t = function (t) {
                    var n = (0, l.A)(),
                        o = t.value,
                        s = t.children,
                        a = (0, i.__rest)(t, ['value', 'children']),
                        c = n[e](o, a);
                    if ('function' == typeof s) return s(c);
                    var d = n.textComponent || r.Fragment;
                    return r.createElement(d, null, c);
                };
                return ((t.displayName = o[e]), t);
            }
            function u(e) {
                return e;
            }
            ((a.displayName = 'FormattedNumberParts'),
                (a.displayName = 'FormattedNumberParts'),
                d('formatDate'),
                d('formatTime'),
                d('formatNumber'),
                d('formatList'),
                d('formatDisplayName'),
                c('formatDate'),
                c('formatTime'));
        },
        98331: (e, t, n) => {
            'use strict';
            function o({ component: e, status: t, method: n, path: o, host: s }) {
                let i = s ? `${s} ` : '';
                return `[${e}] Request ${t} ${n} ${i}${o}`;
            }
            n.d(t, { n: () => o });
        },
    },
]);

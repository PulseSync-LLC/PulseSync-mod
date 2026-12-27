(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2837, 6411],
    {
        662: (e, t, n) => {
            'use strict';
            n.d(t, { BL: () => _, Gv: () => d, L5: () => c });
            var r = n(53548),
                i = typeof window > 'u',
                o = !i,
                { innerWidth: s = 0, innerHeight: a = 0 } = i ? {} : window,
                l = { threshold: 0, preflightCheck: !0 };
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
            function _(e, t, n) {
                let [{ freezeOnceVisible: _, preflightCheck: u, ...p }, h = !1] = 'boolean' == typeof t || void 0 === t ? [l, t] : [{ ...l, ...t }, n],
                    [m, f] = (0, r.useState)({}),
                    v = (0, r.useRef)(new Set()),
                    b = (0, r.useMemo)(
                        () =>
                            h || i
                                ? null
                                : d((e) => {
                                      let t = c(e.target);
                                      if (t && b) {
                                          if (v.current.has(t)) return;
                                          (f((n) => ({ ...n, [t]: { isIntersecting: e.isIntersecting } })),
                                              _ && e.isIntersecting && (v.current.add(t), b.unobserve(e.target)));
                                      }
                                  }, p),
                        [h],
                    );
                return (
                    o &&
                        (0, r.useLayoutEffect)(
                            () => (
                                b &&
                                    !h &&
                                    e.forEach((e) => {
                                        if (e.current) {
                                            let t = !1;
                                            if (
                                                u &&
                                                (t = (function (e) {
                                                    let { top: t, right: n, bottom: r, left: i } = e.getBoundingClientRect();
                                                    return ((t >= 0 && t <= a) || (r >= 0 && r <= a)) && ((i >= 0 && i <= s) || (n >= 0 && n <= s));
                                                })(e.current))
                                            ) {
                                                let t = c(e.current);
                                                f((e) => ({ ...e, [t]: { isIntersecting: !0 } }));
                                            }
                                            t || b.observe(e.current);
                                        }
                                    }),
                                () => {
                                    b && b.disconnect();
                                }
                            ),
                            [h, b, e.length],
                        ),
                    m
                );
            }
        },
        1952: (e, t, n) => {
            'use strict';
            n.d(t, { W: () => s });
            var r = n(12540),
                i = n(88800),
                o = {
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
            function s(e) {
                let { isActive: t, className: n, radius: s = 'm', width: a, height: l, children: c, ...d } = e,
                    _ = {};
                return (
                    void 0 !== a && (_.width = 'string' == typeof a ? a : ''.concat(a, 'px')),
                    void 0 !== l && (_.height = 'string' == typeof l ? l : ''.concat(l, 'px')),
                    (0, i.jsx)('div', {
                        className: (0, r.t)(o.root, o['root_radius_'.concat(s)], { [o.root_active]: t }, n),
                        'aria-live': t ? 'polite' : 'off',
                        'aria-busy': t,
                        ...d,
                        style: _,
                        children: c,
                    })
                );
            }
        },
        2111: (e, t, n) => {
            'use strict';
            var r, i;
            (n.d(t, { n: () => i, o: () => r }),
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
                })(r || (r = {})),
                (function (e) {
                    ((e.PLAY = 'play'), (e.FRIDGE = 'fridge'), (e.NAVIGATE = 'navigate'), (e.LIKE = 'like'));
                })(i || (i = {})));
        },
        3008: (e, t, n) => {
            'use strict';
            var r;
            (n.d(t, { v: () => r }),
                (function (e) {
                    ((e.ON_START_BAR_BELOW = 'music-web-on-start-bar-bellow'), (e.ON_START_FULLSCREEN = 'music-web-on-start-fullscreen'));
                })(r || (r = {})));
        },
        4182: (e, t, n) => {
            'use strict';
            var r;
            (n.d(t, { r: () => r }),
                (function (e) {
                    ((e.RU = 'ru'), (e.COM = 'com'), (e.KZ = 'kz'), (e.BY = 'by'), (e.UZ = 'uz'), (e.KG = 'kg'));
                })(r || (r = {})));
        },
        7600: (e, t, n) => {
            'use strict';
            n.d(t, { S: () => l });
            var r = n(53548),
                i = n(58779),
                o = n(51360),
                s = n(74304),
                a = n(61647);
            let l = (0, i.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, o.N)(),
                    t = (0, s.w)(),
                    n = (0, r.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, a.c)((e) => {
                    t?.object &&
                        n &&
                        n.navigated({ ...e, from: e.from ?? t.snapshot.screen.pageId, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        10889: (e, t, n) => {
            'use strict';
            n.d(t, { C: () => o });
            var r = n(25005),
                i = n(53548),
                o = ({ isEnabled: e = !0, onClick: t, shouldStartFromUnscale: n }) => {
                    let { state: o, toggleFalse: s, toggleTrue: a } = (0, r.e)(!1),
                        { state: l, toggleFalse: c, toggleTrue: d } = (0, r.e)(!1),
                        _ = (0, i.useCallback)(
                            (r) => {
                                (t?.(r), e && (n ? d() : a()), r.stopPropagation(), r.preventDefault());
                            },
                            [e, t, n, a, d],
                        );
                    return {
                        handleAnimationEnd: (0, i.useCallback)(() => {
                            (s(), c());
                        }, [s, c]),
                        handleClick: _,
                        scaleAnimation: o,
                        unscaleAnimation: l,
                    };
                };
        },
        14965: (e, t, n) => {
            'use strict';
            n.d(t, { t: () => r });
            class r extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: n = 'E_INTERNAL', data: i = {}, ...o } = t,
                        s = e || 'Internal error';
                    (super(s, o), (this.message = s), (this.code = n), (this.data = i), (this.stack = Error(s).stack), Object.setPrototypeOf(this, r.prototype));
                }
            }
        },
        17533: (e, t, n) => {
            'use strict';
            n.d(t, { I: () => _ });
            var r = n(53548),
                i = n(97342),
                o = n(58779),
                s = n(21450),
                a = n(98504),
                l = n(64179),
                c = n(21646),
                d = n(61647);
            let _ = (0, o.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(s.I),
                    { hash: t } = (0, l.g)(),
                    { screen: n, tab: o } = (0, c.j)();
                return (0, d.c)((r) => {
                    e &&
                        n &&
                        void 0 !== t &&
                        (0, i.rw)(e, {
                            ...r,
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            skeletonId: n.skeletonId,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            ...(o ?? a.Ve),
                        });
                });
            });
        },
        19388: (e, t, n) => {
            'use strict';
            var r;
            (n.d(t, { f: () => r }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(r || (r = {})));
        },
        23706: (e, t, n) => {
            'use strict';
            var r;
            (n.d(t, { p: () => r }),
                (function (e) {
                    ((e.WEB_MAIN = 'web_main'),
                        (e.MAIN = 'main'),
                        (e.WEB_COLLECTION = 'web_collection'),
                        (e.NON_MUSIC = 'non_music'),
                        (e.KIDS = 'kids'),
                        (e.MAIN_NOLOGIN = 'main_nologin'),
                        (e.SEARCH = 'Search'),
                        (e.ARTIST = 'artist_web'),
                        (e.CONCERTS = 'concerts'),
                        (e.CONCERT_PAGE = 'concert_page'));
                })(r || (r = {})));
        },
        24792: (e, t, n) => {
            'use strict';
            n.d(t, { Z: () => p, m: () => m });
            var r = n(12540),
                i = n(24767),
                o = n(53548),
                s = n(98742),
                a = n(88800),
                l = n(87819),
                c = n(85364),
                d = n(12485),
                _ = { root: '_root_1tv58_2', text: '_text_1tv58_14' },
                u = (e) => {
                    let { className: t, children: n, arrow: s, rootNode: c, forwardRef: d, text: u, ...p } = e;
                    return (0, a.jsx)(l.XF, {
                        root: c,
                        children: (0, a.jsxs)('div', {
                            className: (0, r.t)(_.root, t),
                            ref: d,
                            ...p,
                            children: [
                                (0, o.isValidElement)(s) && s,
                                (0, a.jsx)(i.t, { variant: 'div', type: 'text', size: 's', weight: 'medium', className: _.text, children: null != n ? n : u }),
                            ],
                        }),
                    });
                },
                p = (0, o.forwardRef)((e, t) => (0, a.jsx)(u, { forwardRef: t, ...e })),
                h = { delay: { open: 200, close: 0 } },
                m = (e) => {
                    let { enableAriaDescribedby: t = !1, text: n, children: r, referenceRef: i, ..._ } = e,
                        [u, m] = Array.isArray(r) ? r : [r],
                        f = (function (e) {
                            let {
                                    initialOpen: t = !1,
                                    placement: n = 'top',
                                    open: r,
                                    onOpenChange: i,
                                    isHoverEnabled: s = !0,
                                    isFocusEnabled: _ = !0,
                                    offsetOptions: u,
                                    flipOptions: p = {},
                                    shiftOptions: m = {},
                                    hoverSettings: f = h,
                                    enabled: v = !0,
                                    arrowProps: b,
                                } = e,
                                [x, y] = (0, o.useState)(t),
                                g = (0, o.useRef)(null),
                                I = null != r ? r : x,
                                j = null != i ? i : y,
                                C = (0, l.we)({
                                    placement: n,
                                    open: I,
                                    onOpenChange: j,
                                    whileElementsMounted: c.ll,
                                    middleware: [(0, d.cY)(u), (0, d.UU)({ crossAxis: n.includes('-'), ...p }), (0, d.BN)(m), (0, d.UE)({ element: g }), (0, d.jD)()],
                                }),
                                O = C.context,
                                E = (0, l.Mk)(O, { move: !1, enabled: s && v, ...f }),
                                w = (0, l.iQ)(O, { enabled: _ && v }),
                                S = (0, l.s9)(O),
                                k = (0, l.It)(O, { role: 'tooltip' }),
                                A = (0, l.bv)([E, w, S, k]),
                                N = (0, o.useMemo)(() => {
                                    if (b) return (0, a.jsx)(l.ie, { ref: g, context: C.context, ...b });
                                }, [b, C.context]);
                            return (0, o.useMemo)(() => {
                                var e;
                                return { open: I, setOpen: j, arrow: N, referenceHidden: null == (e = C.middlewareData.hide) ? void 0 : e.referenceHidden, ...A, ...C };
                            }, [I, j, N, A, C]);
                        })(_),
                        v = (0, o.useId)(),
                        b = (0, o.useId)(),
                        x = (0, o.useId)(),
                        y = (0, l.SV)([f.refs.setReference, i]);
                    return (0, a.jsxs)(a.Fragment, {
                        children: [
                            (0, o.cloneElement)(u, { ref: y, ...(t ? { 'aria-describedby': v } : {}), ...f.getReferenceProps(), ...(0, s.OZ)(_), key: b }),
                            f.context.open
                                ? (0, o.cloneElement)(null != m ? m : (0, a.jsx)(p, {}), {
                                      ref: f.refs.setFloating,
                                      style: { ...f.floatingStyles, visibility: f.referenceHidden ? 'hidden' : 'visible' },
                                      text: n,
                                      arrow: f.arrow,
                                      ...(t ? { id: v } : {}),
                                      ...f.getFloatingProps(),
                                      key: x,
                                  })
                                : null,
                        ],
                    });
                };
        },
        31266: (e, t, n) => {
            'use strict';
            n.d(t, { F: () => d });
            var r = n(88800),
                i = n(53548),
                o = n(58779),
                s = n(68573),
                a = n(86722),
                l = n(51360);
            let c = (e, t, n) => {
                    let r = e.createBlockViewSession(),
                        i = !1;
                    return { claimLoadedSession: () => (i ? null : ((i = !0), r)), client: e, identity: t, loadedSession: r, screenSession: n };
                },
                d = (0, o.B)(
                    { kind: 'provider', requiredProps: ['blockId', 'blockType', 'blockPosX', 'blockPosY', 'objectsCount'], scope: 'block' },
                    ({ blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: o, blockType: d, children: _, objectsCount: u }) => {
                        let p = (0, l.N)(),
                            h = (0, i.useContext)(s.k)?.session,
                            m = [e, d, n, o].join(':'),
                            [f, v] = (0, i.useState)(() => c(p, m, h));
                        (f.client !== p || f.identity !== m || f.screenSession !== h) && v(c(p, m, h));
                        let b = (0, i.useMemo)(
                            () => ({
                                claimLoadedSession: f.claimLoadedSession,
                                loadedSession: f.loadedSession,
                                scope: { blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: o, blockType: d, objectsCount: u },
                            }),
                            [e, t, n, o, d, u, f.claimLoadedSession, f.loadedSession],
                        );
                        return (0, r.jsx)(a.p, { value: b, children: _ });
                    },
                );
        },
        37848: (e, t, n) => {
            'use strict';
            n.d(t, { a: () => p });
            var r = n(88800),
                i = n(53548),
                o = n(68573),
                s = n(58779),
                a = n(51360),
                l = n(80822),
                c = n(97342),
                d = n(64179);
            let _ = new WeakMap();
            class u {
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
                        _.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                n = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                r = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                n();
                                            } finally {
                                                ((t = !1), e.length > 0 && r());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (n(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), r());
                                },
                            };
                        })();
                    (_.set(t, n), (this.queue = n));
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
            let p = (0, s.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...n }) => {
                    let s = (0, a.N)(),
                        _ = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === l.DomainObjectType.NonApplicable))))(
                            n,
                        ),
                        [p, h] = (0, i.useState)(() => {
                            let e = new u(s.createScreenSession().screenViewUuid, s);
                            return { client: s, input: n, isReady: _, scope: _ ? s.createScreenScope(n, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: n, to: r }) => {
                            let { hash: o } = (0, d.g)(),
                                s = (0, i.useRef)(void 0);
                            (0, i.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === s.current) {
                                    let { href: e, search: t } = window.location;
                                    s.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let i = s.current;
                                i &&
                                    n &&
                                    o &&
                                    ((s.current = null),
                                    (0, c.ID)(e, {
                                        pageId: l.AppScreen.Link,
                                        from: l.AppScreen.Link,
                                        to: r,
                                        hash: o,
                                        deepLink: i,
                                        entityType: l.EntityTypes.Deeplink,
                                        entityId: l.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, o, n, r]);
                        })({ client: s, enabled: t, isScreenReady: _, to: n.pageId }),
                        p.client !== s || p.input.pageId !== n.pageId || p.input.skeletonId !== n.skeletonId)
                    ) {
                        let t = new u(s.createScreenSession().screenViewUuid, s),
                            i = { client: s, input: n, isReady: _, scope: _ ? s.createScreenScope(n, t) : null, session: t };
                        return (h(i), (0, r.jsx)(o.k, { value: i, children: e }));
                    }
                    if (
                        p.isReady !== _ ||
                        p.input.mainObjectType !== n.mainObjectType ||
                        p.input.mainObjectId !== n.mainObjectId ||
                        p.input.displayReasonId !== n.displayReasonId ||
                        p.input.pageIdForFrom !== n.pageIdForFrom ||
                        p.input.pagePlacement !== n.pagePlacement ||
                        p.input.pageStyle !== n.pageStyle
                    ) {
                        let t = { ...p, input: n, isReady: _, scope: _ ? s.createScreenScope(n, p.session) : null };
                        return (h(t), (0, r.jsx)(o.k, { value: t, children: e }));
                    }
                    return (0, r.jsx)(o.k, { value: p, children: e });
                },
            );
        },
        40739: (e, t, n) => {
            'use strict';
            var r;
            (n.d(t, { m: () => r }),
                (function (e) {
                    ((e.PRIMARY = 'primary'), (e.SECONDARY = 'secondary'), (e.PLUS = 'plus'));
                })(r || (r = {})));
        },
        41476: (e, t, n) => {
            'use strict';
            var r;
            (n.d(t, { T: () => r }),
                (function (e) {
                    ((e.CLOSE = 'close'), (e.LINK = 'link'), (e.PAYWALL = 'paywall'));
                })(r || (r = {})));
        },
        46640: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => l });
            var r = n(53548),
                i = n(58779),
                o = n(51360),
                s = n(74304),
                a = n(61647);
            let l = (0, i.n)({ event: 'LandingBlock.ActionPerformed', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, o.N)(),
                    t = (0, s.w)(),
                    n = (0, r.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, a.c)((e) => {
                    t?.object && n && n.actionPerformed({ ...e, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        52104: (e, t, n) => {
            'use strict';
            n.d(t, { g: () => l });
            var r = n(53548),
                i = n(58779),
                o = n(51360),
                s = n(74304),
                a = n(61647);
            let l = (0, i.n)({ event: 'LandingBlock.Started', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, o.N)(),
                    t = (0, s.w)(),
                    n = (0, r.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, a.c)(() => {
                    n?.started();
                });
            });
        },
        53470: (e, t, n) => {
            'use strict';
            var r;
            (n.d(t, { $: () => r }),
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
                })(r || (r = {})));
        },
        59321: (e, t, n) => {
            'use strict';
            n.d(t, { Me: () => h, Vx: () => p, s$: () => f });
            var r = n(12540),
                i = n(70471),
                o = n(53548),
                s = n(88800),
                a = {
                    root: '_root_licyx_1',
                    root_collapsed: '_root_collapsed_licyx_8',
                    root_direction_vertical: '_root_direction_vertical_licyx_11',
                    root_direction_horizontal: '_root_direction_horizontal_licyx_15',
                },
                l = {
                    root: '_root_1gfv4_1',
                    root_direction_vertical: '_root_direction_vertical_1gfv4_6',
                    root_direction_horizontal: '_root_direction_horizontal_1gfv4_10',
                },
                c = {
                    root: '_root_ap9xr_5',
                    root_direction_vertical: '_root_direction_vertical_ap9xr_17',
                    ripple: '_ripple_ap9xr_31',
                    root_direction_horizontal: '_root_direction_horizontal_ap9xr_49',
                    root_collapsed: '_root_collapsed_ap9xr_63',
                    root_variant_main: '_root_variant_main_ap9xr_66',
                    root_animate: '_root_animate_ap9xr_77',
                    animation_width: '_animation_width_ap9xr_1',
                    item: '_item_ap9xr_87',
                    item_selected: '_item_selected_ap9xr_104',
                    item_direction_vertical: '_item_direction_vertical_ap9xr_116',
                    item_direction_horizontal: '_item_direction_horizontal_ap9xr_122',
                    iconContainer: '_iconContainer_ap9xr_133',
                    textContainer: '_textContainer_ap9xr_143',
                    textContainer_selected: '_textContainer_selected_ap9xr_149',
                    textContainer_direction_horizontal: '_textContainer_direction_horizontal_ap9xr_152',
                },
                d = {
                    root: '_root_s3d3j_6',
                    root_direction_vertical: '_root_direction_vertical_s3d3j_15',
                    ripple: '_ripple_s3d3j_29',
                    root_direction_horizontal: '_root_direction_horizontal_s3d3j_47',
                    root_collapsed: '_root_collapsed_s3d3j_61',
                    item: '_item_s3d3j_83',
                    item_selected: '_item_selected_s3d3j_101',
                    item_direction_vertical: '_item_direction_vertical_s3d3j_114',
                    item_direction_horizontal: '_item_direction_horizontal_s3d3j_125',
                    item_collapsed_vertical: '_item_collapsed_vertical_s3d3j_130',
                    iconContainer: '_iconContainer_s3d3j_144',
                    textContainer: '_textContainer_s3d3j_153',
                    textContainer_selected: '_textContainer_selected_s3d3j_165',
                    textContainer_direction_horizontal: '_textContainer_direction_horizontal_s3d3j_168',
                },
                _ = (0, o.createContext)({ collapsed: !1, direction: 'vertical' }),
                u = (e) => {
                    let { collapsed: t, direction: n, children: r } = e,
                        i = (0, o.useMemo)(() => ({ collapsed: t, direction: n }), [t, n]);
                    return (0, s.jsx)(_.Provider, { value: i, children: r });
                };
            function p(e) {
                let { className: t, children: n, collapsed: i = !1, direction: o = 'vertical', ...l } = e;
                return (0, s.jsx)(u, {
                    collapsed: i,
                    direction: o,
                    children: (0, s.jsx)('nav', {
                        className: (0, r.t)(a.root, a['root_direction_'.concat(o)], { [a.root_collapsed]: i }, t),
                        'aria-label': l['aria-label'],
                        ...l,
                        children: n,
                    }),
                });
            }
            function h(e) {
                let { className: t, children: n, ...i } = e,
                    a = (0, o.createRef)(),
                    { direction: c } = (0, o.useContext)(_);
                return (0, s.jsx)('ol', { ref: a, className: (0, r.t)(l.root, l['root_direction_'.concat(c)], t), ...i, children: n });
            }
            function m(e) {
                let {
                        className: t = '',
                        forwardRef: n,
                        children: a,
                        selected: l = !1,
                        shownAnimation: u,
                        withRipple: p = !1,
                        variant: h = 'default',
                        isNewVisualVersion: m,
                        ...f
                    } = e,
                    { collapsed: v, direction: b } = (0, o.useContext)(_),
                    x = m ? d : c,
                    y = (0, o.useCallback)(
                        (e) => {
                            p && (0, i.P)(e, x.ripple);
                        },
                        [x.ripple, p],
                    ),
                    [g, I] = o.Children.toArray(a.props.children),
                    j = (0, o.useMemo)(
                        () =>
                            (0, s.jsxs)(s.Fragment, {
                                children: [
                                    (0, s.jsx)('div', { className: x.iconContainer, children: g }),
                                    (0, s.jsx)('div', {
                                        className: (0, r.t)(x.textContainer, x['textContainer_direction_'.concat(b)], { [x.textContainer_selected]: l }),
                                        children: I,
                                    }),
                                ],
                            }),
                        [x, g, b, l, I],
                    ),
                    C = (0, o.cloneElement)(a, {
                        className: (0, r.t)(x.item, x['item_direction_'.concat(b)], { [x.item_selected]: l, [x['item_collapsed_'.concat(b)]]: v }, a.props.className),
                        children: j,
                    });
                return (0, s.jsx)('li', {
                    ref: n,
                    className: (0, r.t)(x.root, x['root_direction_'.concat(b)], x['root_variant_'.concat(h)], { [x.root_animate]: u, [x.root_collapsed]: v }, t),
                    'aria-current': !!l && 'page',
                    onClick: y,
                    ...f,
                    children: C,
                });
            }
            var f = (0, o.forwardRef)((e, t) => (0, s.jsx)(m, { forwardRef: t, ...e }));
        },
        62837: (e, t, n) => {
            'use strict';
            n.d(t, { AS: () => u, Yw: () => r, JU: () => i, DQ: () => m, Ve: () => f, X1: () => d });
            var r,
                i,
                o = n(43297),
                s = (function () {
                    function e(e) {
                        ((this.observableValue = (0, o.vP)(e)), (this.prevValueByListener = new Map()));
                    }
                    return (
                        Object.defineProperty(e.prototype, 'value', {
                            get: function () {
                                return this.observableValue.value;
                            },
                            set: function (e) {
                                this.observableValue.value = e;
                            },
                            enumerable: !1,
                            configurable: !0,
                        }),
                        (e.prototype.onChange = function (e, t) {
                            var n = this;
                            void 0 === t && (t = { skipFirstChange: !1 });
                            var r = !0;
                            return (
                                this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                                this.observableValue.subscribe(function (i) {
                                    if (i !== n.prevValueByListener.get(e)) {
                                        if (t.skipFirstChange && r) {
                                            r = !1;
                                            return;
                                        }
                                        (n.prevValueByListener.set(e, i), e(i));
                                    }
                                })
                            );
                        }),
                        e
                    );
                })();
            !(function () {
                function e(e) {
                    ((this.observableValue = (0, o.EW)(e)), (this.prevValueByListener = new Map()));
                }
                (Object.defineProperty(e.prototype, 'value', {
                    get: function () {
                        return this.observableValue.value;
                    },
                    enumerable: !1,
                    configurable: !0,
                }),
                    (e.prototype.onChange = function (e, t) {
                        var n = this;
                        void 0 === t && (t = { skipFirstChange: !1 });
                        var r = !0;
                        return (
                            this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                            this.observableValue.subscribe(function (i) {
                                if (i !== n.prevValueByListener.get(e)) {
                                    if (t.skipFirstChange && r) {
                                        r = !1;
                                        return;
                                    }
                                    (n.prevValueByListener.set(e, i), e(i));
                                }
                            })
                        );
                    }));
            })();
            var a = n(14965);
            class l extends a.t {
                name = 'DisclaimerDictionaryLoadError';
                constructor(e) {
                    (super('Failed to load disclaimer dictionary', { code: 'E_DISCLAIMER_DICTIONARY_LOAD', cause: e, data: { valueType: typeof e } }),
                        Object.setPrototypeOf(this, l.prototype));
                }
            }
            class c extends a.t {
                name = 'DisclaimerNotFoundError';
                disclaimerId;
                retryAttempted;
                constructor(e, t) {
                    (super(`Disclaimer with id "${e}" not found${t ? ' after retry' : ''}`, {
                        code: 'E_DISCLAIMER_NOT_FOUND',
                        data: { disclaimerId: e, retryAttempted: t },
                    }),
                        (this.disclaimerId = e),
                        (this.retryAttempted = t),
                        Object.setPrototypeOf(this, c.prototype));
                }
            }
            // for PulseSync: BEGIN register substituted-track badge variants
            !(function (e) {
                // for PulseSync: BEGIN substituted-track enum extension
                ((e.MODAL = 'modal'),
                    (e.FOREIGN_AGENT = 'foreignAgent'),
                    (e.INFORMATIONAL = 'informational'),
                    (e.AGE_18 = 'age18'),
                    (e.EXPLICIT = 'explicit'),
                    (e.DESCRIPTION_TEXT = 'descriptionText'),
                    (e.AGE_12_ICON = 'age12Icon'),
                    (e.AGE_16_ICON = 'age16Icon'),
                    (e.AGE_18_ICON = 'age18Icon'),
                    (e.EXPLICIT_ICON = 'explicitIcon'),
                    (e.EXCLAMATION_ICON = 'exclamationIcon'),
                    (e.SUBSTITUTED_ICON = 'substitutedIcon'));
                // for PulseSync: END substituted-track enum extension
            })(r || (r = {}));
            // for PulseSync: END register substituted-track badge variants
            let d = (e) => {
                    let t = [];
                    for (let n of e) {
                        let [e, r] = n.split(':');
                        e && r && t.push({ type: e, id: r });
                    }
                    return t;
                },
                _ = (e, t) => d(e).filter((e) => e.type === t);
            class u {
                items;
                isLoading;
                error;
                dataSource;
                itemsObservable;
                isLoadingObservable;
                errorObservable;
                loadingPromise;
                isDestroyed;
                constructor(e) {
                    ((this.dataSource = e.dataSource),
                        (this.itemsObservable = new s(null)),
                        (this.isLoadingObservable = new s(!1)),
                        (this.errorObservable = new s(null)),
                        (this.loadingPromise = null),
                        (this.isDestroyed = !1),
                        (this.items = this.itemsObservable),
                        (this.isLoading = this.isLoadingObservable),
                        (this.error = this.errorObservable));
                }
                async load() {
                    if (this.isDestroyed) return;
                    if (this.loadingPromise) return void (await this.loadingPromise);
                    ((this.isLoadingObservable.value = !0), (this.errorObservable.value = null));
                    let e = this.dataSource
                        .loadAll()
                        .then((e) => {
                            this.isDestroyed || ((this.itemsObservable.value = e), (this.isLoadingObservable.value = !1));
                        })
                        .catch((e) => {
                            let t = e instanceof Error ? e : new l(e);
                            throw (!1 === this.isDestroyed && ((this.errorObservable.value = t), (this.isLoadingObservable.value = !1)), t);
                        })
                        .finally(() => {
                            this.loadingPromise = null;
                        });
                    ((this.loadingPromise = e), await e);
                }
                async getById(e) {
                    let t = this.findItemById(e);
                    return t || (await this.load(), this.findItemById(e));
                }
                async getByIdOrThrow(e) {
                    let t = await this.getById(e);
                    if (void 0 !== t) return t;
                    throw new c(e, !0);
                }
                async resolveByType(e, t) {
                    let n = _(e, t);
                    return (await Promise.all(n.map(async (e) => await this.getById(e.id)))).filter((e) => void 0 !== e);
                }
                async resolveAll(e) {
                    let t = d(e),
                        n = await Promise.all(
                            t.map(async (e) => {
                                let t = await this.getById(e.id);
                                return void 0 === t ? null : { disclaimerItem: t, disclaimerType: e.type };
                            }),
                        ),
                        r = {};
                    for (let e of n)
                        if (e) {
                            let t = r[e.disclaimerType] ?? [];
                            (t.push(e.disclaimerItem), (r[e.disclaimerType] = t));
                        }
                    return r;
                }
                destroy() {
                    ((this.isDestroyed = !0),
                        (this.loadingPromise = null),
                        (this.itemsObservable.value = null),
                        (this.isLoadingObservable.value = !1),
                        (this.errorObservable.value = null));
                }
                findItemById(e) {
                    let t = this.itemsObservable.value;
                    if (null !== t) return t.find((t) => t.id === e);
                }
            }
            // for PulseSync: BEGIN register substituted-track badge labels
            !(function (e) {
                // for PulseSync: BEGIN substituted-track enum extension
                ((e.E = 'e'), (e.AGE_12 = '12+'), (e.AGE_16 = '16+'), (e.AGE_18 = '18+'), (e.EXCLAMATION = '!'), (e.SUBSTITUTED = 'substituted'));
                // for PulseSync: END substituted-track enum extension
            })(i || (i = {}));
            // for PulseSync: END register substituted-track badge labels
            let p = new Map([
                    [r.EXPLICIT_ICON, i.E],
                    [r.AGE_18_ICON, i.AGE_18],
                    [r.AGE_16_ICON, i.AGE_16],
                    [r.AGE_12_ICON, i.AGE_12],
                    [r.EXCLAMATION_ICON, i.EXCLAMATION],
                    // for PulseSync: BEGIN map the substituted-track icon to its label
                    [r.SUBSTITUTED_ICON, i.SUBSTITUTED],
                    // for PulseSync: END map the substituted-track icon to its label
                ]),
                // for PulseSync: BEGIN map substituted-track badge labels
                h = [r.EXPLICIT_ICON, r.AGE_18_ICON, r.AGE_16_ICON, r.AGE_12_ICON, r.SUBSTITUTED_ICON, r.EXCLAMATION_ICON],
                // for PulseSync: END map substituted-track badge labels
                m = (e) => {
                    let t = ((e, t) => {
                        for (let n of t) {
                            let t = _(e, n)[0];
                            if (t) return t;
                        }
                        return null;
                    })(e, h);
                    if (null === t) return null;
                    let n = p.get(t.type);
                    return void 0 !== n ? n : null;
                },
                f = (e, t) => _(e, t).length > 0;
        },
        74304: (e, t, n) => {
            'use strict';
            n.d(t, { w: () => d });
            var r = n(53548),
                i = n(86722),
                o = n(32395),
                s = n(63930),
                a = n(68573),
                l = n(6244),
                c = n(98504);
            let d = () => {
                let e = (0, r.useContext)(a.k),
                    t = e?.isReady ? e.scope : null,
                    n = (0, r.useContext)(l.F) ?? c.Ve,
                    d = (0, r.useContext)(o.S),
                    _ = (0, r.useContext)(i.p),
                    u = (0, r.useContext)(s.l),
                    p = (0, r.useMemo)(() => (t && _ ? { block: _.scope, filter: d, object: u?.scope ?? null, screen: t, tab: n } : null), [_, d, u, t, n]);
                return (0, r.useMemo)(() => (_ && p ? { block: _, object: u, snapshot: p } : null), [_, u, p]);
            };
        },
        82499: (e, t, n) => {
            'use strict';
            n.d(t, { l: () => _ });
            var r = n(53548),
                i = n(97342),
                o = n(58779),
                s = n(98504),
                a = n(21450),
                l = n(64179),
                c = n(21646),
                d = n(61647);
            let _ = (0, o.n)({ event: 'Screen.Navigated', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(a.I),
                    { hash: t } = (0, l.g)(),
                    { screen: n, tab: o } = (0, c.j)();
                return (0, d.c)((r) => {
                    if (!e || !n || void 0 === t) return;
                    let a = r.pageId ?? n.pageId;
                    (0, i.ID)(e, {
                        pageStyle: n.pageStyle,
                        pagePlacement: n.pagePlacement,
                        skeletonId: n.skeletonId,
                        mainObjectType: n.mainObjectType,
                        mainObjectId: n.mainObjectId,
                        ...(o ?? s.Ve),
                        ...r,
                        hash: t,
                        pageId: a,
                        from: r.from ?? n.pageId,
                    });
                });
            });
        },
        84188: (e, t, n) => {
            'use strict';
            n.d(t, { Sz: () => c, gu: () => d });
            var r = n(12540),
                i = n(19696),
                o = n(53548),
                s = n(88800),
                a = {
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
                l = (function (e) {
                    return ((e.LEFT = 'left'), (e.CENTER = 'center'), e);
                })({}),
                c = (function (e) {
                    return ((e.RU = 'Ru'), (e.EN = 'En'), e);
                })({}),
                d = (e) => {
                    let { size: t = 'xl', alignIcon: n = l.LEFT, lang: d = c.RU, collapsed: _, shownAnimation: u, className: p, ...h } = e,
                        m = (0, o.useMemo)(() => {
                            switch (n) {
                                case l.LEFT:
                                    return (0, s.jsxs)('div', {
                                        className: a.leftLogoContainer,
                                        children: [
                                            (0, s.jsx)('div', {
                                                className: (0, r.t)(a.leftIconContainer, { [a.leftIconContainer_collapsed]: _, [a.leftIconContainer_animate]: u }),
                                                children: (0, s.jsx)(i.t, { variant: 'musicLogoLeft'.concat(d), className: a.leftIcon }),
                                            }),
                                            (0, s.jsx)('div', {
                                                className: a.collapsedIconContainer,
                                                children: (0, s.jsx)(i.t, { variant: 'musicLogo', className: a.collapsedIcon }),
                                            }),
                                        ],
                                    });
                                case l.CENTER:
                                    return (0, s.jsx)(i.t, { variant: 'musicLogoCenter'.concat(d), className: a.centerIcon });
                                default:
                                    return;
                            }
                        }, [n, d, _, u]);
                    return (0, s.jsx)('div', {
                        className: (0, r.t)(a.root, a['root_size_'.concat(t)], a['root_'.concat(n)], a['root_'.concat(n, '_').concat(d.toLocaleLowerCase())], p),
                        ...h,
                        children: m,
                    });
                };
        },
        84807: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => l });
            var r = n(53548),
                i = n(58779),
                o = n(51360),
                s = n(74304),
                a = n(61647);
            let l = (0, i.n)({ event: 'LandingBlock.Showed/Hidden', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e = {}) => {
                let { createObserver: t, delayMs: n = 1e3, enabled: i = !0, onVisibilityChange: l, threshold: c = 0.8 } = e,
                    d = (0, o.N)(),
                    _ = (0, s.w)(),
                    u = _?.object,
                    p = _?.block.claimLoadedSession,
                    h = !!_,
                    m = (0, a.c)((e, t) => (_ && _.object === e && _.block.claimLoadedSession === t ? d.createBlockReporter(_.snapshot) : null)),
                    f = (0, r.useRef)(t),
                    v = (0, r.useRef)(l),
                    [b, x] = (0, r.useState)(null),
                    y = (0, a.c)((e) => x(e));
                ((f.current = t), (v.current = l));
                let g = !!t;
                return (
                    (0, r.useEffect)(() => {
                        if (!i || !b || !u || 'string' != typeof u.scope.objectId || !p || !h || (!g && !b.ownerDocument.defaultView?.IntersectionObserver)) return;
                        let e = !1,
                            t = null,
                            r = null,
                            o = null,
                            s = () => {
                                o && (clearTimeout(o), (o = null));
                                let e = t?.hide();
                                (u.activeViewSession === t && (u.activeViewSession = null), (t = null), e && (r?.hidden({ viewUuid: e }), v.current?.(!1)), (r = null));
                            },
                            a = (
                                f.current ??
                                ((e, t, n) => {
                                    let r = n.ownerDocument.defaultView?.IntersectionObserver;
                                    if (!r) throw Error('IntersectionObserver is not available');
                                    return new r(e, t);
                                })
                            )(
                                (i) => {
                                    e ||
                                        i.forEach((e) => {
                                            if (!(e.isIntersecting && e.intersectionRatio >= c)) return void s();
                                            o ||
                                                t?.isVisible ||
                                                (o = setTimeout(() => {
                                                    o = null;
                                                    let e = m(u, p);
                                                    if (!e) return;
                                                    ((t ??= p() ?? u.viewSession), (u.activeViewSession = t));
                                                    let n = t.show();
                                                    n && ((r = e), e.showed({ viewUuid: n }), v.current?.(!0));
                                                }, n));
                                        });
                                },
                                { threshold: c },
                                b,
                            );
                        return (
                            a.observe(b),
                            () => {
                                ((e = !0), s(), a.unobserve(b), a.disconnect());
                            }
                        );
                    }, [b, p, u, n, i, g, c, h, m]),
                    y
                );
            });
        },
        87588: (e, t) => {
            t.f = Object.freeze({ xxxxs: 320, xxxs: 480, xxs: 768, xs: 960, s: 1060, m: 1280, l: 1366, xl: 1920, xxl: 2560, xxxl: 3840, tablet: 1024 });
        },
        88542: (e, t, n) => {
            'use strict';
            n.d(t, { d: () => i });
            var r = n(53548),
                i = () => {
                    let [e, t] = (0, r.useState)(null);
                    return [
                        e,
                        (0, r.useCallback)((e) => {
                            t((t) => (t === e ? t : e));
                        }, []),
                    ];
                };
        },
        88793: (e, t, n) => {
            'use strict';
            n.d(t, { s: () => o });
            var r = n(87373),
                i = n(53548),
                o = (e, t) => {
                    (0, i.useEffect)(() => {
                        let n = (0, r.r)(t);
                        if (null === n) return;
                        let i = n ?? document.documentElement,
                            o = new ResizeObserver(e);
                        return (o.observe(i), () => o.disconnect());
                    }, [t, e]);
                };
        },
        92893: (e, t, n) => {
            'use strict';
            n.d(t, { A: () => u });
            var r = n(62571),
                i = n(21970),
                o = n(45628),
                s = n(53548),
                a = n(15028);
            function l(e, t) {
                var n = Object.create(null);
                return (
                    e &&
                        s.Children.map(e, function (e) {
                            return e;
                        }).forEach(function (e) {
                            n[e.key] = t && (0, s.isValidElement)(e) ? t(e) : e;
                        }),
                    n
                );
            }
            function c(e, t, n) {
                return null != n[t] ? n[t] : e.props[t];
            }
            var d =
                    Object.values ||
                    function (e) {
                        return Object.keys(e).map(function (t) {
                            return e[t];
                        });
                    },
                _ = (function (e) {
                    function t(t, n) {
                        var r = e.call(this, t, n) || this,
                            i = r.handleExited.bind(
                                (function (e) {
                                    if (void 0 === e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
                                    return e;
                                })(r),
                            );
                        return ((r.state = { contextValue: { isMounting: !0 }, handleExited: i, firstRender: !0 }), r);
                    }
                    (0, o.A)(t, e);
                    var n = t.prototype;
                    return (
                        (n.componentDidMount = function () {
                            ((this.mounted = !0), this.setState({ contextValue: { isMounting: !1 } }));
                        }),
                        (n.componentWillUnmount = function () {
                            this.mounted = !1;
                        }),
                        (t.getDerivedStateFromProps = function (e, t) {
                            var n,
                                r,
                                i = t.children,
                                o = t.handleExited;
                            return {
                                children: t.firstRender
                                    ? l(e.children, function (t) {
                                          return (0, s.cloneElement)(t, {
                                              onExited: o.bind(null, t),
                                              in: !0,
                                              appear: c(t, 'appear', e),
                                              enter: c(t, 'enter', e),
                                              exit: c(t, 'exit', e),
                                          });
                                      })
                                    : (Object.keys(
                                          (r = (function (e, t) {
                                              function n(n) {
                                                  return n in t ? t[n] : e[n];
                                              }
                                              ((e = e || {}), (t = t || {}));
                                              var r,
                                                  i = Object.create(null),
                                                  o = [];
                                              for (var s in e) s in t ? o.length && ((i[s] = o), (o = [])) : o.push(s);
                                              var a = {};
                                              for (var l in t) {
                                                  if (i[l])
                                                      for (r = 0; r < i[l].length; r++) {
                                                          var c = i[l][r];
                                                          a[i[l][r]] = n(c);
                                                      }
                                                  a[l] = n(l);
                                              }
                                              for (r = 0; r < o.length; r++) a[o[r]] = n(o[r]);
                                              return a;
                                          })(i, (n = l(e.children)))),
                                      ).forEach(function (t) {
                                          var a = r[t];
                                          if ((0, s.isValidElement)(a)) {
                                              var l = t in i,
                                                  d = t in n,
                                                  _ = i[t],
                                                  u = (0, s.isValidElement)(_) && !_.props.in;
                                              d && (!l || u)
                                                  ? (r[t] = (0, s.cloneElement)(a, { onExited: o.bind(null, a), in: !0, exit: c(a, 'exit', e), enter: c(a, 'enter', e) }))
                                                  : d || !l || u
                                                    ? d &&
                                                      l &&
                                                      (0, s.isValidElement)(_) &&
                                                      (r[t] = (0, s.cloneElement)(a, {
                                                          onExited: o.bind(null, a),
                                                          in: _.props.in,
                                                          exit: c(a, 'exit', e),
                                                          enter: c(a, 'enter', e),
                                                      }))
                                                    : (r[t] = (0, s.cloneElement)(a, { in: !1 }));
                                          }
                                      }),
                                      r),
                                firstRender: !1,
                            };
                        }),
                        (n.handleExited = function (e, t) {
                            var n = l(this.props.children);
                            e.key in n ||
                                (e.props.onExited && e.props.onExited(t),
                                this.mounted &&
                                    this.setState(function (t) {
                                        var n = (0, i.A)({}, t.children);
                                        return (delete n[e.key], { children: n });
                                    }));
                        }),
                        (n.render = function () {
                            var e = this.props,
                                t = e.component,
                                n = e.childFactory,
                                i = (0, r.A)(e, ['component', 'childFactory']),
                                o = this.state.contextValue,
                                l = d(this.state.children).map(n);
                            return (delete i.appear, delete i.enter, delete i.exit, null === t)
                                ? s.createElement(a.A.Provider, { value: o }, l)
                                : s.createElement(a.A.Provider, { value: o }, s.createElement(t, i, l));
                        }),
                        t
                    );
                })(s.Component);
            ((_.propTypes = {}),
                (_.defaultProps = {
                    component: 'div',
                    childFactory: function (e) {
                        return e;
                    },
                }));
            let u = _;
        },
        94394: (e, t, n) => {
            'use strict';
            n.d(t, { B: () => c });
            var r = n(88800),
                i = n(53548),
                o = n(58779),
                s = n(86722),
                a = n(63930),
                l = n(51360);
            let c = (0, o.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: t, objectPosX: n, objectPosY: o, objectType: c }) => {
                    let d = (0, l.N)(),
                        _ = (0, i.useContext)(s.p)?.loadedSession,
                        u = [c, t, n, o].join(':'),
                        [p, h] = (0, i.useState)(() => ({ client: d, identity: u, blockSession: _, viewSession: d.createBlockViewSession() }));
                    (p.client !== d || p.identity !== u || p.blockSession !== _) &&
                        h({ client: d, identity: u, blockSession: _, viewSession: d.createBlockViewSession() });
                    let m = (0, i.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: t, objectPosX: n, objectPosY: o, objectType: c }, viewSession: p.viewSession }),
                        [t, n, o, c, p.viewSession],
                    );
                    return (0, r.jsx)(a.l, { value: m, children: e });
                },
            );
        },
    },
]);

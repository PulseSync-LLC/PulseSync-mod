(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7347],
    {
        3099: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'Chart_root__ODed_',
                position: 'Chart_position__7UNY9',
                position_disliked: 'Chart_position_disliked__HzjC7',
                position_disabled: 'Chart_position_disabled__poZzD',
                progress: 'Chart_progress__sGj4s',
                progress_up: 'Chart_progress_up__y083c',
                progress_same: 'Chart_progress_same__Cnbdb',
                progress_down: 'Chart_progress_down__lv_ae',
                progress_crown: 'Chart_progress_crown__o__Zm',
                progress_new: 'Chart_progress_new__7DobI',
                progress_disliked: 'Chart_progress_disliked__maVAk',
                progress_disabled: 'Chart_progress_disabled__JoFqG',
                positionShimmer: 'Chart_positionShimmer__6Abak',
            };
        },
        9184: (e) => {
            e.exports = {
                root: 'SomethingWentWrong_root__d77VJ',
                content: 'SomethingWentWrong_content__8_YkJ',
                content_shrink: 'SomethingWentWrong_content_shrink__GOR_7',
                navigation: 'SomethingWentWrong_navigation__a8eMG',
                navigation_desktop: 'SomethingWentWrong_navigation_desktop__WGGBX',
                icon: 'SomethingWentWrong_icon__f15_y',
                title: 'SomethingWentWrong_title__Kn89B',
                important: 'SomethingWentWrong_important__namIb',
                text: 'SomethingWentWrong_text__KEfGc',
                button: 'SomethingWentWrong_button__dmh7t',
            };
        },
        11006: (e) => {
            e.exports = {
                root: 'Footer_root__ugyur',
                root_withOffsetForDeeplink: 'Footer_root_withOffsetForDeeplink__qcs6U',
                important: 'Footer_important__mCXZp',
                links: 'Footer_links__3kOY7',
                list: 'Footer_list__0sCXQ',
                copyrights: 'Footer_copyrights__IsnbJ',
                link: 'Footer_link__av50q',
                copyrightLink: 'Footer_copyrightLink__6NOkg',
                yandexMusicLink: 'Footer_yandexMusicLink__k7ILf',
                explicitText: 'Footer_explicitText__Px3wr',
                text: 'Footer_text__lMPwl',
                empty: 'Footer_empty__RR_zf',
            };
        },
        13607: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { _: () => n }),
                (function (e) {
                    ((e.UP = 'up'), (e.DOWN = 'down'), (e.SAME = 'same'), (e.NEW = 'new'));
                })(n || (n = {})));
        },
        16434: (e) => {
            e.exports = {
                root: 'VirtualScroll_root__pCptn',
                root_scrolling: 'VirtualScroll_root_scrolling__dsQ6K',
                root_notScrolling: 'VirtualScroll_root_notScrolling__x4qdd',
                scroller_withFooter: 'VirtualScroll_scroller_withFooter__ntDaU',
                scroller_withHeader: 'VirtualScroll_scroller_withHeader__9yzCK',
                scroller_withForceScroll: 'VirtualScroll_scroller_withForceScroll__w7q1L',
            };
        },
        16818: (e, t, r) => {
            'use strict';
            r.d(t, { Y: () => a });
            var n = r(53647),
                s = r(4086),
                o = r(41928),
                i = r(65523),
                l = r(57448);
            let a = () => {
                let e = (0, o.N)(),
                    t = e.get(s.oo),
                    r = e.get(s.QG),
                    a = e.get(s.uM),
                    c = e.get(s.ff),
                    _ = e.get(s.V4),
                    d = e.get(s.P0),
                    u = (0, l.f)(),
                    g = (0, i.U)(),
                    h = (0, o.N)().get(s.TK),
                    p = e.get(s.ni),
                    m = e.get(s.RD),
                    x = new n.si(),
                    E = new n.fW();
                return {
                    ...u,
                    acqOffers: a,
                    disclaimerDictionary: c,
                    logger: g,
                    modelActionsLogger: h,
                    localStorage: x,
                    sessionStorage: E,
                    containerStorage: t,
                    authorization: r,
                    config: _,
                    clientSafeConfig: d,
                    landingSdk: p,
                    tagSandbox: m,
                };
            };
        },
        34961: (e, t, r) => {
            'use strict';
            r.d(t, { W: () => m, s: () => x });
            var n = r(88800),
                s = r(84961),
                o = r(58390),
                i = r(53548),
                l = r(35412),
                a = r(39499),
                c = r(89108),
                _ = r(70003),
                d = r(72288),
                u = r(16818);
            (0, s.eO)(!1);
            let g = (0, i.createContext)(null),
                h = (e) => {
                    let { children: t, store: r, storeKey: s } = e,
                        o = (0, i.useMemo)(() => ({ store: r, storeKey: s }), [r, s]);
                    return (0, n.jsx)(g.Provider, { value: o, children: t });
                },
                p = (e) => {
                    let { nonce: t, patchKey: r, patchesRef: s } = e;
                    return (
                        (0, o.useServerInsertedHTML)(() => {
                            let e = s.current;
                            return ((s.current = []), 0 === e.length)
                                ? null
                                : (0, n.jsx)('script', {
                                      dangerouslySetInnerHTML: {
                                          __html: ((e, t) =>
                                              "\n        window.__PAGE_STATE_PATCHES__ = window.__PAGE_STATE_PATCHES__ || {};\n        window.__PAGE_STATE_PATCHES__['"
                                                  .concat(e, "'] =\n            window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'] || [];\n        window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'].push(")
                                                  .concat((0, l.Gr)(t), ");\n        window.dispatchEvent(new Event('")
                                                  .concat(c.O, "'));\n    "))(r, e),
                                      },
                                      nonce: null != t ? t : void 0,
                                  });
                        }),
                        null
                    );
                },
                m = (e) => {
                    let { createStore: t, patchKey: r } = e,
                        s = () => {
                            var e, t;
                            let n = null != (t = null == (e = window.__PAGE_STATE_PATCHES__) ? void 0 : e[r]) ? t : [];
                            return (window.__PAGE_STATE_PATCHES__ && delete window.__PAGE_STATE_PATCHES__[r], n);
                        };
                    return {
                        pageStoreProvider: (e) => {
                            let { children: o, nonce: i } = e,
                                l = (0, u.Y)(),
                                a = (0, d.g)(),
                                { store: g, patchesRef: m } = (0, _.m)({
                                    createStore: () => t({ ...l, rootStore: a }),
                                    getPendingPatchBatches: s,
                                    patchesUpdatedEventName: c.O,
                                });
                            return (0, n.jsxs)(n.Fragment, {
                                children: [(0, n.jsx)(p, { nonce: i, patchKey: r, patchesRef: m }), (0, n.jsx)(h, { store: g, storeKey: r, children: o })],
                            });
                        },
                    };
                };
            function x(e) {
                let { throwOnAbsence: t = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    r = (0, i.useContext)(g);
                if (!r || r.storeKey !== e) {
                    var n;
                    if (!t) return null;
                    throw new a.t('Page store context is missing or has unexpected key', {
                        code: 'E_CONTEXT_PAGE_STORE_NULL',
                        data: { actualStoreKey: null != (n = null == r ? void 0 : r.storeKey) ? n : 'null', expectedStoreKey: e },
                    });
                }
                return r.store;
            }
        },
        43443: (e, t, r) => {
            'use strict';
            r.d(t, { t: () => h });
            var n = r(88800),
                s = r(65724),
                o = r(84961),
                i = r(53548),
                l = r(50987),
                a = r(17392),
                c = r(13607),
                _ = r(52300),
                d = r(29504),
                u = r(3099),
                g = r.n(u);
            let h = (0, o.PA)((e) => {
                let {
                        progress: t,
                        withIcon: r,
                        withCrownIcon: o,
                        position: u,
                        weight: h = 'normal',
                        isDisliked: p,
                        isDisabled: m,
                        className: x,
                        positionClassName: E,
                    } = e,
                    { formatMessage: S } = (0, l.A)(),
                    v = t || r,
                    y = (0, i.useMemo)(() => {
                        if (o) return 'crown';
                        switch (t) {
                            case c._.UP:
                                return 'chartUp';
                            case c._.DOWN:
                                return 'chartDown';
                            case c._.NEW:
                                return 'chartNew';
                            default:
                                return 'chartSame';
                        }
                    }, [t, o]),
                    f = (0, i.useMemo)(() => {
                        switch (t) {
                            case c._.UP:
                                return S({ id: 'entity-names.chart-up' });
                            case c._.DOWN:
                                return S({ id: 'entity-names.chart-down' });
                            case c._.NEW:
                                return S({ id: 'entity-names.chart-new' });
                            default:
                                return S({ id: 'entity-names.chart-same' });
                        }
                    }, [S, t]),
                    w = o ? 'crown' : t;
                return (0, n.jsxs)('div', {
                    className: (0, s.$)(g().root, x),
                    'data-test-id': a.OA.chart.CHART_PROGRESS,
                    children: [
                        (0, n.jsx)(d.HL, {
                            variant: 'div',
                            weight: h,
                            type: 'entity',
                            size: 'm',
                            className: (0, s.$)(g().position, E, { [g().position_disliked]: p, [g().position_disabled]: m }),
                            'data-test-id': a.OA.chart.CHART_PROGRESS_POSITION,
                            children: u,
                        }),
                        v &&
                            (0, n.jsx)(_.I, {
                                variant: y,
                                size: 'xxs',
                                'aria-label': f,
                                className: (0, s.$)(g().progress, g()['progress_'.concat(w)], { [g().progress_disliked]: p, [g().progress_disabled]: m }),
                                'data-test-id': a.OA.chart.CHART_PROGRESS_ICON,
                            }),
                    ],
                });
            });
        },
        53647: (e, t, r) => {
            'use strict';
            r.d(t, { V8: () => o, si: () => l, fW: () => u, MJ: () => d, jU: () => h, Bx: () => g });
            var n = r(77451);
            function s(e) {
                if (!e) return null;
                try {
                    return JSON.parse(e);
                } catch (e) {
                    return (console.error(e), null);
                }
            }
            class o {
                get(e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                    try {
                        let i = (0, n.Jt)(e);
                        if (t) {
                            var r, o;
                            return null != (o = null == (r = s(i)) ? void 0 : r.value) ? o : null;
                        }
                        return null != i ? i : null;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t, r) {
                    let s = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3];
                    try {
                        let o = s ? JSON.stringify({ value: t }) : t;
                        (0, n.hZ)(e, o, r);
                    } catch (e) {
                        console.error(e);
                    }
                }
                has(e) {
                    return null !== this.get(e, !1);
                }
                remove(e) {
                    try {
                        (0, n.TF)(e);
                    } catch (e) {}
                }
            }
            function i(e) {
                try {
                    var t;
                    return null != (t = window[e]) ? t : null;
                } catch (e) {
                    return null;
                }
            }
            class l {
                get(e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                        r = i('localStorage');
                    if (!r) return null;
                    try {
                        var n;
                        let o = r.getItem(e) || void 0;
                        if (!t) return o;
                        let i = s(o);
                        if (!i) return null;
                        let l = null != (n = null == i ? void 0 : i.value) ? n : null;
                        if ((null == i ? void 0 : i.expires) && Date.now() > new Date(i.expires).getTime()) return (this.remove(e), null);
                        return l;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t, r) {
                    if ('number' == typeof (null == r ? void 0 : r.expires)) {
                        let e = new Date();
                        (e.setMilliseconds(e.getMilliseconds() + 864e5 * r.expires), (r.expires = e));
                    }
                    let n = i('localStorage');
                    if (n)
                        try {
                            n.setItem(e, JSON.stringify({ value: t, ...r }));
                        } catch (e) {}
                }
                has(e) {
                    return null !== this.get(e);
                }
                remove(e) {
                    let t = i('localStorage');
                    if (t)
                        try {
                            t.removeItem(e);
                        } catch (e) {}
                }
            }
            var a = r(9519),
                c = r(39499);
            class _ extends c.t {
                constructor(e, t, { code: r = 'E_STORAGE', ...n } = {}) {
                    (super('There is no '.concat(t, ' storage on the ').concat(e, ' platform'), { code: r, ...n }),
                        (0, a._)(this, 'name', 'Storage Exception'),
                        Object.setPrototypeOf(this, _.prototype));
                }
            }
            class d {
                get(e) {
                    throw new _(this.platform, this.type);
                }
                set(e, t, r) {
                    throw new _(this.platform, this.type);
                }
                has(e) {
                    throw new _(this.platform, this.type);
                }
                remove(e) {
                    throw new _(this.platform, this.type);
                }
                constructor(e, t) {
                    ((0, a._)(this, 'platform', ''), (0, a._)(this, 'type', ''), (this.platform = e), (this.type = t));
                }
            }
            class u {
                get(e) {
                    let t = i('sessionStorage');
                    if (!t) return null;
                    try {
                        var r, n, o;
                        let i = null != (n = t.getItem(e)) ? n : void 0;
                        return null != (o = null == (r = s(i)) ? void 0 : r.value) ? o : null;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t) {
                    let r = i('sessionStorage');
                    if (r)
                        try {
                            r.setItem(e, JSON.stringify({ value: t }));
                        } catch (e) {}
                }
                has(e) {
                    return null !== this.get(e);
                }
                remove(e) {
                    let t = i('sessionStorage');
                    if (t)
                        try {
                            t.removeItem(e);
                        } catch (e) {}
                }
            }
            function g(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
                Array.isArray(t) &&
                    t.forEach((t) => {
                        let r = 'object' != typeof t ? t : t.name,
                            n = 'object' != typeof t ? { expires: 365 } : t.options || { expires: 365 },
                            s = e.get(r);
                        null != s && e.set(r, s, n);
                    });
            }
            function h(e) {
                let { name: t, group: r, value: n } = e;
                return n && 0 !== Object.keys(n).length
                    ? n.title
                        ? { [t]: { group: r, value: { ...n, title: r } } }
                        : { [t]: { group: r, value: { title: r, value: n } } }
                    : { [t]: { group: r, value: { title: r } } };
            }
        },
        53892: (e, t, r) => {
            'use strict';
            r.d(t, { n: () => n });
            let n = {
                MIXES: 'pages/mixes',
                TAG: 'pages/tag',
                GENRES: 'pages/genres',
                PROMOLANDING: 'pages/promolanding',
                MUSIC_HISTORY: 'pages/music-history',
                POST: 'pages/post',
                PLAYLIST_PERSONAL: 'pages/playlist-personal',
                MY_MUSIC: 'pages/my-music',
                FAVORITE_TRACKS: 'pages/favorite-tracks',
                COLLECTION_VIBES: 'pages/collection-vibes',
                CONCERTS_DETAILS: 'pages/concerts-details',
                LANDING_PROMO_PREVIEW: 'pages/landing-promo-preview',
                LABEL: 'pages/label',
                GENRE: 'pages/genre',
                CHART: 'pages/chart',
            };
        },
        57448: (e, t, r) => {
            'use strict';
            r.d(t, { f: () => o });
            var n = r(4086),
                s = r(41928);
            let o = () => {
                let e = (0, s.N)(),
                    t = e.get(n.$I),
                    r = e.get(n.EN),
                    o = e.get(n.N1),
                    i = e.get(n._1),
                    l = e.get(n.V3),
                    a = e.get(n.Lb),
                    c = e.get(n.wK),
                    _ = e.get(n.tz),
                    d = e.get(n.$8),
                    u = e.get(n.Oo),
                    g = e.get(n.X4),
                    h = e.get(n.O9),
                    p = e.get(n.E),
                    m = e.get(n.wH),
                    x = e.get(n.ok),
                    E = e.get(n.X8),
                    S = e.get(n.yq),
                    v = e.get(n.NN),
                    y = e.get(n.qN),
                    f = e.get(n.ro),
                    w = e.get(n.nM),
                    N = e.get(n.Ut),
                    T = e.get(n.K1),
                    A = e.get(n.eu),
                    C = e.get(n.SD),
                    O = e.get(n.aE),
                    P = e.get(n.ki),
                    R = e.get(n.c9),
                    k = e.get(n.en),
                    I = e.get(n.jQ),
                    b = e.get(n.cZ),
                    j = e.get(n.Zl),
                    L = e.get(n.CN),
                    M = e.get(n.P1),
                    H = e.get(n.zj),
                    D = e.get(n.re),
                    F = e.get(n.JM),
                    W = e.get(n.Lk),
                    Y = e.get(n.$$),
                    G = e.get(n.sv),
                    U = e.get(n.gd),
                    $ = e.get(n.Ez),
                    z = e.get(n.u2),
                    X = e.get(n.TD),
                    V = e.get(n.dh),
                    J = e.get(n.LC),
                    K = e.get(n.PL),
                    B = e.get(n.DT);
                return {
                    accountResource: t,
                    afterTrackResource: r,
                    disclaimersResource: o,
                    usersResource: i,
                    landingResource: l,
                    landing3Resource: a,
                    landingBlocksResource: c,
                    albumResource: _,
                    libraryResource: d,
                    tracksResource: u,
                    topResource: g,
                    artistsResource: h,
                    slidesResource: p,
                    redAlertResource: m,
                    rotorResource: x,
                    waveResource: E,
                    searchResource: S,
                    searchPlaylistResource: v,
                    playlistResource: y,
                    playlistsResource: f,
                    pinResource: w,
                    metatagsResource: N,
                    tagResource: T,
                    feedResource: A,
                    wizard3Resource: C,
                    pinsResource: O,
                    musicHistoryResource: P,
                    dynamicPagesResource: R,
                    chartResource: k,
                    clipsResource: I,
                    lyricViewsResource: b,
                    nonMusicResource: j,
                    donationResource: L,
                    loaderResource: M,
                    lumenResource: H,
                    prefixlessResource: D,
                    streamsResource: F,
                    filtersResource: W,
                    ugcResource: Y,
                    collectionResource: G,
                    adsResource: U,
                    personalResource: $,
                    familyResource: z,
                    childrenLandingResource: X,
                    promoResource: V,
                    telemetryResource: J,
                    labelsResource: K,
                    concertsResource: B,
                    wordsResource: e.get(n.dA),
                    wheelResource: e.get(n.$Y),
                };
            };
        },
        60266: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => i });
            var n = r(88800);
            r(30282);
            var s = r(11006),
                o = r.n(s);
            let i = (e) => {
                let { children: t } = e;
                return (0, n.jsx)('footer', { className: o().empty });
            };
        },
        62293: (e, t, r) => {
            'use strict';
            r.d(t, { v: () => s });
            var n = r(97956);
            let s = (e) => {
                let { checkExperiment: t, getDisclaimerContent: r, getExplicitContent: s, userRegion: o } = e;
                return 'ru' === o && t(n.z.WebNextFooterDisclaimer, 'on') ? r() : s();
            };
        },
        65523: (e, t, r) => {
            'use strict';
            r.d(t, { U: () => l });
            var n = r(4086),
                s = r(41928),
                o = r(44084);
            let i = new WeakMap(),
                l = () =>
                    ((e) => {
                        if (e instanceof o.r) return e;
                        let t = i.get(e);
                        if (t) return t;
                        let r = {
                            log: (t, r) => e.info(t, r),
                            trace: (t, r) => e.trace(t, r),
                            debug: (t, r) => e.debug(t, r),
                            info: (t, r) => e.info(t, r),
                            warn: (t, r) => e.warn(t, r),
                            error: (t, r) => e.error(t, r),
                            fatal: (t, r) => e.fatal(t, r),
                            child: (t) => e.child(t),
                        };
                        return (i.set(e, r), r);
                    })((0, s.N)().get(n.Zf));
        },
        70003: (e, t, r) => {
            'use strict';
            r.d(t, { m: () => o });
            var n = r(40753),
                s = r(53548);
            let o = (e) => {
                let { createStore: t, getPendingPatchBatches: r, patchesUpdatedEventName: o } = e,
                    i = (0, s.useRef)([]),
                    [l] = (0, s.useState)(() => {
                        let e = t();
                        for (let t of r()) (0, n.X6)(e, t);
                        return e;
                    });
                return (
                    (0, s.useLayoutEffect)(() => {
                        let e = () => {
                            for (let e of r()) (0, n.X6)(l, e);
                        };
                        return (e(), window.addEventListener(o, e), () => window.removeEventListener(o, e));
                    }, [r, o, l]),
                    { store: l, patchesRef: i }
                );
            };
        },
        76541: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => s, w: () => n });
            let n = 20,
                s = 20;
        },
        79418: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => m });
            var n = r(88800),
                s = r(65724),
                o = r(61013),
                i = r(53548);
            let l = (e) => {
                    let { style: t, forwardRef: r, context: s, ...o } = e,
                        i = (null == s ? void 0 : s.listAriaLabel) || void 0,
                        l = (null == s ? void 0 : s.listRole) || 'region';
                    return (0, n.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: l, 'aria-label': i, style: { ...t }, ref: r, ...o });
                },
                a = (0, i.forwardRef)((e, t) => (0, n.jsx)(l, { forwardRef: t, ...e }));
            var c = r(16434),
                _ = r.n(c);
            let d = (e) => {
                    let { style: t, forwardRef: r, withFooter: o, withHeader: i, withForceScroll: l, ...a } = e;
                    return (0, n.jsx)('div', {
                        className: (0, s.$)(_().scroller, { [_().scroller_withFooter]: o, [_().scroller_withHeader]: i, [_().scroller_withForceScroll]: l }),
                        style: { ...t },
                        ref: r,
                        ...a,
                        tabIndex: -1,
                    });
                },
                u = (0, i.forwardRef)((e, t) => (0, n.jsx)(d, { forwardRef: t, ...e }));
            var g = r(55482),
                h = r(75151);
            let p = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: r,
                            onRangeHandler: s,
                            debounceDurationInMs: o = 100,
                            totalCount: l = 0,
                            shouldTriggerRangeChangedOn: a = [],
                            endReached: c,
                            virtuosoRef: _,
                            ...d
                        } = e,
                        [u, p] = (0, i.useState)(null),
                        m = (0, i.useMemo)(
                            () =>
                                (0, g.A)((e) => {
                                    if ((null == s || s(e), a.length > 0 && p(e), t && r)) {
                                        let n = Math.floor(e.endIndex / t) + 1,
                                            s = Math.floor(e.startIndex / t);
                                        for (let e = s; e < n; e++) r(e);
                                    }
                                }, o),
                            [o, s, t, r, a],
                        );
                    (0, i.useEffect)(() => {
                        a.length > 0 && u && m(u);
                    }, a);
                    let x = (0, i.useMemo)(() => {
                        if (c)
                            return (0, g.A)((e) => {
                                c(e);
                            }, o);
                    }, [c, o]);
                    return (0, n.jsx)(h.sN, { ref: _, rangeChanged: m, totalCount: l, endReached: x, ...d });
                },
                m = (e) => {
                    let {
                            className: t,
                            customComponents: r,
                            onGetDataByPage: l,
                            onGetDataByRange: c,
                            itemClassName: d,
                            itemContentCallback: g,
                            listClassName: h,
                            overscan: m = 700,
                            pageSize: x = 20,
                            totalCount: E,
                            totalRequests: S,
                            debounceDurationInMs: v,
                            initialItemCount: y,
                            minInitialItemCount: f = 20,
                            handleRef: w,
                            alwaysShowScrollbar: N = !1,
                            testId: T,
                            isMobileLayout: A = !1,
                            shouldTriggerRangeChangedOn: C,
                            ...O
                        } = e,
                        [P, R] = (0, i.useState)(!1),
                        k = (0, i.useMemo)(
                            () =>
                                (0, o.A)((e) => {
                                    R(e);
                                }, 100),
                            [],
                        ),
                        I = (0, i.useMemo)(() => {
                            var e, t;
                            return A
                                ? {
                                      Scroller: u,
                                      List: null != (e = null == r ? void 0 : r.List) ? e : a,
                                      Item: null == r ? void 0 : r.Item,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: u,
                                      List: null != (t = null == r ? void 0 : r.List) ? t : a,
                                      Item: null == r ? void 0 : r.Item,
                                      Header: null == r ? void 0 : r.Header,
                                      Footer: null == r ? void 0 : r.Footer,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  };
                        }, [r, S, A]),
                        b = y ? Math.min(y, f) : void 0;
                    return (0, n.jsxs)('div', {
                        className: (0, s.$)(_().root, { [_().root_scrolling]: P || N, [_().root_notScrolling]: !P && !N }, t),
                        'data-test-id': T,
                        children: [
                            A && (null == r ? void 0 : r.Header) && r.Header(),
                            (0, n.jsx)(p, {
                                overscan: m,
                                components: I,
                                listClassName: h,
                                itemClassName: d,
                                isScrolling: k,
                                itemContent: g,
                                scrollerRef: w,
                                totalCount: E,
                                pageSize: x,
                                onPageHandler: l,
                                onRangeHandler: c,
                                debounceDurationInMs: v,
                                initialItemCount: b,
                                shouldTriggerRangeChangedOn: C,
                                ...O,
                            }),
                            A && (null == r ? void 0 : r.Footer) && r.Footer(),
                        ],
                    });
                };
        },
        86790: (e, t, r) => {
            'use strict';
            r.d(t, { w: () => T });
            var n = r(88800),
                s = r(65724),
                o = r(84961),
                i = r(50987),
                l = r(30282),
                a = r(94144),
                c = (function (e) {
                    return (
                        (e.YANDEX = 'YANDEX'),
                        (e.YANDEX_PROJECTS = 'YANDEX_PROJECTS'),
                        (e.COPYRIGHT_HOLDER = 'COPYRIGHT_HOLDER'),
                        (e.AGREEMENT = 'AGREEMENT'),
                        (e.RECOMMENDATION_RULES = 'RECOMMENDATION_RULES'),
                        (e.HELP = 'HELP'),
                        (e.PRIVACY_POLICY = 'PRIVACY_POLICY'),
                        e
                    );
                })({});
            let _ = (e, t, r) => {
                    switch (e) {
                        case c.YANDEX:
                            if ('ru' === t) return 'https://ya.ru';
                            return;
                        case c.YANDEX_PROJECTS:
                            return 'https://yandex.'.concat(t, '/all?lang=').concat(r);
                        case c.COPYRIGHT_HOLDER:
                            return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(r);
                        case c.AGREEMENT:
                            return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(r);
                        case c.RECOMMENDATION_RULES:
                            return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                        case c.HELP:
                            return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(r);
                        case c.PRIVACY_POLICY:
                            return 'https://yandex.'.concat(t, '/legal/confidential/').concat(r);
                    }
                },
                d = (e) => {
                    let { formatMessage: t, language: r, tld: n, year: s } = e;
                    return {
                        year: s,
                        yandexMusic: { id: c.YANDEX, title: t({ id: 'footer.yandex-music' }), url: _(c.YANDEX, n, r) },
                        yandexProjects: { id: c.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: _(c.YANDEX_PROJECTS, n, r) },
                    };
                };
            var u = r(62293),
                g = r(99839);
            let h = (e) => e(new Date(), (0, g.m)());
            var p = r(51611),
                m = r(72288),
                x = r(11006),
                E = r.n(x),
                S = r(17392),
                v = r(29504),
                y = r(91292);
            let f = (e) => {
                    let { className: t, data: r } = e;
                    return (0, n.jsxs)('div', {
                        className: (0, s.$)(E().copyrights, t),
                        'data-test-id': S.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, n.jsxs)(v.HL, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: E().text,
                                children: [
                                    '\xa9 ',
                                    r.year,
                                    ' \xa0',
                                    (0, n.jsx)(y.N, {
                                        target: '_blank',
                                        href: r.yandexMusic.url,
                                        className: (0, s.$)(E().copyrightLink, E().yandexMusicLink),
                                        'data-test-id': S.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: r.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, n.jsx)(v.HL, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, n.jsx)(y.N, {
                                target: '_blank',
                                href: r.yandexProjects.url,
                                className: E().copyrightLink,
                                'data-test-id': S.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: r.yandexProjects.title,
                            }),
                        ],
                    });
                },
                w = (e) => {
                    let { disclaimer: t, links: r } = e;
                    return (0, n.jsxs)('div', {
                        className: E().links,
                        children: [
                            (0, n.jsx)('ol', {
                                className: E().list,
                                'data-test-id': S.S7.FOOTER_LINKS_LIST,
                                children: r.map((e) => {
                                    let { id: t, title: r, url: s } = e;
                                    return (0, n.jsx)(
                                        'li',
                                        {
                                            className: E().item,
                                            children: (0, n.jsx)(y.N, { target: '_blank', href: s, className: E().link, 'data-test-id': S.S7.FOOTER_LINK, children: r }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, n.jsx)(v.HL, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: E().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': S.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                N = (e) => {
                    let { className: t, data: r } = e;
                    return (0, n.jsxs)('footer', {
                        className: (0, s.$)(E().root, E().important, t),
                        'data-test-id': S.S7.FOOTER,
                        children: [(0, n.jsx)(w, { links: r.links, disclaimer: r.disclaimer }), (0, n.jsx)(f, { data: r.copyrights })],
                    });
                };
            (0, o.PA)((e) => {
                let { className: t } = e,
                    { location: r } = (0, m.g)(),
                    { formatDate: s, formatMessage: o } = (0, i.A)(),
                    { language: l } = (0, p.h)(),
                    a = d({ formatMessage: o, language: l, tld: r.tld, year: h(s) });
                return (0, n.jsx)(f, { className: t, data: a });
            });
            let T = (0, o.PA)((e) => {
                var t;
                let { className: r } = e,
                    { experiments: o, location: g, user: x } = (0, m.g)(),
                    { formatDate: S, formatMessage: v } = (0, i.A)(),
                    { isEnabled: y } = null != (t = (0, a.P)()) ? t : {},
                    { language: f } = (0, p.h)(),
                    w = ((e) => {
                        let { checkExperiment: t, formatMessage: r, isWebApplication: n, language: s, tld: o, userRegion: i, year: l } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: r, tld: n, language: s, userRegion: o } = e,
                                    i = { id: c.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: _(c.COPYRIGHT_HOLDER, n, s) },
                                    l = { id: c.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: _(c.PRIVACY_POLICY, n, s) },
                                    a = { id: c.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: _(c.AGREEMENT, n, s) },
                                    d = { id: c.RECOMMENDATION_RULES, title: t({ id: 'footer.links-recommendation-rules' }), url: _(c.RECOMMENDATION_RULES, n, s) },
                                    u = { id: c.HELP, title: t({ id: 'footer.links-help' }), url: _(c.HELP, n, s) },
                                    g = [i, a, d];
                                return (r && 'ru' === o && g.push(l), g.push(u), g);
                            })({ formatMessage: r, isWebApplication: n, language: s, tld: o, userRegion: i }),
                            disclaimer: (0, u.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => r({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => r({ id: 'footer.explicit-content' }),
                                userRegion: i,
                            }),
                            copyrights: d({ formatMessage: r, language: s, tld: o, year: l }),
                        };
                    })({
                        checkExperiment: (e, t) => o.checkExperiment(e, t),
                        formatMessage: v,
                        isWebApplication: l.$3,
                        tld: g.tld,
                        language: f,
                        userRegion: x.account.data.userSessionRegionIso,
                        year: h(S),
                    });
                return (0, n.jsx)(N, { className: (0, s.$)({ [E().root_withOffsetForDeeplink]: y }, r), data: w });
            });
        },
        89108: (e, t, r) => {
            'use strict';
            r.d(t, { O: () => s, s: () => n });
            let n = 'yMusicStatePatchesUpdated',
                s = 'yMusicPageStatePatchesUpdated';
        },
        94144: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => s, P: () => o });
            var n = r(53548);
            let s = (0, n.createContext)(null),
                o = () => (0, n.useContext)(s);
        },
        96856: (e) => {
            e.exports = {
                root: 'UnstableMusicScreen_root__YblW2',
                content: 'UnstableMusicScreen_content__VnJFc',
                content_shrink: 'UnstableMusicScreen_content_shrink__0bG5x',
                navigation: 'UnstableMusicScreen_navigation___dOLr',
                navigation_desktop: 'UnstableMusicScreen_navigation_desktop__mM97H',
                image: 'UnstableMusicScreen_image__85q4P',
                message: 'UnstableMusicScreen_message__Z0HNs',
                title: 'UnstableMusicScreen_title__EdP6Y',
                text: 'UnstableMusicScreen_text__Bc7HH',
                button: 'UnstableMusicScreen_button__UQBy2',
                buttonText: 'UnstableMusicScreen_buttonText__kM_WM',
            };
        },
        99279: (e, t, r) => {
            'use strict';
            r.d(t, { SomethingWentWrong: () => P });
            var n = r(88800),
                s = r(65724),
                o = r(84961),
                i = r(53548),
                l = r(74648);
            r(30282);
            var a = r(7356),
                c = r(15816),
                _ = r(94159),
                d = r(65338),
                u = r(96817),
                g = r(52300),
                h = r(29504),
                p = r(44230),
                m = r(4370),
                x = r(72288),
                E = r(97956),
                S = r(56248),
                v = r(90688),
                y = r(78940);
            let f = { src: '/_next/static/media/unstable-music-screen.87f662df.png' };
            var w = r(96856),
                N = r.n(w);
            let T = (0, o.PA)((e) => {
                let { className: t, withBackwardControl: r = !0, onBack: o } = e,
                    { slam: i } = (0, x.g)(),
                    { contentRef: a } = (0, p.g)(),
                    c = (0, y.Z)(m.Z.mymusicDownloadsTracks.href);
                return (0, n.jsxs)('div', {
                    className: (0, s.$)(N().root, t),
                    children: [
                        r &&
                            (0, n.jsx)(S.L, {
                                withBackwardFallback: '/',
                                className: (0, s.$)(N().navigation, { [N().navigation_desktop]: !a }),
                                withForwardControl: !1,
                                onBackwardClick: o,
                            }),
                        (0, n.jsxs)('div', {
                            className: (0, s.$)(N().content, { [N().content_shrink]: !r }),
                            children: [
                                (0, n.jsx)(v._V, { className: N().image, src: f.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, n.jsxs)('div', {
                                    className: N().message,
                                    children: [
                                        (0, n.jsx)(h.DZ, {
                                            className: N().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, n.jsx)(l.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, n.jsx)(h.HL, {
                                            className: N().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, n.jsx)(l.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                i.hasDownloadedTracks &&
                                    (0, n.jsx)(u.$, {
                                        className: N().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, n.jsx)(h.HL, {
                                            className: N().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, n.jsx)(l.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var A = r(9184),
                C = r.n(A);
            let O = (0, o.PA)((e) => {
                    let { className: t, withBackwardControl: r = !0, onBack: o } = e,
                        d = (0, i.useContext)(x.P),
                        { contentRef: v } = (0, p.g)(),
                        y = null == d ? void 0 : d.experiments.checkExperiment(E.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let f = (0, _.I)(),
                        w = (0, i.useCallback)(() => {
                            (f({
                                actionType: a.ActionType.Refresh,
                                userInteractionType: a.UserInteractionType.Tap,
                                entityType: a.EntityTypes.Error,
                                entityId: a.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = m.Z.main.href));
                        }, [f]);
                    return y
                        ? (0, n.jsx)(T, { className: t, withBackwardControl: r, onBack: o })
                        : (0, n.jsxs)('div', {
                              className: (0, s.$)(C().root, t),
                              children: [
                                  r &&
                                      (0, n.jsx)(S.L, {
                                          withBackwardFallback: '/',
                                          className: (0, s.$)(C().navigation, { [C().navigation_desktop]: !v }),
                                          withForwardControl: !1,
                                          onBackwardClick: o,
                                      }),
                                  (0, n.jsxs)('div', {
                                      className: (0, s.$)(C().content, { [C().content_shrink]: !r }),
                                      children: [
                                          (0, n.jsx)(g.I, { className: C().icon, variant: 'attention', size: 'xxl' }),
                                          (0, n.jsx)(h.DZ, {
                                              className: (0, s.$)(C().title, C().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, n.jsx)(l.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, n.jsxs)(h.HL, {
                                              className: (0, s.$)(C().text, C().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, n.jsx)(l.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, n.jsx)(u.$, {
                                              onClick: w,
                                              className: C().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, n.jsxs)(h.HL, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, n.jsx)(l.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                P = (e) =>
                    (0, n.jsx)(d.a, {
                        pageId: a.AppScreen.ErrorScreen,
                        pageStyle: a.PageStyles.Fullscreen,
                        pagePlacement: a.PagePlacements.Fullscreen,
                        mainObjectType: a.DomainObjectType.NonApplicable,
                        mainObjectId: a.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, n.jsx)(O, { ...e }),
                    });
            P.displayName = 'SomethingWentWrong';
        },
        99839: (e, t, r) => {
            'use strict';
            r.d(t, { m: () => n });
            let n = () => ({ year: 'numeric' });
        },
    },
]);

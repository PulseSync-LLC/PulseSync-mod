(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3317],
    {
        4685: (e, t, r) => {
            'use strict';
            (r.d(t, { R: () => s }), r(30282));
            var i = r(12149),
                n = r(44702),
                a = r(55956);
            let l = { WINDOWS: '95673843', MACOS: '95673848', LINUX: '98548790', WEB: '95673834', QA: '114341839' },
                s = (e) => {
                    if ('qa' === e) return l.QA;
                    switch ((0, n.$)((0, i.u)())) {
                        case a.V.WINDOWS:
                            return l.WINDOWS;
                        case a.V.MACOS:
                            return l.MACOS;
                        case a.V.LINUX:
                            return l.LINUX;
                    }
                    return l.WEB;
                };
        },
        10312: (e) => {
            e.exports = {
                inner: 'PromoLandingHeader_inner__hKls8',
                header: 'PromoLandingHeader_header__gKwtu',
                container: 'PromoLandingHeader_container__JD5rw',
                leftBlock: 'PromoLandingHeader_leftBlock__jEcOR',
                title: 'PromoLandingHeader_title__LqClE',
                plusButton: 'PromoLandingHeader_plusButton__27yUf',
                backdrop: 'PromoLandingHeader_backdrop__AYF3a',
                root: 'PromoLandingHeader_root__zLOun',
                root_visible: 'PromoLandingHeader_root_visible__yB3YQ',
            };
        },
        12149: (e, t, r) => {
            'use strict';
            function i() {
                var e;
                return null == (e = window.musicDesktop) ? void 0 : e.runtime.platform;
            }
            r.d(t, { u: () => i });
        },
        16689: (e, t, r) => {
            'use strict';
            r.d(t, { L: () => p });
            var i = r(88800),
                n = r(65724),
                a = r(84961),
                l = r(53548),
                s = r(50987),
                o = r(17392),
                d = r(18755),
                c = r(31006),
                u = r(19696),
                _ = r(11689),
                h = r(46422),
                m = r(50320),
                f = r.n(m);
            let p = (0, a.PA)((e) => {
                let {
                        withBackwardControl: t = !0,
                        withForwardControl: r = !0,
                        shouldFocusOnMount: a = !0,
                        className: m,
                        withBackwardFallback: p,
                        buttonSize: E = 'xxs',
                        onBackwardClick: v,
                    } = e,
                    { formatMessage: N } = (0, s.A)(),
                    {
                        canBack: C,
                        canForward: g,
                        moveBack: T,
                        moveForward: x,
                    } = ((e) => {
                        let t = (0, h.W)(),
                            r = (0, l.useMemo)(
                                () =>
                                    (0, _.A)(() => {
                                        if (e && !t.canBack) return void t.replaceState({ href: e });
                                        null == t || t.back();
                                    }, 200),
                                [t, e],
                            ),
                            i = (0, l.useMemo)(
                                () =>
                                    (0, _.A)(() => {
                                        null == t || t.forward();
                                    }, 200),
                                [t],
                            );
                        return { canBack: !!e || t.canBack, canForward: t.canForward, moveBack: r, moveForward: i };
                    })(p),
                    S = (0, l.useRef)(null),
                    I = (0, d.c)((e) => {
                        if ((e.stopPropagation(), v)) return void v();
                        T();
                    }),
                    b = (0, d.c)((e) => {
                        (e.stopPropagation(), x());
                    });
                return (
                    (0, l.useEffect)(() => {
                        a && S.current && C && S.current.focus();
                    }, [C]),
                    (0, i.jsxs)('div', {
                        className: (0, n.$)(f().root, m),
                        'data-test-id': o.Kq.navigation.NAVIGATION_CONTROLS,
                        children: [
                            t &&
                                (0, i.jsx)(c.t, {
                                    ref: S,
                                    'aria-label': N({ id: 'navigation.go-back' }),
                                    radius: 'round',
                                    disabled: !C,
                                    size: E,
                                    icon: (0, i.jsx)(u.t, { size: 'xxs', variant: 'arrowLeft' }),
                                    onClick: I,
                                    'data-test-id': o.Kq.navigation.NAVIGATION_BACKWARD_BUTTON,
                                }),
                            r &&
                                (0, i.jsx)(c.t, {
                                    'aria-label': N({ id: 'navigation.go-forward' }),
                                    radius: 'round',
                                    disabled: !g,
                                    size: E,
                                    icon: (0, i.jsx)(u.t, { size: 'xxs', variant: 'arrowRight' }),
                                    onClick: b,
                                    'data-test-id': o.Kq.navigation.NAVIGATION_FORWARD_BUTTON,
                                }),
                        ],
                    })
                );
            });
        },
        23703: (e, t, r) => {
            'use strict';
            r.d(t, { q: () => _ });
            var i = r(35452),
                n = r(53548),
                a = r(30688),
                l = r(4086),
                s = r(41928),
                o = r(51611),
                d = r(72288),
                c = r(55399);
            let u = null,
                _ = function () {
                    var e;
                    let t = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
                        r = (0, s.N)(),
                        { payment: _ } = r.get(l.V4),
                        { environment: h } = _,
                        { user: m, location: f } = (0, d.g)(),
                        { language: p } = (0, o.h)(),
                        { widgetServiceName: E } = (0, a.j)(),
                        { request_id: v } = null != (e = r.get(l.Zi).getStore()) ? e : {},
                        { geoRegionIso: N, userSessionRegionIso: C } = m.account.data;
                    return {
                        pwTools: (0, n.useMemo)(() => {
                            if (!t || 'undefined' == typeof document) return null;
                            if (u) return u;
                            let { PLATFORM: e, MODE: r, AUTH_METHOD: n } = c.Y,
                                a = void 0 !== m.puid ? String(m.puid) : null;
                            return (u = i.pp.from({
                                platform: e,
                                widgetServiceName: E,
                                mode: r,
                                authMethod: n,
                                lang: p,
                                environment: h,
                                puid: a,
                                serviceSessionId: null,
                                etld: 'yandex.'.concat(f.tld),
                                preloadManager: !0,
                                rumOptions: { requestId: v, additional: { geoRegionIso: N, userSessionRegionIso: C } },
                            }));
                        }, [p, h, m.puid, f.tld, t, v, N, C, E]),
                    };
                };
        },
        26e3: (e, t, r) => {
            'use strict';
            r.d(t, { l: () => i });
            var i = (function (e) {
                return (
                    (e.MUSIC_PAYWALL_SCREEN = 'music_paywall_screen'),
                    (e.MUSIC_LANDING_SCREEN_PAY = 'music_landing_screen_pay'),
                    (e.HOME_SCREEN = 'home_screen'),
                    (e.SIDEBAR = 'sidebar'),
                    (e.CRACKDOWN_SCREEN = 'crackdown_screen'),
                    (e.MOBILE_POPUP = 'mobile_popup'),
                    (e.NO_VALUE = 'NO_VALUE'),
                    (e.MUSIC_CPA_ALBUM = 'music_cpa_album'),
                    (e.HEADER = 'music_header'),
                    (e.MUSIC_DEEPLINK_SCREEN = 'music_deeplink_screen'),
                    (e.ARTIST_PAGE = 'artist_page'),
                    (e.ALBUM_PAGE = 'album_page'),
                    (e.PLAYLIST_PAGE = 'playlist_page'),
                    (e.LABEL_PAGE = 'label_page'),
                    (e.TRACK_PAGE = 'track_page'),
                    (e.ENTITY_HEADER = 'entity_header'),
                    e
                );
            })({});
        },
        28416: (e, t, r) => {
            'use strict';
            r.d(t, { x: () => s });
            var i = r(53548),
                n = r(26e3),
                a = r(93020);
            let l = { page: n.l.NO_VALUE, places: void 0, shouldFetchOffers: !0, isContextDefined: !1, widgetServiceName: a.z.MUSIC },
                s = (0, i.createContext)(l);
        },
        28949: (e) => {
            e.exports = {
                inner: 'CommonHeader_inner__DFpbr',
                header: 'CommonHeader_header__41HAE',
                container: 'CommonHeader_container__Jgf0s',
                leftBlock: 'CommonHeader_leftBlock__dJUBK',
                title: 'CommonHeader_title__RSbBG',
                plusButton: 'CommonHeader_plusButton__oe8Gh',
            };
        },
        30688: (e, t, r) => {
            'use strict';
            r.d(t, { j: () => l });
            var i = r(53548),
                n = r(28416),
                a = r(26e3);
            function l() {
                let e = (0, i.useContext)(n.x);
                return (0, i.useMemo)(() => ({ ...e, isContextDefined: e.page !== a.l.NO_VALUE }), [e]);
            }
        },
        31320: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => i });
            var i = (function (e) {
                return ((e.IntroPlan = 'IntroPlan'), (e.IntroUntilPlan = 'IntroUntilPlan'), (e.TrialPlan = 'TrialPlan'), (e.TrialUntilPlan = 'TrialUntilPlan'), e);
            })({});
        },
        37080: (e) => {
            e.exports = {
                title: 'InnerHeader_title__5aVLP',
                title_show: 'InnerHeader_title_show__RvHsQ',
                show: 'InnerHeader_show__ji3KF',
                backdrop: 'InnerHeader_backdrop__iRxvk',
                root: 'InnerHeader_root__u0zu1',
                root_withChildren: 'InnerHeader_root_withChildren__rLTCN',
                root_sticky: 'InnerHeader_root_sticky__baN8o',
                child: 'InnerHeader_child__DGTfK',
                child_show: 'InnerHeader_child_show__7MFTV',
                actions: 'InnerHeader_actions__x6ruG',
                plusButton: 'InnerHeader_plusButton__eH4NP',
                plusButton_show: 'InnerHeader_plusButton_show__jwPtB',
            };
        },
        40210: (e, t, r) => {
            'use strict';
            r.d(t, { R: () => i });
            var i = (function (e) {
                return (
                    (e.MY_WAVE = 'my_wave'),
                    (e.BLOCK_1 = 'block_1'),
                    (e.BLOCK_2 = 'block_2'),
                    (e.TOP_BUTTON = 'top_button'),
                    (e.BOTTOM_BUTTON = 'bottom_button'),
                    (e.SIDEBAR_BANNER = 'sidebar_banner'),
                    (e.BANNER_BUTTON = 'banner_button'),
                    (e.BUTTON = 'button'),
                    e
                );
            })({});
        },
        44450: (e, t, r) => {
            'use strict';
            r.d(t, { r: () => o });
            var i = r(88800),
                n = r(84961),
                a = r(53548),
                l = r(28416),
                s = r(93020);
            let o = (0, n.PA)((e) => {
                let { page: t, places: r, shouldFetchOffers: n = !0, widgetServiceName: o = s.z.MUSIC, children: d } = e,
                    c = (0, a.useRef)(r),
                    u = (0, a.useMemo)(() => ({ page: t, places: c.current, shouldFetchOffers: n, widgetServiceName: o }), [t, n, o]);
                return (0, i.jsx)(l.x.Provider, { value: u, children: d });
            });
        },
        44702: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => n });
            var i = r(55956);
            let n = (e) => {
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
        46422: (e, t, r) => {
            'use strict';
            r.d(t, { Q: () => n, W: () => a });
            var i = r(53548);
            let n = (0, i.createContext)({
                pushState: () => {},
                replaceState: () => {},
                forward: () => {},
                back: () => {},
                canForward: !1,
                canBack: !1,
                state: null,
                length: 0,
            });
            function a() {
                return (0, i.useContext)(n);
            }
        },
        47294: (e) => {
            e.exports = {
                root: 'StickyHeader_root__s_rPg',
                backdrop: 'StickyHeader_backdrop__fCnOw',
                container: 'StickyHeader_container__8mTBx',
                container_scrolling: 'StickyHeader_container_scrolling__nV9EK',
                plusButton: 'StickyHeader_plusButton__80nx5',
                plusButton_show: 'StickyHeader_plusButton_show__lN22Y',
                children: 'StickyHeader_children__5Jlr1',
            };
        },
        48136: (e) => {
            e.exports = {
                backdrop: 'BrandedPlaylistHeader_backdrop__hLImj',
                title: 'BrandedPlaylistHeader_title__gPU9U',
                title_show: 'BrandedPlaylistHeader_title_show__e4u0h',
                show: 'BrandedPlaylistHeader_show__42bNL',
                title_withOffset: 'BrandedPlaylistHeader_title_withOffset__QppO0',
                root: 'BrandedPlaylistHeader_root__jXK4F',
                root_withChildren: 'BrandedPlaylistHeader_root_withChildren__6BMwV',
                root_sticky: 'BrandedPlaylistHeader_root_sticky__E_n81',
                root_blurWithTitle: 'BrandedPlaylistHeader_root_blurWithTitle__lmykd',
                child: 'BrandedPlaylistHeader_child__35wjg',
                child_show: 'BrandedPlaylistHeader_child_show__Uvbef',
                container: 'BrandedPlaylistHeader_container__s66Ay',
                container_withMultipleChildren: 'BrandedPlaylistHeader_container_withMultipleChildren__76B6E',
                header: 'BrandedPlaylistHeader_header__jdTQJ',
                actions: 'BrandedPlaylistHeader_actions__we7tI',
                leftBlock: 'BrandedPlaylistHeader_leftBlock__iSsfy',
            };
        },
        50320: (e) => {
            e.exports = { root: 'NavigationControls_root__V2A3_' };
        },
        50322: (e) => {
            e.exports = {
                staticItem: 'TextHeader_staticItem__OMNew',
                staticItem_hide: 'TextHeader_staticItem_hide__JtdeC',
                backdrop: 'TextHeader_backdrop__39FkE',
                stickyItem: 'TextHeader_stickyItem__WF2hh',
                container: 'TextHeader_container__I0pVO',
                stickyItem_scrolling: 'TextHeader_stickyItem_scrolling__YPBOL',
            };
        },
        51611: (e, t, r) => {
            'use strict';
            r.d(t, { h: () => l });
            var i = r(53548),
                n = r(4086),
                a = r(41928);
            let l = () => {
                let e = (0, a.N)().get(n.Xc),
                    t = e.getLanguage(),
                    r = e.getDefaultLanguage(),
                    l = e.getDictionary(),
                    s = e.getAvailableLanguages(),
                    o = (0, i.useCallback)(
                        (t) => {
                            e.setLanguage(t);
                        },
                        [t],
                    );
                return (0, i.useMemo)(() => ({ dictionary: l, language: t, defaultLanguage: r, availableLanguages: s, setLanguage: o }), [t, o]);
            };
        },
        55399: (e, t, r) => {
            'use strict';
            r.d(t, { Y: () => i });
            let i = { PLATFORM: 'web', MODE: 'iframe', AUTH_METHOD: 'default', OAUTH_TOKEN: null, SERVICE: 'music', SERVICE_CHANNEL: 'music_web' };
        },
        55956: (e, t, r) => {
            'use strict';
            r.d(t, { V: () => i });
            var i = (function (e) {
                return ((e.WINDOWS = 'Windows'), (e.MACOS = 'MacOS'), (e.LINUX = 'Linux'), e);
            })({});
        },
        60208: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => a });
            var i = r(4086),
                n = r(41928);
            let a = () => (0, n.N)().get(i.SX);
        },
        63807: (e, t, r) => {
            'use strict';
            r.d(t, { B: () => i });
            let i = (0, r(53548).createContext)({
                title: null,
                setTitle: () => {},
                titleElement: null,
                scrollElement: null,
                setTitleElement: () => {},
                child: null,
                setChild: () => {},
                childElement: null,
                setChildElement: () => {},
                isScrolledChild: !1,
                isScrolledTitle: !1,
                isScrolling: !1,
                isHeaderHidden: !1,
            });
        },
        65508: (e) => {
            e.exports = { static: 'CompositeHeader_static__pZdrc', static_hidden: 'CompositeHeader_static_hidden__jHPYh' };
        },
        74773: (e, t, r) => {
            'use strict';
            r.d(t, { G: () => i });
            var i = (function (e) {
                return ((e.IDLE = 'IDLE'), (e.PENDING = 'PENDING'), (e.RESOLVE = 'RESOLVE'), (e.REJECT = 'REJECT'), e);
            })({});
        },
        86462: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => b });
            var i = r(53548),
                n = r(58390),
                a = r(30688),
                l = r(4086),
                s = r(41928),
                o = r(31320),
                d = r(72288),
                c = r(15253),
                u = r(4685),
                _ = r(60208),
                h = r(97956),
                m = r(92192),
                f = r(55399),
                p = r(23703);
            let E = 'NO_VALUE',
                v = (e, t) => (t ? e : ''.concat(e, '_test')),
                N = function () {
                    var e;
                    let t = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
                        { experiments: r } = (0, d.g)(),
                        { pwTools: n } = (0, p.q)(t),
                        a = (0, m.D)(),
                        o = (0, _.D)(),
                        {
                            metrika: { counterEnv: c },
                        } = (0, s.N)().get(l.V4),
                        N = 'production' === o,
                        C = (null == (e = r.getExperiment(h.z.ABTestIds)) ? void 0 : e.group) || '',
                        g = (0, i.useCallback)(
                            (e) => {
                                let { serviceSessionId: t } = e,
                                    { SERVICE: r, SERVICE_CHANNEL: i } = f.Y;
                                null == n ||
                                    n.plusPaymentEvents.frontSessionStart(
                                        { session_id: t, service: r, service_channel: i, external_test_ids: C, external_triggered_test_ids: '' },
                                        (0, u.R)(c),
                                    );
                            },
                            [n, C, c],
                        ),
                        T = (0, i.useCallback)(
                            (e) => {
                                let { serviceSessionId: t, target: r, offersBatchId: i, offersPositionIds: a } = e;
                                null == n || n.plusPaymentEvents.loadOffersResulted({ session_id: t, target: r, offers_batch_id: i, resulted_offer_position_ids: a });
                            },
                            [n],
                        );
                    return {
                        frontSessionStart: g,
                        loadOffersResulted: T,
                        offersShown: (0, i.useCallback)(
                            (e) => {
                                let { serviceSessionId: t, offersBatchId: r, offersPositionId: i, position: l, page: s, place: o } = e;
                                (null == t ? void 0 : t.length) !== 0 &&
                                    (null == n ||
                                        n.plusPaymentEvents.offerShow({
                                            session_id: t,
                                            offers_batch_id: r,
                                            offers_position_id: i,
                                            position: l,
                                            page: v(s || E, N),
                                            place: o || E,
                                            from: E,
                                            url: a,
                                        }));
                            },
                            [n, a, N],
                        ),
                        offersClicked: (0, i.useCallback)(
                            (e) => {
                                let { serviceSessionId: t, offersBatchId: r, offersPositionId: i, page: l, place: s, offerPosition: o } = e;
                                (null == t ? void 0 : t.length) !== 0 &&
                                    (null == n ||
                                        n.plusPaymentEvents.offerClick({
                                            session_id: t,
                                            offers_batch_id: r,
                                            offers_position_id: i,
                                            position: o,
                                            page: v(l || E, N),
                                            place: s || E,
                                            from: E,
                                            url: a,
                                        }));
                            },
                            [n, a, N],
                        ),
                    };
                };
            var C = r(74773),
                g = r(26e3);
            let T = function (e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                        { frontSessionStart: r, loadOffersResulted: n } = N(t),
                        l = (0, a.j)(),
                        s = e.getLoadingState(l.page);
                    ((0, i.useEffect)(() => {
                        s === C.G.RESOLVE && !e.isFrontSessionStartSent && t && (r({ serviceSessionId: e.serviceSessionId }), e.toggleIsFrontSessionStartSentTrue());
                    }, [e, s, e.isFrontSessionStartSent, r, l.page, t]),
                        (0, i.useEffect)(() => {
                            s === C.G.RESOLVE &&
                                !e.getIsLoadOffersResultSent(l.page) &&
                                t &&
                                (n(
                                    ((e, t) => {
                                        var r;
                                        let i = t.page || g.l.NO_VALUE,
                                            { serviceSessionId: n, getOffersPositionIds: a, getOffer: l } = e,
                                            s = a(i),
                                            { target: o = 'music', offersBatchId: d = '' } = l(i, null == (r = t.places) ? void 0 : r[0]) || {};
                                        return { serviceSessionId: n, target: o, offersBatchId: d, offersPositionIds: s };
                                    })(e, l),
                                ),
                                e.toggleIsLoadOffersResultSentTrue(l.page));
                        }, [e, s, e.getIsLoadOffersResultSent, n, l, t]));
                },
                x = function (e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                        r = arguments.length > 2 ? arguments[2] : void 0,
                        n = arguments.length > 3 ? arguments[3] : void 0,
                        o = arguments.length > 4 ? arguments[4] : void 0,
                        { offers: u } = (0, d.g)(),
                        _ = u[e],
                        h = (0, a.j)(),
                        m = (null == _ ? void 0 : _.getIsNeededToLoad(h.page)) && h.shouldFetchOffers,
                        f = (0, s.N)();
                    return (
                        (0, i.useEffect)(() => {
                            if (t && m) {
                                var e, i;
                                let t = f.get(l.vH).get(c.c.BuySubscriptionParams);
                                _.getData({
                                    communicationId: null != (e = null != r ? r : null == t ? void 0 : t.communicationId) ? e : void 0,
                                    campaignId: null != (i = null != n ? n : null == t ? void 0 : t.campaignId) ? i : void 0,
                                    page: h.page,
                                    places: h.places,
                                    widgetServiceName: h.widgetServiceName,
                                });
                            }
                        }, [t, _, r, n, o, _.isNeededToLoad, m, h, f]),
                        T(_, t),
                        _
                    );
                };
            var S = r(18755),
                I = r(662);
            let b = (e) => {
                let { storeName: t, place: r, communicationId: u, campaignId: _, customTarget: h, offerElement: m, isEnabled: f = !0 } = e,
                    p = (0, n.useRouter)(),
                    E = (0, s.N)(),
                    v = (0, a.j)().page,
                    { getIsShimmerVisible: C, getIsShimmerActive: g, getOffer: T, getTarget: b, serviceSessionId: k } = x(t, f, u, _, h),
                    B = b(v, r),
                    {
                        mainText: A,
                        mainTextA11y: w,
                        additionText: O,
                        tariffOffer: P,
                        offerPosition: R = 0,
                        offersBatchId: H = '',
                        offersPositionId: L = '',
                        place: j,
                        oneClickAvailable: y = !1,
                        oneClickDisclaimerText: D,
                        oneClickDisclaimerTextA11y: U,
                        disclaimerText: M,
                        disclaimerTextA11y: V,
                        buttonText: F,
                    } = T(v, r) || {},
                    W = C(v),
                    Y = g(v),
                    { open: G, isOpened: K } = ((e) => {
                        let {
                                target: t,
                                tariffOfferName: r,
                                offersBatchId: n = '',
                                offersPositionIds: a = '',
                                serviceSessionId: l = '',
                                isEnabled: s = !0,
                                isOneClick: o = !1,
                            } = e,
                            {
                                paymentWidgetModal: {
                                    modal: c,
                                    setTarget: u,
                                    setTariffOfferName: _,
                                    setServiceSessionId: h,
                                    setIsSilent: m,
                                    setOffersBatchId: f,
                                    setOffersPositionIds: p,
                                },
                            } = (0, d.g)();
                        return {
                            open: (0, i.useCallback)(() => {
                                s && (u(t), m(o), h(l), f(n), p(a), r && _(r), c.open());
                            }, [_, u, m, h, f, p, o, t, r, n, a, l, c, s]),
                            isOpened: c.isOpened,
                        };
                    })({
                        target: B,
                        serviceSessionId: k,
                        tariffOfferName: null == P ? void 0 : P.name,
                        offersBatchId: H,
                        offersPositionIds: L,
                        isEnabled: f,
                        isOneClick: y,
                    }),
                    { offersShown: z, offersClicked: $ } = N(f),
                    X = (0, i.useCallback)(() => {
                        f && H && z({ serviceSessionId: k, offersBatchId: H, offersPositionId: L, position: R, page: v, place: j });
                    }, [f, z, k, H, L, R, v, j]),
                    q = (0, i.useCallback)(() => {
                        f && H && $({ serviceSessionId: k, offersBatchId: H, offersPositionId: L, page: v, place: j, offerPosition: R });
                    }, [f, $, k, H, L, v, j, R]),
                    J = (0, i.useRef)(!1),
                    Q = (0, i.useRef)(!1),
                    Z = (0, i.useCallback)(() => {
                        ((Q.current = !0), (J.current = !1), H && (X(), (J.current = !0)));
                    }, [H, X]);
                ((0, i.useEffect)(() => {
                    Q.current && H && !J.current && (X(), (J.current = !0));
                }, [H, X]),
                    ((e) => {
                        var t;
                        let { onShow: r, offerElement: n, isEnabled: a = !0 } = e,
                            l = (0, i.useRef)(null),
                            s = (0, i.useRef)(!1),
                            o = (0, i.useRef)(null),
                            d = (0, i.useRef)(!1),
                            c = (0, i.useRef)(null == n ? void 0 : n.isVisible),
                            { element: u, intersectionPropertyId: _, isVisible: h, requireTransition: m } = n || {},
                            f = (0, S.c)(r),
                            p = (0, i.useMemo)(() => (u ? ((l.current = u), [l]) : []), [u]),
                            { isIntersecting: E } = null != (t = (0, I.BL)(p, { preflightCheck: !1 }, !u || !a)[null != _ ? _ : '']) ? t : {};
                        ((0, i.useEffect)(() => {
                            m ? (!0 !== c.current && !0 === h && (d.current = !0), (c.current = h)) : (d.current = !0);
                        }, [h, m, _]),
                            (0, i.useEffect)(() => {
                                if (!m && u && void 0 === E) {
                                    let e = u.getBoundingClientRect();
                                    e.top < window.innerHeight &&
                                        e.bottom > 0 &&
                                        e.left < window.innerWidth &&
                                        e.right > 0 &&
                                        !s.current &&
                                        d.current &&
                                        (f(), (s.current = !0));
                                }
                            }, [u, m, E, _, f]),
                            (0, i.useEffect)(() => {
                                if ((_ && o.current !== _ && ((s.current = !1), (o.current = _)), !_)) return;
                                let e = E && (void 0 === h || h) && !s.current && d.current,
                                    t = !1 === E || (void 0 !== h && !1 === h);
                                e ? (f(), (s.current = !0)) : t && s.current && (s.current = !1);
                            }, [E, h, f, _]));
                    })({ offerElement: m, isEnabled: f, onShow: Z }),
                    ((e) => {
                        let { onClick: t, offerElement: r, isEnabled: n } = e,
                            { element: a } = r || {};
                        (0, i.useEffect)(() => {
                            if (a && n) return (a.addEventListener('click', t), () => a.removeEventListener('click', t));
                        }, [a, t, n]);
                    })({ offerElement: m, isEnabled: f, onClick: q }));
                let ee = (0, i.useCallback)(() => {
                        let e = E.get(l.QG),
                            t = E.get(l.vH);
                        e.authorizationUrl &&
                            (t.set(c.c.Offer, {
                                target: B,
                                serviceSessionId: k,
                                offersBatchId: H,
                                isSilent: !1,
                                offersPositionIds: L,
                                tariffOfferName: null == P ? void 0 : P.name,
                            }),
                            p.push(e.authorizationUrl));
                    }, [E, p, B, k, P, H, L]),
                    et = (0, i.useMemo)(() => {
                        var e, t, r, i;
                        if ((null == P || null == (t = P.plans) || null == (e = t[0]) ? void 0 : e.typename) === o.N.TrialPlan)
                            return null == P || null == (i = P.plans) || null == (r = i[0]) ? void 0 : r.period;
                    }, [P]);
                return (0, i.useMemo)(
                    () => ({
                        mainText: A,
                        mainTextA11y: w,
                        additionText: O,
                        isShimmerVisible: W,
                        isShimmerActive: Y,
                        trialPlanPeriod: et,
                        openPaymentWidgetModal: G,
                        offersShown: X,
                        offersClicked: q,
                        saveOfferAndAuthorize: ee,
                        isPaymentWidgetModalOpened: K,
                        oneClickAvailable: y,
                        oneClickDisclaimerText: D,
                        oneClickDisclaimerTextA11y: U,
                        disclaimerText: M,
                        disclaimerTextA11y: V,
                        buttonText: F,
                    }),
                    [O, K, Y, W, A, w, q, X, y, D, U, M, V, G, ee, et, F],
                );
            };
        },
        91051: (e, t, r) => {
            'use strict';
            r.d(t, { b: () => c });
            var i = r(88800),
                n = r(53548),
                a = r(18755),
                l = r(31006),
                s = r(1952),
                o = r(24767);
            let d = (e) => {
                    let {
                            className: t,
                            mainTextFontSize: r = 'l',
                            mainTextClassName: n,
                            additionTextClassName: d,
                            onClick: c,
                            isShimmerActive: u,
                            isShimmerVisible: _,
                            mainText: h,
                            ariaLabel: m,
                            additionText: f,
                            color: p = 'plus',
                            forwardRef: E,
                            ...v
                        } = e,
                        N = (0, a.c)((e) => {
                            (e.stopPropagation(), e.preventDefault(), null == c || c());
                        });
                    return _
                        ? (0, i.jsx)(s.W, { className: t, isActive: u, radius: 'xxxl' })
                        : (0, i.jsxs)(l.t, {
                              ref: E,
                              className: t,
                              isBlock: !0,
                              color: p,
                              variant: 'default',
                              size: 'l',
                              radius: 'xxxl',
                              onClick: N,
                              'aria-label': m,
                              ...v,
                              children: [
                                  (0, i.jsx)(o.t, { className: n, variant: 'div', size: r, lineClamp: 1, children: h }),
                                  (0, i.jsx)(o.t, { className: d, variant: 'div', size: 'xs', lineClamp: 1, children: f }),
                              ],
                          });
                },
                c = (0, n.forwardRef)((e, t) => (0, i.jsx)(d, { forwardRef: t, ...e }));
        },
        92192: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => a });
            var i = r(53548),
                n = r(58390);
            let a = () => {
                let e = (0, n.usePathname)(),
                    t = (0, n.useSearchParams)();
                return (0, i.useMemo)(() => {
                    let r = t.size > 0 ? '?'.concat(t) : '';
                    return ''.concat(e).concat(r);
                }, [e, t]);
            };
        },
        93020: (e, t, r) => {
            'use strict';
            r.d(t, { z: () => i });
            var i = (function (e) {
                return ((e.MUSIC = 'music'), e);
            })({});
        },
        93317: (e, t, r) => {
            'use strict';
            r.d(t, { Y: () => K, V: () => G });
            var i = r(88800),
                n = r(84961),
                a = r(44450),
                l = r(26e3),
                s = r(40210),
                o = r(65724),
                d = r(53548),
                c = r(17392),
                u = r(18755),
                _ = r(88542),
                h = r(24767),
                m = r(86462),
                f = r(72288),
                p = r(91051),
                E = r(16689),
                v = r(28949),
                N = r.n(v),
                C = r(63807),
                g = r(48136),
                T = r.n(g);
            let x = 'header-block-controls',
                S = (0, n.PA)((e) => {
                    let { showControls: t = !0, ...r } = e,
                        { isScrolledTitle: n, isScrolledChild: a, isScrolling: l, title: s, titleElement: v, child: g, childElement: S } = (0, d.useContext)(C.B),
                        {
                            settings: { isMobile: I, browserInfo: b },
                            user: { hasPlus: k, isAuthorized: B },
                        } = (0, f.g)(),
                        [A, w] = (0, _.d)(),
                        O = !k && !(null == b ? void 0 : b.isTouch),
                        {
                            openPaymentWidgetModal: P,
                            saveOfferAndAuthorize: R,
                            isShimmerActive: H,
                            isShimmerVisible: L,
                            mainText: j,
                            mainTextA11y: y,
                        } = (0, m.D)({ storeName: 'music', isEnabled: !k, offerElement: { element: A, intersectionPropertyId: x, isVisible: n, requireTransition: !0 } }),
                        D = (0, u.c)(() => {
                            var e;
                            null == v || null == (e = v.current) || e.scrollIntoView({ block: 'center', behavior: 'smooth' });
                        }),
                        U = (0, u.c)(() => {
                            var e;
                            null == S || null == (e = S.current) || e.scrollIntoView({ block: 'center', behavior: 'smooth' });
                        }),
                        M = (0, u.c)(() => {
                            if (!B) return void R();
                            P();
                        });
                    return (0, i.jsx)('header', {
                        className: (0, o.$)(T().root, { [T().root_sticky]: l, [T().root_withChildren]: a, [T().root_blurWithTitle]: !n }),
                        'data-test-id': c.S7.BRANDED_PLAYLIST_HEADER,
                        ...r,
                        children: (0, i.jsx)('div', {
                            className: T().header,
                            children: (0, i.jsxs)('div', {
                                className: (0, o.$)(T().container, { [T().container_withMultipleChildren]: (0, d.isValidElement)(g) }),
                                children: [
                                    (0, i.jsx)('div', { className: T().backdrop }),
                                    (0, i.jsxs)('div', {
                                        className: T().leftBlock,
                                        children: [
                                            t && (0, i.jsx)(E.L, { withForwardControl: !I, className: T().actions }),
                                            n &&
                                                (0, i.jsxs)(i.Fragment, {
                                                    children: [
                                                        (0, i.jsx)(h.t, {
                                                            variant: 'div',
                                                            type: 'text',
                                                            className: (0, o.$)(T().title, { [T().title_show]: n, [T().title_withOffset]: t }),
                                                            lineClamp: 1,
                                                            onClick: D,
                                                            title: l && s ? s : '',
                                                            'aria-hidden': !0,
                                                            children: s,
                                                        }),
                                                        O &&
                                                            (0, i.jsx)(p.b, {
                                                                mainText: j,
                                                                ariaLabel: y,
                                                                mainTextFontSize: 'm',
                                                                ref: w,
                                                                onClick: M,
                                                                isShimmerActive: H,
                                                                isShimmerVisible: L,
                                                                className: N().plusButton,
                                                                'data-intersection-property-id': x,
                                                                'data-test-id': c.S7.HEADER_PLUS_BUTTON,
                                                            }),
                                                    ],
                                                }),
                                        ],
                                    }),
                                    (0, d.isValidElement)(g) &&
                                        (0, i.jsx)('div', { onClick: U, className: (0, o.$)(T().child, { [T().child_show]: a }), 'aria-hidden': !0, children: g }),
                                ],
                            }),
                        }),
                    });
                });
            var I = r(47294),
                b = r.n(I);
            let k = 'header-block-controls',
                B = (e) => {
                    let { className: t, children: r, onClick: n, 'aria-hidden': a, 'data-test-id': l } = e,
                        { isScrolling: s } = (0, d.useContext)(C.B),
                        {
                            user: { hasPlus: h, isAuthorized: E },
                            settings: { browserInfo: v },
                        } = (0, f.g)(),
                        g = !h && !(null == v ? void 0 : v.isTouch),
                        [T, x] = (0, _.d)(),
                        {
                            openPaymentWidgetModal: S,
                            saveOfferAndAuthorize: I,
                            isShimmerActive: B,
                            isShimmerVisible: A,
                            mainText: w,
                            mainTextA11y: O,
                        } = (0, m.D)({ storeName: 'music', isEnabled: !h, offerElement: { element: T, intersectionPropertyId: k, isVisible: s, requireTransition: !0 } }),
                        P = (0, u.c)(() => {
                            if (!E) return void I();
                            S();
                        });
                    return (0, i.jsx)('div', {
                        className: b().root,
                        children: (0, i.jsxs)('div', {
                            className: (0, o.$)(b().container, { [b().container_scrolling]: s }, t),
                            onClick: n,
                            'aria-hidden': a,
                            'data-test-id': c.S7.STICKY_HEADER,
                            children: [
                                (0, i.jsx)('div', { className: b().backdrop }),
                                (0, i.jsx)('div', { className: b().children, 'data-test-id': l, children: r }),
                                g &&
                                    (0, i.jsx)(p.b, {
                                        mainText: w,
                                        ariaLabel: O,
                                        mainTextFontSize: 'm',
                                        ref: x,
                                        onClick: P,
                                        isShimmerActive: B,
                                        isShimmerVisible: A,
                                        className: (0, o.$)(N().plusButton, b().plusButton, { [b().plusButton_show]: s }),
                                        'data-intersection-property-id': k,
                                        'data-test-id': c.S7.HEADER_PLUS_BUTTON,
                                    }),
                            ],
                        }),
                    });
                };
            var A = r(65508),
                w = r.n(A);
            let O = (0, n.PA)((e) => {
                let {
                        className: t,
                        children: r,
                        stickyChild: n,
                        isScrolledToTop: a = !0,
                        staticClassName: l,
                        stickyClassName: s,
                        compositeHeaderRef: u,
                        'aria-hidden': _,
                    } = e,
                    { isScrolling: h, scrollElement: m } = (0, d.useContext)(C.B),
                    f = (0, d.useRef)(null),
                    p = (0, d.useCallback)(() => {
                        if (m && a) m.scrollTo({ top: 0, behavior: 'smooth' });
                        else {
                            var e;
                            null == f || null == (e = f.current) || e.scrollIntoView({ block: 'center', behavior: 'smooth' });
                        }
                    }, [f, m, a]);
                return (0, i.jsxs)('header', {
                    className: (0, o.$)(w().root, t),
                    'aria-hidden': _,
                    ref: u,
                    'data-test-id': c.S7.COMPOSITE_HEADER_CONTAINER,
                    children: [
                        (0, i.jsx)('div', { className: (0, o.$)(w().static, { [w().static_hidden]: h }, l), ref: f, 'data-test-id': c.S7.COMPOSITE_HEADER, children: r }),
                        (0, i.jsx)(B, { className: s, onClick: p, 'aria-hidden': !0, 'data-test-id': c.S7.COMPOSITE_STICKY_HEADER, children: n }),
                    ],
                });
            });
            var P = r(37080),
                R = r.n(P);
            let H = 'header-block-controls',
                L = (0, n.PA)((e) => {
                    let { headerRef: t, ...r } = e,
                        { isScrolledTitle: n, isScrolledChild: a, isScrolling: l, title: s, titleElement: v, child: g, childElement: T } = (0, d.useContext)(C.B),
                        {
                            settings: { isMobile: x, browserInfo: S },
                            user: { hasPlus: I, isAuthorized: b },
                        } = (0, f.g)(),
                        [k, B] = (0, _.d)(),
                        A = !I && !(null == S ? void 0 : S.isTouch),
                        {
                            openPaymentWidgetModal: w,
                            saveOfferAndAuthorize: O,
                            isShimmerActive: P,
                            isShimmerVisible: L,
                            mainText: j,
                            mainTextA11y: y,
                        } = (0, m.D)({ storeName: 'music', isEnabled: !I, offerElement: { element: k, intersectionPropertyId: H, isVisible: n, requireTransition: !0 } }),
                        D = (0, u.c)(() => {
                            var e;
                            null == v || null == (e = v.current) || e.scrollIntoView({ block: 'center', behavior: 'smooth' });
                        }),
                        U = (0, u.c)(() => {
                            var e;
                            null == T || null == (e = T.current) || e.scrollIntoView({ block: 'center', behavior: 'smooth' });
                        }),
                        M = (0, u.c)(() => {
                            if (!b) return void O();
                            w();
                        });
                    return (0, i.jsx)('header', {
                        className: (0, o.$)(N().inner, R().root, { [R().root_sticky]: l, [R().root_withChildren]: a }),
                        ref: t,
                        'data-test-id': c.S7.INNER_HEADER,
                        ...r,
                        children: (0, i.jsx)('div', {
                            className: N().header,
                            children: (0, i.jsxs)('div', {
                                className: N().container,
                                children: [
                                    (0, i.jsx)('div', { className: R().backdrop }),
                                    (0, i.jsxs)('div', {
                                        className: N().leftBlock,
                                        children: [
                                            (0, i.jsx)(E.L, { withForwardControl: !x, className: R().actions }),
                                            (0, i.jsx)(h.t, {
                                                variant: 'div',
                                                type: 'text',
                                                className: (0, o.$)(N().title, R().title, { [R().title_show]: n }),
                                                lineClamp: 1,
                                                onClick: D,
                                                title: l && s ? s : '',
                                                'aria-hidden': !0,
                                                children: s,
                                            }),
                                            A &&
                                                (0, i.jsx)(p.b, {
                                                    mainText: j,
                                                    ariaLabel: y,
                                                    mainTextFontSize: 'm',
                                                    ref: B,
                                                    onClick: M,
                                                    isShimmerActive: P,
                                                    isShimmerVisible: L,
                                                    className: (0, o.$)(N().plusButton, R().plusButton, { [R().plusButton_show]: n }),
                                                    'data-intersection-property-id': H,
                                                    'data-test-id': c.S7.HEADER_PLUS_BUTTON,
                                                }),
                                        ],
                                    }),
                                    (0, i.jsx)('div', { onClick: U, className: (0, o.$)(R().child, { [R().child_show]: a }), 'aria-hidden': !0, children: g }),
                                ],
                            }),
                        }),
                    });
                });
            var j = r(10312),
                y = r.n(j);
            let D = 'header-block-controls',
                U = (e) => {
                    let { style: t } = e,
                        { isScrolling: r, title: n, titleElement: a, isScrolledTitle: l } = (0, d.useContext)(C.B),
                        {
                            user: { hasPlus: s, isAuthorized: E },
                            settings: { browserInfo: v },
                        } = (0, f.g)(),
                        g = !s && !(null == v ? void 0 : v.isTouch),
                        [T, x] = (0, _.d)(),
                        {
                            openPaymentWidgetModal: S,
                            saveOfferAndAuthorize: I,
                            isShimmerActive: b,
                            isShimmerVisible: k,
                            mainText: B,
                            mainTextA11y: A,
                        } = (0, m.D)({ storeName: 'music', isEnabled: !s, offerElement: { element: T, intersectionPropertyId: D, isVisible: l, requireTransition: !0 } }),
                        w = (0, u.c)(() => {
                            var e;
                            null == a || null == (e = a.current) || e.scrollIntoView({ block: 'center', behavior: 'smooth' });
                        }),
                        O = (0, u.c)(() => {
                            if (!E) return void I();
                            S();
                        });
                    return (0, i.jsx)('header', {
                        className: (0, o.$)(N().inner, y().root, { [y().root_visible]: l }),
                        style: t,
                        'data-test-id': c.S7.PROMO_LANDING_HEADER,
                        children: (0, i.jsx)('div', {
                            className: N().header,
                            children: (0, i.jsxs)('div', {
                                className: (0, o.$)(N().container, y().container),
                                children: [
                                    (0, i.jsx)('div', { className: y().backdrop }),
                                    (0, i.jsxs)('div', {
                                        className: N().leftBlock,
                                        children: [
                                            (0, i.jsx)(h.t, {
                                                variant: 'div',
                                                type: 'text',
                                                className: (0, o.$)(N().title, y().title),
                                                lineClamp: 1,
                                                onClick: w,
                                                title: r && n ? n : '',
                                                'aria-hidden': !0,
                                                children: n,
                                            }),
                                            g &&
                                                (0, i.jsx)(p.b, {
                                                    mainText: B,
                                                    ariaLabel: A,
                                                    mainTextFontSize: 'm',
                                                    ref: x,
                                                    onClick: O,
                                                    isShimmerActive: b,
                                                    isShimmerVisible: k,
                                                    className: N().plusButton,
                                                    'data-intersection-property-id': D,
                                                    'data-test-id': c.S7.HEADER_PLUS_BUTTON,
                                                }),
                                        ],
                                    }),
                                ],
                            }),
                        }),
                    });
                };
            var M = r(97674),
                V = r(50322),
                F = r.n(V);
            let W = 'header-block-controls',
                Y = (0, n.PA)((e) => {
                    let { className: t, children: r, showControls: n = !0, withForwardControl: a = !0, withBackwardControl: l = !0, disableStickyVariant: s = !1 } = e,
                        { isScrolling: h, title: v, scrollElement: g, isHeaderHidden: T } = (0, d.useContext)(C.B),
                        x = (0, d.useRef)(null),
                        [S, I] = (0, _.d)(),
                        {
                            user: { hasPlus: b, isAuthorized: k },
                            settings: { browserInfo: B },
                        } = (0, f.g)(),
                        A = !b && !(null == B ? void 0 : B.isTouch),
                        {
                            openPaymentWidgetModal: w,
                            saveOfferAndAuthorize: O,
                            isShimmerActive: P,
                            isShimmerVisible: R,
                            mainText: H,
                            mainTextA11y: L,
                        } = (0, m.D)({ storeName: 'music', isEnabled: !b, offerElement: { element: S, intersectionPropertyId: W, isVisible: h, requireTransition: !0 } }),
                        j = (0, u.c)(() => {
                            if (g) g.scrollTo({ top: 0, behavior: 'smooth' });
                            else {
                                var e;
                                null == x || null == (e = x.current) || e.scrollIntoView({ block: 'center', behavior: 'smooth' });
                            }
                        }),
                        y = (0, d.useMemo)(() => (0, i.jsx)(M.t, { variant: 'h2', weight: 'bold', size: 's', lineClamp: 1, children: v }), [v]),
                        D = n && (a || l),
                        U = (0, u.c)(() => {
                            if (!k) return void O();
                            w();
                        });
                    return (0, i.jsxs)('header', {
                        className: (0, o.$)(F().root, t),
                        'data-test-id': c.S7.TEXT_HEADER_CONTAINER,
                        children: [
                            (0, i.jsxs)('div', {
                                className: (0, o.$)(F().staticItem, { [F().staticItem_hide]: h || T }),
                                ref: x,
                                'data-test-id': c.S7.TEXT_HEADER,
                                children: [D && (0, i.jsx)(E.L, { withForwardControl: a, withBackwardControl: l }), r],
                            }),
                            !s &&
                                (0, i.jsxs)('div', {
                                    className: (0, o.$)(F().stickyItem, { [F().stickyItem_scrolling]: h }),
                                    onClick: j,
                                    'aria-hidden': !0,
                                    'data-test-id': c.S7.TEXT_STICKY_HEADER,
                                    children: [
                                        (0, i.jsx)('div', { className: F().backdrop }),
                                        (0, i.jsxs)('div', {
                                            className: F().container,
                                            children: [D && (0, i.jsx)(E.L, { withForwardControl: a, withBackwardControl: l, shouldFocusOnMount: !1 }), y],
                                        }),
                                        A &&
                                            (0, i.jsx)(p.b, {
                                                mainText: H,
                                                ariaLabel: L,
                                                mainTextFontSize: 'm',
                                                ref: I,
                                                onClick: U,
                                                isShimmerActive: P,
                                                isShimmerVisible: R,
                                                className: N().plusButton,
                                                'data-intersection-property-id': W,
                                                'data-test-id': c.S7.HEADER_PLUS_BUTTON,
                                            }),
                                    ],
                                }),
                        ],
                    });
                });
            var G = (function (e) {
                return (
                    (e.INNER = 'INNER'),
                    (e.TEXT = 'TEXT'),
                    (e.COMPOSITE = 'COMPOSITE'),
                    (e.PROMO_LANDING = 'PROMO_LANDING'),
                    (e.BRANDED_PLAYLIST = 'BRANDED_PLAYLIST'),
                    (e.STICKY = 'STICKY'),
                    e
                );
            })({});
            let K = (0, n.PA)((e) => {
                let {
                    variant: t = 'INNER',
                    style: r,
                    children: n,
                    showControls: o,
                    withBackwardControl: d,
                    withForwardControl: c,
                    className: u = '',
                    stickyChild: _,
                    staticClassName: h,
                    stickyClassName: m,
                    innerHeaderRef: f,
                    compositeHeaderRef: p,
                    disableStickyVariant: E,
                    ...v
                } = e;
                switch (t) {
                    case 'INNER':
                        return (0, i.jsx)(a.r, { page: l.l.HEADER, places: [s.R.BUTTON], children: (0, i.jsx)(L, { headerRef: f, style: r }) });
                    case 'TEXT':
                        return (0, i.jsx)(a.r, {
                            page: l.l.HEADER,
                            places: [s.R.BUTTON],
                            children: (0, i.jsx)(Y, { showControls: o, withBackwardControl: d, withForwardControl: c, disableStickyVariant: E, children: n }),
                        });
                    case 'COMPOSITE':
                        return (0, i.jsx)(a.r, {
                            page: l.l.HEADER,
                            places: [s.R.BUTTON],
                            children: (0, i.jsx)(O, { className: u, stickyChild: _, staticClassName: h, stickyClassName: m, compositeHeaderRef: p, ...v, children: n }),
                        });
                    case 'PROMO_LANDING':
                        return (0, i.jsx)(a.r, { page: l.l.HEADER, places: [s.R.BUTTON], children: (0, i.jsx)(U, { style: r }) });
                    case 'BRANDED_PLAYLIST':
                        return (0, i.jsx)(a.r, { page: l.l.HEADER, places: [s.R.BUTTON], children: (0, i.jsx)(S, { showControls: o, children: n }) });
                    case 'STICKY':
                        return (0, i.jsx)('header', {
                            className: u,
                            children: (0, i.jsx)(a.r, { page: l.l.HEADER, places: [s.R.BUTTON], children: (0, i.jsx)(B, { className: m, ...v, children: _ }) }),
                        });
                }
            });
        },
    },
]);

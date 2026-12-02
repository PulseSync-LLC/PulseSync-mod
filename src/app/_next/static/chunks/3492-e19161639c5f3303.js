(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3492],
    {
        1344: (e, t, r) => {
            'use strict';
            r.d(t, { Z: () => s });
            let n = [
                    { queryKey: 'utm_campaign', resultKey: 'utmCampaign' },
                    { queryKey: 'utm_medium', resultKey: 'utmMedium' },
                    { queryKey: 'utm_source', resultKey: 'utmSource' },
                    { queryKey: 'utm_term', resultKey: 'utmTerm' },
                    { queryKey: 'yclid', resultKey: 'yclid' },
                ],
                s = (e) =>
                    n.reduce((t, r) => {
                        let { queryKey: n, resultKey: s } = r;
                        return ('string' == typeof e[n] && (t[s] = e[n]), t);
                    }, {});
        },
        4370: (e, t, r) => {
            'use strict';
            r.d(t, { Z: () => s });
            var n = r(67174);
            let s = {
                main: (0, n.u)('/'),
                chart: (0, n.u)('/chart'),
                chartPodcasts: (0, n.u)('/chart/podcasts'),
                collection: (0, n.u)('/collection'),
                collectionAlbums: (0, n.u)('/collection/albums'),
                collectionArtists: (0, n.u)('/collection/artists'),
                collectionClips: (0, n.u)('/collection/clips'),
                collectionDislikes: (0, n.u)('/collection/dislikes'),
                collectionKids: (0, n.u)('/collection/kids'),
                collectionKidsAlbums: (0, n.u)('/collection/kids/albums'),
                collectionKidsPlaylists: (0, n.u)('/collection/kids/playlists'),
                collectionKidsTracks: (0, n.u)('/collection/kids/tracks'),
                collectionNonMusic: (0, n.u)('/collection/non-music'),
                collectionNonMusicLiked: (0, n.u)('/collection/non-music/liked'),
                collectionVibeRooms: (0, n.u)('/collection/multivibes'),
                collectionVibes: (0, n.u)('/collection/vibes'),
                collectionPlaylists: (0, n.u)('/collection/playlists'),
                collectionPlaylistsCreated: (0, n.u)('/collection/playlists/created'),
                collectionPlaylistsLiked: (0, n.u)('/collection/playlists/liked'),
                collectionShelf: (0, n.u)('/collection/shelf'),
                collectionShelfLiked: (0, n.u)('/collection/shelf/liked'),
                collectionShelfNewEpisodes: (0, n.u)('/collection/shelf/new-episodes'),
                collectionShelfRecentlyPlayed: (0, n.u)('/collection/shelf/recently-played'),
                concerts: (0, n.u)('/concerts'),
                kids: (0, n.u)('/kids'),
                mixes: (0, n.u)('/mixes'),
                musicHistory: (0, n.u)('/music-history'),
                muzmarket: (0, n.u)('/muzmarket'),
                mymusic: (0, n.u)('/mymusic'),
                mymusicDownloadsTracks: (0, n.u)('/mymusic/downloads/tracks'),
                multivibe: (0, n.u)('/multivibe'),
                nonMusic: (0, n.u)('/non-music'),
                pay: (0, n.u)('/pay'),
                userSlides: (0, n.u)('/slides/user'),
                search: (0, n.u)('/search'),
                searchHistory: (0, n.u)('/search/history'),
                settings: (0, n.u)('/settings'),
                video: (0, n.u)('/video'),
            };
        },
        4765: (e, t, r) => {
            'use strict';
            r.d(t, { O: () => n });
            var n = (function (e) {
                return ((e.LIKED = '1'), (e.DISLIKED = '0'), e);
            })({});
        },
        7628: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => S });
            var n = r(88800),
                s = r(74648),
                i = r(58390),
                o = r(17392),
                a = r(29993),
                l = r(96817),
                c = r(29504),
                u = r(99890),
                d = r(4086),
                _ = r(41928);
            let S = (e) => {
                let { size: t = 'm', variant: r = 'default', color: S = 'primary', withRipple: T = !0, buttonText: p, isBlock: E, key: m, className: I } = e,
                    f = (0, i.useRouter)(),
                    A = (0, _.N)().get(d.QG),
                    g = (0, a.c)(() => {
                        A.authorizationUrl && ((0, u.uV)({ stage: 'attempt-start', trigger: 'user' }), f.push(A.authorizationUrl));
                    });
                return (0, n.jsx)(
                    l.$,
                    {
                        onClick: g,
                        className: I,
                        isBlock: E,
                        color: S,
                        variant: r,
                        size: t,
                        radius: 'xxxl',
                        withRipple: T,
                        'data-test-id': o.S7.UNAUTHORIZED_BUTTON,
                        children: p || (0, n.jsx)(c.HL, { variant: 'div', size: 'l', lineClamp: 1, children: (0, n.jsx)(s.A, { id: 'authorization.enter-button' }) }),
                    },
                    m,
                );
            };
        },
        8438: (e, t, r) => {
            'use strict';
            r.d(t, { y: () => o });
            var n = r(30282),
                s = r(12149),
                i = r(44702);
            let o = () => ''.concat(n.sK.DESKTOP).concat((0, i.$)((0, s.u)()));
        },
        8655: (e, t, r) => {
            'use strict';
            r.d(t, { S: () => n });
            var n = (function (e) {
                return ((e.Dark = 'dark'), (e.Light = 'light'), e);
            })({});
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
        9630: (e, t, r) => {
            'use strict';
            r.d(t, { G: () => s, e: () => i });
            var n = r(53548);
            let s = (0, n.createContext)(null);
            function i() {
                return (0, n.useContext)(s);
            }
        },
        12149: (e, t, r) => {
            'use strict';
            function n() {
                var e;
                return null == (e = window.musicDesktop) ? void 0 : e.runtime.platform;
            }
            r.d(t, { u: () => n });
        },
        15947: (e, t, r) => {
            'use strict';
            r.d(t, { U: () => a });
            var n = r(35412),
                s = r(28166),
                i = r(97261);
            let o = [n.cy.HTTP, n.cy.HTTPS, n.cy.MAILTO, n.cy.TEL, s.Lz],
                a = (e, t, r) => {
                    let a;
                    try {
                        a = new URL(t);
                    } catch (e) {
                        return null;
                    }
                    let l = (0, n.Rj)(e, { allowedProtocols: new Set([...o, a.protocol]), baseUrl: a.href });
                    return l.isAllowed
                        ? l.url.protocol === s.Lz
                            ? { type: i.I.DEEPLINK, href: e }
                            : '_blank' !== r && ((e, t) => e.protocol === t.protocol && e.hostname === t.hostname && e.port === t.port)(l.url, a)
                              ? { type: i.I.INTERNAL, href: e }
                              : { type: i.I.EXTERNAL, href: e }
                        : null;
                };
        },
        20585: (e, t, r) => {
            'use strict';
            r.d(t, { V: () => n });
            var n = (function (e) {
                return ((e.TRAILER = 'TRAILER'), (e.ADVERT = 'ADVERT'), (e.CLIP = 'CLIP'), (e.PROMO_LANDING = 'PROMO_LANDING'), e);
            })({});
        },
        28166: (e, t, r) => {
            'use strict';
            r.d(t, { Lz: () => n, ov: () => s });
            let n = ''.concat('yandexmusic', ':'),
                s = ''.concat(n, '//');
        },
        34303: (e, t, r) => {
            'use strict';
            r.d(t, { K: () => n });
            var n = (function (e) {
                return (
                    (e.TAB = 'tab'),
                    (e.URL = 'url'),
                    (e.ACTIVE_TAB = 'activeTab'),
                    (e.BLOCK = 'block'),
                    (e.IDS = 'ids'),
                    (e.ACTIVE_INDEX = 'activeIndex'),
                    (e.SORT = 'sort'),
                    (e.OPEN_TRAILER = 'openTrailer'),
                    (e.DEEPLINK = 'deeplink'),
                    (e.SEEDS = 'seeds'),
                    (e.STATION_ID = 'stationId'),
                    (e.OPEN_PLAYER = 'openPlayer'),
                    (e.SCREEN = 'screen'),
                    (e.CLID = 'clid'),
                    (e.UTM_SOURCE = 'utm_source'),
                    (e.YCLID = 'yclid'),
                    (e.UTM_CAMPAIGN = 'utm_campaign'),
                    (e.UTM_MEDIUM = 'utm_medium'),
                    (e.REF_ID = 'ref_id'),
                    (e.LUMEN_AWAKE_PARAM = 'shouldAwakeLumen'),
                    (e.BEST_PLAY = 'bestPlay'),
                    (e.TEXT = 'text'),
                    e
                );
            })({});
        },
        38860: (e, t, r) => {
            'use strict';
            r.d(t, { z: () => i });
            var n = r(53548),
                s = r(41168);
            let i = () => (0, n.useContext)(s.P);
        },
        41168: (e, t, r) => {
            'use strict';
            r.d(t, { P: () => n });
            let n = (0, r(53548).createContext)(null);
        },
        41731: (e, t, r) => {
            'use strict';
            r.d(t, { d: () => i, n: () => s });
            var n = r(53548);
            let s = (0, n.createContext)({ isVisible: !1 }),
                i = () => (0, n.useContext)(s);
        },
        44230: (e, t, r) => {
            'use strict';
            r.d(t, { M: () => s, g: () => i });
            var n = r(53548);
            let s = (0, n.createContext)({
                    contentRef: null,
                    defaultLayoutRef: null,
                    contentRootRef: null,
                    contentScrollRef: null,
                    sideBannerRef: null,
                    playlistStickyFiltersRef: null,
                    playlistStaticFiltersRef: null,
                    compositePlayerBarRef: null,
                    paywallRef: null,
                    setDefaultLayoutRef: () => {},
                    setContentRef: () => {},
                    setContentRootRef: () => {},
                    setSideBannerRef: () => {},
                    setContentScrollRef: () => {},
                    setPlaylistStickyFiltersRef: () => {},
                    setPlaylistStaticFiltersRef: () => {},
                    setCompositePlayerBarRef: () => {},
                    setPaywallRef: () => {},
                }),
                i = () => (0, n.useContext)(s);
        },
        44349: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { R: () => n }),
                (function (e) {
                    ((e.Music = 'music'),
                        (e.DownloadedMusic = 'downloadedMusic'),
                        (e.VibeTrack = 'vibeTrack'),
                        (e.Generative = 'generative'),
                        (e.Unknown = 'unknown'),
                        (e.SmartPreview = 'smartPreview'),
                        (e.Clip = 'clip'),
                        (e.Radio = 'fm_radio'));
                })(n || (n = {})));
        },
        44702: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => s });
            var n = r(55956);
            let s = (e) => {
                switch (e) {
                    case 'win32':
                        return n.V.WINDOWS;
                    case 'darwin':
                        return n.V.MACOS;
                    case 'linux':
                        return n.V.LINUX;
                }
                return null;
            };
        },
        46079: (e, t, r) => {
            'use strict';
            r.d(t, { j: () => n });
            let n = (0, r(53548).createContext)({ isPrefetchDisabled: !0, isPrefetchOnHover: !1 });
        },
        46777: (e, t, r) => {
            'use strict';
            r.d(t, { J: () => o });
            var n = r(55482),
                s = r(53548),
                i = r(46422);
            let o = (e) => {
                let t = (0, i.W)(),
                    r = (0, s.useMemo)(
                        () =>
                            (0, n.A)(() => {
                                if (e && !t.canBack) return void t.replaceState({ href: e });
                                null == t || t.back();
                            }, 200),
                        [t, e],
                    ),
                    o = (0, s.useMemo)(
                        () =>
                            (0, n.A)(() => {
                                null == t || t.forward();
                            }, 200),
                        [t],
                    );
                return { canBack: !!e || t.canBack, canForward: t.canForward, moveBack: r, moveForward: o };
            };
        },
        49397: (e) => {
            e.exports = { root: 'BaseNotificationError_root__FfGUZ', message: 'BaseNotificationError_message___W_xy' };
        },
        50320: (e) => {
            e.exports = { root: 'NavigationControls_root__V2A3_' };
        },
        50355: (e, t, r) => {
            'use strict';
            r.d(t, { z: () => n });
            var n = (function (e) {
                return ((e.USER = 'user'), (e.ARTIST = 'artist'), (e.PODCAST = 'podcast'), (e.SPECIAL = 'special'), (e.KIDS = 'kids'), e);
            })({});
        },
        50408: (e, t, r) => {
            'use strict';
            r.d(t, { d: () => l });
            var n,
                s = r(53548),
                i = {
                    810: (e) => {
                        e.exports = n || (n = r.t(s, 2));
                    },
                },
                o = {},
                a = {};
            ((() => {
                (Object.defineProperty(a, '__esModule', { value: !0 }), (a.useForceUpdateRef = void 0));
                let e = (function e(t) {
                    var r = o[t];
                    if (void 0 !== r) return r.exports;
                    var n = (o[t] = { exports: {} });
                    return (i[t](n, n.exports, e), n.exports);
                })(810);
                a.useForceUpdateRef = () => {
                    let [t, r] = (0, e.useState)(null);
                    return [
                        t,
                        (0, e.useCallback)((e) => {
                            r((t) => (t !== e ? e : t));
                        }, []),
                    ];
                };
            })(),
                a.__esModule);
            var l = a.useForceUpdateRef;
        },
        55956: (e, t, r) => {
            'use strict';
            r.d(t, { V: () => n });
            var n = (function (e) {
                return ((e.WINDOWS = 'Windows'), (e.MACOS = 'MacOS'), (e.LINUX = 'Linux'), e);
            })({});
        },
        56248: (e, t, r) => {
            'use strict';
            r.d(t, { L: () => p });
            var n = r(88800),
                s = r(65724),
                i = r(84961),
                o = r(53548),
                a = r(50987),
                l = r(17392),
                c = r(29993),
                u = r(96817),
                d = r(52300),
                _ = r(46777),
                S = r(50320),
                T = r.n(S);
            let p = (0, i.PA)((e) => {
                let {
                        withBackwardControl: t = !0,
                        withForwardControl: r = !0,
                        shouldFocusOnMount: i = !0,
                        className: S,
                        withBackwardFallback: p,
                        buttonSize: E = 'xxs',
                        onBackwardClick: m,
                    } = e,
                    { formatMessage: I } = (0, a.A)(),
                    { canBack: f, canForward: A, moveBack: g, moveForward: R } = (0, _.J)(p),
                    y = (0, o.useRef)(null),
                    L = (0, c.c)((e) => {
                        if ((e.stopPropagation(), m)) return void m();
                        g();
                    }),
                    v = (0, c.c)((e) => {
                        (e.stopPropagation(), R());
                    });
                return (
                    (0, o.useEffect)(() => {
                        i && y.current && f && y.current.focus();
                    }, [f]),
                    (0, n.jsxs)('div', {
                        className: (0, s.$)(T().root, S),
                        'data-test-id': l.Kq.navigation.NAVIGATION_CONTROLS,
                        children: [
                            t &&
                                (0, n.jsx)(u.$, {
                                    ref: y,
                                    'aria-label': I({ id: 'navigation.go-back' }),
                                    radius: 'round',
                                    disabled: !f,
                                    size: E,
                                    icon: (0, n.jsx)(d.I, { size: 'xxs', variant: 'arrowLeft' }),
                                    onClick: L,
                                    'data-test-id': l.Kq.navigation.NAVIGATION_BACKWARD_BUTTON,
                                }),
                            r &&
                                (0, n.jsx)(u.$, {
                                    'aria-label': I({ id: 'navigation.go-forward' }),
                                    radius: 'round',
                                    disabled: !A,
                                    size: E,
                                    icon: (0, n.jsx)(d.I, { size: 'xxs', variant: 'arrowRight' }),
                                    onClick: v,
                                    'data-test-id': l.Kq.navigation.NAVIGATION_FORWARD_BUTTON,
                                }),
                        ],
                    })
                );
            });
        },
        57448: (e, t, r) => {
            'use strict';
            r.d(t, { f: () => i });
            var n = r(4086),
                s = r(41928);
            let i = () => {
                let e = (0, s.N)(),
                    t = e.get(n.$I),
                    r = e.get(n.EN),
                    i = e.get(n.N1),
                    o = e.get(n._1),
                    a = e.get(n.V3),
                    l = e.get(n.Lb),
                    c = e.get(n.wK),
                    u = e.get(n.tz),
                    d = e.get(n.$8),
                    _ = e.get(n.Oo),
                    S = e.get(n.X4),
                    T = e.get(n.O9),
                    p = e.get(n.E),
                    E = e.get(n.wH),
                    m = e.get(n.ok),
                    I = e.get(n.X8),
                    f = e.get(n.yq),
                    A = e.get(n.NN),
                    g = e.get(n.qN),
                    R = e.get(n.ro),
                    y = e.get(n.nM),
                    L = e.get(n.Ut),
                    v = e.get(n.K1),
                    N = e.get(n.eu),
                    O = e.get(n.SD),
                    b = e.get(n.aE),
                    x = e.get(n.ki),
                    C = e.get(n.c9),
                    h = e.get(n.en),
                    k = e.get(n.jQ),
                    P = e.get(n.cZ),
                    M = e.get(n.Zl),
                    D = e.get(n.CN),
                    U = e.get(n.P1),
                    w = e.get(n.zj),
                    j = e.get(n.re),
                    K = e.get(n.JM),
                    B = e.get(n.Lk),
                    W = e.get(n.$$),
                    V = e.get(n.sv),
                    G = e.get(n.gd),
                    F = e.get(n.Ez),
                    H = e.get(n.u2),
                    Y = e.get(n.TD),
                    z = e.get(n.dh),
                    $ = e.get(n.LC),
                    X = e.get(n.PL),
                    Z = e.get(n.DT);
                return {
                    accountResource: t,
                    afterTrackResource: r,
                    disclaimersResource: i,
                    usersResource: o,
                    landingResource: a,
                    landing3Resource: l,
                    landingBlocksResource: c,
                    albumResource: u,
                    libraryResource: d,
                    tracksResource: _,
                    topResource: S,
                    artistsResource: T,
                    slidesResource: p,
                    redAlertResource: E,
                    rotorResource: m,
                    waveResource: I,
                    searchResource: f,
                    searchPlaylistResource: A,
                    playlistResource: g,
                    playlistsResource: R,
                    pinResource: y,
                    metatagsResource: L,
                    tagResource: v,
                    feedResource: N,
                    wizard3Resource: O,
                    pinsResource: b,
                    musicHistoryResource: x,
                    dynamicPagesResource: C,
                    chartResource: h,
                    clipsResource: k,
                    lyricViewsResource: P,
                    nonMusicResource: M,
                    donationResource: D,
                    loaderResource: U,
                    lumenResource: w,
                    prefixlessResource: j,
                    streamsResource: K,
                    filtersResource: B,
                    ugcResource: W,
                    collectionResource: V,
                    adsResource: G,
                    personalResource: F,
                    familyResource: H,
                    childrenLandingResource: Y,
                    promoResource: z,
                    telemetryResource: $,
                    labelsResource: X,
                    concertsResource: Z,
                    wordsResource: e.get(n.dA),
                    wheelResource: e.get(n.$Y),
                };
            };
        },
        59758: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { b: () => n }),
                (function (e) {
                    ((e.Album = 'album'), (e.Artist = 'artist'), (e.Playlist = 'playlist'), (e.Radio = 'fm_radio'), (e.Other = 'other'), (e.Search = 'search'));
                })(n || (n = {})));
        },
        60932: (e) => {
            e.exports = {
                icon: 'MainSuspenseLoader_icon__MceTD',
                'animate-pop': 'MainSuspenseLoader_animate-pop__vkpff',
                heartbeat: 'MainSuspenseLoader_heartbeat__6RDpM',
            };
        },
        64150: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { x: () => n }),
                (function (e) {
                    ((e.TEXT = 'TEXT'),
                        (e.TEXT_FACT = 'TEXT_FACT'),
                        (e.STATS = 'STATS'),
                        (e.STATS_STORIES = 'STATS_STORIES'),
                        (e.CHART = 'CHART'),
                        (e.CHART_FAVORITES = 'CHART_FAVORITES'),
                        (e.SINGLE_ENTITY = 'SINGLE_ENTITY'),
                        (e.FULLSCREEN_ENTITY_STORIES = 'FULLSCREEN_ENTITY_STORIES'),
                        (e.ARTISTS = 'ARTISTS'),
                        (e.CHART_ARTIST = 'CHART_ARTIST'),
                        (e.TEXT_EXTENDED = 'TEXT_EXTENDED'),
                        (e.THEN_NOW_COMPARISON = 'THEN_NOW_COMPARISON'),
                        (e.PAY_CARD = 'PAY_CARD'),
                        (e.CAROUSEL = 'CAROUSEL'),
                        (e.COLLAGE = 'COLLAGE'),
                        (e.COLLAGE_STORIES = 'COLLAGE_STORIES'),
                        (e.LINEUP = 'LINEUP'),
                        (e.LUMEN = 'LUMEN'),
                        (e.COMPOSITE_CONTENT_STORIES = 'COMPOSITE_CONTENT_STORIES'),
                        (e.FLAGS_STORIES = 'FLAGS_STORIES'));
                })(n || (n = {})));
        },
        64284: (e, t, r) => {
            'use strict';
            r.d(t, { U: () => n });
            var n = (function (e) {
                return (
                    (e.TRACK = 'track'),
                    (e.TRACK_LIST = 'track_list'),
                    (e.ALBUM = 'album'),
                    (e.PLAYLIST = 'playlist'),
                    (e.ARTIST = 'artist'),
                    (e.RUP = 'rup'),
                    (e.MAIN = 'main'),
                    (e.RADIO = 'radio'),
                    (e.DISCOGRAPHY = 'discography'),
                    (e.CAROUSEL = 'carousel'),
                    (e.ALBUMS = 'albums'),
                    (e.COMPILATIONS = 'compilations'),
                    (e.PLAYLISTS = 'playlists'),
                    (e.ARTISTS = 'artists'),
                    (e.CLIPS = 'clips'),
                    (e.BLOCK = 'block'),
                    (e.DISCOVERY = 'discovery'),
                    (e.SIMILAR = 'similar'),
                    (e.SEARCH = 'search'),
                    (e.HISTORY = 'history'),
                    (e.DEFAULT = 'default'),
                    (e.PODCAST = 'podcast'),
                    (e.AUDIOBOOK = 'audiobook'),
                    (e.FILTERED = 'filtered'),
                    (e.SUGGESTED = 'suggested'),
                    (e.TRAILER = 'trailer'),
                    (e.DONATY = 'donaty'),
                    (e.BEST_RESULTS = 'best_results'),
                    (e.OPEN_BEST_RESULTS = 'open_best_results'),
                    (e.WHEEL = 'wheel'),
                    (e.Q2V = 'q2v'),
                    (e.VIBE_CONTEXT_MENU = 'context_share'),
                    (e.SHARED_VIBE = 'shared_wave'),
                    (e.WAVE_FOR_TWO = 'wave_for_two'),
                    (e.LIKED_WAVES = 'liked_waves'),
                    (e.BUY_SUBSCRIPTION_BUTTON = 'buy_subscription_button'),
                    e
                );
            })({});
        },
        65453: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => c });
            var n,
                s = r(53548),
                i = {
                    5881: (e, t, r) => {
                        function n() {
                            for (var e, t, r = 0, n = ''; r < arguments.length;)
                                (e = arguments[r++]) &&
                                    (t = (function e(t) {
                                        var r,
                                            n,
                                            s = '';
                                        if ('string' == typeof t || 'number' == typeof t) s += t;
                                        else if ('object' == typeof t)
                                            if (Array.isArray(t)) for (r = 0; r < t.length; r++) t[r] && (n = e(t[r])) && (s && (s += ' '), (s += n));
                                            else for (r in t) t[r] && (s && (s += ' '), (s += r));
                                        return s;
                                    })(e)) &&
                                    (n && (n += ' '), (n += t));
                            return n;
                        }
                        (r.r(t), r.d(t, { clsx: () => n, default: () => s }));
                        let s = n;
                    },
                    7354: (e, t, r) => {
                        (r.r(t), r.d(t, { default: () => n }));
                        let n = {
                            root: 'buOTZq_TKQOVyjMLrXvB',
                            block: 'BSPmaubc8UL2KHOMLV4A',
                            iconContainer: 'VUb2BxfgkGQhG1RDQGwF',
                            iconOnly: 'WhDaA5aAfZSjxalYb_Ex',
                            flexIcon: 'vIGeuYz4Cf60Cnuq3WKA',
                            icon_position_left: 'GoUQfg7mJlSkcbAZ28Rj',
                            icon_position_right: 'TXa2RKc_Hf0QPdmUDMwI',
                        };
                    },
                    9097: (e, t) => {
                        var r = Symbol.for('react.transitional.element');
                        function n(e, t, n) {
                            var s = null;
                            if ((void 0 !== n && (s = '' + n), void 0 !== t.key && (s = '' + t.key), 'key' in t))
                                for (var i in ((n = {}), t)) 'key' !== i && (n[i] = t[i]);
                            else n = t;
                            return { $$typeof: r, type: e, key: s, ref: void 0 !== (t = n.ref) ? t : null, props: n };
                        }
                        ((t.Fragment = Symbol.for('react.fragment')), (t.jsx = n), (t.jsxs = n));
                    },
                    4377: (e, t, r) => {
                        e.exports = r(9097);
                    },
                    3616: function (e, t, r) {
                        var n =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Link = void 0));
                        let s = r(4377),
                            i = r(810),
                            o = r(5881),
                            a = n(r(7354)),
                            l = (e) => {
                                let {
                                        component: t = (0, s.jsx)('a', {}),
                                        block: r,
                                        target: n,
                                        rel: l,
                                        href: c,
                                        forwardRef: u,
                                        iconPosition: d = 'left',
                                        flexIcon: _,
                                        icon: S,
                                        className: T,
                                        children: p,
                                        textClassName: E = '',
                                        containerClassName: m,
                                        ...I
                                    } = e,
                                    f = (0, i.useId)(),
                                    A = !i.Children.count(p),
                                    g = 'left' === d,
                                    R = null;
                                if (void 0 !== S) {
                                    var y;
                                    R = (0, i.cloneElement)(S, {
                                        className: (0, o.clsx)(
                                            a.default.icon,
                                            { [a.default['icon_position_'.concat(d)]]: !A && d },
                                            null == (y = S.props) ? void 0 : y.className,
                                        ),
                                        key: f,
                                    });
                                }
                                let L = (0, i.useMemo)(
                                    () =>
                                        S
                                            ? (0, s.jsxs)('div', {
                                                  className: (0, o.clsx)(a.default.iconContainer, m),
                                                  children: [g && R, !A && (0, s.jsx)('span', { className: E, children: p }), !g && R],
                                              })
                                            : p,
                                    [p, m, S, g, A, R, E],
                                );
                                return (0, i.cloneElement)(
                                    t,
                                    {
                                        ref: u,
                                        target: n,
                                        rel: '_blank' === n && void 0 === l ? 'noopener noreferrer' : l,
                                        href: c,
                                        className: (0, o.clsx)(a.default.root, { [a.default.block]: r, [a.default.flexIcon]: S && _, [a.default.iconOnly]: S && A }, T),
                                        ...I,
                                        ...t.props,
                                    },
                                    L,
                                );
                            };
                        t.Link = (0, i.forwardRef)((e, t) => (0, s.jsx)(l, { forwardRef: t, ...e }));
                    },
                    810: (e) => {
                        e.exports = n || (n = r.t(s, 2));
                    },
                },
                o = {};
            function a(e) {
                var t = o[e];
                if (void 0 !== t) return t.exports;
                var r = (o[e] = { exports: {} });
                return (i[e].call(r.exports, r, r.exports, a), r.exports);
            }
            ((a.d = (e, t) => {
                for (var r in t) a.o(t, r) && !a.o(e, r) && Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
            }),
                (a.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
                (a.r = (e) => {
                    ('undefined' != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
                        Object.defineProperty(e, '__esModule', { value: !0 }));
                }));
            var l = {};
            (() => {
                (Object.defineProperty(l, 'X', { value: !0 }), (l.r = void 0));
                var e = a(3616);
                Object.defineProperty(l, 'r', {
                    enumerable: !0,
                    get: function () {
                        return e.Link;
                    },
                });
            })();
            var c = l.r;
            l.X;
        },
        65523: (e, t, r) => {
            'use strict';
            r.d(t, { U: () => a });
            var n = r(4086),
                s = r(41928),
                i = r(44084);
            let o = new WeakMap(),
                a = () =>
                    ((e) => {
                        if (e instanceof i.r) return e;
                        let t = o.get(e);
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
                        return (o.set(e, r), r);
                    })((0, s.N)().get(n.Zf));
        },
        66943: (e, t, r) => {
            'use strict';
            r.d(t, { h: () => u });
            var n = r(88800),
                s = r(65724),
                i = r(73170),
                o = r(29504),
                a = r(59304),
                l = r(49397),
                c = r.n(l);
            let u = (e) => {
                let { error: t, closeToast: r, className: l } = e;
                return (0, n.jsx)(a.$, {
                    className: (0, s.$)(c().root, l),
                    message: (0, n.jsxs)(n.Fragment, {
                        children: [
                            (0, n.jsx)(i.q, { children: (0, n.jsx)('p', { role: 'alert', 'aria-label': t }) }),
                            (0, n.jsx)(o.HL, { className: c().message, variant: 'div', type: 'controls', size: 'm', 'aria-hidden': !0, children: t }),
                        ],
                    }),
                    closeToast: r,
                });
            };
        },
        67960: (e, t, r) => {
            'use strict';
            r.d(t, { I: () => n });
            let n = (e) => {
                let [t, r] = e.split(':');
                return { uid: String(t), kind: Number(r) };
            };
        },
        69704: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => s, W: () => i });
            var n = r(53548);
            let s = (0, n.createContext)({ theme: null, setTheme: () => {} }),
                i = () => (0, n.useContext)(s);
        },
        72131: (e, t, r) => {
            'use strict';
            r.d(t, { _: () => o });
            var n = r(10285),
                s = r(42668),
                i = r(72288);
            let o = (e) => {
                let { location: t } = (0, i.g)();
                return (0, n.r)(e, t.tld, s.B);
            };
        },
        73170: (e, t, r) => {
            'use strict';
            r.d(t, { q: () => c });
            var n,
                s = r(53548),
                i = {
                    5881: (e, t, r) => {
                        function n() {
                            for (var e, t, r = 0, n = ''; r < arguments.length;)
                                (e = arguments[r++]) &&
                                    (t = (function e(t) {
                                        var r,
                                            n,
                                            s = '';
                                        if ('string' == typeof t || 'number' == typeof t) s += t;
                                        else if ('object' == typeof t)
                                            if (Array.isArray(t)) for (r = 0; r < t.length; r++) t[r] && (n = e(t[r])) && (s && (s += ' '), (s += n));
                                            else for (r in t) t[r] && (s && (s += ' '), (s += r));
                                        return s;
                                    })(e)) &&
                                    (n && (n += ' '), (n += t));
                            return n;
                        }
                        (r.r(t), r.d(t, { clsx: () => n, default: () => s }));
                        let s = n;
                    },
                    7319: (e, t, r) => {
                        (r.r(t), r.d(t, { default: () => n }));
                        let n = { root: 'eaYyesBmJL_NbkgoYR1c', focusable: 'uL1dD5rxgI4bPmfyMMe7' };
                    },
                    9097: (e, t) => {
                        var r = Symbol.for('react.transitional.element');
                        function n(e, t, n) {
                            var s = null;
                            if ((void 0 !== n && (s = '' + n), void 0 !== t.key && (s = '' + t.key), 'key' in t))
                                for (var i in ((n = {}), t)) 'key' !== i && (n[i] = t[i]);
                            else n = t;
                            return { $$typeof: r, type: e, key: s, ref: void 0 !== (t = n.ref) ? t : null, props: n };
                        }
                        ((t.Fragment = Symbol.for('react.fragment')), (t.jsx = n), (t.jsxs = n));
                    },
                    4377: (e, t, r) => {
                        e.exports = r(9097);
                    },
                    5531: function (e, t, r) {
                        var n =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.SROnly = void 0));
                        let s = r(4377),
                            i = r(5881),
                            o = r(810),
                            a = n(r(7319));
                        t.SROnly = (e) => {
                            let { className: t, focusable: r, children: n, ...l } = e,
                                c = (0, i.clsx)(a.default.root, { [a.default.focusable]: r }, t);
                            return (0, o.isValidElement)(n)
                                ? (0, o.cloneElement)(n, { ...l, className: (0, i.clsx)(c, n.props.className) })
                                : (0, s.jsx)('span', { className: c, ...l, children: n });
                        };
                    },
                    810: (e) => {
                        e.exports = n || (n = r.t(s, 2));
                    },
                },
                o = {};
            function a(e) {
                var t = o[e];
                if (void 0 !== t) return t.exports;
                var r = (o[e] = { exports: {} });
                return (i[e].call(r.exports, r, r.exports, a), r.exports);
            }
            ((a.d = (e, t) => {
                for (var r in t) a.o(t, r) && !a.o(e, r) && Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
            }),
                (a.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
                (a.r = (e) => {
                    ('undefined' != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
                        Object.defineProperty(e, '__esModule', { value: !0 }));
                }));
            var l = {};
            (() => {
                (Object.defineProperty(l, '__esModule', { value: !0 }), (l.SROnly = void 0));
                var e = a(5531);
                Object.defineProperty(l, 'SROnly', {
                    enumerable: !0,
                    get: function () {
                        return e.SROnly;
                    },
                });
            })();
            var c = l.SROnly;
            l.__esModule;
        },
        74773: (e, t, r) => {
            'use strict';
            r.d(t, { G: () => n });
            var n = (function (e) {
                return ((e.IDLE = 'IDLE'), (e.PENDING = 'PENDING'), (e.RESOLVE = 'RESOLVE'), (e.REJECT = 'REJECT'), e);
            })({});
        },
        75914: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { m: () => n }),
                (function (e) {
                    ((e.WAVE = 'WAVE'), (e.ACTION = 'ACTION'), (e.SHARE = 'SHARE'), (e.SIMPLE = 'SIMPLE'), (e.LIKE = 'LIKE'));
                })(n || (n = {})));
        },
        78275: (e, t, r) => {
            'use strict';
            r.d(t, { e: () => l });
            var n,
                s = r(53548),
                i = {
                    810: (e) => {
                        e.exports = n || (n = r.t(s, 2));
                    },
                },
                o = {},
                a = {};
            ((() => {
                (Object.defineProperty(a, '__esModule', { value: !0 }), (a.useToggle = void 0));
                let e = (function e(t) {
                    var r = o[t];
                    if (void 0 !== r) return r.exports;
                    var n = (o[t] = { exports: {} });
                    return (i[t](n, n.exports, e), n.exports);
                })(810);
                a.useToggle = (t) => {
                    let [r, n] = (0, e.useState)(t);
                    (0, e.useEffect)(() => {
                        n(t);
                    }, [t]);
                    let s = (0, e.useCallback)(() => {
                            n((e) => !e);
                        }, []),
                        i = (0, e.useCallback)(() => {
                            n(!0);
                        }, []),
                        o = (0, e.useCallback)(() => {
                            n(!1);
                        }, []);
                    return { state: r, toggle: s, setState: n, toggleTrue: i, toggleFalse: o };
                };
            })(),
                a.__esModule);
            var l = a.useToggle;
        },
        78940: (e, t, r) => {
            'use strict';
            (r.d(t, { Z: () => l }), r(30282));
            var n = r(58390),
                s = r(29993),
                i = r(67174),
                o = r(15947),
                a = r(97261);
            let l = (e) => {
                let t = (0, n.useRouter)(),
                    { href: r, target: l } = (0, i.u)(e);
                return (0, s.c)((e) => {
                    let n = (0, o.U)(r, window.location.href, l);
                    if (!n) {
                        null == e || e.preventDefault();
                        return;
                    }
                    (null != e && e.metaKey) ||
                        (null != e && e.ctrlKey) ||
                        (null != e && e.shiftKey) ||
                        (n.type === a.I.EXTERNAL || n.type === a.I.DEEPLINK
                            ? ((e) => {
                                  let { target: t, rel: r } = (0, i.u)(e, { options: { isExternalLink: !0 } });
                                  window.open(e, t, r);
                              })(n.href)
                            : t.push(n.href));
                });
            };
        },
        79070: (e, t, r) => {
            'use strict';
            r.d(t, { L: () => s });
            var n = {};
            (Object.defineProperty(n, '__esModule', { value: !0 }), (n.useReturnValue = void 0), (n.useReturnValue = (e) => e()), n.__esModule);
            var s = n.useReturnValue;
        },
        79390: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { f: () => n }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(n || (n = {})));
        },
        84384: (e, t, r) => {
            'use strict';
            r.d(t, { f: () => d });
            var n = r(53548);
            r(30282);
            var s = r(58096),
                i = r(58390),
                o = r(64284),
                a = r(18593),
                l = r(98427),
                c = r(1344);
            let u = [o.U.TRAILER],
                d = (e) => {
                    let t = ((e) => {
                            let t = null == e ? void 0 : e.pageId,
                                r = null == e ? void 0 : e.blockId,
                                i = null == e ? void 0 : e.pageEntityId,
                                { screen: o, block: a } = (0, s.j)(),
                                l = null == o ? void 0 : o.pageIdForFrom,
                                c = null == o ? void 0 : o.mainObjectId,
                                u = null == a ? void 0 : a.blockId;
                            return (0, n.useMemo)(() => ({ pageId: null != t ? t : l, blockId: null != r ? r : u, pageEntityId: null != i ? i : c }), [r, u, t, i, l, c]);
                        })(e),
                        r = ((e) => {
                            let { pageId: t, blockId: r } = e;
                            return (0, n.useMemo)(() => {
                                let e = ['desktop'];
                                return (t && e.push(t.toLowerCase()), r && e.push(r.toLowerCase()), e.push('default'), e.join('-'));
                            }, [r, t]);
                        })(t),
                        o = ((e) => {
                            let { pageId: t, blockId: r, pageEntityId: s, contextType: o, contextId: d, utmForPageIds: _ } = e,
                                S = (0, i.useSearchParams)();
                            return (0, n.useMemo)(
                                () =>
                                    ((e) => {
                                        let { searchParams: t, pageId: r, pageEntityId: n, utmForPageIds: s, contextId: i, contextType: o, blockId: d } = e,
                                            _ = t && Object.fromEntries(t),
                                            S = ((e) => {
                                                switch (e) {
                                                    case l.b.ALBUM:
                                                    case l.b.PROMOLANDING_ALBUM:
                                                    case l.b.AUDIOBOOK:
                                                    case l.b.PODCAST:
                                                        return a.K.Album;
                                                    case l.b.ARTIST:
                                                    case l.b.ARTIST_TRACKS:
                                                    case l.b.ARTIST_ALBUMS:
                                                    case l.b.ARTIST_DISCOGRAPHY:
                                                        return a.K.Artist;
                                                    case l.b.PLAYLIST:
                                                        return a.K.Playlist;
                                                    default:
                                                        return null;
                                                }
                                            })(r);
                                        return !S || !_ || !n || u.includes(d)
                                            ? null
                                            : (Array.isArray(s) ? s.map((e) => String(e)).includes(String(n)) : !!i && S === o && String(i) === String(n)) && _
                                              ? (0, c.Z)(_)
                                              : null;
                                    })({ searchParams: S, pageId: t, pageEntityId: s, utmForPageIds: _, contextId: d, contextType: o, blockId: r }),
                                [S, t, s, d, o, r, _],
                            );
                        })({
                            ...t,
                            contextType: null == e ? void 0 : e.contextType,
                            contextId: null == e ? void 0 : e.contextId,
                            utmForPageIds: null == e ? void 0 : e.utmForPageIds,
                        });
                    return (0, n.useMemo)(() => ({ from: r, utmLink: o || void 0 }), [r, o]);
                };
        },
        86165: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { y: () => n }),
                (function (e) {
                    ((e.LINEUP = 'LINEUP'), (e.LINEUP_WITH_FESTIVAL = 'LINEUP_WITH_FESTIVAL'), (e.LINEUP_WITH_FESTIVAL_IMAGE = 'LINEUP_WITH_FESTIVAL_IMAGE'));
                })(n || (n = {})));
        },
        87396: (e, t, r) => {
            'use strict';
            r.d(t, { MainSuspenseLoader: () => a });
            var n = r(88800),
                s = r(52300),
                i = r(60932),
                o = r.n(i);
            let a = (e) => {
                let { style: t } = e,
                    r = {
                        display: 'flex',
                        position: 'fixed',
                        insetBlockStart: 0,
                        insetInlineEnd: 0,
                        insetBlockEnd: 0,
                        insetInlineStart: 0,
                        zIndex: 'var(--ym-z-index-loader)',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden',
                        background: 'var(--ym-background-color-primary-enabled-basic)',
                        ...t,
                    };
                return (0, n.jsx)('div', {
                    style: r,
                    children: (0, n.jsx)(s.I, {
                        variant: 'musicLogo',
                        style: { width: '100%', maxWidth: '100px', color: 'var(--ym-logo-color-primary-variant)' },
                        className: o().icon,
                    }),
                });
            };
        },
        89988: (e, t, r) => {
            'use strict';
            r.d(t, {
                $$: () => T,
                EK: () => c,
                GF: () => o,
                Tu: () => a,
                VI: () => l,
                bF: () => u,
                bg: () => _,
                e0: () => S,
                fZ: () => i,
                g2: () => n,
                ur: () => d,
                wO: () => s,
            });
            let n = 'avatars.mds.yandex.net/get-music-misc/28592/img.68eebe12749d24738fe2018e/%%',
                s = 'avatars.mds.yandex.net/get-music-misc/28592/img.68eebdb294053d016bcd7bf0/%%',
                i = 0.5,
                o = 1.5,
                a = 1,
                l = 1920,
                c = 20,
                u = 1.7,
                d = 16,
                _ = '.swiper-pagination,[data-screenshot-hidden]',
                S = 600,
                T = '  •  ';
        },
        91292: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => S });
            var n = r(88800),
                s = r(53548),
                i = r(12389),
                o = r.n(i),
                a = r(29993),
                l = r(65453),
                c = r(46079),
                u = r(67174);
            let d = (e) => {
                    let [t, r] = (0, s.useState)(!1),
                        i = (0, a.c)(() => {
                            r(!0);
                        });
                    return (0, n.jsx)(o(), { prefetch: t, ...e, onMouseEnter: i });
                },
                _ = (e) => {
                    let { forwardedRef: t, href: r, component: i, ...a } = e,
                        { isPrefetchDisabled: _, isPrefetchOnHover: S } = (0, s.useContext)(c.j),
                        { href: T, target: p, rel: E } = (0, u.u)(null != r ? r : ''),
                        m = (0, s.isValidElement)(i)
                            ? i
                            : (function (e, t, r) {
                                  return e ? (t ? (0, n.jsx)(o(), { prefetch: !1 }) : r ? (0, n.jsx)(d, { href: e }) : (0, n.jsx)(o(), {})) : (0, n.jsx)('a', {});
                              })(r, _, S);
                    return (0, n.jsx)(l.N, { ref: t, component: m, href: r ? T : void 0, target: p, rel: E, ...a });
                },
                S = (0, s.forwardRef)((e, t) => (0, n.jsx)(_, { ...e, forwardedRef: t }));
        },
        95210: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => i });
            var n = r(53548),
                s = r(38860);
            let i = (e) => {
                let t = (0, n.useRef)(!1),
                    r = (0, s.z)();
                (0, n.useEffect)(() => {
                    (e && (null == r || r.disable(), (t.current = !0)), !e && t.current && (null == r || r.enable(), (t.current = !1)));
                }, [e, r]);
            };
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
        97261: (e, t, r) => {
            'use strict';
            r.d(t, { I: () => n });
            var n = (function (e) {
                return ((e.INTERNAL = 'internal'), (e.EXTERNAL = 'external'), (e.DEEPLINK = 'deeplink'), e);
            })({});
        },
        98427: (e, t, r) => {
            'use strict';
            r.d(t, { b: () => n });
            var n = (function (e) {
                return (
                    (e.ALBUM = 'album'),
                    (e.PLAYLIST = 'playlist'),
                    (e.ARTIST = 'artist'),
                    (e.ARTIST_TRACKS = 'artist_tracks'),
                    (e.ARTIST_SIMILAR = 'artist_similar'),
                    (e.ARTIST_ALBUMS = 'artist_albums'),
                    (e.ARTIST_DISCOGRAPHY = 'artist_discography'),
                    (e.ARTIST_COMPILATIONS = 'artist_compilations'),
                    (e.ARTIST_CONCERTS = 'artist_concerts_screen'),
                    (e.ARTIST_CLIPS = 'artist_clips'),
                    (e.CHART = 'chart'),
                    (e.CHART_PODCASTS = 'chart_podcasts'),
                    (e.CHART_PODCASTS_CATEGORY = 'chart_podcasts_category'),
                    (e.HOME = 'home'),
                    (e.SEARCH = 'search'),
                    (e.SIDEBAR = 'sidebar'),
                    (e.OWN_COLLECTION = 'own_collection'),
                    (e.OWN_ALBUMS = 'own_albums'),
                    (e.OWN_DISLIKES = 'own_dislikes'),
                    (e.OWN_PODCASTS = 'own_podcasts'),
                    (e.OWN_ARTISTS = 'own_artists'),
                    (e.OWN_PLAYLISTS = 'own_playlists'),
                    (e.OWN_TRACKS = 'own_tracks'),
                    (e.OWN_CLIPS = 'own_clips'),
                    (e.RADIO = 'radio'),
                    (e.GENRE = 'genre'),
                    (e.GENRE_ALBUMS = 'genre_albums'),
                    (e.GENRE_ARTISTS = 'genre_artists'),
                    (e.GENRE_PLAYLISTS = 'genre_playlists'),
                    (e.TAG = 'tag'),
                    (e.POST = 'post'),
                    (e.HISTORY = 'history'),
                    (e.FAMILIAR_YOU = 'familiar_you'),
                    (e.PODCAST = 'podcast'),
                    (e.AUDIOBOOK = 'audiobook'),
                    (e.NON_MUSIC = 'non_music'),
                    (e.NON_MUSIC_CATEGORY_PLAYLISTS = 'non_music_category_playlists'),
                    (e.NON_MUSIC_ALBUMS = 'non_music_albums'),
                    (e.LANDING = 'landing'),
                    (e.ENTITIES = 'entities'),
                    (e.TRAILER = 'trailer'),
                    (e.TRACK = 'track'),
                    (e.TRACK_SCREEN = 'track_screen'),
                    (e.PLAYER = 'player'),
                    (e.KIDS = 'kids'),
                    (e.KIDS_EDITORIAL_PLAYLISTS = 'kids_editorial_playlists'),
                    (e.KIDS_EDITORIAL_ALBUMS = 'kids_editorial_albums'),
                    (e.DOWNLOADS_TRACKS = 'downloads_tracks'),
                    (e.TRAILER_OF_THE_YEAR = 'trailer_of_the_year'),
                    (e.COLLECTION_KIDS = 'collection_kids'),
                    (e.COLLECTION_KIDS_ALBUMS = 'collection_kids_albums'),
                    (e.COLLECTION_KIDS_PLAYLISTS = 'collection_kids_playlists'),
                    (e.COLLECTION_KIDS_TRACKS = 'collection_kids_tracks'),
                    (e.COLLECTION_VIBE_ROOMS = 'multivibe_screen'),
                    (e.VIDEO_PLAYER = 'video_player'),
                    (e.LABEL = 'label'),
                    (e.LABEL_ALBUMS = 'label_albums'),
                    (e.LABEL_ARTISTS = 'label_artists'),
                    (e.PAYWALL = 'paywall'),
                    (e.CONCERTS = 'concerts'),
                    (e.CONCERT_LOCATION_SELECTOR = 'concert_location_selector'),
                    (e.PROMOLANDING_ALBUM = 'promolanding_album'),
                    (e.CONCERT = 'concert_screen'),
                    (e.PAGE_NOT_FOUND_SCREEN = 'page_not_found_screen'),
                    (e.SLIDES_SCREEN = 'slides_screen'),
                    (e.WAVE_LANDING_SCREEN = 'wave_landing_screen'),
                    (e.FACT_SCREEN = 'fact_screen'),
                    (e.LUMEN_FACT_SCREEN = 'lumen_fact_screen'),
                    (e.LUMEN_AWAKENING_SCREEN = 'lumen_awakening_screen'),
                    (e.MULTIVIBE_SENDING_INVITATION_SCREEN = 'multivibe_sending_invitation_screen'),
                    (e.MULTIVIBE_ACTION_SCREEN = 'multivibe_action_screen'),
                    (e.MULTIVIBE_LIMIT_SCREEN = 'multivibe_limit_screen'),
                    (e.MULTIVIBE_UNIFIED_SCREEN = 'multivibe_unified_screen'),
                    e
                );
            })({});
        },
        99279: (e, t, r) => {
            'use strict';
            r.d(t, { SomethingWentWrong: () => x });
            var n = r(88800),
                s = r(65724),
                i = r(84961),
                o = r(53548),
                a = r(74648);
            r(30282);
            var l = r(7356),
                c = r(15816),
                u = r(94159),
                d = r(65338),
                _ = r(96817),
                S = r(52300),
                T = r(29504),
                p = r(44230),
                E = r(4370),
                m = r(72288),
                I = r(97956),
                f = r(56248),
                A = r(90688),
                g = r(78940);
            let R = { src: '/_next/static/media/unstable-music-screen.87f662df.png' };
            var y = r(96856),
                L = r.n(y);
            let v = (0, i.PA)((e) => {
                let { className: t, withBackwardControl: r = !0, onBack: i } = e,
                    { slam: o } = (0, m.g)(),
                    { contentRef: l } = (0, p.g)(),
                    c = (0, g.Z)(E.Z.mymusicDownloadsTracks.href);
                return (0, n.jsxs)('div', {
                    className: (0, s.$)(L().root, t),
                    children: [
                        r &&
                            (0, n.jsx)(f.L, {
                                withBackwardFallback: '/',
                                className: (0, s.$)(L().navigation, { [L().navigation_desktop]: !l }),
                                withForwardControl: !1,
                                onBackwardClick: i,
                            }),
                        (0, n.jsxs)('div', {
                            className: (0, s.$)(L().content, { [L().content_shrink]: !r }),
                            children: [
                                (0, n.jsx)(A._V, { className: L().image, src: R.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, n.jsxs)('div', {
                                    className: L().message,
                                    children: [
                                        (0, n.jsx)(T.DZ, {
                                            className: L().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, n.jsx)(a.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, n.jsx)(T.HL, {
                                            className: L().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, n.jsx)(a.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                o.hasDownloadedTracks &&
                                    (0, n.jsx)(_.$, {
                                        className: L().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, n.jsx)(T.HL, {
                                            className: L().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, n.jsx)(a.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var N = r(9184),
                O = r.n(N);
            let b = (0, i.PA)((e) => {
                    let { className: t, withBackwardControl: r = !0, onBack: i } = e,
                        d = (0, o.useContext)(m.P),
                        { contentRef: A } = (0, p.g)(),
                        g = null == d ? void 0 : d.experiments.checkExperiment(I.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let R = (0, u.I)(),
                        y = (0, o.useCallback)(() => {
                            (R({
                                actionType: l.ActionType.Refresh,
                                userInteractionType: l.UserInteractionType.Tap,
                                entityType: l.EntityTypes.Error,
                                entityId: l.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = E.Z.main.href));
                        }, [R]);
                    return g
                        ? (0, n.jsx)(v, { className: t, withBackwardControl: r, onBack: i })
                        : (0, n.jsxs)('div', {
                              className: (0, s.$)(O().root, t),
                              children: [
                                  r &&
                                      (0, n.jsx)(f.L, {
                                          withBackwardFallback: '/',
                                          className: (0, s.$)(O().navigation, { [O().navigation_desktop]: !A }),
                                          withForwardControl: !1,
                                          onBackwardClick: i,
                                      }),
                                  (0, n.jsxs)('div', {
                                      className: (0, s.$)(O().content, { [O().content_shrink]: !r }),
                                      children: [
                                          (0, n.jsx)(S.I, { className: O().icon, variant: 'attention', size: 'xxl' }),
                                          (0, n.jsx)(T.DZ, {
                                              className: (0, s.$)(O().title, O().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, n.jsx)(a.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, n.jsxs)(T.HL, {
                                              className: (0, s.$)(O().text, O().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, n.jsx)(a.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, n.jsx)(_.$, {
                                              onClick: y,
                                              className: O().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, n.jsxs)(T.HL, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, n.jsx)(a.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                x = (e) =>
                    (0, n.jsx)(d.a, {
                        pageId: l.AppScreen.ErrorScreen,
                        pageStyle: l.PageStyles.Fullscreen,
                        pagePlacement: l.PagePlacements.Fullscreen,
                        mainObjectType: l.DomainObjectType.NonApplicable,
                        mainObjectId: l.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, n.jsx)(b, { ...e }),
                    });
            x.displayName = 'SomethingWentWrong';
        },
    },
]);

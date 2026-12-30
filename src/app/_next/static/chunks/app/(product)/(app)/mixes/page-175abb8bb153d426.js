(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2307],
    {
        1698: (e, t, n) => {
            'use strict';
            n.d(t, { e: () => a });
            var i = n(88800),
                r = n(37770);
            let a = (e) => {
                let {
                    isActive: t,
                    itemClassName: n,
                    round: a,
                    centered: s,
                    withInfo: o,
                    count: l = 10,
                    shimmerClassName: c,
                    linesCount: d,
                    'aria-label': u,
                    withSubcover: x,
                } = e;
                return Array.from(Array(l).keys()).map((e) =>
                    (0, i.jsx)(
                        r.V,
                        { isActive: t, linesCount: d, className: n, round: a, centered: s, withInfo: o, withSubcover: x, 'aria-label': u, shimmerClassName: c },
                        e,
                    ),
                );
            };
        },
        3150: (e, t, n) => {
            'use strict';
            n.d(t, { j: () => i });
            var i = (function (e) {
                return (
                    (e.YANDEX = 'YANDEX'),
                    (e.YANDEX_PROJECTS = 'YANDEX_PROJECTS'),
                    (e.COPYRIGHT_HOLDER = 'COPYRIGHT_HOLDER'),
                    (e.AGREEMENT = 'AGREEMENT'),
                    (e.RECOMMENDATION_RULES = 'RECOMMENDATION_RULES'),
                    (e.HELP = 'HELP'),
                    (e.PRIVACY_POLICY = 'PRIVACY_POLICY'),
                    (e.PAYWALL_SUBSCRIPTION_TERMS = 'PAYWALL_SUBSCRIPTION_TERMS'),
                    (e.PAYWALL_PRIVILEGE_TERMS = 'PAYWALL_PRIVILEGE_TERMS'),
                    (e.PAYWALL_CASHBACK_TERMS = 'PAYWALL_CASHBACK_TERMS'),
                    (e.PAYWALL_PROMOTION_TERMS = 'PAYWALL_PROMOTION_TERMS'),
                    (e.PAYWALL_SUPPORT = 'PAYWALL_SUPPORT'),
                    (e.PAYWALL_YANDEX_PROJECTS = 'PAYWALL_YANDEX_PROJECTS'),
                    e
                );
            })({});
        },
        4086: (e, t, n) => {
            'use strict';
            n.d(t, {
                $$: () => eb,
                $5: () => eg,
                $8: () => w,
                $I: () => W,
                $Y: () => eG,
                A4: () => _,
                CN: () => el,
                CR: () => g,
                DP: () => f,
                DT: () => ew,
                DV: () => eh,
                E: () => P,
                EN: () => i,
                Ec: () => s,
                Ez: () => e_,
                G4: () => l,
                GB: () => h,
                GV: () => T,
                Hm: () => u,
                JM: () => eu,
                K1: () => Q,
                LC: () => eC,
                Lb: () => E,
                Lk: () => ex,
                N1: () => ep,
                NN: () => U,
                O9: () => G,
                OP: () => m,
                Oo: () => M,
                P0: () => L,
                P1: () => ec,
                PL: () => ef,
                QG: () => Y,
                RD: () => eU,
                RG: () => eF,
                S1: () => a,
                SD: () => q,
                SX: () => eP,
                TD: () => eE,
                TK: () => d,
                Tq: () => eM,
                U2: () => D,
                UB: () => eO,
                Ut: () => $,
                V3: () => S,
                V4: () => v,
                VR: () => eK,
                W5: () => eT,
                WA: () => Z,
                X4: () => j,
                X8: () => K,
                Xc: () => ea,
                Z_: () => c,
                Zf: () => r,
                Zi: () => eD,
                Zl: () => eo,
                _1: () => p,
                aE: () => ee,
                by: () => eA,
                c9: () => er,
                cI: () => eY,
                cZ: () => es,
                dA: () => ej,
                dh: () => eR,
                en: () => en,
                eu: () => J,
                ff: () => eS,
                g5: () => ek,
                gd: () => em,
                gu: () => x,
                iP: () => eV,
                jQ: () => ei,
                ki: () => et,
                mD: () => o,
                mr: () => N,
                nM: () => z,
                ni: () => eB,
                ok: () => V,
                oo: () => k,
                qN: () => H,
                qT: () => eW,
                qt: () => R,
                re: () => ed,
                ro: () => X,
                s_: () => eL,
                sv: () => eN,
                tz: () => C,
                u2: () => ey,
                uM: () => ev,
                vH: () => O,
                vg: () => eI,
                wH: () => F,
                wK: () => y,
                xF: () => A,
                y$: () => b,
                yq: () => B,
                zj: () => I,
            });
            let i = 'AfterTrackResource',
                r = 'Logger',
                a = 'TechMetricsLogger',
                s = 'OtelLogger',
                o = 'OtelSdk',
                l = 'PlayerMetricsReporter',
                c = 'TechMetricsTelemetry',
                d = 'ModelActionsLogger',
                u = 'HttpClient',
                x = 'HttpBeaconClient',
                b = 'Slam',
                N = 'UgcUploadHttpClient',
                m = 'BaseResourceHttpClient',
                _ = 'ResourceHttpClient',
                g = 'ResourceBeaconClient',
                W = 'AccountResource',
                h = 'OutageNoticeResource',
                p = 'UsersResource',
                S = 'LandingResource',
                y = 'LandingBlocksResource',
                E = 'Landing3Resource',
                C = 'AlbumResource',
                P = 'SlidesResource',
                R = 'MusicExternalApiPrefixUrl',
                T = 'MusicResourceFactory',
                v = 'PublicConfig',
                A = 'ServerConfig',
                L = 'TokenConfig',
                k = 'Storage',
                f = 'CookieStorage',
                D = 'LocalStorage',
                w = 'LibraryResource',
                I = 'LumenResource',
                M = 'TracksResource',
                O = 'SessionStorage',
                j = 'TopResource',
                G = 'ArtistsResource',
                Y = 'Authorization',
                F = 'RedAlertResource',
                V = 'RotorResource',
                K = 'WaveResource',
                B = 'SearchResource',
                U = 'SearchPlaylistResource',
                H = 'PlaylistResource',
                X = 'PlaylistsResource',
                z = 'PinResource',
                $ = 'MetatagsResource',
                Q = 'TagResource',
                J = 'FeedResource',
                q = 'Wizard3Resource',
                Z = 'CONTAINER_USER_ID_TOKEN',
                ee = 'PinsResource',
                et = 'MusicHistoryResource',
                en = 'ChartResource',
                ei = 'ClipsResource',
                er = 'DynamicPagesResource',
                ea = 'CONTAINER_I18N_STORAGE',
                es = 'LyricViewsResource',
                eo = 'NonMusicResource',
                el = 'DonationResource',
                ec = 'LoaderResource',
                ed = 'PrefixlessResource',
                eu = 'StreamsResource',
                ex = 'FiltersResource',
                eb = 'UgcResource',
                eN = 'CollectionResource',
                em = 'AdsResource',
                e_ = 'PersonalResource',
                eg = 'AvailabilityResource',
                eW = 'GetFileInfoResource',
                eh = 'ResourcesFileInfoResource',
                ep = 'DisclaimersResource',
                eS = 'DisclaimerDictionary',
                ey = 'FamilyResource',
                eE = 'ChildrenLandingResource',
                eC = 'TelemetryResource',
                eP = 'Env',
                eR = 'PromoResource',
                eT = 'RumResource',
                ev = 'AcqOffers',
                eA = 'Ynison',
                eL = 'YnisonNewConnector',
                ek = 'YnisonV2',
                ef = 'LabelsResource',
                eD = 'RequestExecutionContext',
                ew = 'ConcertsResource',
                eI = 'YaMetrikaController',
                eM = 'RumTransport',
                eO = 'YaMetrikaTransport',
                ej = 'WordsResource',
                eG = 'WheelResource',
                eY = 'ServiceWorkerUrl',
                eF = 'MocksInitializer',
                eV = 'CacheWorker',
                eK = 'NetworkMonitorFactory',
                eB = 'SkeletonSdk',
                eU = 'TagSandbox';
        },
        4370: (e, t, n) => {
            'use strict';
            n.d(t, { Z: () => r });
            var i = n(67174);
            let r = {
                main: (0, i.u)('/'),
                chart: (0, i.u)('/chart'),
                chartPodcasts: (0, i.u)('/chart/podcasts'),
                collection: (0, i.u)('/collection'),
                collectionAlbums: (0, i.u)('/collection/albums'),
                collectionArtists: (0, i.u)('/collection/artists'),
                collectionClips: (0, i.u)('/collection/clips'),
                collectionDislikes: (0, i.u)('/collection/dislikes'),
                collectionKids: (0, i.u)('/collection/kids'),
                collectionKidsAlbums: (0, i.u)('/collection/kids/albums'),
                collectionKidsPlaylists: (0, i.u)('/collection/kids/playlists'),
                collectionKidsTracks: (0, i.u)('/collection/kids/tracks'),
                collectionNonMusic: (0, i.u)('/collection/non-music'),
                collectionNonMusicLiked: (0, i.u)('/collection/non-music/liked'),
                collectionVibeRooms: (0, i.u)('/collection/multivibes'),
                collectionVibes: (0, i.u)('/collection/vibes'),
                collectionPlaylists: (0, i.u)('/collection/playlists'),
                collectionPlaylistsCreated: (0, i.u)('/collection/playlists/created'),
                collectionPlaylistsLiked: (0, i.u)('/collection/playlists/liked'),
                collectionShelf: (0, i.u)('/collection/shelf'),
                collectionShelfLiked: (0, i.u)('/collection/shelf/liked'),
                collectionShelfNewEpisodes: (0, i.u)('/collection/shelf/new-episodes'),
                collectionShelfRecentlyPlayed: (0, i.u)('/collection/shelf/recently-played'),
                concerts: (0, i.u)('/concerts'),
                kids: (0, i.u)('/kids'),
                mixes: (0, i.u)('/mixes'),
                musicHistory: (0, i.u)('/music-history'),
                muzmarket: (0, i.u)('/muzmarket'),
                mymusic: (0, i.u)('/mymusic'),
                mymusicDownloadsTracks: (0, i.u)('/mymusic/downloads/tracks'),
                multivibe: (0, i.u)('/multivibe'),
                nonMusic: (0, i.u)('/non-music'),
                pay: (0, i.u)('/pay'),
                userSlides: (0, i.u)('/slides/user'),
                search: (0, i.u)('/search'),
                searchHistory: (0, i.u)('/search/history'),
                settings: (0, i.u)('/settings'),
                video: (0, i.u)('/video'),
            };
        },
        7420: (e) => {
            e.exports = {
                root: 'MixesPage_root__mp_Eq',
                items: 'MixesPage_items__dKLen',
                scrollableContent: 'MixesPage_scrollableContent__6xhZh',
                scrollableContainer: 'MixesPage_scrollableContainer__S0b76',
                container: 'MixesPage_container__1b_3H',
                shimmerContainer: 'MixesPage_shimmerContainer__su53n',
                footer: 'MixesPage_footer__jCcAN',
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
        9590: (e) => {
            e.exports = {
                root: 'EntityCardShimmer_root__Sh7ah',
                subcover: 'EntityCardShimmer_subcover__ESt3R',
                cover: 'EntityCardShimmer_cover__BXtjT',
                cover_round: 'EntityCardShimmer_cover_round__Ci3zW',
                cover_withSubcover: 'EntityCardShimmer_cover_withSubcover__v9l5y',
                infoContainer: 'EntityCardShimmer_infoContainer__22kYk',
                infoContainer_centered: 'EntityCardShimmer_infoContainer_centered__cxlPO',
                title: 'EntityCardShimmer_title__GQ2jX',
                title_withSubcover: 'EntityCardShimmer_title_withSubcover__lBHBC',
                content_linesCount_1: 'EntityCardShimmer_content_linesCount_1__JHlue',
                content_linesCount_2: 'EntityCardShimmer_content_linesCount_2__CMvO5',
                content_linesCount_3: 'EntityCardShimmer_content_linesCount_3__mPzav',
                content_linesCount_4: 'EntityCardShimmer_content_linesCount_4__8KtHO',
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
        13950: (e, t, n) => {
            'use strict';
            (n.r(t), n.d(t, { default: () => Q }));
            var i = n(88800),
                r = n(53548),
                a = n(58390),
                s = n(34961),
                o = n(53892),
                l = n(40753),
                c = n(89916);
            let d = (e) => ({ tag: e.tag, title: e.title, subGenres: (0, l.wg)((e.leaves || []).map((e) => ({ tag: e.tag, title: e.title }))) }),
                u = l.gK.model('GenreListItemSubGenreModel', { tag: l.gK.string, title: l.gK.string }),
                x = l.gK.model('GenreListItemModel', { tag: l.gK.string, title: l.gK.string, subGenres: l.gK.array(u) });
            var b = n(74773),
                N = n(59497);
            let m = l.gK
                    .compose(
                        l.gK.model('GenresPageModel', { title: l.gK.maybeNull(l.gK.string), items: l.gK.array(x), errorStatusCode: l.gK.maybeNull(l.gK.number) }),
                        N.X,
                    )
                    .views((e) => ({
                        get isLoading() {
                            return e.isNeededToLoad || e.loadingState === b.G.PENDING;
                        },
                        get isNotFound() {
                            let t = e.isResolved && 0 === e.items.length;
                            return e.errorStatusCode === c.X1.NOT_FOUND || t;
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, l.L3)(function* (t) {
                            let { landing3Resource: n, modelActionsLogger: i } = (0, l._$)(e);
                            if (e.loadingState !== b.G.PENDING)
                                try {
                                    e.loadingState = b.G.PENDING;
                                    let i = (yield n.getMetatags({})).trees.find((e) => e.navigationId === t);
                                    if (!i) {
                                        e.errorStatusCode = c.X1.NOT_FOUND;
                                        return;
                                    }
                                    ((e.title = i.title), (e.items = (0, l.wg)(i.leaves.map(d))), e.loadingState !== b.G.IDLE && (e.loadingState = b.G.RESOLVE));
                                } catch (t) {
                                    (i.error(t),
                                        t instanceof c.GX &&
                                            (t.statusCode === c.X1.NOT_FOUND || t.statusCode === c.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = c.X1.NOT_FOUND),
                                        e.loadingState !== b.G.IDLE && (e.loadingState = b.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.loadingState = b.G.IDLE), (e.title = null), (e.items = (0, l.wg)([])), (e.errorStatusCode = null));
                        },
                    })),
                _ = { title: null, loadingState: b.G.IDLE, items: [] },
                { pageStoreProvider: g } = (0, s.W)({ createStore: (e) => m.create(_, e), patchKey: o.n.GENRES });
            var W = n(84961),
                h = n(72113),
                p = n(97674),
                S = n(14847),
                y = n(69630),
                E = n(24767),
                C = n(91292),
                P = n(47386),
                R = n.n(P);
            let T = (0, W.PA)((e) => {
                let { tag: t, title: n, subGenres: r } = e;
                return (0, i.jsxs)('div', {
                    className: R().root,
                    children: [
                        (0, i.jsx)(C.N, {
                            className: R().link,
                            href: '/genre/'.concat(t),
                            children: (0, i.jsx)(p.t, { variant: 'h2', size: 'm', lineClamp: 1, className: R().linkTitle, children: n }),
                        }),
                        r.length > 0 &&
                            (0, i.jsx)('div', {
                                className: R().list,
                                children: r.map((e) =>
                                    (0, i.jsx)(
                                        'div',
                                        {
                                            className: R().item,
                                            children: (0, i.jsx)(C.N, {
                                                className: R().link,
                                                href: '/genre/'.concat(e.tag),
                                                children: (0, i.jsx)(E.t, { variant: 'span', size: 'l', lineClamp: 1, className: R().linkTitle, children: e.title }),
                                            }),
                                        },
                                        e.tag,
                                    ),
                                ),
                            }),
                    ],
                });
            });
            var v = n(46422),
                A = n(44230),
                L = n(37670),
                k = n(93317),
                f = n(65938),
                D = n.n(f);
            let w = (0, W.PA)((e) => {
                let { navigationId: t } = e,
                    n = (0, s.s)(o.n.GENRES),
                    { contentScrollRef: l, setContentScrollRef: c } = (0, A.g)(),
                    d = (0, v.W)();
                return (n.isNotFound && (0, a.notFound)(), (0, L.J)(n.isResolved), t && n.isNeededToLoad && (0, r.use)(n.getData(t)), n.isRejected)
                    ? (0, i.jsx)(S.SomethingWentWrong, {})
                    : (0, i.jsxs)(y.h, {
                          scrollElement: l,
                          outerTitle: n.title,
                          children: [
                              (0, i.jsx)(k.Y, {
                                  variant: k.V.TEXT,
                                  withForwardControl: !1,
                                  withBackwardControl: d.canBack,
                                  children: (0, i.jsx)(p.t, { variant: 'h2', weight: 'bold', size: 'xl', lineClamp: 1, children: n.title }),
                              }),
                              (0, i.jsx)(h.N, {
                                  className: D().root,
                                  containerClassName: D().content,
                                  ref: c,
                                  children: (0, i.jsx)('div', {
                                      className: D().list,
                                      children: n.items.map((e) => (0, i.jsx)(T, { tag: e.tag, title: e.title, subGenres: e.subGenres }, e.tag)),
                                  }),
                              }),
                          ],
                      });
            });
            var I = n(1952);
            let M = () => {
                    let e = (0, v.W)(),
                        t = Array.from({ length: 18 }, (e, t) => {
                            let n = void 0 === e ? t : ''.concat(t, '-').concat(String(e));
                            return (0, i.jsx)(I.W, { className: D().genreShimmer, radius: 'l' }, n);
                        });
                    return (0, i.jsxs)(y.h, {
                        scrollElement: null,
                        children: [
                            (0, i.jsx)(k.Y, {
                                variant: k.V.TEXT,
                                withForwardControl: !1,
                                withBackwardControl: e.canBack,
                                children: (0, i.jsx)(I.W, { className: D().shimmerTitle, radius: 'l' }),
                            }),
                            (0, i.jsx)(h.N, { className: D().root, containerClassName: D().content, children: (0, i.jsx)('div', { className: D().list, children: t }) }),
                        ],
                    });
                },
                O = n(65208).Y,
                j = { loadingState: b.G.IDLE, items: [] },
                { pageStoreProvider: G } = (0, s.W)({ createStore: (e) => O.create(j, e), patchKey: o.n.MIXES });
            var Y = n(48704),
                F = n(7420),
                V = n.n(F),
                K = n(50987),
                B = n(74648),
                U = n(98904),
                H = n(60266);
            let X = (e) => {
                    let { children: t } = e,
                        { contentScrollRef: n, setContentScrollRef: r } = (0, A.g)(),
                        a = (0, v.W)(),
                        { formatMessage: s } = (0, K.A)();
                    return (0, i.jsx)(y.h, {
                        scrollElement: n,
                        outerTitle: s({ id: 'entity-names.mixes' }),
                        children: (0, i.jsxs)('div', {
                            className: V().root,
                            children: [
                                (0, i.jsx)(k.Y, {
                                    variant: k.V.TEXT,
                                    withForwardControl: !1,
                                    withBackwardControl: a.canBack,
                                    children: (0, i.jsx)(p.t, {
                                        variant: 'h1',
                                        weight: 'bold',
                                        size: 'xl',
                                        lineClamp: 1,
                                        children: (0, i.jsx)(B.A, { id: 'entity-names.mixes' }),
                                    }),
                                }),
                                (0, i.jsx)(h.N, {
                                    ref: r,
                                    className: V().scrollableContent,
                                    containerClassName: V().scrollableContainer,
                                    children: (0, i.jsxs)('div', {
                                        className: V().container,
                                        children: [t, (0, i.jsx)(H.A, { children: (0, i.jsx)(U.w, { className: V().footer }) })],
                                    }),
                                }),
                            ],
                        }),
                    });
                },
                z = (0, W.PA)(() => {
                    let e = (0, s.s)(o.n.MIXES);
                    return (e.isNotFound && (0, a.notFound)(), (0, L.J)(e.isResolved), e.isNeededToLoad && (0, r.use)(e.getMixes(!0)), e.isRejected)
                        ? (0, i.jsx)(S.SomethingWentWrong, {})
                        : (0, i.jsx)(X, {
                              children: (0, i.jsx)(Y.n, { isShimmerVisible: e.isLoading, isShimmerActive: !0, mixes: e.items, shimmerCount: 10, className: V().items }),
                          });
                }),
                $ = () => (0, i.jsx)(X, { children: (0, i.jsx)(Y.n, { isShimmerVisible: !0, isShimmerActive: !0, mixes: [], shimmerCount: 10, className: V().items }) }),
                Q = () => {
                    let e = (0, a.useSearchParams)().get('navigationId');
                    return e
                        ? (0, i.jsx)(g, { children: (0, i.jsx)(r.Suspense, { fallback: (0, i.jsx)(M, {}), children: (0, i.jsx)(w, { navigationId: e }) }) })
                        : (0, i.jsx)(G, { children: (0, i.jsx)(r.Suspense, { fallback: (0, i.jsx)($, {}), children: (0, i.jsx)(z, {}) }) });
                };
        },
        14847: (e, t, n) => {
            'use strict';
            n.d(t, { SomethingWentWrong: () => L });
            var i = n(88800),
                r = n(65724),
                a = n(84961),
                s = n(53548),
                o = n(74648);
            n(30282);
            var l = n(80822),
                c = n(78126),
                d = n(17533),
                u = n(37848),
                x = n(31006),
                b = n(19696),
                N = n(97674),
                m = n(24767),
                _ = n(44230),
                g = n(4370),
                W = n(72288),
                h = n(97956),
                p = n(16689),
                S = n(74402),
                y = n(78940);
            let E = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var C = n(96856),
                P = n.n(C);
            let R = (0, a.PA)((e) => {
                let { className: t, withBackwardControl: n = !0, onBack: a } = e,
                    { slam: s } = (0, W.g)(),
                    { contentRef: l } = (0, _.g)(),
                    c = (0, y.Z)(g.Z.mymusicDownloadsTracks.href);
                return (0, i.jsxs)('div', {
                    className: (0, r.$)(P().root, t),
                    children: [
                        n &&
                            (0, i.jsx)(p.L, {
                                withBackwardFallback: '/',
                                className: (0, r.$)(P().navigation, { [P().navigation_desktop]: !l }),
                                withForwardControl: !1,
                                onBackwardClick: a,
                            }),
                        (0, i.jsxs)('div', {
                            className: (0, r.$)(P().content, { [P().content_shrink]: !n }),
                            children: [
                                (0, i.jsx)(S._, { className: P().image, src: E.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, i.jsxs)('div', {
                                    className: P().message,
                                    children: [
                                        (0, i.jsx)(N.t, {
                                            className: P().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, i.jsx)(o.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, i.jsx)(m.t, {
                                            className: P().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, i.jsx)(o.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                s.hasDownloadedTracks &&
                                    (0, i.jsx)(x.t, {
                                        className: P().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, i.jsx)(m.t, {
                                            className: P().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, i.jsx)(o.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var T = n(9184),
                v = n.n(T);
            let A = (0, a.PA)((e) => {
                    let { className: t, withBackwardControl: n = !0, onBack: a } = e,
                        u = (0, s.useContext)(W.P),
                        { contentRef: S } = (0, _.g)(),
                        y = null == u ? void 0 : u.experiments.checkExperiment(h.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let E = (0, d.I)(),
                        C = (0, s.useCallback)(() => {
                            (E({
                                actionType: l.ActionType.Refresh,
                                userInteractionType: l.UserInteractionType.Tap,
                                entityType: l.EntityTypes.Error,
                                entityId: l.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = g.Z.main.href));
                        }, [E]);
                    return y
                        ? (0, i.jsx)(R, { className: t, withBackwardControl: n, onBack: a })
                        : (0, i.jsxs)('div', {
                              className: (0, r.$)(v().root, t),
                              children: [
                                  n &&
                                      (0, i.jsx)(p.L, {
                                          withBackwardFallback: '/',
                                          className: (0, r.$)(v().navigation, { [v().navigation_desktop]: !S }),
                                          withForwardControl: !1,
                                          onBackwardClick: a,
                                      }),
                                  (0, i.jsxs)('div', {
                                      className: (0, r.$)(v().content, { [v().content_shrink]: !n }),
                                      children: [
                                          (0, i.jsx)(b.t, { className: v().icon, variant: 'attention', size: 'xxl' }),
                                          (0, i.jsx)(N.t, {
                                              className: (0, r.$)(v().title, v().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, i.jsx)(o.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, i.jsxs)(m.t, {
                                              className: (0, r.$)(v().text, v().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, i.jsx)(o.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, i.jsx)(x.t, {
                                              onClick: C,
                                              className: v().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, i.jsxs)(m.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, i.jsx)(o.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                L = (e) =>
                    (0, i.jsx)(u.a, {
                        pageId: l.AppScreen.ErrorScreen,
                        pageStyle: l.PageStyles.Fullscreen,
                        pagePlacement: l.PagePlacements.Fullscreen,
                        mainObjectType: l.DomainObjectType.NonApplicable,
                        mainObjectId: l.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, i.jsx)(A, { ...e }),
                    });
            L.displayName = 'SomethingWentWrong';
        },
        15253: (e, t, n) => {
            'use strict';
            n.d(t, { c: () => r });
            var i = n(42824),
                r = (function (e) {
                    return (
                        (e.Theme = 'theme'),
                        (e.AllowAnalyticsLogs = 'AllowAnalyticsLogs'),
                        (e.NavbarCollapsed = 'navbarCollapsed'),
                        (e.SessionHistoryState = 'sessionHistoryState'),
                        (e.SessionId = 'Session_id'),
                        (e.YmPlayerRepeatMode = 'ymPlayerRepeatMode'),
                        (e.YmPlayerVolume = 'ymPlayerVolume'),
                        (e.YmPlayerPrevVolume = 'ymPlayerPrevVolume'),
                        (e.YmPlayerShuffle = 'ymPlayerShuffle'),
                        (e.YmPlayerQuality = 'ymPlayerQuality'),
                        (e.YmUid = 'ymUid'),
                        (e.YandexLogin = 'yandex_login'),
                        (e.YandexUid = 'yandexuid'),
                        (e.Oauth = 'oauth'),
                        (e.OauthState = 'oauthState'),
                        (e.ForcedLoginAttempt = 'forcedLoginAttempt'),
                        (e.ForcedLoginSuppressed = 'forcedLoginSuppressed'),
                        (e.ArtistDonationButtonOnbordingShowed = 'ArtistDonationButtonOnbordingShowed'),
                        (e.TrailerButtonOnbordingShowed = 'TrailerButtonOnbordingShowed'),
                        (e.ConcertsTabOnboardingShowed = 'ConcertsTabOnboardingShowed'),
                        (e[(e.SavedUserLanguage = i.s)] = 'SavedUserLanguage'),
                        (e.ExEx = 'ExEx'),
                        (e.ContentRestrictionEnabled = 'contentRestrictionEnabled'),
                        (e.EqualizerConfig = 'EqualizerConfig'),
                        (e.EnableMetricsPluginDebugMode = 'EnableMetricsPluginDebugMode'),
                        (e.TechMetricsExportIntervalSeconds = 'PlayerMetricsExportIntervalSeconds'),
                        (e.EnableYnisonMetricsDebugMode = 'EnableYnisonMetricsDebugMode'),
                        (e.OverwrittenExperiments = 'overwrittenExperiments'),
                        (e.ServiceWorkerCacheEnabled = 'isServiceWorkerCacheEnabled'),
                        (e.Offer = 'offer'),
                        (e.OfflineMode = 'offlineMode'),
                        (e.NavbarDownloadBarIsHidden = 'navbarDownloadBarIsHidden'),
                        (e.OfflineDegradation = 'offlineDegradation'),
                        (e.DesktopPaywall = 'desktopPaywall'),
                        (e.LiteVersionMode = 'liteVersionMode'),
                        (e.DownloadMobileApp = 'downloadMobileApp'),
                        (e.MainPageEntryPointPlayedAnimations = 'mainPageEntryPointPlayedAnimations'),
                        (e.HideDeeplinkAndOnelink = 'hideDeeplinkAndOnelink'),
                        (e.YnisonDeviceId = 'ynisonDeviceId'),
                        (e.CrossFadeMode = 'crossFadeMode'),
                        (e.CustomPlayerThumbConfig = 'CustomPlayerThumbConfig'),
                        (e.BuySubscriptionParams = 'buySubscriptionParams'),
                        (e.EnableCrossfadeDebugMode = 'EnableCrossfadeDebugMode'),
                        (e.EnableBurstDebounceDebugMode = 'EnableBurstDebounceDebugMode'),
                        (e.ConcertLocation = 'concertLocation'),
                        (e.WizardRefresh = 'wizardRefresh'),
                        e
                    );
                })({});
        },
        15947: (e, t, n) => {
            'use strict';
            n.d(t, { U: () => o });
            var i = n(33580),
                r = n(28166),
                a = n(97261);
            let s = [i.cy.HTTP, i.cy.HTTPS, i.cy.MAILTO, i.cy.TEL, r.Lz],
                o = (e, t, n) => {
                    let o;
                    try {
                        o = new URL(t);
                    } catch (e) {
                        return null;
                    }
                    let l = (0, i.Rj)(e, { allowedProtocols: new Set([...s, o.protocol]), baseUrl: o.href });
                    return l.isAllowed
                        ? l.url.protocol === r.Lz
                            ? { type: a.I.DEEPLINK, href: e }
                            : '_blank' !== n && ((e, t) => e.protocol === t.protocol && e.hostname === t.hostname && e.port === t.port)(l.url, o)
                              ? { type: a.I.INTERNAL, href: e }
                              : { type: a.I.EXTERNAL, href: e }
                        : null;
                };
        },
        21127: (e, t, n) => {
            'use strict';
            n.d(t, { f: () => a });
            var i = n(40753),
                r = n(99150);
            let a = i.gK.model('MixItem', {
                id: i.gK.string,
                title: i.gK.string,
                weblink: i.gK.string,
                covers: i.gK.maybe(i.gK.array(i.gK.string)),
                imagesLayoutType: i.gK.enumeration(Object.values(r.R)),
            });
        },
        28166: (e, t, n) => {
            'use strict';
            n.d(t, { Lz: () => i, ov: () => r });
            let i = ''.concat('yandexmusic', ':'),
                r = ''.concat(i, '//');
        },
        34961: (e, t, n) => {
            'use strict';
            n.d(t, { W: () => _, s: () => g });
            var i = n(88800),
                r = n(84961),
                a = n(58390),
                s = n(53548),
                o = n(33580),
                l = n(39499),
                c = n(89108),
                d = n(70003),
                u = n(72288),
                x = n(16818);
            (0, r.eO)(!1);
            let b = (0, s.createContext)(null),
                N = (e) => {
                    let { children: t, store: n, storeKey: r } = e,
                        a = (0, s.useMemo)(() => ({ store: n, storeKey: r }), [n, r]);
                    return (0, i.jsx)(b.Provider, { value: a, children: t });
                },
                m = (e) => {
                    let { nonce: t, patchKey: n, patchesRef: r } = e;
                    return (
                        (0, a.useServerInsertedHTML)(() => {
                            let e = r.current;
                            return ((r.current = []), 0 === e.length)
                                ? null
                                : (0, i.jsx)('script', {
                                      'data-csp-hash': !0,
                                      dangerouslySetInnerHTML: {
                                          __html: ((e, t) =>
                                              "\n        window.__PAGE_STATE_PATCHES__ = window.__PAGE_STATE_PATCHES__ || {};\n        window.__PAGE_STATE_PATCHES__['"
                                                  .concat(e, "'] =\n            window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'] || [];\n        window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'].push(")
                                                  .concat((0, o.Gr)(t), ");\n        window.dispatchEvent(new Event('")
                                                  .concat(c.O, "'));\n    "))(n, e),
                                      },
                                      nonce: null != t ? t : void 0,
                                  });
                        }),
                        null
                    );
                },
                _ = (e) => {
                    let { createStore: t, patchKey: n } = e,
                        r = () => {
                            var e, t;
                            let i = null != (t = null == (e = window.__PAGE_STATE_PATCHES__) ? void 0 : e[n]) ? t : [];
                            return (window.__PAGE_STATE_PATCHES__ && delete window.__PAGE_STATE_PATCHES__[n], i);
                        };
                    return {
                        pageStoreProvider: (e) => {
                            let { children: a, nonce: s } = e,
                                o = (0, x.Y)(),
                                l = (0, u.g)(),
                                { store: b, patchesRef: _ } = (0, d.m)({
                                    createStore: () => t({ ...o, rootStore: l }),
                                    getPendingPatchBatches: r,
                                    patchesUpdatedEventName: c.O,
                                });
                            return (0, i.jsxs)(i.Fragment, {
                                children: [(0, i.jsx)(m, { nonce: s, patchKey: n, patchesRef: _ }), (0, i.jsx)(N, { store: b, storeKey: n, children: a })],
                            });
                        },
                    };
                };
            function g(e) {
                let { throwOnAbsence: t = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    n = (0, s.useContext)(b);
                if (!n || n.storeKey !== e) {
                    var i;
                    if (!t) return null;
                    throw new l.t('Page store context is missing or has unexpected key', {
                        code: 'E_CONTEXT_PAGE_STORE_NULL',
                        data: { actualStoreKey: null != (i = null == n ? void 0 : n.storeKey) ? i : 'null', expectedStoreKey: e },
                    });
                }
                return n.store;
            }
        },
        37670: (e, t, n) => {
            'use strict';
            n.d(t, { J: () => a });
            var i = n(53548);
            n(30282);
            var r = n(58390);
            let a = (e) => {
                let t = (0, r.usePathname)(),
                    [n, a] = (0, i.useState)(!1);
                ((0, i.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, i.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !n && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), a(!0));
                    }, [e, n, t]));
            };
        },
        37770: (e, t, n) => {
            'use strict';
            n.d(t, { V: () => c });
            var i = n(88800),
                r = n(65724),
                a = n(17392),
                s = n(1952),
                o = n(9590),
                l = n.n(o);
            let c = (e) => {
                let {
                    isActive: t,
                    className: n,
                    shimmerClassName: o,
                    round: c,
                    'aria-label': d,
                    centered: u,
                    withInfo: x = !0,
                    linesCount: b = 3,
                    withSubcover: N,
                    radius: m = 'l',
                } = e;
                return (0, i.jsxs)('div', {
                    'aria-label': d,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    className: (0, r.$)(l().root, n),
                    'data-test-id': a.S7.ENTITY_CARD_SHIMMER,
                    children: [
                        N && (0, i.jsx)(s.W, { isActive: t, className: l().subcover, radius: 'l' }),
                        (0, i.jsx)(s.W, { isActive: t, className: (0, r.$)(l().cover, o, { [l().cover_round]: c, [l().cover_withSubcover]: N }), radius: m }),
                        x &&
                            (0, i.jsx)('div', {
                                className: (0, r.$)(l().infoContainer, l()['content_linesCount_'.concat(b)], { [l().infoContainer_centered]: u }),
                                children: (0, i.jsx)(s.W, { isActive: t, className: (0, r.$)(l().title, { [l().title_withSubcover]: N }), radius: 's' }),
                            }),
                    ],
                });
            };
        },
        40989: (e) => {
            e.exports = {
                root: 'MixCard_root__9tPLV',
                header: 'MixCard_header__j7Zpo',
                title: 'MixCard_title__nhghp',
                cover: 'MixCard_cover__oSu73',
                covers: 'MixCard_covers__S61hz',
                covers_stack: 'MixCard_covers_stack__VeHDp',
                covers_radial: 'MixCard_covers_radial__orE40',
            };
        },
        41928: (e, t, n) => {
            'use strict';
            n.d(t, { B: () => a, N: () => s });
            var i = n(53548),
                r = n(39499);
            let a = (0, i.createContext)(null);
            function s() {
                let e = (0, i.useContext)(a);
                if (null === e) throw new r.t('Container cannot be null, please add a context provider', { code: 'E_CONTEXT_CONTAINER_NULL' });
                return e;
            }
        },
        44230: (e, t, n) => {
            'use strict';
            n.d(t, { M: () => r, g: () => a });
            var i = n(53548);
            let r = (0, i.createContext)({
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
                a = () => (0, i.useContext)(r);
        },
        46079: (e, t, n) => {
            'use strict';
            n.d(t, { j: () => i });
            let i = (0, n(53548).createContext)({ isPrefetchDisabled: !0, isPrefetchOnHover: !1 });
        },
        46809: (e, t, n) => {
            Promise.resolve().then(n.bind(n, 13950));
        },
        47386: (e) => {
            e.exports = { root: 'Genre_root__80dlk', link: 'Genre_link__Wewaq', linkTitle: 'Genre_linkTitle__ORAsw', list: 'Genre_list__C2Pxf' };
        },
        48704: (e, t, n) => {
            'use strict';
            n.d(t, { n: () => N });
            var i = n(88800),
                r = n(65724),
                a = n(84961),
                s = n(53548),
                o = n(74648),
                l = n(17392),
                c = n(97674),
                d = n(84273),
                u = n(1698),
                x = n(70662),
                b = n.n(x);
            let N = (0, a.PA)((e) => {
                let { isShimmerVisible: t, isShimmerActive: n, withTitle: a, mixes: x, shimmerCount: N = 5, className: m } = e,
                    _ = (0, s.useMemo)(
                        () =>
                            t
                                ? (0, i.jsx)(u.e, { isActive: n, round: !1, centered: !1, withInfo: !1, count: N })
                                : x.map((e) => (0, i.jsx)(d.N, { title: e.title, weblink: e.weblink, covers: e.covers, imagesLayoutType: e.imagesLayoutType }, e.id)),
                        [n, t, x, N],
                    );
                return (0, i.jsxs)('div', {
                    'data-test-id': l.e8.mixes.MIXES_GRID_CONTAINER,
                    children: [
                        a &&
                            (0, i.jsx)(c.t, {
                                className: b().mixesTitle,
                                size: 's',
                                weight: 'bold',
                                variant: 'h3',
                                'data-test-id': l.e8.mixes.MIXES_GRID_HEADER,
                                children: (0, i.jsx)(o.A, { id: 'entity-names.mixes' }),
                            }),
                        (0, i.jsx)('div', { className: (0, r.$)(b().mixesGrid, m), children: _ }),
                    ],
                });
            });
        },
        51072: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => a });
            var i = n(4182),
                r = n(3150);
            let a = (e, t, n) => {
                switch (e) {
                    case r.j.YANDEX:
                        if (t === i.r.RU || t === i.r.KZ || t === i.r.KG) return 'https://ya.ru';
                        return;
                    case r.j.YANDEX_PROJECTS:
                        if (t === i.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(n);
                    case r.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(n);
                    case r.j.COPYRIGHT_HOLDER:
                        if (t === i.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(n);
                    case r.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(n);
                    case r.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case r.j.HELP:
                        if (t === i.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(n);
                    case r.j.PRIVACY_POLICY:
                        if (t === i.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(n);
                    case r.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === i.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case r.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === i.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case r.j.PAYWALL_CASHBACK_TERMS:
                        if (t === i.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case r.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case r.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(t, '/support/plus');
                }
            };
        },
        53892: (e, t, n) => {
            'use strict';
            n.d(t, { n: () => i });
            let i = {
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
        59497: (e, t, n) => {
            'use strict';
            n.d(t, { X: () => a });
            var i = n(40753),
                r = n(74773);
            let a = i.gK.model('LoadingState', { loadingState: i.gK.enumeration(Object.values(r.G)) }).views((e) => ({
                get isNeededToLoad() {
                    return e.loadingState === r.G.IDLE;
                },
                get isLoading() {
                    return e.loadingState === r.G.PENDING;
                },
                get isResolved() {
                    return e.loadingState === r.G.RESOLVE;
                },
                get isRejected() {
                    return e.loadingState === r.G.REJECT;
                },
            }));
        },
        60266: (e, t, n) => {
            'use strict';
            n.d(t, { A: () => s });
            var i = n(88800);
            n(30282);
            var r = n(11006),
                a = n.n(r);
            let s = (e) => {
                let { children: t } = e;
                return (0, i.jsx)('footer', { className: a().empty });
            };
        },
        62293: (e, t, n) => {
            'use strict';
            n.d(t, { v: () => r });
            var i = n(97956);
            let r = (e) => {
                let { checkExperiment: t, getDisclaimerContent: n, getExplicitContent: r, userRegion: a } = e;
                return 'ru' === a && t(i.z.WebNextFooterDisclaimer, 'on') ? n() : r();
            };
        },
        65208: (e, t, n) => {
            'use strict';
            n.d(t, { Y: () => d });
            var i = n(40753),
                r = n(89916),
                a = n(58522),
                s = n(21127),
                o = n(74773),
                l = n(59497),
                c = n(99159);
            let d = i.gK
                .compose(i.gK.model('Mixes', { items: i.gK.array(s.f), errorStatusCode: i.gK.maybeNull(i.gK.number) }), l.X)
                .views((e) => ({
                    get isLoading() {
                        return e.isNeededToLoad || e.loadingState === o.G.PENDING;
                    },
                    get isNotFound() {
                        let t = e.isResolved && 0 === e.items.length;
                        return e.errorStatusCode === r.X1.NOT_FOUND || t;
                    },
                }))
                .actions((e) => ({
                    getMixes: (0, i.L3)(function* (t) {
                        let { landingResource: n, modelActionsLogger: s } = (0, i._$)(e);
                        if (e.loadingState !== o.G.PENDING)
                            try {
                                e.loadingState = o.G.PENDING;
                                let r = yield n.getBlock({ source: { uri: '/landing/block/mixes', fullList: t }, type: a.t.MIXES });
                                ((e.items = { items: (0, i.wg)(r.items.map((e) => (0, c.J)(e.data))) }.items), (e.loadingState = o.G.RESOLVE));
                            } catch (t) {
                                (s.error(t),
                                    t instanceof r.GX && (t.statusCode === r.X1.NOT_FOUND || t.statusCode === r.X1.BAD_REQUEST) && (e.errorStatusCode = r.X1.NOT_FOUND),
                                    e.loadingState !== o.G.IDLE && (e.loadingState = o.G.REJECT));
                            }
                    }),
                }));
        },
        65938: (e) => {
            e.exports = {
                root: 'GenresPage_root__LhP_S',
                shimmerTitle: 'GenresPage_shimmerTitle__4j8uH',
                content: 'GenresPage_content__yhKrQ',
                list: 'GenresPage_list__l2Cuc',
                genreShimmer: 'GenresPage_genreShimmer__1x3bp',
            };
        },
        69630: (e, t, n) => {
            'use strict';
            n.d(t, { h: () => u });
            var i = n(88800),
                r = n(61013),
                a = n(84961),
                s = n(53548),
                o = n(5332),
                l = n(72288),
                c = n(63807);
            let d = (e) => {
                    let { element: t, scrollTop: n, isMobile: i } = e,
                        r = 0.6 * t.clientHeight;
                    return n + (i ? 60 : 76) >= t.offsetTop + r;
                },
                u = (0, a.PA)((e) => {
                    let { children: t, scrollElement: n, outerTitle: a = '', headerElement: u, headerThreshold: x, shouldHideHeader: b } = e,
                        [N, m] = (0, s.useState)(a),
                        [_, g] = (0, s.useState)(null),
                        [W, h] = (0, s.useState)(null),
                        [p, S] = (0, s.useState)(null),
                        [y, E] = (0, s.useState)(!1),
                        [C, P] = (0, s.useState)(!1),
                        [R, T] = (0, s.useState)(!1),
                        [v, A] = (0, s.useState)(!1),
                        {
                            settings: { isMobile: L },
                        } = (0, l.g)();
                    (0, s.useLayoutEffect)(() => {
                        m(a);
                    }, [a]);
                    let k = (0, s.useCallback)(() => {
                        let e = null != x ? x : 10,
                            t = u ? Number(u.offsetTop) - e : e;
                        t < 0 && (t = 0);
                        let i = (e) => {
                            (T(e > t),
                                b && A(e > 30),
                                (null == _ ? void 0 : _.current) && E(d({ element: null == _ ? void 0 : _.current, scrollTop: e, isMobile: L })),
                                (null == W ? void 0 : W.current) && P(d({ element: null == W ? void 0 : W.current, scrollTop: e, isMobile: L })));
                        };
                        L ? i(window.scrollY) : n && i(n.scrollTop);
                    }, [x, u, L, b, _, W, n]);
                    (0, s.useEffect)(() => {
                        L ? 0 === window.scrollY && T(!1) : (n && 0 !== n.scrollTop) || T(!1);
                    }, [n, null == n ? void 0 : n.scrollTop, L]);
                    let f = (0, s.useMemo)(() => (L ? { onScroll: (0, r.A)(k, 200) } : { onScroll: (0, r.A)(k, 200), elementRef: n }), [k, n, L]);
                    (0, o.L)(f);
                    let D = (0, s.useMemo)(
                        () => ({
                            title: N,
                            setTitle: m,
                            titleElement: _,
                            scrollElement: L ? null : n,
                            setTitleElement: g,
                            childElement: W,
                            setChildElement: h,
                            child: p,
                            setChild: S,
                            isScrolledChild: C,
                            isScrolledTitle: y,
                            isScrolling: R,
                            isHeaderHidden: v,
                        }),
                        [N, y, _, n, R, L, p, W, C, v],
                    );
                    return (0, i.jsx)(c.B.Provider, { value: D, children: t });
                });
        },
        70662: (e) => {
            e.exports = { mixesTitle: 'MixesGrid_mixesTitle__QawnL', mixesGrid: 'MixesGrid_mixesGrid__uZQtt' };
        },
        78940: (e, t, n) => {
            'use strict';
            (n.d(t, { Z: () => l }), n(30282));
            var i = n(58390),
                r = n(18755),
                a = n(67174),
                s = n(15947),
                o = n(97261);
            let l = (e) => {
                let t = (0, i.useRouter)(),
                    { href: n, target: l } = (0, a.u)(e);
                return (0, r.c)((e) => {
                    let i = (0, s.U)(n, window.location.href, l);
                    if (!i) {
                        null == e || e.preventDefault();
                        return;
                    }
                    (null != e && e.metaKey) ||
                        (null != e && e.ctrlKey) ||
                        (null != e && e.shiftKey) ||
                        (i.type === o.I.EXTERNAL || i.type === o.I.DEEPLINK
                            ? ((e) => {
                                  let { target: t, rel: n } = (0, a.u)(e, { options: { isExternalLink: !0 } });
                                  window.open(e, t, n);
                              })(i.href)
                            : t.push(i.href));
                });
            };
        },
        84273: (e, t, n) => {
            'use strict';
            n.d(t, { N: () => N });
            var i = n(88800),
                r = n(65724),
                a = n(84961),
                s = n(17392),
                o = n(99150),
                l = n(74402),
                c = n(15757),
                d = n(24767),
                u = n(91292),
                x = n(40989),
                b = n.n(x);
            let N = (0, a.PA)((e) => {
                let { className: t, title: n, weblink: a, covers: x = [], coverSize: N = 100, imagesLayoutType: m, headingVariant: _ = 'h3' } = e;
                return (0, i.jsx)(u.N, {
                    href: a,
                    'data-test-id': s.OA.mix.MIX_CARD,
                    children: (0, i.jsxs)(c.t, {
                        className: (0, r.$)(b().root, t),
                        radius: 'l',
                        children: [
                            (0, i.jsx)('div', {
                                className: b().header,
                                children: (0, i.jsx)(d.t, {
                                    variant: _,
                                    size: 'xs',
                                    weight: 'bold',
                                    className: b().title,
                                    lineClamp: 2,
                                    'data-test-id': s.OA.mix.MIX_CARD_HEADER,
                                    children: n,
                                }),
                            }),
                            (0, i.jsxs)('div', {
                                className: (0, r.$)(b().covers, { [b().covers_radial]: m === o.R.RADIAL, [b().covers_stack]: m === o.R.STACK }),
                                'data-test-id': s.OA.mix.MIX_CARD_COVERS,
                                children: [
                                    (0, i.jsx)(l._, {
                                        src: x[2],
                                        withAvatarReplace: !0,
                                        fit: 'contain',
                                        className: b().cover,
                                        size: N,
                                        'data-test-id': s.OA.mix.MIX_CARD_COVER_IMAGE_3,
                                    }),
                                    (0, i.jsx)(l._, {
                                        src: x[1],
                                        withAvatarReplace: !0,
                                        fit: 'contain',
                                        className: b().cover,
                                        size: N,
                                        'data-test-id': s.OA.mix.MIX_CARD_COVER_IMAGE_2,
                                    }),
                                    (0, i.jsx)(l._, {
                                        src: x[0],
                                        withAvatarReplace: !0,
                                        fit: 'contain',
                                        className: b().cover,
                                        size: N,
                                        'data-test-id': s.OA.mix.MIX_CARD_COVER_IMAGE_1,
                                    }),
                                ],
                            }),
                        ],
                    }),
                });
            });
        },
        91292: (e, t, n) => {
            'use strict';
            n.d(t, { N: () => b });
            var i = n(88800),
                r = n(53548),
                a = n(12389),
                s = n.n(a),
                o = n(18755),
                l = n(59583),
                c = n(46079),
                d = n(67174);
            let u = (e) => {
                    let [t, n] = (0, r.useState)(!1),
                        a = (0, o.c)(() => {
                            n(!0);
                        });
                    return (0, i.jsx)(s(), { prefetch: t, ...e, onMouseEnter: a });
                },
                x = (e) => {
                    let { forwardedRef: t, href: n, component: a, ...o } = e,
                        { isPrefetchDisabled: x, isPrefetchOnHover: b } = (0, r.useContext)(c.j),
                        { href: N, target: m, rel: _ } = (0, d.u)(null != n ? n : ''),
                        g = (0, r.isValidElement)(a)
                            ? a
                            : (function (e, t, n) {
                                  return e ? (t ? (0, i.jsx)(s(), { prefetch: !1 }) : n ? (0, i.jsx)(u, { href: e }) : (0, i.jsx)(s(), {})) : (0, i.jsx)('a', {});
                              })(n, x, b);
                    return (0, i.jsx)(l.N, { ref: t, component: g, href: n ? N : void 0, target: m, rel: _, ...o });
                },
                b = (0, r.forwardRef)((e, t) => (0, i.jsx)(x, { ...e, forwardedRef: t }));
        },
        94144: (e, t, n) => {
            'use strict';
            n.d(t, { H: () => r, P: () => a });
            var i = n(53548);
            let r = (0, i.createContext)(null),
                a = () => (0, i.useContext)(r);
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
        97261: (e, t, n) => {
            'use strict';
            n.d(t, { I: () => i });
            var i = (function (e) {
                return ((e.INTERNAL = 'internal'), (e.EXTERNAL = 'external'), (e.DEEPLINK = 'deeplink'), e);
            })({});
        },
        97956: (e, t, n) => {
            'use strict';
            n.d(t, { z: () => i });
            var i = (function (e) {
                return (
                    (e.WebNextNewTrackModelInPlayer = 'WebNextNewTrackModelInPlayer'),
                    (e.WebNextNewTrackModelOnAlbumPage = 'WebNextNewTrackModelOnAlbumPage'),
                    (e.WebEditorsFeatures = 'WebEditorsFeatures'),
                    (e.WebNextAuthPerf = 'WebNextAuthPerf'),
                    (e.WebNextTagSandbox = 'WebNextTagSandbox'),
                    (e.WebNextServiceWorkerCache = 'WebNextServiceWorkerCache'),
                    (e.WebNextCacheFirstEndpoints = 'WebNextCacheFirstEndpoints'),
                    (e.WebNextUnauthorizedProbe = 'WebNextUnauthorizedProbe'),
                    (e.WebNextForcedLogin = 'WebNextForcedLogin'),
                    (e.WebNextBlockFullscreen = 'WebNextBlockFullscreen'),
                    (e.WebNextDisableCollection = 'WebNextDisableCollection'),
                    (e.WebNextDisableVibe = 'WebNextDisableVibe'),
                    (e.WebNextDisableVibeSettings = 'WebNextDisableVibeSettings'),
                    (e.WebNextProductWithoutRecommendation = 'WebNextProductWithoutRecommendation'),
                    (e.WebNextDisableSearch = 'WebNextDisableSearch'),
                    (e.WebNextDisableKids = 'WebNextDisableKids'),
                    (e.WebNextDisableNonMusic = 'WebNextDisableNonMusic'),
                    (e.WebNextDisablePlus = 'WebNextDisablePlus'),
                    (e.WebNextDisableSendPlaysOnTrackStart = 'WebNextDisableSendPlaysOnTrackStart'),
                    (e.WebNextPlayQueueDnD = 'WebNextPlayQueueDnD'),
                    (e.WebNextCollectionPlaylistsDnD = 'WebNextCollectionPlaylistsDnD'),
                    (e.WebNextCrackdownInterval = 'WebNextCrackdownInterval'),
                    (e.WebNextAdvertTest = 'WebNextAdvertTest'),
                    (e.WebNextBrandedPlayerErids = 'WebNextBrandedPlayerErids'),
                    (e.WebNextConcertsCashback = 'WebNextConcertsCashback'),
                    (e.WebNextBetaLabel = 'WebNextBetaLabel'),
                    (e.WebNextRewind2024 = 'WebNextRewind2024'),
                    (e.WebNextOfflineDegradation = 'WebNextOfflineDegradation'),
                    (e.WebNextLatestGenreAlbumsDegradation = 'WebNextLatestGenreAlbumsDegradation'),
                    (e.WebNextPlaylistFiltersDegradation = 'WebNextPlaylistFiltersDegradation'),
                    (e.WebNextUgcUploadDegradation = 'WebNextUgcUploadDegradation'),
                    (e.WebNextLibrarySyncLimits = 'WebNextLibrarySyncLimits'),
                    (e.WebNextDesktopPaywallInterval = 'WebNextDesktopPaywallInterval'),
                    (e.WebNextPaywallCrackdownInterval = 'WebNextPaywallCrackdownInterval'),
                    (e.WebNextShaderFallbackEnabled = 'WebNextShaderFallbackEnabled'),
                    (e.WebNextShaderV3 = 'WebNextShaderV3'),
                    (e.WebNextDisablePrefetchRequests = 'WebNextDisablePrefetchRequests'),
                    (e.WebNextDeleteIndexedDbPlaysStore = 'WebNextDeleteIndexedDbPlaysStore'),
                    (e.WebNextDeeplinksToMobile = 'WebNextDeeplinksToMobile'),
                    (e.WebNextDownloadAppFullscreen = 'WebNextDownloadAppFullscreen'),
                    (e.WebNextPromoLanding = 'WebNextPromoLanding'),
                    (e.WebNextPromoLandingCrackdownInterval = 'WebNextPromoLandingCrackdownInterval'),
                    (e.WebNextPromoLandingAdvert = 'WebNextPromoLandingAdvert'),
                    (e.WebNextAlbumImpulseBanner = 'WebNextAlbumImpulseBanner'),
                    (e.WebNextPlaylistImpulseBanner = 'WebNextPlaylistImpulseBanner'),
                    (e.WebNextArtistInfo = 'WebNextArtistInfo'),
                    (e.WebNextEnableSendLimitedEntityListToYnison = 'WebNextEnableSendLimitedEntityListToYnison'),
                    (e.WebNextPromoVeryBestRecommendations = 'WebNextPromoVeryBestRecommendations'),
                    (e.WebNextLegalRedirects = 'WebNextLegalRedirects'),
                    (e.WebNextLegalRedirectsToKG = 'WebNextLegalRedirectsToKG'),
                    (e.WebNextRemoveDuplicatePlays = 'WebNextRemoveDuplicatePlays'),
                    (e.WebNextVirtualSkeleton = 'WebNextVirtualSkeleton'),
                    (e.WebNextAlbumDonationButton = 'WebNextAlbumDonationButton'),
                    (e.WebNextAlbumNotModified = 'WebNextAlbumNotModified'),
                    (e.WebNextTrackNotModified = 'WebNextTrackNotModified'),
                    (e.WebNextDisableAds = 'WebNextDisableAds'),
                    (e.WebNextAlbumCPA = 'WebNextAlbumCPA'),
                    (e.WebNextPlusCPA = 'WebNextPlusCPA'),
                    (e.WebNextNewConcertCard = 'WebNextNewConcertCard'),
                    (e.NewConcertsTicketRedesign = 'newConcertsTicketRedesign'),
                    (e.WebNextConcertsTab = 'WebNextConcertsTab'),
                    (e.WebNextTracksPreload = 'WebNextTracksPreload'),
                    (e.WebNextResourcesFileInfo = 'WebNextResourcesFileInfo'),
                    (e.WebNextDisableConcertsTab = 'WebNextDisableConcertsTab'),
                    (e.WebNextFooterDisclaimer = 'WebNextFooterDisclaimer'),
                    (e.WebNextYnisonActivityInterception = 'WebNextYnisonActivityInterception'),
                    (e.WebNextYnisonEnabled = 'WebNextYnisonEnabled'),
                    (e.WebNextYnisonRestoreMusicAsVibe = 'WebNextYnisonRestoreMusicAsVibe'),
                    (e.WebNextVibeDescription = 'WebNextVibeDescription'),
                    (e.WebNextVibeTerminated = 'WebNextVibeTerminated'),
                    (e.WebNextConcertsTicketIcon = 'WebNextConcertsTicketIcon'),
                    (e.WebNextConcertPage = 'WebNextConcertPage'),
                    (e.WebNextCrossMediaPlayer = 'WebNextCrossMediaPlayer'),
                    (e.WebNextConcertTabOnboarding = 'WebNextConcertTabOnboarding'),
                    (e.WebNextPlusOptionsMarketplace = 'WebNextPlusOptionsMarketplace'),
                    (e.WebNextMarketLanding = 'WebNextMarketLanding'),
                    (e.ABTestIds = 'ABTestIds'),
                    (e.WebNextWaveAgentExperiment = 'WebNextWaveAgentExperiment'),
                    (e.WebNextUlitochka = 'WebNextUlitochka'),
                    (e.WebNextPromoLandingLayout = 'WebNextPromoLandingLayout'),
                    (e.WebNextToggleFavouritePlaylistVisibility = 'WebNextToggleFavouritePlaylistVisibility'),
                    (e.WebNextBrandedPlaylistsAxe = 'WebNextBrandedPlaylistsAxe'),
                    (e.WebNextNavbarExplicit = 'WebNextNavbarExplicit'),
                    (e.WebNextEnableSendFadeFieldsInPlays = 'WebNextEnableSendFadeFieldsInPlays'),
                    (e.WebNextYnisonInactiveTimerDesktop = 'WebNextYnisonInactiveTimerDesktop'),
                    (e.WebNextPaywallTopSection = 'WebNextPaywallTopSection'),
                    (e.WebNextPaywallBYTrackTransferText = 'WebNextPaywallBYTrackTransferText'),
                    (e.WebNextPaywallDisclaimer = 'WebNextPaywallDisclaimer'),
                    (e.WebNextSearchConcerts = 'WebNextSearchConcerts'),
                    (e.WebNextConcertsDetailsPage = 'WebNextConcertsDetailsPage'),
                    (e.WebNextYaspSourceLimit = 'WebNextYaspSourceLimit'),
                    (e.WebNextWaveLikesAndShares = 'WebNextWaveLikesAndShares'),
                    (e.WebNextWaveLikesAndSharesNdaLabel = 'WebNextWaveLikesAndSharesNdaLabel'),
                    // for PulseSync: BEGIN yellow play button experiment ID for mod settings
                    (e.WebNextPlayerBarYellowButton = 'WebNextPlayerBarYellowButton'),
                    // for PulseSync: END yellow play button experiment ID for mod settings
                    (e.WebNextNewWaveTab = 'WebNextNewWaveTab'),
                    (e.WebNextWavePauseState = 'WebNextWavePauseState'),
                    (e.WebNextNewWaveEntryPoint = 'WebNextNewWaveEntryPoint'),
                    (e.WebNextMainPlayerAnimation = 'WebNextMainPlayerAnimation'),
                    (e.WebNextPlayerTimecodeTooltip = 'WebNextPlayerTimecodeTooltip'),
                    (e.WebNextNdaLabelOnWaveTab = 'WebNextNdaLabelOnWaveTab'),
                    (e.WebNextPaidPerformancePaywallTopSection = 'WebNextPaidPerformancePaywallTopSection'),
                    (e.WebNextConcertsIdentityEventType = 'WebNextConcertsIdentityEventType'),
                    (e.WebNextWaveScreenWordsInWave = 'WebNextWaveScreenWordsInWave'),
                    (e.WebNextWaveScreenWordsInWaveBigReplica = 'WebNextWaveScreenWordsInWaveBigReplica'),
                    (e.WebNextReplicsLumenUI = 'WebNextReplicsLumenUI'),
                    (e.WebNextReplicsLumenOption = 'WebNextReplicsLumenOption'),
                    (e.WebNextWaveScreenWordsInWaveDirectLinks = 'WebNextWaveScreenWordsInWaveDirectLinks'),
                    (e.WebNextEnableSkipDebounce = 'WebNextEnableSkipDebounce'),
                    (e.WebNextYaspVersion15267 = 'WebNextYaspVersion15267'),
                    (e.WebNextQueryToVibe = 'WebNextQueryToVibe'),
                    (e.WebNextQueryToVibeXLumen = 'WebNextQueryToVibeXLumen'),
                    (e.WebNextQueryToVibeLumenOptionCheck = 'WebNextQueryToVibeLumenOptionCheck'),
                    (e.WebNextErrorAutoSkip = 'WebNextErrorAutoSkip'),
                    (e.WebNextConcertsLocation = 'WebNextConcertsLocation'),
                    (e.WebNextConcertsLocationAll = 'WebNextConcertsLocationAll'),
                    (e.WebNextDesktopWebFreemium = 'WebNextDesktopWebFreemium'),
                    (e.WebNextBatchFeedbacksOnVibeSettingsChange = 'WebNextBatchFeedbacksOnVibeSettingsChange'),
                    (e.WebNextSendRadioStartedOnVibeSettingsChange = 'WebNextSendRadioStartedOnVibeSettingsChange'),
                    (e.WebNextRadioStartedOnSessionCreation = 'WebNextRadioStartedOnSessionCreation'),
                    (e.WebNextStoreDeferredVibeFeedbacks = 'WebNextStoreDeferredVibeFeedbacks'),
                    (e.WebNextDeleteDeferredVibeFeedbacksStore = 'WebNextDeleteDeferredVibeFeedbacksStore'),
                    (e.WebNextYnisonNetworkMonitoring = 'WebNextYnisonNetworkMonitoring'),
                    (e.WebNextYnisonNewConnector = 'WebNextYnisonNewConnector'),
                    (e.WebNextCorrectRotorQueueParam = 'WebNextCorrectRotorQueueParam'),
                    (e.WebNextNewWaveWizard = 'WebNextNewWaveWizard'),
                    (e.WebNextWizardRefreshConfig = 'WebNextWizardRefreshConfig'),
                    (e.WebNextWizard3 = 'WebNextWizard3'),
                    (e.WebNextEnableSendOriginalContextInVibePlays = 'WebNextEnableSendOriginalContextInVibePlays'),
                    (e.WebNextWaveForTwo = 'WebNextWaveForTwo'),
                    (e.WebNextShowReportBug = 'WebNextShowReportBug'),
                    (e.WebNextTrackComplaintForm = 'WebNextTrackComplaintForm'),
                    (e.WebNextLandingSdk = 'WebNextLandingSdk'),
                    (e.WebNextYnisonUseConnectionType = 'WebNextYnisonUseConnectionType'),
                    (e.WebNextWaveForTwoOnboarding = 'WebNextWaveForTwoOnboarding'),
                    (e.WebNextAIContentReductionSetting = 'WebNextAIContentReductionSetting'),
                    (e.WebNextChildContentRestrictions = 'WebNextChildContentRestrictions'),
                    (e.WebNextQueryToVibeInputAnimation = 'WebNextQueryToVibeInputAnimation'),
                    (e.WebNextSendVibeFeedbacksWithTracks = 'WebNextSendVibeFeedbacksWithTracks'),
                    (e.WebNextArtistRecommendationsAutoScroll = 'WebNextArtistRecommendationsAutoScroll'),
                    (e.WebNextOtelTechMetrics = 'WebNextOtelTechMetrics'),
                    (e.WebNextMainPlayerTitle = 'WebNextMainPlayerTitle'),
                    (e.WebNextUnstableMusicScreen = 'WebNextUnstableMusicScreen'),
                    (e.WebNextLumenCollectionEntryPoint = 'WebNextLumenCollectionEntryPoint'),
                    (e.WebNextWebView = 'WebNextWebView'),
                    (e.WebNextYnisonV2 = 'WebNextYnisonV2'),
                    e
                );
            })({});
        },
        98904: (e, t, n) => {
            'use strict';
            n.d(t, { w: () => P });
            var i = n(88800),
                r = n(65724),
                a = n(84961),
                s = n(50987),
                o = n(30282),
                l = n(94144),
                c = n(51072),
                d = n(3150);
            let u = (e) => {
                let { formatMessage: t, language: n, tld: i, year: r } = e;
                return {
                    year: r,
                    yandexMusic: { id: d.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(d.j.YANDEX, i, n) },
                    yandexProjects: { id: d.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(d.j.YANDEX_PROJECTS, i, n) },
                };
            };
            var x = n(62293),
                b = n(99839);
            let N = (e) => e(new Date(), (0, b.m)());
            var m = n(51611),
                _ = n(72288),
                g = n(11006),
                W = n.n(g),
                h = n(17392),
                p = n(24767),
                S = n(91292);
            let y = (e) => {
                    let { className: t, data: n } = e;
                    return (0, i.jsxs)('div', {
                        className: (0, r.$)(W().copyrights, t),
                        'data-test-id': h.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, i.jsxs)(p.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: W().text,
                                children: [
                                    '\xa9 ',
                                    n.year,
                                    ' \xa0',
                                    (0, i.jsx)(S.N, {
                                        target: '_blank',
                                        href: n.yandexMusic.url,
                                        className: (0, r.$)(W().copyrightLink, W().yandexMusicLink),
                                        'data-test-id': h.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: n.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, i.jsx)(p.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, i.jsx)(S.N, {
                                target: '_blank',
                                href: n.yandexProjects.url,
                                className: W().copyrightLink,
                                'data-test-id': h.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: n.yandexProjects.title,
                            }),
                        ],
                    });
                },
                E = (e) => {
                    let { disclaimer: t, links: n } = e;
                    return (0, i.jsxs)('div', {
                        className: W().links,
                        children: [
                            (0, i.jsx)('ol', {
                                className: W().list,
                                'data-test-id': h.S7.FOOTER_LINKS_LIST,
                                children: n.map((e) => {
                                    let { id: t, title: n, url: r } = e;
                                    return (0, i.jsx)(
                                        'li',
                                        {
                                            className: W().item,
                                            children: (0, i.jsx)(S.N, { target: '_blank', href: r, className: W().link, 'data-test-id': h.S7.FOOTER_LINK, children: n }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, i.jsx)(p.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: W().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': h.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                C = (e) => {
                    let { className: t, data: n } = e;
                    return (0, i.jsxs)('footer', {
                        className: (0, r.$)(W().root, W().important, t),
                        'data-test-id': h.S7.FOOTER,
                        children: [(0, i.jsx)(E, { links: n.links, disclaimer: n.disclaimer }), (0, i.jsx)(y, { data: n.copyrights })],
                    });
                };
            (0, a.PA)((e) => {
                let { className: t } = e,
                    { location: n } = (0, _.g)(),
                    { formatDate: r, formatMessage: a } = (0, s.A)(),
                    { language: o } = (0, m.h)(),
                    l = u({ formatMessage: a, language: o, tld: n.tld, year: N(r) });
                return (0, i.jsx)(y, { className: t, data: l });
            });
            let P = (0, a.PA)((e) => {
                var t;
                let { className: n } = e,
                    { experiments: a, location: b, user: g } = (0, _.g)(),
                    { formatDate: h, formatMessage: p } = (0, s.A)(),
                    { isEnabled: S } = null != (t = (0, l.P)()) ? t : {},
                    { language: y } = (0, m.h)(),
                    E = ((e) => {
                        let { checkExperiment: t, formatMessage: n, isWebApplication: i, language: r, tld: a, userRegion: s, year: o } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: n, tld: i, language: r, userRegion: a } = e,
                                    s = { id: d.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(d.j.COPYRIGHT_HOLDER, i, r) },
                                    o = { id: d.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(d.j.PRIVACY_POLICY, i, r) },
                                    l = { id: d.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(d.j.AGREEMENT, i, r) },
                                    u = {
                                        id: d.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(d.j.RECOMMENDATION_RULES, i, r),
                                    },
                                    x = { id: d.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(d.j.HELP, i, r) },
                                    b = [s, l, u];
                                return (n && 'ru' === a && b.push(o), b.push(x), b);
                            })({ formatMessage: n, isWebApplication: i, language: r, tld: a, userRegion: s }),
                            disclaimer: (0, x.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => n({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => n({ id: 'footer.explicit-content' }),
                                userRegion: s,
                            }),
                            copyrights: u({ formatMessage: n, language: r, tld: a, year: o }),
                        };
                    })({
                        checkExperiment: (e, t) => a.checkExperiment(e, t),
                        formatMessage: p,
                        isWebApplication: o.$3,
                        tld: b.tld,
                        language: y,
                        userRegion: g.account.data.userSessionRegionIso,
                        year: N(h),
                    });
                return (0, i.jsx)(C, { className: (0, r.$)({ [W().root_withOffsetForDeeplink]: S }, n), data: E });
            });
        },
        99159: (e, t, n) => {
            'use strict';
            n.d(t, { J: () => r });
            var i = n(40753);
            let r = (e) => {
                var t;
                return {
                    id: e.id,
                    title: e.title,
                    weblink: null != (t = e.action.weblink) ? t : '',
                    covers: (0, i.wg)(e.covers || []),
                    imagesLayoutType: e.style.imagesLayoutType,
                };
            };
        },
        99839: (e, t, n) => {
            'use strict';
            n.d(t, { m: () => i });
            let i = () => ({ year: 'numeric' });
        },
    },
    (e) => {
        (e.O(0, [4262, 1268, 9467, 3776, 1405, 692, 6706, 4487, 4786, 6389, 4212, 9598, 5452, 9306, 9683, 5200, 3317, 819, 763, 2670, 7358], () => e((e.s = 46809))),
            (_N_E = e.O()));
    },
]);

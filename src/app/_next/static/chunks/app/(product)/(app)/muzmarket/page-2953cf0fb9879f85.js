(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7889],
    {
        12: (e, t, o) => {
            'use strict';
            o.d(t, { MuzmarketPage: () => p });
            var i = o(88800),
                n = o(84961),
                r = o(53548),
                a = o(50987),
                s = o(58390),
                l = o(17392),
                c = o(4086),
                b = o(41928),
                N = o(4370),
                W = o(72288),
                u = o(69704),
                x = o(97956),
                d = o(34303),
                m = o(53054),
                P = o.n(m);
            let p = (0, n.PA)(() => {
                var e, t;
                let o = (0, b.N)(),
                    { experiments: n, location: m, user: p, settings: k } = (0, W.g)(),
                    { theme: y } = (0, u.W)(),
                    { formatMessage: R } = (0, a.A)(),
                    [T, C] = (0, r.useState)(!1),
                    g = o.get(c.V4),
                    S = null == (t = n.getExperiment(x.z.WebNextMarketLanding)) || null == (e = t.value) ? void 0 : e.params,
                    h = (0, r.useMemo)(() => {
                        if (!T || !y) return null;
                        let e = new URL('/page/muz_market', g.market.host);
                        return (
                            'string' == typeof S && (e.search = new URLSearchParams(S).toString()),
                            e.searchParams.set('isMusicIntegration', '1'),
                            e.searchParams.set('withMusicDarkBackground', '1'),
                            e.searchParams.set('themeVariantKey', y),
                            e.searchParams.set(d.K.UTM_SOURCE, 'muz_market'),
                            e.href
                        );
                    }, [g.market.host, T, S, y]);
                return ((0, r.useEffect)(() => {
                    C(!0);
                }, []),
                (n.checkExperiment(x.z.WebNextMarketLanding, 'on') && 'ru' === m.tld && p.isAuthorized && !k.isMobile) || (0, s.redirect)(N.Z.main.href),
                h)
                    ? (0, i.jsx)('iframe', {
                          src: h,
                          title: R({ id: 'navigation.page-muzmarket' }),
                          className: P().root,
                          referrerPolicy: 'no-referrer',
                          sandbox: 'allow-forms allow-modals allow-popups allow-scripts allow-same-origin',
                          allow: 'clipboard-read clipboard-write',
                          'data-test-id': l.Xk.muzmarket.MUZMARKET_PAGE,
                      })
                    : null;
            });
        },
        4086: (e, t, o) => {
            'use strict';
            o.d(t, {
                $$: () => eW,
                $5: () => em,
                $8: () => I,
                $I: () => P,
                $Y: () => eF,
                A4: () => d,
                CN: () => es,
                CR: () => m,
                DP: () => L,
                DT: () => eE,
                DV: () => ep,
                E: () => g,
                EN: () => i,
                Ez: () => ed,
                G4: () => s,
                GB: () => p,
                GV: () => h,
                Hm: () => b,
                JM: () => eb,
                K1: () => X,
                LC: () => eC,
                Lb: () => T,
                Lk: () => eN,
                N1: () => ek,
                NN: () => K,
                O9: () => V,
                OP: () => x,
                Oo: () => M,
                P0: () => v,
                P1: () => el,
                PL: () => eA,
                QG: () => _,
                RD: () => ez,
                RG: () => e_,
                S1: () => r,
                SD: () => $,
                SX: () => eg,
                TD: () => eT,
                TK: () => c,
                Tq: () => ew,
                U2: () => E,
                UB: () => eM,
                Ut: () => q,
                V3: () => y,
                V4: () => D,
                VR: () => eB,
                W5: () => eh,
                WA: () => Z,
                X4: () => F,
                X8: () => Y,
                Xc: () => en,
                Z_: () => l,
                Zf: () => n,
                Zi: () => eL,
                Zl: () => ea,
                _1: () => k,
                aE: () => J,
                by: () => ef,
                c9: () => ei,
                cI: () => eV,
                cZ: () => er,
                dA: () => eO,
                dh: () => eS,
                en: () => et,
                eu: () => j,
                ff: () => ey,
                gd: () => ex,
                gu: () => N,
                iP: () => eU,
                jQ: () => eo,
                ki: () => ee,
                mD: () => a,
                mr: () => u,
                nM: () => H,
                ni: () => eY,
                ok: () => B,
                oo: () => A,
                qN: () => G,
                qT: () => eP,
                qt: () => S,
                re: () => ec,
                ro: () => Q,
                s_: () => ev,
                sv: () => eu,
                tz: () => C,
                u2: () => eR,
                uM: () => eD,
                vH: () => O,
                vg: () => eI,
                wH: () => U,
                wK: () => R,
                xF: () => f,
                y$: () => W,
                yq: () => z,
                zj: () => w,
            });
            let i = 'AfterTrackResource',
                n = 'Logger',
                r = 'TechMetricsLogger',
                a = 'OtelSdk',
                s = 'PlayerMetricsReporter',
                l = 'TechMetricsTelemetry',
                c = 'ModelActionsLogger',
                b = 'HttpClient',
                N = 'HttpBeaconClient',
                W = 'Slam',
                u = 'UgcUploadHttpClient',
                x = 'BaseResourceHttpClient',
                d = 'ResourceHttpClient',
                m = 'ResourceBeaconClient',
                P = 'AccountResource',
                p = 'OutageNoticeResource',
                k = 'UsersResource',
                y = 'LandingResource',
                R = 'LandingBlocksResource',
                T = 'Landing3Resource',
                C = 'AlbumResource',
                g = 'SlidesResource',
                S = 'MusicExternalApiPrefixUrl',
                h = 'MusicResourceFactory',
                D = 'PublicConfig',
                f = 'ServerConfig',
                v = 'TokenConfig',
                A = 'Storage',
                L = 'CookieStorage',
                E = 'LocalStorage',
                I = 'LibraryResource',
                w = 'LumenResource',
                M = 'TracksResource',
                O = 'SessionStorage',
                F = 'TopResource',
                V = 'ArtistsResource',
                _ = 'Authorization',
                U = 'RedAlertResource',
                B = 'RotorResource',
                Y = 'WaveResource',
                z = 'SearchResource',
                K = 'SearchPlaylistResource',
                G = 'PlaylistResource',
                Q = 'PlaylistsResource',
                H = 'PinResource',
                q = 'MetatagsResource',
                X = 'TagResource',
                j = 'FeedResource',
                $ = 'Wizard3Resource',
                Z = 'CONTAINER_USER_ID_TOKEN',
                J = 'PinsResource',
                ee = 'MusicHistoryResource',
                et = 'ChartResource',
                eo = 'ClipsResource',
                ei = 'DynamicPagesResource',
                en = 'CONTAINER_I18N_STORAGE',
                er = 'LyricViewsResource',
                ea = 'NonMusicResource',
                es = 'DonationResource',
                el = 'LoaderResource',
                ec = 'PrefixlessResource',
                eb = 'StreamsResource',
                eN = 'FiltersResource',
                eW = 'UgcResource',
                eu = 'CollectionResource',
                ex = 'AdsResource',
                ed = 'PersonalResource',
                em = 'AvailabilityResource',
                eP = 'GetFileInfoResource',
                ep = 'ResourcesFileInfoResource',
                ek = 'DisclaimersResource',
                ey = 'DisclaimerDictionary',
                eR = 'FamilyResource',
                eT = 'ChildrenLandingResource',
                eC = 'TelemetryResource',
                eg = 'Env',
                eS = 'PromoResource',
                eh = 'RumResource',
                eD = 'AcqOffers',
                ef = 'Ynison',
                ev = 'YnisonNewConnector',
                eA = 'LabelsResource',
                eL = 'RequestExecutionContext',
                eE = 'ConcertsResource',
                eI = 'YaMetrikaController',
                ew = 'RumTransport',
                eM = 'YaMetrikaTransport',
                eO = 'WordsResource',
                eF = 'WheelResource',
                eV = 'ServiceWorkerUrl',
                e_ = 'MocksInitializer',
                eU = 'CacheWorker',
                eB = 'NetworkMonitorFactory',
                eY = 'SkeletonSdk',
                ez = 'TagSandbox';
        },
        4370: (e, t, o) => {
            'use strict';
            o.d(t, { Z: () => n });
            var i = o(67174);
            let n = {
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
        30282: (e, t, o) => {
            'use strict';
            o.d(t, { sK: () => k, NN: () => n, $3: () => i, CP: () => b, tE: () => N, Ef: () => W, $5: () => x, IU: () => y, tk: () => d.t, u0: () => p });
            let i = !1,
                n = !0;
            var r = o(9519),
                a = o(39499);
            class s extends a.t {
                constructor(e = 'Internal error', { code: t = 'E_CONFIG', ...o } = {}) {
                    (super(e, { code: t, ...o }), (0, r._)(this, 'name', 'ConfigException'), Object.setPrototypeOf(this, s.prototype));
                }
            }
            class l extends s {
                constructor(e) {
                    (super('The configuration file for environment "'.concat(e, '" does not exist.'), { code: 'E_CONFIG_FILE_NOT_FOUND' }),
                        (0, r._)(this, 'name', 'NotFoundConfigException'),
                        Object.setPrototypeOf(this, l.prototype));
                }
            }
            let c = (function (e) {
                    let { manifest: t, getConfig: o } = e,
                        i = new Map();
                    return (e) => {
                        let n = i.get(e);
                        if (n) return n;
                        if (!Object.hasOwn(t, e)) return Promise.reject(new l(e));
                        let r = t[e]().then(o);
                        return (i.set(e, r), r);
                    };
                })({
                    manifest: {
                        development: () => Promise.all([o.e(3075), o.e(6904), o.e(1223), o.e(7689), o.e(3127), o.e(7906)]).then(o.bind(o, 27906)),
                        qa: () => Promise.all([o.e(3075), o.e(6904), o.e(1223), o.e(7689), o.e(3127), o.e(2978)]).then(o.bind(o, 82978)),
                        stress: () => Promise.all([o.e(3075), o.e(6904), o.e(1223), o.e(7689), o.e(3127), o.e(3552)]).then(o.bind(o, 13552)),
                        production: () => Promise.all([o.e(3075), o.e(6904), o.e(1223), o.e(7689), o.e(3127), o.e(3760)]).then(o.bind(o, 33760)),
                    },
                    getConfig: (e) => {
                        let { config: t } = e;
                        return t;
                    },
                }),
                b = (e, t) => ''.concat(e, '/').concat(t || '1.0.0'),
                N = (e, t) => (t ? e.afisha.clientId[t] : e.afisha.clientId.web);
            function W(e, t) {
                return t ? e.player.secretKey[t] : '';
            }
            var u = o(49124);
            let x = () => {
                let e = 'window.location.pathname',
                    t = u.env.APP_VERSION || '',
                    o = 'production';
                return {
                    rumSettings: {
                        rumId: 'ru.music.frontend.desktop',
                        project: 'music.frontend.desktop',
                        service: 'frontend-desktop',
                        platform: 'desktop',
                        page: e,
                        heroElement: 'body',
                        version: t,
                        environment: o,
                    },
                    errorBooster: {
                        project: 'music.frontend.desktop',
                        platform: 'desktop',
                        page: e,
                        version: t,
                        environment: o,
                        unhandledRejection: !0,
                        uncaughtException: !0,
                        resourceFails: !0,
                    },
                };
            };
            var d = o(71242),
                m = o(10285),
                P = o(42668);
            let p = (e, t, o) => {
                let { allowCustomPrefixUrl: i, prefixUrl: n } = e.resources.musicExternalApi,
                    r = i && 'string' == typeof o && o.length > 0 ? o : n;
                return (0, m.r)(r, t, P.B);
            };
            var k = (function (e) {
                return ((e.WEB = 'YandexMusicWebNext'), (e.DESKTOP = 'YandexMusicDesktopApp'), e);
            })({});
            let y = async (e) => ({ env: e, publicConfig: await c(e) });
        },
        34303: (e, t, o) => {
            'use strict';
            o.d(t, { K: () => i });
            var i = (function (e) {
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
        41928: (e, t, o) => {
            'use strict';
            o.d(t, { B: () => r, N: () => a });
            var i = o(53548),
                n = o(39499);
            let r = (0, i.createContext)(null);
            function a() {
                let e = (0, i.useContext)(r);
                if (null === e) throw new n.t('Container cannot be null, please add a context provider', { code: 'E_CONTEXT_CONTAINER_NULL' });
                return e;
            }
        },
        47446: (e, t, o) => {
            Promise.resolve().then(o.bind(o, 12));
        },
        53054: (e) => {
            e.exports = { root: 'MuzmarketPage_root__D49hC' };
        },
        69704: (e, t, o) => {
            'use strict';
            o.d(t, { D: () => n, W: () => r });
            var i = o(53548);
            let n = (0, i.createContext)({ theme: null, setTheme: () => {} }),
                r = () => (0, i.useContext)(n);
        },
        71242: (e, t, o) => {
            'use strict';
            o.d(t, { t: () => i });
            let i = {
                statusCodes: {
                    408: { retryPolicy: 'constant-backoff', attempts: [2e3] },
                    429: { retryPolicy: 'constant-backoff', attempts: [2e3] },
                    500: { retryPolicy: 'constant-backoff', attempts: [1e3] },
                    502: { retryPolicy: 'constant-backoff', attempts: [1e3] },
                    503: { retryPolicy: 'constant-backoff', attempts: [1e3] },
                    504: { retryPolicy: 'constant-backoff', attempts: [2e3] },
                    NON_HTTP_ERROR: { retryPolicy: 'constant-backoff', attempts: [1e3] },
                    TIMEOUT: { retryPolicy: 'constant-backoff', attempts: [500] },
                },
                totalRequestsLimit: 2,
            };
        },
        72288: (e, t, o) => {
            'use strict';
            o.d(t, { P: () => r, g: () => a });
            var i = o(53548),
                n = o(39499);
            let r = (0, i.createContext)(null);
            function a() {
                let e = (0, i.useContext)(r);
                if (null === e) throw new n.t('Store cannot be null, please add a context provider', { code: 'E_CONTEXT_STORE_NULL' });
                return e;
            }
        },
        97956: (e, t, o) => {
            'use strict';
            o.d(t, { z: () => i });
            var i = (function (e) {
                return (
                    (e.WebNextNewTrackModelOnAlbumPage = 'WebNextNewTrackModelOnAlbumPage'),
                    (e.WebEditorsFeatures = 'WebEditorsFeatures'),
                    (e.WebNextAuthPerf = 'WebNextAuthPerf'),
                    (e.WebNextTagSandbox = 'WebNextTagSandbox'),
                    (e.WebNextServiceWorkerCache = 'WebNextServiceWorkerCache'),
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
                    (e.WebNextSlidesPage = 'WebNextSlidesPage'),
                    (e.WebNextSlidesWebview = 'WebNextSlidesWebview'),
                    (e.WebNextYnisonInactiveTimerDesktop = 'WebNextYnisonInactiveTimerDesktop'),
                    (e.WebNextPaywallTopSection = 'WebNextPaywallTopSection'),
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
                    (e.WebNextNewWaveTabFeedbackForm = 'WebNextNewWaveTabFeedbackForm'),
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
                    (e.WebNextWizard3 = 'WebNextWizard3'),
                    (e.WebNextTrackModalCloseOnNavigate = 'WebNextTrackModalCloseOnNavigate'),
                    (e.WebNextEnableSendOriginalContextInVibePlays = 'WebNextEnableSendOriginalContextInVibePlays'),
                    (e.WebNextWaveForTwo = 'WebNextWaveForTwo'),
                    (e.WebNextTrackComplaintForm = 'WebNextTrackComplaintForm'),
                    (e.WebNextLandingSdk = 'WebNextLandingSdk'),
                    (e.WebNextYnisonUseConnectionType = 'WebNextYnisonUseConnectionType'),
                    (e.WebNextWaveForTwoOnboarding = 'WebNextWaveForTwoOnboarding'),
                    (e.WebNextAIContentReductionSetting = 'WebNextAIContentReductionSetting'),
                    (e.WebNextQueryToVibeInputAnimation = 'WebNextQueryToVibeInputAnimation'),
                    (e.WebNextSendVibeFeedbacksWithTracks = 'WebNextSendVibeFeedbacksWithTracks'),
                    (e.WebNextArtistRecommendationsAutoScroll = 'WebNextArtistRecommendationsAutoScroll'),
                    (e.WebNextOtelTechMetrics = 'WebNextOtelTechMetrics'),
                    (e.WebNextMainPlayerTitle = 'WebNextMainPlayerTitle'),
                    (e.WebNextUnstableMusicScreen = 'WebNextUnstableMusicScreen'),
                    (e.WebNextLumenCollectionEntryPoint = 'WebNextLumenCollectionEntryPoint'),
                    (e.WebNextWebView = 'WebNextWebView'),
                    e
                );
            })({});
        },
    },
    (e) => {
        (e.O(0, [2607, 6706, 2662, 987, 5220, 9087, 763, 2670, 7358], () => e((e.s = 47446))), (_N_E = e.O()));
    },
]);

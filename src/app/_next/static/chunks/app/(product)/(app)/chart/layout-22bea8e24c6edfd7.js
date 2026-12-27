(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7642],
    {
        4086: (e, t, s) => {
            'use strict';
            s.d(t, {
                $$: () => eg,
                $5: () => eb,
                $8: () => L,
                $I: () => h,
                $Y: () => eM,
                A4: () => I,
                CN: () => ec,
                CR: () => b,
                DP: () => A,
                DT: () => eL,
                DV: () => ek,
                E: () => T,
                EN: () => i,
                Ec: () => l,
                Ez: () => eI,
                G4: () => c,
                GB: () => k,
                GV: () => $,
                Hm: () => u,
                JM: () => eu,
                K1: () => q,
                LC: () => e_,
                Lb: () => S,
                Lk: () => em,
                N1: () => eE,
                NN: () => W,
                O9: () => M,
                OP: () => y,
                Oo: () => D,
                P0: () => N,
                P1: () => en,
                PL: () => eA,
                QG: () => U,
                RD: () => eW,
                RG: () => ej,
                S1: () => o,
                SD: () => Z,
                SX: () => eT,
                TD: () => eS,
                TK: () => d,
                Tq: () => eD,
                U2: () => w,
                UB: () => ex,
                Ut: () => J,
                V3: () => f,
                V4: () => P,
                VR: () => eF,
                W5: () => e$,
                WA: () => Q,
                X4: () => K,
                X8: () => F,
                Xc: () => eo,
                Z_: () => n,
                Zf: () => r,
                Zi: () => ew,
                Zl: () => ea,
                _1: () => E,
                aE: () => ee,
                by: () => eC,
                c9: () => er,
                cI: () => eU,
                cZ: () => el,
                dA: () => eK,
                dh: () => ev,
                en: () => es,
                eu: () => z,
                ff: () => ef,
                g5: () => eO,
                gd: () => ey,
                gu: () => m,
                iP: () => eB,
                jQ: () => ei,
                ki: () => et,
                mD: () => a,
                mr: () => p,
                nM: () => Y,
                ni: () => eH,
                ok: () => B,
                oo: () => O,
                qN: () => V,
                qT: () => eh,
                qt: () => v,
                re: () => ed,
                ro: () => X,
                s_: () => eN,
                sv: () => ep,
                tz: () => _,
                u2: () => eR,
                uM: () => eP,
                vH: () => x,
                vg: () => eG,
                wH: () => j,
                wK: () => R,
                xF: () => C,
                y$: () => g,
                yq: () => H,
                zj: () => G,
            });
            let i = 'AfterTrackResource',
                r = 'Logger',
                o = 'TechMetricsLogger',
                l = 'OtelLogger',
                a = 'OtelSdk',
                c = 'PlayerMetricsReporter',
                n = 'TechMetricsTelemetry',
                d = 'ModelActionsLogger',
                u = 'HttpClient',
                m = 'HttpBeaconClient',
                g = 'Slam',
                p = 'UgcUploadHttpClient',
                y = 'BaseResourceHttpClient',
                I = 'ResourceHttpClient',
                b = 'ResourceBeaconClient',
                h = 'AccountResource',
                k = 'OutageNoticeResource',
                E = 'UsersResource',
                f = 'LandingResource',
                R = 'LandingBlocksResource',
                S = 'Landing3Resource',
                _ = 'AlbumResource',
                T = 'SlidesResource',
                v = 'MusicExternalApiPrefixUrl',
                $ = 'MusicResourceFactory',
                P = 'PublicConfig',
                C = 'ServerConfig',
                N = 'TokenConfig',
                O = 'Storage',
                A = 'CookieStorage',
                w = 'LocalStorage',
                L = 'LibraryResource',
                G = 'LumenResource',
                D = 'TracksResource',
                x = 'SessionStorage',
                K = 'TopResource',
                M = 'ArtistsResource',
                U = 'Authorization',
                j = 'RedAlertResource',
                B = 'RotorResource',
                F = 'WaveResource',
                H = 'SearchResource',
                W = 'SearchPlaylistResource',
                V = 'PlaylistResource',
                X = 'PlaylistsResource',
                Y = 'PinResource',
                J = 'MetatagsResource',
                q = 'TagResource',
                z = 'FeedResource',
                Z = 'Wizard3Resource',
                Q = 'CONTAINER_USER_ID_TOKEN',
                ee = 'PinsResource',
                et = 'MusicHistoryResource',
                es = 'ChartResource',
                ei = 'ClipsResource',
                er = 'DynamicPagesResource',
                eo = 'CONTAINER_I18N_STORAGE',
                el = 'LyricViewsResource',
                ea = 'NonMusicResource',
                ec = 'DonationResource',
                en = 'LoaderResource',
                ed = 'PrefixlessResource',
                eu = 'StreamsResource',
                em = 'FiltersResource',
                eg = 'UgcResource',
                ep = 'CollectionResource',
                ey = 'AdsResource',
                eI = 'PersonalResource',
                eb = 'AvailabilityResource',
                eh = 'GetFileInfoResource',
                ek = 'ResourcesFileInfoResource',
                eE = 'DisclaimersResource',
                ef = 'DisclaimerDictionary',
                eR = 'FamilyResource',
                eS = 'ChildrenLandingResource',
                e_ = 'TelemetryResource',
                eT = 'Env',
                ev = 'PromoResource',
                e$ = 'RumResource',
                eP = 'AcqOffers',
                eC = 'Ynison',
                eN = 'YnisonNewConnector',
                eO = 'YnisonV2',
                eA = 'LabelsResource',
                ew = 'RequestExecutionContext',
                eL = 'ConcertsResource',
                eG = 'YaMetrikaController',
                eD = 'RumTransport',
                ex = 'YaMetrikaTransport',
                eK = 'WordsResource',
                eM = 'WheelResource',
                eU = 'ServiceWorkerUrl',
                ej = 'MocksInitializer',
                eB = 'CacheWorker',
                eF = 'NetworkMonitorFactory',
                eH = 'SkeletonSdk',
                eW = 'TagSandbox';
        },
        27506: (e, t, s) => {
            'use strict';
            s.d(t, { F: () => i });
            var i = (function (e) {
                return ((e.OK = 'ok'), (e.ERROR = 'error'), e);
            })({});
        },
        30123: (e, t, s) => {
            'use strict';
            s.d(t, { k7: () => i, nl: () => r });
            let i = 1e3,
                r = 'https://';
        },
        30282: (e, t, s) => {
            'use strict';
            s.d(t, { sK: () => k, NN: () => r, $3: () => i, CP: () => d, tE: () => u, Ef: () => m, $5: () => p, IU: () => E, tk: () => y.t, u0: () => h });
            let i = !1,
                r = !0;
            var o = s(9519),
                l = s(39499);
            class a extends l.t {
                constructor(e = 'Internal error', { code: t = 'E_CONFIG', ...s } = {}) {
                    (super(e, { code: t, ...s }), (0, o._)(this, 'name', 'ConfigException'), Object.setPrototypeOf(this, a.prototype));
                }
            }
            class c extends a {
                constructor(e) {
                    (super('The configuration file for environment "'.concat(e, '" does not exist.'), { code: 'E_CONFIG_FILE_NOT_FOUND' }),
                        (0, o._)(this, 'name', 'NotFoundConfigException'),
                        Object.setPrototypeOf(this, c.prototype));
                }
            }
            let n = (function (e) {
                    let { manifest: t, getConfig: s } = e,
                        i = new Map();
                    return (e) => {
                        let r = i.get(e);
                        if (r) return r;
                        if (!Object.hasOwn(t, e)) return Promise.reject(new c(e));
                        let o = t[e]().then(s);
                        return (i.set(e, o), o);
                    };
                })({
                    manifest: {
                        development: () => Promise.all([s.e(3075), s.e(9306), s.e(1223), s.e(22), s.e(7906)]).then(s.bind(s, 27906)),
                        qa: () => Promise.all([s.e(3075), s.e(9306), s.e(1223), s.e(22), s.e(2978)]).then(s.bind(s, 82978)),
                        stress: () => Promise.all([s.e(3075), s.e(9306), s.e(1223), s.e(22), s.e(3552)]).then(s.bind(s, 13552)),
                        production: () => Promise.all([s.e(3075), s.e(9306), s.e(1223), s.e(22), s.e(3760)]).then(s.bind(s, 33760)),
                    },
                    getConfig: (e) => {
                        let { config: t } = e;
                        return t;
                    },
                }),
                d = (e, t) => ''.concat(e, '/').concat(t || '1.0.0'),
                u = (e, t) => (t ? e.afisha.clientId[t] : e.afisha.clientId.web);
            function m(e, t) {
                return t ? e.player.secretKey[t] : '';
            }
            var g = s(24794);
            let p = () => {
                let e = 'window.location.pathname',
                    t = g.env.APP_VERSION || '',
                    s = 'production';
                return {
                    rumSettings: {
                        rumId: 'ru.music.frontend.desktop',
                        project: 'music.frontend.desktop',
                        service: 'frontend-desktop',
                        platform: 'desktop',
                        page: e,
                        heroElement: 'body',
                        version: t,
                        environment: s,
                    },
                    errorBooster: {
                        project: 'music.frontend.desktop',
                        platform: 'desktop',
                        page: e,
                        version: t,
                        environment: s,
                        unhandledRejection: !0,
                        uncaughtException: !0,
                        resourceFails: !0,
                    },
                };
            };
            var y = s(71242),
                I = s(10285),
                b = s(42668);
            let h = (e, t, s) => {
                let { allowCustomPrefixUrl: i, prefixUrl: r } = e.resources.musicExternalApi,
                    o = i && 'string' == typeof s && s.length > 0 ? s : r;
                return (0, I.r)(o, t, b.B);
            };
            var k = (function (e) {
                return ((e.WEB = 'YandexMusicWebNext'), (e.DESKTOP = 'YandexMusicDesktopApp'), e);
            })({});
            let E = async (e) => ({ env: e, publicConfig: await n(e) });
        },
        31510: (e, t, s) => {
            'use strict';
            s.d(t, { e: () => i });
            let i = (e) => ({ uri: e.uri, color: e.color });
        },
        34961: (e, t, s) => {
            'use strict';
            s.d(t, { W: () => I, s: () => b });
            var i = s(88800),
                r = s(84961),
                o = s(58390),
                l = s(53548),
                a = s(33580),
                c = s(39499),
                n = s(89108),
                d = s(70003),
                u = s(72288),
                m = s(16818);
            (0, r.eO)(!1);
            let g = (0, l.createContext)(null),
                p = (e) => {
                    let { children: t, store: s, storeKey: r } = e,
                        o = (0, l.useMemo)(() => ({ store: s, storeKey: r }), [s, r]);
                    return (0, i.jsx)(g.Provider, { value: o, children: t });
                },
                y = (e) => {
                    let { nonce: t, patchKey: s, patchesRef: r } = e;
                    return (
                        (0, o.useServerInsertedHTML)(() => {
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
                                                  .concat((0, a.Gr)(t), ");\n        window.dispatchEvent(new Event('")
                                                  .concat(n.O, "'));\n    "))(s, e),
                                      },
                                      nonce: null != t ? t : void 0,
                                  });
                        }),
                        null
                    );
                },
                I = (e) => {
                    let { createStore: t, patchKey: s } = e,
                        r = () => {
                            var e, t;
                            let i = null != (t = null == (e = window.__PAGE_STATE_PATCHES__) ? void 0 : e[s]) ? t : [];
                            return (window.__PAGE_STATE_PATCHES__ && delete window.__PAGE_STATE_PATCHES__[s], i);
                        };
                    return {
                        pageStoreProvider: (e) => {
                            let { children: o, nonce: l } = e,
                                a = (0, m.Y)(),
                                c = (0, u.g)(),
                                { store: g, patchesRef: I } = (0, d.m)({
                                    createStore: () => t({ ...a, rootStore: c }),
                                    getPendingPatchBatches: r,
                                    patchesUpdatedEventName: n.O,
                                });
                            return (0, i.jsxs)(i.Fragment, {
                                children: [(0, i.jsx)(y, { nonce: l, patchKey: s, patchesRef: I }), (0, i.jsx)(p, { store: g, storeKey: s, children: o })],
                            });
                        },
                    };
                };
            function b(e) {
                let { throwOnAbsence: t = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    s = (0, l.useContext)(g);
                if (!s || s.storeKey !== e) {
                    var i;
                    if (!t) return null;
                    throw new c.t('Page store context is missing or has unexpected key', {
                        code: 'E_CONTEXT_PAGE_STORE_NULL',
                        data: { actualStoreKey: null != (i = null == s ? void 0 : s.storeKey) ? i : 'null', expectedStoreKey: e },
                    });
                }
                return s.store;
            }
        },
        35994: (e, t, s) => {
            'use strict';
            s.d(t, { R: () => r });
            var i = s(67174);
            let r = (e) => (0, i.u)('/artist/:artistId', { params: { artistId: e } });
        },
        38514: (e, t, s) => {
            'use strict';
            s.d(t, { L: () => r });
            var i = s(67174);
            let r = (e) => (0, i.u)('/album/:albumId', { params: { albumId: e } });
        },
        41928: (e, t, s) => {
            'use strict';
            s.d(t, { B: () => o, N: () => l });
            var i = s(53548),
                r = s(39499);
            let o = (0, i.createContext)(null);
            function l() {
                let e = (0, i.useContext)(o);
                if (null === e) throw new r.t('Container cannot be null, please add a context provider', { code: 'E_CONTEXT_CONTAINER_NULL' });
                return e;
            }
        },
        47580: (e, t, s) => {
            'use strict';
            s.d(t, { j: () => i });
            let i = (e) => e.map((e) => e.name).join(', ');
        },
        50348: (e, t, s) => {
            'use strict';
            s.d(t, { b: () => i, j: () => r });
            let i = {
                    exactPaths: [
                        '/',
                        '/404',
                        '/album/[albumId]',
                        '/album/[albumId]/track/[trackId]',
                        '/artist/[artistId]',
                        '/artist/[artistId]/albums',
                        '/artist/[artistId]/compilations',
                        '/artist/[artistId]/concerts',
                        '/artist/[artistId]/discography',
                        '/artist/[artistId]/familiar',
                        '/artist/[artistId]/similar',
                        '/artist/[artistId]/tracks',
                        '/artist/[artistId]/videos',
                        '/chart',
                        '/chart/podcasts',
                        '/chart/podcasts/category/[categoryId]',
                        '/collection',
                        '/collection/albums',
                        '/collection/artists',
                        '/collection/clips',
                        '/collection/dislikes',
                        '/collection/kids',
                        '/collection/kids/albums',
                        '/collection/kids/playlists',
                        '/collection/kids/tracks',
                        '/collection/multivibes',
                        '/collection/non-music',
                        '/collection/non-music/liked',
                        '/collection/playlists',
                        '/collection/playlists/created',
                        '/collection/playlists/liked',
                        '/collection/shelf',
                        '/collection/shelf/liked',
                        '/collection/shelf/new-episodes',
                        '/collection/shelf/recently-played',
                        '/collection/vibes',
                        '/concert/[concertId]',
                        '/concerts',
                        '/concerts/details/[type]/[id]',
                        '/entities/[blockType]/[blockId]',
                        '/genre/[metatagId]',
                        '/genre/[metatagId]/albums',
                        '/genre/[metatagId]/artists',
                        '/genre/[metatagId]/playlists',
                        '/kids',
                        '/kids/category/[categoryId]',
                        '/kids/editorial/album/[id]',
                        '/kids/editorial/playlist/[id]',
                        '/label/[labelId]',
                        '/label/[labelId]/albums',
                        '/label/[labelId]/artists',
                        '/landing-promo-preview',
                        '/landing/[skeleton]',
                        '/login-status',
                        '/mixes',
                        '/mixes/[navigationId]',
                        '/multivibe',
                        '/multivibe/[roomId]',
                        '/music-history',
                        '/muzmarket',
                        '/mymusic/favorite_tracks',
                        '/myvibe/[shareId]',
                        '/non-music',
                        '/non-music/category/[id]',
                        '/non-music/category/[id]/albums',
                        '/non-music/editorial/album/[id]',
                        '/non-music/editorial/playlist/[categoryId]',
                        '/oauth',
                        '/pay',
                        '/playlist/[playlistId]',
                        '/playlists/[playlistUuid]',
                        '/plus',
                        '/post/[promoId]',
                        '/promolanding/album/[albumId]',
                        '/search',
                        '/search/history',
                        '/seo/album/[albumId]/track/[trackId]',
                        '/seo/track/[trackId]',
                        '/settings',
                        '/slides/artist/[artistId]',
                        '/slides/kids',
                        '/slides/podcast/[podcastId]',
                        '/slides/special/[campaignId]',
                        '/slides/user',
                        '/tag/[tagId]',
                        '/track/[trackId]',
                        '/users',
                        '/users/[userId]/playlists/[kind]',
                        '/video',
                        '/webview',
                    ],
                    regexPatterns: [
                        '^/$',
                        '^/404$',
                        '^/album/([^/]+)$',
                        '^/album/([^/]+)/track/([^/]+)$',
                        '^/artist/([^/]+)$',
                        '^/artist/([^/]+)/albums$',
                        '^/artist/([^/]+)/compilations$',
                        '^/artist/([^/]+)/concerts$',
                        '^/artist/([^/]+)/discography$',
                        '^/artist/([^/]+)/familiar$',
                        '^/artist/([^/]+)/similar$',
                        '^/artist/([^/]+)/tracks$',
                        '^/artist/([^/]+)/videos$',
                        '^/chart$',
                        '^/chart/podcasts$',
                        '^/chart/podcasts/category/([^/]+)$',
                        '^/collection$',
                        '^/collection/albums$',
                        '^/collection/artists$',
                        '^/collection/clips$',
                        '^/collection/dislikes$',
                        '^/collection/kids$',
                        '^/collection/kids/albums$',
                        '^/collection/kids/playlists$',
                        '^/collection/kids/tracks$',
                        '^/collection/multivibes$',
                        '^/collection/non-music$',
                        '^/collection/non-music/liked$',
                        '^/collection/playlists$',
                        '^/collection/playlists/created$',
                        '^/collection/playlists/liked$',
                        '^/collection/shelf$',
                        '^/collection/shelf/liked$',
                        '^/collection/shelf/new-episodes$',
                        '^/collection/shelf/recently-played$',
                        '^/collection/vibes$',
                        '^/concert/([^/]+)$',
                        '^/concerts$',
                        '^/concerts/details/([^/]+)/([^/]+)$',
                        '^/entities/([^/]+)/([^/]+)$',
                        '^/genre/([^/]+)$',
                        '^/genre/([^/]+)/albums$',
                        '^/genre/([^/]+)/artists$',
                        '^/genre/([^/]+)/playlists$',
                        '^/kids$',
                        '^/kids/category/([^/]+)$',
                        '^/kids/editorial/album/([^/]+)$',
                        '^/kids/editorial/playlist/([^/]+)$',
                        '^/label/([^/]+)$',
                        '^/label/([^/]+)/albums$',
                        '^/label/([^/]+)/artists$',
                        '^/landing-promo-preview$',
                        '^/landing/([^/]+)$',
                        '^/login-status$',
                        '^/mixes$',
                        '^/mixes/([^/]+)$',
                        '^/multivibe$',
                        '^/multivibe/([^/]+)$',
                        '^/music-history$',
                        '^/muzmarket$',
                        '^/mymusic/favorite_tracks$',
                        '^/myvibe/([^/]+)$',
                        '^/non-music$',
                        '^/non-music/category/([^/]+)$',
                        '^/non-music/category/([^/]+)/albums$',
                        '^/non-music/editorial/album/([^/]+)$',
                        '^/non-music/editorial/playlist/([^/]+)$',
                        '^/oauth$',
                        '^/pay$',
                        '^/playlist/([^/]+)$',
                        '^/playlists/([^/]+)$',
                        '^/plus$',
                        '^/post/([^/]+)$',
                        '^/promolanding/album/([^/]+)$',
                        '^/search$',
                        '^/search/history$',
                        '^/seo/album/([^/]+)/track/([^/]+)$',
                        '^/seo/track/([^/]+)$',
                        '^/settings$',
                        '^/slides/artist/([^/]+)$',
                        '^/slides/kids$',
                        '^/slides/podcast/([^/]+)$',
                        '^/slides/special/([^/]+)$',
                        '^/slides/user$',
                        '^/tag/([^/]+)$',
                        '^/track/([^/]+)$',
                        '^/users$',
                        '^/users/([^/]+)/playlists/([^/]+)$',
                        '^/video$',
                        '^/webview$',
                    ],
                },
                r = {
                    '/': '',
                    '/404': '',
                    '/album/:albumId': '',
                    '/album/:albumId/track/:trackId': '',
                    '/artist/:artistId': '',
                    '/artist/:artistId/albums': '',
                    '/artist/:artistId/compilations': '',
                    '/artist/:artistId/concerts': '',
                    '/artist/:artistId/discography': '',
                    '/artist/:artistId/familiar': '',
                    '/artist/:artistId/similar': '',
                    '/artist/:artistId/tracks': '',
                    '/artist/:artistId/videos': '',
                    '/chart': '',
                    '/chart/podcasts': '',
                    '/chart/podcasts/category/:categoryId': '',
                    '/collection': '',
                    '/collection/albums': '',
                    '/collection/artists': '',
                    '/collection/clips': '',
                    '/collection/dislikes': '',
                    '/collection/kids': '',
                    '/collection/kids/albums': '',
                    '/collection/kids/playlists': '',
                    '/collection/kids/tracks': '',
                    '/collection/multivibes': '',
                    '/collection/non-music': '',
                    '/collection/non-music/liked': '',
                    '/collection/playlists': '',
                    '/collection/playlists/created': '',
                    '/collection/playlists/liked': '',
                    '/collection/shelf': '',
                    '/collection/shelf/liked': '',
                    '/collection/shelf/new-episodes': '',
                    '/collection/shelf/recently-played': '',
                    '/collection/vibes': '',
                    '/concert/:concertId': '',
                    '/concerts': '',
                    '/concerts/details/:type/:id': '',
                    '/entities/:blockType/:blockId': '',
                    '/genre/:metatagId': '',
                    '/genre/:metatagId/albums': '',
                    '/genre/:metatagId/artists': '',
                    '/genre/:metatagId/playlists': '',
                    '/kids': '',
                    '/kids/category/:categoryId': '',
                    '/kids/editorial/album/:id': '',
                    '/kids/editorial/playlist/:id': '',
                    '/label/:labelId': '',
                    '/label/:labelId/albums': '',
                    '/label/:labelId/artists': '',
                    '/landing-promo-preview': '',
                    '/landing/:skeleton': '',
                    '/login-status': '',
                    '/mixes': '',
                    '/mixes/:navigationId': '',
                    '/multivibe': '',
                    '/multivibe/:roomId': '',
                    '/music-history': '',
                    '/muzmarket': '',
                    '/mymusic/favorite_tracks': '',
                    '/myvibe/:shareId': '',
                    '/non-music': '',
                    '/non-music/category/:id': '',
                    '/non-music/category/:id/albums': '',
                    '/non-music/editorial/album/:id': '',
                    '/non-music/editorial/playlist/:categoryId': '',
                    '/oauth': '',
                    '/pay': '',
                    '/playlist/:playlistId': '',
                    '/playlists/:playlistUuid': '',
                    '/plus': '',
                    '/post/:promoId': '',
                    '/promolanding/album/:albumId': '',
                    '/search': '',
                    '/search/history': '',
                    '/seo/album/:albumId/track/:trackId': '',
                    '/seo/track/:trackId': '',
                    '/settings': '',
                    '/slides/artist/:artistId': '',
                    '/slides/kids': '',
                    '/slides/podcast/:podcastId': '',
                    '/slides/special/:campaignId': '',
                    '/slides/user': '',
                    '/tag/:tagId': '',
                    '/track/:trackId': '',
                    '/users': '',
                    '/users/:userId/playlists/:kind': '',
                    '/video': '',
                    '/webview': '',
                };
        },
        53892: (e, t, s) => {
            'use strict';
            s.d(t, { n: () => i });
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
        56146: (e, t, s) => {
            'use strict';
            s.d(t, { w: () => r });
            var i = s(40753);
            let r = (e) => (0, i.wg)({ position: e.position, progress: e.progress });
        },
        58870: (e, t, s) => {
            'use strict';
            s.d(t, { b: () => l });
            var i = s(40753),
                r = s(56146),
                o = s(76626);
            let l = (e, t) => (0, i.wg)({ ...(0, o.v)(e), chart: t && (0, r.w)(t) });
        },
        59839: (e, t, s) => {
            'use strict';
            s.d(t, { ChartPageStoreProvider: () => f });
            var i = s(34961),
                r = s(53892),
                o = s(40753),
                l = s(74773),
                a = s(89916),
                c = s(56146),
                n = s(83890),
                d = s(24739),
                u = s(59497),
                m = s(67311);
            let g = o.gK
                .compose(
                    o.gK.model('ChartPodcastsPage', { title: o.gK.maybeNull(o.gK.string), items: o.gK.array(d.J), errorStatusCode: o.gK.maybeNull(o.gK.number) }),
                    m.p,
                    u.X,
                )
                .views((e) => {
                    let t = {
                        get isLoading() {
                            return e.isNeededToLoad || e.loadingState === l.G.PENDING;
                        },
                        get isShimmerVisible() {
                            return e.isNeededToLoad || e.loadingState === l.G.PENDING;
                        },
                        get itemsCount() {
                            return e.items.length;
                        },
                        get isNotFound() {
                            var s;
                            let t = e.isResolved && !(null == (s = e.items) ? void 0 : s.length),
                                i = e.errorStatusCode === a.X1.NOT_FOUND || e.errorStatusCode === a.X1.BAD_REQUEST;
                            return (e.loadingState === l.G.REJECT && i) || t;
                        },
                        get isSomethingWrong() {
                            return e.isRejected && !t.isNotFound;
                        },
                    };
                    return t;
                })
                .actions((e) => ({
                    getData: (0, o.L3)(function* (t) {
                        let { chartResource: s, modelActionsLogger: i } = (0, o._$)(e);
                        if (e.loadingState !== l.G.PENDING)
                            try {
                                let i;
                                ((e.loadingState = l.G.PENDING),
                                    (e.title = (i = t ? yield s.getChartPodcastsCategory({ categoryId: t }) : yield s.getChartPodcasts()).title),
                                    i.chartPositions &&
                                        (e.items = (0, o.wg)(
                                            i.chartPositions.map((e) => {
                                                let t, s;
                                                return ((t = e.album), (s = e.chartPosition), (0, o.wg)({ ...(0, n.p)(t), chart: s && (0, c.w)(s) }));
                                            }),
                                        )),
                                    e.loadingState !== l.G.IDLE && (e.loadingState = l.G.RESOLVE));
                            } catch (t) {
                                (i.error(t),
                                    t instanceof a.GX && (t.statusCode === a.X1.NOT_FOUND || t.statusCode === a.X1.BAD_REQUEST) && (e.errorStatusCode = a.X1.NOT_FOUND),
                                    e.loadingState !== l.G.IDLE && (e.loadingState = l.G.REJECT));
                            }
                    }),
                    reset() {
                        ((e.loadingState = l.G.IDLE), (e.title = null), (e.errorStatusCode = null), e.destroyItems([e.items]));
                    },
                }));
            var p = s(58870),
                y = s(96826);
            let I = o.gK.model('ChartPagePlaylistModel', { uuid: o.gK.string, uid: o.gK.number, kind: o.gK.number }),
                b = o.gK
                    .compose(o.gK.model('ChartTracksPage', { title: o.gK.maybeNull(o.gK.string), playlistMeta: o.gK.maybeNull(I), items: o.gK.array(y.v) }), u.X)
                    .views((e) => ({
                        get isLoading() {
                            return e.isNeededToLoad || e.loadingState === l.G.PENDING;
                        },
                    }))
                    .actions((e) => ({
                        getTracks: (0, o.L3)(function* () {
                            let { landing3Resource: t, modelActionsLogger: s } = (0, o._$)(e);
                            if (e.loadingState !== l.G.PENDING)
                                try {
                                    e.loadingState = l.G.PENDING;
                                    let s = yield t.getChart();
                                    ((e.title = s.chart.title),
                                        (e.playlistMeta = (0, o.wg)({ uuid: s.chart.playlistUuid, uid: s.chart.uid, kind: s.chart.kind })),
                                        (e.items = (0, o.wg)(s.chart.tracks.map((e) => (0, p.b)(e.track, e.chart)))),
                                        e.loadingState !== l.G.IDLE && (e.loadingState = l.G.RESOLVE));
                                } catch (t) {
                                    (s.error(t), e.loadingState !== l.G.IDLE && (e.loadingState = l.G.REJECT));
                                }
                        }),
                    })),
                h = o.gK.model('ChartPageModel', { tracksSubPage: b, podcastsSubPage: g }),
                k = { tracksSubPage: { loadingState: l.G.IDLE, items: [] }, podcastsSubPage: { loadingState: l.G.IDLE, items: [] } },
                { pageStoreProvider: E } = (0, i.W)({ createStore: (e) => h.create(k, e), patchKey: r.n.CHART }),
                f = E;
        },
        61820: (e, t, s) => {
            Promise.resolve().then(s.bind(s, 59839));
        },
        63698: (e, t, s) => {
            'use strict';
            s.d(t, { l: () => r });
            var i = s(67174);
            let r = (e, t, s) =>
                (0, i.u)(t ? '/album/:albumId/track/:trackId' : '/track/:trackId', { params: t ? { albumId: t, trackId: e } : { trackId: e }, query: s });
        },
        67174: (e, t, s) => {
            'use strict';
            (s.d(t, { u: () => n }), s(30282));
            var i = s(33580),
                r = s(50348),
                o = s(30123);
            let l = (e) => {
                    var t;
                    if (!e) return e;
                    let s = (null != (t = e.split('?')[0]) ? t : '').split('/').filter(Boolean);
                    for (let e of Object.keys(r.j)) {
                        let t = e.split('/').filter(Boolean);
                        if (s.length !== t.length) continue;
                        let i = !0;
                        for (let e = 0; e < t.length; e++) {
                            let r = t[e],
                                o = s[e];
                            if (r && !r.startsWith(':') && r !== o) {
                                i = !1;
                                break;
                            }
                        }
                        if (i) return e;
                    }
                    return e;
                },
                a = (e) => {
                    let t = [],
                        s = e.split('/').filter(Boolean),
                        i = [];
                    for (let e of s) e.startsWith(':') ? t.push(e.substring(1)) : i.push(e);
                    let r = '/'.concat(i.join('/'));
                    if (0 === t.length) return e;
                    let o = t.map((e) => ''.concat(e, '=:').concat(e)).join('&');
                    return ''.concat(r, '?').concat(o);
                },
                c = (e) =>
                    e
                        .split('/')
                        .filter(Boolean)
                        .filter((e) => e.startsWith(':'))
                        .map((e) => e.substring(1)),
                n = function (e) {
                    for (var t, s = arguments.length, n = Array(s > 1 ? s - 1 : 0), d = 1; d < s; d++) n[d - 1] = arguments[d];
                    let [u] = n,
                        m = e.includes(':'),
                        g = e.includes('?'),
                        p = 'string' == typeof e ? e : String(e);
                    if (
                        (p.includes(o.nl) && (u = { ...u, options: { ...(null == u ? void 0 : u.options), isExternalLink: !0 } }),
                        g &&
                            ((e) => {
                                let [t, s] = e.split('?'),
                                    i = new URLSearchParams(s);
                                return Object.keys(r.j).some((e) => {
                                    let s = c(e);
                                    return 0 !== s.length && a(e).split('?')[0] === t && s.every((e) => i.has(e));
                                });
                            })(p))
                    )
                        return (0, i.no)(p, u);
                    if (g && !m) {
                        let e = l(p),
                            s = c(e);
                        if (s.length > 0) {
                            let r = ((e, t) => {
                                    var s;
                                    let i = (null != (s = e.split('?')[0]) ? s : '').split('/').filter(Boolean);
                                    return t
                                        .split('/')
                                        .filter(Boolean)
                                        .reduce((e, t, s) => {
                                            let r = i[s];
                                            return (t.startsWith(':') && r && (e[t.substring(1)] = r), e);
                                        }, {});
                                })(p, e),
                                o = {
                                    ...((e, t) => {
                                        let s = e.split('?')[1];
                                        if (!s) return {};
                                        let i = new Set(t),
                                            r = {};
                                        return (
                                            new URLSearchParams(s).forEach((e, t) => {
                                                i.has(t) || (r[t] = e);
                                            }),
                                            r
                                        );
                                    })(p, s),
                                    ...(null != (t = null == u ? void 0 : u.query) ? t : {}),
                                },
                                l = a(e);
                            return (0, i.no)(l, { ...u, params: r, query: o });
                        }
                    }
                    if (m || g) {
                        let e = a(p);
                        return (0, i.no)(e, u);
                    }
                    let y = l(p),
                        I = (function (e, t) {
                            let [s, i] = e.split('?'),
                                r = null == s ? void 0 : s.split('/').filter(Boolean),
                                o = {},
                                l = t.split('/').filter(Boolean);
                            if ((null == r ? void 0 : r.length) !== l.length || (l[0] && !e.startsWith('/'.concat(l[0])))) return o;
                            for (let e = 0; e < l.length; e++) {
                                let t = l[e],
                                    s = r && r[e];
                                (null == t ? void 0 : t.startsWith(':')) && s && (o[t.substring(1)] = s);
                            }
                            return (
                                i &&
                                    i.split('&').map((e) => {
                                        let [t, s] = e.split('=');
                                        t && void 0 !== s && (o[t] = s);
                                    }),
                                o
                            );
                        })(p, y),
                        b = a(y);
                    return (0, i.no)(b, { ...u, params: I });
                };
        },
        67311: (e, t, s) => {
            'use strict';
            s.d(t, { p: () => r });
            var i = s(40753);
            let r = i.gK.model('ModelDestroyManager').actions(() => ({
                destroyItems(e) {
                    (e.forEach((e) => {
                        e && (0, i.Yo)(e);
                    }),
                        queueMicrotask(() => {
                            e.forEach((e) => {
                                e && (0, i.zr)(e);
                            });
                        }));
                },
            }));
        },
        70565: (e, t, s) => {
            'use strict';
            s.d(t, { I: () => r });
            var i = s(5836);
            let r = (e) => {
                let t = e === i.J.UGC,
                    s = e === i.J.OWN,
                    r = e === i.J.OWN_REPLACED_TO_UGC;
                return { isUGC: t, isOwn: s, isOwnReplacedToUGC: r, isNonUserGenerated: !t && !r };
            };
        },
        71242: (e, t, s) => {
            'use strict';
            s.d(t, { t: () => i });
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
        72288: (e, t, s) => {
            'use strict';
            s.d(t, { P: () => o, g: () => l });
            var i = s(53548),
                r = s(39499);
            let o = (0, i.createContext)(null);
            function l() {
                let e = (0, i.useContext)(o);
                if (null === e) throw new r.t('Store cannot be null, please add a context provider', { code: 'E_CONTEXT_STORE_NULL' });
                return e;
            }
        },
        74773: (e, t, s) => {
            'use strict';
            s.d(t, { G: () => i });
            var i = (function (e) {
                return ((e.IDLE = 'IDLE'), (e.PENDING = 'PENDING'), (e.RESOLVE = 'RESOLVE'), (e.REJECT = 'REJECT'), e);
            })({});
        },
        78686: (e, t, s) => {
            'use strict';
            s.d(t, { t: () => r });
            var i = s(70565);
            let r = (e, t) => {
                let { isMobile: s, isOfflineModeEnabled: r } = t,
                    { isNonUserGenerated: o } = (0, i.I)(e.trackSource);
                return e.isAvailable && o && !s && !r;
            };
        },
        83890: (e, t, s) => {
            'use strict';
            s.d(t, { p: () => o });
            var i = s(40753),
                r = s(8203);
            let o = (e) => {
                let t = (0, r.m)(e);
                return (0, i.wg)(t);
            };
        },
        85587: (e, t, s) => {
            'use strict';
            s.d(t, { Z: () => i, n: () => r });
            var i = (function (e) {
                    return ((e.CONTENT_RESTRICTION = 'CONTENT_RESTRICTION'), (e.REJECT = 'REJECT'), (e.UNSAFE = 'UNSAFE'), e);
                })({}),
                r = (function (e) {
                    return ((e.ALBUM = 'album'), (e.PODCAST = 'podcast'), (e.AUDIOBOOK = 'audiobook'), (e.ARTIST = 'artist'), (e.TRACK = 'track'), (e.CLIP = 'clip'), e);
                })({});
        },
    },
    (e) => {
        (e.O(0, [6706, 4487, 4786, 6389, 9306, 2837, 5886, 819, 219, 763, 2670, 7358], () => e((e.s = 61820))), (_N_E = e.O()));
    },
]);

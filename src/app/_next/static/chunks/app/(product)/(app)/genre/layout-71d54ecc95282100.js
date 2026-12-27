(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7537],
    {
        554: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => r });
            let r = (e) => {
                let { uid: t, kind: i } = e;
                return ''.concat(t, ':').concat(i);
            };
        },
        4086: (e, t, i) => {
            'use strict';
            i.d(t, {
                $$: () => em,
                $5: () => eb,
                $8: () => D,
                $I: () => f,
                $Y: () => eG,
                A4: () => v,
                CN: () => eo,
                CR: () => b,
                DP: () => O,
                DT: () => eD,
                DV: () => eR,
                E: () => P,
                EN: () => r,
                Ec: () => l,
                Ez: () => ev,
                G4: () => o,
                GB: () => R,
                GV: () => T,
                Hm: () => c,
                JM: () => ec,
                K1: () => W,
                LC: () => ek,
                Lb: () => K,
                Lk: () => eg,
                N1: () => eI,
                NN: () => X,
                O9: () => G,
                OP: () => y,
                Oo: () => $,
                P0: () => C,
                P1: () => eu,
                PL: () => eO,
                QG: () => U,
                RD: () => eX,
                RG: () => ej,
                S1: () => a,
                SD: () => Q,
                SX: () => eP,
                TD: () => eK,
                TK: () => d,
                Tq: () => e$,
                U2: () => N,
                UB: () => eF,
                Ut: () => z,
                V3: () => E,
                V4: () => S,
                VR: () => eB,
                W5: () => eT,
                WA: () => Z,
                X4: () => M,
                X8: () => B,
                Xc: () => ea,
                Z_: () => u,
                Zf: () => s,
                Zi: () => eN,
                Zl: () => en,
                _1: () => I,
                aE: () => ee,
                by: () => e_,
                c9: () => es,
                cI: () => eU,
                cZ: () => el,
                dA: () => eM,
                dh: () => eh,
                en: () => ei,
                eu: () => J,
                ff: () => eE,
                g5: () => eA,
                gd: () => ey,
                gu: () => g,
                iP: () => ex,
                jQ: () => er,
                ki: () => et,
                mD: () => n,
                mr: () => p,
                nM: () => H,
                ni: () => eq,
                ok: () => x,
                oo: () => A,
                qN: () => Y,
                qT: () => ef,
                qt: () => h,
                re: () => ed,
                ro: () => V,
                s_: () => eC,
                sv: () => ep,
                tz: () => k,
                u2: () => eL,
                uM: () => eS,
                vH: () => F,
                vg: () => ew,
                wH: () => j,
                wK: () => L,
                xF: () => _,
                y$: () => m,
                yq: () => q,
                zj: () => w,
            });
            let r = 'AfterTrackResource',
                s = 'Logger',
                a = 'TechMetricsLogger',
                l = 'OtelLogger',
                n = 'OtelSdk',
                o = 'PlayerMetricsReporter',
                u = 'TechMetricsTelemetry',
                d = 'ModelActionsLogger',
                c = 'HttpClient',
                g = 'HttpBeaconClient',
                m = 'Slam',
                p = 'UgcUploadHttpClient',
                y = 'BaseResourceHttpClient',
                v = 'ResourceHttpClient',
                b = 'ResourceBeaconClient',
                f = 'AccountResource',
                R = 'OutageNoticeResource',
                I = 'UsersResource',
                E = 'LandingResource',
                L = 'LandingBlocksResource',
                K = 'Landing3Resource',
                k = 'AlbumResource',
                P = 'SlidesResource',
                h = 'MusicExternalApiPrefixUrl',
                T = 'MusicResourceFactory',
                S = 'PublicConfig',
                _ = 'ServerConfig',
                C = 'TokenConfig',
                A = 'Storage',
                O = 'CookieStorage',
                N = 'LocalStorage',
                D = 'LibraryResource',
                w = 'LumenResource',
                $ = 'TracksResource',
                F = 'SessionStorage',
                M = 'TopResource',
                G = 'ArtistsResource',
                U = 'Authorization',
                j = 'RedAlertResource',
                x = 'RotorResource',
                B = 'WaveResource',
                q = 'SearchResource',
                X = 'SearchPlaylistResource',
                Y = 'PlaylistResource',
                V = 'PlaylistsResource',
                H = 'PinResource',
                z = 'MetatagsResource',
                W = 'TagResource',
                J = 'FeedResource',
                Q = 'Wizard3Resource',
                Z = 'CONTAINER_USER_ID_TOKEN',
                ee = 'PinsResource',
                et = 'MusicHistoryResource',
                ei = 'ChartResource',
                er = 'ClipsResource',
                es = 'DynamicPagesResource',
                ea = 'CONTAINER_I18N_STORAGE',
                el = 'LyricViewsResource',
                en = 'NonMusicResource',
                eo = 'DonationResource',
                eu = 'LoaderResource',
                ed = 'PrefixlessResource',
                ec = 'StreamsResource',
                eg = 'FiltersResource',
                em = 'UgcResource',
                ep = 'CollectionResource',
                ey = 'AdsResource',
                ev = 'PersonalResource',
                eb = 'AvailabilityResource',
                ef = 'GetFileInfoResource',
                eR = 'ResourcesFileInfoResource',
                eI = 'DisclaimersResource',
                eE = 'DisclaimerDictionary',
                eL = 'FamilyResource',
                eK = 'ChildrenLandingResource',
                ek = 'TelemetryResource',
                eP = 'Env',
                eh = 'PromoResource',
                eT = 'RumResource',
                eS = 'AcqOffers',
                e_ = 'Ynison',
                eC = 'YnisonNewConnector',
                eA = 'YnisonV2',
                eO = 'LabelsResource',
                eN = 'RequestExecutionContext',
                eD = 'ConcertsResource',
                ew = 'YaMetrikaController',
                e$ = 'RumTransport',
                eF = 'YaMetrikaTransport',
                eM = 'WordsResource',
                eG = 'WheelResource',
                eU = 'ServiceWorkerUrl',
                ej = 'MocksInitializer',
                ex = 'CacheWorker',
                eB = 'NetworkMonitorFactory',
                eq = 'SkeletonSdk',
                eX = 'TagSandbox';
        },
        6215: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => s });
            var r = i(88572);
            let s = (e) => ''.concat(r._.ARTIST_ITEM).concat(e);
        },
        8203: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => l });
            var r = i(89625),
                s = i(48109),
                a = i(57285);
            let l = function (e) {
                var t, i, l;
                let { mapArtists: n = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                return {
                    // for PulseSync: BEGIN album id metadata fallback
                    id: Number(e.id),
                    // for PulseSync: END album id metadata fallback
                    title: e.title,
                    artists: n ? (null == (t = e.artists) ? void 0 : t.map(r.G)) : void 0,
                    // for PulseSync: BEGIN album coverUri metadata fallback
                    coverUri: e.coverUri ?? e.ogImage ?? e.cover?.uri ?? e.cover?.prefix,
                    // for PulseSync: END album coverUri metadata fallback
                    type: e.type,
                    year: e.year,
                    version: e.version,
                    genre: e.genre,
                    likesCount: e.likesCount,
                    averageColor: (0, s.Q)(e.derivedColors),
                    isAvailable: !!e.available,
                    trackPosition: e.trackPosition,
                    disclaimers: e.disclaimers,
                    trackCount: e.trackCount,
                    availableForPremiumUsers: e.availableForPremiumUsers,
                    availableForOptions: e.availableForOptions || [],
                    bestAlbumTracks: e.bests,
                    durationSec: e.durationSec,
                    actionButton: e.actionButton ? { text: (i = e.actionButton).text, url: null != (l = i.webUrl) ? l : '', color: i.color } : void 0,
                    trailer: (0, a.n)(e.trailer),
                    listeningFinished: !!e.listeningFinished,
                };
            };
        },
        8413: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => s });
            var r = i(64485);
            let s = (e) => e === r._.PODCAST || e === r._.AUDIOBOOK || e === r._.FAIRY_TALE;
        },
        12906: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => a });
            var r = i(40753),
                s = i(57285);
            let a = (e) => {
                let t = (0, s.n)(e);
                return (0, r.wg)(t);
            };
        },
        15486: (e, t, i) => {
            'use strict';
            i.d(t, { GenrePageStoreProvider: () => P });
            var r = i(34961),
                s = i(53892),
                a = i(40753),
                l = i(89916),
                n = i(50672),
                o = i(78460),
                u = i(83890),
                d = i(24739),
                c = i(98138),
                g = i(90544),
                m = i(74773),
                p = i(59497),
                y = i(27506),
                v = i(52440);
            let b = a.gK
                    .model('GenreAlbumsPage', { pagesLoader: (0, v.I)(d.J), errorStatusCode: a.gK.maybeNull(a.gK.number), fullTitle: a.gK.maybeNull(a.gK.string) })
                    .views((e) => {
                        let t = {
                            get isNotFound() {
                                var i, r;
                                let t = e.pagesLoader.isSomePageResolved && (null != (r = null == (i = e.pagesLoader.items) ? void 0 : i.length) ? r : 0) === 0,
                                    s = e.errorStatusCode === l.X1.NOT_FOUND || e.errorStatusCode === l.X1.BAD_REQUEST;
                                return (e.pagesLoader.isInitialRequestRejected && s) || t;
                            },
                            get isSomethingWrong() {
                                return e.pagesLoader.isInitialRequestRejected && !t.isNotFound;
                            },
                            get isShimmerVisible() {
                                return !e.pagesLoader.pager && !e.pagesLoader.isInitialRequestRejected;
                            },
                            get isNeededToLoad() {
                                return e.pagesLoader.isNeedToMakeInitialRequest;
                            },
                            get isResolved() {
                                return e.pagesLoader.isSomePageResolved;
                            },
                            get requestsCount() {
                                return e.pagesLoader.requestsCount;
                            },
                            get totalCount() {
                                var s, a;
                                return null != (a = null == (s = e.pagesLoader.pager) ? void 0 : s.total) ? a : 0;
                            },
                            get items() {
                                var n;
                                return null != (n = e.pagesLoader.items) ? n : [];
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getData: (0, a.L3)(function* (t) {
                            let { metatagId: i, page: r = 0, pageSize: s = 20, preloadedMeta: n } = t,
                                { metatagsResource: o, modelActionsLogger: d } = (0, a._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(r))
                                try {
                                    e.pagesLoader.setPageState(r, m.G.PENDING);
                                    let t = n;
                                    (t || (t = yield o.getMetatagAlbums({ id: i, offset: r, limit: s })), (e.fullTitle = t.title.fullTitle));
                                    let a = t.albums.map(u.p);
                                    e.pagesLoader.setItems(a, { page: r, pager: { page: r, perPage: s, total: t.pager.total } });
                                } catch (t) {
                                    (d.error(t),
                                        t instanceof l.GX &&
                                            (t.statusCode === l.X1.NOT_FOUND || t.statusCode === l.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = l.X1.NOT_FOUND),
                                        e.pagesLoader.setItems(null, { responseStatus: y.F.ERROR, page: r }));
                                }
                        }),
                        reset() {
                            ((e.errorStatusCode = null), (e.fullTitle = null), e.pagesLoader.reset());
                        },
                    })),
                f = a.gK
                    .compose(
                        a.gK.model('GenreArtistsPage', {
                            errorStatusCode: a.gK.maybeNull(a.gK.number),
                            fullTitle: a.gK.maybeNull(a.gK.string),
                            pagesLoader: (0, v.I)(g.P),
                        }),
                        p.X,
                    )
                    .views((e) => {
                        let t = {
                            get isNotFound() {
                                let i = e.isResolved && 0 === t.totalCount,
                                    r = e.errorStatusCode === l.X1.NOT_FOUND || e.errorStatusCode === l.X1.BAD_REQUEST;
                                return (e.isRejected && r) || i;
                            },
                            get isSomethingWrong() {
                                return e.isRejected && !t.isNotFound;
                            },
                            get isShimmerVisible() {
                                return !e.pagesLoader.pager && !e.pagesLoader.isInitialRequestRejected;
                            },
                            get isNeededToLoad() {
                                return e.pagesLoader.isNeedToMakeInitialRequest;
                            },
                            get isRejected() {
                                return e.pagesLoader.isInitialRequestRejected;
                            },
                            get isEmpty() {
                                return e.pagesLoader.isEmpty;
                            },
                            get isResolved() {
                                return e.pagesLoader.isSomePageResolved;
                            },
                            get requestsCount() {
                                return e.pagesLoader.requestsCount;
                            },
                            get totalCount() {
                                var i, r;
                                return null != (r = null == (i = e.pagesLoader.pager) ? void 0 : i.total) ? r : 0;
                            },
                            get items() {
                                var s;
                                return null != (s = e.pagesLoader.items) ? s : [];
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getData: (0, a.L3)(function* (t) {
                            let { metatagId: i, page: r = 0, pageSize: s = 20, preloadedMeta: n } = t,
                                { metatagsResource: o, modelActionsLogger: u } = (0, a._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(r))
                                try {
                                    e.pagesLoader.setPageState(r, m.G.PENDING);
                                    let t = n;
                                    (t || (t = yield o.getMetatagArtists({ id: i, offset: r, limit: s, period: 'week' })), (e.fullTitle = t.title.fullTitle));
                                    let a = t.artists.map((e) => (0, c.d)(e.artist));
                                    e.pagesLoader.setItems(a, { page: r, pager: t.pager });
                                } catch (t) {
                                    (u.error(t),
                                        t instanceof l.GX &&
                                            (t.statusCode === l.X1.NOT_FOUND || t.statusCode === l.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = l.X1.NOT_FOUND),
                                        e.pagesLoader.setItems(null, { responseStatus: y.F.ERROR, page: r }));
                                }
                        }),
                        reset() {
                            ((e.errorStatusCode = null), e.pagesLoader.reset());
                        },
                    }));
            var R = i(99211),
                I = i(39339);
            let E = a.gK
                    .model('GenrePlaylistsPage', { pagesLoader: (0, v.I)(I.$), errorStatusCode: a.gK.maybeNull(a.gK.number), fullTitle: a.gK.maybeNull(a.gK.string) })
                    .views((e) => {
                        let t = {
                            get isNotFound() {
                                var i, r;
                                let t = e.pagesLoader.isSomePageResolved && (null != (r = null == (i = e.pagesLoader.items) ? void 0 : i.length) ? r : 0) === 0,
                                    s = e.errorStatusCode === l.X1.NOT_FOUND || e.errorStatusCode === l.X1.BAD_REQUEST;
                                return (e.pagesLoader.isInitialRequestRejected && s) || t;
                            },
                            get isSomethingWrong() {
                                return e.pagesLoader.isInitialRequestRejected && !t.isNotFound;
                            },
                            get isShimmerVisible() {
                                return !e.pagesLoader.pager && !e.pagesLoader.isInitialRequestRejected;
                            },
                            get isNeededToLoad() {
                                return e.pagesLoader.isNeedToMakeInitialRequest;
                            },
                            get isResolved() {
                                return e.pagesLoader.isSomePageResolved;
                            },
                            get requestsCount() {
                                return e.pagesLoader.requestsCount;
                            },
                            get totalCount() {
                                var s, a;
                                return null != (a = null == (s = e.pagesLoader.pager) ? void 0 : s.total) ? a : 0;
                            },
                            get items() {
                                var n;
                                return null != (n = e.pagesLoader.items) ? n : [];
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getData: (0, a.L3)(function* (t) {
                            let { metatagId: i, page: r = 0, pageSize: s = 20, preloadedMeta: l } = t,
                                { metatagsResource: n, modelActionsLogger: o } = (0, a._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(r))
                                try {
                                    e.pagesLoader.setPageState(r, m.G.PENDING);
                                    let t = l;
                                    (t || (t = yield n.getMetatagPlaylists({ id: i, offset: r, limit: s, withLikesCount: !0 })), (e.fullTitle = t.title.fullTitle));
                                    let a = t.playlists.map(R.j);
                                    e.pagesLoader.setItems(a, { page: r, pager: { page: r, perPage: s, total: t.pager.total } });
                                } catch (t) {
                                    (o.error(t), e.pagesLoader.setItems(null, { responseStatus: y.F.ERROR, page: r }));
                                }
                        }),
                        reset() {
                            (e.pagesLoader.reset(), (e.errorStatusCode = null), (e.fullTitle = null));
                        },
                    })),
                L = a.gK
                    .compose(
                        a.gK.model('GenrePage', {
                            id: a.gK.maybeNull(a.gK.string),
                            errorStatusCode: a.gK.maybeNull(a.gK.number),
                            fullTitle: a.gK.maybeNull(a.gK.string),
                            artists: a.gK.array(g.P),
                            albums: a.gK.array(d.J),
                            playlists: a.gK.array(o.I),
                            albumsSubpage: b,
                            artistsSubpage: f,
                            playlistsSubpage: E,
                        }),
                        p.X,
                    )
                    .views((e) => {
                        let t = {
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === m.G.PENDING;
                            },
                            get hasAlbums() {
                                return t.isLoading || e.albums.length > 0;
                            },
                            get hasArtists() {
                                return t.isLoading || e.artists.length > 0;
                            },
                            get hasPlaylists() {
                                return t.isLoading || e.playlists.length > 0;
                            },
                            get isNotFound() {
                                let i = e.isResolved && !t.hasAlbums && !t.hasArtists && !t.hasPlaylists,
                                    r = e.errorStatusCode === l.X1.NOT_FOUND || e.errorStatusCode === l.X1.BAD_REQUEST;
                                return (e.isRejected && r) || i;
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getData: (0, a.L3)(function* (t) {
                            let { id: i, preloadedMeta: r } = t,
                                { metatagsResource: s, modelActionsLogger: o } = (0, a._$)(e);
                            if (e.loadingState !== m.G.PENDING)
                                try {
                                    e.loadingState = m.G.PENDING;
                                    let t = r;
                                    (t || (t = yield s.getMetatagById({ id: i })),
                                        (e.id = t.id),
                                        (e.fullTitle = t.title.fullTitle),
                                        (e.artists = (0, a.wg)(t.artists.map(c.d))),
                                        (e.albums = (0, a.wg)(t.albums.map(u.p))),
                                        (e.playlists = (0, a.wg)(t.playlists.map(n.Z))),
                                        e.loadingState !== m.G.IDLE && (e.loadingState = m.G.RESOLVE));
                                } catch (t) {
                                    (o.error(t),
                                        t instanceof l.GX &&
                                            (t.statusCode === l.X1.NOT_FOUND || t.statusCode === l.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = l.X1.NOT_FOUND),
                                        e.loadingState !== m.G.IDLE && (e.loadingState = m.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.loadingState = m.G.IDLE), (e.fullTitle = null), (e.artists = (0, a.wg)([])), (e.albums = (0, a.wg)([])), (e.playlists = (0, a.wg)([])));
                        },
                    })),
                K = {
                    loadingState: m.G.IDLE,
                    albumsSubpage: { pagesLoader: {} },
                    artistsSubpage: { loadingState: m.G.IDLE, pagesLoader: {} },
                    playlistsSubpage: { pagesLoader: {} },
                },
                { pageStoreProvider: k } = (0, r.W)({ createStore: (e) => L.create(K, e), patchKey: s.n.GENRE }),
                P = k;
        },
        18243: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => s });
            var r = i(88572);
            let s = (e) => {
                let { uid: t, kind: i } = e;
                return ''.concat(r._.PLAYLIST_ITEM).concat(t, '_').concat(i);
            };
        },
        20775: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => s });
            var r = i(62837);
            let s = (e, t) => !e && !!(t && (0, r.Ve)(t, r.Yw.MODAL));
        },
        23341: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => s });
            var r = i(40753);
            let s = r.gK.model('Pager', { page: r.gK.number, perPage: r.gK.number, total: r.gK.number, lastPage: r.gK.maybe(r.gK.boolean) });
        },
        23744: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => n });
            var r = i(40753),
                s = i(50633);
            let a = ['Safari', 'MobileSafari'],
                l = ['iOS', 'MacOS'],
                n = r.gK.model('DomainTrailerEntity', { available: r.gK.boolean }).views((e) => ({
                    get isAvailable() {
                        if (!(0, r._n)(e)) return !1;
                        let { settings: t } = (0, s.M)(e);
                        if (
                            !(null == t ? void 0 : t.browserInfo) ||
                            ((e) => {
                                let t = e.version ? Number(e.version.split('.')[0]) : void 0;
                                return !!(e.name && a.includes(e.name) && e.OSFamily && l.includes(e.OSFamily) && t && t < 18);
                            })(t.browserInfo)
                        )
                            return !1;
                        return e.available;
                    },
                }));
        },
        24739: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => I });
            var r = i(40753),
                s = i(80822),
                a = i(64485),
                l = i(7887),
                n = i(19388),
                o = i(90544),
                u = i(62390),
                d = i(88797),
                c = i(50633),
                g = i(85587),
                m = i(62697),
                p = i(23744),
                y = i(97335),
                v = i(38514),
                b = i(88943),
                f = i(8413);
            let R = r.gK.model('AlbumActionButton', { text: r.gK.string, url: r.gK.string, color: r.gK.string }),
                I = r.gK
                    .compose(
                        r.gK.model({
                            id: r.gK.number,
                            title: r.gK.string,
                            artists: r.gK.maybe(r.gK.array(o.P)),
                            chart: r.gK.maybe(u.I),
                            type: r.gK.maybe(r.gK.enumeration(Object.values(a._))),
                            coverUri: r.gK.maybe(r.gK.string),
                            averageColor: r.gK.maybe(r.gK.string),
                            year: r.gK.maybe(r.gK.number),
                            version: r.gK.maybe(r.gK.string),
                            isAvailable: r.gK.optional(r.gK.boolean, !0),
                            availableForOptions: r.gK.maybe(r.gK.frozen()),
                            availableForPremiumUsers: r.gK.maybe(r.gK.boolean),
                            bookmateOptionRequired: r.gK.maybe(r.gK.boolean),
                            genre: r.gK.maybe(r.gK.string),
                            trackPosition: r.gK.maybe(r.gK.frozen()),
                            trackCount: r.gK.maybe(r.gK.number),
                            bestAlbumTracks: r.gK.maybe(r.gK.frozen()),
                            trailer: r.gK.maybe(p.a),
                            durationSec: r.gK.maybe(r.gK.number),
                            listeningFinished: r.gK.maybe(r.gK.boolean),
                            releaseDate: r.gK.maybe(r.gK.string),
                            actionButton: r.gK.maybe(R),
                        }),
                        y.t,
                        m.E,
                    )
                    .views((e) => {
                        let t = {
                            get artistNames() {
                                var i;
                                return null == (i = e.artists) ? void 0 : i.map((e) => e.name).join(', ');
                            },
                            get artistName() {
                                var n, o, u, m;
                                if (null == (o = e.artists) || null == (n = o[0]) ? void 0 : n.various) return;
                                return null == (m = e.artists) || null == (u = m[0]) ? void 0 : u.name;
                            },
                            get artistIds() {
                                var p;
                                return null == (p = e.artists) ? void 0 : p.map((e) => e.id);
                            },
                            get artistId() {
                                var y, R;
                                return null == (R = e.artists) || null == (y = R[0]) ? void 0 : y.id;
                            },
                            get url() {
                                let { href: t } = (0, v.L)(e.id);
                                return t;
                            },
                            get isLiked() {
                                if (!(0, r._n)(e)) return !1;
                                let { library: t } = (0, c.M)(e);
                                return null == t ? void 0 : t.isAlbumLiked(e.id);
                            },
                            get pinId() {
                                return (0, b.i)(e.id);
                            },
                            get seeds() {
                                return ['album:'.concat(e.id)];
                            },
                            get isAlbum() {
                                return e.type === a._.ALBUM || e.type === a._.SINGLE;
                            },
                            get isPodcast() {
                                return e.type === a._.PODCAST;
                            },
                            get isAudiobook() {
                                return e.type === a._.AUDIOBOOK;
                            },
                            get isFairyTale() {
                                return e.type === a._.FAIRY_TALE;
                            },
                            get isNonMusic() {
                                if (!(0, r._n)(e)) return !1;
                                return (0, f.a)(e.type);
                            },
                            get mainObjectType() {
                                if (t.isPodcast) return s.DomainObjectType.Podcast;
                                if (t.isAudiobook || t.isFairyTale) return s.DomainObjectType.Audiobook;
                                return s.DomainObjectType.Album;
                            },
                            get isPinned() {
                                if (!(0, r._n)(e)) return !1;
                                let { pinsCollection: t } = (0, c.M)(e);
                                return t.isPinned(this.pinId);
                            },
                            get isCoverRestrictedByContentSettings() {
                                if (!(0, r._n)(e) || t.isFairyTale || !(0, d.y)(e.disclaimers)) return !1;
                                return (0, c.M)(e).settings.isContentRestrictionActive;
                            },
                            get isLegalRejected() {
                                if (!(0, r._n)(e)) return !1;
                                return e.getIsLegalRejected(e.isAvailable);
                            },
                            get isUnsafeLegal() {
                                if (!(0, r._n)(e)) return !1;
                                return e.getIsUnsafeLegal(e.isAvailable);
                            },
                            get isAvailableOnlyForPlus() {
                                var I;
                                return !e.isAvailable && (e.availableForPremiumUsers || !!(null == (I = e.availableForOptions) ? void 0 : I.includes(l.E.BOOKMATE)));
                            },
                            get shouldShowBooksBadge() {
                                var E;
                                return !!(
                                    e.bookmateOptionRequired ||
                                    (!e.availableForPremiumUsers && (null == (E = e.availableForOptions) ? void 0 : E.includes(l.E.BOOKMATE)))
                                );
                            },
                            getDisclaimerEntityRef: (i) => ({ entityType: null != i ? i : t.isPodcast ? g.n.PODCAST : g.n.ALBUM, entityId: e.id }),
                        };
                        return t;
                    })
                    .actions((e) => ({
                        toggleLike: (0, r.L3)(function* () {
                            if (!(0, r._n)(e)) return;
                            let { library: t, user: i } = (0, c.M)(e);
                            if (i.isAuthorized) {
                                let s = yield t.toggleAlbumLike({ entityId: e.id, userId: i.account.data.uid });
                                return ((0, r._n)(e) && s === n.f.OK && (e.isLiked ? e.likePending() : e.unlikePending()), s);
                            }
                        }),
                        togglePin: (0, r.L3)(function* () {
                            if (!(0, r._n)(e)) return;
                            let { pinsCollection: t, user: i } = (0, c.M)(e);
                            if (i.isAuthorized) return yield t.toggleAlbumPin({ id: e.id }, e.pinId);
                        }),
                        getKey: (t) => ''.concat(t, '_').concat(e.id),
                        updateFinished: (t) => {
                            e.listeningFinished = t;
                        },
                    }))
                    // for PulseSync: BEGIN attach addon album metadata actions
                    .actions(i(999994).metadataModelActions('album'))
                    // for PulseSync: END attach addon album metadata actions
                    .named('AlbumModel');
        },
        27506: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => r });
            var r = (function (e) {
                return ((e.OK = 'ok'), (e.ERROR = 'error'), e);
            })({});
        },
        30123: (e, t, i) => {
            'use strict';
            i.d(t, { k7: () => r, nl: () => s });
            let r = 1e3,
                s = 'https://';
        },
        30282: (e, t, i) => {
            'use strict';
            i.d(t, { sK: () => R, NN: () => s, $3: () => r, CP: () => d, tE: () => c, Ef: () => g, $5: () => p, IU: () => I, tk: () => y.t, u0: () => f });
            let r = !1,
                s = !0;
            var a = i(9519),
                l = i(39499);
            class n extends l.t {
                constructor(e = 'Internal error', { code: t = 'E_CONFIG', ...i } = {}) {
                    (super(e, { code: t, ...i }), (0, a._)(this, 'name', 'ConfigException'), Object.setPrototypeOf(this, n.prototype));
                }
            }
            class o extends n {
                constructor(e) {
                    (super('The configuration file for environment "'.concat(e, '" does not exist.'), { code: 'E_CONFIG_FILE_NOT_FOUND' }),
                        (0, a._)(this, 'name', 'NotFoundConfigException'),
                        Object.setPrototypeOf(this, o.prototype));
                }
            }
            let u = (function (e) {
                    let { manifest: t, getConfig: i } = e,
                        r = new Map();
                    return (e) => {
                        let s = r.get(e);
                        if (s) return s;
                        if (!Object.hasOwn(t, e)) return Promise.reject(new o(e));
                        let a = t[e]().then(i);
                        return (r.set(e, a), a);
                    };
                })({
                    manifest: {
                        development: () => Promise.all([i.e(3075), i.e(9306), i.e(1223), i.e(22), i.e(7906)]).then(i.bind(i, 27906)),
                        qa: () => Promise.all([i.e(3075), i.e(9306), i.e(1223), i.e(22), i.e(2978)]).then(i.bind(i, 82978)),
                        stress: () => Promise.all([i.e(3075), i.e(9306), i.e(1223), i.e(22), i.e(3552)]).then(i.bind(i, 13552)),
                        production: () => Promise.all([i.e(3075), i.e(9306), i.e(1223), i.e(22), i.e(3760)]).then(i.bind(i, 33760)),
                    },
                    getConfig: (e) => {
                        let { config: t } = e;
                        return t;
                    },
                }),
                d = (e, t) => ''.concat(e, '/').concat(t || '1.0.0'),
                c = (e, t) => (t ? e.afisha.clientId[t] : e.afisha.clientId.web);
            function g(e, t) {
                return t ? e.player.secretKey[t] : '';
            }
            var m = i(24794);
            let p = () => {
                let e = 'window.location.pathname',
                    t = m.env.APP_VERSION || '',
                    i = 'production';
                return {
                    rumSettings: {
                        rumId: 'ru.music.frontend.desktop',
                        project: 'music.frontend.desktop',
                        service: 'frontend-desktop',
                        platform: 'desktop',
                        page: e,
                        heroElement: 'body',
                        version: t,
                        environment: i,
                    },
                    errorBooster: {
                        project: 'music.frontend.desktop',
                        platform: 'desktop',
                        page: e,
                        version: t,
                        environment: i,
                        unhandledRejection: !0,
                        uncaughtException: !0,
                        resourceFails: !0,
                    },
                };
            };
            var y = i(71242),
                v = i(10285),
                b = i(42668);
            let f = (e, t, i) => {
                let { allowCustomPrefixUrl: r, prefixUrl: s } = e.resources.musicExternalApi,
                    a = r && 'string' == typeof i && i.length > 0 ? i : s;
                return (0, v.r)(a, t, b.B);
            };
            var R = (function (e) {
                return ((e.WEB = 'YandexMusicWebNext'), (e.DESKTOP = 'YandexMusicDesktopApp'), e);
            })({});
            let I = async (e) => ({ env: e, publicConfig: await u(e) });
        },
        31510: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => r });
            let r = (e) => ({ uri: e.uri, color: e.color });
        },
        34407: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => r });
            let r = 100;
        },
        34961: (e, t, i) => {
            'use strict';
            i.d(t, { W: () => v, s: () => b });
            var r = i(88800),
                s = i(84961),
                a = i(58390),
                l = i(53548),
                n = i(33580),
                o = i(39499),
                u = i(89108),
                d = i(70003),
                c = i(72288),
                g = i(16818);
            (0, s.eO)(!1);
            let m = (0, l.createContext)(null),
                p = (e) => {
                    let { children: t, store: i, storeKey: s } = e,
                        a = (0, l.useMemo)(() => ({ store: i, storeKey: s }), [i, s]);
                    return (0, r.jsx)(m.Provider, { value: a, children: t });
                },
                y = (e) => {
                    let { nonce: t, patchKey: i, patchesRef: s } = e;
                    return (
                        (0, a.useServerInsertedHTML)(() => {
                            let e = s.current;
                            return ((s.current = []), 0 === e.length)
                                ? null
                                : (0, r.jsx)('script', {
                                      'data-csp-hash': !0,
                                      dangerouslySetInnerHTML: {
                                          __html: ((e, t) =>
                                              "\n        window.__PAGE_STATE_PATCHES__ = window.__PAGE_STATE_PATCHES__ || {};\n        window.__PAGE_STATE_PATCHES__['"
                                                  .concat(e, "'] =\n            window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'] || [];\n        window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'].push(")
                                                  .concat((0, n.Gr)(t), ");\n        window.dispatchEvent(new Event('")
                                                  .concat(u.O, "'));\n    "))(i, e),
                                      },
                                      nonce: null != t ? t : void 0,
                                  });
                        }),
                        null
                    );
                },
                v = (e) => {
                    let { createStore: t, patchKey: i } = e,
                        s = () => {
                            var e, t;
                            let r = null != (t = null == (e = window.__PAGE_STATE_PATCHES__) ? void 0 : e[i]) ? t : [];
                            return (window.__PAGE_STATE_PATCHES__ && delete window.__PAGE_STATE_PATCHES__[i], r);
                        };
                    return {
                        pageStoreProvider: (e) => {
                            let { children: a, nonce: l } = e,
                                n = (0, g.Y)(),
                                o = (0, c.g)(),
                                { store: m, patchesRef: v } = (0, d.m)({
                                    createStore: () => t({ ...n, rootStore: o }),
                                    getPendingPatchBatches: s,
                                    patchesUpdatedEventName: u.O,
                                });
                            return (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)(y, { nonce: l, patchKey: i, patchesRef: v }), (0, r.jsx)(p, { store: m, storeKey: i, children: a })],
                            });
                        },
                    };
                };
            function b(e) {
                let { throwOnAbsence: t = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    i = (0, l.useContext)(m);
                if (!i || i.storeKey !== e) {
                    var r;
                    if (!t) return null;
                    throw new o.t('Page store context is missing or has unexpected key', {
                        code: 'E_CONTEXT_PAGE_STORE_NULL',
                        data: { actualStoreKey: null != (r = null == i ? void 0 : i.storeKey) ? r : 'null', expectedStoreKey: e },
                    });
                }
                return i.store;
            }
        },
        35994: (e, t, i) => {
            'use strict';
            i.d(t, { R: () => s });
            var r = i(67174);
            let s = (e) => (0, r.u)('/artist/:artistId', { params: { artistId: e } });
        },
        38514: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => s });
            var r = i(67174);
            let s = (e) => (0, r.u)('/album/:albumId', { params: { albumId: e } });
        },
        39339: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => b });
            var r = i(40753),
                s = i(89916),
                a = i(91927),
                l = i(19388),
                n = i(50633),
                o = i(27506),
                u = i(67174),
                d = i(23744),
                c = i(97335),
                g = i(67318),
                m = i(34407),
                p = i(554),
                y = i(18243),
                v = i(99007);
            let b = r.gK
                .compose(
                    r.gK.model({
                        uuid: r.gK.string,
                        isAvailable: r.gK.boolean,
                        revision: r.gK.maybe(r.gK.number),
                        uid: r.gK.number,
                        kind: r.gK.number,
                        title: r.gK.maybe(r.gK.string),
                        coverUri: r.gK.maybe(r.gK.string),
                        tracksCount: r.gK.maybe(r.gK.number),
                        averageColor: r.gK.maybe(r.gK.string),
                        generatedPlaylistType: r.gK.maybe(r.gK.string),
                        personalColor: r.gK.maybeNull(r.gK.number),
                        visibility: r.gK.maybe(r.gK.string),
                        trailer: r.gK.maybe(d.a),
                    }),
                    c.t,
                )
                .views((e) => ({
                    get key() {
                        return ''.concat(e.uuid, '_').concat(e.uid, '_').concat(e.kind);
                    },
                    get url() {
                        let { href: t } = (0, u.u)('/playlists/:playlistUuid', { params: { playlistUuid: e.uuid } });
                        return t;
                    },
                    get isLikesCountHidden() {
                        return e.kind === v.j.LIKE || e.kind === v.j.CHART || e.generatedPlaylistType;
                    },
                    get isFavouritePlaylist() {
                        return e.kind === v.j.LIKE;
                    },
                    get isPublic() {
                        return e.visibility === a.L.PUBLIC;
                    },
                    get isLiked() {
                        if (!(0, r._n)(e)) return !1;
                        let { library: t } = (0, n.M)(e);
                        return t.isPlaylistLiked((0, p.m)(e));
                    },
                    get pinId() {
                        return (0, y.f)(e);
                    },
                    get id() {
                        return (0, p.m)(e);
                    },
                    get isPinned() {
                        if (!(0, r._n)(e)) return !1;
                        let { pinsCollection: t } = (0, n.M)(e);
                        return t.isPinned(this.pinId);
                    },
                    get isOwnPlaylist() {
                        let { user: t } = (0, n.M)(e);
                        return !!(t.isAuthorized && e.uid && t.account.data.uid && e.uid === t.account.data.uid);
                    },
                    get canUserChange() {
                        if (!(0, r._n)(e)) return !1;
                        return this.isOwnPlaylist && !this.isFavouritePlaylist;
                    },
                    get isOwnFavouritePlaylist() {
                        if (!(0, r._n)(e)) return !1;
                        return this.isFavouritePlaylist && this.isOwnPlaylist;
                    },
                }))
                .actions((e) => ({
                    toggleLike: (0, r.L3)(function* () {
                        if (!(0, r._n)(e)) return;
                        let { library: t, user: i } = (0, n.M)(e);
                        if (i.isAuthorized) {
                            let s = yield t.togglePlaylistLike({ userId: i.account.data.uid, entityId: e.id, ownerId: e.uid, kindId: e.kind });
                            return ((0, r._n)(e) && s === l.f.OK && (e.isLiked ? e.likePending() : e.unlikePending()), s);
                        }
                    }),
                    togglePin: (0, r.L3)(function* () {
                        if (!(0, r._n)(e)) return;
                        let { pinsCollection: t, user: i } = (0, n.M)(e);
                        if (i.isAuthorized) return yield t.togglePlaylistPin({ uid: e.uid, kind: e.kind }, e.pinId);
                    }),
                    changePlaylist: (0, r.L3)(function* (t) {
                        if (!(0, r._n)(e)) return g.Y.ERROR;
                        let { usersResource: i, modelActionsLogger: a } = (0, r._$)(e);
                        try {
                            var l, n;
                            // for PulseSync: BEGIN preserve playlist revision and availability after edits
                            let result = yield i.changePlaylistRelative({ userId: e.uid, diff: t, revision: null != (l = e.revision) ? l : 0, playlistKind: e.kind });
                            if (!(0, r._n)(e)) return g.Y.ERROR;
                            // for PulseSync: END preserve playlist revision and availability after edits
                            // for PulseSync: BEGIN keep playlist track counts for append-to-end insertion
                            Number.isSafeInteger(result.trackCount) && result.trackCount >= 0 && (e.tracksCount = result.trackCount);
                            // for PulseSync: END keep playlist track counts for append-to-end insertion
                            // for PulseSync: BEGIN preserve playlist revision and availability after edits
                            return ((e.revision = result.revision), (e.isAvailable = null == (n = result.available) || n), g.Y.OK);
                            // for PulseSync: END preserve playlist revision and availability after edits
                        } catch (e) {
                            if ((a.error(e), e && 'object' == typeof e && 'statusCode' in e && e.statusCode === s.X1.PRECONDITION_FAILED)) return g.Y.RELOAD;
                            return g.Y.ERROR;
                        }
                    }),
                    changeTitle: (0, r.L3)(function* (t) {
                        if (!(0, r._n)(e)) return o.F.ERROR;
                        if (e.title === t) return o.F.OK;
                        let { usersResource: i, modelActionsLogger: s } = (0, r._$)(e);
                        if (e.canUserChange) {
                            if (t.length < 1 || t.length > m.k) return o.F.ERROR;
                            let r = e.title;
                            e.title = t;
                            try {
                                let s = yield i.changePlaylistTitle({ title: t, userId: e.uid, playlistKind: e.kind });
                                if (!(null == s ? void 0 : s.title)) return ((e.title = r), o.F.ERROR);
                                return ((e.title = s.title), o.F.OK);
                            } catch (t) {
                                ((e.title = r), s.error(t));
                            }
                        }
                        return o.F.ERROR;
                    }),
                    deletePlaylist: (0, r.L3)(function* () {
                        if (!(0, r._n)(e) || !e.canUserChange) return o.F.ERROR;
                        let { pinsCollection: t } = (0, n.M)(e),
                            { usersResource: i, modelActionsLogger: s } = (0, r._$)(e);
                        try {
                            return (yield i.deletePlaylist({ userId: e.uid, playlistKind: e.kind }), t.isPinned(e.pinId) && t.deletePin(e.pinId), o.F.OK);
                        } catch (e) {
                            s.error(e);
                        }
                        return o.F.ERROR;
                    }),
                    toggleVisibility: (0, r.L3)(function* (t) {
                        if (!(0, r._n)(e) || (!e.canUserChange && !e.isOwnFavouritePlaylist)) return o.F.ERROR;
                        let { usersResource: i, modelActionsLogger: s } = (0, r._$)(e),
                            { user: l } = (0, n.M)(e),
                            u = e.visibility,
                            d = e.isPublic ? a.L.PRIVATE : a.L.PUBLIC;
                        t && (d = t);
                        try {
                            return (
                                (e.visibility = d),
                                e.isOwnFavouritePlaylist
                                    ? yield l.setSettings({ userMusicVisibility: d })
                                    : yield i.togglePlaylistVisibility({ visibility: d, userId: e.uid, playlistKind: e.kind }),
                                o.F.OK
                            );
                        } catch (e) {
                            s.error(e);
                        }
                        return ((e.visibility = u), o.F.ERROR);
                    }),
                    // for PulseSync: BEGIN playlist model download-to-file action
                    downloadToFile: (0, r.L3)(function* () {
                        if (!(0, r._n)(e)) return;
                        let { usersResource: resource, modelActionsLogger: logger } = (0, r._$)(e);
                        try {
                            let { tracks = [] } = yield resource.getPlaylistWithTracksIds({
                                userId: String(e.uid),
                                playlistKind: e.kind,
                                resumeStream: !1,
                            });
                            if (!(0, r._n)(e)) return;
                            let trackIds = tracks
                                .map((track) => (null == track?.id ? null : track.albumId ? ''.concat(track.id, ':').concat(track.albumId) : String(track.id)))
                                .filter(Boolean);
                            trackIds.length && window.musicDesktop?.pulsesync.downloads.tracks?.(trackIds, 'playlist', e.title || '');
                        } catch (error) {
                            logger.error(error);
                        }
                    }),
                    // for PulseSync: END playlist model download-to-file action
                    getKey: (t) => ''.concat(t, '_').concat(e.id),
                }));
        },
        41928: (e, t, i) => {
            'use strict';
            i.d(t, { B: () => a, N: () => l });
            var r = i(53548),
                s = i(39499);
            let a = (0, r.createContext)(null);
            function l() {
                let e = (0, r.useContext)(a);
                if (null === e) throw new s.t('Container cannot be null, please add a context provider', { code: 'E_CONTEXT_CONTAINER_NULL' });
                return e;
            }
        },
        48109: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => r });
            let r = (e) => {
                var t, i;
                return 'string' == typeof (null == e ? void 0 : e.average)
                    ? null == e
                        ? void 0
                        : e.average
                    : 'object' == typeof (null == e ? void 0 : e.average) && 'string' == typeof (null == e || null == (t = e.average) ? void 0 : t.color)
                      ? null == e || null == (i = e.average)
                          ? void 0
                          : i.color
                      : '';
            };
        },
        50348: (e, t, i) => {
            'use strict';
            i.d(t, { b: () => r, j: () => s });
            let r = {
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
                s = {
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
        50633: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => s });
            var r = i(40753);
            let s = (e) => {
                let t = (0, r.Zn)(e);
                if (((e) => 'object' == typeof e && null !== e && 'isRootModel' in e && !0 === e.isRootModel)(t)) return t;
                let { rootStore: i } = (0, r._$)(e);
                return i || t;
            };
        },
        50672: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => a });
            var r = i(40753),
                s = i(99211);
            let a = (e) =>
                (0, r.wg)({
                    ...(0, s.j)(e),
                    owner: e.owner ? ((e) => ({ uid: e.uid, login: e.login, name: e.name, sex: e.sex, verified: e.verified }))(e.owner) : void 0,
                    description: e.description,
                    tags: e.tags,
                    modified: e.modified,
                    madeForUser: e.madeForUser
                        ? ((e) =>
                              (0, r.wg)({
                                  caseForms: e.caseForms
                                      ? ((e) =>
                                            (0, r.wg)({
                                                nominative: e.nominative,
                                                genitive: e.genitive,
                                                dative: e.dative,
                                                accusative: e.accusative,
                                                instrumental: e.instrumental,
                                                prepositional: e.prepositional,
                                            }))(e.caseForms)
                                      : null,
                              }))(e.madeForUser)
                        : null,
                });
        },
        52440: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => u });
            var r = i(40753),
                s = i(27506),
                a = i(74773),
                l = i(66911),
                n = i(67311),
                o = i(23341);
            function u(e, t) {
                let { useAppendMode: i = !1 } = null != t ? t : {};
                return r.gK
                    .compose(
                        r.gK.model('PageLoader', {
                            items: r.gK.maybeNull(r.gK.array(r.gK.maybeNull(e))),
                            requestsCount: r.gK.optional(r.gK.number, 0),
                            initialRequestLoadingState: r.gK.optional(r.gK.enumeration(Object.values(a.G)), a.G.IDLE),
                            lastRejectedPagesList: r.gK.optional(r.gK.array(r.gK.number), []),
                            pager: r.gK.maybeNull(o.j),
                            pageStates: r.gK.maybeNull(r.gK.array(r.gK.enumeration(Object.values(a.G)))),
                        }),
                        n.p,
                    )
                    .views((e) => {
                        let t = {
                            isPageNeedToLoad: (t) => {
                                var i;
                                return null == (i = e.pageStates) || !i[t] || e.pageStates[t] === a.G.IDLE;
                            },
                            get isSomePageResolved() {
                                var r;
                                return !!((null == (r = e.pageStates) ? void 0 : r.length) && e.pageStates.some((e) => e === a.G.RESOLVE));
                            },
                            get isEmpty() {
                                var s;
                                return t.isSomePageResolved && !(null == (s = e.items) ? void 0 : s.length);
                            },
                            get isNeedToMakeInitialRequest() {
                                return e.initialRequestLoadingState === a.G.IDLE;
                            },
                            get isInitialRequestRejected() {
                                return e.initialRequestLoadingState === a.G.REJECT;
                            },
                            get hasMorePages() {
                                var l;
                                return !!i && !(null == (l = e.pager) ? void 0 : l.lastPage);
                            },
                            get rejectedPagesCount() {
                                var n;
                                if (t.isInitialRequestRejected || !(null == (n = e.pageStates) ? void 0 : n.length)) return 0;
                                return e.pageStates.filter((e) => e === a.G.REJECT).length;
                            },
                        };
                        return t;
                    })
                    .actions((e) => {
                        let t = {
                            setPageState: (r, s) => {
                                let l;
                                if (([a.G.IDLE, a.G.PENDING].includes(e.initialRequestLoadingState) && (e.initialRequestLoadingState = s), i)) l = r + 1;
                                else {
                                    var n, o, u, d;
                                    l = Math.ceil(
                                        (null != (u = null == (n = e.pager) ? void 0 : n.total) ? u : 0) /
                                            (null != (d = null == (o = e.pager) ? void 0 : o.perPage) ? d : 1),
                                    );
                                }
                                let c = Math.max(r + 1, l);
                                (t.ensurePageStatesInitialized(c), e.pageStates && (e.pageStates[r] = s), s === a.G.REJECT && t.addLastRejectedPageToList(r));
                            },
                            setItems: (n, o) => {
                                var u;
                                let { page: d, pager: c, responseStatus: g } = o;
                                if (((e.requestsCount = (null != (u = e.requestsCount) ? u : 0) + 1), g === s.F.ERROR || !n || !c))
                                    return void t.setPageState(d, a.G.REJECT);
                                (e.pager
                                    ? i && ((e.pager.lastPage = c.lastPage), (e.pager.perPage = c.perPage))
                                    : (e.pager = { page: c.page, perPage: c.perPage, total: c.total, lastPage: c.lastPage }),
                                    t.setPageState(d, a.G.RESOLVE),
                                    (e.pager.page = d),
                                    i
                                        ? (e.items || (e.items = (0, r.wg)([])), e.items && e.items.push(...n))
                                        : (e.items || (e.items = (0, r.wg)(Array.from({ length: e.pager.total }, () => null))),
                                          e.items && (0, l.I)({ items: e.items, mappedRawItems: n, page: d, pageSize: e.pager.perPage })));
                            },
                            resetRejectedPagesState() {
                                var t, i, r;
                                for (let s = 0; s < (null != (i = null == (t = e.pageStates) ? void 0 : t.length) ? i : 0); s++)
                                    (null == (r = e.pageStates) ? void 0 : r[s]) === a.G.REJECT && (e.pageStates[s] = a.G.IDLE);
                            },
                            addLastRejectedPageToList(t) {
                                var i, r, s;
                                for (e.lastRejectedPagesList.push(t); (null != (r = null == (i = e.lastRejectedPagesList) ? void 0 : i.length) ? r : 0) > 5;)
                                    null == (s = e.lastRejectedPagesList) || s.shift();
                            },
                            ensurePageStatesInitialized(t) {
                                if (t <= 0) return;
                                if (!e.pageStates) {
                                    let i = Array.from({ length: t }, () => a.G.IDLE);
                                    e.pageStates = (0, r.wg)(i);
                                    return;
                                }
                                let i = e.pageStates.length;
                                if (t > i) {
                                    let r = Array.from({ length: t - i }, () => a.G.IDLE);
                                    e.pageStates.push(...r);
                                }
                            },
                            reset() {
                                ((e.initialRequestLoadingState = a.G.IDLE),
                                    (e.requestsCount = 0),
                                    (e.lastRejectedPagesList = (0, r.wg)([])),
                                    e.destroyItems([e.items, e.pager, e.pageStates]));
                            },
                        };
                        return t;
                    });
            }
        },
        53399: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => s });
            var r = i(81592);
            let s = (e) => {
                if (!e) return;
                let t = [];
                return (
                    e.forEach((i, s) => {
                        let a = e[s + 1];
                        'string' == typeof i && 'object' == typeof a && t.push({ ...(0, r.v)(a), separator: i });
                    }),
                    t.length > 0 ? t : void 0
                );
            };
        },
        53892: (e, t, i) => {
            'use strict';
            i.d(t, { n: () => r });
            let r = {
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
        57285: (e, t, i) => {
            'use strict';
            i.d(t, { n: () => r });
            let r = (e) => ({ available: !!(null == e ? void 0 : e.available) });
        },
        59497: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => a });
            var r = i(40753),
                s = i(74773);
            let a = r.gK.model('LoadingState', { loadingState: r.gK.enumeration(Object.values(s.G)) }).views((e) => ({
                get isNeededToLoad() {
                    return e.loadingState === s.G.IDLE;
                },
                get isLoading() {
                    return e.loadingState === s.G.PENDING;
                },
                get isResolved() {
                    return e.loadingState === s.G.RESOLVE;
                },
                get isRejected() {
                    return e.loadingState === s.G.REJECT;
                },
            }));
        },
        62390: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => a });
            var r = i(40753),
                s = i(88333);
            let a = r.gK.model('Chart', { position: r.gK.maybe(r.gK.number), progress: r.gK.maybe(r.gK.enumeration(Object.values(s._))) });
        },
        62697: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => u });
            var r = i(40753),
                s = i(62837),
                a = i(91121),
                l = i(80629),
                n = i(20775),
                o = i(81828);
            let u = r.gK
                .model('ExplicitModel', {
                    contentWarning: r.gK.maybe(r.gK.enumeration(Object.values(a.K))),
                    trackType: r.gK.maybe(r.gK.enumeration(Object.values(l.S))),
                    disclaimers: r.gK.maybe(r.gK.frozen()),
                    resolvedDisclaimers: r.gK.maybe(r.gK.frozen()),
                })
                .views((e) => ({
                    get isExplicit() {
                        return (0, o.A)(e.contentWarning);
                    },
                    get explicitDisclaimer() {
                        if (!(0, r._n)(e) || !e.disclaimers) return null;
                        return (0, s.DQ)(e.disclaimers);
                    },
                    get hasModalDisclaimer() {
                        if (!e.disclaimers) return !1;
                        return (0, s.Ve)(e.disclaimers, s.Yw.MODAL);
                    },
                    getIsLegalRejected: (t) => !!(0, r._n)(e) && (0, n.x)(t, e.disclaimers),
                    getIsUnsafeLegal(t) {
                        return !!(0, r._n)(e) && !!e.disclaimers && t && this.hasModalDisclaimer;
                    },
                    get isForeignAgent() {
                        if (!(0, r._n)(e) || !e.disclaimers) return !1;
                        return (0, s.Ve)(e.disclaimers, s.Yw.FOREIGN_AGENT);
                    },
                    get resolvedForeignAgentData() {
                        var t;
                        if (!e.resolvedDisclaimers) return null;
                        let i = e.resolvedDisclaimers[s.Yw.FOREIGN_AGENT];
                        return null != (t = null == i ? void 0 : i[0]) ? t : null;
                    },
                    get resolvedDescriptionTexts() {
                        if (!e.resolvedDisclaimers) return null;
                        let t = e.resolvedDisclaimers[s.Yw.DESCRIPTION_TEXT];
                        if (!t || 0 === t.length) return null;
                        let i = [];
                        for (let e of t) e.title && i.push(e.title);
                        return i.length > 0 ? i : null;
                    },
                    get resolvedModalData() {
                        var i;
                        if (!e.resolvedDisclaimers) return null;
                        let t = e.resolvedDisclaimers[s.Yw.MODAL];
                        return null != (i = null == t ? void 0 : t[0]) ? i : null;
                    },
                }))
                .actions((e) => {
                    let { disclaimerDictionary: t, modelActionsLogger: i } = (0, r._$)(e),
                        a = (0, r.L3)(function* (s) {
                            try {
                                if (!(0, r._n)(e) || !e.disclaimers) return null;
                                let i = yield t.resolveByType(e.disclaimers, s);
                                if (0 === i.length) return null;
                                return i;
                            } catch (e) {
                                return (i.error(e), null);
                            }
                        });
                    return {
                        getDisclaimerData: (0, r.L3)(function* (e) {
                            return yield a(e);
                        }),
                        getModalDisclaimerData: (0, r.L3)(function* () {
                            var e;
                            let t = yield a(s.Yw.MODAL);
                            return t && null != (e = t[0]) ? e : null;
                        }),
                        getForeignAgentDisclaimerData: (0, r.L3)(function* () {
                            var e;
                            let t = yield a(s.Yw.FOREIGN_AGENT);
                            return t && null != (e = t[0]) ? e : null;
                        }),
                        getDescriptionTexts: (0, r.L3)(function* () {
                            if (e.resolvedDescriptionTexts) return e.resolvedDescriptionTexts;
                            let t = yield a(s.Yw.DESCRIPTION_TEXT);
                            if (!t) return null;
                            let i = [];
                            for (let e of t) e.title && i.push(e.title);
                            return i.length > 0 ? i : null;
                        }),
                        resolveAllDisclaimers: (0, r.L3)(function* () {
                            if ((0, r._n)(e) && e.disclaimers && 0 !== e.disclaimers.length)
                                try {
                                    let i = yield t.resolveAll(e.disclaimers);
                                    e.resolvedDisclaimers = (0, r.wg)(i);
                                } catch (e) {
                                    i.error(e);
                                }
                        }),
                    };
                });
        },
        63425: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => s });
            var r = i(40753);
            let s = r.gK.model('Cover', { uri: r.gK.maybe(r.gK.string), color: r.gK.maybe(r.gK.string), videoUrl: r.gK.maybe(r.gK.string) });
        },
        66911: (e, t, i) => {
            'use strict';
            function r(e) {
                let { items: t, mappedRawItems: i, page: r, pageSize: s } = e,
                    a = r * s,
                    l = 0;
                for (let e = a; e < a + s; e++) (i[l] && (t[e] = i[l]), l++);
            }
            i.d(t, { I: () => r });
        },
        67174: (e, t, i) => {
            'use strict';
            (i.d(t, { u: () => u }), i(30282));
            var r = i(33580),
                s = i(50348),
                a = i(30123);
            let l = (e) => {
                    var t;
                    if (!e) return e;
                    let i = (null != (t = e.split('?')[0]) ? t : '').split('/').filter(Boolean);
                    for (let e of Object.keys(s.j)) {
                        let t = e.split('/').filter(Boolean);
                        if (i.length !== t.length) continue;
                        let r = !0;
                        for (let e = 0; e < t.length; e++) {
                            let s = t[e],
                                a = i[e];
                            if (s && !s.startsWith(':') && s !== a) {
                                r = !1;
                                break;
                            }
                        }
                        if (r) return e;
                    }
                    return e;
                },
                n = (e) => {
                    let t = [],
                        i = e.split('/').filter(Boolean),
                        r = [];
                    for (let e of i) e.startsWith(':') ? t.push(e.substring(1)) : r.push(e);
                    let s = '/'.concat(r.join('/'));
                    if (0 === t.length) return e;
                    let a = t.map((e) => ''.concat(e, '=:').concat(e)).join('&');
                    return ''.concat(s, '?').concat(a);
                },
                o = (e) =>
                    e
                        .split('/')
                        .filter(Boolean)
                        .filter((e) => e.startsWith(':'))
                        .map((e) => e.substring(1)),
                u = function (e) {
                    for (var t, i = arguments.length, u = Array(i > 1 ? i - 1 : 0), d = 1; d < i; d++) u[d - 1] = arguments[d];
                    let [c] = u,
                        g = e.includes(':'),
                        m = e.includes('?'),
                        p = 'string' == typeof e ? e : String(e);
                    if (
                        (p.includes(a.nl) && (c = { ...c, options: { ...(null == c ? void 0 : c.options), isExternalLink: !0 } }),
                        m &&
                            ((e) => {
                                let [t, i] = e.split('?'),
                                    r = new URLSearchParams(i);
                                return Object.keys(s.j).some((e) => {
                                    let i = o(e);
                                    return 0 !== i.length && n(e).split('?')[0] === t && i.every((e) => r.has(e));
                                });
                            })(p))
                    )
                        return (0, r.no)(p, c);
                    if (m && !g) {
                        let e = l(p),
                            i = o(e);
                        if (i.length > 0) {
                            let s = ((e, t) => {
                                    var i;
                                    let r = (null != (i = e.split('?')[0]) ? i : '').split('/').filter(Boolean);
                                    return t
                                        .split('/')
                                        .filter(Boolean)
                                        .reduce((e, t, i) => {
                                            let s = r[i];
                                            return (t.startsWith(':') && s && (e[t.substring(1)] = s), e);
                                        }, {});
                                })(p, e),
                                a = {
                                    ...((e, t) => {
                                        let i = e.split('?')[1];
                                        if (!i) return {};
                                        let r = new Set(t),
                                            s = {};
                                        return (
                                            new URLSearchParams(i).forEach((e, t) => {
                                                r.has(t) || (s[t] = e);
                                            }),
                                            s
                                        );
                                    })(p, i),
                                    ...(null != (t = null == c ? void 0 : c.query) ? t : {}),
                                },
                                l = n(e);
                            return (0, r.no)(l, { ...c, params: s, query: a });
                        }
                    }
                    if (g || m) {
                        let e = n(p);
                        return (0, r.no)(e, c);
                    }
                    let y = l(p),
                        v = (function (e, t) {
                            let [i, r] = e.split('?'),
                                s = null == i ? void 0 : i.split('/').filter(Boolean),
                                a = {},
                                l = t.split('/').filter(Boolean);
                            if ((null == s ? void 0 : s.length) !== l.length || (l[0] && !e.startsWith('/'.concat(l[0])))) return a;
                            for (let e = 0; e < l.length; e++) {
                                let t = l[e],
                                    i = s && s[e];
                                (null == t ? void 0 : t.startsWith(':')) && i && (a[t.substring(1)] = i);
                            }
                            return (
                                r &&
                                    r.split('&').map((e) => {
                                        let [t, i] = e.split('=');
                                        t && void 0 !== i && (a[t] = i);
                                    }),
                                a
                            );
                        })(p, y),
                        b = n(y);
                    return (0, r.no)(b, { ...c, params: v });
                };
        },
        67311: (e, t, i) => {
            'use strict';
            i.d(t, { p: () => s });
            var r = i(40753);
            let s = r.gK.model('ModelDestroyManager').actions(() => ({
                destroyItems(e) {
                    (e.forEach((e) => {
                        e && (0, r.Yo)(e);
                    }),
                        queueMicrotask(() => {
                            e.forEach((e) => {
                                e && (0, r.zr)(e);
                            });
                        }));
                },
            }));
        },
        67318: (e, t, i) => {
            'use strict';
            i.d(t, { Y: () => r });
            var r = (function (e) {
                return ((e.OK = 'ok'), (e.ERROR = 'error'), (e.RELOAD = 'reload'), e);
            })({});
        },
        71242: (e, t, i) => {
            'use strict';
            i.d(t, { t: () => r });
            let r = {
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
        71601: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 15486));
        },
        72288: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => a, g: () => l });
            var r = i(53548),
                s = i(39499);
            let a = (0, r.createContext)(null);
            function l() {
                let e = (0, r.useContext)(a);
                if (null === e) throw new s.t('Store cannot be null, please add a context provider', { code: 'E_CONTEXT_STORE_NULL' });
                return e;
            }
        },
        74773: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => r });
            var r = (function (e) {
                return ((e.IDLE = 'IDLE'), (e.PENDING = 'PENDING'), (e.RESOLVE = 'RESOLVE'), (e.REJECT = 'REJECT'), e);
            })({});
        },
        78460: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => a });
            var r = i(40753),
                s = i(90544);
            let a = i(83176).Z.props({ artists: r.gK.maybe(r.gK.array(s.P)) });
        },
        81592: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => r });
            let r = (e) => {
                var t, i;
                return {
                    id: String(e.id),
                    name: e.name,
                    various: e.various,
                    isComposer: e.composer,
                    isAvailable: null == (i = e.available) || i,
                    disclaimers: e.disclaimers,
                    // for PulseSync: BEGIN retain artist cover fallbacks for addon metadata
                    coverUri: (null == (t = e.cover) ? void 0 : t.uri) ?? e.coverUri ?? e.ogImage,
                    // for PulseSync: END retain artist cover fallbacks for addon metadata
                };
            };
        },
        81828: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => s });
            var r = i(91121);
            let s = (e) => e === r.K.EXPLICIT;
        },
        83176: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => a });
            var r = i(40753);
            let s = r.gK.model('TrackIdModel', { id: r.gK.union(r.gK.string, r.gK.number), albumId: r.gK.maybe(r.gK.number), timestamp: r.gK.maybe(r.gK.string) }),
                a = i(39339)
                    .$.props({ tracks: r.gK.maybe(r.gK.array(s)) })
                    .actions((e) => ({ getKey: (t) => ''.concat(t, '_').concat(e.id) }));
        },
        83890: (e, t, i) => {
            'use strict';
            i.d(t, { p: () => a });
            var r = i(40753),
                s = i(8203);
            let a = (e) => {
                let t = (0, s.m)(e);
                return (0, r.wg)(t);
            };
        },
        85587: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => r, n: () => s });
            var r = (function (e) {
                    return ((e.CONTENT_RESTRICTION = 'CONTENT_RESTRICTION'), (e.REJECT = 'REJECT'), (e.UNSAFE = 'UNSAFE'), e);
                })({}),
                s = (function (e) {
                    return ((e.ALBUM = 'album'), (e.PODCAST = 'podcast'), (e.AUDIOBOOK = 'audiobook'), (e.ARTIST = 'artist'), (e.TRACK = 'track'), (e.CLIP = 'clip'), e);
                })({});
        },
        88797: (e, t, i) => {
            'use strict';
            i.d(t, { y: () => a });
            var r = i(62837);
            let s = [
                    [r.Yw.EXPLICIT_ICON, r.JU.E],
                    [r.Yw.AGE_18_ICON, r.JU.AGE_18],
                    [r.Yw.EXCLAMATION_ICON, r.JU.EXCLAMATION],
                ],
                a = (e) => {
                    let t = (0, r.X1)([...(null != e ? e : [])]);
                    for (let [e, i] of s) if (t.some((t) => t.type === e)) return i;
                    return null;
                };
        },
        88943: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => s });
            var r = i(88572);
            let s = (e) => ''.concat(r._.ALBUM_ITEM).concat(e);
        },
        89625: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => o });
            var r = i(48109),
                s = i(31510),
                a = i(57285),
                l = i(81592),
                n = i(53399);
            let o = (e) => {
                var t;
                return {
                    ...(0, l.v)(e),
                    decomposed: (0, n.m)(e.decomposed),
                    coverType: null == (t = e.cover) ? void 0 : t.type,
                    averageColor: (0, r.Q)(e.derivedColors),
                    counts: e.counts ? ((e) => ({ albums: e.directAlbums, compilations: e.alsoAlbums, tracks: e.tracks }))(e.counts) : void 0,
                    trailer: (0, a.n)(e.trailer),
                    cutoutCover: e.cutoutCover ? (0, s.e)(e.cutoutCover) : void 0,
                };
            };
        },
        90544: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => b });
            var r = i(40753),
                s = i(41039),
                a = i(19388),
                l = i(50633),
                n = i(85587),
                o = i(63425),
                u = i(62697),
                d = i(23744),
                c = i(97335),
                g = i(35994),
                m = i(6215);
            let p = r.gK
                    .compose(
                        r.gK.model('BaseArtist', {
                            id: r.gK.string,
                            name: r.gK.string,
                            various: r.gK.maybe(r.gK.boolean),
                            isComposer: r.gK.maybe(r.gK.boolean),
                            isAvailable: r.gK.boolean,
                            trailer: r.gK.maybe(d.a),
                            coverUri: r.gK.maybe(r.gK.string),
                            coverType: r.gK.maybe(r.gK.string),
                            cutoutCover: r.gK.maybe(o.$),
                        }),
                        c.t,
                        u.E,
                    )
                    .views((e) => ({
                        get key() {
                            return ''.concat(e.id, '_').concat(e.name);
                        },
                        get url() {
                            let { href: t } = (0, g.R)(e.id);
                            return t;
                        },
                        get isLiked() {
                            if (!(0, r._n)(e)) return !1;
                            let { library: t } = (0, l.M)(e);
                            return t.isArtistLiked(e.id);
                        },
                        get isDisliked() {
                            if (!(0, r._n)(e)) return !1;
                            let { library: t } = (0, l.M)(e);
                            return t.isArtistDisliked(e.id);
                        },
                        get pinId() {
                            return (0, m.E)(e.id);
                        },
                        get seeds() {
                            return ['artist:'.concat(e.id)];
                        },
                        get isPinned() {
                            if (!(0, r._n)(e)) return !1;
                            let { pinsCollection: t } = (0, l.M)(e);
                            return t.isPinned(this.pinId);
                        },
                        // for PulseSync: BEGIN guard artist legal views after node destruction
                        get isLegalRejected() {
                            if (!(0, r._n)(e)) return !1;
                            return e.getIsLegalRejected(e.isAvailable);
                        },
                        get isUnsafeLegal() {
                            if (!(0, r._n)(e)) return !1;
                            return e.getIsUnsafeLegal(e.isAvailable);
                        },
                        // for PulseSync: END guard artist legal views after node destruction
                        get isCoverFromAlbum() {
                            if (!(0, r._n)(e)) return !1;
                            return e.coverType === s.Q.FROM_ALBUM_COVER;
                        },
                        getDisclaimerEntityRef: (t) => ({ entityType: null != t ? t : n.n.ARTIST, entityId: e.id }),
                    }))
                    .actions((e) => ({
                        toggleLike: (0, r.L3)(function* () {
                            if (!(0, r._n)(e)) return;
                            let { library: t, user: i } = (0, l.M)(e);
                            if (i.isAuthorized) {
                                let s = yield t.toggleArtistLike({ entityId: e.id, userId: i.account.data.uid });
                                return ((0, r._n)(e) && s === a.f.OK && (e.isLiked ? e.likePending() : e.unlikePending()), s);
                            }
                        }),
                        toggleDislike() {
                            if (!(0, r._n)(e)) return;
                            let { library: t, user: i } = (0, l.M)(e);
                            return t.toggleArtistDislike({ entityId: e.id, userId: i.account.data.uid });
                        },
                        togglePin: (0, r.L3)(function* () {
                            if (!(0, r._n)(e)) return;
                            let { pinsCollection: t, user: i } = (0, l.M)(e);
                            if (i.isAuthorized) return yield t.toggleArtistPin({ id: e.id }, e.pinId);
                        }),
                        getKey: (t) => ''.concat(t, '_').concat(e.id),
                    }))
                    // for PulseSync: BEGIN attach addon artist metadata actions
                    .actions(i(999994).metadataModelActions('artist')),
                    // for PulseSync: END attach addon artist metadata actions
                y = r.gK.model('Counts', { albums: r.gK.number, compilations: r.gK.number, tracks: r.gK.number }),
                v = p.props({ separator: r.gK.maybe(r.gK.string) }),
                b = p.props({ decomposed: r.gK.maybe(r.gK.array(v)), averageColor: r.gK.maybe(r.gK.string), counts: r.gK.maybe(y) }).views((e) => ({
                    get isAvailableForPlaying() {
                        if (void 0 === e.counts) return !0;
                        return e.counts.tracks > 0;
                    },
                }));
        },
        97335: (e, t, i) => {
            'use strict';
            i.d(t, { t: () => s });
            var r = i(40753);
            let s = r.gK
                .model('LikesCount', { likesCount: r.gK.maybe(r.gK.number), pendingLikesCount: r.gK.optional(r.gK.number, 0) })
                .views((e) => ({
                    get actualLikesCount() {
                        if ('number' == typeof e.likesCount) {
                            var t;
                            return e.likesCount + (null != (t = e.pendingLikesCount) ? t : 0);
                        }
                        return 0;
                    },
                }))
                .actions((e) => ({
                    likePending() {
                        e.pendingLikesCount += 1;
                    },
                    unlikePending() {
                        e.pendingLikesCount -= 1;
                    },
                }));
        },
        98138: (e, t, i) => {
            'use strict';
            i.d(t, { d: () => a });
            var r = i(40753),
                s = i(89625);
            let a = (e) => {
                let t = (0, s.G)(e);
                return (0, r.wg)(t);
            };
        },
        99007: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => r });
            var r = (function (e) {
                return ((e[(e.LIKE = 3)] = 'LIKE'), (e[(e.CHART = 1076)] = 'CHART'), e);
            })({});
        },
        99211: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => l });
            var r = i(40753),
                s = i(48109),
                a = i(12906);
            let l = (e) => {
                var t, i, l, n, o;
                e = e || {};
                let u = (0, a.m)(e.trailer);
                return (0, r.wg)({
                    isAvailable: null == (n = e.available) || n,
                    uid: e.uid,
                    uuid: null != (o = e.playlistUuid) ? o : '',
                    kind: e.kind,
                    title: e.title,
                    coverUri: (null == e || null == (t = e.cover) ? void 0 : t.uri) || (null == e || null == (l = e.cover) || null == (i = l.itemsUri) ? void 0 : i[0]),
                    tracksCount: e.trackCount,
                    likesCount: e.likesCount,
                    averageColor: (0, s.Q)(null == e ? void 0 : e.derivedColors),
                    revision: e.revision,
                    generatedPlaylistType: e.generatedPlaylistType,
                    personalColor: e.personalColor,
                    visibility: e.visibility,
                    trailer: u,
                });
            };
        },
    },
    (e) => {
        (e.O(0, [6706, 4487, 4786, 6389, 9306, 2837, 1799, 819, 763, 2670, 7358], () => e((e.s = 71601))), (_N_E = e.O()));
    },
]);

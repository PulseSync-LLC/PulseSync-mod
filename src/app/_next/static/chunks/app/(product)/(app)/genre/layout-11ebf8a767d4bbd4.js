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
                $$: () => eg,
                $5: () => ef,
                $8: () => N,
                $I: () => y,
                $Y: () => eU,
                A4: () => v,
                CN: () => eo,
                CR: () => f,
                DP: () => k,
                DT: () => eC,
                DV: () => eh,
                E: () => _,
                EN: () => r,
                Ez: () => ev,
                G4: () => o,
                GB: () => h,
                GV: () => S,
                Hm: () => c,
                JM: () => ec,
                K1: () => H,
                LC: () => eT,
                Lb: () => R,
                Lk: () => ed,
                N1: () => eb,
                NN: () => X,
                O9: () => F,
                OP: () => m,
                Oo: () => w,
                P0: () => A,
                P1: () => en,
                PL: () => eK,
                QG: () => $,
                RD: () => eB,
                RG: () => e$,
                S1: () => a,
                SD: () => Q,
                SX: () => e_,
                TD: () => eR,
                TK: () => u,
                Tq: () => eD,
                U2: () => C,
                UB: () => ew,
                Ut: () => W,
                V3: () => E,
                V4: () => O,
                VR: () => eG,
                W5: () => eS,
                WA: () => J,
                X4: () => U,
                X8: () => j,
                Xc: () => es,
                Z_: () => n,
                Zf: () => s,
                Zi: () => ek,
                Zl: () => el,
                _1: () => b,
                aE: () => Z,
                by: () => eP,
                c9: () => er,
                cI: () => eF,
                cZ: () => ea,
                dA: () => eM,
                dh: () => eL,
                en: () => et,
                eu: () => z,
                ff: () => eE,
                gd: () => em,
                gu: () => d,
                iP: () => ex,
                jQ: () => ei,
                ki: () => ee,
                mD: () => l,
                mr: () => p,
                nM: () => V,
                ni: () => ej,
                ok: () => G,
                oo: () => K,
                qN: () => q,
                qT: () => ey,
                qt: () => L,
                re: () => eu,
                ro: () => Y,
                s_: () => eA,
                sv: () => ep,
                tz: () => T,
                u2: () => eI,
                uM: () => eO,
                vH: () => M,
                vg: () => eN,
                wH: () => x,
                wK: () => I,
                xF: () => P,
                y$: () => g,
                yq: () => B,
                zj: () => D,
            });
            let r = 'AfterTrackResource',
                s = 'Logger',
                a = 'TechMetricsLogger',
                l = 'OtelSdk',
                o = 'PlayerMetricsReporter',
                n = 'TechMetricsTelemetry',
                u = 'ModelActionsLogger',
                c = 'HttpClient',
                d = 'HttpBeaconClient',
                g = 'Slam',
                p = 'UgcUploadHttpClient',
                m = 'BaseResourceHttpClient',
                v = 'ResourceHttpClient',
                f = 'ResourceBeaconClient',
                y = 'AccountResource',
                h = 'OutageNoticeResource',
                b = 'UsersResource',
                E = 'LandingResource',
                I = 'LandingBlocksResource',
                R = 'Landing3Resource',
                T = 'AlbumResource',
                _ = 'SlidesResource',
                L = 'MusicExternalApiPrefixUrl',
                S = 'MusicResourceFactory',
                O = 'PublicConfig',
                P = 'ServerConfig',
                A = 'TokenConfig',
                K = 'Storage',
                k = 'CookieStorage',
                C = 'LocalStorage',
                N = 'LibraryResource',
                D = 'LumenResource',
                w = 'TracksResource',
                M = 'SessionStorage',
                U = 'TopResource',
                F = 'ArtistsResource',
                $ = 'Authorization',
                x = 'RedAlertResource',
                G = 'RotorResource',
                j = 'WaveResource',
                B = 'SearchResource',
                X = 'SearchPlaylistResource',
                q = 'PlaylistResource',
                Y = 'PlaylistsResource',
                V = 'PinResource',
                W = 'MetatagsResource',
                H = 'TagResource',
                z = 'FeedResource',
                Q = 'Wizard3Resource',
                J = 'CONTAINER_USER_ID_TOKEN',
                Z = 'PinsResource',
                ee = 'MusicHistoryResource',
                et = 'ChartResource',
                ei = 'ClipsResource',
                er = 'DynamicPagesResource',
                es = 'CONTAINER_I18N_STORAGE',
                ea = 'LyricViewsResource',
                el = 'NonMusicResource',
                eo = 'DonationResource',
                en = 'LoaderResource',
                eu = 'PrefixlessResource',
                ec = 'StreamsResource',
                ed = 'FiltersResource',
                eg = 'UgcResource',
                ep = 'CollectionResource',
                em = 'AdsResource',
                ev = 'PersonalResource',
                ef = 'AvailabilityResource',
                ey = 'GetFileInfoResource',
                eh = 'ResourcesFileInfoResource',
                eb = 'DisclaimersResource',
                eE = 'DisclaimerDictionary',
                eI = 'FamilyResource',
                eR = 'ChildrenLandingResource',
                eT = 'TelemetryResource',
                e_ = 'Env',
                eL = 'PromoResource',
                eS = 'RumResource',
                eO = 'AcqOffers',
                eP = 'Ynison',
                eA = 'YnisonNewConnector',
                eK = 'LabelsResource',
                ek = 'RequestExecutionContext',
                eC = 'ConcertsResource',
                eN = 'YaMetrikaController',
                eD = 'RumTransport',
                ew = 'YaMetrikaTransport',
                eM = 'WordsResource',
                eU = 'WheelResource',
                eF = 'ServiceWorkerUrl',
                e$ = 'MocksInitializer',
                ex = 'CacheWorker',
                eG = 'NetworkMonitorFactory',
                ej = 'SkeletonSdk',
                eB = 'TagSandbox';
        },
        6215: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => s });
            var r = i(42078);
            let s = (e) => ''.concat(r._.ARTIST_ITEM).concat(e);
        },
        7947: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => b });
            var r,
                s = i(40753),
                a = i(7356),
                l = i(61691);
            !(function (e) {
                ((e.KIDS = 'kids'), (e.BOOKMATE = 'bookmate'));
            })(r || (r = {}));
            var o = i(79390),
                n = i(90544),
                u = i(62390),
                c = i(50633),
                d = i(85587),
                g = i(62697),
                p = i(23744),
                m = i(97335),
                v = i(38514),
                f = i(88943),
                y = i(8413);
            let h = s.gK.model('AlbumActionButton', { text: s.gK.string, url: s.gK.string, color: s.gK.string }),
                b = s.gK
                    .compose(
                        s.gK.model({
                            id: s.gK.number,
                            title: s.gK.string,
                            artists: s.gK.maybe(s.gK.array(n.P)),
                            chart: s.gK.maybe(u.I),
                            type: s.gK.maybe(s.gK.enumeration(Object.values(l._))),
                            coverUri: s.gK.maybe(s.gK.string),
                            averageColor: s.gK.maybe(s.gK.string),
                            year: s.gK.maybe(s.gK.number),
                            version: s.gK.maybe(s.gK.string),
                            isAvailable: s.gK.optional(s.gK.boolean, !0),
                            availableForOptions: s.gK.maybe(s.gK.frozen()),
                            availableForPremiumUsers: s.gK.maybe(s.gK.boolean),
                            bookmateOptionRequired: s.gK.maybe(s.gK.boolean),
                            genre: s.gK.maybe(s.gK.string),
                            trackPosition: s.gK.maybe(s.gK.frozen()),
                            trackCount: s.gK.maybe(s.gK.number),
                            bestAlbumTracks: s.gK.maybe(s.gK.frozen()),
                            trailer: s.gK.maybe(p.a),
                            durationSec: s.gK.maybe(s.gK.number),
                            listeningFinished: s.gK.maybe(s.gK.boolean),
                            releaseDate: s.gK.maybe(s.gK.string),
                            actionButton: s.gK.maybe(h),
                        }),
                        m.t,
                        g.E,
                    )
                    .views((e) => {
                        let t = {
                            get artistNames() {
                                var i;
                                return null == (i = e.artists) ? void 0 : i.map((e) => e.name).join(', ');
                            },
                            get artistName() {
                                var o, n, u, g;
                                if (null == (n = e.artists) || null == (o = n[0]) ? void 0 : o.various) return;
                                return null == (g = e.artists) || null == (u = g[0]) ? void 0 : u.name;
                            },
                            get artistIds() {
                                var p;
                                return null == (p = e.artists) ? void 0 : p.map((e) => e.id);
                            },
                            get artistId() {
                                var m, h;
                                return null == (h = e.artists) || null == (m = h[0]) ? void 0 : m.id;
                            },
                            get url() {
                                let { href: t } = (0, v.L)(e.id);
                                return t;
                            },
                            get isLiked() {
                                if (!(0, s._n)(e)) return !1;
                                let { library: t } = (0, c.M)(e);
                                return null == t ? void 0 : t.isAlbumLiked(e.id);
                            },
                            get pinId() {
                                return (0, f.i)(e.id);
                            },
                            get seeds() {
                                return ['album:'.concat(e.id)];
                            },
                            get isAlbum() {
                                return e.type === l._.ALBUM || e.type === l._.SINGLE;
                            },
                            get isPodcast() {
                                return e.type === l._.PODCAST;
                            },
                            get isAudiobook() {
                                return e.type === l._.AUDIOBOOK;
                            },
                            get isFairyTale() {
                                return e.type === l._.FAIRY_TALE;
                            },
                            get isNonMusic() {
                                if (!(0, s._n)(e)) return !1;
                                return (0, y.a)(e.type);
                            },
                            get mainObjectType() {
                                if (t.isPodcast) return a.DomainObjectType.Podcast;
                                if (t.isAudiobook || t.isFairyTale) return a.DomainObjectType.Audiobook;
                                return a.DomainObjectType.Album;
                            },
                            get isPinned() {
                                if (!(0, s._n)(e)) return !1;
                                let { pinsCollection: t } = (0, c.M)(e);
                                return t.isPinned(this.pinId);
                            },
                            get isLegalRejected() {
                                if (!(0, s._n)(e)) return !1;
                                return e.getIsLegalRejected(e.isAvailable);
                            },
                            get isUnsafeLegal() {
                                if (!(0, s._n)(e)) return !1;
                                return e.getIsUnsafeLegal(e.isAvailable);
                            },
                            get isAvailableOnlyForPlus() {
                                var b;
                                return !e.isAvailable && (e.availableForPremiumUsers || !!(null == (b = e.availableForOptions) ? void 0 : b.includes(r.BOOKMATE)));
                            },
                            get shouldShowBooksBadge() {
                                var E;
                                return !!(
                                    e.bookmateOptionRequired ||
                                    (!e.availableForPremiumUsers && (null == (E = e.availableForOptions) ? void 0 : E.includes(r.BOOKMATE)))
                                );
                            },
                            getDisclaimerEntityRef: (i) => ({ entityType: null != i ? i : t.isPodcast ? d.n.PODCAST : d.n.ALBUM, entityId: e.id }),
                        };
                        return t;
                    })
                    .actions((e) => ({
                        toggleLike: (0, s.L3)(function* () {
                            if (!(0, s._n)(e)) return;
                            let { library: t, user: i } = (0, c.M)(e);
                            if (i.isAuthorized) {
                                let r = yield t.toggleAlbumLike({ entityId: e.id, userId: i.account.data.uid });
                                return ((0, s._n)(e) && r === o.f.OK && (e.isLiked ? e.likePending() : e.unlikePending()), r);
                            }
                        }),
                        togglePin: (0, s.L3)(function* () {
                            if (!(0, s._n)(e)) return;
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
        8203: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => l });
            var r = i(89625),
                s = i(48109),
                a = i(57285);
            let l = function (e) {
                var t, i, l;
                let { mapArtists: o = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                return {
                    // for PulseSync: BEGIN album id metadata fallback
                    id: Number(e.id),
                    // for PulseSync: END album id metadata fallback
                    title: e.title,
                    artists: o ? (null == (t = e.artists) ? void 0 : t.map(r.G)) : void 0,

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
            var r = i(61691);
            let s = (e) => e === r._.PODCAST || e === r._.AUDIOBOOK || e === r._.FAIRY_TALE;
        },
        8978: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 15486));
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
        13607: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { _: () => r }),
                (function (e) {
                    ((e.UP = 'up'), (e.DOWN = 'down'), (e.SAME = 'same'), (e.NEW = 'new'));
                })(r || (r = {})));
        },
        14567: (e, t) => {
            (e.exports = function (e, t, r, s) {
                return JSON.stringify(e, i(t, s), r);
            }).getSerialize = i;
            function i(e, t) {
                var i = [],
                    r = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return i[0] === t ? '[Circular ~]' : '[Circular ~.' + r.slice(0, i.indexOf(t)).join('.') + ']';
                        }),
                    function (s, a) {
                        if (i.length > 0) {
                            var l = i.indexOf(this);
                            (~l ? i.splice(l + 1) : i.push(this), ~l ? r.splice(l, 1 / 0, s) : r.push(s), ~i.indexOf(a) && (a = t.call(this, s, a)));
                        } else i.push(a);
                        return null == e ? a : e.call(this, s, a);
                    }
                );
            }
        },
        15486: (e, t, i) => {
            'use strict';
            i.d(t, { GenrePageStoreProvider: () => L });
            var r = i(34961),
                s = i(53892),
                a = i(40753),
                l = i(89916),
                o = i(50672),
                n = i(78460),
                u = i(83890),
                c = i(7947),
                d = i(98138),
                g = i(90544),
                p = i(74773),
                m = i(59497),
                v = i(27506),
                f = i(52440);
            let y = a.gK
                    .model('GenreAlbumsPage', { pagesLoader: (0, f.I)(c.J), errorStatusCode: a.gK.maybeNull(a.gK.number), fullTitle: a.gK.maybeNull(a.gK.string) })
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
                                var o;
                                return null != (o = e.pagesLoader.items) ? o : [];
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getData: (0, a.L3)(function* (t) {
                            let { metatagId: i, page: r = 0, pageSize: s = 20, preloadedMeta: o } = t,
                                { metatagsResource: n, modelActionsLogger: c } = (0, a._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(r))
                                try {
                                    e.pagesLoader.setPageState(r, p.G.PENDING);
                                    let t = o;
                                    (t || (t = yield n.getMetatagAlbums({ id: i, offset: r, limit: s })), (e.fullTitle = t.title.fullTitle));
                                    let a = t.albums.map(u.p);
                                    e.pagesLoader.setItems(a, { page: r, pager: { page: r, perPage: s, total: t.pager.total } });
                                } catch (t) {
                                    (c.error(t),
                                        t instanceof l.GX &&
                                            (t.statusCode === l.X1.NOT_FOUND || t.statusCode === l.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = l.X1.NOT_FOUND),
                                        e.pagesLoader.setItems(null, { responseStatus: v.F.ERROR, page: r }));
                                }
                        }),
                        reset() {
                            ((e.errorStatusCode = null), (e.fullTitle = null), e.pagesLoader.reset());
                        },
                    })),
                h = a.gK
                    .compose(
                        a.gK.model('GenreArtistsPage', {
                            errorStatusCode: a.gK.maybeNull(a.gK.number),
                            fullTitle: a.gK.maybeNull(a.gK.string),
                            pagesLoader: (0, f.I)(g.P),
                        }),
                        m.X,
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
                            let { metatagId: i, page: r = 0, pageSize: s = 20, preloadedMeta: o } = t,
                                { metatagsResource: n, modelActionsLogger: u } = (0, a._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(r))
                                try {
                                    e.pagesLoader.setPageState(r, p.G.PENDING);
                                    let t = o;
                                    (t || (t = yield n.getMetatagArtists({ id: i, offset: r, limit: s, period: 'week' })), (e.fullTitle = t.title.fullTitle));
                                    let a = t.artists.map((e) => (0, d.d)(e.artist));
                                    e.pagesLoader.setItems(a, { page: r, pager: t.pager });
                                } catch (t) {
                                    (u.error(t),
                                        t instanceof l.GX &&
                                            (t.statusCode === l.X1.NOT_FOUND || t.statusCode === l.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = l.X1.NOT_FOUND),
                                        e.pagesLoader.setItems(null, { responseStatus: v.F.ERROR, page: r }));
                                }
                        }),
                        reset() {
                            ((e.errorStatusCode = null), e.pagesLoader.reset());
                        },
                    }));
            var b = i(99211),
                E = i(39339);
            let I = a.gK
                    .model('GenrePlaylistsPage', { pagesLoader: (0, f.I)(E.$), errorStatusCode: a.gK.maybeNull(a.gK.number), fullTitle: a.gK.maybeNull(a.gK.string) })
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
                                var o;
                                return null != (o = e.pagesLoader.items) ? o : [];
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getData: (0, a.L3)(function* (t) {
                            let { metatagId: i, page: r = 0, pageSize: s = 20, preloadedMeta: l } = t,
                                { metatagsResource: o, modelActionsLogger: n } = (0, a._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(r))
                                try {
                                    e.pagesLoader.setPageState(r, p.G.PENDING);
                                    let t = l;
                                    (t || (t = yield o.getMetatagPlaylists({ id: i, offset: r, limit: s, withLikesCount: !0 })), (e.fullTitle = t.title.fullTitle));
                                    let a = t.playlists.map(b.j);
                                    e.pagesLoader.setItems(a, { page: r, pager: { page: r, perPage: s, total: t.pager.total } });
                                } catch (t) {
                                    (n.error(t), e.pagesLoader.setItems(null, { responseStatus: v.F.ERROR, page: r }));
                                }
                        }),
                        reset() {
                            (e.pagesLoader.reset(), (e.errorStatusCode = null), (e.fullTitle = null));
                        },
                    })),
                R = a.gK
                    .compose(
                        a.gK.model('GenrePage', {
                            id: a.gK.maybeNull(a.gK.string),
                            errorStatusCode: a.gK.maybeNull(a.gK.number),
                            fullTitle: a.gK.maybeNull(a.gK.string),
                            artists: a.gK.array(g.P),
                            albums: a.gK.array(c.J),
                            playlists: a.gK.array(n.I),
                            albumsSubpage: y,
                            artistsSubpage: h,
                            playlistsSubpage: I,
                        }),
                        m.X,
                    )
                    .views((e) => {
                        let t = {
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === p.G.PENDING;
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
                                { metatagsResource: s, modelActionsLogger: n } = (0, a._$)(e);
                            if (e.loadingState !== p.G.PENDING)
                                try {
                                    e.loadingState = p.G.PENDING;
                                    let t = r;
                                    (t || (t = yield s.getMetatagById({ id: i })),
                                        (e.id = t.id),
                                        (e.fullTitle = t.title.fullTitle),
                                        (e.artists = (0, a.wg)(t.artists.map(d.d))),
                                        (e.albums = (0, a.wg)(t.albums.map(u.p))),
                                        (e.playlists = (0, a.wg)(t.playlists.map(o.Z))),
                                        e.loadingState !== p.G.IDLE && (e.loadingState = p.G.RESOLVE));
                                } catch (t) {
                                    (n.error(t),
                                        t instanceof l.GX &&
                                            (t.statusCode === l.X1.NOT_FOUND || t.statusCode === l.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = l.X1.NOT_FOUND),
                                        e.loadingState !== p.G.IDLE && (e.loadingState = p.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.loadingState = p.G.IDLE), (e.fullTitle = null), (e.artists = (0, a.wg)([])), (e.albums = (0, a.wg)([])), (e.playlists = (0, a.wg)([])));
                        },
                    })),
                T = {
                    loadingState: p.G.IDLE,
                    albumsSubpage: { pagesLoader: {} },
                    artistsSubpage: { loadingState: p.G.IDLE, pagesLoader: {} },
                    playlistsSubpage: { pagesLoader: {} },
                },
                { pageStoreProvider: _ } = (0, r.W)({ createStore: (e) => R.create(T, e), patchKey: s.n.GENRE }),
                L = _;
        },
        16818: (e, t, i) => {
            'use strict';
            i.d(t, { Y: () => n });
            var r = i(53647),
                s = i(4086),
                a = i(41928),
                l = i(65523),
                o = i(57448);
            let n = () => {
                let e = (0, a.N)(),
                    t = e.get(s.oo),
                    i = e.get(s.QG),
                    n = e.get(s.uM),
                    u = e.get(s.ff),
                    c = e.get(s.V4),
                    d = e.get(s.P0),
                    g = (0, o.f)(),
                    p = (0, l.U)(),
                    m = (0, a.N)().get(s.TK),
                    v = e.get(s.ni),
                    f = e.get(s.RD),
                    y = new r.si(),
                    h = new r.fW();
                return {
                    ...g,
                    acqOffers: n,
                    disclaimerDictionary: u,
                    logger: p,
                    modelActionsLogger: m,
                    localStorage: y,
                    sessionStorage: h,
                    containerStorage: t,
                    authorization: i,
                    config: c,
                    clientSafeConfig: d,
                    landingSdk: v,
                    tagSandbox: f,
                };
            };
        },
        17017: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { Z: () => r }),
                (function (e) {
                    ((e.METHOD_NOT_SUPPORTED = 'E_BEACON_METHOD_NOT_SUPPORTED'),
                        (e.NOT_AVAILABLE = 'E_BEACON_NOT_AVAILABLE'),
                        (e.QUEUE_FAILED = 'E_BEACON_QUEUE_FAILED'),
                        (e.NO_RESPONSE_DATA = 'E_BEACON_NO_RESPONSE_DATA'),
                        (e.RETRY_EXHAUSTED = 'E_BEACON_RETRY_EXHAUSTED'));
                })(r || (r = {})));
        },
        18243: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => s });
            var r = i(42078);
            let s = (e) => {
                let { uid: t, kind: i } = e;
                return ''.concat(r._.PLAYLIST_ITEM).concat(t, '_').concat(i);
            };
        },
        19840: (e, t, i) => {
            'use strict';
            (i.d(t, { G: () => s }), i(46606));
            var r = i(91136);
            class s extends r.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(e, t) {
                    (super(e, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: t.cause }),
                        (this.statusCode = t.statusCode),
                        Object.setPrototypeOf(this, s.prototype));
                }
            }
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
            i.d(t, { a: () => o });
            var r = i(40753),
                s = i(50633);
            let a = ['Safari', 'MobileSafari'],
                l = ['iOS', 'MacOS'],
                o = r.gK.model('DomainTrailerEntity', { available: r.gK.boolean }).views((e) => ({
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
        23877: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { Q: () => s, c: () => r }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(r || (r = {})));
            let s = { [r.ERROR]: 'error', [r.WARNING]: 'warn', [r.INFO]: 'info', [r.DEBUG]: 'debug', [r.TRACE]: 'trace' };
        },
        27169: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { Q: () => r }),
                (function (e) {
                    ((e.FROM_ALBUM_COVER = 'from-album-cover'), (e.FROM_ARTIST_PHOTOS = 'from-artist-photos'), (e.PIC = 'pic'), (e.MOSAIC = 'mosaic'));
                })(r || (r = {})));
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
            i.d(t, { sK: () => b, NN: () => s, $3: () => r, CP: () => c, tE: () => d, Ef: () => g, $5: () => m, IU: () => E, tk: () => v.t, u0: () => h });
            let r = !1,
                s = !0;
            var a = i(9519),
                l = i(39499);
            class o extends l.t {
                constructor(e = 'Internal error', { code: t = 'E_CONFIG', ...i } = {}) {
                    (super(e, { code: t, ...i }), (0, a._)(this, 'name', 'ConfigException'), Object.setPrototypeOf(this, o.prototype));
                }
            }
            class n extends o {
                constructor(e) {
                    (super('The configuration file for environment "'.concat(e, '" does not exist.'), { code: 'E_CONFIG_FILE_NOT_FOUND' }),
                        (0, a._)(this, 'name', 'NotFoundConfigException'),
                        Object.setPrototypeOf(this, n.prototype));
                }
            }
            let u = (function (e) {
                    let { manifest: t, getConfig: i } = e,
                        r = new Map();
                    return (e) => {
                        let s = r.get(e);
                        if (s) return s;
                        if (!Object.hasOwn(t, e)) return Promise.reject(new n(e));
                        let a = t[e]().then(i);
                        return (r.set(e, a), a);
                    };
                })({
                    manifest: {
                        development: () => Promise.all([i.e(3075), i.e(6904), i.e(1223), i.e(7689), i.e(3127), i.e(7906)]).then(i.bind(i, 27906)),
                        qa: () => Promise.all([i.e(3075), i.e(6904), i.e(1223), i.e(7689), i.e(3127), i.e(2978)]).then(i.bind(i, 82978)),
                        stress: () => Promise.all([i.e(3075), i.e(6904), i.e(1223), i.e(7689), i.e(3127), i.e(3552)]).then(i.bind(i, 13552)),
                        production: () => Promise.all([i.e(3075), i.e(6904), i.e(1223), i.e(7689), i.e(3127), i.e(3760)]).then(i.bind(i, 33760)),
                    },
                    getConfig: (e) => {
                        let { config: t } = e;
                        return t;
                    },
                }),
                c = (e, t) => ''.concat(e, '/').concat(t || '1.0.0'),
                d = (e, t) => (t ? e.afisha.clientId[t] : e.afisha.clientId.web);
            function g(e, t) {
                return t ? e.player.secretKey[t] : '';
            }
            var p = i(49124);
            let m = () => {
                let e = 'window.location.pathname',
                    t = p.env.APP_VERSION || '',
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
            var v = i(71242),
                f = i(10285),
                y = i(42668);
            let h = (e, t, i) => {
                let { allowCustomPrefixUrl: r, prefixUrl: s } = e.resources.musicExternalApi,
                    a = r && 'string' == typeof i && i.length > 0 ? i : s;
                return (0, f.r)(a, t, y.B);
            };
            var b = (function (e) {
                return ((e.WEB = 'YandexMusicWebNext'), (e.DESKTOP = 'YandexMusicDesktopApp'), e);
            })({});
            let E = async (e) => ({ env: e, publicConfig: await u(e) });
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
            i.d(t, { W: () => f, s: () => y });
            var r = i(88800),
                s = i(84961),
                a = i(58390),
                l = i(53548),
                o = i(35412),
                n = i(39499),
                u = i(89108),
                c = i(70003),
                d = i(72288),
                g = i(16818);
            (0, s.eO)(!1);
            let p = (0, l.createContext)(null),
                m = (e) => {
                    let { children: t, store: i, storeKey: s } = e,
                        a = (0, l.useMemo)(() => ({ store: i, storeKey: s }), [i, s]);
                    return (0, r.jsx)(p.Provider, { value: a, children: t });
                },
                v = (e) => {
                    let { nonce: t, patchKey: i, patchesRef: s } = e;
                    return (
                        (0, a.useServerInsertedHTML)(() => {
                            let e = s.current;
                            return ((s.current = []), 0 === e.length)
                                ? null
                                : (0, r.jsx)('script', {
                                      dangerouslySetInnerHTML: {
                                          __html: ((e, t) =>
                                              "\n        window.__PAGE_STATE_PATCHES__ = window.__PAGE_STATE_PATCHES__ || {};\n        window.__PAGE_STATE_PATCHES__['"
                                                  .concat(e, "'] =\n            window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'] || [];\n        window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'].push(")
                                                  .concat((0, o.Gr)(t), ");\n        window.dispatchEvent(new Event('")
                                                  .concat(u.O, "'));\n    "))(i, e),
                                      },
                                      nonce: null != t ? t : void 0,
                                  });
                        }),
                        null
                    );
                },
                f = (e) => {
                    let { createStore: t, patchKey: i } = e,
                        s = () => {
                            var e, t;
                            let r = null != (t = null == (e = window.__PAGE_STATE_PATCHES__) ? void 0 : e[i]) ? t : [];
                            return (window.__PAGE_STATE_PATCHES__ && delete window.__PAGE_STATE_PATCHES__[i], r);
                        };
                    return {
                        pageStoreProvider: (e) => {
                            let { children: a, nonce: l } = e,
                                o = (0, g.Y)(),
                                n = (0, d.g)(),
                                { store: p, patchesRef: f } = (0, c.m)({
                                    createStore: () => t({ ...o, rootStore: n }),
                                    getPendingPatchBatches: s,
                                    patchesUpdatedEventName: u.O,
                                });
                            return (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)(v, { nonce: l, patchKey: i, patchesRef: f }), (0, r.jsx)(m, { store: p, storeKey: i, children: a })],
                            });
                        },
                    };
                };
            function y(e) {
                let { throwOnAbsence: t = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    i = (0, l.useContext)(p);
                if (!i || i.storeKey !== e) {
                    var r;
                    if (!t) return null;
                    throw new n.t('Page store context is missing or has unexpected key', {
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
            i.d(t, { $: () => y });
            var r = i(40753),
                s = i(89916),
                a = i(60385),
                l = i(79390),
                o = i(50633),
                n = i(27506),
                u = i(67174),
                c = i(23744),
                d = i(97335),
                g = i(67318),
                p = i(34407),
                m = i(554),
                v = i(18243),
                f = i(99007);
            let y = r.gK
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
                        trailer: r.gK.maybe(c.a),
                    }),
                    d.t,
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
                        return e.kind === f.j.LIKE || e.kind === f.j.CHART || e.generatedPlaylistType;
                    },
                    get isFavouritePlaylist() {
                        return e.kind === f.j.LIKE;
                    },
                    get isPublic() {
                        return e.visibility === a.L.PUBLIC;
                    },
                    get isLiked() {
                        if (!(0, r._n)(e)) return !1;
                        let { library: t } = (0, o.M)(e);
                        return t.isPlaylistLiked((0, m.m)(e));
                    },
                    get pinId() {
                        return (0, v.f)(e);
                    },
                    get id() {
                        return (0, m.m)(e);
                    },
                    get isPinned() {
                        if (!(0, r._n)(e)) return !1;
                        let { pinsCollection: t } = (0, o.M)(e);
                        return t.isPinned(this.pinId);
                    },
                    get isOwnPlaylist() {
                        let { user: t } = (0, o.M)(e);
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
                        let { library: t, user: i } = (0, o.M)(e);
                        if (i.isAuthorized) {
                            let s = yield t.togglePlaylistLike({ userId: i.account.data.uid, entityId: e.id, ownerId: e.uid, kindId: e.kind });
                            return ((0, r._n)(e) && s === l.f.OK && (e.isLiked ? e.likePending() : e.unlikePending()), s);
                        }
                    }),
                    togglePin: (0, r.L3)(function* () {
                        if (!(0, r._n)(e)) return;
                        let { pinsCollection: t, user: i } = (0, o.M)(e);
                        if (i.isAuthorized) return yield t.togglePlaylistPin({ uid: e.uid, kind: e.kind }, e.pinId);
                    }),
                    changePlaylist: (0, r.L3)(function* (t) {
                        if (!(0, r._n)(e)) return g.Y.ERROR;
                        let { usersResource: i, modelActionsLogger: a } = (0, r._$)(e);
                        try {
                            var l, o;
                            let // for PulseSync: BEGIN preserve playlist revision and availability after edits
                            s = yield i.changePlaylistRelative({ userId: e.uid, diff: t, revision: null != (l = e.revision) ? l : 0, playlistKind: e.kind })
                            // for PulseSync: END preserve playlist revision and availability after edits
                            ;
                            // for PulseSync: BEGIN keep playlist track counts for append-to-end insertion
                            Number.isSafeInteger(s.trackCount) && s.trackCount >= 0 && (e.tracksCount = s.trackCount);
                            // for PulseSync: END keep playlist track counts for append-to-end insertion
                            // for PulseSync: BEGIN preserve playlist revision and availability after edits
                            return ((e.revision = s.revision), (e.isAvailable = null == (o = s.available) || o), g.Y.OK);
                            // for PulseSync: END preserve playlist revision and availability after edits

                        } catch (e) {
                            if ((a.error(e), e && 'object' == typeof e && 'statusCode' in e && e.statusCode === s.X1.PRECONDITION_FAILED)) return g.Y.RELOAD;
                            return g.Y.ERROR;
                        }
                    }),
                    changeTitle: (0, r.L3)(function* (t) {
                        if (!(0, r._n)(e)) return n.F.ERROR;
                        if (e.title === t) return n.F.OK;
                        let { usersResource: i, modelActionsLogger: s } = (0, r._$)(e);
                        if (e.canUserChange) {
                            if (t.length < 1 || t.length > p.k) return n.F.ERROR;
                            let r = e.title;
                            e.title = t;
                            try {
                                let s = yield i.changePlaylistTitle({ title: t, userId: e.uid, playlistKind: e.kind });
                                if (!(null == s ? void 0 : s.title)) return ((e.title = r), n.F.ERROR);
                                return ((e.title = s.title), n.F.OK);
                            } catch (t) {
                                ((e.title = r), s.error(t));
                            }
                        }
                        return n.F.ERROR;
                    }),
                    deletePlaylist: (0, r.L3)(function* () {
                        if (!(0, r._n)(e) || !e.canUserChange) return n.F.ERROR;
                        let { pinsCollection: t } = (0, o.M)(e),
                            { usersResource: i, modelActionsLogger: s } = (0, r._$)(e);
                        try {
                            return (yield i.deletePlaylist({ userId: e.uid, playlistKind: e.kind }), t.isPinned(e.pinId) && t.deletePin(e.pinId), n.F.OK);
                        } catch (e) {
                            s.error(e);
                        }
                        return n.F.ERROR;
                    }),
                    toggleVisibility: (0, r.L3)(function* (t) {
                        if (!(0, r._n)(e) || (!e.canUserChange && !e.isOwnFavouritePlaylist)) return n.F.ERROR;
                        let { usersResource: i, modelActionsLogger: s } = (0, r._$)(e),
                            { user: l } = (0, o.M)(e),
                            u = e.visibility,
                            c = e.isPublic ? a.L.PRIVATE : a.L.PUBLIC;
                        t && (c = t);
                        try {
                            return (
                                (e.visibility = c),
                                e.isOwnFavouritePlaylist
                                    ? yield l.setSettings({ userMusicVisibility: c })
                                    : yield i.togglePlaylistVisibility({ visibility: c, userId: e.uid, playlistKind: e.kind }),
                                n.F.OK
                            );
                        } catch (e) {
                            s.error(e);
                        }
                        return ((e.visibility = u), n.F.ERROR);
                    }),
                    getKey: (t) => ''.concat(t, '_').concat(e.id),

                    // for PulseSync: BEGIN playlist model download-to-file action
                    downloadToFile: (0, r.L3)(function* () {
                        if (!(0, r._n)(e)) return;
                        let { usersResource: resource, modelActionsLogger: logger } = (0, r._$)(e);
                        try {
                            let { tracks = [] } = yield resource.getPlaylistWithTracksIds({
                                    userId: String(e.uid),
                                    playlistKind: e.kind,
                                    resumeStream: !1,
                                }),
                                trackIds = tracks
                                    .map((track) => (null == track?.id ? null : track.albumId ? ''.concat(track.id, ':').concat(track.albumId) : String(track.id)))
                                    .filter(Boolean);
                            trackIds.length && window.musicDesktop?.pulsesync.downloads.tracks?.(trackIds, 'playlist', e.title || '');
                        } catch (error) {
                            logger.error(error);
                        }
                    }),
                    // for PulseSync: END playlist model download-to-file action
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
        42078: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { _: () => r }),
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
                })(r || (r = {})));
        },
        43297: (e, t, i) => {
            'use strict';
            function r() {
                throw Error('Cycle detected');
            }
            function s() {
                if (n > 1) n--;
                else {
                    for (var e, t = !1; void 0 !== o;) {
                        var i = o;
                        for (o = void 0, u++; void 0 !== i;) {
                            var r = i.o;
                            if (((i.o = void 0), (i.f &= -3), !(8 & i.f) && m(i)))
                                try {
                                    i.c();
                                } catch (i) {
                                    t || ((e = i), (t = !0));
                                }
                            i = r;
                        }
                    }
                    if (((u = 0), n--, t)) throw e;
                }
            }
            function a(e) {
                if (n > 0) return e();
                n++;
                try {
                    return e();
                } finally {
                    s();
                }
            }
            i.d(t, { EW: () => h, vA: () => a, vP: () => p });
            var l = void 0,
                o = void 0,
                n = 0,
                u = 0,
                c = 0;
            function d(e) {
                if (void 0 !== l) {
                    var t = e.n;
                    if (void 0 === t || t.t !== l)
                        return (
                            (t = { i: 0, S: e, p: l.s, n: void 0, t: l, e: void 0, x: void 0, r: t }),
                            void 0 !== l.s && (l.s.n = t),
                            (l.s = t),
                            (e.n = t),
                            32 & l.f && e.S(t),
                            t
                        );
                    if (-1 === t.i)
                        return ((t.i = 0), void 0 !== t.n && ((t.n.p = t.p), void 0 !== t.p && (t.p.n = t.n), (t.p = l.s), (t.n = void 0), (l.s.n = t), (l.s = t)), t);
                }
            }
            function g(e) {
                ((this.v = e), (this.i = 0), (this.n = void 0), (this.t = void 0));
            }
            function p(e) {
                return new g(e);
            }
            function m(e) {
                for (var t = e.s; void 0 !== t; t = t.n) if (t.S.i !== t.i || !t.S.h() || t.S.i !== t.i) return !0;
                return !1;
            }
            function v(e) {
                for (var t = e.s; void 0 !== t; t = t.n) {
                    var i = t.S.n;
                    if ((void 0 !== i && (t.r = i), (t.S.n = t), (t.i = -1), void 0 === t.n)) {
                        e.s = t;
                        break;
                    }
                }
            }
            function f(e) {
                for (var t = e.s, i = void 0; void 0 !== t;) {
                    var r = t.p;
                    (-1 === t.i ? (t.S.U(t), void 0 !== r && (r.n = t.n), void 0 !== t.n && (t.n.p = r)) : (i = t),
                        (t.S.n = t.r),
                        void 0 !== t.r && (t.r = void 0),
                        (t = r));
                }
                e.s = i;
            }
            function y(e) {
                (g.call(this, void 0), (this.x = e), (this.s = void 0), (this.g = c - 1), (this.f = 4));
            }
            function h(e) {
                return new y(e);
            }
            function b(e) {
                var t = e.u;
                if (((e.u = void 0), 'function' == typeof t)) {
                    n++;
                    var i = l;
                    l = void 0;
                    try {
                        t();
                    } catch (t) {
                        throw ((e.f &= -2), (e.f |= 8), E(e), t);
                    } finally {
                        ((l = i), s());
                    }
                }
            }
            function E(e) {
                for (var t = e.s; void 0 !== t; t = t.n) t.S.U(t);
                ((e.x = void 0), (e.s = void 0), b(e));
            }
            function I(e) {
                if (l !== this) throw Error('Out-of-order effect');
                (f(this), (l = e), (this.f &= -2), 8 & this.f && E(this), s());
            }
            function R(e) {
                ((this.x = e), (this.u = void 0), (this.s = void 0), (this.o = void 0), (this.f = 32));
            }
            ((g.prototype.h = function () {
                return !0;
            }),
                (g.prototype.S = function (e) {
                    this.t !== e && void 0 === e.e && ((e.x = this.t), void 0 !== this.t && (this.t.e = e), (this.t = e));
                }),
                (g.prototype.U = function (e) {
                    if (void 0 !== this.t) {
                        var t = e.e,
                            i = e.x;
                        (void 0 !== t && ((t.x = i), (e.e = void 0)), void 0 !== i && ((i.e = t), (e.x = void 0)), e === this.t && (this.t = i));
                    }
                }),
                (g.prototype.subscribe = function (e) {
                    var t = this,
                        i = function () {
                            var i = t.value,
                                r = 32 & this.f;
                            this.f &= -33;
                            try {
                                e(i);
                            } finally {
                                this.f |= r;
                            }
                        },
                        r = new R(i);
                    try {
                        r.c();
                    } catch (e) {
                        throw (r.d(), e);
                    }
                    return r.d.bind(r);
                }),
                (g.prototype.valueOf = function () {
                    return this.value;
                }),
                (g.prototype.toString = function () {
                    return this.value + '';
                }),
                (g.prototype.toJSON = function () {
                    return this.value;
                }),
                (g.prototype.peek = function () {
                    return this.v;
                }),
                Object.defineProperty(g.prototype, 'value', {
                    get: function () {
                        var e = d(this);
                        return (void 0 !== e && (e.i = this.i), this.v);
                    },
                    set: function (e) {
                        if (
                            (l instanceof y &&
                                (function () {
                                    throw Error('Computed cannot have side-effects');
                                })(),
                            e !== this.v)
                        ) {
                            (u > 100 && r(), (this.v = e), this.i++, c++, n++);
                            try {
                                for (var t = this.t; void 0 !== t; t = t.x) t.t.N();
                            } finally {
                                s();
                            }
                        }
                    },
                }),
                ((y.prototype = new g()).h = function () {
                    if (((this.f &= -3), 1 & this.f)) return !1;
                    if (32 == (36 & this.f) || ((this.f &= -5), this.g === c)) return !0;
                    if (((this.g = c), (this.f |= 1), this.i > 0 && !m(this))) return ((this.f &= -2), !0);
                    var e = l;
                    try {
                        (v(this), (l = this));
                        var t = this.x();
                        (16 & this.f || this.v !== t || 0 === this.i) && ((this.v = t), (this.f &= -17), this.i++);
                    } catch (e) {
                        ((this.v = e), (this.f |= 16), this.i++);
                    }
                    return ((l = e), f(this), (this.f &= -2), !0);
                }),
                (y.prototype.S = function (e) {
                    if (void 0 === this.t) {
                        this.f |= 36;
                        for (var t = this.s; void 0 !== t; t = t.n) t.S.S(t);
                    }
                    g.prototype.S.call(this, e);
                }),
                (y.prototype.U = function (e) {
                    if (void 0 !== this.t && (g.prototype.U.call(this, e), void 0 === this.t)) {
                        this.f &= -33;
                        for (var t = this.s; void 0 !== t; t = t.n) t.S.U(t);
                    }
                }),
                (y.prototype.N = function () {
                    if (!(2 & this.f)) {
                        this.f |= 6;
                        for (var e = this.t; void 0 !== e; e = e.x) e.t.N();
                    }
                }),
                (y.prototype.peek = function () {
                    if ((this.h() || r(), 16 & this.f)) throw this.v;
                    return this.v;
                }),
                Object.defineProperty(y.prototype, 'value', {
                    get: function () {
                        1 & this.f && r();
                        var e = d(this);
                        if ((this.h(), void 0 !== e && (e.i = this.i), 16 & this.f)) throw this.v;
                        return this.v;
                    },
                }),
                (R.prototype.c = function () {
                    var e = this.S();
                    try {
                        if (8 & this.f || void 0 === this.x) return;
                        var t = this.x();
                        'function' == typeof t && (this.u = t);
                    } finally {
                        e();
                    }
                }),
                (R.prototype.S = function () {
                    (1 & this.f && r(), (this.f |= 1), (this.f &= -9), b(this), v(this), n++);
                    var e = l;
                    return ((l = this), I.bind(this, e));
                }),
                (R.prototype.N = function () {
                    2 & this.f || ((this.f |= 2), (this.o = o), (o = this));
                }),
                (R.prototype.d = function () {
                    ((this.f |= 8), 1 & this.f || E(this));
                }));
        },
        44084: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => a });
            var r = i(23877),
                s = i(74021);
            class a extends s.q {
                disableLogToConsole;
                constructor(e) {
                    (super(e), (this.disableLogToConsole = e.disableLogToConsole));
                }
                info(e, t) {
                    this.maxLogLevel >= r.c.INFO && this.logToConsole(r.c.INFO, e, t);
                }
                debug(e, t) {
                    this.maxLogLevel >= r.c.DEBUG && this.logToConsole(r.c.DEBUG, e, t);
                }
                trace(e, t) {
                    this.maxLogLevel >= r.c.TRACE && this.logToConsole(r.c.TRACE, e, t);
                }
                warn(e, t) {
                    (this.maxLogLevel >= r.c.WARNING && this.logToConsole(r.c.WARNING, e, t), this.sendToErrorBooster(r.c.WARNING, e, t));
                }
                error(e, t) {
                    (this.maxLogLevel >= r.c.ERROR && this.logToConsole(r.c.ERROR, e, t), this.sendToErrorBooster(r.c.ERROR, e, t));
                }
                log(e, t) {
                    this.logToConsole(r.c.INFO, e, t);
                }
                logToConsole(e, t, i) {
                    if (this.disableLogToConsole) return;
                    let s = r.Q[e];
                    console[s](...this.formatMessage(e, t, i));
                }
                sendToErrorBooster(e, t, i) {
                    window.Ya.Rum.logError({ message: t, level: e, additional: { data: i ? this.obfuscateData({ ...this.additionalData, ...i }) : {} } });
                }
            }
        },
        46606: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { X: () => r }),
                (function (e) {
                    ((e[(e.NOT_MODIFIED = 304)] = 'NOT_MODIFIED'),
                        (e[(e.NOT_FOUND = 404)] = 'NOT_FOUND'),
                        (e[(e.BAD_REQUEST = 400)] = 'BAD_REQUEST'),
                        (e[(e.REQUEST_TIMEOUT = 408)] = 'REQUEST_TIMEOUT'),
                        (e[(e.PRECONDITION_FAILED = 412)] = 'PRECONDITION_FAILED'),
                        (e[(e.TEAPOT = 418)] = 'TEAPOT'));
                })(r || (r = {})));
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
                o = i(67311),
                n = i(23341);
            function u(e, t) {
                let { useAppendMode: i = !1 } = null != t ? t : {};
                return r.gK
                    .compose(
                        r.gK.model('PageLoader', {
                            items: r.gK.maybeNull(r.gK.array(r.gK.maybeNull(e))),
                            requestsCount: r.gK.optional(r.gK.number, 0),
                            initialRequestLoadingState: r.gK.optional(r.gK.enumeration(Object.values(a.G)), a.G.IDLE),
                            lastRejectedPagesList: r.gK.optional(r.gK.array(r.gK.number), []),
                            pager: r.gK.maybeNull(n.j),
                            pageStates: r.gK.maybeNull(r.gK.array(r.gK.enumeration(Object.values(a.G)))),
                        }),
                        o.p,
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
                                var o;
                                if (t.isInitialRequestRejected || !(null == (o = e.pageStates) ? void 0 : o.length)) return 0;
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
                                    var o, n, u, c;
                                    l = Math.ceil(
                                        (null != (u = null == (o = e.pager) ? void 0 : o.total) ? u : 0) /
                                            (null != (c = null == (n = e.pager) ? void 0 : n.perPage) ? c : 1),
                                    );
                                }
                                let d = Math.max(r + 1, l);
                                (t.ensurePageStatesInitialized(d), e.pageStates && (e.pageStates[r] = s), s === a.G.REJECT && t.addLastRejectedPageToList(r));
                            },
                            setItems: (o, n) => {
                                var u;
                                let { page: c, pager: d, responseStatus: g } = n;
                                if (((e.requestsCount = (null != (u = e.requestsCount) ? u : 0) + 1), g === s.F.ERROR || !o || !d))
                                    return void t.setPageState(c, a.G.REJECT);
                                (e.pager
                                    ? i && ((e.pager.lastPage = d.lastPage), (e.pager.perPage = d.perPage))
                                    : (e.pager = { page: d.page, perPage: d.perPage, total: d.total, lastPage: d.lastPage }),
                                    t.setPageState(c, a.G.RESOLVE),
                                    (e.pager.page = c),
                                    i
                                        ? (e.items || (e.items = (0, r.wg)([])), e.items && e.items.push(...o))
                                        : (e.items || (e.items = (0, r.wg)(Array.from({ length: e.pager.total }, () => null))),
                                          e.items && (0, l.I)({ items: e.items, mappedRawItems: o, page: c, pageSize: e.pager.perPage })));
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
        53647: (e, t, i) => {
            'use strict';
            i.d(t, { V8: () => a, si: () => o, fW: () => g, MJ: () => d, jU: () => m, Bx: () => p });
            var r = i(77451);
            function s(e) {
                if (!e) return null;
                try {
                    return JSON.parse(e);
                } catch (e) {
                    return (console.error(e), null);
                }
            }
            class a {
                get(e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                    try {
                        let l = (0, r.Jt)(e);
                        if (t) {
                            var i, a;
                            return null != (a = null == (i = s(l)) ? void 0 : i.value) ? a : null;
                        }
                        return null != l ? l : null;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t, i) {
                    let s = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3];
                    try {
                        let a = s ? JSON.stringify({ value: t }) : t;
                        (0, r.hZ)(e, a, i);
                    } catch (e) {
                        console.error(e);
                    }
                }
                has(e) {
                    return null !== this.get(e, !1);
                }
                remove(e) {
                    try {
                        (0, r.TF)(e);
                    } catch (e) {}
                }
            }
            function l(e) {
                try {
                    var t;
                    return null != (t = window[e]) ? t : null;
                } catch (e) {
                    return null;
                }
            }
            class o {
                get(e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                        i = l('localStorage');
                    if (!i) return null;
                    try {
                        var r;
                        let a = i.getItem(e) || void 0;
                        if (!t) return a;
                        let l = s(a);
                        if (!l) return null;
                        let o = null != (r = null == l ? void 0 : l.value) ? r : null;
                        if ((null == l ? void 0 : l.expires) && Date.now() > new Date(l.expires).getTime()) return (this.remove(e), null);
                        return o;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t, i) {
                    if ('number' == typeof (null == i ? void 0 : i.expires)) {
                        let e = new Date();
                        (e.setMilliseconds(e.getMilliseconds() + 864e5 * i.expires), (i.expires = e));
                    }
                    let r = l('localStorage');
                    if (r)
                        try {
                            r.setItem(e, JSON.stringify({ value: t, ...i }));
                        } catch (e) {}
                }
                has(e) {
                    return null !== this.get(e);
                }
                remove(e) {
                    let t = l('localStorage');
                    if (t)
                        try {
                            t.removeItem(e);
                        } catch (e) {}
                }
            }
            var n = i(9519),
                u = i(39499);
            class c extends u.t {
                constructor(e, t, { code: i = 'E_STORAGE', ...r } = {}) {
                    (super('There is no '.concat(t, ' storage on the ').concat(e, ' platform'), { code: i, ...r }),
                        (0, n._)(this, 'name', 'Storage Exception'),
                        Object.setPrototypeOf(this, c.prototype));
                }
            }
            class d {
                get(e) {
                    throw new c(this.platform, this.type);
                }
                set(e, t, i) {
                    throw new c(this.platform, this.type);
                }
                has(e) {
                    throw new c(this.platform, this.type);
                }
                remove(e) {
                    throw new c(this.platform, this.type);
                }
                constructor(e, t) {
                    ((0, n._)(this, 'platform', ''), (0, n._)(this, 'type', ''), (this.platform = e), (this.type = t));
                }
            }
            class g {
                get(e) {
                    let t = l('sessionStorage');
                    if (!t) return null;
                    try {
                        var i, r, a;
                        let l = null != (r = t.getItem(e)) ? r : void 0;
                        return null != (a = null == (i = s(l)) ? void 0 : i.value) ? a : null;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t) {
                    let i = l('sessionStorage');
                    if (i)
                        try {
                            i.setItem(e, JSON.stringify({ value: t }));
                        } catch (e) {}
                }
                has(e) {
                    return null !== this.get(e);
                }
                remove(e) {
                    let t = l('sessionStorage');
                    if (t)
                        try {
                            t.removeItem(e);
                        } catch (e) {}
                }
            }
            function p(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
                Array.isArray(t) &&
                    t.forEach((t) => {
                        let i = 'object' != typeof t ? t : t.name,
                            r = 'object' != typeof t ? { expires: 365 } : t.options || { expires: 365 },
                            s = e.get(i);
                        null != s && e.set(i, s, r);
                    });
            }
            function m(e) {
                let { name: t, group: i, value: r } = e;
                return r && 0 !== Object.keys(r).length
                    ? r.title
                        ? { [t]: { group: i, value: { ...r, title: i } } }
                        : { [t]: { group: i, value: { title: i, value: r } } }
                    : { [t]: { group: i, value: { title: i } } };
            }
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
        54667: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { S: () => r }),
                (function (e) {
                    ((e.TRACK = 'track'),
                        (e.MUSIC = 'music'),
                        (e.NOISE = 'noise'),
                        (e.PODCAST = 'podcast-episode'),
                        (e.COMMENT = 'comment'),
                        (e.ARTICLE = 'article'),
                        (e.ASMR = 'asmr'),
                        (e.RADIO = 'radio'),
                        (e.SHOW = 'show'),
                        (e.LECTURE = 'lecture'),
                        (e.FAIRY_TALE = 'fairy-tale'),
                        (e.AUDIOBOOK = 'audiobook'),
                        (e.POETRY = 'poetry'));
                })(r || (r = {})));
        },
        57285: (e, t, i) => {
            'use strict';
            i.d(t, { n: () => r });
            let r = (e) => ({ available: !!(null == e ? void 0 : e.available) });
        },
        57448: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => a });
            var r = i(4086),
                s = i(41928);
            let a = () => {
                let e = (0, s.N)(),
                    t = e.get(r.$I),
                    i = e.get(r.EN),
                    a = e.get(r.N1),
                    l = e.get(r._1),
                    o = e.get(r.V3),
                    n = e.get(r.Lb),
                    u = e.get(r.wK),
                    c = e.get(r.tz),
                    d = e.get(r.$8),
                    g = e.get(r.Oo),
                    p = e.get(r.X4),
                    m = e.get(r.O9),
                    v = e.get(r.E),
                    f = e.get(r.wH),
                    y = e.get(r.ok),
                    h = e.get(r.X8),
                    b = e.get(r.yq),
                    E = e.get(r.NN),
                    I = e.get(r.qN),
                    R = e.get(r.ro),
                    T = e.get(r.nM),
                    _ = e.get(r.Ut),
                    L = e.get(r.K1),
                    S = e.get(r.eu),
                    O = e.get(r.SD),
                    P = e.get(r.aE),
                    A = e.get(r.ki),
                    K = e.get(r.c9),
                    k = e.get(r.en),
                    C = e.get(r.jQ),
                    N = e.get(r.cZ),
                    D = e.get(r.Zl),
                    w = e.get(r.CN),
                    M = e.get(r.P1),
                    U = e.get(r.zj),
                    F = e.get(r.re),
                    $ = e.get(r.JM),
                    x = e.get(r.Lk),
                    G = e.get(r.$$),
                    j = e.get(r.sv),
                    B = e.get(r.gd),
                    X = e.get(r.Ez),
                    q = e.get(r.u2),
                    Y = e.get(r.TD),
                    V = e.get(r.dh),
                    W = e.get(r.LC),
                    H = e.get(r.PL),
                    z = e.get(r.DT);
                return {
                    accountResource: t,
                    afterTrackResource: i,
                    disclaimersResource: a,
                    usersResource: l,
                    landingResource: o,
                    landing3Resource: n,
                    landingBlocksResource: u,
                    albumResource: c,
                    libraryResource: d,
                    tracksResource: g,
                    topResource: p,
                    artistsResource: m,
                    slidesResource: v,
                    redAlertResource: f,
                    rotorResource: y,
                    waveResource: h,
                    searchResource: b,
                    searchPlaylistResource: E,
                    playlistResource: I,
                    playlistsResource: R,
                    pinResource: T,
                    metatagsResource: _,
                    tagResource: L,
                    feedResource: S,
                    wizard3Resource: O,
                    pinsResource: P,
                    musicHistoryResource: A,
                    dynamicPagesResource: K,
                    chartResource: k,
                    clipsResource: C,
                    lyricViewsResource: N,
                    nonMusicResource: D,
                    donationResource: w,
                    loaderResource: M,
                    lumenResource: U,
                    prefixlessResource: F,
                    streamsResource: $,
                    filtersResource: x,
                    ugcResource: G,
                    collectionResource: j,
                    adsResource: B,
                    personalResource: X,
                    familyResource: q,
                    childrenLandingResource: Y,
                    promoResource: V,
                    telemetryResource: W,
                    labelsResource: H,
                    concertsResource: z,
                    wordsResource: e.get(r.dA),
                    wheelResource: e.get(r.$Y),
                };
            };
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
        60385: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { L: () => r }),
                (function (e) {
                    ((e.PUBLIC = 'public'), (e.PRIVATE = 'private'));
                })(r || (r = {})));
        },
        61499: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { K: () => r }),
                (function (e) {
                    ((e.EXPLICIT = 'explicit'), (e.CLEAN = 'clean'));
                })(r || (r = {})));
        },
        61691: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { _: () => r }),
                (function (e) {
                    ((e.UNKNOWN = 'unknown'),
                        (e.ALBUM = 'album'),
                        (e.SINGLE = 'single'),
                        (e.COMPILATION = 'compilation'),
                        (e.PODCAST = 'podcast'),
                        (e.FAIRY_TALE = 'fairy-tale'),
                        (e.AUDIOBOOK = 'audiobook'),
                        (e.VIDEO_SINGLE = 'video-single'),
                        (e.VIDEO_ALBUM = 'video-album'),
                        (e.RADIO = 'radio'),
                        (e.ASMR = 'asmr'),
                        (e.NOISE = 'noise'));
                })(r || (r = {})));
        },
        62390: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => a });
            var r = i(40753),
                s = i(13607);
            let a = r.gK.model('Chart', { position: r.gK.maybe(r.gK.number), progress: r.gK.maybe(r.gK.enumeration(Object.values(s._))) });
        },
        62697: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => u });
            var r = i(40753),
                s = i(62837),
                a = i(61499),
                l = i(54667),
                o = i(20775),
                n = i(81828);
            let u = r.gK
                .model('ExplicitModel', {
                    contentWarning: r.gK.maybe(r.gK.enumeration(Object.values(a.K))),
                    trackType: r.gK.maybe(r.gK.enumeration(Object.values(l.S))),
                    disclaimers: r.gK.maybe(r.gK.frozen()),
                    resolvedDisclaimers: r.gK.maybe(r.gK.frozen()),
                })
                .views((e) => ({
                    get isExplicit() {
                        return (0, n.A)(e.contentWarning);
                    },
                    get explicitDisclaimer() {
                        if (!(0, r._n)(e) || !e.disclaimers) return null;
                        return (0, s.DQ)(e.disclaimers);
                    },
                    get hasModalDisclaimer() {
                        if (!e.disclaimers) return !1;
                        return (0, s.Ve)(e.disclaimers, s.Yw.MODAL);
                    },
                    getIsLegalRejected: (t) => !!(0, r._n)(e) && (0, o.x)(t, e.disclaimers),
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
        65523: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => o });
            var r = i(4086),
                s = i(41928),
                a = i(44084);
            let l = new WeakMap(),
                o = () =>
                    ((e) => {
                        if (e instanceof a.r) return e;
                        let t = l.get(e);
                        if (t) return t;
                        let i = {
                            log: (t, i) => e.info(t, i),
                            trace: (t, i) => e.trace(t, i),
                            debug: (t, i) => e.debug(t, i),
                            info: (t, i) => e.info(t, i),
                            warn: (t, i) => e.warn(t, i),
                            error: (t, i) => e.error(t, i),
                            fatal: (t, i) => e.fatal(t, i),
                            child: (t) => e.child(t),
                        };
                        return (l.set(e, i), i);
                    })((0, s.N)().get(r.Zf));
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
            var r = i(35412),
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
                o = (e) => {
                    let t = [],
                        i = e.split('/').filter(Boolean),
                        r = [];
                    for (let e of i) e.startsWith(':') ? t.push(e.substring(1)) : r.push(e);
                    let s = '/'.concat(r.join('/'));
                    if (0 === t.length) return e;
                    let a = t.map((e) => ''.concat(e, '=:').concat(e)).join('&');
                    return ''.concat(s, '?').concat(a);
                },
                n = (e) =>
                    e
                        .split('/')
                        .filter(Boolean)
                        .filter((e) => e.startsWith(':'))
                        .map((e) => e.substring(1)),
                u = function (e) {
                    for (var t, i = arguments.length, u = Array(i > 1 ? i - 1 : 0), c = 1; c < i; c++) u[c - 1] = arguments[c];
                    let [d] = u,
                        g = e.includes(':'),
                        p = e.includes('?'),
                        m = 'string' == typeof e ? e : String(e);
                    if (
                        (m.includes(a.nl) && (d = { ...d, options: { ...(null == d ? void 0 : d.options), isExternalLink: !0 } }),
                        p &&
                            ((e) => {
                                let [t, i] = e.split('?'),
                                    r = new URLSearchParams(i);
                                return Object.keys(s.j).some((e) => {
                                    let i = n(e);
                                    return 0 !== i.length && o(e).split('?')[0] === t && i.every((e) => r.has(e));
                                });
                            })(m))
                    )
                        return (0, r.no)(m, d);
                    if (p && !g) {
                        let e = l(m),
                            i = n(e);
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
                                })(m, e),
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
                                    })(m, i),
                                    ...(null != (t = null == d ? void 0 : d.query) ? t : {}),
                                },
                                l = o(e);
                            return (0, r.no)(l, { ...d, params: s, query: a });
                        }
                    }
                    if (g || p) {
                        let e = o(m);
                        return (0, r.no)(e, d);
                    }
                    let v = l(m),
                        f = (function (e, t) {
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
                        })(m, v),
                        y = o(v);
                    return (0, r.no)(y, { ...d, params: f });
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
        70003: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => a });
            var r = i(40753),
                s = i(53548);
            let a = (e) => {
                let { createStore: t, getPendingPatchBatches: i, patchesUpdatedEventName: a } = e,
                    l = (0, s.useRef)([]),
                    [o] = (0, s.useState)(() => {
                        let e = t();
                        for (let t of i()) (0, r.X6)(e, t);
                        return e;
                    });
                return (
                    (0, s.useLayoutEffect)(() => {
                        let e = () => {
                            for (let e of i()) (0, r.X6)(o, e);
                        };
                        return (e(), window.addEventListener(a, e), () => window.removeEventListener(a, e));
                    }, [i, a, o]),
                    { store: o, patchesRef: l }
                );
            };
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
        74021: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => n });
            var r = i(14567),
                s = i(243),
                a = i(62151),
                l = i(33396);
            let o = () => 'SECRET';
            class n {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: i }) {
                    ((this.maxLogLevel = t), (this.secureFields = i), (this.additionalData = e));
                }
                formatMessage(e, t, i = {}, s) {
                    let a,
                        o = String(t instanceof Error && t.stack ? t.stack : t),
                        n = (0, l.A)({ ...this.additionalData, ...i });
                    return (Object.keys(n).length && (a = this.obfuscateData(n)), s) ? `${o} ${r(a)}` : [o, a];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, s.A)(e, t) && (0, a.A)(e, t, o());
                    return e;
                }
            }
        },
        74773: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => r });
            var r = (function (e) {
                return ((e.IDLE = 'IDLE'), (e.PENDING = 'PENDING'), (e.RESOLVE = 'RESOLVE'), (e.REJECT = 'REJECT'), e);
            })({});
        },
        77451: (e, t, i) => {
            'use strict';
            i.d(t, { Jt: () => a, TF: () => o, hZ: () => l });
            var r = function () {
                return (r =
                    Object.assign ||
                    function (e) {
                        for (var t, i = 1, r = arguments.length; i < r; i++)
                            for (var s in (t = arguments[i])) Object.prototype.hasOwnProperty.call(t, s) && (e[s] = t[s]);
                        return e;
                    }).apply(this, arguments);
            };
            function s(e, t) {
                if (!t) return '';
                var i = '; ' + e;
                return !0 === t ? i : i + '=' + t;
            }
            function a(e) {
                return (function (e) {
                    for (var t = {}, i = e ? e.split('; ') : [], r = 0; r < i.length; r++) {
                        var s = i[r].split('='),
                            a = s.slice(1).join('=');
                        '"' === a[0] && (a = a.slice(1, -1));
                        try {
                            t[decodeURIComponent(s[0])] = a.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
                        } catch (e) {}
                    }
                    return t;
                })(document.cookie)[e];
            }
            function l(e, t, i) {
                var a;
                document.cookie =
                    ((a = r({ path: '/' }, i)),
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
                        })(a));
            }
            function o(e, t) {
                l(e, '', r(r({}, t), { expires: -1 }));
            }
        },
        78460: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => a });
            var r = i(40753),
                s = i(90544);
            let a = i(83176).Z.props({ artists: r.gK.maybe(r.gK.array(s.P)) });
        },
        79390: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { f: () => r }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(r || (r = {})));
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
                    coverUri: (null == (t = e.cover) ? void 0 : t.uri) ?? e.coverUri ?? e.ogImage
                    // for PulseSync: END retain artist cover fallbacks for addon metadata
                    ,
                };
            };
        },
        81828: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => s });
            var r = i(61499);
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
                    return ((e.REJECT = 'REJECT'), (e.UNSAFE = 'UNSAFE'), e);
                })({}),
                s = (function (e) {
                    return ((e.ALBUM = 'album'), (e.PODCAST = 'podcast'), (e.AUDIOBOOK = 'audiobook'), (e.ARTIST = 'artist'), (e.TRACK = 'track'), (e.CLIP = 'clip'), e);
                })({});
        },
        88943: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => s });
            var r = i(42078);
            let s = (e) => ''.concat(r._.ALBUM_ITEM).concat(e);
        },
        89108: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => s, s: () => r });
            let r = 'yMusicStatePatchesUpdated',
                s = 'yMusicPageStatePatchesUpdated';
        },
        89625: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => n });
            var r = i(48109),
                s = i(31510),
                a = i(57285),
                l = i(81592),
                o = i(53399);
            let n = (e) => {
                var t;
                return {
                    ...(0, l.v)(e),
                    decomposed: (0, o.m)(e.decomposed),
                    coverType: null == (t = e.cover) ? void 0 : t.type,
                    averageColor: (0, r.Q)(e.derivedColors),
                    counts: e.counts ? ((e) => ({ albums: e.directAlbums, compilations: e.alsoAlbums, tracks: e.tracks }))(e.counts) : void 0,
                    trailer: (0, a.n)(e.trailer),
                    cutoutCover: e.cutoutCover ? (0, s.e)(e.cutoutCover) : void 0,
                };
            };
        },
        89916: (e, t, i) => {
            'use strict';
            i.d(t, { GX: () => a.G, X1: () => r.X, m5: () => s.m });
            var r = i(46606),
                s = i(91136),
                a = i(19840);
            i(17017);
        },
        90544: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => y });
            var r = i(40753),
                s = i(27169),
                a = i(79390),
                l = i(50633),
                o = i(85587),
                n = i(63425),
                u = i(62697),
                c = i(23744),
                d = i(97335),
                g = i(35994),
                p = i(6215);
            let m = r.gK
                    .compose(
                        r.gK.model('BaseArtist', {
                            id: r.gK.string,
                            name: r.gK.string,
                            various: r.gK.maybe(r.gK.boolean),
                            isComposer: r.gK.maybe(r.gK.boolean),
                            isAvailable: r.gK.boolean,
                            trailer: r.gK.maybe(c.a),
                            coverUri: r.gK.maybe(r.gK.string),
                            coverType: r.gK.maybe(r.gK.string),
                            cutoutCover: r.gK.maybe(n.$),
                        }),
                        d.t,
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
                            return (0, p.E)(e.id);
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
                        getDisclaimerEntityRef: (t) => ({ entityType: null != t ? t : o.n.ARTIST, entityId: e.id }),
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
                    .actions(i(999994).metadataModelActions('artist'))
                    // for PulseSync: END attach addon artist metadata actions
                    ,
                v = r.gK.model('Counts', { albums: r.gK.number, compilations: r.gK.number, tracks: r.gK.number }),
                f = m.props({ separator: r.gK.maybe(r.gK.string) }),
                y = m.props({ decomposed: r.gK.maybe(r.gK.array(f)), averageColor: r.gK.maybe(r.gK.string), counts: r.gK.maybe(v) }).views((e) => ({
                    get isAvailableForPlaying() {
                        if (void 0 === e.counts) return !0;
                        return e.counts.tracks > 0;
                    },
                }));
        },
        91136: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => s });
            class r extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: i = 'E_INTERNAL', data: s = {}, ...a } = t,
                        l = e || 'Internal error';
                    (super(l, a), (this.message = l), (this.code = i), (this.data = s), (this.stack = Error(l).stack), Object.setPrototypeOf(this, r.prototype));
                }
            }
            class s extends r {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: t = 'E_HTTP_CLIENT', ...i } = {}) {
                    (super(e, { code: t, ...i }), Object.setPrototypeOf(this, s.prototype));
                }
            }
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
                var t, i, l, o, n;
                e = e || {};
                let u = (0, a.m)(e.trailer);
                return (0, r.wg)({
                    isAvailable: null == (o = e.available) || o,
                    uid: e.uid,
                    uuid: null != (n = e.playlistUuid) ? n : '',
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
        (e.O(0, [6706, 4487, 2662, 6904, 2112, 2837, 763, 2670, 7358], () => e((e.s = 8978))), (_N_E = e.O()));
    },
]);

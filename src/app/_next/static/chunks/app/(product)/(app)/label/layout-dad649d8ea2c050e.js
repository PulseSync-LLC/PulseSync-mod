(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4964],
    {
        4086: (e, t, r) => {
            'use strict';
            r.d(t, {
                $$: () => em,
                $5: () => ev,
                $8: () => D,
                $I: () => f,
                $Y: () => eU,
                A4: () => y,
                CN: () => en,
                CR: () => v,
                DP: () => O,
                DT: () => eD,
                DV: () => eI,
                E: () => k,
                EN: () => i,
                Ec: () => l,
                Ez: () => ey,
                G4: () => n,
                GB: () => I,
                GV: () => _,
                Hm: () => d,
                JM: () => ed,
                K1: () => W,
                LC: () => eh,
                Lb: () => S,
                Lk: () => eg,
                N1: () => eR,
                NN: () => X,
                O9: () => U,
                OP: () => b,
                Oo: () => w,
                P0: () => A,
                P1: () => eu,
                PL: () => eO,
                QG: () => F,
                RD: () => eX,
                RG: () => ej,
                S1: () => a,
                SD: () => Q,
                SX: () => ek,
                TD: () => eS,
                TK: () => c,
                Tq: () => ew,
                U2: () => N,
                UB: () => eG,
                Ut: () => V,
                V3: () => E,
                V4: () => T,
                VR: () => eB,
                W5: () => e_,
                WA: () => Z,
                X4: () => M,
                X8: () => B,
                Xc: () => ea,
                Z_: () => u,
                Zf: () => s,
                Zi: () => eN,
                Zl: () => eo,
                _1: () => R,
                aE: () => ee,
                by: () => eP,
                c9: () => es,
                cI: () => eF,
                cZ: () => el,
                dA: () => eM,
                dh: () => eK,
                en: () => er,
                eu: () => J,
                ff: () => eE,
                g5: () => eC,
                gd: () => eb,
                gu: () => g,
                iP: () => ex,
                jQ: () => ei,
                ki: () => et,
                mD: () => o,
                mr: () => p,
                nM: () => z,
                ni: () => eq,
                ok: () => x,
                oo: () => C,
                qN: () => Y,
                qT: () => ef,
                qt: () => K,
                re: () => ec,
                ro: () => H,
                s_: () => eA,
                sv: () => ep,
                tz: () => h,
                u2: () => eL,
                uM: () => eT,
                vH: () => G,
                vg: () => e$,
                wH: () => j,
                wK: () => L,
                xF: () => P,
                y$: () => m,
                yq: () => q,
                zj: () => $,
            });
            let i = 'AfterTrackResource',
                s = 'Logger',
                a = 'TechMetricsLogger',
                l = 'OtelLogger',
                o = 'OtelSdk',
                n = 'PlayerMetricsReporter',
                u = 'TechMetricsTelemetry',
                c = 'ModelActionsLogger',
                d = 'HttpClient',
                g = 'HttpBeaconClient',
                m = 'Slam',
                p = 'UgcUploadHttpClient',
                b = 'BaseResourceHttpClient',
                y = 'ResourceHttpClient',
                v = 'ResourceBeaconClient',
                f = 'AccountResource',
                I = 'OutageNoticeResource',
                R = 'UsersResource',
                E = 'LandingResource',
                L = 'LandingBlocksResource',
                S = 'Landing3Resource',
                h = 'AlbumResource',
                k = 'SlidesResource',
                K = 'MusicExternalApiPrefixUrl',
                _ = 'MusicResourceFactory',
                T = 'PublicConfig',
                P = 'ServerConfig',
                A = 'TokenConfig',
                C = 'Storage',
                O = 'CookieStorage',
                N = 'LocalStorage',
                D = 'LibraryResource',
                $ = 'LumenResource',
                w = 'TracksResource',
                G = 'SessionStorage',
                M = 'TopResource',
                U = 'ArtistsResource',
                F = 'Authorization',
                j = 'RedAlertResource',
                x = 'RotorResource',
                B = 'WaveResource',
                q = 'SearchResource',
                X = 'SearchPlaylistResource',
                Y = 'PlaylistResource',
                H = 'PlaylistsResource',
                z = 'PinResource',
                V = 'MetatagsResource',
                W = 'TagResource',
                J = 'FeedResource',
                Q = 'Wizard3Resource',
                Z = 'CONTAINER_USER_ID_TOKEN',
                ee = 'PinsResource',
                et = 'MusicHistoryResource',
                er = 'ChartResource',
                ei = 'ClipsResource',
                es = 'DynamicPagesResource',
                ea = 'CONTAINER_I18N_STORAGE',
                el = 'LyricViewsResource',
                eo = 'NonMusicResource',
                en = 'DonationResource',
                eu = 'LoaderResource',
                ec = 'PrefixlessResource',
                ed = 'StreamsResource',
                eg = 'FiltersResource',
                em = 'UgcResource',
                ep = 'CollectionResource',
                eb = 'AdsResource',
                ey = 'PersonalResource',
                ev = 'AvailabilityResource',
                ef = 'GetFileInfoResource',
                eI = 'ResourcesFileInfoResource',
                eR = 'DisclaimersResource',
                eE = 'DisclaimerDictionary',
                eL = 'FamilyResource',
                eS = 'ChildrenLandingResource',
                eh = 'TelemetryResource',
                ek = 'Env',
                eK = 'PromoResource',
                e_ = 'RumResource',
                eT = 'AcqOffers',
                eP = 'Ynison',
                eA = 'YnisonNewConnector',
                eC = 'YnisonV2',
                eO = 'LabelsResource',
                eN = 'RequestExecutionContext',
                eD = 'ConcertsResource',
                e$ = 'YaMetrikaController',
                ew = 'RumTransport',
                eG = 'YaMetrikaTransport',
                eM = 'WordsResource',
                eU = 'WheelResource',
                eF = 'ServiceWorkerUrl',
                ej = 'MocksInitializer',
                ex = 'CacheWorker',
                eB = 'NetworkMonitorFactory',
                eq = 'SkeletonSdk',
                eX = 'TagSandbox';
        },
        4934: (e, t, r) => {
            Promise.resolve().then(r.bind(r, 44878));
        },
        6215: (e, t, r) => {
            'use strict';
            r.d(t, { E: () => s });
            var i = r(88572);
            let s = (e) => ''.concat(i._.ARTIST_ITEM).concat(e);
        },
        7364: (e, t, r) => {
            'use strict';
            r.d(t, { w: () => l });
            var i = r(40753),
                s = r(28487),
                a = r(93230);
            let l = i.gK
                .model('Sort', { sortBy: i.gK.maybe(i.gK.enumeration(Object.values(s.g))), sortOrder: i.gK.maybe(i.gK.enumeration(Object.values(a.x))) })
                .actions((e) => ({
                    setSortBy(t) {
                        e.sortBy = t;
                    },
                    setSortOrder(t) {
                        e.sortOrder = t;
                    },
                }));
        },
        8203: (e, t, r) => {
            'use strict';
            r.d(t, { m: () => l });
            var i = r(89625),
                s = r(48109),
                a = r(57285);
            let l = function (e) {
                var t, r, l;
                let { mapArtists: o = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                return {
                    // for PulseSync: BEGIN album id metadata fallback
                    id: Number(e.id),
                    // for PulseSync: END album id metadata fallback
                    title: e.title,
                    artists: o ? (null == (t = e.artists) ? void 0 : t.map(i.G)) : void 0,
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
                    actionButton: e.actionButton ? { text: (r = e.actionButton).text, url: null != (l = r.webUrl) ? l : '', color: r.color } : void 0,
                    trailer: (0, a.n)(e.trailer),
                    listeningFinished: !!e.listeningFinished,
                };
            };
        },
        8413: (e, t, r) => {
            'use strict';
            r.d(t, { a: () => s });
            var i = r(64485);
            let s = (e) => e === i._.PODCAST || e === i._.AUDIOBOOK || e === i._.FAIRY_TALE;
        },
        20775: (e, t, r) => {
            'use strict';
            r.d(t, { x: () => s });
            var i = r(62837);
            let s = (e, t) => !e && !!(t && (0, i.Ve)(t, i.Yw.MODAL));
        },
        23341: (e, t, r) => {
            'use strict';
            r.d(t, { j: () => s });
            var i = r(40753);
            let s = i.gK.model('Pager', { page: i.gK.number, perPage: i.gK.number, total: i.gK.number, lastPage: i.gK.maybe(i.gK.boolean) });
        },
        23744: (e, t, r) => {
            'use strict';
            r.d(t, { a: () => o });
            var i = r(40753),
                s = r(50633);
            let a = ['Safari', 'MobileSafari'],
                l = ['iOS', 'MacOS'],
                o = i.gK.model('DomainTrailerEntity', { available: i.gK.boolean }).views((e) => ({
                    get isAvailable() {
                        if (!(0, i._n)(e)) return !1;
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
        24739: (e, t, r) => {
            'use strict';
            r.d(t, { J: () => R });
            var i = r(40753),
                s = r(80822),
                a = r(64485),
                l = r(7887),
                o = r(19388),
                n = r(90544),
                u = r(62390),
                c = r(88797),
                d = r(50633),
                g = r(85587),
                m = r(62697),
                p = r(23744),
                b = r(97335),
                y = r(38514),
                v = r(88943),
                f = r(8413);
            let I = i.gK.model('AlbumActionButton', { text: i.gK.string, url: i.gK.string, color: i.gK.string }),
                R = i.gK
                    .compose(
                        i.gK.model({
                            id: i.gK.number,
                            title: i.gK.string,
                            artists: i.gK.maybe(i.gK.array(n.P)),
                            chart: i.gK.maybe(u.I),
                            type: i.gK.maybe(i.gK.enumeration(Object.values(a._))),
                            coverUri: i.gK.maybe(i.gK.string),
                            averageColor: i.gK.maybe(i.gK.string),
                            year: i.gK.maybe(i.gK.number),
                            version: i.gK.maybe(i.gK.string),
                            isAvailable: i.gK.optional(i.gK.boolean, !0),
                            availableForOptions: i.gK.maybe(i.gK.frozen()),
                            availableForPremiumUsers: i.gK.maybe(i.gK.boolean),
                            bookmateOptionRequired: i.gK.maybe(i.gK.boolean),
                            genre: i.gK.maybe(i.gK.string),
                            trackPosition: i.gK.maybe(i.gK.frozen()),
                            trackCount: i.gK.maybe(i.gK.number),
                            bestAlbumTracks: i.gK.maybe(i.gK.frozen()),
                            trailer: i.gK.maybe(p.a),
                            durationSec: i.gK.maybe(i.gK.number),
                            listeningFinished: i.gK.maybe(i.gK.boolean),
                            releaseDate: i.gK.maybe(i.gK.string),
                            actionButton: i.gK.maybe(I),
                        }),
                        b.t,
                        m.E,
                    )
                    .views((e) => {
                        let t = {
                            get artistNames() {
                                var r;
                                return null == (r = e.artists) ? void 0 : r.map((e) => e.name).join(', ');
                            },
                            get artistName() {
                                var o, n, u, m;
                                if (null == (n = e.artists) || null == (o = n[0]) ? void 0 : o.various) return;
                                return null == (m = e.artists) || null == (u = m[0]) ? void 0 : u.name;
                            },
                            get artistIds() {
                                var p;
                                return null == (p = e.artists) ? void 0 : p.map((e) => e.id);
                            },
                            get artistId() {
                                var b, I;
                                return null == (I = e.artists) || null == (b = I[0]) ? void 0 : b.id;
                            },
                            get url() {
                                let { href: t } = (0, y.L)(e.id);
                                return t;
                            },
                            get isLiked() {
                                if (!(0, i._n)(e)) return !1;
                                let { library: t } = (0, d.M)(e);
                                return null == t ? void 0 : t.isAlbumLiked(e.id);
                            },
                            get pinId() {
                                return (0, v.i)(e.id);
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
                                if (!(0, i._n)(e)) return !1;
                                return (0, f.a)(e.type);
                            },
                            get mainObjectType() {
                                if (t.isPodcast) return s.DomainObjectType.Podcast;
                                if (t.isAudiobook || t.isFairyTale) return s.DomainObjectType.Audiobook;
                                return s.DomainObjectType.Album;
                            },
                            get isPinned() {
                                if (!(0, i._n)(e)) return !1;
                                let { pinsCollection: t } = (0, d.M)(e);
                                return t.isPinned(this.pinId);
                            },
                            get isCoverRestrictedByContentSettings() {
                                if (!(0, i._n)(e) || t.isFairyTale || !(0, c.y)(e.disclaimers)) return !1;
                                return (0, d.M)(e).settings.isContentRestrictionActive;
                            },
                            get isLegalRejected() {
                                if (!(0, i._n)(e)) return !1;
                                return e.getIsLegalRejected(e.isAvailable);
                            },
                            get isUnsafeLegal() {
                                if (!(0, i._n)(e)) return !1;
                                return e.getIsUnsafeLegal(e.isAvailable);
                            },
                            get isAvailableOnlyForPlus() {
                                var R;
                                return !e.isAvailable && (e.availableForPremiumUsers || !!(null == (R = e.availableForOptions) ? void 0 : R.includes(l.E.BOOKMATE)));
                            },
                            get shouldShowBooksBadge() {
                                var E;
                                return !!(
                                    e.bookmateOptionRequired ||
                                    (!e.availableForPremiumUsers && (null == (E = e.availableForOptions) ? void 0 : E.includes(l.E.BOOKMATE)))
                                );
                            },
                            getDisclaimerEntityRef: (r) => ({ entityType: null != r ? r : t.isPodcast ? g.n.PODCAST : g.n.ALBUM, entityId: e.id }),
                        };
                        return t;
                    })
                    .actions((e) => ({
                        toggleLike: (0, i.L3)(function* () {
                            if (!(0, i._n)(e)) return;
                            let { library: t, user: r } = (0, d.M)(e);
                            if (r.isAuthorized) {
                                let s = yield t.toggleAlbumLike({ entityId: e.id, userId: r.account.data.uid });
                                return ((0, i._n)(e) && s === o.f.OK && (e.isLiked ? e.likePending() : e.unlikePending()), s);
                            }
                        }),
                        togglePin: (0, i.L3)(function* () {
                            if (!(0, i._n)(e)) return;
                            let { pinsCollection: t, user: r } = (0, d.M)(e);
                            if (r.isAuthorized) return yield t.toggleAlbumPin({ id: e.id }, e.pinId);
                        }),
                        getKey: (t) => ''.concat(t, '_').concat(e.id),
                        updateFinished: (t) => {
                            e.listeningFinished = t;
                        },
                    }))
                    // for PulseSync: BEGIN attach addon album metadata actions
                    .actions(r(999994).metadataModelActions('album'))
                    // for PulseSync: END attach addon album metadata actions
                    .named('AlbumModel');
        },
        27506: (e, t, r) => {
            'use strict';
            r.d(t, { F: () => i });
            var i = (function (e) {
                return ((e.OK = 'ok'), (e.ERROR = 'error'), e);
            })({});
        },
        30123: (e, t, r) => {
            'use strict';
            r.d(t, { k7: () => i, nl: () => s });
            let i = 1e3,
                s = 'https://';
        },
        30282: (e, t, r) => {
            'use strict';
            r.d(t, { sK: () => I, NN: () => s, $3: () => i, CP: () => c, tE: () => d, Ef: () => g, $5: () => p, IU: () => R, tk: () => b.t, u0: () => f });
            let i = !1,
                s = !0;
            var a = r(9519),
                l = r(39499);
            class o extends l.t {
                constructor(e = 'Internal error', { code: t = 'E_CONFIG', ...r } = {}) {
                    (super(e, { code: t, ...r }), (0, a._)(this, 'name', 'ConfigException'), Object.setPrototypeOf(this, o.prototype));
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
                    let { manifest: t, getConfig: r } = e,
                        i = new Map();
                    return (e) => {
                        let s = i.get(e);
                        if (s) return s;
                        if (!Object.hasOwn(t, e)) return Promise.reject(new n(e));
                        let a = t[e]().then(r);
                        return (i.set(e, a), a);
                    };
                })({
                    manifest: {
                        development: () => Promise.all([r.e(3075), r.e(9306), r.e(1223), r.e(22), r.e(7906)]).then(r.bind(r, 27906)),
                        qa: () => Promise.all([r.e(3075), r.e(9306), r.e(1223), r.e(22), r.e(2978)]).then(r.bind(r, 82978)),
                        stress: () => Promise.all([r.e(3075), r.e(9306), r.e(1223), r.e(22), r.e(3552)]).then(r.bind(r, 13552)),
                        production: () => Promise.all([r.e(3075), r.e(9306), r.e(1223), r.e(22), r.e(3760)]).then(r.bind(r, 33760)),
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
            var m = r(24794);
            let p = () => {
                let e = 'window.location.pathname',
                    t = m.env.APP_VERSION || '',
                    r = 'production';
                return {
                    rumSettings: {
                        rumId: 'ru.music.frontend.desktop',
                        project: 'music.frontend.desktop',
                        service: 'frontend-desktop',
                        platform: 'desktop',
                        page: e,
                        heroElement: 'body',
                        version: t,
                        environment: r,
                    },
                    errorBooster: {
                        project: 'music.frontend.desktop',
                        platform: 'desktop',
                        page: e,
                        version: t,
                        environment: r,
                        unhandledRejection: !0,
                        uncaughtException: !0,
                        resourceFails: !0,
                    },
                };
            };
            var b = r(71242),
                y = r(10285),
                v = r(42668);
            let f = (e, t, r) => {
                let { allowCustomPrefixUrl: i, prefixUrl: s } = e.resources.musicExternalApi,
                    a = i && 'string' == typeof r && r.length > 0 ? r : s;
                return (0, y.r)(a, t, v.B);
            };
            var I = (function (e) {
                return ((e.WEB = 'YandexMusicWebNext'), (e.DESKTOP = 'YandexMusicDesktopApp'), e);
            })({});
            let R = async (e) => ({ env: e, publicConfig: await u(e) });
        },
        31510: (e, t, r) => {
            'use strict';
            r.d(t, { e: () => i });
            let i = (e) => ({ uri: e.uri, color: e.color });
        },
        34961: (e, t, r) => {
            'use strict';
            r.d(t, { W: () => y, s: () => v });
            var i = r(88800),
                s = r(84961),
                a = r(58390),
                l = r(53548),
                o = r(33580),
                n = r(39499),
                u = r(89108),
                c = r(70003),
                d = r(72288),
                g = r(16818);
            (0, s.eO)(!1);
            let m = (0, l.createContext)(null),
                p = (e) => {
                    let { children: t, store: r, storeKey: s } = e,
                        a = (0, l.useMemo)(() => ({ store: r, storeKey: s }), [r, s]);
                    return (0, i.jsx)(m.Provider, { value: a, children: t });
                },
                b = (e) => {
                    let { nonce: t, patchKey: r, patchesRef: s } = e;
                    return (
                        (0, a.useServerInsertedHTML)(() => {
                            let e = s.current;
                            return ((s.current = []), 0 === e.length)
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
                                                  .concat(u.O, "'));\n    "))(r, e),
                                      },
                                      nonce: null != t ? t : void 0,
                                  });
                        }),
                        null
                    );
                },
                y = (e) => {
                    let { createStore: t, patchKey: r } = e,
                        s = () => {
                            var e, t;
                            let i = null != (t = null == (e = window.__PAGE_STATE_PATCHES__) ? void 0 : e[r]) ? t : [];
                            return (window.__PAGE_STATE_PATCHES__ && delete window.__PAGE_STATE_PATCHES__[r], i);
                        };
                    return {
                        pageStoreProvider: (e) => {
                            let { children: a, nonce: l } = e,
                                o = (0, g.Y)(),
                                n = (0, d.g)(),
                                { store: m, patchesRef: y } = (0, c.m)({
                                    createStore: () => t({ ...o, rootStore: n }),
                                    getPendingPatchBatches: s,
                                    patchesUpdatedEventName: u.O,
                                });
                            return (0, i.jsxs)(i.Fragment, {
                                children: [(0, i.jsx)(b, { nonce: l, patchKey: r, patchesRef: y }), (0, i.jsx)(p, { store: m, storeKey: r, children: a })],
                            });
                        },
                    };
                };
            function v(e) {
                let { throwOnAbsence: t = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    r = (0, l.useContext)(m);
                if (!r || r.storeKey !== e) {
                    var i;
                    if (!t) return null;
                    throw new n.t('Page store context is missing or has unexpected key', {
                        code: 'E_CONTEXT_PAGE_STORE_NULL',
                        data: { actualStoreKey: null != (i = null == r ? void 0 : r.storeKey) ? i : 'null', expectedStoreKey: e },
                    });
                }
                return r.store;
            }
        },
        35994: (e, t, r) => {
            'use strict';
            r.d(t, { R: () => s });
            var i = r(67174);
            let s = (e) => (0, i.u)('/artist/:artistId', { params: { artistId: e } });
        },
        38514: (e, t, r) => {
            'use strict';
            r.d(t, { L: () => s });
            var i = r(67174);
            let s = (e) => (0, i.u)('/album/:albumId', { params: { albumId: e } });
        },
        41928: (e, t, r) => {
            'use strict';
            r.d(t, { B: () => a, N: () => l });
            var i = r(53548),
                s = r(39499);
            let a = (0, i.createContext)(null);
            function l() {
                let e = (0, i.useContext)(a);
                if (null === e) throw new s.t('Container cannot be null, please add a context provider', { code: 'E_CONTEXT_CONTAINER_NULL' });
                return e;
            }
        },
        44878: (e, t, r) => {
            'use strict';
            r.d(t, { LabelPageStoreProvider: () => h });
            var i = r(34961),
                s = r(53892),
                a = r(40753),
                l = r(89916),
                o = r(55961),
                n = r(83890),
                u = r(24739),
                c = r(98138),
                d = r(90544),
                g = r(74773),
                m = r(67174),
                p = r(59497),
                b = r(67311),
                y = r(7364),
                v = r(27506),
                f = r(52440);
            let I = a.gK
                    .model('LabelAlbumsPage', { pagesLoader: (0, f.I)(u.J), errorStatusCode: a.gK.maybeNull(a.gK.number), sort: y.w })
                    .views((e) => ({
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
                            var t, r;
                            return null != (r = null == (t = e.pagesLoader.pager) ? void 0 : t.total) ? r : 0;
                        },
                        get items() {
                            var i;
                            return null != (i = e.pagesLoader.items) ? i : [];
                        },
                        get isNotFound() {
                            return e.pagesLoader.isInitialRequestRejected && e.errorStatusCode === l.X1.NOT_FOUND;
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, a.L3)(function* (t) {
                            let { labelId: r, page: i = 0, pageSize: s = 20, preloadedAlbums: o, sortBy: u } = t,
                                { labelsResource: c, modelActionsLogger: d } = (0, a._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(i))
                                try {
                                    e.pagesLoader.setPageState(i, g.G.PENDING);
                                    let t = o;
                                    t || (t = yield c.getAlbums({ labelId: r, page: i, pageSize: s, sortBy: u }));
                                    let a = t.albums.map(n.p);
                                    e.pagesLoader.setItems(a, { page: i, pager: t.pager });
                                } catch (t) {
                                    (d.error(t),
                                        t instanceof l.GX && t.statusCode === l.X1.NOT_FOUND && (e.errorStatusCode = l.X1.NOT_FOUND),
                                        e.pagesLoader.setItems(null, { responseStatus: v.F.ERROR, page: i }));
                                }
                        }),
                        reset() {
                            (e.pagesLoader.reset(), (e.errorStatusCode = null));
                        },
                    })),
                R = a.gK
                    .model('LabelArtistsPage', { pagesLoader: (0, f.I)(d.P), errorStatusCode: a.gK.maybeNull(a.gK.number) })
                    .views((e) => ({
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
                            var t, r;
                            return null != (r = null == (t = e.pagesLoader.pager) ? void 0 : t.total) ? r : 0;
                        },
                        get items() {
                            var i;
                            return null != (i = e.pagesLoader.items) ? i : [];
                        },
                        get isNotFound() {
                            return e.pagesLoader.isInitialRequestRejected && e.errorStatusCode === l.X1.NOT_FOUND;
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, a.L3)(function* (t) {
                            let { labelId: r, page: i = 0, pageSize: s = 20, preloadedArtists: o } = t,
                                { labelsResource: n, modelActionsLogger: u } = (0, a._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(i))
                                try {
                                    e.pagesLoader.setPageState(i, g.G.PENDING);
                                    let t = o;
                                    t || (t = yield n.getArtists({ labelId: r, page: i, pageSize: s }));
                                    let a = t.artists.map(c.d);
                                    e.pagesLoader.setItems(a, { page: i, pager: t.pager });
                                } catch (t) {
                                    (u.error(t),
                                        t instanceof l.GX && t.statusCode === l.X1.NOT_FOUND && (e.errorStatusCode = l.X1.NOT_FOUND),
                                        e.pagesLoader.setItems(null, { responseStatus: v.F.ERROR, page: i }));
                                }
                        }),
                        reset() {
                            (e.pagesLoader.reset(), (e.errorStatusCode = null));
                        },
                    })),
                E = a.gK
                    .compose(
                        a.gK.model('LabelPage', {
                            id: a.gK.maybeNull(a.gK.string),
                            name: a.gK.maybeNull(a.gK.string),
                            type: a.gK.maybeNull(a.gK.string),
                            albums: a.gK.maybeNull(a.gK.array(u.J)),
                            albumsSubpage: I,
                            artistsSubpage: R,
                            artists: a.gK.maybeNull(a.gK.array(d.P)),
                            errorStatusCode: a.gK.maybeNull(a.gK.number),
                        }),
                        b.p,
                        p.X,
                    )
                    .views((e) => {
                        let t = {
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === g.G.PENDING;
                            },
                            get hasAlbums() {
                                return !!(t.isLoading || (e.albums && e.albums.length > 0));
                            },
                            get hasArtists() {
                                if (t.isPublisher) return !1;
                                return !!(t.isLoading || (e.artists && e.artists.length > 0));
                            },
                            get isNotFound() {
                                let r = e.isResolved && !e.name && !t.hasAlbums && !t.hasArtists,
                                    i = e.errorStatusCode && [l.X1.NOT_FOUND, l.X1.BAD_REQUEST].includes(e.errorStatusCode);
                                return (e.isRejected && i) || r;
                            },
                            get albumsUrl() {
                                if (!e.id) return '';
                                let { href: t } = (0, m.u)('/label/:labelId/albums', { params: { labelId: e.id } });
                                return t;
                            },
                            get artistsUrl() {
                                if (!e.id) return '';
                                let { href: t } = (0, m.u)('/label/:labelId/artists', { params: { labelId: e.id } });
                                return t;
                            },
                            get isPublisher() {
                                return e.type === o.H.PUBLISHER;
                            },
                            get isMusical() {
                                return e.type === o.H.MUSICAL;
                            },
                        };
                        return t;
                    })
                    .actions((e) => {
                        let t = {
                            getAlbums: (0, a.L3)(function* (t) {
                                let { labelsResource: r, modelActionsLogger: i } = (0, a._$)(e);
                                try {
                                    let i = yield r.getAlbums(t);
                                    e.albums = (0, a.wg)(i.albums.map(n.p));
                                } catch (t) {
                                    (i.error(t), t instanceof l.GX && [l.X1.BAD_REQUEST, l.X1.NOT_FOUND].includes(t.statusCode) && (e.errorStatusCode = l.X1.NOT_FOUND));
                                }
                            }),
                            getArtists: (0, a.L3)(function* (t) {
                                let { labelsResource: r, modelActionsLogger: i } = (0, a._$)(e);
                                try {
                                    let i = yield r.getArtists(t);
                                    e.artists = (0, a.wg)(i.artists.map(c.d));
                                } catch (t) {
                                    (i.error(t), t instanceof l.GX && [l.X1.BAD_REQUEST, l.X1.NOT_FOUND].includes(t.statusCode) && (e.errorStatusCode = l.X1.NOT_FOUND));
                                }
                            }),
                            getData: (0, a.L3)(function* (r) {
                                let { labelId: i, preloadedLabel: s, withLabelEntities: o = !0 } = r,
                                    { labelsResource: n, modelActionsLogger: u } = (0, a._$)(e);
                                if (e.loadingState !== g.G.PENDING)
                                    try {
                                        e.loadingState = g.G.PENDING;
                                        let r = s;
                                        (r || (r = yield n.getData({ labelId: i })),
                                            (e.id = String(r.id)),
                                            (e.name = r.name),
                                            (e.type = r.type),
                                            o && (yield t.getAlbums({ labelId: i, pageSize: 8 }), yield t.getArtists({ labelId: i, pageSize: 8 })),
                                            (e.loadingState = g.G.RESOLVE));
                                    } catch (t) {
                                        (u.error(t),
                                            t instanceof l.GX && [l.X1.BAD_REQUEST, l.X1.NOT_FOUND].includes(t.statusCode) && (e.errorStatusCode = t.statusCode),
                                            e.loadingState !== g.G.IDLE && (e.loadingState = g.G.REJECT));
                                    }
                            }),
                            reset() {
                                ((e.loadingState = g.G.IDLE),
                                    (e.id = null),
                                    (e.name = null),
                                    (e.type = null),
                                    (e.errorStatusCode = null),
                                    e.destroyItems([e.albums, e.artists]));
                            },
                        };
                        return t;
                    }),
                L = { loadingState: g.G.IDLE, albumsSubpage: { pagesLoader: {}, sort: {} }, artistsSubpage: { pagesLoader: {} } },
                { pageStoreProvider: S } = (0, i.W)({ createStore: (e) => E.create(L, e), patchKey: s.n.LABEL }),
                h = S;
        },
        48109: (e, t, r) => {
            'use strict';
            r.d(t, { Q: () => i });
            let i = (e) => {
                var t, r;
                return 'string' == typeof (null == e ? void 0 : e.average)
                    ? null == e
                        ? void 0
                        : e.average
                    : 'object' == typeof (null == e ? void 0 : e.average) && 'string' == typeof (null == e || null == (t = e.average) ? void 0 : t.color)
                      ? null == e || null == (r = e.average)
                          ? void 0
                          : r.color
                      : '';
            };
        },
        50348: (e, t, r) => {
            'use strict';
            r.d(t, { b: () => i, j: () => s });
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
        50633: (e, t, r) => {
            'use strict';
            r.d(t, { M: () => s });
            var i = r(40753);
            let s = (e) => {
                let t = (0, i.Zn)(e);
                if (((e) => 'object' == typeof e && null !== e && 'isRootModel' in e && !0 === e.isRootModel)(t)) return t;
                let { rootStore: r } = (0, i._$)(e);
                return r || t;
            };
        },
        52440: (e, t, r) => {
            'use strict';
            r.d(t, { I: () => u });
            var i = r(40753),
                s = r(27506),
                a = r(74773),
                l = r(66911),
                o = r(67311),
                n = r(23341);
            function u(e, t) {
                let { useAppendMode: r = !1 } = null != t ? t : {};
                return i.gK
                    .compose(
                        i.gK.model('PageLoader', {
                            items: i.gK.maybeNull(i.gK.array(i.gK.maybeNull(e))),
                            requestsCount: i.gK.optional(i.gK.number, 0),
                            initialRequestLoadingState: i.gK.optional(i.gK.enumeration(Object.values(a.G)), a.G.IDLE),
                            lastRejectedPagesList: i.gK.optional(i.gK.array(i.gK.number), []),
                            pager: i.gK.maybeNull(n.j),
                            pageStates: i.gK.maybeNull(i.gK.array(i.gK.enumeration(Object.values(a.G)))),
                        }),
                        o.p,
                    )
                    .views((e) => {
                        let t = {
                            isPageNeedToLoad: (t) => {
                                var r;
                                return null == (r = e.pageStates) || !r[t] || e.pageStates[t] === a.G.IDLE;
                            },
                            get isSomePageResolved() {
                                var i;
                                return !!((null == (i = e.pageStates) ? void 0 : i.length) && e.pageStates.some((e) => e === a.G.RESOLVE));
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
                                return !!r && !(null == (l = e.pager) ? void 0 : l.lastPage);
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
                            setPageState: (i, s) => {
                                let l;
                                if (([a.G.IDLE, a.G.PENDING].includes(e.initialRequestLoadingState) && (e.initialRequestLoadingState = s), r)) l = i + 1;
                                else {
                                    var o, n, u, c;
                                    l = Math.ceil(
                                        (null != (u = null == (o = e.pager) ? void 0 : o.total) ? u : 0) /
                                            (null != (c = null == (n = e.pager) ? void 0 : n.perPage) ? c : 1),
                                    );
                                }
                                let d = Math.max(i + 1, l);
                                (t.ensurePageStatesInitialized(d), e.pageStates && (e.pageStates[i] = s), s === a.G.REJECT && t.addLastRejectedPageToList(i));
                            },
                            setItems: (o, n) => {
                                var u;
                                let { page: c, pager: d, responseStatus: g } = n;
                                if (((e.requestsCount = (null != (u = e.requestsCount) ? u : 0) + 1), g === s.F.ERROR || !o || !d))
                                    return void t.setPageState(c, a.G.REJECT);
                                (e.pager
                                    ? r && ((e.pager.lastPage = d.lastPage), (e.pager.perPage = d.perPage))
                                    : (e.pager = { page: d.page, perPage: d.perPage, total: d.total, lastPage: d.lastPage }),
                                    t.setPageState(c, a.G.RESOLVE),
                                    (e.pager.page = c),
                                    r
                                        ? (e.items || (e.items = (0, i.wg)([])), e.items && e.items.push(...o))
                                        : (e.items || (e.items = (0, i.wg)(Array.from({ length: e.pager.total }, () => null))),
                                          e.items && (0, l.I)({ items: e.items, mappedRawItems: o, page: c, pageSize: e.pager.perPage })));
                            },
                            resetRejectedPagesState() {
                                var t, r, i;
                                for (let s = 0; s < (null != (r = null == (t = e.pageStates) ? void 0 : t.length) ? r : 0); s++)
                                    (null == (i = e.pageStates) ? void 0 : i[s]) === a.G.REJECT && (e.pageStates[s] = a.G.IDLE);
                            },
                            addLastRejectedPageToList(t) {
                                var r, i, s;
                                for (e.lastRejectedPagesList.push(t); (null != (i = null == (r = e.lastRejectedPagesList) ? void 0 : r.length) ? i : 0) > 5;)
                                    null == (s = e.lastRejectedPagesList) || s.shift();
                            },
                            ensurePageStatesInitialized(t) {
                                if (t <= 0) return;
                                if (!e.pageStates) {
                                    let r = Array.from({ length: t }, () => a.G.IDLE);
                                    e.pageStates = (0, i.wg)(r);
                                    return;
                                }
                                let r = e.pageStates.length;
                                if (t > r) {
                                    let i = Array.from({ length: t - r }, () => a.G.IDLE);
                                    e.pageStates.push(...i);
                                }
                            },
                            reset() {
                                ((e.initialRequestLoadingState = a.G.IDLE),
                                    (e.requestsCount = 0),
                                    (e.lastRejectedPagesList = (0, i.wg)([])),
                                    e.destroyItems([e.items, e.pager, e.pageStates]));
                            },
                        };
                        return t;
                    });
            }
        },
        53399: (e, t, r) => {
            'use strict';
            r.d(t, { m: () => s });
            var i = r(81592);
            let s = (e) => {
                if (!e) return;
                let t = [];
                return (
                    e.forEach((r, s) => {
                        let a = e[s + 1];
                        'string' == typeof r && 'object' == typeof a && t.push({ ...(0, i.v)(a), separator: r });
                    }),
                    t.length > 0 ? t : void 0
                );
            };
        },
        53892: (e, t, r) => {
            'use strict';
            r.d(t, { n: () => i });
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
        57285: (e, t, r) => {
            'use strict';
            r.d(t, { n: () => i });
            let i = (e) => ({ available: !!(null == e ? void 0 : e.available) });
        },
        59497: (e, t, r) => {
            'use strict';
            r.d(t, { X: () => a });
            var i = r(40753),
                s = r(74773);
            let a = i.gK.model('LoadingState', { loadingState: i.gK.enumeration(Object.values(s.G)) }).views((e) => ({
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
        62390: (e, t, r) => {
            'use strict';
            r.d(t, { I: () => a });
            var i = r(40753),
                s = r(88333);
            let a = i.gK.model('Chart', { position: i.gK.maybe(i.gK.number), progress: i.gK.maybe(i.gK.enumeration(Object.values(s._))) });
        },
        62697: (e, t, r) => {
            'use strict';
            r.d(t, { E: () => u });
            var i = r(40753),
                s = r(62837),
                a = r(91121),
                l = r(80629),
                o = r(20775),
                n = r(81828);
            let u = i.gK
                .model('ExplicitModel', {
                    contentWarning: i.gK.maybe(i.gK.enumeration(Object.values(a.K))),
                    trackType: i.gK.maybe(i.gK.enumeration(Object.values(l.S))),
                    disclaimers: i.gK.maybe(i.gK.frozen()),
                    resolvedDisclaimers: i.gK.maybe(i.gK.frozen()),
                })
                .views((e) => ({
                    get isExplicit() {
                        return (0, n.A)(e.contentWarning);
                    },
                    get explicitDisclaimer() {
                        if (!(0, i._n)(e) || !e.disclaimers) return null;
                        return (0, s.DQ)(e.disclaimers);
                    },
                    get hasModalDisclaimer() {
                        if (!e.disclaimers) return !1;
                        return (0, s.Ve)(e.disclaimers, s.Yw.MODAL);
                    },
                    getIsLegalRejected: (t) => !!(0, i._n)(e) && (0, o.x)(t, e.disclaimers),
                    getIsUnsafeLegal(t) {
                        return !!(0, i._n)(e) && !!e.disclaimers && t && this.hasModalDisclaimer;
                    },
                    get isForeignAgent() {
                        if (!(0, i._n)(e) || !e.disclaimers) return !1;
                        return (0, s.Ve)(e.disclaimers, s.Yw.FOREIGN_AGENT);
                    },
                    get resolvedForeignAgentData() {
                        var t;
                        if (!e.resolvedDisclaimers) return null;
                        let r = e.resolvedDisclaimers[s.Yw.FOREIGN_AGENT];
                        return null != (t = null == r ? void 0 : r[0]) ? t : null;
                    },
                    get resolvedDescriptionTexts() {
                        if (!e.resolvedDisclaimers) return null;
                        let t = e.resolvedDisclaimers[s.Yw.DESCRIPTION_TEXT];
                        if (!t || 0 === t.length) return null;
                        let r = [];
                        for (let e of t) e.title && r.push(e.title);
                        return r.length > 0 ? r : null;
                    },
                    get resolvedModalData() {
                        var r;
                        if (!e.resolvedDisclaimers) return null;
                        let t = e.resolvedDisclaimers[s.Yw.MODAL];
                        return null != (r = null == t ? void 0 : t[0]) ? r : null;
                    },
                }))
                .actions((e) => {
                    let { disclaimerDictionary: t, modelActionsLogger: r } = (0, i._$)(e),
                        a = (0, i.L3)(function* (s) {
                            try {
                                if (!(0, i._n)(e) || !e.disclaimers) return null;
                                let r = yield t.resolveByType(e.disclaimers, s);
                                if (0 === r.length) return null;
                                return r;
                            } catch (e) {
                                return (r.error(e), null);
                            }
                        });
                    return {
                        getDisclaimerData: (0, i.L3)(function* (e) {
                            return yield a(e);
                        }),
                        getModalDisclaimerData: (0, i.L3)(function* () {
                            var e;
                            let t = yield a(s.Yw.MODAL);
                            return t && null != (e = t[0]) ? e : null;
                        }),
                        getForeignAgentDisclaimerData: (0, i.L3)(function* () {
                            var e;
                            let t = yield a(s.Yw.FOREIGN_AGENT);
                            return t && null != (e = t[0]) ? e : null;
                        }),
                        getDescriptionTexts: (0, i.L3)(function* () {
                            if (e.resolvedDescriptionTexts) return e.resolvedDescriptionTexts;
                            let t = yield a(s.Yw.DESCRIPTION_TEXT);
                            if (!t) return null;
                            let r = [];
                            for (let e of t) e.title && r.push(e.title);
                            return r.length > 0 ? r : null;
                        }),
                        resolveAllDisclaimers: (0, i.L3)(function* () {
                            if ((0, i._n)(e) && e.disclaimers && 0 !== e.disclaimers.length)
                                try {
                                    let r = yield t.resolveAll(e.disclaimers);
                                    e.resolvedDisclaimers = (0, i.wg)(r);
                                } catch (e) {
                                    r.error(e);
                                }
                        }),
                    };
                });
        },
        63425: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => s });
            var i = r(40753);
            let s = i.gK.model('Cover', { uri: i.gK.maybe(i.gK.string), color: i.gK.maybe(i.gK.string), videoUrl: i.gK.maybe(i.gK.string) });
        },
        66911: (e, t, r) => {
            'use strict';
            function i(e) {
                let { items: t, mappedRawItems: r, page: i, pageSize: s } = e,
                    a = i * s,
                    l = 0;
                for (let e = a; e < a + s; e++) (r[l] && (t[e] = r[l]), l++);
            }
            r.d(t, { I: () => i });
        },
        67174: (e, t, r) => {
            'use strict';
            (r.d(t, { u: () => u }), r(30282));
            var i = r(33580),
                s = r(50348),
                a = r(30123);
            let l = (e) => {
                    var t;
                    if (!e) return e;
                    let r = (null != (t = e.split('?')[0]) ? t : '').split('/').filter(Boolean);
                    for (let e of Object.keys(s.j)) {
                        let t = e.split('/').filter(Boolean);
                        if (r.length !== t.length) continue;
                        let i = !0;
                        for (let e = 0; e < t.length; e++) {
                            let s = t[e],
                                a = r[e];
                            if (s && !s.startsWith(':') && s !== a) {
                                i = !1;
                                break;
                            }
                        }
                        if (i) return e;
                    }
                    return e;
                },
                o = (e) => {
                    let t = [],
                        r = e.split('/').filter(Boolean),
                        i = [];
                    for (let e of r) e.startsWith(':') ? t.push(e.substring(1)) : i.push(e);
                    let s = '/'.concat(i.join('/'));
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
                    for (var t, r = arguments.length, u = Array(r > 1 ? r - 1 : 0), c = 1; c < r; c++) u[c - 1] = arguments[c];
                    let [d] = u,
                        g = e.includes(':'),
                        m = e.includes('?'),
                        p = 'string' == typeof e ? e : String(e);
                    if (
                        (p.includes(a.nl) && (d = { ...d, options: { ...(null == d ? void 0 : d.options), isExternalLink: !0 } }),
                        m &&
                            ((e) => {
                                let [t, r] = e.split('?'),
                                    i = new URLSearchParams(r);
                                return Object.keys(s.j).some((e) => {
                                    let r = n(e);
                                    return 0 !== r.length && o(e).split('?')[0] === t && r.every((e) => i.has(e));
                                });
                            })(p))
                    )
                        return (0, i.no)(p, d);
                    if (m && !g) {
                        let e = l(p),
                            r = n(e);
                        if (r.length > 0) {
                            let s = ((e, t) => {
                                    var r;
                                    let i = (null != (r = e.split('?')[0]) ? r : '').split('/').filter(Boolean);
                                    return t
                                        .split('/')
                                        .filter(Boolean)
                                        .reduce((e, t, r) => {
                                            let s = i[r];
                                            return (t.startsWith(':') && s && (e[t.substring(1)] = s), e);
                                        }, {});
                                })(p, e),
                                a = {
                                    ...((e, t) => {
                                        let r = e.split('?')[1];
                                        if (!r) return {};
                                        let i = new Set(t),
                                            s = {};
                                        return (
                                            new URLSearchParams(r).forEach((e, t) => {
                                                i.has(t) || (s[t] = e);
                                            }),
                                            s
                                        );
                                    })(p, r),
                                    ...(null != (t = null == d ? void 0 : d.query) ? t : {}),
                                },
                                l = o(e);
                            return (0, i.no)(l, { ...d, params: s, query: a });
                        }
                    }
                    if (g || m) {
                        let e = o(p);
                        return (0, i.no)(e, d);
                    }
                    let b = l(p),
                        y = (function (e, t) {
                            let [r, i] = e.split('?'),
                                s = null == r ? void 0 : r.split('/').filter(Boolean),
                                a = {},
                                l = t.split('/').filter(Boolean);
                            if ((null == s ? void 0 : s.length) !== l.length || (l[0] && !e.startsWith('/'.concat(l[0])))) return a;
                            for (let e = 0; e < l.length; e++) {
                                let t = l[e],
                                    r = s && s[e];
                                (null == t ? void 0 : t.startsWith(':')) && r && (a[t.substring(1)] = r);
                            }
                            return (
                                i &&
                                    i.split('&').map((e) => {
                                        let [t, r] = e.split('=');
                                        t && void 0 !== r && (a[t] = r);
                                    }),
                                a
                            );
                        })(p, b),
                        v = o(b);
                    return (0, i.no)(v, { ...d, params: y });
                };
        },
        67311: (e, t, r) => {
            'use strict';
            r.d(t, { p: () => s });
            var i = r(40753);
            let s = i.gK.model('ModelDestroyManager').actions(() => ({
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
        71242: (e, t, r) => {
            'use strict';
            r.d(t, { t: () => i });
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
        72288: (e, t, r) => {
            'use strict';
            r.d(t, { P: () => a, g: () => l });
            var i = r(53548),
                s = r(39499);
            let a = (0, i.createContext)(null);
            function l() {
                let e = (0, i.useContext)(a);
                if (null === e) throw new s.t('Store cannot be null, please add a context provider', { code: 'E_CONTEXT_STORE_NULL' });
                return e;
            }
        },
        74773: (e, t, r) => {
            'use strict';
            r.d(t, { G: () => i });
            var i = (function (e) {
                return ((e.IDLE = 'IDLE'), (e.PENDING = 'PENDING'), (e.RESOLVE = 'RESOLVE'), (e.REJECT = 'REJECT'), e);
            })({});
        },
        81592: (e, t, r) => {
            'use strict';
            r.d(t, { v: () => i });
            let i = (e) => {
                var t, r;
                return {
                    id: String(e.id),
                    name: e.name,
                    various: e.various,
                    isComposer: e.composer,
                    isAvailable: null == (r = e.available) || r,
                    disclaimers: e.disclaimers,
                    // for PulseSync: BEGIN retain artist cover fallbacks for addon metadata
                    coverUri: (null == (t = e.cover) ? void 0 : t.uri) ?? e.coverUri ?? e.ogImage,
                    // for PulseSync: END retain artist cover fallbacks for addon metadata
                };
            };
        },
        81828: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => s });
            var i = r(91121);
            let s = (e) => e === i.K.EXPLICIT;
        },
        83890: (e, t, r) => {
            'use strict';
            r.d(t, { p: () => a });
            var i = r(40753),
                s = r(8203);
            let a = (e) => {
                let t = (0, s.m)(e);
                return (0, i.wg)(t);
            };
        },
        85587: (e, t, r) => {
            'use strict';
            r.d(t, { Z: () => i, n: () => s });
            var i = (function (e) {
                    return ((e.CONTENT_RESTRICTION = 'CONTENT_RESTRICTION'), (e.REJECT = 'REJECT'), (e.UNSAFE = 'UNSAFE'), e);
                })({}),
                s = (function (e) {
                    return ((e.ALBUM = 'album'), (e.PODCAST = 'podcast'), (e.AUDIOBOOK = 'audiobook'), (e.ARTIST = 'artist'), (e.TRACK = 'track'), (e.CLIP = 'clip'), e);
                })({});
        },
        88797: (e, t, r) => {
            'use strict';
            r.d(t, { y: () => a });
            var i = r(62837);
            let s = [
                    [i.Yw.EXPLICIT_ICON, i.JU.E],
                    [i.Yw.AGE_18_ICON, i.JU.AGE_18],
                    [i.Yw.EXCLAMATION_ICON, i.JU.EXCLAMATION],
                ],
                a = (e) => {
                    let t = (0, i.X1)([...(null != e ? e : [])]);
                    for (let [e, r] of s) if (t.some((t) => t.type === e)) return r;
                    return null;
                };
        },
        88943: (e, t, r) => {
            'use strict';
            r.d(t, { i: () => s });
            var i = r(88572);
            let s = (e) => ''.concat(i._.ALBUM_ITEM).concat(e);
        },
        89625: (e, t, r) => {
            'use strict';
            r.d(t, { G: () => n });
            var i = r(48109),
                s = r(31510),
                a = r(57285),
                l = r(81592),
                o = r(53399);
            let n = (e) => {
                var t;
                return {
                    ...(0, l.v)(e),
                    decomposed: (0, o.m)(e.decomposed),
                    coverType: null == (t = e.cover) ? void 0 : t.type,
                    averageColor: (0, i.Q)(e.derivedColors),
                    counts: e.counts ? ((e) => ({ albums: e.directAlbums, compilations: e.alsoAlbums, tracks: e.tracks }))(e.counts) : void 0,
                    trailer: (0, a.n)(e.trailer),
                    cutoutCover: e.cutoutCover ? (0, s.e)(e.cutoutCover) : void 0,
                };
            };
        },
        90544: (e, t, r) => {
            'use strict';
            r.d(t, { P: () => v });
            var i = r(40753),
                s = r(41039),
                a = r(19388),
                l = r(50633),
                o = r(85587),
                n = r(63425),
                u = r(62697),
                c = r(23744),
                d = r(97335),
                g = r(35994),
                m = r(6215);
            let p = i.gK
                    .compose(
                        i.gK.model('BaseArtist', {
                            id: i.gK.string,
                            name: i.gK.string,
                            various: i.gK.maybe(i.gK.boolean),
                            isComposer: i.gK.maybe(i.gK.boolean),
                            isAvailable: i.gK.boolean,
                            trailer: i.gK.maybe(c.a),
                            coverUri: i.gK.maybe(i.gK.string),
                            coverType: i.gK.maybe(i.gK.string),
                            cutoutCover: i.gK.maybe(n.$),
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
                            if (!(0, i._n)(e)) return !1;
                            let { library: t } = (0, l.M)(e);
                            return t.isArtistLiked(e.id);
                        },
                        get isDisliked() {
                            if (!(0, i._n)(e)) return !1;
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
                            if (!(0, i._n)(e)) return !1;
                            let { pinsCollection: t } = (0, l.M)(e);
                            return t.isPinned(this.pinId);
                        },
                        // for PulseSync: BEGIN guard artist legal views after node destruction
                        get isLegalRejected() {
                            if (!(0, i._n)(e)) return !1;
                            return e.getIsLegalRejected(e.isAvailable);
                        },
                        get isUnsafeLegal() {
                            if (!(0, i._n)(e)) return !1;
                            return e.getIsUnsafeLegal(e.isAvailable);
                        },
                        // for PulseSync: END guard artist legal views after node destruction
                        get isCoverFromAlbum() {
                            if (!(0, i._n)(e)) return !1;
                            return e.coverType === s.Q.FROM_ALBUM_COVER;
                        },
                        getDisclaimerEntityRef: (t) => ({ entityType: null != t ? t : o.n.ARTIST, entityId: e.id }),
                    }))
                    .actions((e) => ({
                        toggleLike: (0, i.L3)(function* () {
                            if (!(0, i._n)(e)) return;
                            let { library: t, user: r } = (0, l.M)(e);
                            if (r.isAuthorized) {
                                let s = yield t.toggleArtistLike({ entityId: e.id, userId: r.account.data.uid });
                                return ((0, i._n)(e) && s === a.f.OK && (e.isLiked ? e.likePending() : e.unlikePending()), s);
                            }
                        }),
                        toggleDislike() {
                            if (!(0, i._n)(e)) return;
                            let { library: t, user: r } = (0, l.M)(e);
                            return t.toggleArtistDislike({ entityId: e.id, userId: r.account.data.uid });
                        },
                        togglePin: (0, i.L3)(function* () {
                            if (!(0, i._n)(e)) return;
                            let { pinsCollection: t, user: r } = (0, l.M)(e);
                            if (r.isAuthorized) return yield t.toggleArtistPin({ id: e.id }, e.pinId);
                        }),
                        getKey: (t) => ''.concat(t, '_').concat(e.id),
                    }))
                    // for PulseSync: BEGIN attach addon artist metadata actions
                    .actions(r(999994).metadataModelActions('artist')),
                    // for PulseSync: END attach addon artist metadata actions
                b = i.gK.model('Counts', { albums: i.gK.number, compilations: i.gK.number, tracks: i.gK.number }),
                y = p.props({ separator: i.gK.maybe(i.gK.string) }),
                v = p.props({ decomposed: i.gK.maybe(i.gK.array(y)), averageColor: i.gK.maybe(i.gK.string), counts: i.gK.maybe(b) }).views((e) => ({
                    get isAvailableForPlaying() {
                        if (void 0 === e.counts) return !0;
                        return e.counts.tracks > 0;
                    },
                }));
        },
        97335: (e, t, r) => {
            'use strict';
            r.d(t, { t: () => s });
            var i = r(40753);
            let s = i.gK
                .model('LikesCount', { likesCount: i.gK.maybe(i.gK.number), pendingLikesCount: i.gK.optional(i.gK.number, 0) })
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
        98138: (e, t, r) => {
            'use strict';
            r.d(t, { d: () => a });
            var i = r(40753),
                s = r(89625);
            let a = (e) => {
                let t = (0, s.G)(e);
                return (0, i.wg)(t);
            };
        },
    },
    (e) => {
        (e.O(0, [6706, 4487, 4786, 6389, 9306, 2837, 7238, 819, 763, 2670, 7358], () => e((e.s = 4934))), (_N_E = e.O()));
    },
]);

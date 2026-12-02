(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3042],
    {
        324: (e, t, a) => {
            'use strict';
            a.d(t, { X: () => i });
            var r = a(28166);
            function i(e) {
                return {
                    ios: { app_name: e.appName, app_store_id: '520797969', url: ''.concat(r.Lz, '/').concat(e.additional.url) },
                    web: { url: e.additional.fullUrl },
                };
            }
        },
        1220: (e, t, a) => {
            'use strict';
            var r;
            (a.d(t, { $: () => r }),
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
        2218: (e, t, a) => {
            'use strict';
            a.d(t, { H: () => s });
            var r = a(28166),
                i = a(77863);
            let n = '@yandexmusic';
            function s(e) {
                return e.cardType === i.W.SUMMARY_LARGE_IMAGE
                    ? { card: i.W.SUMMARY_LARGE_IMAGE, site: n, title: e.title, description: e.description }
                    : {
                          card: i.W.APP,
                          site: n,
                          title: e.title,
                          app: { id: { iphone: '520797969' }, name: e.appName, url: { iphone: ''.concat(r.Lz, '/').concat(e.url) } },
                      };
            }
        },
        4086: (e, t, a) => {
            'use strict';
            a.d(t, {
                $$: () => eb,
                $5: () => ep,
                $8: () => O,
                $I: () => _,
                $Y: () => eM,
                A4: () => x,
                CN: () => eo,
                CR: () => p,
                DP: () => k,
                DT: () => eI,
                DV: () => eg,
                E: () => W,
                EN: () => r,
                Ez: () => ex,
                G4: () => o,
                GB: () => g,
                GV: () => A,
                Hm: () => d,
                JM: () => ed,
                K1: () => $,
                LC: () => eC,
                Lb: () => v,
                Lk: () => eu,
                N1: () => eh,
                NN: () => V,
                O9: () => j,
                OP: () => N,
                Oo: () => D,
                P0: () => S,
                P1: () => el,
                PL: () => eL,
                QG: () => U,
                RD: () => eH,
                RG: () => eU,
                S1: () => n,
                SD: () => Q,
                SX: () => eW,
                TD: () => ev,
                TK: () => c,
                Tq: () => eP,
                U2: () => I,
                UB: () => eD,
                Ut: () => X,
                V3: () => y,
                V4: () => T,
                VR: () => eY,
                W5: () => eA,
                WA: () => J,
                X4: () => M,
                X8: () => B,
                Xc: () => ei,
                Z_: () => l,
                Zf: () => i,
                Zi: () => ek,
                Zl: () => es,
                _1: () => h,
                aE: () => q,
                by: () => eR,
                c9: () => er,
                cI: () => ej,
                cZ: () => en,
                dA: () => ew,
                dh: () => eE,
                en: () => et,
                eu: () => Z,
                ff: () => ey,
                gd: () => eN,
                gu: () => u,
                iP: () => eF,
                jQ: () => ea,
                ki: () => ee,
                mD: () => s,
                mr: () => m,
                nM: () => z,
                ni: () => eB,
                ok: () => Y,
                oo: () => L,
                qN: () => K,
                qT: () => e_,
                qt: () => E,
                re: () => ec,
                ro: () => G,
                s_: () => eS,
                sv: () => em,
                tz: () => C,
                u2: () => ef,
                uM: () => eT,
                vH: () => w,
                vg: () => eO,
                wH: () => F,
                wK: () => f,
                xF: () => R,
                y$: () => b,
                yq: () => H,
                zj: () => P,
            });
            let r = 'AfterTrackResource',
                i = 'Logger',
                n = 'TechMetricsLogger',
                s = 'OtelSdk',
                o = 'PlayerMetricsReporter',
                l = 'TechMetricsTelemetry',
                c = 'ModelActionsLogger',
                d = 'HttpClient',
                u = 'HttpBeaconClient',
                b = 'Slam',
                m = 'UgcUploadHttpClient',
                N = 'BaseResourceHttpClient',
                x = 'ResourceHttpClient',
                p = 'ResourceBeaconClient',
                _ = 'AccountResource',
                g = 'OutageNoticeResource',
                h = 'UsersResource',
                y = 'LandingResource',
                f = 'LandingBlocksResource',
                v = 'Landing3Resource',
                C = 'AlbumResource',
                W = 'SlidesResource',
                E = 'MusicExternalApiPrefixUrl',
                A = 'MusicResourceFactory',
                T = 'PublicConfig',
                R = 'ServerConfig',
                S = 'TokenConfig',
                L = 'Storage',
                k = 'CookieStorage',
                I = 'LocalStorage',
                O = 'LibraryResource',
                P = 'LumenResource',
                D = 'TracksResource',
                w = 'SessionStorage',
                M = 'TopResource',
                j = 'ArtistsResource',
                U = 'Authorization',
                F = 'RedAlertResource',
                Y = 'RotorResource',
                B = 'WaveResource',
                H = 'SearchResource',
                V = 'SearchPlaylistResource',
                K = 'PlaylistResource',
                G = 'PlaylistsResource',
                z = 'PinResource',
                X = 'MetatagsResource',
                $ = 'TagResource',
                Z = 'FeedResource',
                Q = 'Wizard3Resource',
                J = 'CONTAINER_USER_ID_TOKEN',
                q = 'PinsResource',
                ee = 'MusicHistoryResource',
                et = 'ChartResource',
                ea = 'ClipsResource',
                er = 'DynamicPagesResource',
                ei = 'CONTAINER_I18N_STORAGE',
                en = 'LyricViewsResource',
                es = 'NonMusicResource',
                eo = 'DonationResource',
                el = 'LoaderResource',
                ec = 'PrefixlessResource',
                ed = 'StreamsResource',
                eu = 'FiltersResource',
                eb = 'UgcResource',
                em = 'CollectionResource',
                eN = 'AdsResource',
                ex = 'PersonalResource',
                ep = 'AvailabilityResource',
                e_ = 'GetFileInfoResource',
                eg = 'ResourcesFileInfoResource',
                eh = 'DisclaimersResource',
                ey = 'DisclaimerDictionary',
                ef = 'FamilyResource',
                ev = 'ChildrenLandingResource',
                eC = 'TelemetryResource',
                eW = 'Env',
                eE = 'PromoResource',
                eA = 'RumResource',
                eT = 'AcqOffers',
                eR = 'Ynison',
                eS = 'YnisonNewConnector',
                eL = 'LabelsResource',
                ek = 'RequestExecutionContext',
                eI = 'ConcertsResource',
                eO = 'YaMetrikaController',
                eP = 'RumTransport',
                eD = 'YaMetrikaTransport',
                ew = 'WordsResource',
                eM = 'WheelResource',
                ej = 'ServiceWorkerUrl',
                eU = 'MocksInitializer',
                eF = 'CacheWorker',
                eY = 'NetworkMonitorFactory',
                eB = 'SkeletonSdk',
                eH = 'TagSandbox';
        },
        4370: (e, t, a) => {
            'use strict';
            a.d(t, { Z: () => i });
            var r = a(67174);
            let i = {
                main: (0, r.u)('/'),
                chart: (0, r.u)('/chart'),
                chartPodcasts: (0, r.u)('/chart/podcasts'),
                collection: (0, r.u)('/collection'),
                collectionAlbums: (0, r.u)('/collection/albums'),
                collectionArtists: (0, r.u)('/collection/artists'),
                collectionClips: (0, r.u)('/collection/clips'),
                collectionDislikes: (0, r.u)('/collection/dislikes'),
                collectionKids: (0, r.u)('/collection/kids'),
                collectionKidsAlbums: (0, r.u)('/collection/kids/albums'),
                collectionKidsPlaylists: (0, r.u)('/collection/kids/playlists'),
                collectionKidsTracks: (0, r.u)('/collection/kids/tracks'),
                collectionNonMusic: (0, r.u)('/collection/non-music'),
                collectionNonMusicLiked: (0, r.u)('/collection/non-music/liked'),
                collectionVibeRooms: (0, r.u)('/collection/multivibes'),
                collectionVibes: (0, r.u)('/collection/vibes'),
                collectionPlaylists: (0, r.u)('/collection/playlists'),
                collectionPlaylistsCreated: (0, r.u)('/collection/playlists/created'),
                collectionPlaylistsLiked: (0, r.u)('/collection/playlists/liked'),
                collectionShelf: (0, r.u)('/collection/shelf'),
                collectionShelfLiked: (0, r.u)('/collection/shelf/liked'),
                collectionShelfNewEpisodes: (0, r.u)('/collection/shelf/new-episodes'),
                collectionShelfRecentlyPlayed: (0, r.u)('/collection/shelf/recently-played'),
                concerts: (0, r.u)('/concerts'),
                kids: (0, r.u)('/kids'),
                mixes: (0, r.u)('/mixes'),
                musicHistory: (0, r.u)('/music-history'),
                muzmarket: (0, r.u)('/muzmarket'),
                mymusic: (0, r.u)('/mymusic'),
                mymusicDownloadsTracks: (0, r.u)('/mymusic/downloads/tracks'),
                multivibe: (0, r.u)('/multivibe'),
                nonMusic: (0, r.u)('/non-music'),
                pay: (0, r.u)('/pay'),
                userSlides: (0, r.u)('/slides/user'),
                search: (0, r.u)('/search'),
                searchHistory: (0, r.u)('/search/history'),
                settings: (0, r.u)('/settings'),
                video: (0, r.u)('/video'),
            };
        },
        7555: (e, t, a) => {
            'use strict';
            a.d(t, { t: () => c });
            var r,
                i = a(53548),
                n = {
                    5881: (e, t, a) => {
                        function r() {
                            for (var e, t, a = 0, r = ''; a < arguments.length;)
                                (e = arguments[a++]) &&
                                    (t = (function e(t) {
                                        var a,
                                            r,
                                            i = '';
                                        if ('string' == typeof t || 'number' == typeof t) i += t;
                                        else if ('object' == typeof t)
                                            if (Array.isArray(t)) for (a = 0; a < t.length; a++) t[a] && (r = e(t[a])) && (i && (i += ' '), (i += r));
                                            else for (a in t) t[a] && (i && (i += ' '), (i += a));
                                        return i;
                                    })(e)) &&
                                    (r && (r += ' '), (r += t));
                            return r;
                        }
                        (a.r(t), a.d(t, { clsx: () => r, default: () => i }));
                        let i = r;
                    },
                    2095: (e, t, a) => {
                        (a.r(t), a.d(t, { default: () => r }));
                        let r = {
                            root: 'qaIScXjx1qyXuaIHXQIo',
                            root_radius_xs: 'wdE2qVRIlWUesuBfzCis',
                            root_radius_s: '_7gw1qGE6BeUAdSMbhRx',
                            root_radius_m: 'emVxQKB1wJc9FwuIBG8o',
                            root_radius_l: 'NFJAa_h_EAjwQVY7bU5J',
                            root_radius_xl: 'SRpgu5IgfEGM_VHllm_6',
                            root_radius_round: 'QIWoHHDozGGG5w2JYImt',
                            root_withShadow: 'gtfPudKIIbfkwmuOBzwI',
                            root_variant_default: 'ZcpulvHgF_wsgzB8Hye9',
                            root_variant_outline: 'kPFFrHHxF3SOjiETAE6Q',
                        };
                    },
                    9097: (e, t) => {
                        var a = Symbol.for('react.transitional.element');
                        function r(e, t, r) {
                            var i = null;
                            if ((void 0 !== r && (i = '' + r), void 0 !== t.key && (i = '' + t.key), 'key' in t))
                                for (var n in ((r = {}), t)) 'key' !== n && (r[n] = t[n]);
                            else r = t;
                            return { $$typeof: a, type: e, key: i, ref: void 0 !== (t = r.ref) ? t : null, props: r };
                        }
                        ((t.Fragment = Symbol.for('react.fragment')), (t.jsx = r), (t.jsxs = r));
                    },
                    4377: (e, t, a) => {
                        e.exports = a(9097);
                    },
                    6009: function (e, t, a) {
                        var r =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Paper = void 0));
                        let i = a(4377),
                            n = a(5881),
                            s = a(810),
                            o = r(a(2095)),
                            l = (e) => {
                                let { forwardRef: t, radius: a, variant: r = 'default', children: s, className: l, withShadow: c, style: d, ...u } = e;
                                return (0, i.jsx)('div', {
                                    className: (0, n.clsx)(
                                        o.default.root,
                                        o.default['root_radius_'.concat(a)],
                                        o.default['root_variant_'.concat(r)],
                                        { [o.default.root_withShadow]: c },
                                        l,
                                    ),
                                    style: d,
                                    ref: t,
                                    ...u,
                                    children: s,
                                });
                            };
                        t.Paper = (0, s.forwardRef)((e, t) => (0, i.jsx)(l, { forwardRef: t, ...e }));
                    },
                    810: (e) => {
                        e.exports = r || (r = a.t(i, 2));
                    },
                },
                s = {};
            function o(e) {
                var t = s[e];
                if (void 0 !== t) return t.exports;
                var a = (s[e] = { exports: {} });
                return (n[e].call(a.exports, a, a.exports, o), a.exports);
            }
            ((o.d = (e, t) => {
                for (var a in t) o.o(t, a) && !o.o(e, a) && Object.defineProperty(e, a, { enumerable: !0, get: t[a] });
            }),
                (o.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
                (o.r = (e) => {
                    ('undefined' != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
                        Object.defineProperty(e, '__esModule', { value: !0 }));
                }));
            var l = {};
            (() => {
                (Object.defineProperty(l, 'U', { value: !0 }), (l.X = void 0));
                var e = o(6009);
                Object.defineProperty(l, 'X', {
                    enumerable: !0,
                    get: function () {
                        return e.Paper;
                    },
                });
            })();
            var c = l.X;
            l.U;
        },
        10465: (e, t, a) => {
            'use strict';
            a.d(t, { f: () => r });
            let r = () => ({ timeStyle: 'short' });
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
        12526: (e, t, a) => {
            var r = { './en.json': [46983, 6983], './kk.json': [64042, 4042], './ru.json': [20937, 937], './uz.json': [76707, 6707] };
            function i(e) {
                if (!a.o(r, e))
                    return Promise.resolve().then(() => {
                        var t = Error("Cannot find module '" + e + "'");
                        throw ((t.code = 'MODULE_NOT_FOUND'), t);
                    });
                var t = r[e],
                    i = t[0];
                return a.e(t[1]).then(() => a.t(i, 19));
            }
            ((i.keys = () => Object.keys(r)), (i.id = 12526), (e.exports = i));
        },
        12533: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => r });
            let r = (e, t) => {
                let [a, r] = e.split('?'),
                    i = new URLSearchParams(r || '');
                for (let [e, a] of new URLSearchParams(t).entries()) i.set(e, a);
                let n = i.toString();
                return ''.concat(a).concat(n ? '?'.concat(n) : '');
            };
        },
        13060: (e, t, a) => {
            'use strict';
            a.d(t, { m: () => d });
            var r = a(88800),
                i = a(65724),
                n = a(17392),
                s = a(52300),
                o = a(29504),
                l = a(19872),
                c = a.n(l);
            let d = (e) => {
                let { title: t, className: a, titleClassName: l, valuePercent: d } = e;
                return (0, r.jsxs)('div', {
                    className: (0, i.$)(c().root, a),
                    children: [
                        (0, r.jsx)(s.I, { 'aria-hidden': !0, className: c().icon, variant: 'plus' }),
                        (0, r.jsx)(o.HL, {
                            variant: 'span',
                            type: 'text',
                            size: 'm',
                            weight: 'medium',
                            lineClamp: 1,
                            className: (0, i.$)(c().title, l),
                            'data-test-id': n.OA.concert.CONCERT_CARD_CASHBACK,
                            children: d ? ''.concat(d, '%') : t,
                        }),
                    ],
                });
            };
        },
        15947: (e, t, a) => {
            'use strict';
            a.d(t, { U: () => o });
            var r = a(35412),
                i = a(28166),
                n = a(97261);
            let s = [r.cy.HTTP, r.cy.HTTPS, r.cy.MAILTO, r.cy.TEL, i.Lz],
                o = (e, t, a) => {
                    let o;
                    try {
                        o = new URL(t);
                    } catch (e) {
                        return null;
                    }
                    let l = (0, r.Rj)(e, { allowedProtocols: new Set([...s, o.protocol]), baseUrl: o.href });
                    return l.isAllowed
                        ? l.url.protocol === i.Lz
                            ? { type: n.I.DEEPLINK, href: e }
                            : '_blank' !== a && ((e, t) => e.protocol === t.protocol && e.hostname === t.hostname && e.port === t.port)(l.url, o)
                              ? { type: n.I.INTERNAL, href: e }
                              : { type: n.I.EXTERNAL, href: e }
                        : null;
                };
        },
        16661: (e) => {
            e.exports = {
                root: 'ConcertCard_root__fcR9B',
                root_withConcertsRedesign: 'ConcertCard_root_withConcertsRedesign__0g8bs',
                ripple: 'ConcertCard_ripple__PW4xI',
                date: 'ConcertCard_date__ECoa3',
                dateWithMask: 'ConcertCard_dateWithMask__si35m',
                important: 'ConcertCard_important__dQYxN',
                dateColor: 'ConcertCard_dateColor__muPRD',
                button: 'ConcertCard_button__GQxNL',
            };
        },
        19872: (e) => {
            e.exports = { root: 'CashbackBadge_root__hStMF', icon: 'CashbackBadge_icon__RJ6qe', title: 'CashbackBadge_title__neGD7' };
        },
        19998: (e, t, a) => {
            'use strict';
            a.d(t, { M: () => C });
            var r = a(88800),
                i = a(65724),
                n = a(84961),
                s = a(53548),
                o = a(74648),
                l = a(17392),
                c = a(29993),
                d = a(96817),
                u = a(29504),
                b = a(4086),
                m = a(41928),
                N = a(46422),
                x = a(4370),
                p = a(78940),
                _ = a(85587),
                g = a(15253),
                h = a(91292),
                y = a(28806),
                f = a.n(y);
            let v = {
                    [_.n.ALBUM]: (0, r.jsx)(o.A, { id: 'extra-explicit.confirm-unsafe-album' }),
                    [_.n.PODCAST]: (0, r.jsx)(o.A, { id: 'extra-explicit.confirm-unsafe-podcast' }),
                    [_.n.ARTIST]: (0, r.jsx)(o.A, { id: 'extra-explicit.confirm-unsafe-artist' }),
                    [_.n.TRACK]: (0, r.jsx)(o.A, { id: 'extra-explicit.confirm-unsafe-track' }),
                    [_.n.AUDIOBOOK]: (0, r.jsx)(o.A, { id: 'extra-explicit.confirm-unsafe-audiobook' }),
                    [_.n.CLIP]: (0, r.jsx)(o.A, { id: 'extra-explicit.confirm-unsafe-clip' }),
                },
                C = (0, n.PA)((e) => {
                    var t;
                    let { modalState: a, data: n, onClose: y, className: C } = e,
                        W = null != n ? n : null == a ? void 0 : a.modalData,
                        E = (0, N.W)(),
                        A = (0, p.Z)(x.Z.main.href),
                        T = (0, m.N)().get(b.U2),
                        R = (0, c.c)(() => {
                            if (y) return y();
                            (E.canBack && E.back(), A());
                        }),
                        S = (null == W || null == (t = W.details) ? void 0 : t.url) && W.details.text,
                        L = (0, c.c)(() => {
                            var e;
                            null == a || a.setConfirmUnsafeDisclaimer(!0);
                            let t = T.get(g.c.ExEx),
                                r = new Date(),
                                i = r.setMinutes(r.getMinutes() + 15),
                                n =
                                    null != (e = null == a ? void 0 : a.entityKey)
                                        ? e
                                        : ''.concat(null == a ? void 0 : a.entityType, '_').concat(null == a ? void 0 : a.entityId);
                            (t ? T.set(g.c.ExEx, [...t, n], { expires: new Date(i) }) : T.set(g.c.ExEx, [n], { expires: new Date(i) }),
                                null == y || y(),
                                (null == a ? void 0 : a.onDisclaimerConfirmHandler) && a.onDisclaimerConfirmHandler());
                        }),
                        k = (0, c.c)(() => {
                            ((null == a ? void 0 : a.shouldHistoryBack) ? (null == y || y(), E.canBack && E.back(), A()) : null == y || y(),
                                (null == a ? void 0 : a.onDisclaimerRejectHandler) && a.onDisclaimerRejectHandler());
                        });
                    (0, s.useEffect)(
                        () => () => {
                            null == a || a.reset();
                        },
                        [a],
                    );
                    let I = (0, s.useMemo)(() => {
                            if (W) {
                                var e, t;
                                return (0, r.jsxs)(r.Fragment, {
                                    children: [
                                        (0, r.jsx)(u.DZ, {
                                            variant: 'h4',
                                            size: 'l',
                                            className: (0, i.$)(f().title, f().text),
                                            'data-test-id': l.OA.disclaimer.DISCLAIMER_TITLE,
                                            children: W.title,
                                        }),
                                        (0, r.jsx)(u.HL, {
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'normal',
                                            className: f().text,
                                            'data-test-id': l.OA.disclaimer.DISCLAIMER_DESCRIPTION,
                                            children: W.description,
                                        }),
                                        S &&
                                            (0, r.jsx)(h.N, {
                                                href: null == (e = W.details) ? void 0 : e.url,
                                                className: f().link,
                                                children: (0, r.jsx)(u.HL, {
                                                    variant: 'span',
                                                    size: 'l',
                                                    weight: 'normal',
                                                    children: null == (t = W.details) ? void 0 : t.text,
                                                }),
                                            }),
                                    ],
                                });
                            }
                            return null;
                        }, [W, S]),
                        O = (0, s.useMemo)(
                            () =>
                                (null == a ? void 0 : a.type) === _.Z.UNSAFE
                                    ? (0, r.jsxs)('div', {
                                          className: f().buttons,
                                          children: [
                                              (0, r.jsx)(d.$, {
                                                  color: 'primary',
                                                  onClick: k,
                                                  size: 'l',
                                                  radius: 'xxxl',
                                                  className: f().button,
                                                  'data-test-id': l.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                                  children: (0, r.jsx)(o.A, { id: 'extra-explicit.reject-unsafe-entity' }),
                                              }),
                                              (0, r.jsx)(d.$, {
                                                  color: 'secondary',
                                                  onClick: L,
                                                  size: 'l',
                                                  radius: 'xxxl',
                                                  className: f().button,
                                                  'data-test-id': l.OA.disclaimer.DISCLAIMER_CONFIRM_BUTTON,
                                                  children: a.entityType && v[a.entityType],
                                              }),
                                          ],
                                      })
                                    : (0, r.jsx)('div', {
                                          className: f().buttons,
                                          children: (0, r.jsx)(d.$, {
                                              color: 'primary',
                                              onClick: R,
                                              size: 'l',
                                              radius: 'xxxl',
                                              className: f().button,
                                              'data-test-id': l.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                              children: (0, r.jsx)(o.A, { id: 'interface-actions.confirm' }),
                                          }),
                                      }),
                            [L, null == a ? void 0 : a.entityType, null == a ? void 0 : a.type, R, k],
                        );
                    return (0, r.jsx)('div', {
                        className: (0, i.$)(f().root, C),
                        'data-test-id': l.OA.disclaimer.DISCLAIMER_CONTENT,
                        children: (0, r.jsxs)('div', { className: f().container, children: [I, O] }),
                    });
                });
        },
        20775: (e, t, a) => {
            'use strict';
            a.d(t, { x: () => i });
            var r = a(62837);
            let i = (e, t) => !e && !!(t && (0, r.Ve)(t, r.Yw.MODAL));
        },
        21424: (e, t, a) => {
            'use strict';
            a.d(t, { k: () => r });
            let r = (e, t) => (e.langs.includes(t) ? t : e.defaultLang);
        },
        21438: (e, t, a) => {
            'use strict';
            a.d(t, { L: () => i });
            let r = /^(0|[1-9]\d*)$/;
            function i(e) {
                return void 0 !== e && !(e.length > 40) && r.test(e);
            }
        },
        22015: (e, t, a) => {
            Promise.resolve().then(a.bind(a, 32593));
        },
        22989: (e) => {
            e.exports = { root: 'ConcertDate_root__xnVG1', month: 'ConcertDate_month__ti5Na', day: 'ConcertDate_day__YibpP', weekday: 'ConcertDate_weekday__fBZXo' };
        },
        27021: (e, t, a) => {
            'use strict';
            a.d(t, { Z: () => b });
            var r = a(88800),
                i = a(84961),
                n = a(53548),
                s = a(50987),
                o = a(29504),
                l = a(10465),
                c = a(13060),
                d = a(95960),
                u = a.n(d);
            let b = (0, i.PA)((e) => {
                let { id: t, concert: a } = e,
                    { formatDate: i } = (0, s.A)(),
                    d = [],
                    b = (0, r.jsx)(o.HL, { variant: 'span', size: 'm', weight: 'medium', 'aria-hidden': !0, children: '•' });
                return (
                    (null == a ? void 0 : a.place) && d.push((0, r.jsx)(o.HL, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: a.place })),
                    (null == a ? void 0 : a.datetime) &&
                        d.push(b, (0, r.jsx)(o.HL, { variant: 'span', size: 'm', weight: 'medium', className: u().time, children: i(a.datetime, (0, l.f)()) })),
                    (null == a ? void 0 : a.contentRating) && d.push(b, (0, r.jsx)(o.HL, { variant: 'span', size: 'm', weight: 'medium', children: a.contentRating })),
                    (0, r.jsxs)('div', {
                        className: u().root,
                        id: t,
                        children: [
                            (0, r.jsx)(o.HL, { variant: 'div', size: 'm', weight: 'medium', className: u().city, lineClamp: 1, children: null == a ? void 0 : a.city }),
                            (0, r.jsx)('div', { className: u().info, children: d.map((e, t) => (0, n.cloneElement)(e, { key: t })) }),
                            (null == a ? void 0 : a.isIdentityExperimentEnabled) &&
                                a.cashbackValuePercent &&
                                (0, r.jsx)(c.m, { className: u().cashback, valuePercent: a.cashbackValuePercent }),
                            !(null == a ? void 0 : a.isIdentityExperimentEnabled) &&
                                (null == a ? void 0 : a.isCashbackExperimentEnabled) &&
                                a.cashbackTitle &&
                                (0, r.jsx)(c.m, { className: u().cashback, title: a.cashbackTitle }),
                        ],
                    })
                );
            });
        },
        27342: (e, t, a) => {
            'use strict';
            a.d(t, { _: () => i });
            var r = a(53548);
            let i = (e, t) => {
                (0, r.useEffect)(
                    () => () => {
                        window.location.pathname.includes(e.selfLink) || e.reset();
                    },
                    [e, t],
                );
            };
        },
        28166: (e, t, a) => {
            'use strict';
            a.d(t, { Lz: () => r, ov: () => i });
            let r = ''.concat('yandexmusic', ':'),
                i = ''.concat(r, '//');
        },
        28806: (e) => {
            e.exports = {
                root: 'Disclaimer_root__ciLA2',
                container: 'Disclaimer_container__cB_wK',
                title: 'Disclaimer_title__I5hOj',
                text: 'Disclaimer_text__2Yo3R',
                link: 'Disclaimer_link__4UMOz',
                buttons: 'Disclaimer_buttons__mpL9o',
                button: 'Disclaimer_button__qIuMB',
                shimmer: 'Disclaimer_shimmer__Bg0HE',
            };
        },
        29201: (e, t, a) => {
            'use strict';
            a.d(t, { H: () => i });
            var r = a(35396);
            let i = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                return e.map((e) => ((0, r.C)(e) ? e : void 0)).filter((e) => void 0 !== e);
            };
        },
        30144: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => N });
            var r = a(53548),
                i = a(58390),
                n = a(51611),
                s = a(65523);
            let o = {
                other: {
                    'apple-mobile-web-app-capable': 'yes',
                    'apple-mobile-web-app-status-bar-style': 'black',
                    'apple-mobile-web-app-title': 'Яндекс Музыка',
                    robots: 'noyaca',
                },
            };
            var l = a(46511);
            async function c() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : { fullUrl: null, locale: null, url: null, tld: 'net', host: 'music.yandex.ru' },
                    t = await (0, l.W)(e.locale);
                return {
                    ...o,
                    title: t({ id: 'metadata.yandex-music-default-title' }),
                    description: t({ id: 'metadata.yandex-music-default-description' }),
                    alternates: { canonical: e.canonical },
                };
            }
            var d = a(88349),
                u = a(91241);
            let b = (e, t) => {
                    let a = window.document.querySelector('meta['.concat(e, '="').concat(t, '"]'));
                    if (a) return a;
                    let r = window.document.createElement('meta');
                    return (r.setAttribute(e, t), r);
                },
                m = (e) => {
                    let { title: t, description: a, openGraph: r } = e;
                    if (('string' == typeof t && (window.document.title = t), 'string' == typeof a)) {
                        let e = b('name', 'description');
                        (e.setAttribute('content', a), window.document.head.appendChild(e));
                    }
                    let i = '';
                    if (r) {
                        let e = 'string' == typeof r.title ? r.title : '',
                            t = 'string' == typeof r.description ? r.description : '',
                            a = Array.isArray(r.images) ? r.images[0] : null;
                        i = a && 'object' == typeof a && 'url' in a ? String(a.url) : '';
                        let n = b('property', 'og:title'),
                            s = b('property', 'og:description'),
                            o = b('property', 'og:image');
                        (n.setAttribute('content', e),
                            s.setAttribute('content', t),
                            o.setAttribute('content', i),
                            window.document.head.appendChild(n),
                            window.document.head.appendChild(s),
                            window.document.head.appendChild(o));
                    }
                },
                N = (e) => {
                    let { language: t } = (0, n.h)(),
                        a = (0, s.U)(),
                        o = (0, i.usePathname)(),
                        l = (0, i.useSearchParams)().toString();
                    (0, r.useEffect)(() => {
                        if (!e) return;
                        let r = !0,
                            i = ((e, t) => ({ fullUrl: e.href, locale: new Intl.Locale(t), url: e.pathname, tld: (0, d.f)(e.host) || u.l, host: e.host }))(
                                window.location,
                                t,
                            ),
                            n = window.location.pathname + window.location.search,
                            s = () => r && n === window.location.pathname + window.location.search;
                        return (
                            (async () => {
                                try {
                                    let t = await e(i);
                                    if (!s() || !t) return;
                                    let a = 'string' == typeof t.title && t.title.trim() ? t.title : (await c(i)).title;
                                    s() && m({ ...t, title: a });
                                } catch (e) {
                                    if (!s()) return;
                                    a.error('[ClientMetadata] Failed to update metadata', { error: e });
                                    try {
                                        let e = await c(i);
                                        s() && m(e);
                                    } catch (e) {
                                        s() && a.error('[ClientMetadata] Failed to load fallback metadata', { error: e });
                                    }
                                }
                            })(),
                            () => {
                                r = !1;
                            }
                        );
                    }, [e, t, a, o, l]);
                };
        },
        31423: (e) => {
            e.exports = { root: 'AfishaWidget_root__Fu9a6', content: 'AfishaWidget_content__YFmbs', widget: 'AfishaWidget_widget__ZdvqS' };
        },
        32414: (e, t, a) => {
            'use strict';
            a.d(t, { s: () => r });
            let r = () => ({ year: 'numeric', month: 'long', day: 'numeric' });
        },
        32593: (e, t, a) => {
            'use strict';
            (a.r(t), a.d(t, { default: () => Q }));
            var r = a(88800),
                i = a(58390),
                n = a(84961),
                s = a(53548),
                o = a(50987),
                l = a(7356),
                c = a(15816),
                d = a(23248),
                u = a(19996),
                b = a(65338),
                m = a(17392),
                N = a(66719),
                x = a(29504),
                p = a(69630),
                _ = a(91959),
                g = a(39361),
                h = a(27021),
                y = a(52018),
                f = a(98427),
                v = a(46422),
                C = a(44230),
                W = a(37670),
                E = a(72288),
                A = a(97956),
                T = a(19998),
                R = a(86790),
                S = a(60266),
                L = a(93317),
                k = a(63793),
                I = a(81685),
                O = a(30144),
                P = a(324),
                D = a(53073),
                w = a(83418),
                M = a(46511),
                j = a(57297),
                U = a(2218),
                F = a(77863),
                Y = a(45383),
                B = a(98774);
            async function H(e, t) {
                var a, r, i;
                if (!e) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {} };
                let n = await (0, M.W)(t.locale),
                    s = n({ id: 'metadata.artist-concerts-title' }, { artistName: e.artist.name }),
                    o = n({ id: 'metadata.artist-concerts-description' }, { artistName: e.artist.name });
                return {
                    robots: (0, B.G)(e.artist),
                    title: s,
                    description: o,
                    openGraph: (0, j.i)({
                        ogTitle: s,
                        ogDescription: o,
                        ogType: 'website',
                        fullUrl: null != (a = t.fullUrl) ? a : '',
                        locale: t.locale,
                        customImage: (0, w.v)({ host: t.host }),
                        siteName: n({ id: 'metadata.yandex-music' }),
                    }),
                    twitter: (0, U.H)({ cardType: F.W.SUMMARY_LARGE_IMAGE, title: s, description: o }),
                    facebook: (0, D.k)(),
                    appLinks: (0, P.X)({
                        additional: { ...t, url: null != (r = t.url) ? r : '', fullUrl: null != (i = t.fullUrl) ? i : '', host: t.host },
                        appName: n({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, Y.S)('/artist/:artistId/concerts', t.tld, { params: { artistId: e.artist.id } }),
                };
            }
            var V = a(27342),
                K = a(63512),
                G = a(34713),
                z = a.n(G);
            let X = (0, n.PA)((e) => {
                    var t, a, n, b, f;
                    let { artistId: P, preloadedArtist: D, preloadedConcerts: w } = e,
                        { artist: M, experiments: j } = (0, E.g)(),
                        U = j.checkExperiment(A.z.WebNextConcertsIdentityEventType, 'on'),
                        { formatMessage: F } = (0, o.A)(),
                        { contentScrollRef: Y, setContentScrollRef: B } = (0, C.g)(),
                        G = (0, v.W)();
                    (0, c.u)();
                    let X = (0, _.S)({ artist: null == (t = M.meta) ? void 0 : t.artist, shouldHistoryBack: !0 });
                    ((0, K.G)(P),
                        (0, s.useEffect)(() => {
                            var e;
                            (null == (e = M.meta) ? void 0 : e.artist.isUnsafeLegal) && X();
                        }, [null == (a = M.meta) ? void 0 : a.artist.isUnsafeLegal, X]),
                        (0, V._)(M, P),
                        (0, s.useEffect)(
                            () => () => {
                                M.concertsSubpage.reset();
                            },
                            [M],
                        ),
                        (0, W.J)(M.concertsSubpage.isResolved),
                        M.concertsSubpage.isNotFound && (0, i.notFound)());
                    let $ = (0, s.useMemo)(() => {
                            var e;
                            if (M.concertsSubpage.isLoading) return (0, k.T)(10);
                            let t = U ? y.M : h.Z;
                            return null == (e = M.concertsSubpage.concerts)
                                ? void 0
                                : e.map((e, a) =>
                                      (0, r.jsx)(
                                          d.B,
                                          {
                                              objectId: String(e.id),
                                              objectType: l.DomainObjectType.Concert,
                                              objectPosX: 1,
                                              objectPosY: a + 1,
                                              children: (0, r.jsx)(g.V, { concert: e, meta: (0, r.jsx)(t, { concert: e }), shouldShowMask: U }),
                                          },
                                          e.id,
                                      ),
                                  );
                        }, [M.concertsSubpage.concerts, M.concertsSubpage.isLoading, U]),
                        Z = [];
                    if (
                        (M.concertsSubpage.isNeededToLoad && Z.push(M.concertsSubpage.getData({ artistId: Number(P), preloadedConcerts: w })),
                        M.infoLoadingState.isNeededToLoad && Z.push(M.getInfo({ artistId: P, preloadedArtist: D })),
                        ((e) => {
                            var t;
                            let { fullscreenVideoPlayer: a } = (0, E.g)(),
                                r = null == e || null == (t = e.meta) ? void 0 : t.artist,
                                i = null == e ? void 0 : e.infoLoadingState.isLoading,
                                n = null == e ? void 0 : e.infoLoadingState.isRejected,
                                o = (0, s.useCallback)((e) => (n ? {} : r && !i ? H({ artist: (0, I.E)(r) }, e) : void 0), [r, i, n]);
                            (0, O.C)(a.modal.isOpened ? null : o);
                        })(M),
                        Z.length && (0, s.use)(Promise.allSettled(Z)),
                        null == (n = M.meta) ? void 0 : n.artist.isLegalRejected)
                    )
                        return (0, r.jsx)(T.M, { data: M.meta.artist.resolvedModalData });
                    let Q = (0, s.useMemo)(
                        () =>
                            U && M.concertsSubpage.artistTitle
                                ? F({ id: 'page.artist-all-concerts-header' }, { artistName: M.concertsSubpage.artistTitle })
                                : F({ id: 'page.artist-concerts-header' }, { artistName: M.commonSubPage.artistName }),
                        [U, M.concertsSubpage.artistTitle, M.commonSubPage.artistName, F],
                    );
                    return (0, r.jsx)(p.h, {
                        scrollElement: Y,
                        outerTitle: Q,
                        children: (0, r.jsxs)('div', {
                            className: z().root,
                            'data-test-id': m.Xk.artist.ARTIST_CONCERTS_PAGE,
                            children: [
                                (0, r.jsx)(L.Y, {
                                    variant: L.V.TEXT,
                                    withForwardControl: !1,
                                    withBackwardControl: G.canBack,
                                    children: (0, r.jsx)(x.DZ, { id: 'concerts-header', variant: 'h1', weight: 'bold', size: 'xl', lineClamp: 1, children: Q }),
                                }),
                                (0, r.jsxs)(N.N, {
                                    ref: B,
                                    className: z().scrollableContent,
                                    containerClassName: z().container,
                                    children: [
                                        (0, r.jsx)('div', {
                                            className: z().content,
                                            'aria-labelledby': 'concerts-header',
                                            tabIndex: 0,
                                            children: (0, r.jsx)(u.F, {
                                                blockType: l.EntityTypes.Concerts,
                                                blockId: l.EntityTypes.Concerts,
                                                blockPosX: 1,
                                                blockPosY: 1,
                                                objectsCount: null != (f = null == (b = M.concertsSubpage.concerts) ? void 0 : b.length) ? f : 0,
                                                children: $,
                                            }),
                                        }),
                                        (0, r.jsx)(S.A, { children: (0, r.jsx)(R.w, { className: z().footer }) }),
                                    ],
                                }),
                            ],
                        }),
                    });
                }),
                $ = (e) =>
                    (0, r.jsx)(
                        b.a,
                        {
                            shouldTrackIncomingDeeplink: !0,
                            pageId: l.AppScreen.ArtistConcertsScreen,
                            pageIdForFrom: f.b.ARTIST_CONCERTS,
                            mainObjectId: e.artistId,
                            mainObjectType: l.DomainObjectType.Artist,
                            children: (0, r.jsx)(X, { ...e }),
                        },
                        e.artistId,
                    );
            var Z = a(21438);
            let Q = () => {
                let e = (0, i.useSearchParams)().get('artistId');
                return ((e && (0, Z.L)(e)) || (0, i.notFound)(), (0, r.jsx)($, { artistId: e }));
            };
        },
        34303: (e, t, a) => {
            'use strict';
            a.d(t, { K: () => r });
            var r = (function (e) {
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
        34713: (e) => {
            e.exports = {
                root: 'ArtistConcertsPage_root__DDTmb',
                scrollableContent: 'ArtistConcertsPage_scrollableContent__aiEjd',
                container: 'ArtistConcertsPage_container__ho6Fw',
                content: 'ArtistConcertsPage_content__Ynto2',
                footer: 'ArtistConcertsPage_footer__kQL7m',
            };
        },
        35396: (e, t, a) => {
            'use strict';
            var r;
            (a.d(t, { C: () => n }),
                (function (e) {
                    // for PulseSync: BEGIN substituted-track enum extension
                    ((e.MODAL = 'modal'),
                        (e.FOREIGN_AGENT = 'foreignAgent'),
                        (e.INFORMATIONAL = 'informational'),
                        (e.AGE_18 = 'age18'),
                        (e.EXPLICIT = 'explicit'),
                        (e.DESCRIPTION_TEXT = 'descriptionText'),
                        (e.AGE_18_ICON = 'age18Icon'),
                        (e.EXPLICIT_ICON = 'explicitIcon'),
                        ((e.EXCLAMATION_ICON = 'exclamationIcon'), (e.SUBSTITUTED_ICON = 'substitutedIcon')));
                    // for PulseSync: END substituted-track enum extension
                })(r || (r = {})));
            let i = new Set(Object.values(r)),
                n = (e) => 'string' == typeof e && i.has(e);
        },
        37670: (e, t, a) => {
            'use strict';
            a.d(t, { J: () => n });
            var r = a(53548);
            a(30282);
            var i = a(58390);
            let n = (e) => {
                let t = (0, i.usePathname)(),
                    [a, n] = (0, r.useState)(!1);
                ((0, r.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, r.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !a && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), n(!0));
                    }, [e, a, t]));
            };
        },
        39361: (e, t, a) => {
            'use strict';
            a.d(t, { V: () => E });
            var r = a(88800),
                i = a(65724),
                n = a(84961),
                s = a(53548),
                o = a(7356),
                l = a(67618),
                c = a(45149),
                d = a(17392),
                u = a(29993),
                b = a(78275),
                m = a(52073),
                N = a(96817),
                x = a(7555),
                p = a(78940),
                _ = a(72288),
                g = a(97956),
                h = a(67174),
                y = a(76484),
                f = a(44167),
                v = a(74250),
                C = a(16661),
                W = a.n(C);
            let E = (0, n.PA)((e) => {
                let { concert: t, meta: a, radius: n = 'l', className: C, forceAfishaWidget: E, shouldShowMask: A, 'data-test-id': T } = e,
                    { state: R, toggleTrue: S, toggleFalse: L } = (0, b.e)(!1),
                    { experiments: k } = (0, _.g)(),
                    I = !E && k.checkExperiment(g.z.WebNextConcertPage, 'on'),
                    { href: O } = (0, h.u)('/concert/:concertId', { params: { concertId: t.id } }),
                    P = (0, p.Z)(O),
                    D = (0, l.S)(),
                    w = (0, c.D)(),
                    M = (0, s.useId)(),
                    j = (0, s.useId)(),
                    U = (0, y.Y)()(t),
                    F = (0, u.c)((e) => {
                        ((0, m.P)(e, W().ripple), I && (P(e), D({ to: o.AppScreen.ConcertScreen })));
                    }),
                    Y = (0, u.c)((e) => {
                        (S(), D({ to: o.AppScreen.ConcertPurchaseScreen }), e.stopPropagation(), e.preventDefault());
                    });
                return (0, r.jsxs)(x.t, {
                    radius: n,
                    className: (0, i.$)(W().root, C, { [W().root_withConcertsRedesign]: t.isIdentityExperimentEnabled }),
                    ref: w,
                    onClick: F,
                    'data-test-id': T,
                    children: [
                        t.datetime &&
                            (0, r.jsx)(v.d, {
                                datetime: t.datetime,
                                id: M,
                                className: (0, i.$)(W().date, { [W().dateWithMask]: A, [W().important]: A }),
                                dayClassName: W().dateColor,
                                monthClassName: W().dateColor,
                            }),
                        (0, s.cloneElement)(a, { id: j, concert: t }),
                        t.dataSessionId &&
                            (0, r.jsxs)(r.Fragment, {
                                children: [
                                    (0, r.jsx)(N.$, {
                                        color: 'primary',
                                        radius: 'xxxl',
                                        className: W().button,
                                        'aria-describedby': ''.concat(M, ' ').concat(j),
                                        'aria-label': U,
                                        onClick: Y,
                                        'data-test-id': d.OA.concert.CONCERT_CARD_BUTTON,
                                        children: U,
                                    }),
                                    (0, r.jsx)(f.h, { dataSessionId: t.dataSessionId, isOpened: R, onOpen: S, onClose: L }),
                                ],
                            }),
                    ],
                });
            });
        },
        41928: (e, t, a) => {
            'use strict';
            a.d(t, { B: () => n, N: () => s });
            var r = a(53548),
                i = a(39499);
            let n = (0, r.createContext)(null);
            function s() {
                let e = (0, r.useContext)(n);
                if (null === e) throw new i.t('Container cannot be null, please add a context provider', { code: 'E_CONTEXT_CONTAINER_NULL' });
                return e;
            }
        },
        44167: (e, t, a) => {
            'use strict';
            a.d(t, { h: () => h });
            var r = a(88800),
                i = a(53548),
                n = a(50987),
                s = a(30282),
                o = a(17392),
                l = a(96817),
                c = a(11372),
                d = a(73170),
                u = a(4086),
                b = a(41928),
                m = a(12149),
                N = a(58390),
                x = a(12533),
                p = a(34303),
                _ = a(31423),
                g = a.n(_);
            let h = (e) => {
                let { dataSessionId: t, isOpened: a, onOpen: _, onClose: h } = e,
                    y = (0, b.N)().get(u.V4),
                    { formatMessage: f } = (0, n.A)(),
                    v = (() => {
                        let e = (0, N.useSearchParams)();
                        return (0, i.useCallback)(
                            (t) => {
                                let a = e.get(p.K.UTM_CAMPAIGN);
                                if (!a) return t;
                                let r = new URLSearchParams();
                                return (r.set(p.K.UTM_SOURCE, 'campaignid_'.concat(a)), (0, x.C)(t, r));
                            },
                            [e],
                        );
                    })(),
                    C = (0, i.useCallback)(
                        (e) => {
                            e.origin === y.afisha.host && 'close' === e.data.type && h();
                        },
                        [h, y.afisha.host],
                    );
                (0, i.useEffect)(
                    () => (
                        window.addEventListener('message', C),
                        () => {
                            window.removeEventListener('message', C);
                        }
                    ),
                    [C],
                );
                let W = (0, i.useCallback)(
                        (e) => {
                            e ? _() : h();
                        },
                        [h, _],
                    ),
                    E = (0, s.tE)(y, (0, m.u)()),
                    A = v(''.concat(y.afisha.host, '/w/sessions/').concat(t, '?clientKey=').concat(E));
                return (0, r.jsxs)(c.a, {
                    size: 'fitContent',
                    placement: 'center',
                    open: a,
                    onOpenChange: W,
                    onClose: h,
                    showHeader: !1,
                    className: g().widget,
                    contentClassName: g().content,
                    overlayColor: 'full',
                    'data-test-id': o.OA.concert.AFISHA_MODAL,
                    children: [
                        (0, r.jsx)(d.q, { children: (0, r.jsx)(l.$, { 'aria-label': f({ id: 'interface-actions.close' }), onClick: h }) }),
                        (0, r.jsx)('iframe', {
                            src: A,
                            className: g().root,
                            referrerPolicy: 'no-referrer',
                            sandbox: 'allow-forms allow-modals allow-popups allow-scripts allow-same-origin',
                            allow: 'clipboard-read clipboard-write',
                        }),
                    ],
                });
            };
        },
        45383: (e, t, a) => {
            'use strict';
            a.d(t, { S: () => n });
            var r = a(67174);
            let i = {
                    'ru-ru': 'https://music.yandex.ru',
                    'ru-kz': 'https://music.yandex.kz',
                    'ru-uz': 'https://music.yandex.uz',
                    'ru-by': 'https://music.yandex.by',
                    en: 'https://music.yandex.com',
                    'x-default': 'https://music.yandex.ru',
                },
                n = function (e, t) {
                    for (var a = arguments.length, n = Array(a > 2 ? a - 2 : 0), s = 2; s < a; s++) n[s - 2] = arguments[s];
                    let [o] = n,
                        l = '/' === e ? '' : e,
                        c = (e) => ({ ...(null != o ? o : {}), options: e }),
                        d = {},
                        { href: u } = (0, r.u)(l, c({ linkType: 'canonical', host: 'https://music.yandex.'.concat(t) }));
                    for (let [e, t] of Object.entries(i)) {
                        let { href: a } = (0, r.u)(l, c({ linkType: 'alternate', host: t, lang: e }));
                        d[e] = a;
                    }
                    return { canonical: u, languages: d };
                };
        },
        46422: (e, t, a) => {
            'use strict';
            a.d(t, { Q: () => i, W: () => n });
            var r = a(53548);
            let i = (0, r.createContext)({
                pushState: () => {},
                replaceState: () => {},
                forward: () => {},
                back: () => {},
                canForward: !1,
                canBack: !1,
                state: null,
                length: 0,
            });
            function n() {
                return (0, r.useContext)(i);
            }
        },
        46511: (e, t, a) => {
            'use strict';
            a.d(t, { W: () => d });
            var r = a(27794),
                i = a(53548),
                n = a(72542),
                s = a(83602),
                o = a(21424),
                l = a(95330);
            let c = (0, i.cache)(async (e) => (0, l.M)(e, l.X)),
                d = async (e) => {
                    let t = (e || s.E.getDefaultLocale()).language,
                        a = (0, o.k)(n.pE[n.cy], t),
                        i = await c(a);
                    return (e, t) => {
                        let n = null == i ? void 0 : i[e.id],
                            s = '';
                        return ((Array.isArray(n) || 'string' == typeof n) && (s = new r.S(n, a).format(t)), Array.isArray(s) ? s.join('') : s);
                    };
                };
        },
        46646: (e, t, a) => {
            var r = { './en.json': [61263, 1263], './kk.json': [85218, 5218], './ru.json': [74721, 4721], './uz.json': [20075, 75] };
            function i(e) {
                if (!a.o(r, e))
                    return Promise.resolve().then(() => {
                        var t = Error("Cannot find module '" + e + "'");
                        throw ((t.code = 'MODULE_NOT_FOUND'), t);
                    });
                var t = r[e],
                    i = t[0];
                return a.e(t[1]).then(() => a.t(i, 19));
            }
            ((i.keys = () => Object.keys(r)), (i.id = 46646), (e.exports = i));
        },
        51724: (e, t, a) => {
            'use strict';
            a.d(t, { f: () => r });
            let r = (e) => {
                var t, a, r, i, n, s;
                let o = null == (t = e.available) || t,
                    l = null != (a = e.disclaimers) ? a : [];
                return (
                    e.contentRestrictions &&
                        ((o = null == (n = null == (r = e.contentRestrictions) ? void 0 : r.available) || n),
                        (l = null != (s = null == (i = e.contentRestrictions) ? void 0 : i.disclaimers) ? s : [])),
                    { available: o, disclaimers: l }
                );
            };
        },
        51806: (e) => {
            e.exports = {
                root: 'ConcertShimmer_root__yp58v',
                date: 'ConcertShimmer_date__GEOK7',
                meta: 'ConcertShimmer_meta__y8Y2_',
                title: 'ConcertShimmer_title__Rj3Dc',
                description: 'ConcertShimmer_description__tJ4Qp',
                action: 'ConcertShimmer_action__6c4QF',
            };
        },
        52018: (e, t, a) => {
            'use strict';
            a.d(t, { M: () => m });
            var r = a(88800),
                i = a(84961),
                n = a(53548),
                s = a(74648),
                o = a(17392),
                l = a(79070),
                c = a(29504),
                d = a(13060),
                u = a(95960),
                b = a.n(u);
            let m = (0, i.PA)((e) => {
                let { id: t, concert: a, withCashback: i = !0, withInlineMeta: u = !1, titleSize: m = 'm' } = e,
                    N = [],
                    x = (0, r.jsx)(c.HL, { variant: 'span', size: 'm', weight: 'medium', 'aria-hidden': !0, children: '•' });
                ((null == a ? void 0 : a.eventKind) &&
                    N.push(
                        (0, r.jsx)(c.HL, {
                            variant: 'span',
                            size: 'm',
                            weight: 'medium',
                            'data-test-id': o.OA.concert.CONCERT_CARD_EVENT_KIND,
                            children: (0, r.jsx)(s.A, { id: 'concerts.event-kind', values: { kind: a.eventKind } }),
                        }),
                    ),
                    (null == a ? void 0 : a.contentRating) &&
                        N.push(
                            x,
                            (0, r.jsx)(c.HL, {
                                variant: 'span',
                                size: 'm',
                                weight: 'medium',
                                'data-test-id': o.OA.concert.CONCERT_CARD_CONTENT_RATING,
                                children: a.contentRating,
                            }),
                        ));
                let p = (0, l.L)(() =>
                    (null == a ? void 0 : a.city)
                        ? (0, r.jsx)(c.HL, {
                              variant: 'span',
                              size: 'm',
                              weight: 'medium',
                              lineClamp: 1,
                              'data-test-id': o.OA.concert.CONCERT_CARD_LOCATION,
                              children: a.city,
                          })
                        : null,
                );
                return (
                    u && p && N.push(x, p),
                    (0, r.jsxs)('div', {
                        className: b().root,
                        id: t,
                        children: [
                            (0, r.jsx)(c.HL, {
                                variant: 'div',
                                size: m,
                                weight: 'medium',
                                className: b().city,
                                lineClamp: 1,
                                'data-test-id': o.OA.concert.CONCERT_CARD_TITLE,
                                children: null == a ? void 0 : a.title,
                            }),
                            (0, r.jsx)('div', { className: b().info, children: N.map((e, t) => (0, n.cloneElement)(e, { key: t })) }),
                            !u && p,
                            i &&
                                (null == a ? void 0 : a.isIdentityExperimentEnabled) &&
                                a.cashbackValuePercent &&
                                (0, r.jsx)(d.m, { className: b().cashback, valuePercent: a.cashbackValuePercent }),
                            i &&
                                !(null == a ? void 0 : a.isIdentityExperimentEnabled) &&
                                (null == a ? void 0 : a.isCashbackExperimentEnabled) &&
                                a.cashbackTitle &&
                                (0, r.jsx)(d.m, { className: b().cashback, title: a.cashbackTitle }),
                        ],
                    })
                );
            });
        },
        52073: (e, t, a) => {
            'use strict';
            a.d(t, { P: () => i });
            var r = {};
            (Object.defineProperty(r, '__esModule', { value: !0 }),
                (r.createRipple = void 0),
                (r.createRipple = function (e, t, a) {
                    let r = null != a ? a : e.currentTarget,
                        i = document.createElement('span'),
                        n = Math.max(r.clientWidth, r.clientHeight),
                        s = n / 2,
                        o = r.getBoundingClientRect(),
                        l = 0 === e.clientX ? Math.round(o.width / 2) : e.clientX - o.left,
                        c = 0 === e.clientY ? Math.round(o.height / 2) : e.clientY - o.top;
                    ((i.style.width = ''.concat(n, 'px')),
                        (i.style.height = ''.concat(n, 'px')),
                        (i.style.left = 0 === e.clientX ? '0px' : ''.concat(l - s, 'px')),
                        (i.style.top = ''.concat(c - s, 'px')),
                        i.classList.add(t));
                    let d = r.getElementsByClassName(t)[0];
                    (d && d.remove(), r.insertBefore(i, r.firstChild));
                }),
                r.__esModule);
            var i = r.createRipple;
        },
        53073: (e, t, a) => {
            'use strict';
            function r() {
                return { appId: '117328825040925' };
            }
            a.d(t, { k: () => r });
        },
        57297: (e, t, a) => {
            'use strict';
            a.d(t, { i: () => n });
            var r = a(35412),
                i = a(83602);
            function n(e) {
                let { ogTitle: t, ogDescription: a, fullUrl: n, locale: s, ogImage: o, siteName: l, ogType: c, customImage: d } = e,
                    u = o ? { url: (0, r.lU)(o, 1e3, !0), width: 1e3, height: 1e3 } : void 0;
                return {
                    title: t,
                    description: a,
                    url: n,
                    ...(c && { type: c }),
                    siteName: l,
                    locale: (s || i.E.getDefaultLocale()).toString().replace('-', '_'),
                    images: u || d,
                };
            }
        },
        58217: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => u });
            var r = a(53548),
                i = a(54020),
                n = a(29993),
                s = a(4086),
                o = a(41928),
                l = a(72288),
                c = a(85587),
                d = a(15253);
            let u = (e) => {
                let {
                        entity: t,
                        entityType: a,
                        getStorageKey: u,
                        callback: b,
                        onAfterHandled: m,
                        onBeforeHandle: N,
                        onReject: x,
                        modalBehavior: p,
                        preventDefaultWhenSafe: _,
                    } = e,
                    {
                        disclaimerModalState: g,
                        modals: { disclaimerModal: h },
                    } = (0, l.g)(),
                    y = (0, r.useRef)(String((0, i.A)())),
                    f = (0, r.useRef)(!1),
                    v = (0, r.useRef)(!1),
                    C = (0, r.useRef)(0),
                    W = (0, r.useRef)(!0),
                    E = (0, o.N)().get(s.U2),
                    A = null == t ? void 0 : t.getDisclaimerEntityRef(a),
                    T = (0, n.c)((e) => {
                        (_ && (null == e || e.preventDefault()), b && b(e), m && m());
                    });
                (0, r.useEffect)(() => {
                    g.isUnsafeDisclaimerConfirmed && g.id === y.current && !f.current && (T(), (f.current = !0));
                }, [g.id, g.isUnsafeDisclaimerConfirmed, T]);
                let R = null == t ? void 0 : t.resolvedModalData,
                    S =
                        g.id === y.current &&
                        g.entityType === (null == A ? void 0 : A.entityType) &&
                        g.entityId === (null == A ? void 0 : A.entityId) &&
                        g.isNeededToLoad &&
                        !!(null == t ? void 0 : t.isLegalRejected);
                return (
                    (0, r.useEffect)(() => {
                        S && R && g.setModalData(R);
                    }, [g, S, R]),
                    (0, r.useEffect)(
                        () => (
                            (W.current = !0),
                            () => {
                                ((W.current = !1), (C.current += 1), (v.current = !1));
                            }
                        ),
                        [
                            t,
                            null == A ? void 0 : A.entityType,
                            null == A ? void 0 : A.entityId,
                            null == t ? void 0 : t.isLegalRejected,
                            null == t ? void 0 : t.isUnsafeLegal,
                        ],
                    ),
                    (0, n.c)(async (e) => {
                        if (v.current) return;
                        ((v.current = !0), (C.current += 1));
                        let r = C.current;
                        try {
                            if ((null == N || N(e), t)) {
                                var i, n, s;
                                let o = t.getDisclaimerEntityRef(a),
                                    l = null != (i = null == u ? void 0 : u(t, o)) ? i : ''.concat(o.entityType, '_').concat(o.entityId),
                                    b = t.isLegalRejected || t.isUnsafeLegal;
                                if (t.isUnsafeLegal) {
                                    let t = E.get(d.c.ExEx);
                                    if (null == t ? void 0 : t.includes(l)) return void T(e);
                                }
                                if (b) {
                                    (null == e || e.preventDefault(),
                                        g.setType(t.isUnsafeLegal ? c.Z.UNSAFE : c.Z.REJECT),
                                        g.setDisclaimerRejectHandler(null != x ? x : null),
                                        g.setId(y.current),
                                        g.setEntityKey(l),
                                        g.setCurrentEntityRef(o.entityType, o.entityId),
                                        g.setShouldHistoryBack(!!(null == p ? void 0 : p.shouldHistoryBack)),
                                        g.setShouldCloseModalOnOutsidePress(null == (n = null == p ? void 0 : p.closeOnOutside) || n),
                                        g.setShouldCloseModalOnEscape(null == (s = null == p ? void 0 : p.closeOnEscape) || s));
                                    let a = await t.getModalDisclaimerData();
                                    if (C.current !== r || !W.current) return;
                                    (g.setModalData(null != a ? a : null), (f.current = !1), h.open());
                                    return;
                                }
                                (_ && (null == e || e.preventDefault()), T(e));
                                return;
                            }
                            (_ && (null == e || e.preventDefault()), T(e));
                        } finally {
                            C.current === r && (v.current = !1);
                        }
                    })
                );
            };
        },
        60266: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => s });
            var r = a(88800);
            a(30282);
            var i = a(11006),
                n = a.n(i);
            let s = (e) => {
                let { children: t } = e;
                return (0, r.jsx)('footer', { className: n().empty });
            };
        },
        62293: (e, t, a) => {
            'use strict';
            a.d(t, { v: () => i });
            var r = a(97956);
            let i = (e) => {
                let { checkExperiment: t, getDisclaimerContent: a, getExplicitContent: i, userRegion: n } = e;
                return 'ru' === n && t(r.z.WebNextFooterDisclaimer, 'on') ? a() : i();
            };
        },
        63512: (e, t, a) => {
            'use strict';
            a.d(t, { G: () => s });
            var r = a(53548),
                i = a(94144),
                n = a(67174);
            let s = (e) => {
                var t;
                let { setDeeplink: a } = null != (t = (0, i.P)()) ? t : {};
                (0, r.useEffect)(() => {
                    if (e) {
                        let { href: t } = (0, n.u)('/artist/:artistId', { params: { artistId: e } });
                        null == a || a(t);
                    }
                    return () => {
                        null == a || a(null);
                    };
                }, [e, a]);
            };
        },
        63793: (e, t, a) => {
            'use strict';
            a.d(t, { T: () => n });
            var r = a(88800),
                i = a(68594);
            let n = (e) => Array.from({ length: e }, (e, t) => (0, r.jsx)(i.W, {}, t));
        },
        65523: (e, t, a) => {
            'use strict';
            a.d(t, { U: () => o });
            var r = a(4086),
                i = a(41928),
                n = a(44084);
            let s = new WeakMap(),
                o = () =>
                    ((e) => {
                        if (e instanceof n.r) return e;
                        let t = s.get(e);
                        if (t) return t;
                        let a = {
                            log: (t, a) => e.info(t, a),
                            trace: (t, a) => e.trace(t, a),
                            debug: (t, a) => e.debug(t, a),
                            info: (t, a) => e.info(t, a),
                            warn: (t, a) => e.warn(t, a),
                            error: (t, a) => e.error(t, a),
                            fatal: (t, a) => e.fatal(t, a),
                            child: (t) => e.child(t),
                        };
                        return (s.set(e, a), a);
                    })((0, i.N)().get(r.Zf));
        },
        68594: (e, t, a) => {
            'use strict';
            a.d(t, { W: () => c });
            var r = a(88800),
                i = a(65724),
                n = a(50987),
                s = a(19994),
                o = a(51806),
                l = a.n(o);
            let c = (e) => {
                let { className: t, isShimmerActive: a } = e,
                    { formatMessage: o } = (0, n.A)();
                return (0, r.jsxs)('div', {
                    'aria-label': o({ id: 'loading-messages.concert-is-loading' }),
                    'aria-live': 'polite',
                    'aria-busy': !0,
                    className: (0, i.$)(l().root, t),
                    children: [
                        (0, r.jsx)(s.W, { className: l().date, radius: 'm', isActive: a }),
                        (0, r.jsxs)('div', {
                            className: l().meta,
                            children: [
                                (0, r.jsx)(s.W, { className: l().title, radius: 's', isActive: a }),
                                (0, r.jsx)(s.W, { className: l().description, radius: 's', isActive: a }),
                            ],
                        }),
                        (0, r.jsx)(s.W, { className: l().action, radius: 'l', isActive: a }),
                    ],
                });
            };
        },
        72542: (e, t, a) => {
            'use strict';
            a.d(t, { Xn: () => n, cy: () => i, pE: () => r });
            let r = {
                    yandex: {
                        regions: ['RU', 'BY', 'KZ', 'UZ', 'KG'],
                        regionLangs: {
                            RU: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                            BY: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                            KZ: { langs: ['kk', 'en', 'ru', 'uz'], defaultLang: 'kk' },
                            UZ: { langs: ['uz', 'en', 'ru', 'kk'], defaultLang: 'uz' },
                            KG: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                        },
                        langs: ['ru', 'en', 'uz', 'kk'],
                        defaultLang: 'ru',
                    },
                    yango: {
                        regions: ['AE', 'BH', 'EG', 'IQ', 'JO', 'KW', 'OM', 'QA', 'SA'],
                        regionLangs: {
                            AE: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            BH: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            EG: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            IQ: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            JO: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            KW: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            OM: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            QA: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            SA: { langs: ['ar', 'en'], defaultLang: 'ar' },
                        },
                        langs: ['en', 'ar'],
                        defaultLang: 'en',
                    },
                },
                i = 'yandex',
                n = 'ru-RU';
        },
        73170: (e, t, a) => {
            'use strict';
            a.d(t, { q: () => c });
            var r,
                i = a(53548),
                n = {
                    5881: (e, t, a) => {
                        function r() {
                            for (var e, t, a = 0, r = ''; a < arguments.length;)
                                (e = arguments[a++]) &&
                                    (t = (function e(t) {
                                        var a,
                                            r,
                                            i = '';
                                        if ('string' == typeof t || 'number' == typeof t) i += t;
                                        else if ('object' == typeof t)
                                            if (Array.isArray(t)) for (a = 0; a < t.length; a++) t[a] && (r = e(t[a])) && (i && (i += ' '), (i += r));
                                            else for (a in t) t[a] && (i && (i += ' '), (i += a));
                                        return i;
                                    })(e)) &&
                                    (r && (r += ' '), (r += t));
                            return r;
                        }
                        (a.r(t), a.d(t, { clsx: () => r, default: () => i }));
                        let i = r;
                    },
                    7319: (e, t, a) => {
                        (a.r(t), a.d(t, { default: () => r }));
                        let r = { root: 'eaYyesBmJL_NbkgoYR1c', focusable: 'uL1dD5rxgI4bPmfyMMe7' };
                    },
                    9097: (e, t) => {
                        var a = Symbol.for('react.transitional.element');
                        function r(e, t, r) {
                            var i = null;
                            if ((void 0 !== r && (i = '' + r), void 0 !== t.key && (i = '' + t.key), 'key' in t))
                                for (var n in ((r = {}), t)) 'key' !== n && (r[n] = t[n]);
                            else r = t;
                            return { $$typeof: a, type: e, key: i, ref: void 0 !== (t = r.ref) ? t : null, props: r };
                        }
                        ((t.Fragment = Symbol.for('react.fragment')), (t.jsx = r), (t.jsxs = r));
                    },
                    4377: (e, t, a) => {
                        e.exports = a(9097);
                    },
                    5531: function (e, t, a) {
                        var r =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.SROnly = void 0));
                        let i = a(4377),
                            n = a(5881),
                            s = a(810),
                            o = r(a(7319));
                        t.SROnly = (e) => {
                            let { className: t, focusable: a, children: r, ...l } = e,
                                c = (0, n.clsx)(o.default.root, { [o.default.focusable]: a }, t);
                            return (0, s.isValidElement)(r)
                                ? (0, s.cloneElement)(r, { ...l, className: (0, n.clsx)(c, r.props.className) })
                                : (0, i.jsx)('span', { className: c, ...l, children: r });
                        };
                    },
                    810: (e) => {
                        e.exports = r || (r = a.t(i, 2));
                    },
                },
                s = {};
            function o(e) {
                var t = s[e];
                if (void 0 !== t) return t.exports;
                var a = (s[e] = { exports: {} });
                return (n[e].call(a.exports, a, a.exports, o), a.exports);
            }
            ((o.d = (e, t) => {
                for (var a in t) o.o(t, a) && !o.o(e, a) && Object.defineProperty(e, a, { enumerable: !0, get: t[a] });
            }),
                (o.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
                (o.r = (e) => {
                    ('undefined' != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
                        Object.defineProperty(e, '__esModule', { value: !0 }));
                }));
            var l = {};
            (() => {
                (Object.defineProperty(l, '__esModule', { value: !0 }), (l.SROnly = void 0));
                var e = o(5531);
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
        74250: (e, t, a) => {
            'use strict';
            a.d(t, { d: () => u });
            var r = a(88800),
                i = a(65724),
                n = a(50987),
                s = a(17392),
                o = a(29504),
                l = a(32414),
                c = a(22989),
                d = a.n(c);
            let u = (e) => {
                let { datetime: t, className: a, monthClassName: c, dayClassName: u, weekdayClassName: b, withWeekday: m = !0, ...N } = e,
                    { formatDate: x } = (0, n.A)(),
                    p = ((e) => {
                        let { formatMessage: t } = (0, n.A)(),
                            a = {
                                0: t({ id: 'calendar.january-short' }),
                                1: t({ id: 'calendar.february-short' }),
                                2: t({ id: 'calendar.march-short' }),
                                3: t({ id: 'calendar.april-short' }),
                                4: t({ id: 'calendar.may-short' }),
                                5: t({ id: 'calendar.june-short' }),
                                6: t({ id: 'calendar.july-short' }),
                                7: t({ id: 'calendar.august-short' }),
                                8: t({ id: 'calendar.september-short' }),
                                9: t({ id: 'calendar.october-short' }),
                                10: t({ id: 'calendar.november-short' }),
                                11: t({ id: 'calendar.december-short' }),
                            };
                        if (e) return a[new Date(e).getMonth()];
                    })(t);
                return (0, r.jsxs)('div', {
                    className: (0, i.$)(d().root, a),
                    'aria-label': x(t, (0, l.s)()),
                    ...N,
                    'data-test-id': s.OA.concert.CONCERT_DATE,
                    children: [
                        (0, r.jsx)(o.HL, {
                            variant: 'div',
                            size: 'xs',
                            weight: 'bold',
                            className: (0, i.$)(d().month, c),
                            'data-test-id': s.OA.concert.CONCERT_DATE_MONTH,
                            children: p,
                        }),
                        (0, r.jsx)(o.HL, {
                            variant: 'div',
                            className: (0, i.$)(d().day, u),
                            'data-test-id': s.OA.concert.CONCERT_DATE_DAY,
                            children: x(t, { day: 'numeric' }),
                        }),
                        m &&
                            (0, r.jsx)(o.HL, {
                                variant: 'div',
                                size: 'xs',
                                weight: 'bold',
                                className: (0, i.$)(d().weekday, b),
                                'data-test-id': s.OA.concert.CONCERT_DATE_WEEKDAY,
                                children: x(t, { weekday: 'short' }),
                            }),
                    ],
                });
            };
        },
        76484: (e, t, a) => {
            'use strict';
            a.d(t, { Y: () => n });
            var r = a(50987),
                i = a(29993);
            let n = () => {
                let { formatMessage: e, formatNumber: t } = (0, r.A)();
                return (0, i.c)((a) => {
                    var r, i;
                    return (null == (r = a.price) ? void 0 : r.value)
                        ? e(
                              { id: 'payment.min-price' },
                              { value: t(a.price.value, { style: 'currency', currency: null == (i = a.price) ? void 0 : i.currency, maximumFractionDigits: 0 }) },
                          )
                        : e({ id: 'payment.buy' });
                });
            };
        },
        77863: (e, t, a) => {
            'use strict';
            a.d(t, { W: () => r });
            var r = (function (e) {
                return ((e.APP = 'app'), (e.SUMMARY_LARGE_IMAGE = 'summary_large_image'), e);
            })({});
        },
        78275: (e, t, a) => {
            'use strict';
            a.d(t, { e: () => l });
            var r,
                i = a(53548),
                n = {
                    810: (e) => {
                        e.exports = r || (r = a.t(i, 2));
                    },
                },
                s = {},
                o = {};
            ((() => {
                (Object.defineProperty(o, '__esModule', { value: !0 }), (o.useToggle = void 0));
                let e = (function e(t) {
                    var a = s[t];
                    if (void 0 !== a) return a.exports;
                    var r = (s[t] = { exports: {} });
                    return (n[t](r, r.exports, e), r.exports);
                })(810);
                o.useToggle = (t) => {
                    let [a, r] = (0, e.useState)(t);
                    (0, e.useEffect)(() => {
                        r(t);
                    }, [t]);
                    let i = (0, e.useCallback)(() => {
                            r((e) => !e);
                        }, []),
                        n = (0, e.useCallback)(() => {
                            r(!0);
                        }, []),
                        s = (0, e.useCallback)(() => {
                            r(!1);
                        }, []);
                    return { state: a, toggle: i, setState: r, toggleTrue: n, toggleFalse: s };
                };
            })(),
                o.__esModule);
            var l = o.useToggle;
        },
        78940: (e, t, a) => {
            'use strict';
            (a.d(t, { Z: () => l }), a(30282));
            var r = a(58390),
                i = a(29993),
                n = a(67174),
                s = a(15947),
                o = a(97261);
            let l = (e) => {
                let t = (0, r.useRouter)(),
                    { href: a, target: l } = (0, n.u)(e);
                return (0, i.c)((e) => {
                    let r = (0, s.U)(a, window.location.href, l);
                    if (!r) {
                        null == e || e.preventDefault();
                        return;
                    }
                    (null != e && e.metaKey) ||
                        (null != e && e.ctrlKey) ||
                        (null != e && e.shiftKey) ||
                        (r.type === o.I.EXTERNAL || r.type === o.I.DEEPLINK
                            ? ((e) => {
                                  let { target: t, rel: a } = (0, n.u)(e, { options: { isExternalLink: !0 } });
                                  window.open(e, t, a);
                              })(r.href)
                            : t.push(r.href));
                });
            };
        },
        79070: (e, t, a) => {
            'use strict';
            a.d(t, { L: () => i });
            var r = {};
            (Object.defineProperty(r, '__esModule', { value: !0 }), (r.useReturnValue = void 0), (r.useReturnValue = (e) => e()), r.__esModule);
            var i = r.useReturnValue;
        },
        81685: (e, t, a) => {
            'use strict';
            a.d(t, { E: () => i });
            var r = a(29201);
            let i = (e) => {
                var t, a;
                return e
                    ? {
                          id: Number(e.id),
                          decomposed:
                              (null == (t = e.decomposed)
                                  ? void 0
                                  : t.map((e) => {
                                        var t;
                                        return {
                                            id: e.id,
                                            name: e.name,
                                            various: e.various || !1,
                                            composer: e.isComposer || !1,
                                            item: e.separator,
                                            available: null == (t = e.isAvailable) || t,
                                            disclaimers: (0, r.H)(e.disclaimers),
                                        };
                                    })) || [],
                          name: e.name,
                          cover: { uri: e.coverUri || '' },
                          various: e.various || !1,
                          contentRestrictions: { available: null == (a = e.isAvailable) || a, disclaimers: (0, r.H)(e.disclaimers) },
                      }
                    : { id: 0, name: '', various: !1, decomposed: [], contentRestrictions: { available: !1, disclaimers: [] } };
            };
        },
        83418: (e, t, a) => {
            'use strict';
            function r(e) {
                let { host: t, url: a } = e;
                return a || (t ? 'https://'.concat(t, '/meta/home.png') : '');
            }
            a.d(t, { v: () => r });
        },
        83602: (e, t, a) => {
            'use strict';
            a.d(t, { E: () => u });
            var r = a(9519),
                i = a(72542),
                n = a(21424),
                s = a(4653);
            let o = (e) => s.U.parseAcceptLanguage(null != e ? e : void 0);
            var l = a(1220);
            let c = (e) => {
                var t;
                return null != (t = { ru: l.$.RU, en: l.$.EN, uz: l.$.UZ, kk: l.$.KK }[e]) ? t : l.$.RU;
            };
            var d = a(95330);
            class u {
                static getDefaultLocale() {
                    return new Intl.Locale(i.Xn);
                }
                getLocale() {
                    let e;
                    try {
                        e = new Intl.Locale(this.serverDetectedLocale).region;
                    } catch (t) {
                        e = u.getDefaultLocale().region;
                    }
                    return new Intl.Locale(this.language, { region: e });
                }
                getDefaultLanguage() {
                    return c((0, n.k)(this.config, this.config.defaultLang));
                }
                getLanguage() {
                    return c((0, n.k)(this.config, this.language));
                }
                setLanguage(e) {
                    var t, a, r;
                    let i = (0, n.k)(this.config, e);
                    i !== (null == (t = this.storage) ? void 0 : t.get()) &&
                        (null == (a = this.storage) || a.set(i), null == (r = this.changeLanguageHandler) || r.onChangeLanguage(i));
                }
                getDictionary() {
                    if (!this.dictionary)
                        throw Error(
                            '\n                There is no downloaded CompiledTranslations!\n                I18NStorage.loadDictionary() must be called.\n            ',
                        );
                    return this.dictionary;
                }
                getAvailableLanguages() {
                    return this.config.langs.map((e) => c((0, n.k)(this.config, e)));
                }
                async loadDictionary() {
                    let e = (0, n.k)(this.config, this.language);
                    try {
                        this.dictionary = await (0, d.M)(e);
                    } catch (t) {
                        (t instanceof Error && this.logger.error(t, { language: e }), (this.dictionary = {}));
                    }
                    return this.dictionary;
                }
                constructor({ serverDetectedLocale: e, isBuildTypeDesktop: t, storage: a, changeLanguageHandler: l, logger: c }) {
                    let d;
                    if (
                        ((0, r._)(this, 'language', void 0),
                        (0, r._)(this, 'storage', void 0),
                        (0, r._)(this, 'dictionary', void 0),
                        (0, r._)(this, 'config', void 0),
                        (0, r._)(this, 'logger', void 0),
                        (0, r._)(this, 'changeLanguageHandler', void 0),
                        (0, r._)(this, 'serverDetectedLocale', void 0),
                        (this.storage = a),
                        (this.logger = c),
                        (this.changeLanguageHandler = l),
                        (this.serverDetectedLocale = e),
                        (this.config = i.pE[i.cy]),
                        t)
                    ) {
                        if ('undefined' != typeof navigator) {
                            var u;
                            let e;
                            d = ((e = this.config), new s.U({ brandConfig: e, enableWideLanguageSelectWithBrandLangs: !0 })).getLang({
                                cookieLang: (null == (u = this.storage) ? void 0 : u.get()) || void 0,
                                acceptLangs: o(navigator.languages.join()),
                            });
                        }
                    } else [d] = o(e) || [];
                    this.language = (0, n.k)(this.config, d);
                }
            }
        },
        85587: (e, t, a) => {
            'use strict';
            a.d(t, { Z: () => r, n: () => i });
            var r = (function (e) {
                    return ((e.REJECT = 'REJECT'), (e.UNSAFE = 'UNSAFE'), e);
                })({}),
                i = (function (e) {
                    return ((e.ALBUM = 'album'), (e.PODCAST = 'podcast'), (e.AUDIOBOOK = 'audiobook'), (e.ARTIST = 'artist'), (e.TRACK = 'track'), (e.CLIP = 'clip'), e);
                })({});
        },
        86790: (e, t, a) => {
            'use strict';
            a.d(t, { w: () => E });
            var r = a(88800),
                i = a(65724),
                n = a(84961),
                s = a(50987),
                o = a(30282),
                l = a(94144),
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
            let d = (e, t, a) => {
                    switch (e) {
                        case c.YANDEX:
                            if ('ru' === t) return 'https://ya.ru';
                            return;
                        case c.YANDEX_PROJECTS:
                            return 'https://yandex.'.concat(t, '/all?lang=').concat(a);
                        case c.COPYRIGHT_HOLDER:
                            return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(a);
                        case c.AGREEMENT:
                            return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(a);
                        case c.RECOMMENDATION_RULES:
                            return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                        case c.HELP:
                            return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(a);
                        case c.PRIVACY_POLICY:
                            return 'https://yandex.'.concat(t, '/legal/confidential/').concat(a);
                    }
                },
                u = (e) => {
                    let { formatMessage: t, language: a, tld: r, year: i } = e;
                    return {
                        year: i,
                        yandexMusic: { id: c.YANDEX, title: t({ id: 'footer.yandex-music' }), url: d(c.YANDEX, r, a) },
                        yandexProjects: { id: c.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: d(c.YANDEX_PROJECTS, r, a) },
                    };
                };
            var b = a(62293),
                m = a(99839);
            let N = (e) => e(new Date(), (0, m.m)());
            var x = a(51611),
                p = a(72288),
                _ = a(11006),
                g = a.n(_),
                h = a(17392),
                y = a(29504),
                f = a(91292);
            let v = (e) => {
                    let { className: t, data: a } = e;
                    return (0, r.jsxs)('div', {
                        className: (0, i.$)(g().copyrights, t),
                        'data-test-id': h.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, r.jsxs)(y.HL, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: g().text,
                                children: [
                                    '\xa9 ',
                                    a.year,
                                    ' \xa0',
                                    (0, r.jsx)(f.N, {
                                        target: '_blank',
                                        href: a.yandexMusic.url,
                                        className: (0, i.$)(g().copyrightLink, g().yandexMusicLink),
                                        'data-test-id': h.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: a.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, r.jsx)(y.HL, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, r.jsx)(f.N, {
                                target: '_blank',
                                href: a.yandexProjects.url,
                                className: g().copyrightLink,
                                'data-test-id': h.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: a.yandexProjects.title,
                            }),
                        ],
                    });
                },
                C = (e) => {
                    let { disclaimer: t, links: a } = e;
                    return (0, r.jsxs)('div', {
                        className: g().links,
                        children: [
                            (0, r.jsx)('ol', {
                                className: g().list,
                                'data-test-id': h.S7.FOOTER_LINKS_LIST,
                                children: a.map((e) => {
                                    let { id: t, title: a, url: i } = e;
                                    return (0, r.jsx)(
                                        'li',
                                        {
                                            className: g().item,
                                            children: (0, r.jsx)(f.N, { target: '_blank', href: i, className: g().link, 'data-test-id': h.S7.FOOTER_LINK, children: a }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, r.jsx)(y.HL, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: g().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': h.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                W = (e) => {
                    let { className: t, data: a } = e;
                    return (0, r.jsxs)('footer', {
                        className: (0, i.$)(g().root, g().important, t),
                        'data-test-id': h.S7.FOOTER,
                        children: [(0, r.jsx)(C, { links: a.links, disclaimer: a.disclaimer }), (0, r.jsx)(v, { data: a.copyrights })],
                    });
                };
            (0, n.PA)((e) => {
                let { className: t } = e,
                    { location: a } = (0, p.g)(),
                    { formatDate: i, formatMessage: n } = (0, s.A)(),
                    { language: o } = (0, x.h)(),
                    l = u({ formatMessage: n, language: o, tld: a.tld, year: N(i) });
                return (0, r.jsx)(v, { className: t, data: l });
            });
            let E = (0, n.PA)((e) => {
                var t;
                let { className: a } = e,
                    { experiments: n, location: m, user: _ } = (0, p.g)(),
                    { formatDate: h, formatMessage: y } = (0, s.A)(),
                    { isEnabled: f } = null != (t = (0, l.P)()) ? t : {},
                    { language: v } = (0, x.h)(),
                    C = ((e) => {
                        let { checkExperiment: t, formatMessage: a, isWebApplication: r, language: i, tld: n, userRegion: s, year: o } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: a, tld: r, language: i, userRegion: n } = e,
                                    s = { id: c.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: d(c.COPYRIGHT_HOLDER, r, i) },
                                    o = { id: c.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: d(c.PRIVACY_POLICY, r, i) },
                                    l = { id: c.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: d(c.AGREEMENT, r, i) },
                                    u = { id: c.RECOMMENDATION_RULES, title: t({ id: 'footer.links-recommendation-rules' }), url: d(c.RECOMMENDATION_RULES, r, i) },
                                    b = { id: c.HELP, title: t({ id: 'footer.links-help' }), url: d(c.HELP, r, i) },
                                    m = [s, l, u];
                                return (a && 'ru' === n && m.push(o), m.push(b), m);
                            })({ formatMessage: a, isWebApplication: r, language: i, tld: n, userRegion: s }),
                            disclaimer: (0, b.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => a({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => a({ id: 'footer.explicit-content' }),
                                userRegion: s,
                            }),
                            copyrights: u({ formatMessage: a, language: i, tld: n, year: o }),
                        };
                    })({
                        checkExperiment: (e, t) => n.checkExperiment(e, t),
                        formatMessage: y,
                        isWebApplication: o.$3,
                        tld: m.tld,
                        language: v,
                        userRegion: _.account.data.userSessionRegionIso,
                        year: N(h),
                    });
                return (0, r.jsx)(W, { className: (0, i.$)({ [g().root_withOffsetForDeeplink]: f }, a), data: C });
            });
        },
        91241: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => r });
            let r = 'ru';
        },
        91959: (e, t, a) => {
            'use strict';
            a.d(t, { S: () => i });
            var r = a(58217);
            let i = (e) => {
                let { artist: t, callback: a, shouldHistoryBack: i } = e;
                return (0, r.l)({ entity: t, callback: a, modalBehavior: void 0 === i ? void 0 : { shouldHistoryBack: i }, preventDefaultWhenSafe: !0 });
            };
        },
        94144: (e, t, a) => {
            'use strict';
            a.d(t, { H: () => i, P: () => n });
            var r = a(53548);
            let i = (0, r.createContext)(null),
                n = () => (0, r.useContext)(i);
        },
        95330: (e, t, a) => {
            'use strict';
            a.d(t, { M: () => c, X: () => l });
            var r = a(39499),
                i = a(72542);
            let n = async (e) => e.then((e) => e.default),
                s = i.pE[i.cy],
                o = s.langs.reduce((e, t) => (e.set(t, async () => n(a(12526)('./'.concat(t, '.json')))), e), new Map()),
                l = s.langs.reduce((e, t) => (e.set(t, async () => n(a(46646)('./'.concat(t, '.json')))), e), new Map()),
                c = async function (e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : o,
                        a = t.get(e),
                        i = t.get('ru');
                    if (a) return a();
                    if (i) return i();
                    throw new r.t('No translations for '.concat(e, ' or ru languages'));
                };
        },
        95960: (e) => {
            e.exports = {
                root: 'ConcertMeta_root__CkKU3',
                city: 'ConcertMeta_city__ngDq2',
                info: 'ConcertMeta_info__czKlU',
                time: 'ConcertMeta_time__gX09u',
                cashback: 'ConcertMeta_cashback__fkZfk',
                meta: 'ConcertMeta_meta__GteL_',
                title: 'ConcertMeta_title__cqonb',
                location: 'ConcertMeta_location__HuUgv',
                rating: 'ConcertMeta_rating__P4Ana',
                separator: 'ConcertMeta_separator__BcJsF',
            };
        },
        97261: (e, t, a) => {
            'use strict';
            a.d(t, { I: () => r });
            var r = (function (e) {
                return ((e.INTERNAL = 'internal'), (e.EXTERNAL = 'external'), (e.DEEPLINK = 'deeplink'), e);
            })({});
        },
        97956: (e, t, a) => {
            'use strict';
            a.d(t, { z: () => r });
            var r = (function (e) {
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
        98427: (e, t, a) => {
            'use strict';
            a.d(t, { b: () => r });
            var r = (function (e) {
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
        98774: (e, t, a) => {
            'use strict';
            a.d(t, { G: () => n });
            var r = a(51724),
                i = a(20775);
            let n = (e) => {
                let { available: t, disclaimers: a } = (0, r.f)(e);
                return (0, i.x)(t, a) ? { index: !1, follow: !0 } : void 0;
            };
        },
        99839: (e, t, a) => {
            'use strict';
            a.d(t, { m: () => r });
            let r = () => ({ year: 'numeric' });
        },
    },
    (e) => {
        (e.O(
            0,
            [9904, 8546, 2344, 6706, 4771, 2662, 6904, 2112, 987, 4261, 9347, 646, 8283, 2837, 9202, 6813, 4732, 9087, 1598, 6719, 900, 2470, 1372, 763, 2670, 7358],
            () => e((e.s = 22015)),
        ),
            (_N_E = e.O()));
    },
]);

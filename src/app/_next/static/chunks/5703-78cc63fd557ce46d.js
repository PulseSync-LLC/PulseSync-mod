(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [819, 5703],
    {
        324: (e, t, n) => {
            'use strict';
            n.d(t, { X: () => r });
            var a = n(28166);
            function r(e) {
                return {
                    ios: { app_name: e.appName, app_store_id: '520797969', url: ''.concat(a.Lz, '/').concat(e.additional.url) },
                    web: { url: e.additional.fullUrl },
                };
            }
        },
        2218: (e, t, n) => {
            'use strict';
            n.d(t, { H: () => i });
            var a = n(28166),
                r = n(77863);
            let l = '@yandexmusic';
            function i(e) {
                return e.cardType === r.W.SUMMARY_LARGE_IMAGE
                    ? { card: r.W.SUMMARY_LARGE_IMAGE, site: l, title: e.title, description: e.description }
                    : {
                          card: r.W.APP,
                          site: l,
                          title: e.title,
                          app: { id: { iphone: '520797969' }, name: e.appName, url: { iphone: ''.concat(a.Lz, '/').concat(e.url) } },
                      };
            }
        },
        3017: (e, t, n) => {
            var a = { './en.json': [28606, 8606], './kk.json': [29687, 9687], './ru.json': [66400, 6400], './uz.json': [39002, 9002] };
            function r(e) {
                if (!n.o(a, e))
                    return Promise.resolve().then(() => {
                        var t = Error("Cannot find module '" + e + "'");
                        throw ((t.code = 'MODULE_NOT_FOUND'), t);
                    });
                var t = a[e],
                    r = t[0];
                return n.e(t[1]).then(() => n.t(r, 19));
            }
            ((r.keys = () => Object.keys(a)), (r.id = 3017), (e.exports = r));
        },
        3150: (e, t, n) => {
            'use strict';
            n.d(t, { j: () => a });
            var a = (function (e) {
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
        4370: (e, t, n) => {
            'use strict';
            n.d(t, { Z: () => r });
            var a = n(67174);
            let r = {
                main: (0, a.u)('/'),
                chart: (0, a.u)('/chart'),
                chartPodcasts: (0, a.u)('/chart/podcasts'),
                collection: (0, a.u)('/collection'),
                collectionAlbums: (0, a.u)('/collection/albums'),
                collectionArtists: (0, a.u)('/collection/artists'),
                collectionClips: (0, a.u)('/collection/clips'),
                collectionDislikes: (0, a.u)('/collection/dislikes'),
                collectionKids: (0, a.u)('/collection/kids'),
                collectionKidsAlbums: (0, a.u)('/collection/kids/albums'),
                collectionKidsPlaylists: (0, a.u)('/collection/kids/playlists'),
                collectionKidsTracks: (0, a.u)('/collection/kids/tracks'),
                collectionNonMusic: (0, a.u)('/collection/non-music'),
                collectionNonMusicLiked: (0, a.u)('/collection/non-music/liked'),
                collectionVibeRooms: (0, a.u)('/collection/multivibes'),
                collectionVibes: (0, a.u)('/collection/vibes'),
                collectionPlaylists: (0, a.u)('/collection/playlists'),
                collectionPlaylistsCreated: (0, a.u)('/collection/playlists/created'),
                collectionPlaylistsLiked: (0, a.u)('/collection/playlists/liked'),
                collectionShelf: (0, a.u)('/collection/shelf'),
                collectionShelfLiked: (0, a.u)('/collection/shelf/liked'),
                collectionShelfNewEpisodes: (0, a.u)('/collection/shelf/new-episodes'),
                collectionShelfRecentlyPlayed: (0, a.u)('/collection/shelf/recently-played'),
                concerts: (0, a.u)('/concerts'),
                kids: (0, a.u)('/kids'),
                mixes: (0, a.u)('/mixes'),
                musicHistory: (0, a.u)('/music-history'),
                muzmarket: (0, a.u)('/muzmarket'),
                mymusic: (0, a.u)('/mymusic'),
                mymusicDownloadsTracks: (0, a.u)('/mymusic/downloads/tracks'),
                multivibe: (0, a.u)('/multivibe'),
                nonMusic: (0, a.u)('/non-music'),
                pay: (0, a.u)('/pay'),
                userSlides: (0, a.u)('/slides/user'),
                search: (0, a.u)('/search'),
                searchHistory: (0, a.u)('/search/history'),
                settings: (0, a.u)('/settings'),
                video: (0, a.u)('/video'),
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
        14847: (e, t, n) => {
            'use strict';
            n.d(t, { SomethingWentWrong: () => b });
            var a = n(88800),
                r = n(65724),
                l = n(84961),
                i = n(53548),
                s = n(74648);
            n(30282);
            var o = n(80822),
                c = n(78126),
                u = n(17533),
                d = n(37848),
                g = n(31006),
                p = n(19696),
                h = n(97674),
                m = n(24767),
                _ = n(44230),
                y = n(4370),
                f = n(72288),
                E = n(97956),
                x = n(16689),
                A = n(74402),
                v = n(78940);
            let L = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var S = n(96856),
                T = n.n(S);
            let w = (0, l.PA)((e) => {
                let { className: t, withBackwardControl: n = !0, onBack: l } = e,
                    { slam: i } = (0, f.g)(),
                    { contentRef: o } = (0, _.g)(),
                    c = (0, v.Z)(y.Z.mymusicDownloadsTracks.href);
                return (0, a.jsxs)('div', {
                    className: (0, r.$)(T().root, t),
                    children: [
                        n &&
                            (0, a.jsx)(x.L, {
                                withBackwardFallback: '/',
                                className: (0, r.$)(T().navigation, { [T().navigation_desktop]: !o }),
                                withForwardControl: !1,
                                onBackwardClick: l,
                            }),
                        (0, a.jsxs)('div', {
                            className: (0, r.$)(T().content, { [T().content_shrink]: !n }),
                            children: [
                                (0, a.jsx)(A._, { className: T().image, src: L.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, a.jsxs)('div', {
                                    className: T().message,
                                    children: [
                                        (0, a.jsx)(h.t, {
                                            className: T().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, a.jsx)(s.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, a.jsx)(m.t, {
                                            className: T().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, a.jsx)(s.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                i.hasDownloadedTracks &&
                                    (0, a.jsx)(g.t, {
                                        className: T().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, a.jsx)(m.t, {
                                            className: T().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, a.jsx)(s.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var k = n(9184),
                P = n.n(k);
            let N = (0, l.PA)((e) => {
                    let { className: t, withBackwardControl: n = !0, onBack: l } = e,
                        d = (0, i.useContext)(f.P),
                        { contentRef: A } = (0, _.g)(),
                        v = null == d ? void 0 : d.experiments.checkExperiment(E.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let L = (0, u.I)(),
                        S = (0, i.useCallback)(() => {
                            (L({
                                actionType: o.ActionType.Refresh,
                                userInteractionType: o.UserInteractionType.Tap,
                                entityType: o.EntityTypes.Error,
                                entityId: o.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = y.Z.main.href));
                        }, [L]);
                    return v
                        ? (0, a.jsx)(w, { className: t, withBackwardControl: n, onBack: l })
                        : (0, a.jsxs)('div', {
                              className: (0, r.$)(P().root, t),
                              children: [
                                  n &&
                                      (0, a.jsx)(x.L, {
                                          withBackwardFallback: '/',
                                          className: (0, r.$)(P().navigation, { [P().navigation_desktop]: !A }),
                                          withForwardControl: !1,
                                          onBackwardClick: l,
                                      }),
                                  (0, a.jsxs)('div', {
                                      className: (0, r.$)(P().content, { [P().content_shrink]: !n }),
                                      children: [
                                          (0, a.jsx)(p.t, { className: P().icon, variant: 'attention', size: 'xxl' }),
                                          (0, a.jsx)(h.t, {
                                              className: (0, r.$)(P().title, P().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, a.jsx)(s.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, a.jsxs)(m.t, {
                                              className: (0, r.$)(P().text, P().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, a.jsx)(s.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, a.jsx)(g.t, {
                                              onClick: S,
                                              className: P().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, a.jsxs)(m.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, a.jsx)(s.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                b = (e) =>
                    (0, a.jsx)(d.a, {
                        pageId: o.AppScreen.ErrorScreen,
                        pageStyle: o.PageStyles.Fullscreen,
                        pagePlacement: o.PagePlacements.Fullscreen,
                        mainObjectType: o.DomainObjectType.NonApplicable,
                        mainObjectId: o.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, a.jsx)(N, { ...e }),
                    });
            b.displayName = 'SomethingWentWrong';
        },
        16818: (e, t, n) => {
            'use strict';
            n.d(t, { Y: () => o });
            var a = n(53647),
                r = n(4086),
                l = n(41928),
                i = n(65523),
                s = n(57448);
            let o = () => {
                let e = (0, l.N)(),
                    t = e.get(r.oo),
                    n = e.get(r.QG),
                    o = e.get(r.uM),
                    c = e.get(r.ff),
                    u = e.get(r.V4),
                    d = e.get(r.P0),
                    g = (0, s.f)(),
                    p = (0, i.U)(),
                    h = (0, l.N)().get(r.TK),
                    m = e.get(r.ni),
                    _ = e.get(r.RD),
                    y = new a.si(),
                    f = new a.fW();
                return {
                    ...g,
                    acqOffers: o,
                    disclaimerDictionary: c,
                    logger: p,
                    modelActionsLogger: h,
                    localStorage: y,
                    sessionStorage: f,
                    containerStorage: t,
                    authorization: n,
                    config: u,
                    clientSafeConfig: d,
                    landingSdk: m,
                    tagSandbox: _,
                };
            };
        },
        21424: (e, t, n) => {
            'use strict';
            n.d(t, { k: () => a });
            let a = (e, t) => (e.langs.includes(t) ? t : e.defaultLang);
        },
        21438: (e, t, n) => {
            'use strict';
            n.d(t, { L: () => r });
            let a = /^(0|[1-9]\d*)$/;
            function r(e) {
                return void 0 !== e && !(e.length > 40) && a.test(e);
            }
        },
        30144: (e, t, n) => {
            'use strict';
            n.d(t, { C: () => h });
            var a = n(53548),
                r = n(58390),
                l = n(51611),
                i = n(65523);
            let s = {
                other: {
                    'apple-mobile-web-app-capable': 'yes',
                    'apple-mobile-web-app-status-bar-style': 'black',
                    'apple-mobile-web-app-title': 'Яндекс Музыка',
                    robots: 'noyaca',
                },
            };
            var o = n(46511);
            async function c() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : { fullUrl: null, locale: null, url: null, tld: 'net', host: 'music.yandex.ru' },
                    t = await (0, o.W)(e.locale);
                return {
                    ...s,
                    title: t({ id: 'metadata.yandex-music-default-title' }),
                    description: t({ id: 'metadata.yandex-music-default-description' }),
                    alternates: { canonical: e.canonical },
                };
            }
            var u = n(88349),
                d = n(91241);
            let g = (e, t) => {
                    let n = window.document.querySelector('meta['.concat(e, '="').concat(t, '"]'));
                    if (n) return n;
                    let a = window.document.createElement('meta');
                    return (a.setAttribute(e, t), a);
                },
                p = (e) => {
                    let { title: t, description: n, openGraph: a } = e;
                    if (('string' == typeof t && (window.document.title = t), 'string' == typeof n)) {
                        let e = g('name', 'description');
                        (e.setAttribute('content', n), window.document.head.appendChild(e));
                    }
                    let r = '';
                    if (a) {
                        let e = 'string' == typeof a.title ? a.title : '',
                            t = 'string' == typeof a.description ? a.description : '',
                            n = Array.isArray(a.images) ? a.images[0] : null;
                        r = n && 'object' == typeof n && 'url' in n ? String(n.url) : '';
                        let l = g('property', 'og:title'),
                            i = g('property', 'og:description'),
                            s = g('property', 'og:image');
                        (l.setAttribute('content', e),
                            i.setAttribute('content', t),
                            s.setAttribute('content', r),
                            window.document.head.appendChild(l),
                            window.document.head.appendChild(i),
                            window.document.head.appendChild(s));
                    }
                },
                h = (e) => {
                    let { language: t } = (0, l.h)(),
                        n = (0, i.U)(),
                        s = (0, r.usePathname)(),
                        o = (0, r.useSearchParams)().toString();
                    (0, a.useEffect)(() => {
                        if (!e) return;
                        let a = !0,
                            r = ((e, t) => ({ fullUrl: e.href, locale: new Intl.Locale(t), url: e.pathname, tld: (0, u.f)(e.host) || d.l, host: e.host }))(
                                window.location,
                                t,
                            ),
                            l = window.location.pathname + window.location.search,
                            i = () => a && l === window.location.pathname + window.location.search;
                        return (
                            (async () => {
                                try {
                                    let t = await e(r);
                                    if (!i() || !t) return;
                                    let n = 'string' == typeof t.title && t.title.trim() ? t.title : (await c(r)).title;
                                    i() && p({ ...t, title: n });
                                } catch (e) {
                                    if (!i()) return;
                                    n.error('[ClientMetadata] Failed to update metadata', { error: e });
                                    try {
                                        let e = await c(r);
                                        i() && p(e);
                                    } catch (e) {
                                        i() && n.error('[ClientMetadata] Failed to load fallback metadata', { error: e });
                                    }
                                }
                            })(),
                            () => {
                                a = !1;
                            }
                        );
                    }, [e, t, n, s, o]);
                };
        },
        34961: (e, t, n) => {
            'use strict';
            n.d(t, { W: () => _, s: () => y });
            var a = n(88800),
                r = n(84961),
                l = n(58390),
                i = n(53548),
                s = n(33580),
                o = n(39499),
                c = n(89108),
                u = n(70003),
                d = n(72288),
                g = n(16818);
            (0, r.eO)(!1);
            let p = (0, i.createContext)(null),
                h = (e) => {
                    let { children: t, store: n, storeKey: r } = e,
                        l = (0, i.useMemo)(() => ({ store: n, storeKey: r }), [n, r]);
                    return (0, a.jsx)(p.Provider, { value: l, children: t });
                },
                m = (e) => {
                    let { nonce: t, patchKey: n, patchesRef: r } = e;
                    return (
                        (0, l.useServerInsertedHTML)(() => {
                            let e = r.current;
                            return ((r.current = []), 0 === e.length)
                                ? null
                                : (0, a.jsx)('script', {
                                      'data-csp-hash': !0,
                                      dangerouslySetInnerHTML: {
                                          __html: ((e, t) =>
                                              "\n        window.__PAGE_STATE_PATCHES__ = window.__PAGE_STATE_PATCHES__ || {};\n        window.__PAGE_STATE_PATCHES__['"
                                                  .concat(e, "'] =\n            window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'] || [];\n        window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'].push(")
                                                  .concat((0, s.Gr)(t), ");\n        window.dispatchEvent(new Event('")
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
                            let a = null != (t = null == (e = window.__PAGE_STATE_PATCHES__) ? void 0 : e[n]) ? t : [];
                            return (window.__PAGE_STATE_PATCHES__ && delete window.__PAGE_STATE_PATCHES__[n], a);
                        };
                    return {
                        pageStoreProvider: (e) => {
                            let { children: l, nonce: i } = e,
                                s = (0, g.Y)(),
                                o = (0, d.g)(),
                                { store: p, patchesRef: _ } = (0, u.m)({
                                    createStore: () => t({ ...s, rootStore: o }),
                                    getPendingPatchBatches: r,
                                    patchesUpdatedEventName: c.O,
                                });
                            return (0, a.jsxs)(a.Fragment, {
                                children: [(0, a.jsx)(m, { nonce: i, patchKey: n, patchesRef: _ }), (0, a.jsx)(h, { store: p, storeKey: n, children: l })],
                            });
                        },
                    };
                };
            function y(e) {
                let { throwOnAbsence: t = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    n = (0, i.useContext)(p);
                if (!n || n.storeKey !== e) {
                    var a;
                    if (!t) return null;
                    throw new o.t('Page store context is missing or has unexpected key', {
                        code: 'E_CONTEXT_PAGE_STORE_NULL',
                        data: { actualStoreKey: null != (a = null == n ? void 0 : n.storeKey) ? a : 'null', expectedStoreKey: e },
                    });
                }
                return n.store;
            }
        },
        45383: (e, t, n) => {
            'use strict';
            n.d(t, { S: () => l });
            var a = n(67174);
            let r = {
                    'ru-ru': 'https://music.yandex.ru',
                    'ru-kz': 'https://music.yandex.kz',
                    'ru-uz': 'https://music.yandex.uz',
                    'ru-by': 'https://music.yandex.by',
                    en: 'https://music.yandex.com',
                    'x-default': 'https://music.yandex.ru',
                },
                l = function (e, t) {
                    for (var n = arguments.length, l = Array(n > 2 ? n - 2 : 0), i = 2; i < n; i++) l[i - 2] = arguments[i];
                    let [s] = l,
                        o = '/' === e ? '' : e,
                        c = (e) => ({ ...(null != s ? s : {}), options: e }),
                        u = {},
                        { href: d } = (0, a.u)(o, c({ linkType: 'canonical', host: 'https://music.yandex.'.concat(t) }));
                    for (let [e, t] of Object.entries(r)) {
                        let { href: n } = (0, a.u)(o, c({ linkType: 'alternate', host: t, lang: e }));
                        u[e] = n;
                    }
                    return { canonical: d, languages: u };
                };
        },
        46511: (e, t, n) => {
            'use strict';
            n.d(t, { W: () => u });
            var a = n(27794),
                r = n(53548),
                l = n(72542),
                i = n(83602),
                s = n(21424),
                o = n(95330);
            let c = (0, r.cache)(async (e) => (0, o.M)(e, o.X)),
                u = async (e) => {
                    let t = (e || i.E.getDefaultLocale()).language,
                        n = (0, s.k)(l.pE[l.cy], t),
                        r = await c(n);
                    return (e, t) => {
                        let l = null == r ? void 0 : r[e.id],
                            i = '';
                        return ((Array.isArray(l) || 'string' == typeof l) && (i = new a.S(l, n).format(t)), Array.isArray(i) ? i.join('') : i);
                    };
                };
        },
        46646: (e, t, n) => {
            var a = { './en.json': [61263, 1263], './kk.json': [85218, 5218], './ru.json': [74721, 4721], './uz.json': [20075, 75] };
            function r(e) {
                if (!n.o(a, e))
                    return Promise.resolve().then(() => {
                        var t = Error("Cannot find module '" + e + "'");
                        throw ((t.code = 'MODULE_NOT_FOUND'), t);
                    });
                var t = a[e],
                    r = t[0];
                return n.e(t[1]).then(() => n.t(r, 19));
            }
            ((r.keys = () => Object.keys(a)), (r.id = 46646), (e.exports = r));
        },
        51072: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => l });
            var a = n(4182),
                r = n(3150);
            let l = (e, t, n) => {
                switch (e) {
                    case r.j.YANDEX:
                        if (t === a.r.RU || t === a.r.KZ || t === a.r.KG) return 'https://ya.ru';
                        return;
                    case r.j.YANDEX_PROJECTS:
                        if (t === a.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(n);
                    case r.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(n);
                    case r.j.COPYRIGHT_HOLDER:
                        if (t === a.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(n);
                    case r.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(n);
                    case r.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case r.j.HELP:
                        if (t === a.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(n);
                    case r.j.PRIVACY_POLICY:
                        if (t === a.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(n);
                    case r.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === a.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case r.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === a.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case r.j.PAYWALL_CASHBACK_TERMS:
                        if (t === a.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case r.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case r.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(t, '/support/plus');
                }
            };
        },
        53647: (e, t, n) => {
            'use strict';
            n.d(t, { V8: () => l, si: () => s, fW: () => g, MJ: () => d, jU: () => h, Bx: () => p });
            var a = n(77451);
            function r(e) {
                if (!e) return null;
                try {
                    return JSON.parse(e);
                } catch (e) {
                    return (console.error(e), null);
                }
            }
            class l {
                get(e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                    try {
                        let i = (0, a.Jt)(e);
                        if (t) {
                            var n, l;
                            return null != (l = null == (n = r(i)) ? void 0 : n.value) ? l : null;
                        }
                        return null != i ? i : null;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t, n) {
                    let r = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3];
                    try {
                        let l = r ? JSON.stringify({ value: t }) : t;
                        (0, a.hZ)(e, l, n);
                    } catch (e) {
                        console.error(e);
                    }
                }
                has(e) {
                    return null !== this.get(e, !1);
                }
                remove(e) {
                    try {
                        (0, a.TF)(e);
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
            class s {
                get(e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                        n = i('localStorage');
                    if (!n) return null;
                    try {
                        var a;
                        let l = n.getItem(e) || void 0;
                        if (!t) return l;
                        let i = r(l);
                        if (!i) return null;
                        let s = null != (a = null == i ? void 0 : i.value) ? a : null;
                        if ((null == i ? void 0 : i.expires) && Date.now() > new Date(i.expires).getTime()) return (this.remove(e), null);
                        return s;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t, n) {
                    if ('number' == typeof (null == n ? void 0 : n.expires)) {
                        let e = new Date();
                        (e.setMilliseconds(e.getMilliseconds() + 864e5 * n.expires), (n.expires = e));
                    }
                    let a = i('localStorage');
                    if (a)
                        try {
                            a.setItem(e, JSON.stringify({ value: t, ...n }));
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
            var o = n(9519),
                c = n(39499);
            class u extends c.t {
                constructor(e, t, { code: n = 'E_STORAGE', ...a } = {}) {
                    (super('There is no '.concat(t, ' storage on the ').concat(e, ' platform'), { code: n, ...a }),
                        (0, o._)(this, 'name', 'Storage Exception'),
                        Object.setPrototypeOf(this, u.prototype));
                }
            }
            class d {
                get(e) {
                    throw new u(this.platform, this.type);
                }
                set(e, t, n) {
                    throw new u(this.platform, this.type);
                }
                has(e) {
                    throw new u(this.platform, this.type);
                }
                remove(e) {
                    throw new u(this.platform, this.type);
                }
                constructor(e, t) {
                    ((0, o._)(this, 'platform', ''), (0, o._)(this, 'type', ''), (this.platform = e), (this.type = t));
                }
            }
            class g {
                get(e) {
                    let t = i('sessionStorage');
                    if (!t) return null;
                    try {
                        var n, a, l;
                        let i = null != (a = t.getItem(e)) ? a : void 0;
                        return null != (l = null == (n = r(i)) ? void 0 : n.value) ? l : null;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t) {
                    let n = i('sessionStorage');
                    if (n)
                        try {
                            n.setItem(e, JSON.stringify({ value: t }));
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
            function p(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
                Array.isArray(t) &&
                    t.forEach((t) => {
                        let n = 'object' != typeof t ? t : t.name,
                            a = 'object' != typeof t ? { expires: 365 } : t.options || { expires: 365 },
                            r = e.get(n);
                        null != r && e.set(n, r, a);
                    });
            }
            function h(e) {
                let { name: t, group: n, value: a } = e;
                return a && 0 !== Object.keys(a).length
                    ? a.title
                        ? { [t]: { group: n, value: { ...a, title: n } } }
                        : { [t]: { group: n, value: { title: n, value: a } } }
                    : { [t]: { group: n, value: { title: n } } };
            }
        },
        53892: (e, t, n) => {
            'use strict';
            n.d(t, { n: () => a });
            let a = {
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
        57297: (e, t, n) => {
            'use strict';
            n.d(t, { i: () => l });
            var a = n(33580),
                r = n(83602);
            function l(e) {
                let { ogTitle: t, ogDescription: n, fullUrl: l, locale: i, ogImage: s, siteName: o, ogType: c, customImage: u } = e,
                    d = s ? { url: (0, a.lU)(s, 1e3, !0), width: 1e3, height: 1e3 } : void 0;
                return {
                    title: t,
                    description: n,
                    url: l,
                    ...(c && { type: c }),
                    siteName: o,
                    locale: (i || r.E.getDefaultLocale()).toString().replace('-', '_'),
                    images: d || u,
                };
            }
        },
        57448: (e, t, n) => {
            'use strict';
            n.d(t, { f: () => l });
            var a = n(4086),
                r = n(41928);
            let l = () => {
                let e = (0, r.N)(),
                    t = e.get(a.$I),
                    n = e.get(a.EN),
                    l = e.get(a.N1),
                    i = e.get(a._1),
                    s = e.get(a.V3),
                    o = e.get(a.Lb),
                    c = e.get(a.wK),
                    u = e.get(a.tz),
                    d = e.get(a.$8),
                    g = e.get(a.Oo),
                    p = e.get(a.X4),
                    h = e.get(a.O9),
                    m = e.get(a.E),
                    _ = e.get(a.wH),
                    y = e.get(a.ok),
                    f = e.get(a.X8),
                    E = e.get(a.yq),
                    x = e.get(a.NN),
                    A = e.get(a.qN),
                    v = e.get(a.ro),
                    L = e.get(a.nM),
                    S = e.get(a.Ut),
                    T = e.get(a.K1),
                    w = e.get(a.eu),
                    k = e.get(a.SD),
                    P = e.get(a.aE),
                    N = e.get(a.ki),
                    b = e.get(a.c9),
                    O = e.get(a.en),
                    R = e.get(a.jQ),
                    j = e.get(a.cZ),
                    M = e.get(a.Zl),
                    I = e.get(a.CN),
                    C = e.get(a.P1),
                    D = e.get(a.zj),
                    U = e.get(a.re),
                    W = e.get(a.JM),
                    Y = e.get(a.Lk),
                    G = e.get(a.$$),
                    H = e.get(a.sv),
                    K = e.get(a.gd),
                    F = e.get(a.Ez),
                    z = e.get(a.u2),
                    X = e.get(a.TD),
                    B = e.get(a.dh),
                    $ = e.get(a.LC),
                    J = e.get(a.PL),
                    V = e.get(a.DT);
                return {
                    accountResource: t,
                    afterTrackResource: n,
                    disclaimersResource: l,
                    usersResource: i,
                    landingResource: s,
                    landing3Resource: o,
                    landingBlocksResource: c,
                    albumResource: u,
                    libraryResource: d,
                    tracksResource: g,
                    topResource: p,
                    artistsResource: h,
                    slidesResource: m,
                    redAlertResource: _,
                    rotorResource: y,
                    waveResource: f,
                    searchResource: E,
                    searchPlaylistResource: x,
                    playlistResource: A,
                    playlistsResource: v,
                    pinResource: L,
                    metatagsResource: S,
                    tagResource: T,
                    feedResource: w,
                    wizard3Resource: k,
                    pinsResource: P,
                    musicHistoryResource: N,
                    dynamicPagesResource: b,
                    chartResource: O,
                    clipsResource: R,
                    lyricViewsResource: j,
                    nonMusicResource: M,
                    donationResource: I,
                    loaderResource: C,
                    lumenResource: D,
                    prefixlessResource: U,
                    streamsResource: W,
                    filtersResource: Y,
                    ugcResource: G,
                    collectionResource: H,
                    adsResource: K,
                    personalResource: F,
                    familyResource: z,
                    childrenLandingResource: X,
                    promoResource: B,
                    telemetryResource: $,
                    labelsResource: J,
                    concertsResource: V,
                    wordsResource: e.get(a.dA),
                    wheelResource: e.get(a.$Y),
                };
            };
        },
        60266: (e, t, n) => {
            'use strict';
            n.d(t, { A: () => i });
            var a = n(88800);
            n(30282);
            var r = n(11006),
                l = n.n(r);
            let i = (e) => {
                let { children: t } = e;
                return (0, a.jsx)('footer', { className: l().empty });
            };
        },
        62293: (e, t, n) => {
            'use strict';
            n.d(t, { v: () => r });
            var a = n(97956);
            let r = (e) => {
                let { checkExperiment: t, getDisclaimerContent: n, getExplicitContent: r, userRegion: l } = e;
                return 'ru' === l && t(a.z.WebNextFooterDisclaimer, 'on') ? n() : r();
            };
        },
        64709: (e, t, n) => {
            'use strict';
            n.d(t, { T: () => m, Q: () => _ });
            var a = n(53548),
                r = n(30144),
                l = n(72288),
                i = n(324),
                s = n(46511),
                o = n(57297),
                c = n(2218),
                u = n(77863),
                d = n(45383);
            async function g(e, t) {
                var n, a, r;
                if (!e) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {}, other: {} };
                let l = await (0, s.W)(t.locale),
                    g = l({ id: 'metadata.label-albums-title' }, { labelName: e.name, labelType: e.type }),
                    p = l({ id: 'metadata.label-albums-description' }, { labelName: e.name, labelType: e.type });
                return {
                    title: g,
                    description: p,
                    openGraph: (0, o.i)({
                        ogTitle: g,
                        ogDescription: p,
                        fullUrl: null != (n = t.fullUrl) ? n : '',
                        locale: t.locale,
                        siteName: l({ id: 'metadata.yandex-music' }),
                        ogType: 'music.playlist',
                    }),
                    twitter: (0, c.H)({ cardType: u.W.APP, title: g, url: t.url, appName: l({ id: 'metadata.yandex-music' }) }),
                    appLinks: (0, i.X)({
                        additional: { ...t, url: null != (a = t.url) ? a : '', fullUrl: null != (r = t.fullUrl) ? r : '', host: t.host },
                        appName: l({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, d.S)('/label/:labelId/albums', t.tld, { params: { labelId: e.id } }),
                };
            }
            async function p(e, t) {
                var n, a, r;
                if (!e) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {}, other: {} };
                let l = await (0, s.W)(t.locale),
                    g = l({ id: 'metadata.label-artists-title' }, { labelName: e.name, labelType: e.type }),
                    p = l({ id: 'metadata.label-artists-description' }, { labelName: e.name, labelType: e.type });
                return {
                    title: g,
                    description: p,
                    openGraph: (0, o.i)({
                        ogTitle: g,
                        ogDescription: p,
                        fullUrl: null != (n = t.fullUrl) ? n : '',
                        locale: t.locale,
                        siteName: l({ id: 'metadata.yandex-music' }),
                        ogType: 'music.playlist',
                    }),
                    twitter: (0, c.H)({ cardType: u.W.APP, title: g, url: t.url, appName: l({ id: 'metadata.yandex-music' }) }),
                    appLinks: (0, i.X)({
                        additional: { ...t, url: null != (a = t.url) ? a : '', fullUrl: null != (r = t.fullUrl) ? r : '', host: t.host },
                        appName: l({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, d.S)('/label/:labelId/artists', t.tld, { params: { labelId: e.id } }),
                };
            }
            async function h(e, t) {
                var n, a, r;
                if (!e) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {}, other: {} };
                let l = await (0, s.W)(t.locale),
                    g = l({ id: 'metadata.label-title' }, { labelTitle: e.name, labelType: e.type }),
                    p = l({ id: 'metadata.label-description' }, { labelTitle: e.name, labelType: e.type });
                return {
                    title: g,
                    description: p,
                    openGraph: (0, o.i)({
                        ogTitle: g,
                        ogDescription: p,
                        fullUrl: null != (n = t.fullUrl) ? n : '',
                        locale: t.locale,
                        siteName: l({ id: 'metadata.yandex-music' }),
                        ogType: 'music.playlist',
                    }),
                    twitter: (0, c.H)({ cardType: u.W.APP, title: g, url: t.url, appName: l({ id: 'metadata.yandex-music' }) }),
                    appLinks: (0, i.X)({
                        additional: { ...t, url: null != (a = t.url) ? a : '', fullUrl: null != (r = t.fullUrl) ? r : '', host: t.host },
                        appName: l({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, d.S)('/label/:labelId', t.tld, { params: { labelId: e.id } }),
                };
            }
            var m = (function (e) {
                return ((e.ROOT = 'root'), (e.ALBUMS = 'albums'), (e.ARTISTS = 'artists'), e);
            })({});
            let _ = (e, t) => {
                let { fullscreenVideoPlayer: n } = (0, l.g)(),
                    i = (0, a.useCallback)(
                        (n) => {
                            switch (t) {
                                case 'root':
                                    return h(e, n);
                                case 'albums':
                                    return g(e, n);
                                case 'artists':
                                    return p(e, n);
                            }
                        },
                        [e, t],
                    );
                (0, r.C)(n.modal.isOpened ? null : i);
            };
        },
        65523: (e, t, n) => {
            'use strict';
            n.d(t, { U: () => s });
            var a = n(4086),
                r = n(41928),
                l = n(44084);
            let i = new WeakMap(),
                s = () =>
                    ((e) => {
                        if (e instanceof l.r) return e;
                        let t = i.get(e);
                        if (t) return t;
                        let n = {
                            log: (t, n) => e.info(t, n),
                            trace: (t, n) => e.trace(t, n),
                            debug: (t, n) => e.debug(t, n),
                            info: (t, n) => e.info(t, n),
                            warn: (t, n) => e.warn(t, n),
                            error: (t, n) => e.error(t, n),
                            fatal: (t, n) => e.fatal(t, n),
                            child: (t) => e.child(t),
                        };
                        return (i.set(e, n), n);
                    })((0, r.N)().get(a.Zf));
        },
        70003: (e, t, n) => {
            'use strict';
            n.d(t, { m: () => l });
            var a = n(40753),
                r = n(53548);
            let l = (e) => {
                let { createStore: t, getPendingPatchBatches: n, patchesUpdatedEventName: l } = e,
                    i = (0, r.useRef)([]),
                    [s] = (0, r.useState)(() => {
                        let e = t();
                        for (let t of n()) (0, a.X6)(e, t);
                        return e;
                    });
                return (
                    (0, r.useLayoutEffect)(() => {
                        let e = () => {
                            for (let e of n()) (0, a.X6)(s, e);
                        };
                        return (e(), window.addEventListener(l, e), () => window.removeEventListener(l, e));
                    }, [n, l, s]),
                    { store: s, patchesRef: i }
                );
            };
        },
        72542: (e, t, n) => {
            'use strict';
            n.d(t, { Xn: () => l, cy: () => r, pE: () => a });
            let a = {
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
                r = 'yandex',
                l = 'ru-RU';
        },
        77863: (e, t, n) => {
            'use strict';
            n.d(t, { W: () => a });
            var a = (function (e) {
                return ((e.APP = 'app'), (e.SUMMARY_LARGE_IMAGE = 'summary_large_image'), e);
            })({});
        },
        83602: (e, t, n) => {
            'use strict';
            n.d(t, { E: () => d });
            var a = n(9519),
                r = n(72542),
                l = n(21424),
                i = n(4653);
            let s = (e) => i.U.parseAcceptLanguage(null != e ? e : void 0);
            var o = n(53470);
            let c = (e) => {
                var t;
                return null != (t = { ru: o.$.RU, en: o.$.EN, uz: o.$.UZ, kk: o.$.KK }[e]) ? t : o.$.RU;
            };
            var u = n(95330);
            class d {
                static getDefaultLocale() {
                    return new Intl.Locale(r.Xn);
                }
                getLocale() {
                    let e;
                    try {
                        e = new Intl.Locale(this.serverDetectedLocale).region;
                    } catch (t) {
                        e = d.getDefaultLocale().region;
                    }
                    return new Intl.Locale(this.language, { region: e });
                }
                getDefaultLanguage() {
                    return c((0, l.k)(this.config, this.config.defaultLang));
                }
                getLanguage() {
                    return c((0, l.k)(this.config, this.language));
                }
                setLanguage(e) {
                    var t, n, a;
                    let r = (0, l.k)(this.config, e);
                    r !== (null == (t = this.storage) ? void 0 : t.get()) &&
                        (null == (n = this.storage) || n.set(r), null == (a = this.changeLanguageHandler) || a.onChangeLanguage(r));
                }
                getDictionary() {
                    if (!this.dictionary)
                        throw Error(
                            '\n                There is no downloaded CompiledTranslations!\n                I18NStorage.loadDictionary() must be called.\n            ',
                        );
                    return this.dictionary;
                }
                getAvailableLanguages() {
                    return this.config.langs.map((e) => c((0, l.k)(this.config, e)));
                }
                async loadDictionary() {
                    let e = (0, l.k)(this.config, this.language);
                    try {
                        this.dictionary = await (0, u.M)(e);
                    } catch (t) {
                        (t instanceof Error && this.logger.error(t, { language: e }), (this.dictionary = {}));
                    }
                    return this.dictionary;
                }
                constructor({ serverDetectedLocale: e, isBuildTypeDesktop: t, storage: n, changeLanguageHandler: o, logger: c }) {
                    let u;
                    if (
                        ((0, a._)(this, 'language', void 0),
                        (0, a._)(this, 'storage', void 0),
                        (0, a._)(this, 'dictionary', void 0),
                        (0, a._)(this, 'config', void 0),
                        (0, a._)(this, 'logger', void 0),
                        (0, a._)(this, 'changeLanguageHandler', void 0),
                        (0, a._)(this, 'serverDetectedLocale', void 0),
                        (this.storage = n),
                        (this.logger = c),
                        (this.changeLanguageHandler = o),
                        (this.serverDetectedLocale = e),
                        (this.config = r.pE[r.cy]),
                        t)
                    ) {
                        if ('undefined' != typeof navigator) {
                            var d;
                            let e;
                            u = ((e = this.config), new i.U({ brandConfig: e, enableWideLanguageSelectWithBrandLangs: !0 })).getLang({
                                cookieLang: (null == (d = this.storage) ? void 0 : d.get()) || void 0,
                                acceptLangs: s(navigator.languages.join()),
                            });
                        }
                    } else [u] = s(e) || [];
                    this.language = (0, l.k)(this.config, u);
                }
            }
        },
        89108: (e, t, n) => {
            'use strict';
            n.d(t, { O: () => r, s: () => a });
            let a = 'yMusicStatePatchesUpdated',
                r = 'yMusicPageStatePatchesUpdated';
        },
        91241: (e, t, n) => {
            'use strict';
            n.d(t, { l: () => a });
            let a = 'ru';
        },
        94144: (e, t, n) => {
            'use strict';
            n.d(t, { H: () => r, P: () => l });
            var a = n(53548);
            let r = (0, a.createContext)(null),
                l = () => (0, a.useContext)(r);
        },
        95330: (e, t, n) => {
            'use strict';
            n.d(t, { M: () => c, X: () => o });
            var a = n(39499),
                r = n(72542);
            let l = async (e) => e.then((e) => e.default),
                i = r.pE[r.cy],
                s = i.langs.reduce((e, t) => (e.set(t, async () => l(n(3017)('./'.concat(t, '.json')))), e), new Map()),
                o = i.langs.reduce((e, t) => (e.set(t, async () => l(n(46646)('./'.concat(t, '.json')))), e), new Map()),
                c = async function (e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : s,
                        n = t.get(e),
                        r = t.get('ru');
                    if (n) return n();
                    if (r) return r();
                    throw new a.t('No translations for '.concat(e, ' or ru languages'));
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
        98904: (e, t, n) => {
            'use strict';
            n.d(t, { w: () => T });
            var a = n(88800),
                r = n(65724),
                l = n(84961),
                i = n(50987),
                s = n(30282),
                o = n(94144),
                c = n(51072),
                u = n(3150);
            let d = (e) => {
                let { formatMessage: t, language: n, tld: a, year: r } = e;
                return {
                    year: r,
                    yandexMusic: { id: u.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(u.j.YANDEX, a, n) },
                    yandexProjects: { id: u.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(u.j.YANDEX_PROJECTS, a, n) },
                };
            };
            var g = n(62293),
                p = n(99839);
            let h = (e) => e(new Date(), (0, p.m)());
            var m = n(51611),
                _ = n(72288),
                y = n(11006),
                f = n.n(y),
                E = n(17392),
                x = n(24767),
                A = n(91292);
            let v = (e) => {
                    let { className: t, data: n } = e;
                    return (0, a.jsxs)('div', {
                        className: (0, r.$)(f().copyrights, t),
                        'data-test-id': E.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, a.jsxs)(x.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: f().text,
                                children: [
                                    '\xa9 ',
                                    n.year,
                                    ' \xa0',
                                    (0, a.jsx)(A.N, {
                                        target: '_blank',
                                        href: n.yandexMusic.url,
                                        className: (0, r.$)(f().copyrightLink, f().yandexMusicLink),
                                        'data-test-id': E.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: n.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, a.jsx)(x.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, a.jsx)(A.N, {
                                target: '_blank',
                                href: n.yandexProjects.url,
                                className: f().copyrightLink,
                                'data-test-id': E.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: n.yandexProjects.title,
                            }),
                        ],
                    });
                },
                L = (e) => {
                    let { disclaimer: t, links: n } = e;
                    return (0, a.jsxs)('div', {
                        className: f().links,
                        children: [
                            (0, a.jsx)('ol', {
                                className: f().list,
                                'data-test-id': E.S7.FOOTER_LINKS_LIST,
                                children: n.map((e) => {
                                    let { id: t, title: n, url: r } = e;
                                    return (0, a.jsx)(
                                        'li',
                                        {
                                            className: f().item,
                                            children: (0, a.jsx)(A.N, { target: '_blank', href: r, className: f().link, 'data-test-id': E.S7.FOOTER_LINK, children: n }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, a.jsx)(x.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: f().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': E.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                S = (e) => {
                    let { className: t, data: n } = e;
                    return (0, a.jsxs)('footer', {
                        className: (0, r.$)(f().root, f().important, t),
                        'data-test-id': E.S7.FOOTER,
                        children: [(0, a.jsx)(L, { links: n.links, disclaimer: n.disclaimer }), (0, a.jsx)(v, { data: n.copyrights })],
                    });
                };
            (0, l.PA)((e) => {
                let { className: t } = e,
                    { location: n } = (0, _.g)(),
                    { formatDate: r, formatMessage: l } = (0, i.A)(),
                    { language: s } = (0, m.h)(),
                    o = d({ formatMessage: l, language: s, tld: n.tld, year: h(r) });
                return (0, a.jsx)(v, { className: t, data: o });
            });
            let T = (0, l.PA)((e) => {
                var t;
                let { className: n } = e,
                    { experiments: l, location: p, user: y } = (0, _.g)(),
                    { formatDate: E, formatMessage: x } = (0, i.A)(),
                    { isEnabled: A } = null != (t = (0, o.P)()) ? t : {},
                    { language: v } = (0, m.h)(),
                    L = ((e) => {
                        let { checkExperiment: t, formatMessage: n, isWebApplication: a, language: r, tld: l, userRegion: i, year: s } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: n, tld: a, language: r, userRegion: l } = e,
                                    i = { id: u.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(u.j.COPYRIGHT_HOLDER, a, r) },
                                    s = { id: u.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(u.j.PRIVACY_POLICY, a, r) },
                                    o = { id: u.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(u.j.AGREEMENT, a, r) },
                                    d = {
                                        id: u.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(u.j.RECOMMENDATION_RULES, a, r),
                                    },
                                    g = { id: u.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(u.j.HELP, a, r) },
                                    p = [i, o, d];
                                return (n && 'ru' === l && p.push(s), p.push(g), p);
                            })({ formatMessage: n, isWebApplication: a, language: r, tld: l, userRegion: i }),
                            disclaimer: (0, g.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => n({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => n({ id: 'footer.explicit-content' }),
                                userRegion: i,
                            }),
                            copyrights: d({ formatMessage: n, language: r, tld: l, year: s }),
                        };
                    })({
                        checkExperiment: (e, t) => l.checkExperiment(e, t),
                        formatMessage: x,
                        isWebApplication: s.$3,
                        tld: p.tld,
                        language: v,
                        userRegion: y.account.data.userSessionRegionIso,
                        year: h(E),
                    });
                return (0, a.jsx)(S, { className: (0, r.$)({ [f().root_withOffsetForDeeplink]: A }, n), data: L });
            });
        },
        99839: (e, t, n) => {
            'use strict';
            n.d(t, { m: () => a });
            let a = () => ({ year: 'numeric' });
        },
    },
]);

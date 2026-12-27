(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [819, 4147],
    {
        3150: (e, t, r) => {
            'use strict';
            r.d(t, { j: () => n });
            var n = (function (e) {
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
        14847: (e, t, r) => {
            'use strict';
            r.d(t, { SomethingWentWrong: () => w });
            var n = r(88800),
                l = r(65724),
                s = r(84961),
                a = r(53548),
                o = r(74648);
            r(30282);
            var i = r(80822),
                c = r(78126),
                u = r(17533),
                _ = r(37848),
                d = r(31006),
                g = r(19696),
                h = r(97674),
                p = r(24767),
                m = r(44230),
                x = r(4370),
                E = r(72288),
                S = r(97956),
                y = r(16689),
                A = r(74402),
                v = r(78940);
            let f = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var T = r(96856),
                P = r.n(T);
            let N = (0, s.PA)((e) => {
                let { className: t, withBackwardControl: r = !0, onBack: s } = e,
                    { slam: a } = (0, E.g)(),
                    { contentRef: i } = (0, m.g)(),
                    c = (0, v.Z)(x.Z.mymusicDownloadsTracks.href);
                return (0, n.jsxs)('div', {
                    className: (0, l.$)(P().root, t),
                    children: [
                        r &&
                            (0, n.jsx)(y.L, {
                                withBackwardFallback: '/',
                                className: (0, l.$)(P().navigation, { [P().navigation_desktop]: !i }),
                                withForwardControl: !1,
                                onBackwardClick: s,
                            }),
                        (0, n.jsxs)('div', {
                            className: (0, l.$)(P().content, { [P().content_shrink]: !r }),
                            children: [
                                (0, n.jsx)(A._, { className: P().image, src: f.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, n.jsxs)('div', {
                                    className: P().message,
                                    children: [
                                        (0, n.jsx)(h.t, {
                                            className: P().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, n.jsx)(o.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, n.jsx)(p.t, {
                                            className: P().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, n.jsx)(o.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                a.hasDownloadedTracks &&
                                    (0, n.jsx)(d.t, {
                                        className: P().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, n.jsx)(p.t, {
                                            className: P().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, n.jsx)(o.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var R = r(9184),
                L = r.n(R);
            let O = (0, s.PA)((e) => {
                    let { className: t, withBackwardControl: r = !0, onBack: s } = e,
                        _ = (0, a.useContext)(E.P),
                        { contentRef: A } = (0, m.g)(),
                        v = null == _ ? void 0 : _.experiments.checkExperiment(S.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let f = (0, u.I)(),
                        T = (0, a.useCallback)(() => {
                            (f({
                                actionType: i.ActionType.Refresh,
                                userInteractionType: i.UserInteractionType.Tap,
                                entityType: i.EntityTypes.Error,
                                entityId: i.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = x.Z.main.href));
                        }, [f]);
                    return v
                        ? (0, n.jsx)(N, { className: t, withBackwardControl: r, onBack: s })
                        : (0, n.jsxs)('div', {
                              className: (0, l.$)(L().root, t),
                              children: [
                                  r &&
                                      (0, n.jsx)(y.L, {
                                          withBackwardFallback: '/',
                                          className: (0, l.$)(L().navigation, { [L().navigation_desktop]: !A }),
                                          withForwardControl: !1,
                                          onBackwardClick: s,
                                      }),
                                  (0, n.jsxs)('div', {
                                      className: (0, l.$)(L().content, { [L().content_shrink]: !r }),
                                      children: [
                                          (0, n.jsx)(g.t, { className: L().icon, variant: 'attention', size: 'xxl' }),
                                          (0, n.jsx)(h.t, {
                                              className: (0, l.$)(L().title, L().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, n.jsx)(o.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, n.jsxs)(p.t, {
                                              className: (0, l.$)(L().text, L().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, n.jsx)(o.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, n.jsx)(d.t, {
                                              onClick: T,
                                              className: L().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, n.jsxs)(p.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, n.jsx)(o.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                w = (e) =>
                    (0, n.jsx)(_.a, {
                        pageId: i.AppScreen.ErrorScreen,
                        pageStyle: i.PageStyles.Fullscreen,
                        pagePlacement: i.PagePlacements.Fullscreen,
                        mainObjectType: i.DomainObjectType.NonApplicable,
                        mainObjectId: i.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, n.jsx)(O, { ...e }),
                    });
            w.displayName = 'SomethingWentWrong';
        },
        16434: (e) => {
            e.exports = {
                root: 'VirtualScroll_root__pCptn',
                root_scrolling: 'VirtualScroll_root_scrolling__dsQ6K',
                root_notScrolling: 'VirtualScroll_root_notScrolling__x4qdd',
                scroller_withFooter: 'VirtualScroll_scroller_withFooter__ntDaU',
                scroller_withHeader: 'VirtualScroll_scroller_withHeader__9yzCK',
                scroller_withForceScroll: 'VirtualScroll_scroller_withForceScroll__w7q1L',
            };
        },
        16818: (e, t, r) => {
            'use strict';
            r.d(t, { Y: () => i });
            var n = r(53647),
                l = r(4086),
                s = r(41928),
                a = r(65523),
                o = r(57448);
            let i = () => {
                let e = (0, s.N)(),
                    t = e.get(l.oo),
                    r = e.get(l.QG),
                    i = e.get(l.uM),
                    c = e.get(l.ff),
                    u = e.get(l.V4),
                    _ = e.get(l.P0),
                    d = (0, o.f)(),
                    g = (0, a.U)(),
                    h = (0, s.N)().get(l.TK),
                    p = e.get(l.ni),
                    m = e.get(l.RD),
                    x = new n.si(),
                    E = new n.fW();
                return {
                    ...d,
                    acqOffers: i,
                    disclaimerDictionary: c,
                    logger: g,
                    modelActionsLogger: h,
                    localStorage: x,
                    sessionStorage: E,
                    containerStorage: t,
                    authorization: r,
                    config: u,
                    clientSafeConfig: _,
                    landingSdk: p,
                    tagSandbox: m,
                };
            };
        },
        34961: (e, t, r) => {
            'use strict';
            r.d(t, { W: () => m, s: () => x });
            var n = r(88800),
                l = r(84961),
                s = r(58390),
                a = r(53548),
                o = r(33580),
                i = r(39499),
                c = r(89108),
                u = r(70003),
                _ = r(72288),
                d = r(16818);
            (0, l.eO)(!1);
            let g = (0, a.createContext)(null),
                h = (e) => {
                    let { children: t, store: r, storeKey: l } = e,
                        s = (0, a.useMemo)(() => ({ store: r, storeKey: l }), [r, l]);
                    return (0, n.jsx)(g.Provider, { value: s, children: t });
                },
                p = (e) => {
                    let { nonce: t, patchKey: r, patchesRef: l } = e;
                    return (
                        (0, s.useServerInsertedHTML)(() => {
                            let e = l.current;
                            return ((l.current = []), 0 === e.length)
                                ? null
                                : (0, n.jsx)('script', {
                                      'data-csp-hash': !0,
                                      dangerouslySetInnerHTML: {
                                          __html: ((e, t) =>
                                              "\n        window.__PAGE_STATE_PATCHES__ = window.__PAGE_STATE_PATCHES__ || {};\n        window.__PAGE_STATE_PATCHES__['"
                                                  .concat(e, "'] =\n            window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'] || [];\n        window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'].push(")
                                                  .concat((0, o.Gr)(t), ");\n        window.dispatchEvent(new Event('")
                                                  .concat(c.O, "'));\n    "))(r, e),
                                      },
                                      nonce: null != t ? t : void 0,
                                  });
                        }),
                        null
                    );
                },
                m = (e) => {
                    let { createStore: t, patchKey: r } = e,
                        l = () => {
                            var e, t;
                            let n = null != (t = null == (e = window.__PAGE_STATE_PATCHES__) ? void 0 : e[r]) ? t : [];
                            return (window.__PAGE_STATE_PATCHES__ && delete window.__PAGE_STATE_PATCHES__[r], n);
                        };
                    return {
                        pageStoreProvider: (e) => {
                            let { children: s, nonce: a } = e,
                                o = (0, d.Y)(),
                                i = (0, _.g)(),
                                { store: g, patchesRef: m } = (0, u.m)({
                                    createStore: () => t({ ...o, rootStore: i }),
                                    getPendingPatchBatches: l,
                                    patchesUpdatedEventName: c.O,
                                });
                            return (0, n.jsxs)(n.Fragment, {
                                children: [(0, n.jsx)(p, { nonce: a, patchKey: r, patchesRef: m }), (0, n.jsx)(h, { store: g, storeKey: r, children: s })],
                            });
                        },
                    };
                };
            function x(e) {
                let { throwOnAbsence: t = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    r = (0, a.useContext)(g);
                if (!r || r.storeKey !== e) {
                    var n;
                    if (!t) return null;
                    throw new i.t('Page store context is missing or has unexpected key', {
                        code: 'E_CONTEXT_PAGE_STORE_NULL',
                        data: { actualStoreKey: null != (n = null == r ? void 0 : r.storeKey) ? n : 'null', expectedStoreKey: e },
                    });
                }
                return r.store;
            }
        },
        51072: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => s });
            var n = r(4182),
                l = r(3150);
            let s = (e, t, r) => {
                switch (e) {
                    case l.j.YANDEX:
                        if (t === n.r.RU || t === n.r.KZ || t === n.r.KG) return 'https://ya.ru';
                        return;
                    case l.j.YANDEX_PROJECTS:
                        if (t === n.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(r);
                    case l.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(r);
                    case l.j.COPYRIGHT_HOLDER:
                        if (t === n.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(r);
                    case l.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(r);
                    case l.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case l.j.HELP:
                        if (t === n.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(r);
                    case l.j.PRIVACY_POLICY:
                        if (t === n.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(r);
                    case l.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === n.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case l.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === n.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case l.j.PAYWALL_CASHBACK_TERMS:
                        if (t === n.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case l.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case l.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(t, '/support/plus');
                }
            };
        },
        53647: (e, t, r) => {
            'use strict';
            r.d(t, { V8: () => s, si: () => o, fW: () => d, MJ: () => _, jU: () => h, Bx: () => g });
            var n = r(77451);
            function l(e) {
                if (!e) return null;
                try {
                    return JSON.parse(e);
                } catch (e) {
                    return (console.error(e), null);
                }
            }
            class s {
                get(e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                    try {
                        let a = (0, n.Jt)(e);
                        if (t) {
                            var r, s;
                            return null != (s = null == (r = l(a)) ? void 0 : r.value) ? s : null;
                        }
                        return null != a ? a : null;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t, r) {
                    let l = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3];
                    try {
                        let s = l ? JSON.stringify({ value: t }) : t;
                        (0, n.hZ)(e, s, r);
                    } catch (e) {
                        console.error(e);
                    }
                }
                has(e) {
                    return null !== this.get(e, !1);
                }
                remove(e) {
                    try {
                        (0, n.TF)(e);
                    } catch (e) {}
                }
            }
            function a(e) {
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
                        r = a('localStorage');
                    if (!r) return null;
                    try {
                        var n;
                        let s = r.getItem(e) || void 0;
                        if (!t) return s;
                        let a = l(s);
                        if (!a) return null;
                        let o = null != (n = null == a ? void 0 : a.value) ? n : null;
                        if ((null == a ? void 0 : a.expires) && Date.now() > new Date(a.expires).getTime()) return (this.remove(e), null);
                        return o;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t, r) {
                    if ('number' == typeof (null == r ? void 0 : r.expires)) {
                        let e = new Date();
                        (e.setMilliseconds(e.getMilliseconds() + 864e5 * r.expires), (r.expires = e));
                    }
                    let n = a('localStorage');
                    if (n)
                        try {
                            n.setItem(e, JSON.stringify({ value: t, ...r }));
                        } catch (e) {}
                }
                has(e) {
                    return null !== this.get(e);
                }
                remove(e) {
                    let t = a('localStorage');
                    if (t)
                        try {
                            t.removeItem(e);
                        } catch (e) {}
                }
            }
            var i = r(9519),
                c = r(39499);
            class u extends c.t {
                constructor(e, t, { code: r = 'E_STORAGE', ...n } = {}) {
                    (super('There is no '.concat(t, ' storage on the ').concat(e, ' platform'), { code: r, ...n }),
                        (0, i._)(this, 'name', 'Storage Exception'),
                        Object.setPrototypeOf(this, u.prototype));
                }
            }
            class _ {
                get(e) {
                    throw new u(this.platform, this.type);
                }
                set(e, t, r) {
                    throw new u(this.platform, this.type);
                }
                has(e) {
                    throw new u(this.platform, this.type);
                }
                remove(e) {
                    throw new u(this.platform, this.type);
                }
                constructor(e, t) {
                    ((0, i._)(this, 'platform', ''), (0, i._)(this, 'type', ''), (this.platform = e), (this.type = t));
                }
            }
            class d {
                get(e) {
                    let t = a('sessionStorage');
                    if (!t) return null;
                    try {
                        var r, n, s;
                        let a = null != (n = t.getItem(e)) ? n : void 0;
                        return null != (s = null == (r = l(a)) ? void 0 : r.value) ? s : null;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t) {
                    let r = a('sessionStorage');
                    if (r)
                        try {
                            r.setItem(e, JSON.stringify({ value: t }));
                        } catch (e) {}
                }
                has(e) {
                    return null !== this.get(e);
                }
                remove(e) {
                    let t = a('sessionStorage');
                    if (t)
                        try {
                            t.removeItem(e);
                        } catch (e) {}
                }
            }
            function g(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
                Array.isArray(t) &&
                    t.forEach((t) => {
                        let r = 'object' != typeof t ? t : t.name,
                            n = 'object' != typeof t ? { expires: 365 } : t.options || { expires: 365 },
                            l = e.get(r);
                        null != l && e.set(r, l, n);
                    });
            }
            function h(e) {
                let { name: t, group: r, value: n } = e;
                return n && 0 !== Object.keys(n).length
                    ? n.title
                        ? { [t]: { group: r, value: { ...n, title: r } } }
                        : { [t]: { group: r, value: { title: r, value: n } } }
                    : { [t]: { group: r, value: { title: r } } };
            }
        },
        53892: (e, t, r) => {
            'use strict';
            r.d(t, { n: () => n });
            let n = {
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
        57448: (e, t, r) => {
            'use strict';
            r.d(t, { f: () => s });
            var n = r(4086),
                l = r(41928);
            let s = () => {
                let e = (0, l.N)(),
                    t = e.get(n.$I),
                    r = e.get(n.EN),
                    s = e.get(n.N1),
                    a = e.get(n._1),
                    o = e.get(n.V3),
                    i = e.get(n.Lb),
                    c = e.get(n.wK),
                    u = e.get(n.tz),
                    _ = e.get(n.$8),
                    d = e.get(n.Oo),
                    g = e.get(n.X4),
                    h = e.get(n.O9),
                    p = e.get(n.E),
                    m = e.get(n.wH),
                    x = e.get(n.ok),
                    E = e.get(n.X8),
                    S = e.get(n.yq),
                    y = e.get(n.NN),
                    A = e.get(n.qN),
                    v = e.get(n.ro),
                    f = e.get(n.nM),
                    T = e.get(n.Ut),
                    P = e.get(n.K1),
                    N = e.get(n.eu),
                    R = e.get(n.SD),
                    L = e.get(n.aE),
                    O = e.get(n.ki),
                    w = e.get(n.c9),
                    j = e.get(n.en),
                    C = e.get(n.jQ),
                    I = e.get(n.cZ),
                    M = e.get(n.Zl),
                    k = e.get(n.CN),
                    b = e.get(n.P1),
                    Y = e.get(n.zj),
                    D = e.get(n.re),
                    W = e.get(n.JM),
                    H = e.get(n.Lk),
                    G = e.get(n.$$),
                    F = e.get(n.sv),
                    U = e.get(n.gd),
                    K = e.get(n.Ez),
                    X = e.get(n.u2),
                    V = e.get(n.TD),
                    $ = e.get(n.dh),
                    z = e.get(n.LC),
                    J = e.get(n.PL),
                    B = e.get(n.DT);
                return {
                    accountResource: t,
                    afterTrackResource: r,
                    disclaimersResource: s,
                    usersResource: a,
                    landingResource: o,
                    landing3Resource: i,
                    landingBlocksResource: c,
                    albumResource: u,
                    libraryResource: _,
                    tracksResource: d,
                    topResource: g,
                    artistsResource: h,
                    slidesResource: p,
                    redAlertResource: m,
                    rotorResource: x,
                    waveResource: E,
                    searchResource: S,
                    searchPlaylistResource: y,
                    playlistResource: A,
                    playlistsResource: v,
                    pinResource: f,
                    metatagsResource: T,
                    tagResource: P,
                    feedResource: N,
                    wizard3Resource: R,
                    pinsResource: L,
                    musicHistoryResource: O,
                    dynamicPagesResource: w,
                    chartResource: j,
                    clipsResource: C,
                    lyricViewsResource: I,
                    nonMusicResource: M,
                    donationResource: k,
                    loaderResource: b,
                    lumenResource: Y,
                    prefixlessResource: D,
                    streamsResource: W,
                    filtersResource: H,
                    ugcResource: G,
                    collectionResource: F,
                    adsResource: U,
                    personalResource: K,
                    familyResource: X,
                    childrenLandingResource: V,
                    promoResource: $,
                    telemetryResource: z,
                    labelsResource: J,
                    concertsResource: B,
                    wordsResource: e.get(n.dA),
                    wheelResource: e.get(n.$Y),
                };
            };
        },
        60266: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => a });
            var n = r(88800);
            r(30282);
            var l = r(11006),
                s = r.n(l);
            let a = (e) => {
                let { children: t } = e;
                return (0, n.jsx)('footer', { className: s().empty });
            };
        },
        62293: (e, t, r) => {
            'use strict';
            r.d(t, { v: () => l });
            var n = r(97956);
            let l = (e) => {
                let { checkExperiment: t, getDisclaimerContent: r, getExplicitContent: l, userRegion: s } = e;
                return 'ru' === s && t(n.z.WebNextFooterDisclaimer, 'on') ? r() : l();
            };
        },
        65523: (e, t, r) => {
            'use strict';
            r.d(t, { U: () => o });
            var n = r(4086),
                l = r(41928),
                s = r(44084);
            let a = new WeakMap(),
                o = () =>
                    ((e) => {
                        if (e instanceof s.r) return e;
                        let t = a.get(e);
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
                        return (a.set(e, r), r);
                    })((0, l.N)().get(n.Zf));
        },
        70003: (e, t, r) => {
            'use strict';
            r.d(t, { m: () => s });
            var n = r(40753),
                l = r(53548);
            let s = (e) => {
                let { createStore: t, getPendingPatchBatches: r, patchesUpdatedEventName: s } = e,
                    a = (0, l.useRef)([]),
                    [o] = (0, l.useState)(() => {
                        let e = t();
                        for (let t of r()) (0, n.X6)(e, t);
                        return e;
                    });
                return (
                    (0, l.useLayoutEffect)(() => {
                        let e = () => {
                            for (let e of r()) (0, n.X6)(o, e);
                        };
                        return (e(), window.addEventListener(s, e), () => window.removeEventListener(s, e));
                    }, [r, s, o]),
                    { store: o, patchesRef: a }
                );
            };
        },
        76541: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => l, w: () => n });
            let n = 20,
                l = 20;
        },
        79418: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => m });
            var n = r(88800),
                l = r(65724),
                s = r(61013),
                a = r(53548);
            let o = (e) => {
                    let { style: t, forwardRef: r, context: l, ...s } = e,
                        a = (null == l ? void 0 : l.listAriaLabel) || void 0,
                        o = (null == l ? void 0 : l.listRole) || 'region';
                    return (0, n.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: o, 'aria-label': a, style: { ...t }, ref: r, ...s });
                },
                i = (0, a.forwardRef)((e, t) => (0, n.jsx)(o, { forwardRef: t, ...e }));
            var c = r(16434),
                u = r.n(c);
            let _ = (e) => {
                    let { style: t, forwardRef: r, withFooter: s, withHeader: a, withForceScroll: o, ...i } = e;
                    return (0, n.jsx)('div', {
                        className: (0, l.$)(u().scroller, { [u().scroller_withFooter]: s, [u().scroller_withHeader]: a, [u().scroller_withForceScroll]: o }),
                        style: { ...t },
                        ref: r,
                        ...i,
                        tabIndex: -1,
                    });
                },
                d = (0, a.forwardRef)((e, t) => (0, n.jsx)(_, { forwardRef: t, ...e }));
            var g = r(11689),
                h = r(75151);
            let p = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: r,
                            onRangeHandler: l,
                            debounceDurationInMs: s = 100,
                            totalCount: o = 0,
                            shouldTriggerRangeChangedOn: i = [],
                            endReached: c,
                            virtuosoRef: u,
                            ..._
                        } = e,
                        [d, p] = (0, a.useState)(null),
                        m = (0, a.useMemo)(
                            () =>
                                (0, g.A)((e) => {
                                    if ((null == l || l(e), i.length > 0 && p(e), t && r)) {
                                        let n = Math.floor(e.endIndex / t) + 1,
                                            l = Math.floor(e.startIndex / t);
                                        for (let e = l; e < n; e++) r(e);
                                    }
                                }, s),
                            [s, l, t, r, i],
                        );
                    (0, a.useEffect)(() => {
                        i.length > 0 && d && m(d);
                    }, i);
                    let x = (0, a.useMemo)(() => {
                        if (c)
                            return (0, g.A)((e) => {
                                c(e);
                            }, s);
                    }, [c, s]);
                    return (0, n.jsx)(h.sN, { ref: u, rangeChanged: m, totalCount: o, endReached: x, ..._ });
                },
                m = (e) => {
                    let {
                            className: t,
                            customComponents: r,
                            onGetDataByPage: o,
                            onGetDataByRange: c,
                            itemClassName: _,
                            itemContentCallback: g,
                            listClassName: h,
                            overscan: m = 700,
                            pageSize: x = 20,
                            totalCount: E,
                            totalRequests: S,
                            debounceDurationInMs: y,
                            initialItemCount: A,
                            minInitialItemCount: v = 20,
                            handleRef: f,
                            alwaysShowScrollbar: T = !1,
                            testId: P,
                            isMobileLayout: N = !1,
                            shouldTriggerRangeChangedOn: R,
                            ...L
                        } = e,
                        [O, w] = (0, a.useState)(!1),
                        j = (0, a.useMemo)(
                            () =>
                                (0, s.A)((e) => {
                                    w(e);
                                }, 100),
                            [],
                        ),
                        C = (0, a.useMemo)(() => {
                            var e, t;
                            return N
                                ? {
                                      Scroller: d,
                                      List: null != (e = null == r ? void 0 : r.List) ? e : i,
                                      Item: null == r ? void 0 : r.Item,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: d,
                                      List: null != (t = null == r ? void 0 : r.List) ? t : i,
                                      Item: null == r ? void 0 : r.Item,
                                      Header: null == r ? void 0 : r.Header,
                                      Footer: null == r ? void 0 : r.Footer,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  };
                        }, [r, S, N]),
                        I = A ? Math.min(A, v) : void 0;
                    return (0, n.jsxs)('div', {
                        className: (0, l.$)(u().root, { [u().root_scrolling]: O || T, [u().root_notScrolling]: !O && !T }, t),
                        'data-test-id': P,
                        children: [
                            N && (null == r ? void 0 : r.Header) && r.Header(),
                            (0, n.jsx)(p, {
                                overscan: m,
                                components: C,
                                listClassName: h,
                                itemClassName: _,
                                isScrolling: j,
                                itemContent: g,
                                scrollerRef: f,
                                totalCount: E,
                                pageSize: x,
                                onPageHandler: o,
                                onRangeHandler: c,
                                debounceDurationInMs: y,
                                initialItemCount: I,
                                shouldTriggerRangeChangedOn: R,
                                ...L,
                            }),
                            N && (null == r ? void 0 : r.Footer) && r.Footer(),
                        ],
                    });
                };
        },
        89108: (e, t, r) => {
            'use strict';
            r.d(t, { O: () => l, s: () => n });
            let n = 'yMusicStatePatchesUpdated',
                l = 'yMusicPageStatePatchesUpdated';
        },
        94144: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => l, P: () => s });
            var n = r(53548);
            let l = (0, n.createContext)(null),
                s = () => (0, n.useContext)(l);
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
        98904: (e, t, r) => {
            'use strict';
            r.d(t, { w: () => P });
            var n = r(88800),
                l = r(65724),
                s = r(84961),
                a = r(50987),
                o = r(30282),
                i = r(94144),
                c = r(51072),
                u = r(3150);
            let _ = (e) => {
                let { formatMessage: t, language: r, tld: n, year: l } = e;
                return {
                    year: l,
                    yandexMusic: { id: u.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(u.j.YANDEX, n, r) },
                    yandexProjects: { id: u.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(u.j.YANDEX_PROJECTS, n, r) },
                };
            };
            var d = r(62293),
                g = r(99839);
            let h = (e) => e(new Date(), (0, g.m)());
            var p = r(51611),
                m = r(72288),
                x = r(11006),
                E = r.n(x),
                S = r(17392),
                y = r(24767),
                A = r(91292);
            let v = (e) => {
                    let { className: t, data: r } = e;
                    return (0, n.jsxs)('div', {
                        className: (0, l.$)(E().copyrights, t),
                        'data-test-id': S.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, n.jsxs)(y.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: E().text,
                                children: [
                                    '\xa9 ',
                                    r.year,
                                    ' \xa0',
                                    (0, n.jsx)(A.N, {
                                        target: '_blank',
                                        href: r.yandexMusic.url,
                                        className: (0, l.$)(E().copyrightLink, E().yandexMusicLink),
                                        'data-test-id': S.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: r.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, n.jsx)(y.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, n.jsx)(A.N, {
                                target: '_blank',
                                href: r.yandexProjects.url,
                                className: E().copyrightLink,
                                'data-test-id': S.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: r.yandexProjects.title,
                            }),
                        ],
                    });
                },
                f = (e) => {
                    let { disclaimer: t, links: r } = e;
                    return (0, n.jsxs)('div', {
                        className: E().links,
                        children: [
                            (0, n.jsx)('ol', {
                                className: E().list,
                                'data-test-id': S.S7.FOOTER_LINKS_LIST,
                                children: r.map((e) => {
                                    let { id: t, title: r, url: l } = e;
                                    return (0, n.jsx)(
                                        'li',
                                        {
                                            className: E().item,
                                            children: (0, n.jsx)(A.N, { target: '_blank', href: l, className: E().link, 'data-test-id': S.S7.FOOTER_LINK, children: r }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, n.jsx)(y.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: E().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': S.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                T = (e) => {
                    let { className: t, data: r } = e;
                    return (0, n.jsxs)('footer', {
                        className: (0, l.$)(E().root, E().important, t),
                        'data-test-id': S.S7.FOOTER,
                        children: [(0, n.jsx)(f, { links: r.links, disclaimer: r.disclaimer }), (0, n.jsx)(v, { data: r.copyrights })],
                    });
                };
            (0, s.PA)((e) => {
                let { className: t } = e,
                    { location: r } = (0, m.g)(),
                    { formatDate: l, formatMessage: s } = (0, a.A)(),
                    { language: o } = (0, p.h)(),
                    i = _({ formatMessage: s, language: o, tld: r.tld, year: h(l) });
                return (0, n.jsx)(v, { className: t, data: i });
            });
            let P = (0, s.PA)((e) => {
                var t;
                let { className: r } = e,
                    { experiments: s, location: g, user: x } = (0, m.g)(),
                    { formatDate: S, formatMessage: y } = (0, a.A)(),
                    { isEnabled: A } = null != (t = (0, i.P)()) ? t : {},
                    { language: v } = (0, p.h)(),
                    f = ((e) => {
                        let { checkExperiment: t, formatMessage: r, isWebApplication: n, language: l, tld: s, userRegion: a, year: o } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: r, tld: n, language: l, userRegion: s } = e,
                                    a = { id: u.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(u.j.COPYRIGHT_HOLDER, n, l) },
                                    o = { id: u.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(u.j.PRIVACY_POLICY, n, l) },
                                    i = { id: u.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(u.j.AGREEMENT, n, l) },
                                    _ = {
                                        id: u.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(u.j.RECOMMENDATION_RULES, n, l),
                                    },
                                    d = { id: u.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(u.j.HELP, n, l) },
                                    g = [a, i, _];
                                return (r && 'ru' === s && g.push(o), g.push(d), g);
                            })({ formatMessage: r, isWebApplication: n, language: l, tld: s, userRegion: a }),
                            disclaimer: (0, d.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => r({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => r({ id: 'footer.explicit-content' }),
                                userRegion: a,
                            }),
                            copyrights: _({ formatMessage: r, language: l, tld: s, year: o }),
                        };
                    })({
                        checkExperiment: (e, t) => s.checkExperiment(e, t),
                        formatMessage: y,
                        isWebApplication: o.$3,
                        tld: g.tld,
                        language: v,
                        userRegion: x.account.data.userSessionRegionIso,
                        year: h(S),
                    });
                return (0, n.jsx)(T, { className: (0, l.$)({ [E().root_withOffsetForDeeplink]: A }, r), data: f });
            });
        },
        99839: (e, t, r) => {
            'use strict';
            r.d(t, { m: () => n });
            let n = () => ({ year: 'numeric' });
        },
    },
]);

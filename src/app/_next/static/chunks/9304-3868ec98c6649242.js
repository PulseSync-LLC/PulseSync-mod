(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9304],
    {
        324: (e, t, a) => {
            'use strict';
            a.d(t, { X: () => r });
            var n = a(28166);
            function r(e) {
                return {
                    ios: { app_name: e.appName, app_store_id: '520797969', url: ''.concat(n.Lz, '/').concat(e.additional.url) },
                    web: { url: e.additional.fullUrl },
                };
            }
        },
        2218: (e, t, a) => {
            'use strict';
            a.d(t, { H: () => l });
            var n = a(28166),
                r = a(77863);
            let i = '@yandexmusic';
            function l(e) {
                return e.cardType === r.W.SUMMARY_LARGE_IMAGE
                    ? { card: r.W.SUMMARY_LARGE_IMAGE, site: i, title: e.title, description: e.description }
                    : {
                          card: r.W.APP,
                          site: i,
                          title: e.title,
                          app: { id: { iphone: '520797969' }, name: e.appName, url: { iphone: ''.concat(n.Lz, '/').concat(e.url) } },
                      };
            }
        },
        3017: (e, t, a) => {
            var n = { './en.json': [28606, 8606], './kk.json': [29687, 9687], './ru.json': [66400, 6400], './uz.json': [39002, 9002] };
            function r(e) {
                if (!a.o(n, e))
                    return Promise.resolve().then(() => {
                        var t = Error("Cannot find module '" + e + "'");
                        throw ((t.code = 'MODULE_NOT_FOUND'), t);
                    });
                var t = n[e],
                    r = t[0];
                return a.e(t[1]).then(() => a.t(r, 19));
            }
            ((r.keys = () => Object.keys(n)), (r.id = 3017), (e.exports = r));
        },
        3150: (e, t, a) => {
            'use strict';
            a.d(t, { j: () => n });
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
        19998: (e, t, a) => {
            'use strict';
            a.d(t, { M: () => k });
            var n = a(88800),
                r = a(65724),
                i = a(84961),
                l = a(53548),
                s = a(74648),
                c = a(17392),
                o = a(18755),
                u = a(31006),
                d = a(97674),
                g = a(24767),
                p = a(4086),
                h = a(41928),
                m = a(97434),
                f = a(46422),
                y = a(4370),
                _ = a(78940),
                A = a(72288),
                L = a(85587),
                E = a(15253),
                x = a(90224),
                v = a(91292),
                R = a(28806),
                O = a.n(R);
            let T = {
                    [L.n.ALBUM]: (0, n.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-album' }),
                    [L.n.PODCAST]: (0, n.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-podcast' }),
                    [L.n.ARTIST]: (0, n.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-artist' }),
                    [L.n.TRACK]: (0, n.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-track' }),
                    [L.n.AUDIOBOOK]: (0, n.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-audiobook' }),
                    [L.n.CLIP]: (0, n.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-clip' }),
                },
                k = (0, i.PA)((e) => {
                    var t;
                    let { titleId: a, modalState: i, data: R, onClose: k, className: C } = e,
                        I = null != R ? R : null == i ? void 0 : i.modalData,
                        P = (null == i ? void 0 : i.type) === L.Z.CONTENT_RESTRICTION ? i.contentRestrictionMark : null,
                        M = (0, f.W)(),
                        N = (0, _.Z)(y.Z.main.href),
                        S = (0, _.Z)(y.Z.settings.href),
                        { track: j, fullscreenPlayer: w, fullscreenVideoPlayer: D } = (0, A.g)(),
                        b = (0, h.N)().get(p.U2),
                        U = (0, o.c)(() => {
                            if (k) return k();
                            (M.canBack && M.back(), N());
                        }),
                        Y = !P && (null == I || null == (t = I.details) ? void 0 : t.url) && I.details.text,
                        W = (0, o.c)(() => {
                            (null == k || k(), j.close(), w.close(), D.modal.isOpened && D.closeAndReset(), S());
                        }),
                        G = (0, o.c)(() => {
                            var e;
                            null == i || i.setConfirmUnsafeDisclaimer(!0);
                            let t = b.get(E.c.ExEx),
                                a = new Date(),
                                n = a.setMinutes(a.getMinutes() + 15),
                                r =
                                    null != (e = null == i ? void 0 : i.entityKey)
                                        ? e
                                        : ''.concat(null == i ? void 0 : i.entityType, '_').concat(null == i ? void 0 : i.entityId);
                            (t ? b.set(E.c.ExEx, [...t, r], { expires: new Date(n) }) : b.set(E.c.ExEx, [r], { expires: new Date(n) }),
                                null == k || k(),
                                (null == i ? void 0 : i.onDisclaimerConfirmHandler) && i.onDisclaimerConfirmHandler());
                        }),
                        H = (0, m.W)(i, k);
                    (0, l.useEffect)(
                        () => () => {
                            null == i || i.reset();
                        },
                        [i],
                    );
                    let B = (0, l.useMemo)(() => {
                            if (!P) return null;
                            let e = (0, n.jsx)(x.N, { variant: P, containerClassName: O().mark, className: O().markIcon });
                            return {
                                title: (0, n.jsx)(s.A, { id: 'extra-explicit.child-restriction-title' }),
                                description: (0, n.jsx)(s.A, { id: 'extra-explicit.child-restriction-description', values: { mark: e } }),
                                buttonLabel: (0, n.jsx)(s.A, { id: 'extra-explicit.child-restriction-open-settings' }),
                                onButtonClick: W,
                            };
                        }, [P, W]),
                        K = (0, l.useMemo)(() => {
                            if (I || B) {
                                var e, t, i, l;
                                return (0, n.jsxs)(n.Fragment, {
                                    children: [
                                        (0, n.jsx)(d.t, {
                                            id: a,
                                            variant: 'h4',
                                            size: 'l',
                                            className: (0, r.$)(O().title, O().text),
                                            'data-test-id': c.OA.disclaimer.DISCLAIMER_TITLE,
                                            children: null != (i = null == B ? void 0 : B.title) ? i : null == I ? void 0 : I.title,
                                        }),
                                        (0, n.jsx)(g.t, {
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'normal',
                                            className: O().text,
                                            'data-test-id': c.OA.disclaimer.DISCLAIMER_DESCRIPTION,
                                            children: null != (l = null == B ? void 0 : B.description) ? l : null == I ? void 0 : I.description,
                                        }),
                                        Y &&
                                            (0, n.jsx)(v.N, {
                                                href: null == I || null == (e = I.details) ? void 0 : e.url,
                                                className: O().link,
                                                children: (0, n.jsx)(g.t, {
                                                    variant: 'span',
                                                    size: 'l',
                                                    weight: 'normal',
                                                    children: null == I || null == (t = I.details) ? void 0 : t.text,
                                                }),
                                            }),
                                    ],
                                });
                            }
                            return null;
                        }, [B, I, Y, a]),
                        z = (0, l.useMemo)(() => {
                            var e, t;
                            return (null == i ? void 0 : i.type) === L.Z.UNSAFE
                                ? (0, n.jsxs)('div', {
                                      className: O().buttons,
                                      children: [
                                          (0, n.jsx)(u.t, {
                                              color: 'primary',
                                              onClick: H,
                                              size: 'l',
                                              radius: 'xxxl',
                                              className: O().button,
                                              'data-test-id': c.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                              children: (0, n.jsx)(s.A, { id: 'extra-explicit.reject-unsafe-entity' }),
                                          }),
                                          (0, n.jsx)(u.t, {
                                              color: 'secondary',
                                              onClick: G,
                                              size: 'l',
                                              radius: 'xxxl',
                                              className: O().button,
                                              'data-test-id': c.OA.disclaimer.DISCLAIMER_CONFIRM_BUTTON,
                                              children: i.entityType && T[i.entityType],
                                          }),
                                      ],
                                  })
                                : (0, n.jsx)('div', {
                                      className: O().buttons,
                                      children: (0, n.jsx)(u.t, {
                                          color: 'primary',
                                          onClick: null != (e = null == B ? void 0 : B.onButtonClick) ? e : U,
                                          size: 'l',
                                          radius: 'xxxl',
                                          className: O().button,
                                          'data-test-id': c.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                          children: null != (t = null == B ? void 0 : B.buttonLabel) ? t : (0, n.jsx)(s.A, { id: 'interface-actions.confirm' }),
                                      }),
                                  });
                        }, [B, G, null == i ? void 0 : i.entityType, null == i ? void 0 : i.type, U, H]);
                    return (0, n.jsx)('div', {
                        className: (0, r.$)(O().root, C),
                        'data-test-id': c.OA.disclaimer.DISCLAIMER_CONTENT,
                        children: (0, n.jsxs)('div', { className: O().container, children: [K, z] }),
                    });
                });
        },
        21424: (e, t, a) => {
            'use strict';
            a.d(t, { k: () => n });
            let n = (e, t) => (e.langs.includes(t) ? t : e.defaultLang);
        },
        28806: (e) => {
            e.exports = {
                root: 'Disclaimer_root__ciLA2',
                container: 'Disclaimer_container__cB_wK',
                title: 'Disclaimer_title__I5hOj',
                text: 'Disclaimer_text__2Yo3R',
                mark: 'Disclaimer_mark__G648V',
                markIcon: 'Disclaimer_markIcon__QhhH6',
                link: 'Disclaimer_link__4UMOz',
                buttons: 'Disclaimer_buttons__mpL9o',
                button: 'Disclaimer_button__qIuMB',
                shimmer: 'Disclaimer_shimmer__Bg0HE',
            };
        },
        29201: (e, t, a) => {
            'use strict';
            a.d(t, { H: () => r });
            var n = a(56018);
            let r = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                return e.map((e) => ((0, n.C)(e) ? e : void 0)).filter((e) => void 0 !== e);
            };
        },
        30144: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => h });
            var n = a(53548),
                r = a(58390),
                i = a(51611),
                l = a(65523);
            let s = {
                other: {
                    'apple-mobile-web-app-capable': 'yes',
                    'apple-mobile-web-app-status-bar-style': 'black',
                    'apple-mobile-web-app-title': 'Яндекс Музыка',
                    robots: 'noyaca',
                },
            };
            var c = a(46511);
            async function o() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : { fullUrl: null, locale: null, url: null, tld: 'net', host: 'music.yandex.ru' },
                    t = await (0, c.W)(e.locale);
                return {
                    ...s,
                    title: t({ id: 'metadata.yandex-music-default-title' }),
                    description: t({ id: 'metadata.yandex-music-default-description' }),
                    alternates: { canonical: e.canonical },
                };
            }
            var u = a(88349),
                d = a(91241);
            let g = (e, t) => {
                    let a = window.document.querySelector('meta['.concat(e, '="').concat(t, '"]'));
                    if (a) return a;
                    let n = window.document.createElement('meta');
                    return (n.setAttribute(e, t), n);
                },
                p = (e) => {
                    let { title: t, description: a, openGraph: n } = e;
                    if (('string' == typeof t && (window.document.title = t), 'string' == typeof a)) {
                        let e = g('name', 'description');
                        (e.setAttribute('content', a), window.document.head.appendChild(e));
                    }
                    let r = '';
                    if (n) {
                        let e = 'string' == typeof n.title ? n.title : '',
                            t = 'string' == typeof n.description ? n.description : '',
                            a = Array.isArray(n.images) ? n.images[0] : null;
                        r = a && 'object' == typeof a && 'url' in a ? String(a.url) : '';
                        let i = g('property', 'og:title'),
                            l = g('property', 'og:description'),
                            s = g('property', 'og:image');
                        (i.setAttribute('content', e),
                            l.setAttribute('content', t),
                            s.setAttribute('content', r),
                            window.document.head.appendChild(i),
                            window.document.head.appendChild(l),
                            window.document.head.appendChild(s));
                    }
                },
                h = (e) => {
                    let { language: t } = (0, i.h)(),
                        a = (0, l.U)(),
                        s = (0, r.usePathname)(),
                        c = (0, r.useSearchParams)().toString();
                    (0, n.useEffect)(() => {
                        if (!e) return;
                        let n = !0,
                            r = ((e, t) => ({ fullUrl: e.href, locale: new Intl.Locale(t), url: e.pathname, tld: (0, u.f)(e.host) || d.l, host: e.host }))(
                                window.location,
                                t,
                            ),
                            i = window.location.pathname + window.location.search,
                            l = () => n && i === window.location.pathname + window.location.search;
                        return (
                            (async () => {
                                try {
                                    let t = await e(r);
                                    if (!l() || !t) return;
                                    let a = 'string' == typeof t.title && t.title.trim() ? t.title : (await o(r)).title;
                                    l() && p({ ...t, title: a });
                                } catch (e) {
                                    if (!l()) return;
                                    a.error('[ClientMetadata] Failed to update metadata', { error: e });
                                    try {
                                        let e = await o(r);
                                        l() && p(e);
                                    } catch (e) {
                                        l() && a.error('[ClientMetadata] Failed to load fallback metadata', { error: e });
                                    }
                                }
                            })(),
                            () => {
                                n = !1;
                            }
                        );
                    }, [e, t, a, s, c]);
                };
        },
        45383: (e, t, a) => {
            'use strict';
            a.d(t, { S: () => i });
            var n = a(67174);
            let r = {
                    'ru-ru': 'https://music.yandex.ru',
                    'ru-kz': 'https://music.yandex.kz',
                    'ru-uz': 'https://music.yandex.uz',
                    'ru-by': 'https://music.yandex.by',
                    en: 'https://music.yandex.com',
                    'x-default': 'https://music.yandex.ru',
                },
                i = function (e, t) {
                    for (var a = arguments.length, i = Array(a > 2 ? a - 2 : 0), l = 2; l < a; l++) i[l - 2] = arguments[l];
                    let [s] = i,
                        c = '/' === e ? '' : e,
                        o = (e) => ({ ...(null != s ? s : {}), options: e }),
                        u = {},
                        { href: d } = (0, n.u)(c, o({ linkType: 'canonical', host: 'https://music.yandex.'.concat(t) }));
                    for (let [e, t] of Object.entries(r)) {
                        let { href: a } = (0, n.u)(c, o({ linkType: 'alternate', host: t, lang: e }));
                        u[e] = a;
                    }
                    return { canonical: d, languages: u };
                };
        },
        46511: (e, t, a) => {
            'use strict';
            a.d(t, { W: () => u });
            var n = a(27794),
                r = a(53548),
                i = a(72542),
                l = a(83602),
                s = a(21424),
                c = a(95330);
            let o = (0, r.cache)(async (e) => (0, c.M)(e, c.X)),
                u = async (e) => {
                    let t = (e || l.E.getDefaultLocale()).language,
                        a = (0, s.k)(i.pE[i.cy], t),
                        r = await o(a);
                    return (e, t) => {
                        let i = null == r ? void 0 : r[e.id],
                            l = '';
                        return ((Array.isArray(i) || 'string' == typeof i) && (l = new n.S(i, a).format(t)), Array.isArray(l) ? l.join('') : l);
                    };
                };
        },
        46646: (e, t, a) => {
            var n = { './en.json': [61263, 1263], './kk.json': [85218, 5218], './ru.json': [74721, 4721], './uz.json': [20075, 75] };
            function r(e) {
                if (!a.o(n, e))
                    return Promise.resolve().then(() => {
                        var t = Error("Cannot find module '" + e + "'");
                        throw ((t.code = 'MODULE_NOT_FOUND'), t);
                    });
                var t = n[e],
                    r = t[0];
                return a.e(t[1]).then(() => a.t(r, 19));
            }
            ((r.keys = () => Object.keys(n)), (r.id = 46646), (e.exports = r));
        },
        51072: (e, t, a) => {
            'use strict';
            a.d(t, { D: () => i });
            var n = a(4182),
                r = a(3150);
            let i = (e, t, a) => {
                switch (e) {
                    case r.j.YANDEX:
                        if (t === n.r.RU || t === n.r.KZ || t === n.r.KG) return 'https://ya.ru';
                        return;
                    case r.j.YANDEX_PROJECTS:
                        if (t === n.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(a);
                    case r.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(a);
                    case r.j.COPYRIGHT_HOLDER:
                        if (t === n.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(a);
                    case r.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(a);
                    case r.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case r.j.HELP:
                        if (t === n.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(a);
                    case r.j.PRIVACY_POLICY:
                        if (t === n.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(a);
                    case r.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === n.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case r.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === n.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case r.j.PAYWALL_CASHBACK_TERMS:
                        if (t === n.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case r.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case r.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(t, '/support/plus');
                }
            };
        },
        53073: (e, t, a) => {
            'use strict';
            function n() {
                return { appId: '117328825040925' };
            }
            a.d(t, { k: () => n });
        },
        56018: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => r });
            let n = new Set(Object.values(a(6801).M)),
                r = (e) => 'string' == typeof e && n.has(e);
        },
        57297: (e, t, a) => {
            'use strict';
            a.d(t, { i: () => i });
            var n = a(33580),
                r = a(83602);
            function i(e) {
                let { ogTitle: t, ogDescription: a, fullUrl: i, locale: l, ogImage: s, siteName: c, ogType: o, customImage: u } = e,
                    d = s ? { url: (0, n.lU)(s, 1e3, !0), width: 1e3, height: 1e3 } : void 0;
                return {
                    title: t,
                    description: a,
                    url: i,
                    ...(o && { type: o }),
                    siteName: c,
                    locale: (l || r.E.getDefaultLocale()).toString().replace('-', '_'),
                    images: d || u,
                };
            }
        },
        72542: (e, t, a) => {
            'use strict';
            a.d(t, { Xn: () => i, cy: () => r, pE: () => n });
            let n = {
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
                i = 'ru-RU';
        },
        77863: (e, t, a) => {
            'use strict';
            a.d(t, { W: () => n });
            var n = (function (e) {
                return ((e.APP = 'app'), (e.SUMMARY_LARGE_IMAGE = 'summary_large_image'), e);
            })({});
        },
        83418: (e, t, a) => {
            'use strict';
            function n(e) {
                let { host: t, url: a } = e;
                return a || (t ? 'https://'.concat(t, '/meta/home.jpg') : '');
            }
            a.d(t, { v: () => n });
        },
        83602: (e, t, a) => {
            'use strict';
            a.d(t, { E: () => d });
            var n = a(9519),
                r = a(72542),
                i = a(21424),
                l = a(4653);
            let s = (e) => l.U.parseAcceptLanguage(null != e ? e : void 0);
            var c = a(53470);
            let o = (e) => {
                var t;
                return null != (t = { ru: c.$.RU, en: c.$.EN, uz: c.$.UZ, kk: c.$.KK }[e]) ? t : c.$.RU;
            };
            var u = a(95330);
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
                    return o((0, i.k)(this.config, this.config.defaultLang));
                }
                getLanguage() {
                    return o((0, i.k)(this.config, this.language));
                }
                setLanguage(e) {
                    var t, a, n;
                    let r = (0, i.k)(this.config, e);
                    r !== (null == (t = this.storage) ? void 0 : t.get()) &&
                        (null == (a = this.storage) || a.set(r), null == (n = this.changeLanguageHandler) || n.onChangeLanguage(r));
                }
                getDictionary() {
                    if (!this.dictionary)
                        throw Error(
                            '\n                There is no downloaded CompiledTranslations!\n                I18NStorage.loadDictionary() must be called.\n            ',
                        );
                    return this.dictionary;
                }
                getAvailableLanguages() {
                    return this.config.langs.map((e) => o((0, i.k)(this.config, e)));
                }
                async loadDictionary() {
                    let e = (0, i.k)(this.config, this.language);
                    try {
                        this.dictionary = await (0, u.M)(e);
                    } catch (t) {
                        (t instanceof Error && this.logger.error(t, { language: e }), (this.dictionary = {}));
                    }
                    return this.dictionary;
                }
                constructor({ serverDetectedLocale: e, isBuildTypeDesktop: t, storage: a, changeLanguageHandler: c, logger: o }) {
                    let u;
                    if (
                        ((0, n._)(this, 'language', void 0),
                        (0, n._)(this, 'storage', void 0),
                        (0, n._)(this, 'dictionary', void 0),
                        (0, n._)(this, 'config', void 0),
                        (0, n._)(this, 'logger', void 0),
                        (0, n._)(this, 'changeLanguageHandler', void 0),
                        (0, n._)(this, 'serverDetectedLocale', void 0),
                        (this.storage = a),
                        (this.logger = o),
                        (this.changeLanguageHandler = c),
                        (this.serverDetectedLocale = e),
                        (this.config = r.pE[r.cy]),
                        t)
                    ) {
                        if ('undefined' != typeof navigator) {
                            var d;
                            let e;
                            u = ((e = this.config), new l.U({ brandConfig: e, enableWideLanguageSelectWithBrandLangs: !0 })).getLang({
                                cookieLang: (null == (d = this.storage) ? void 0 : d.get()) || void 0,
                                acceptLangs: s(navigator.languages.join()),
                            });
                        }
                    } else [u] = s(e) || [];
                    this.language = (0, i.k)(this.config, u);
                }
            }
        },
        91241: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => n });
            let n = 'ru';
        },
        95330: (e, t, a) => {
            'use strict';
            a.d(t, { M: () => o, X: () => c });
            var n = a(39499),
                r = a(72542);
            let i = async (e) => e.then((e) => e.default),
                l = r.pE[r.cy],
                s = l.langs.reduce((e, t) => (e.set(t, async () => i(a(3017)('./'.concat(t, '.json')))), e), new Map()),
                c = l.langs.reduce((e, t) => (e.set(t, async () => i(a(46646)('./'.concat(t, '.json')))), e), new Map()),
                o = async function (e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : s,
                        a = t.get(e),
                        r = t.get('ru');
                    if (a) return a();
                    if (r) return r();
                    throw new n.t('No translations for '.concat(e, ' or ru languages'));
                };
        },
        97434: (e, t, a) => {
            'use strict';
            a.d(t, { W: () => s });
            var n = a(18755),
                r = a(46422),
                i = a(4370),
                l = a(85587);
            let s = (e, t) => {
                let a = (0, r.W)();
                return (0, n.c)(() => {
                    var n;
                    (null == t || t(),
                        (null == e ? void 0 : e.type) === l.Z.UNSAFE && e.shouldHistoryBack && (a.canBack ? a.back() : a.replaceState({ href: i.Z.main.href })),
                        null == e || null == (n = e.onDisclaimerRejectHandler) || n.call(e));
                });
            };
        },
        99839: (e, t, a) => {
            'use strict';
            a.d(t, { m: () => n });
            let n = () => ({ year: 'numeric' });
        },
    },
]);

(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8660],
    {
        324: (e, t, a) => {
            'use strict';
            a.d(t, { X: () => i });
            var n = a(28166);
            function i(e) {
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
                i = a(77863);
            let r = '@yandexmusic';
            function l(e) {
                return e.cardType === i.W.SUMMARY_LARGE_IMAGE
                    ? { card: i.W.SUMMARY_LARGE_IMAGE, site: r, title: e.title, description: e.description }
                    : {
                          card: i.W.APP,
                          site: r,
                          title: e.title,
                          app: { id: { iphone: '520797969' }, name: e.appName, url: { iphone: ''.concat(n.Lz, '/').concat(e.url) } },
                      };
            }
        },
        3017: (e, t, a) => {
            var n = { './en.json': [28606, 8606], './kk.json': [29687, 9687], './ru.json': [66400, 6400], './uz.json': [39002, 9002] };
            function i(e) {
                if (!a.o(n, e))
                    return Promise.resolve().then(() => {
                        var t = Error("Cannot find module '" + e + "'");
                        throw ((t.code = 'MODULE_NOT_FOUND'), t);
                    });
                var t = n[e],
                    i = t[0];
                return a.e(t[1]).then(() => a.t(i, 19));
            }
            ((i.keys = () => Object.keys(n)), (i.id = 3017), (e.exports = i));
        },
        3685: (e, t, a) => {
            'use strict';
            a.d(t, { Q: () => i });
            var n = a(53548);
            let i = (e, t) => ({
                topColorStyle: (0, n.useMemo)(() => {
                    if (void 0 === t) return;
                    let a = t - 17;
                    return { '--average-color-background': e, transform: 'translateY('.concat(t >= 17 ? 0 : a, 'px)'), opacity: 1 };
                }, [t, e]),
                headerStyle: (0, n.useMemo)(() => ({ '--average-color-background': e }), [e]),
            });
        },
        8523: (e, t, a) => {
            'use strict';
            a.d(t, { x: () => u });
            var n = a(88800),
                i = a(84961),
                r = a(53548),
                l = a(48686),
                s = a(58522),
                o = a(72714),
                c = a(4465);
            let d = { [s.t.ARTIST_RECOMMENDATIONS_PROMO]: o.v, [s.t.SIMPLE_ARTIST_RECOMMENDATIONS_PROMO]: c.i },
                u = (0, i.PA)((e) => {
                    let {
                            block: t,
                            title: a,
                            impId: i,
                            getArtistRecommendationsPromo: s,
                            className: o,
                            containerClassName: c,
                            headerClassName: u,
                            headingVariant: g = 'h2',
                        } = e,
                        { type: _, meta: h, isLoaded: m, isNeededToLoad: p, isVisible: f, setOutdated: v } = t;
                    if (((0, l.W)({ enabled: f && m }), void 0 !== i && p && (0, r.use)(s({ impId: i, deduplicateNewReleases: !0 })), !f)) return null;
                    let x = d[_];
                    return (0, n.jsx)(x, {
                        ...t,
                        meta: { ...h, title: a },
                        isLoaded: m,
                        setOutdated: v,
                        className: o,
                        containerClassName: c,
                        headerClassName: u,
                        headingVariant: g,
                    });
                });
        },
        14533: (e) => {
            e.exports = {
                controlsContainer: 'CommonPageHeader_controlsContainer__4_h22',
                controls: 'CommonPageHeader_controls__c27E_',
                controls_withActionButton: 'CommonPageHeader_controls_withActionButton__pp0fV',
                controls_withPaywallButton: 'CommonPageHeader_controls_withPaywallButton__5xJUw',
                playControl: 'CommonPageHeader_playControl__gYOuR',
                playControl_withLogin: 'CommonPageHeader_playControl_withLogin__FL_L6',
            };
        },
        16472: (e) => {
            e.exports = {
                root: 'PageHeaderShimmer_root__kqSwa',
                cover: 'PageHeaderShimmer_cover__ay2cr',
                content: 'PageHeaderShimmer_content__SdBKK',
                info: 'PageHeaderShimmer_info__cZkS2',
                entityName: 'PageHeaderShimmer_entityName__tlWnA',
                title: 'PageHeaderShimmer_title__xKG4e',
                meta: 'PageHeaderShimmer_meta__YWx0m',
                controls: 'PageHeaderShimmer_controls__gPErM',
                desktopPlayButton: 'PageHeaderShimmer_desktopPlayButton__R7EmH',
                button: 'PageHeaderShimmer_button__13qrG',
            };
        },
        19049: (e, t, a) => {
            'use strict';
            function n(e, t) {
                let a = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2];
                if (e.length <= t) return e;
                let n = e.substring(0, t),
                    i = a ? n.lastIndexOf(' ') : t,
                    r = ~i ? n.substring(0, i) : n;
                return ''.concat(r, '...');
            }
            a.d(t, { Y: () => n });
        },
        21424: (e, t, a) => {
            'use strict';
            a.d(t, { k: () => n });
            let n = (e, t) => (e.langs.includes(t) ? t : e.defaultLang);
        },
        24586: (e, t, a) => {
            'use strict';
            a.d(t, { S: () => r });
            var n = a(88800),
                i = a(33580);
            let r = (e) => {
                let { value: t } = e,
                    a = { '@context': 'https://schema.org', ...t };
                return (0, n.jsx)('script', { type: 'application/ld+json', dangerouslySetInnerHTML: { __html: (0, i.Gr)(a) } });
            };
        },
        30144: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => h });
            var n = a(53548),
                i = a(58390),
                r = a(51611),
                l = a(65523);
            let s = {
                other: {
                    'apple-mobile-web-app-capable': 'yes',
                    'apple-mobile-web-app-status-bar-style': 'black',
                    'apple-mobile-web-app-title': 'Яндекс Музыка',
                    robots: 'noyaca',
                },
            };
            var o = a(46511);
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
            var d = a(88349),
                u = a(91241);
            let g = (e, t) => {
                    let a = window.document.querySelector('meta['.concat(e, '="').concat(t, '"]'));
                    if (a) return a;
                    let n = window.document.createElement('meta');
                    return (n.setAttribute(e, t), n);
                },
                _ = (e) => {
                    let { title: t, description: a, openGraph: n } = e;
                    if (('string' == typeof t && (window.document.title = t), 'string' == typeof a)) {
                        let e = g('name', 'description');
                        (e.setAttribute('content', a), window.document.head.appendChild(e));
                    }
                    let i = '';
                    if (n) {
                        let e = 'string' == typeof n.title ? n.title : '',
                            t = 'string' == typeof n.description ? n.description : '',
                            a = Array.isArray(n.images) ? n.images[0] : null;
                        i = a && 'object' == typeof a && 'url' in a ? String(a.url) : '';
                        let r = g('property', 'og:title'),
                            l = g('property', 'og:description'),
                            s = g('property', 'og:image');
                        (r.setAttribute('content', e),
                            l.setAttribute('content', t),
                            s.setAttribute('content', i),
                            window.document.head.appendChild(r),
                            window.document.head.appendChild(l),
                            window.document.head.appendChild(s));
                    }
                },
                h = (e) => {
                    let { language: t } = (0, r.h)(),
                        a = (0, l.U)(),
                        s = (0, i.usePathname)(),
                        o = (0, i.useSearchParams)().toString();
                    (0, n.useEffect)(() => {
                        if (!e) return;
                        let n = !0,
                            i = ((e, t) => ({ fullUrl: e.href, locale: new Intl.Locale(t), url: e.pathname, tld: (0, d.f)(e.host) || u.l, host: e.host }))(
                                window.location,
                                t,
                            ),
                            r = window.location.pathname + window.location.search,
                            l = () => n && r === window.location.pathname + window.location.search;
                        return (
                            (async () => {
                                try {
                                    let t = await e(i);
                                    if (!l() || !t) return;
                                    let a = 'string' == typeof t.title && t.title.trim() ? t.title : (await c(i)).title;
                                    l() && _({ ...t, title: a });
                                } catch (e) {
                                    if (!l()) return;
                                    a.error('[ClientMetadata] Failed to update metadata', { error: e });
                                    try {
                                        let e = await c(i);
                                        l() && _(e);
                                    } catch (e) {
                                        l() && a.error('[ClientMetadata] Failed to load fallback metadata', { error: e });
                                    }
                                }
                            })(),
                            () => {
                                n = !1;
                            }
                        );
                    }, [e, t, a, s, o]);
                };
        },
        33169: (e, t, a) => {
            'use strict';
            a.d(t, { R: () => N });
            // for PulseSync: BEGIN imports for native addon header title items
            var pulseSyncHeaderReact = a(53548),
                pulseSyncHeaderJsx = a(88800),
                pulseSyncHeaderText = a(24767),
                pulseSyncHeaderIcon = a(19696);
            // for PulseSync: END imports for native addon header title items
            var n = a(88800),
                i = a(65724),
                r = a(84961),
                l = a(53548),
                s = a(50987),
                o = a(17392),
                c = a(18755),
                d = a(65840),
                u = a(31006),
                g = a(19696),
                _ = a(97674),
                h = a(24767),
                m = a(63807);
            let p = (e) => {
                let { children: t, title: a, className: i } = e,
                    { setTitleElement: r, setTitle: s } = (0, l.useContext)(m.B),
                    o = (0, l.useRef)(null);
                return (
                    (0, l.useEffect)(() => {
                        ((null == o ? void 0 : o.current) && r(o), a && s(a));
                    }, [o, a, r, s]),
                    (0, l.useEffect)(
                        () => () => {
                            s('');
                        },
                        [s],
                    ),
                    (0, n.jsx)('div', { ref: o, className: i, children: t })
                );
            };
            var f = a(78940),
                v = a(72288),
                x = a(91292),
                y = a(59378),
                w = a(48100),
                L = a.n(w);
            let N = (0, r.PA)((e) => {
                // for PulseSync: BEGIN refresh header titles when native addon slots change
                let [, pulseSyncSetHeaderSlotRevision] = (0, pulseSyncHeaderReact.useState)(0);
                (0, pulseSyncHeaderReact.useEffect)(() => {
                    const onNativeSlotChange = (e) => {
                        if (e.detail === 'headerTitleItems') pulseSyncSetHeaderSlotRevision((e) => e + 1);
                    };
                    document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    pulseSyncSetHeaderSlotRevision((e) => e + 1);
                    return () => document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                }, []);
                // for PulseSync: END refresh header titles when native addon slots change
                let {
                        title: t = '',
                        'aria-labelledby': a,
                        canChange: r = !1,
                        onChange: m,
                        maxTitleLength: w,
                        version: N = '',
                        onVersionClick: T,
                        className: b,
                        headingVariant: k = 'h2',
                        withHeadingClamp: H = !0,
                        link: P,
                        onTitleLinkClick: j,
                    } = e,
                    {
                        settings: { isMobile: C },
                    } = (0, v.g)(),
                    { formatMessage: A } = (0, s.A)(),
                    [E, B] = (0, l.useState)(!1),
                    S = (0, l.useRef)(null),
                    I = t.length + N.length > 25,
                    R = (0, f.Z)(null != P ? P : ''),
                    W = (0, c.c)((e) => {
                        (null == j || j(), R(e));
                    }),
                    M = (0, l.useMemo)(
                        () =>
                            C
                                ? { font: L().font_mobile, iconLink: L().arrowWrapper_mobile }
                                : I
                                  ? { font: L().font_long, iconLink: L().arrowWrapper_long }
                                  : { font: L().font_short, iconLink: L().arrowWrapper_short },
                        [C, I],
                    ),
                    O = !C && r && E,
                    D = (0, l.useCallback)(() => {
                        var e;
                        (B(!0), null == (e = S.current) || e.focus());
                    }, []),
                    U = (0, l.useCallback)(
                        (e) => {
                            (B(!1), null == m || m(e));
                        },
                        [m],
                    ),
                    z = (0, d.L)(() =>
                        (0, n.jsx)('span', {
                            className: (0, i.$)(L().arrowWrapper, M.iconLink),
                            children: (0, n.jsx)(g.t, { className: L().titleWithLinkIcon, size: 'xs', variant: 'arrowRight' }),
                        }),
                    ),
                    F = (0, d.L)(() =>
                        (0, n.jsxs)(_.t, {
                            variant: k,
                            id: a,
                            lineClamp: C && H ? 2 : void 0,
                            className: (0, i.$)(L().heading, { [L().heading_withVersion]: N }),
                            'data-test-id': o.e8.pageHeader.ENTITY_TITLE,
                            children: [
                                (0, n.jsx)(h.t, { className: (0, i.$)(L().font, M.font, L().title), variant: 'span', children: t }),
                                N &&
                                    (0, n.jsx)(h.t, {
                                        onClick: T,
                                        className: (0, i.$)(L().font, M.font, L().version, { [L().version_withOtherVersions]: T }),
                                        variant: 'span',
                                        'data-test-id': o.e8.pageHeader.ENTITY_VERSION,
                                        children: ' '.concat(N),
                                    }),
                                P && !C && z,
                            ],
                        }),
                    ),
                    $ = (0, d.L)(() =>
                        P
                            ? (0, n.jsxs)(x.N, {
                                  className: L().titleWithLink,
                                  containerClassName: L().linkContainer,
                                  textClassName: L().linkText,
                                  href: P,
                                  onClick: W,
                                  children: [F, C && z],
                              })
                            : F,
                    );
                // for PulseSync: BEGIN render native addon items beside header titles
                const pulseSyncInjectHeaderTitleItems = (items) =>
                    window.pulsesyncApi?.injectNativeSlotItems?.('headerTitleItems', items, {
                        eventDetail: null,
                        renderItem: ({ key, payload }) => {
                            const text = String(payload?.text ?? '').trim(),
                                icon = String(payload?.icon ?? '').trim(),
                                label = String(payload?.label ?? text).trim();
                            if (!text && !icon) return null;
                            return (0, pulseSyncHeaderJsx.jsxs)(
                                pulseSyncHeaderText.t,
                                {
                                    variant: 'span',
                                    type: 'text',
                                    size: 's',
                                    weight: 'medium',
                                    ...(label
                                        ? {
                                              'aria-label': label,
                                          }
                                        : {}),
                                    'data-pulsesync-addon-header-item': 'title',
                                    children: [
                                        icon &&
                                            (0, pulseSyncHeaderJsx.jsx)(pulseSyncHeaderIcon.t, {
                                                variant: icon,
                                                size: 'xxs',
                                            }),
                                        text,
                                    ],
                                },
                                key,
                            );
                        },
                    }) ?? items;
                // for PulseSync: END render native addon items beside header titles
                return (0, n.jsxs)(n.Fragment, {
                    children: [
                        !O &&
                            (0, n.jsxs)('div', {
                                className: (0, i.$)(L().root, b),
                                // for PulseSync: BEGIN inject native addon items into the header title
                                children: pulseSyncInjectHeaderTitleItems([
                                    (0, n.jsx)(p, { title: t, className: L().stickyTitle, children: $ }),
                                    r &&
                                        (0, n.jsx)('div', {
                                            className: (0, i.$)(L().editButton, { [L().editButton_centered]: !I && !C }),
                                            children: (0, n.jsx)(u.t, {
                                                onClick: D,
                                                'aria-label': A({ id: 'playlist-actions.change-title' }),
                                                icon: (0, n.jsx)(g.t, { size: 'xxs', variant: 'pencil' }),
                                                size: 's',
                                                radius: 'round',
                                                'data-test-id': o.e8.pageHeader.EDIT_TITLE_BUTTON,
                                            }),
                                        }),
                                ]),
                                // for PulseSync: END inject native addon items into the header title
                            }),
                        O &&
                            (0, n.jsx)('div', {
                                className: L().textFieldContainer,
                                children: (0, n.jsx)(y.A, {
                                    text: t,
                                    className: (0, i.$)(L().font, M.font, L().textField, L().title, { [L().textField_long]: I && !C }),
                                    onChangeFinish: U,
                                    maxTextLength: w,
                                    minTextLength: 1,
                                    placeholder: A({ id: 'playlist-actions.enter-title' }),
                                    shouldFinishOnKeyPress: !0,
                                    withOutline: !0,
                                }),
                            }),
                    ],
                });
            });
        },
        45383: (e, t, a) => {
            'use strict';
            a.d(t, { S: () => r });
            var n = a(67174);
            let i = {
                    'ru-ru': 'https://music.yandex.ru',
                    'ru-kz': 'https://music.yandex.kz',
                    'ru-uz': 'https://music.yandex.uz',
                    'ru-by': 'https://music.yandex.by',
                    en: 'https://music.yandex.com',
                    'x-default': 'https://music.yandex.ru',
                },
                r = function (e, t) {
                    for (var a = arguments.length, r = Array(a > 2 ? a - 2 : 0), l = 2; l < a; l++) r[l - 2] = arguments[l];
                    let [s] = r,
                        o = '/' === e ? '' : e,
                        c = (e) => ({ ...(null != s ? s : {}), options: e }),
                        d = {},
                        { href: u } = (0, n.u)(o, c({ linkType: 'canonical', host: 'https://music.yandex.'.concat(t) }));
                    for (let [e, t] of Object.entries(i)) {
                        let { href: a } = (0, n.u)(o, c({ linkType: 'alternate', host: t, lang: e }));
                        d[e] = a;
                    }
                    return { canonical: u, languages: d };
                };
        },
        46511: (e, t, a) => {
            'use strict';
            a.d(t, { W: () => d });
            var n = a(27794),
                i = a(53548),
                r = a(72542),
                l = a(83602),
                s = a(21424),
                o = a(95330);
            let c = (0, i.cache)(async (e) => (0, o.M)(e, o.X)),
                d = async (e) => {
                    let t = (e || l.E.getDefaultLocale()).language,
                        a = (0, s.k)(r.pE[r.cy], t),
                        i = await c(a);
                    return (e, t) => {
                        let r = null == i ? void 0 : i[e.id],
                            l = '';
                        return ((Array.isArray(r) || 'string' == typeof r) && (l = new n.S(r, a).format(t)), Array.isArray(l) ? l.join('') : l);
                    };
                };
        },
        46646: (e, t, a) => {
            var n = { './en.json': [61263, 1263], './kk.json': [85218, 5218], './ru.json': [74721, 4721], './uz.json': [20075, 75] };
            function i(e) {
                if (!a.o(n, e))
                    return Promise.resolve().then(() => {
                        var t = Error("Cannot find module '" + e + "'");
                        throw ((t.code = 'MODULE_NOT_FOUND'), t);
                    });
                var t = n[e],
                    i = t[0];
                return a.e(t[1]).then(() => a.t(i, 19));
            }
            ((i.keys = () => Object.keys(n)), (i.id = 46646), (e.exports = i));
        },
        48100: (e) => {
            e.exports = {
                root: 'PageHeaderTitle_root__ESu2q',
                editButton: 'PageHeaderTitle_editButton__KF4eh',
                editButton_centered: 'PageHeaderTitle_editButton_centered__W9EwU',
                textField: 'PageHeaderTitle_textField__LXJ3X',
                textField_long: 'PageHeaderTitle_textField_long__ReeJz',
                title: 'PageHeaderTitle_title__caKyB',
                version: 'PageHeaderTitle_version__g5BeO',
                version_withOtherVersions: 'PageHeaderTitle_version_withOtherVersions__Amfwk',
                heading: 'PageHeaderTitle_heading__UADXi',
                heading_withVersion: 'PageHeaderTitle_heading_withVersion__jw12r',
                textFieldContainer: 'PageHeaderTitle_textFieldContainer__FSD_B',
                font_long: 'PageHeaderTitle_font_long__q9Leq',
                font_short: 'PageHeaderTitle_font_short__76VRG',
                font_mobile: 'PageHeaderTitle_font_mobile__M1__v',
                stickyTitle: 'PageHeaderTitle_stickyTitle__CL1m4',
                titleWithLinkIcon: 'PageHeaderTitle_titleWithLinkIcon__mBP_B',
                titleWithLink: 'PageHeaderTitle_titleWithLink__pJZN5',
                linkContainer: 'PageHeaderTitle_linkContainer__KUyIF',
                linkText: 'PageHeaderTitle_linkText__rSUmw',
                arrowWrapper: 'PageHeaderTitle_arrowWrapper__cadS3',
                arrowWrapper_long: 'PageHeaderTitle_arrowWrapper_long__xhAjB',
                arrowWrapper_short: 'PageHeaderTitle_arrowWrapper_short__45ema',
                arrowWrapper_mobile: 'PageHeaderTitle_arrowWrapper_mobile__iYnjq',
            };
        },
        50327: (e, t, a) => {
            'use strict';
            a.d(t, { y: () => l });
            var n = a(33580),
                i = a(8655),
                r = a(69704);
            let l = (e) => {
                let { theme: t } = (0, r.W)();
                if (e) {
                    let { r: a, g: r, b: l } = (0, n.E2)(e),
                        s = t === i.S.Light ? 0.15 : 0.7;
                    return 'rgba('.concat(a, ', ').concat(r, ', ').concat(l, ', ').concat(s, ')');
                }
            };
        },
        57297: (e, t, a) => {
            'use strict';
            a.d(t, { i: () => r });
            var n = a(33580),
                i = a(83602);
            function r(e) {
                let { ogTitle: t, ogDescription: a, fullUrl: r, locale: l, ogImage: s, siteName: o, ogType: c, customImage: d } = e,
                    u = s ? { url: (0, n.lU)(s, 1e3, !0), width: 1e3, height: 1e3 } : void 0;
                return {
                    title: t,
                    description: a,
                    url: r,
                    ...(c && { type: c }),
                    siteName: o,
                    locale: (l || i.E.getDefaultLocale()).toString().replace('-', '_'),
                    images: u || d,
                };
            }
        },
        72542: (e, t, a) => {
            'use strict';
            a.d(t, { Xn: () => r, cy: () => i, pE: () => n });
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
                i = 'yandex',
                r = 'ru-RU';
        },
        77863: (e, t, a) => {
            'use strict';
            a.d(t, { W: () => n });
            var n = (function (e) {
                return ((e.APP = 'app'), (e.SUMMARY_LARGE_IMAGE = 'summary_large_image'), e);
            })({});
        },
        83602: (e, t, a) => {
            'use strict';
            a.d(t, { E: () => u });
            var n = a(9519),
                i = a(72542),
                r = a(21424),
                l = a(4653);
            let s = (e) => l.U.parseAcceptLanguage(null != e ? e : void 0);
            var o = a(53470);
            let c = (e) => {
                var t;
                return null != (t = { ru: o.$.RU, en: o.$.EN, uz: o.$.UZ, kk: o.$.KK }[e]) ? t : o.$.RU;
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
                    return c((0, r.k)(this.config, this.config.defaultLang));
                }
                getLanguage() {
                    return c((0, r.k)(this.config, this.language));
                }
                setLanguage(e) {
                    var t, a, n;
                    let i = (0, r.k)(this.config, e);
                    i !== (null == (t = this.storage) ? void 0 : t.get()) &&
                        (null == (a = this.storage) || a.set(i), null == (n = this.changeLanguageHandler) || n.onChangeLanguage(i));
                }
                getDictionary() {
                    if (!this.dictionary)
                        throw Error(
                            '\n                There is no downloaded CompiledTranslations!\n                I18NStorage.loadDictionary() must be called.\n            ',
                        );
                    return this.dictionary;
                }
                getAvailableLanguages() {
                    return this.config.langs.map((e) => c((0, r.k)(this.config, e)));
                }
                async loadDictionary() {
                    let e = (0, r.k)(this.config, this.language);
                    try {
                        this.dictionary = await (0, d.M)(e);
                    } catch (t) {
                        (t instanceof Error && this.logger.error(t, { language: e }), (this.dictionary = {}));
                    }
                    return this.dictionary;
                }
                constructor({ serverDetectedLocale: e, isBuildTypeDesktop: t, storage: a, changeLanguageHandler: o, logger: c }) {
                    let d;
                    if (
                        ((0, n._)(this, 'language', void 0),
                        (0, n._)(this, 'storage', void 0),
                        (0, n._)(this, 'dictionary', void 0),
                        (0, n._)(this, 'config', void 0),
                        (0, n._)(this, 'logger', void 0),
                        (0, n._)(this, 'changeLanguageHandler', void 0),
                        (0, n._)(this, 'serverDetectedLocale', void 0),
                        (this.storage = a),
                        (this.logger = c),
                        (this.changeLanguageHandler = o),
                        (this.serverDetectedLocale = e),
                        (this.config = i.pE[i.cy]),
                        t)
                    ) {
                        if ('undefined' != typeof navigator) {
                            var u;
                            let e;
                            d = ((e = this.config), new l.U({ brandConfig: e, enableWideLanguageSelectWithBrandLangs: !0 })).getLang({
                                cookieLang: (null == (u = this.storage) ? void 0 : u.get()) || void 0,
                                acceptLangs: s(navigator.languages.join()),
                            });
                        }
                    } else [d] = s(e) || [];
                    this.language = (0, r.k)(this.config, d);
                }
            }
        },
        85904: (e) => {
            e.exports = {
                root: 'PageHeaderBase_root__xMIBu',
                root_withCover: 'PageHeaderBase_root_withCover__JIKxy',
                root_withCoverAndLogo: 'PageHeaderBase_root_withCoverAndLogo__nsTU2',
                logo: 'PageHeaderBase_logo__pD3fg',
                coverCell: 'PageHeaderBase_coverCell__nBx4c',
                content: 'PageHeaderBase_content___DNyv',
                info: 'PageHeaderBase_info__GRcah',
                entityContainer: 'PageHeaderBase_entityContainer__BDwxT',
                title_withDisclaimerLabel: 'PageHeaderBase_title_withDisclaimerLabel__Apuhc',
                entityName: 'PageHeaderBase_entityName__9Sj_Q',
                disclaimerLabel: 'PageHeaderBase_disclaimerLabel___2wo6',
                meta: 'PageHeaderBase_meta__bMvfR',
                meta_withDisclaimerLabel: 'PageHeaderBase_meta_withDisclaimerLabel__nxckS',
                controls: 'PageHeaderBase_controls__HzGgE',
                buttonContainer: 'PageHeaderBase_buttonContainer__Ad8ha',
                button: 'PageHeaderBase_button__lCrTR',
                bonusText: 'PageHeaderBase_bonusText__I43It',
                giftIcon: 'PageHeaderBase_giftIcon__uDQIG',
                oneClickDisclaimerText: 'PageHeaderBase_oneClickDisclaimerText__TGbFd',
            };
        },
        88894: (e, t, a) => {
            'use strict';
            a.d(t, { c: () => u });
            var n = a(88800),
                i = a(65724),
                r = a(84961),
                l = a(53548),
                s = a(1952),
                o = a(72288),
                c = a(16472),
                d = a.n(c);
            let u = (0, r.PA)((e) => {
                let { className: t, coverRadius: a = 'm', isActive: r } = e,
                    {
                        settings: { isMobile: c },
                    } = (0, o.g)(),
                    u = (0, l.useMemo)(
                        () =>
                            c
                                ? (0, n.jsxs)('div', {
                                      className: d().controls,
                                      children: [
                                          (0, n.jsx)(s.W, { className: d().button, radius: 'round', isActive: r }),
                                          (0, n.jsx)(s.W, { className: d().button, radius: 'round', isActive: r }),
                                          (0, n.jsx)(s.W, { className: d().button, radius: 'round', isActive: r }),
                                      ],
                                  })
                                : (0, n.jsxs)('div', {
                                      className: d().controls,
                                      children: [
                                          (0, n.jsx)(s.W, { className: d().desktopPlayButton, isActive: r }),
                                          (0, n.jsx)(s.W, { className: d().button, radius: 'round', isActive: r }),
                                          (0, n.jsx)(s.W, { className: d().button, radius: 'round', isActive: r }),
                                          (0, n.jsx)(s.W, { className: d().button, radius: 'round', isActive: r }),
                                      ],
                                  }),
                        [r, c],
                    );
                return (0, n.jsxs)('div', {
                    className: (0, i.$)(d().root, t),
                    children: [
                        (0, n.jsx)(s.W, { className: d().cover, radius: a, isActive: r }),
                        (0, n.jsxs)('div', {
                            className: d().content,
                            children: [
                                (0, n.jsxs)('div', {
                                    className: d().info,
                                    children: [
                                        (0, n.jsx)(s.W, { className: d().entityName, radius: 's', isActive: r }),
                                        (0, n.jsx)(s.W, { className: d().title, radius: 'xl', isActive: r }),
                                        (0, n.jsx)(s.W, { className: d().meta, radius: 's', isActive: r }),
                                    ],
                                }),
                                u,
                            ],
                        }),
                    ],
                });
            });
        },
        91241: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => n });
            let n = 'ru';
        },
        93554: (e, t, a) => {
            'use strict';
            a.d(t, { k: () => T });
            // for PulseSync: BEGIN imports for native addon header action buttons and tooltips
            var pulseSyncHeaderReact = a(53548),
                pulseSyncHeaderJsx = a(88800),
                pulseSyncHeaderIcon = a(19696),
                pulseSyncHeaderButton = a(31006),
                pulseSyncHeaderTooltip = a(94398);
            // for PulseSync: END imports for native addon header action buttons and tooltips
            var n = a(88800),
                i = a(65724),
                r = a(84961),
                l = a(53548),
                s = a(74648),
                o = a(17392),
                c = a(88542),
                d = a(19696),
                u = a(37322),
                g = a(24767),
                _ = a(44450),
                h = a(26e3),
                m = a(40210),
                p = a(86462),
                f = a(91051),
                v = a(7628),
                x = a(85904),
                y = a.n(x),
                w = a(33169);
            let L = 'entity-header-block-controls',
                N = (0, r.PA)((e) => {
                    // for PulseSync: BEGIN refresh header action buttons when native addon slots change
                    let [, pulseSyncSetHeaderSlotRevision] = (0, pulseSyncHeaderReact.useState)(0);
                    (0, pulseSyncHeaderReact.useEffect)(() => {
                        const onNativeSlotChange = (e) => {
                            if (e.detail === 'headerActions') pulseSyncSetHeaderSlotRevision((e) => e + 1);
                        };
                        document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                        pulseSyncSetHeaderSlotRevision((e) => e + 1);
                        return () => document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    }, []);
                    // for PulseSync: END refresh header action buttons when native addon slots change
                    let {
                            'aria-labelledby': t,
                            entityName: a,
                            title: r,
                            meta: _,
                            controls: h,
                            className: m,
                            forwardRef: x,
                            canChangeTitle: N = !1,
                            maxTitleLength: T,
                            onTitleChange: b,
                            cover: k,
                            version: H,
                            onVersionClick: P,
                            disclaimerLabel: j,
                            entityNameIcon: C,
                            headingVariant: A,
                            titleClassName: E,
                            metaClassName: B,
                            contentClassName: S,
                            withHeadingClamp: I,
                            entityNameClassName: R,
                            logo: W,
                            coverCellClassName: M,
                            infoClassName: O,
                            linkTitle: D,
                            onTitleLinkClick: U,
                            showMobileLoginButton: z,
                            showMobileSubscriptionButton: F,
                        } = e,
                        [$, G] = (0, c.d)(),
                        {
                            openPaymentWidgetModal: V,
                            mainText: K,
                            mainTextA11y: Y,
                            isShimmerActive: X,
                            isShimmerVisible: Z,
                            oneClickAvailable: q,
                            oneClickDisclaimerText: J,
                            oneClickDisclaimerTextA11y: Q,
                        } = (0, p.D)({ storeName: 'music', isEnabled: !!F, offerElement: { element: $, intersectionPropertyId: L } }),
                        ee = (0, l.useMemo)(
                            () =>
                                j
                                    ? (0, n.jsx)('div', {
                                          className: y().entityContainer,
                                          children: (0, n.jsx)(u.t, {
                                              size: 'm',
                                              className: y().disclaimerLabel,
                                              'data-test-id': o.e8.pageHeader.DISCLAIMER_LABEL,
                                              children: j,
                                          }),
                                      })
                                    : (0, n.jsxs)(g.t, {
                                          variant: 'div',
                                          type: 'text',
                                          size: 'm',
                                          weight: 'medium',
                                          className: (0, i.$)(y().entityName, R),
                                          'data-test-id': o.e8.pageHeader.ENTITY_NAME,
                                          children: [a, C],
                                      }),
                            [j, a, R, C],
                        );
                    // for PulseSync: BEGIN render native addon header action buttons
                    const pulseSyncInjectHeaderActionsItems = (items) =>
                        window.pulsesyncApi?.injectNativeSlotItems?.('headerActions', items, {
                            eventDetail: null,
                            renderItem: ({ key, payload, activate }) => {
                                const label = String(payload?.label ?? '').trim(),
                                    description = String(payload?.description ?? '').trim(),
                                    icon = String(payload?.icon ?? '').trim();
                                if (!label || !icon) return null;
                                return (0, pulseSyncHeaderJsx.jsx)(
                                    pulseSyncHeaderTooltip.k,
                                    {
                                        title: label,
                                        ...(description
                                            ? {
                                                  description,
                                              }
                                            : {}),
                                        children: (0, pulseSyncHeaderJsx.jsx)(pulseSyncHeaderButton.t, {
                                            radius: 'round',
                                            size: 'xs',
                                            variant: 'text',
                                            withRipple: !1,
                                            'aria-label': label,
                                            icon: (0, pulseSyncHeaderJsx.jsx)(pulseSyncHeaderIcon.t, {
                                                variant: icon,
                                                size: 'xxs',
                                            }),
                                            onClick: activate,
                                            'data-pulsesync-addon-header-action': '',
                                        }),
                                    },
                                    key,
                                );
                            },
                        }) ?? items;
                    // for PulseSync: END render native addon header action buttons
                    return (0, n.jsxs)('div', {
                        className: (0, i.$)(
                            y().root,
                            { [y().root_withCover]: (0, l.isValidElement)(k), [y().root_withCoverAndLogo]: (0, l.isValidElement)(W) && (0, l.isValidElement)(k) },
                            m,
                        ),
                        ref: x,
                        'data-test-id': o.e8.pageHeader.ENTITY_HEADER,
                        children: [
                            k && (0, n.jsx)('div', { className: (0, i.$)(y().coverCell, M), children: k }),
                            (0, n.jsxs)('div', {
                                className: (0, i.$)(y().content, S),
                                children: [
                                    (0, n.jsxs)('div', {
                                        className: (0, i.$)(y().info, O),
                                        children: [
                                            ee,
                                            (0, n.jsx)(w.R, {
                                                onTitleLinkClick: U,
                                                link: D,
                                                className: (0, i.$)(y().title, E, { [y().title_withDisclaimerLabel]: !!j }),
                                                title: r,
                                                'aria-labelledby': t,
                                                canChange: N,
                                                maxTitleLength: T,
                                                onChange: b,
                                                version: H,
                                                onVersionClick: P,
                                                headingVariant: A,
                                                withHeadingClamp: I,
                                            }),
                                            !!_ && (0, n.jsx)('div', { className: (0, i.$)(y().meta, { [y().meta_withDisclaimerLabel]: !!j }, B), children: _ }),
                                        ],
                                    }),
                                    // for PulseSync: BEGIN inject native addon items into the header action group
                                    (0, n.jsx)('div', {
                                        className: y().controls,
                                        'data-test-id': o.e8.pageHeader.BASE_PAGE_HEADER_CONTROLS,
                                        children: pulseSyncInjectHeaderActionsItems(Array.isArray(h) ? h : [h]),
                                    }),
                                    // for PulseSync: END inject native addon items into the header action group
                                    z &&
                                        (0, n.jsxs)('div', {
                                            className: y().buttonContainer,
                                            children: [
                                                (0, n.jsx)(v.H, {
                                                    size: 'l',
                                                    variant: 'default',
                                                    buttonText: (0, n.jsx)(s.A, { id: 'authorization.enter-and-listen-button' }),
                                                    className: y().loginButton,
                                                    'data-test-id': o.e8.pageHeader.UNAUTHORIZED_BUTTON,
                                                }),
                                                (0, n.jsxs)(g.t, {
                                                    variant: 'div',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    className: y().bonusText,
                                                    children: [
                                                        (0, n.jsx)(d.t, { variant: 'gift', size: 'xxs', className: y().giftIcon }),
                                                        (0, n.jsx)(s.A, { id: 'payment.learn-personal-bonus' }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                    F &&
                                        (0, n.jsxs)('div', {
                                            className: y().buttonContainer,
                                            children: [
                                                (0, n.jsx)(f.b, {
                                                    mainText: K,
                                                    ariaLabel: Y,
                                                    mainTextFontSize: 'm',
                                                    ref: G,
                                                    onClick: V,
                                                    isShimmerActive: X,
                                                    isShimmerVisible: Z,
                                                    color: 'primary',
                                                    className: y().button,
                                                    'data-intersection-property-id': L,
                                                    'data-test-id': o.e8.pageHeader.FREEMIUM_BUTTON,
                                                }),
                                                q &&
                                                    (0, n.jsx)(g.t, {
                                                        variant: 'div',
                                                        size: 's',
                                                        weight: 'normal',
                                                        'aria-label': Q,
                                                        className: y().oneClickDisclaimerText,
                                                        'data-test-id': o.e8.pageHeader.DISCLAIMER_TEXT,
                                                        children: J,
                                                    }),
                                            ],
                                        }),
                                ],
                            }),
                            (0, l.isValidElement)(W) && (0, n.jsx)('div', { className: y().logo, children: W }),
                        ],
                    });
                }),
                T = (0, l.forwardRef)((e, t) =>
                    (0, n.jsx)(_.r, { page: h.l.ENTITY_HEADER, places: [m.R.BOTTOM_BUTTON], children: (0, n.jsx)(N, { forwardRef: t, ...e }) }),
                );
        },
        95330: (e, t, a) => {
            'use strict';
            a.d(t, { M: () => c, X: () => o });
            var n = a(39499),
                i = a(72542);
            let r = async (e) => e.then((e) => e.default),
                l = i.pE[i.cy],
                s = l.langs.reduce((e, t) => (e.set(t, async () => r(a(3017)('./'.concat(t, '.json')))), e), new Map()),
                o = l.langs.reduce((e, t) => (e.set(t, async () => r(a(46646)('./'.concat(t, '.json')))), e), new Map()),
                c = async function (e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : s,
                        a = t.get(e),
                        i = t.get('ru');
                    if (a) return a();
                    if (i) return i();
                    throw new n.t('No translations for '.concat(e, ' or ru languages'));
                };
        },
        98158: (e, t, a) => {
            'use strict';
            a.d(t, { m: () => _ });
            var n = a(88800),
                i = a(18755),
                r = a(27277),
                l = a(79546),
                s = a(87528),
                o = a(29595),
                c = a(74965),
                d = a(9630),
                u = a(72288);
            let g = (e) => {
                var t;
                return null == (t = e.data) ? void 0 : t.entityId;
            };
            function _(e, t, a, _) {
                let h = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : g,
                    { notify: m } = (0, c.l)(),
                    { fullscreenPlayer: p } = (0, u.g)(),
                    f = (0, d.e)();
                return (0, i.c)(() => {
                    let i = e.reduce((e, t) => {
                        let a = h(t);
                        return (a && e.push({ type: r.z4.Unloaded, meta: { id: a } }), e);
                    }, []);
                    if (!i.length) return;
                    switch (t) {
                        case l.N.LAST:
                            null == f || f.injectLast({ entitiesData: i, sourceContextData: null != a ? a : void 0 });
                            break;
                        case l.N.NEXT:
                            null == f || f.injectNext({ entitiesData: i, sourceContextData: null != a ? a : void 0 });
                    }
                    let c = p.isOpened ? o.u.FULLSCREEN_INFO : o.u.INFO;
                    m((0, n.jsx)(s.l, { entityVariant: _.entityVariant, variant: t, entityTitle: _.entityTitle, coverUri: _.coverUri }), { containerId: c });
                });
            }
        },
        99409: (e, t, a) => {
            'use strict';
            a.d(t, { q: () => n });
            let n = (e) => ({ controlSize: e ? 'l' : 's', iconSize: e ? 'm' : 'xxs' });
        },
    },
]);

(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1468],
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
        2218: (e, t, a) => {
            'use strict';
            a.d(t, { H: () => l });
            var r = a(28166),
                i = a(77863);
            let n = '@yandexmusic';
            function l(e) {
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
        3017: (e, t, a) => {
            var r = { './en.json': [28606, 8606], './kk.json': [29687, 9687], './ru.json': [66400, 6400], './uz.json': [39002, 9002] };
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
            ((i.keys = () => Object.keys(r)), (i.id = 3017), (e.exports = i));
        },
        3685: (e, t, a) => {
            'use strict';
            a.d(t, { Q: () => i });
            var r = a(53548);
            let i = (e, t) => ({
                topColorStyle: (0, r.useMemo)(() => {
                    if (void 0 === t) return;
                    let a = t - 17;
                    return { '--average-color-background': e, transform: 'translateY('.concat(t >= 17 ? 0 : a, 'px)'), opacity: 1 };
                }, [t, e]),
                headerStyle: (0, r.useMemo)(() => ({ '--average-color-background': e }), [e]),
            });
        },
        6473: (e) => {
            e.exports = {
                root: 'ArtistPage_root__QPg3p',
                averageColorBackground: 'ArtistPage_averageColorBackground__wXTSY',
                header: 'ArtistPage_header__tQnNe',
                content: 'ArtistPage_content__iZHVN',
                footer: 'ArtistPage_footer__8m6P9',
                carouselBlockHeader: 'ArtistPage_carouselBlockHeader__CtGDa',
                concertsBlock: 'ArtistPage_concertsBlock__1BfM8',
                carouselBlock: 'ArtistPage_carouselBlock__7tYRK',
            };
        },
        7628: (e, t, a) => {
            'use strict';
            a.d(t, { H: () => g });
            var r = a(88800),
                i = a(74648),
                n = a(58390),
                l = a(17392),
                s = a(18755),
                o = a(31006),
                d = a(24767),
                c = a(99890),
                u = a(4086),
                m = a(41928);
            let g = (e) => {
                let { size: t = 'm', variant: a = 'default', color: g = 'primary', withRipple: _ = !0, buttonText: h, isBlock: v, key: p, className: f } = e,
                    x = (0, n.useRouter)(),
                    b = (0, m.N)().get(u.QG),
                    y = (0, s.c)(() => {
                        b.authorizationUrl && ((0, c.uV)({ stage: 'attempt-start', trigger: 'user' }), x.push(b.authorizationUrl));
                    });
                return (0, r.jsx)(
                    o.t,
                    {
                        onClick: y,
                        className: f,
                        isBlock: v,
                        color: g,
                        variant: a,
                        size: t,
                        radius: 'xxxl',
                        withRipple: _,
                        'data-test-id': l.S7.UNAUTHORIZED_BUTTON,
                        children: h || (0, r.jsx)(d.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, r.jsx)(i.A, { id: 'authorization.enter-button' }) }),
                    },
                    p,
                );
            };
        },
        13012: (e, t, a) => {
            'use strict';
            a.d(t, { N: () => i });
            var r = a(19049);
            function i(e, t) {
                var a;
                return (0, r.Y)(e, null != (a = null == t ? void 0 : t.maxLength) ? a : 48, !!(null == t ? void 0 : t.truncateByLastSpace));
            }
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
            function r(e, t) {
                let a = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2];
                if (e.length <= t) return e;
                let r = e.substring(0, t),
                    i = a ? r.lastIndexOf(' ') : t,
                    n = ~i ? r.substring(0, i) : r;
                return ''.concat(n, '...');
            }
            a.d(t, { Y: () => r });
        },
        19697: (e) => {
            e.exports = {
                root: 'OfflineArtistPage_root__u1qco',
                important: 'OfflineArtistPage_important__Kt9GU',
                header: 'OfflineArtistPage_header__PR4N7',
                averageColorBackground: 'OfflineArtistPage_averageColorBackground__6WlL4',
                content: 'OfflineArtistPage_content__Y71zx',
                footer: 'OfflineArtistPage_footer__mB2rh',
            };
        },
        19998: (e, t, a) => {
            'use strict';
            a.d(t, { M: () => T });
            var r = a(88800),
                i = a(65724),
                n = a(84961),
                l = a(53548),
                s = a(74648),
                o = a(17392),
                d = a(18755),
                c = a(31006),
                u = a(97674),
                m = a(24767),
                g = a(4086),
                _ = a(41928),
                h = a(97434),
                v = a(46422),
                p = a(4370),
                f = a(78940),
                x = a(72288),
                b = a(85587),
                y = a(15253),
                j = a(90224),
                A = a(91292),
                k = a(28806),
                C = a.n(k);
            let N = {
                    [b.n.ALBUM]: (0, r.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-album' }),
                    [b.n.PODCAST]: (0, r.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-podcast' }),
                    [b.n.ARTIST]: (0, r.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-artist' }),
                    [b.n.TRACK]: (0, r.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-track' }),
                    [b.n.AUDIOBOOK]: (0, r.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-audiobook' }),
                    [b.n.CLIP]: (0, r.jsx)(s.A, { id: 'extra-explicit.confirm-unsafe-clip' }),
                },
                T = (0, n.PA)((e) => {
                    var t;
                    let { titleId: a, modalState: n, data: k, onClose: T, className: L } = e,
                        w = null != k ? k : null == n ? void 0 : n.modalData,
                        P = (null == n ? void 0 : n.type) === b.Z.CONTENT_RESTRICTION ? n.contentRestrictionMark : null,
                        S = (0, v.W)(),
                        I = (0, f.Z)(p.Z.main.href),
                        H = (0, f.Z)(p.Z.settings.href),
                        { track: R, fullscreenPlayer: E, fullscreenVideoPlayer: B } = (0, x.g)(),
                        D = (0, _.N)().get(g.U2),
                        O = (0, d.c)(() => {
                            if (T) return T();
                            (S.canBack && S.back(), I());
                        }),
                        M = !P && (null == w || null == (t = w.details) ? void 0 : t.url) && w.details.text,
                        U = (0, d.c)(() => {
                            (null == T || T(), R.close(), E.close(), B.modal.isOpened && B.closeAndReset(), H());
                        }),
                        z = (0, d.c)(() => {
                            var e;
                            null == n || n.setConfirmUnsafeDisclaimer(!0);
                            let t = D.get(y.c.ExEx),
                                a = new Date(),
                                r = a.setMinutes(a.getMinutes() + 15),
                                i =
                                    null != (e = null == n ? void 0 : n.entityKey)
                                        ? e
                                        : ''.concat(null == n ? void 0 : n.entityType, '_').concat(null == n ? void 0 : n.entityId);
                            (t ? D.set(y.c.ExEx, [...t, i], { expires: new Date(r) }) : D.set(y.c.ExEx, [i], { expires: new Date(r) }),
                                null == T || T(),
                                (null == n ? void 0 : n.onDisclaimerConfirmHandler) && n.onDisclaimerConfirmHandler());
                        }),
                        W = (0, h.W)(n, T);
                    (0, l.useEffect)(
                        () => () => {
                            null == n || n.reset();
                        },
                        [n],
                    );
                    let F = (0, l.useMemo)(() => {
                            if (!P) return null;
                            let e = (0, r.jsx)(j.N, { variant: P, containerClassName: C().mark, className: C().markIcon });
                            return {
                                title: (0, r.jsx)(s.A, { id: 'extra-explicit.child-restriction-title' }),
                                description: (0, r.jsx)(s.A, { id: 'extra-explicit.child-restriction-description', values: { mark: e } }),
                                buttonLabel: (0, r.jsx)(s.A, { id: 'extra-explicit.child-restriction-open-settings' }),
                                onButtonClick: U,
                            };
                        }, [P, U]),
                        q = (0, l.useMemo)(() => {
                            if (w || F) {
                                var e, t, n, l;
                                return (0, r.jsxs)(r.Fragment, {
                                    children: [
                                        (0, r.jsx)(u.t, {
                                            id: a,
                                            variant: 'h4',
                                            size: 'l',
                                            className: (0, i.$)(C().title, C().text),
                                            'data-test-id': o.OA.disclaimer.DISCLAIMER_TITLE,
                                            children: null != (n = null == F ? void 0 : F.title) ? n : null == w ? void 0 : w.title,
                                        }),
                                        (0, r.jsx)(m.t, {
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'normal',
                                            className: C().text,
                                            'data-test-id': o.OA.disclaimer.DISCLAIMER_DESCRIPTION,
                                            children: null != (l = null == F ? void 0 : F.description) ? l : null == w ? void 0 : w.description,
                                        }),
                                        M &&
                                            (0, r.jsx)(A.N, {
                                                href: null == w || null == (e = w.details) ? void 0 : e.url,
                                                className: C().link,
                                                children: (0, r.jsx)(m.t, {
                                                    variant: 'span',
                                                    size: 'l',
                                                    weight: 'normal',
                                                    children: null == w || null == (t = w.details) ? void 0 : t.text,
                                                }),
                                            }),
                                    ],
                                });
                            }
                            return null;
                        }, [F, w, M, a]),
                        V = (0, l.useMemo)(() => {
                            var e, t;
                            return (null == n ? void 0 : n.type) === b.Z.UNSAFE
                                ? (0, r.jsxs)('div', {
                                      className: C().buttons,
                                      children: [
                                          (0, r.jsx)(c.t, {
                                              color: 'primary',
                                              onClick: W,
                                              size: 'l',
                                              radius: 'xxxl',
                                              className: C().button,
                                              'data-test-id': o.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                              children: (0, r.jsx)(s.A, { id: 'extra-explicit.reject-unsafe-entity' }),
                                          }),
                                          (0, r.jsx)(c.t, {
                                              color: 'secondary',
                                              onClick: z,
                                              size: 'l',
                                              radius: 'xxxl',
                                              className: C().button,
                                              'data-test-id': o.OA.disclaimer.DISCLAIMER_CONFIRM_BUTTON,
                                              children: n.entityType && N[n.entityType],
                                          }),
                                      ],
                                  })
                                : (0, r.jsx)('div', {
                                      className: C().buttons,
                                      children: (0, r.jsx)(c.t, {
                                          color: 'primary',
                                          onClick: null != (e = null == F ? void 0 : F.onButtonClick) ? e : O,
                                          size: 'l',
                                          radius: 'xxxl',
                                          className: C().button,
                                          'data-test-id': o.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                          children: null != (t = null == F ? void 0 : F.buttonLabel) ? t : (0, r.jsx)(s.A, { id: 'interface-actions.confirm' }),
                                      }),
                                  });
                        }, [F, z, null == n ? void 0 : n.entityType, null == n ? void 0 : n.type, O, W]);
                    return (0, r.jsx)('div', {
                        className: (0, i.$)(C().root, L),
                        'data-test-id': o.OA.disclaimer.DISCLAIMER_CONTENT,
                        children: (0, r.jsxs)('div', { className: C().container, children: [q, V] }),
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
        24303: (e) => {
            e.exports = {
                root: 'PageHeaderArtist_root__QhL_a',
                playControl: 'PageHeaderArtist_playControl__N_3l_',
                playControl_withLogin: 'PageHeaderArtist_playControl_withLogin__H4TCQ',
                trailerControl: 'PageHeaderArtist_trailerControl__BWQXJ',
                likeControl: 'PageHeaderArtist_likeControl__oEdXe',
                menuControl: 'PageHeaderArtist_menuControl__8qi0J',
                pinControl: 'PageHeaderArtist_pinControl__dQToz',
                donateControl: 'PageHeaderArtist_donateControl__EX63H',
                controls: 'PageHeaderArtist_controls__U_6g7',
                main: 'PageHeaderArtist_main__VNnip',
                brandedControl: 'PageHeaderArtist_brandedControl__b6qhV',
                meta: 'PageHeaderArtist_meta__ZAlx_',
                label: 'PageHeaderArtist_label__rXyrB',
                donationButtonTooltip: 'PageHeaderArtist_donationButtonTooltip__G7XtX',
                tooltipText: 'PageHeaderArtist_tooltipText__aYfaU',
                closeTooltip: 'PageHeaderArtist_closeTooltip__z2w_O',
            };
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
            a.d(t, { H: () => i });
            var r = a(56018);
            let i = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                return e.map((e) => ((0, r.C)(e) ? e : void 0)).filter((e) => void 0 !== e);
            };
        },
        30144: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => _ });
            var r = a(53548),
                i = a(58390),
                n = a(51611),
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
            async function d() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : { fullUrl: null, locale: null, url: null, tld: 'net', host: 'music.yandex.ru' },
                    t = await (0, o.W)(e.locale);
                return {
                    ...s,
                    title: t({ id: 'metadata.yandex-music-default-title' }),
                    description: t({ id: 'metadata.yandex-music-default-description' }),
                    alternates: { canonical: e.canonical },
                };
            }
            var c = a(88349),
                u = a(91241);
            let m = (e, t) => {
                    let a = window.document.querySelector('meta['.concat(e, '="').concat(t, '"]'));
                    if (a) return a;
                    let r = window.document.createElement('meta');
                    return (r.setAttribute(e, t), r);
                },
                g = (e) => {
                    let { title: t, description: a, openGraph: r } = e;
                    if (('string' == typeof t && (window.document.title = t), 'string' == typeof a)) {
                        let e = m('name', 'description');
                        (e.setAttribute('content', a), window.document.head.appendChild(e));
                    }
                    let i = '';
                    if (r) {
                        let e = 'string' == typeof r.title ? r.title : '',
                            t = 'string' == typeof r.description ? r.description : '',
                            a = Array.isArray(r.images) ? r.images[0] : null;
                        i = a && 'object' == typeof a && 'url' in a ? String(a.url) : '';
                        let n = m('property', 'og:title'),
                            l = m('property', 'og:description'),
                            s = m('property', 'og:image');
                        (n.setAttribute('content', e),
                            l.setAttribute('content', t),
                            s.setAttribute('content', i),
                            window.document.head.appendChild(n),
                            window.document.head.appendChild(l),
                            window.document.head.appendChild(s));
                    }
                },
                _ = (e) => {
                    let { language: t } = (0, n.h)(),
                        a = (0, l.U)(),
                        s = (0, i.usePathname)(),
                        o = (0, i.useSearchParams)().toString();
                    (0, r.useEffect)(() => {
                        if (!e) return;
                        let r = !0,
                            i = ((e, t) => ({ fullUrl: e.href, locale: new Intl.Locale(t), url: e.pathname, tld: (0, c.f)(e.host) || u.l, host: e.host }))(
                                window.location,
                                t,
                            ),
                            n = window.location.pathname + window.location.search,
                            l = () => r && n === window.location.pathname + window.location.search;
                        return (
                            (async () => {
                                try {
                                    let t = await e(i);
                                    if (!l() || !t) return;
                                    let a = 'string' == typeof t.title && t.title.trim() ? t.title : (await d(i)).title;
                                    l() && g({ ...t, title: a });
                                } catch (e) {
                                    if (!l()) return;
                                    a.error('[ClientMetadata] Failed to update metadata', { error: e });
                                    try {
                                        let e = await d(i);
                                        l() && g(e);
                                    } catch (e) {
                                        l() && a.error('[ClientMetadata] Failed to load fallback metadata', { error: e });
                                    }
                                }
                            })(),
                            () => {
                                r = !1;
                            }
                        );
                    }, [e, t, a, s, o]);
                };
        },
        31532: (e, t, a) => {
            'use strict';
            a.d(t, { c: () => r });
            let r = (e) => {
                var t;
                if (null == e ? void 0 : e.isForeignAgent) return null == (t = e.resolvedForeignAgentData) ? void 0 : t.title;
            };
        },
        33169: (e, t, a) => {
            'use strict';
            a.d(t, { R: () => A });
            // for PulseSync: BEGIN imports for native addon header title items
            var pulseSyncHeaderReact = a(53548),
                pulseSyncHeaderJsx = a(88800),
                pulseSyncHeaderText = a(24767),
                pulseSyncHeaderIcon = a(19696);
            // for PulseSync: END imports for native addon header title items
            var r = a(88800),
                i = a(65724),
                n = a(84961),
                l = a(53548),
                s = a(50987),
                o = a(17392),
                d = a(18755),
                c = a(65840),
                u = a(31006),
                m = a(19696),
                g = a(97674),
                _ = a(24767),
                h = a(63807);
            let v = (e) => {
                let { children: t, title: a, className: i } = e,
                    { setTitleElement: n, setTitle: s } = (0, l.useContext)(h.B),
                    o = (0, l.useRef)(null);
                return (
                    (0, l.useEffect)(() => {
                        ((null == o ? void 0 : o.current) && n(o), a && s(a));
                    }, [o, a, n, s]),
                    (0, l.useEffect)(
                        () => () => {
                            s('');
                        },
                        [s],
                    ),
                    (0, r.jsx)('div', { ref: o, className: i, children: t })
                );
            };
            var p = a(78940),
                f = a(72288),
                x = a(91292),
                b = a(59378),
                y = a(48100),
                j = a.n(y);
            let A = (0, n.PA)((e) => {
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
                        canChange: n = !1,
                        onChange: h,
                        maxTitleLength: y,
                        version: A = '',
                        onVersionClick: k,
                        className: C,
                        headingVariant: N = 'h2',
                        withHeadingClamp: T = !0,
                        link: L,
                        onTitleLinkClick: w,
                    } = e,
                    {
                        settings: { isMobile: P },
                    } = (0, f.g)(),
                    { formatMessage: S } = (0, s.A)(),
                    [I, H] = (0, l.useState)(!1),
                    R = (0, l.useRef)(null),
                    E = t.length + A.length > 25,
                    B = (0, p.Z)(null != L ? L : ''),
                    D = (0, d.c)((e) => {
                        (null == w || w(), B(e));
                    }),
                    O = (0, l.useMemo)(
                        () =>
                            P
                                ? { font: j().font_mobile, iconLink: j().arrowWrapper_mobile }
                                : E
                                  ? { font: j().font_long, iconLink: j().arrowWrapper_long }
                                  : { font: j().font_short, iconLink: j().arrowWrapper_short },
                        [P, E],
                    ),
                    M = !P && n && I,
                    U = (0, l.useCallback)(() => {
                        var e;
                        (H(!0), null == (e = R.current) || e.focus());
                    }, []),
                    z = (0, l.useCallback)(
                        (e) => {
                            (H(!1), null == h || h(e));
                        },
                        [h],
                    ),
                    W = (0, c.L)(() =>
                        (0, r.jsx)('span', {
                            className: (0, i.$)(j().arrowWrapper, O.iconLink),
                            children: (0, r.jsx)(m.t, { className: j().titleWithLinkIcon, size: 'xs', variant: 'arrowRight' }),
                        }),
                    ),
                    F = (0, c.L)(() =>
                        (0, r.jsxs)(g.t, {
                            variant: N,
                            id: a,
                            lineClamp: P && T ? 2 : void 0,
                            className: (0, i.$)(j().heading, { [j().heading_withVersion]: A }),
                            'data-test-id': o.e8.pageHeader.ENTITY_TITLE,
                            children: [
                                (0, r.jsx)(_.t, { className: (0, i.$)(j().font, O.font, j().title), variant: 'span', children: t }),
                                A &&
                                    (0, r.jsx)(_.t, {
                                        onClick: k,
                                        className: (0, i.$)(j().font, O.font, j().version, { [j().version_withOtherVersions]: k }),
                                        variant: 'span',
                                        'data-test-id': o.e8.pageHeader.ENTITY_VERSION,
                                        children: ' '.concat(A),
                                    }),
                                L && !P && W,
                            ],
                        }),
                    ),
                    q = (0, c.L)(() =>
                        L
                            ? (0, r.jsxs)(x.N, {
                                  className: j().titleWithLink,
                                  containerClassName: j().linkContainer,
                                  textClassName: j().linkText,
                                  href: L,
                                  onClick: D,
                                  children: [F, P && W],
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
                return (0, r.jsxs)(r.Fragment, {
                    children: [
                        !M &&
                            (0, r.jsxs)('div', {
                                className: (0, i.$)(j().root, C),
                                // for PulseSync: BEGIN inject native addon items into the header title
                                children: pulseSyncInjectHeaderTitleItems([
                                    (0, r.jsx)(v, { title: t, className: j().stickyTitle, children: q }),
                                    n &&
                                        (0, r.jsx)('div', {
                                            className: (0, i.$)(j().editButton, { [j().editButton_centered]: !E && !P }),
                                            children: (0, r.jsx)(u.t, {
                                                onClick: U,
                                                'aria-label': S({ id: 'playlist-actions.change-title' }),
                                                icon: (0, r.jsx)(m.t, { size: 'xxs', variant: 'pencil' }),
                                                size: 's',
                                                radius: 'round',
                                                'data-test-id': o.e8.pageHeader.EDIT_TITLE_BUTTON,
                                            }),
                                        }),
                                ]),
                                // for PulseSync: END inject native addon items into the header title
                            }),
                        M &&
                            (0, r.jsx)('div', {
                                className: j().textFieldContainer,
                                children: (0, r.jsx)(b.A, {
                                    text: t,
                                    className: (0, i.$)(j().font, O.font, j().textField, j().title, { [j().textField_long]: E && !P }),
                                    onChangeFinish: z,
                                    maxTextLength: y,
                                    minTextLength: 1,
                                    placeholder: S({ id: 'playlist-actions.enter-title' }),
                                    shouldFinishOnKeyPress: !0,
                                    withOutline: !0,
                                }),
                            }),
                    ],
                });
            });
        },
        36232: (e) => {
            e.exports = {
                root_hoverable: 'PageHeaderCover_root_hoverable__WF_BH',
                coverImage: 'PageHeaderCover_coverImage__i0wBv',
                coverImage_hoverable: 'PageHeaderCover_coverImage_hoverable__9XZK7',
                coverButton: 'PageHeaderCover_coverButton__3zeub',
                coverButton_hoverable: 'PageHeaderCover_coverButton_hoverable__hS1Gq',
                plusBadge: 'PageHeaderCover_plusBadge__O09t4',
            };
        },
        43506: (e, t, a) => {
            'use strict';
            a.d(t, { h: () => i, v: () => n });
            var r = a(53548);
            let i = (0, r.createContext)(null);
            function n() {
                return (0, r.useContext)(i);
            }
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
                    for (var a = arguments.length, n = Array(a > 2 ? a - 2 : 0), l = 2; l < a; l++) n[l - 2] = arguments[l];
                    let [s] = n,
                        o = '/' === e ? '' : e,
                        d = (e) => ({ ...(null != s ? s : {}), options: e }),
                        c = {},
                        { href: u } = (0, r.u)(o, d({ linkType: 'canonical', host: 'https://music.yandex.'.concat(t) }));
                    for (let [e, t] of Object.entries(i)) {
                        let { href: a } = (0, r.u)(o, d({ linkType: 'alternate', host: t, lang: e }));
                        c[e] = a;
                    }
                    return { canonical: u, languages: c };
                };
        },
        46511: (e, t, a) => {
            'use strict';
            a.d(t, { W: () => c });
            var r = a(27794),
                i = a(53548),
                n = a(72542),
                l = a(83602),
                s = a(21424),
                o = a(95330);
            let d = (0, i.cache)(async (e) => (0, o.M)(e, o.X)),
                c = async (e) => {
                    let t = (e || l.E.getDefaultLocale()).language,
                        a = (0, s.k)(n.pE[n.cy], t),
                        i = await d(a);
                    return (e, t) => {
                        let n = null == i ? void 0 : i[e.id],
                            l = '';
                        return ((Array.isArray(n) || 'string' == typeof n) && (l = new r.S(n, a).format(t)), Array.isArray(l) ? l.join('') : l);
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
            var r = a(33580),
                i = a(8655),
                n = a(69704);
            let l = (e) => {
                let { theme: t } = (0, n.W)();
                if (e) {
                    let { r: a, g: n, b: l } = (0, r.E2)(e),
                        s = t === i.S.Light ? 0.15 : 0.7;
                    return 'rgba('.concat(a, ', ').concat(n, ', ').concat(l, ', ').concat(s, ')');
                }
            };
        },
        51724: (e, t, a) => {
            'use strict';
            a.d(t, { f: () => r });
            let r = (e) => {
                var t, a, r, i, n, l;
                let s = null == (t = e.available) || t,
                    o = null != (a = e.disclaimers) ? a : [];
                return (
                    e.contentRestrictions &&
                        ((s = null == (n = null == (r = e.contentRestrictions) ? void 0 : r.available) || n),
                        (o = null != (l = null == (i = e.contentRestrictions) ? void 0 : i.disclaimers) ? l : [])),
                    { available: s, disclaimers: o }
                );
            };
        },
        52606: (e) => {
            e.exports = { root: 'ArtistPageSkeleton_root___Cj4n', error: 'ArtistPageSkeleton_error__GMCzn' };
        },
        56018: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => i });
            let r = new Set(Object.values(a(6801).M)),
                i = (e) => 'string' == typeof e && r.has(e);
        },
        57297: (e, t, a) => {
            'use strict';
            a.d(t, { i: () => n });
            var r = a(33580),
                i = a(83602);
            function n(e) {
                let { ogTitle: t, ogDescription: a, fullUrl: n, locale: l, ogImage: s, siteName: o, ogType: d, customImage: c } = e,
                    u = s ? { url: (0, r.lU)(s, 1e3, !0), width: 1e3, height: 1e3 } : void 0;
                return {
                    title: t,
                    description: a,
                    url: n,
                    ...(d && { type: d }),
                    siteName: o,
                    locale: (l || i.E.getDefaultLocale()).toString().replace('-', '_'),
                    images: u || c,
                };
            }
        },
        60902: (e, t, a) => {
            'use strict';
            a.d(t, { I: () => m });
            var r = a(88800),
                i = a(65724),
                n = a(17392),
                l = a(31006),
                s = a(19696),
                o = a(15757),
                d = a(81877),
                c = a(36232),
                u = a.n(c);
            let m = (e) => {
                let { coverVariant: t, coverUri: a, isAvailable: c, className: m, withPlusBadge: g, onClick: _, 'aria-label': h, customCover: v, buttonClassName: p } = e;
                return (0, r.jsxs)(o.t, {
                    radius: 'round' === t ? 'round' : 'm',
                    className: (0, i.$)(u().root, m, { [u().root_hoverable]: !!_ }),
                    children: [
                        (0, r.jsx)(l.t, {
                            className: (0, i.$)(u().coverButton, p),
                            onClick: _,
                            'aria-label': h,
                            tabIndex: _ ? 0 : -1,
                            disabled: !_,
                            'data-test-id': n.S7.ENTITY_COVER_BUTTON,
                            children: v || (0, r.jsx)(d.B, { fit: 'cover', src: a, size: 300, className: u().coverImage, withAvatarReplace: !0, isAvailable: c }),
                        }),
                        g && (0, r.jsx)(s.t, { variant: 'plusBadge', className: u().plusBadge }),
                    ],
                });
            };
        },
        63512: (e, t, a) => {
            'use strict';
            a.d(t, { G: () => l });
            var r = a(53548),
                i = a(94144),
                n = a(67174);
            let l = (e) => {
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
        71227: (e, t, a) => {
            'use strict';
            a.d(t, { v: () => m });
            var r = a(88800),
                i = a(84961),
                n = a(53548),
                l = a(50987),
                s = a(33580),
                o = a(17392),
                d = a(31006),
                c = a(19696);
            let u = (0, i.PA)((e) => {
                    let { onClick: t, className: a, size: i = 's', iconSize: n = 'xxs', forwardRef: u, ...m } = e,
                        { formatMessage: g } = (0, l.A)();
                    return (0, r.jsx)(d.t, {
                        ref: u,
                        size: i,
                        variant: 'default',
                        radius: 'round',
                        color: 'secondary',
                        onClick: t,
                        className: a,
                        'aria-label': g({ id: 'donation.button-text' }),
                        icon: (0, r.jsx)(c.t, { size: n, variant: 'ruble' }),
                        ...(0, s.OZ)(m),
                        'data-test-id': o.S7.DONATION_BUTTON,
                    });
                }),
                m = (0, n.forwardRef)((e, t) => (0, r.jsx)(u, { forwardRef: t, ...e }));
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
        77863: (e, t, a) => {
            'use strict';
            a.d(t, { W: () => r });
            var r = (function (e) {
                return ((e.APP = 'app'), (e.SUMMARY_LARGE_IMAGE = 'summary_large_image'), e);
            })({});
        },
        79418: (e, t, a) => {
            'use strict';
            a.d(t, { $: () => v });
            var r = a(88800),
                i = a(65724),
                n = a(61013),
                l = a(53548);
            let s = (e) => {
                    let { style: t, forwardRef: a, context: i, ...n } = e,
                        l = (null == i ? void 0 : i.listAriaLabel) || void 0,
                        s = (null == i ? void 0 : i.listRole) || 'region';
                    return (0, r.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: s, 'aria-label': l, style: { ...t }, ref: a, ...n });
                },
                o = (0, l.forwardRef)((e, t) => (0, r.jsx)(s, { forwardRef: t, ...e }));
            var d = a(16434),
                c = a.n(d);
            let u = (e) => {
                    let { style: t, forwardRef: a, withFooter: n, withHeader: l, withForceScroll: s, ...o } = e;
                    return (0, r.jsx)('div', {
                        className: (0, i.$)(c().scroller, { [c().scroller_withFooter]: n, [c().scroller_withHeader]: l, [c().scroller_withForceScroll]: s }),
                        style: { ...t },
                        ref: a,
                        ...o,
                        tabIndex: -1,
                    });
                },
                m = (0, l.forwardRef)((e, t) => (0, r.jsx)(u, { forwardRef: t, ...e }));
            var g = a(11689),
                _ = a(75151);
            let h = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: a,
                            onRangeHandler: i,
                            debounceDurationInMs: n = 100,
                            totalCount: s = 0,
                            shouldTriggerRangeChangedOn: o = [],
                            endReached: d,
                            virtuosoRef: c,
                            ...u
                        } = e,
                        [m, h] = (0, l.useState)(null),
                        v = (0, l.useMemo)(
                            () =>
                                (0, g.A)((e) => {
                                    if ((null == i || i(e), o.length > 0 && h(e), t && a)) {
                                        let r = Math.floor(e.endIndex / t) + 1,
                                            i = Math.floor(e.startIndex / t);
                                        for (let e = i; e < r; e++) a(e);
                                    }
                                }, n),
                            [n, i, t, a, o],
                        );
                    (0, l.useEffect)(() => {
                        o.length > 0 && m && v(m);
                    }, o);
                    let p = (0, l.useMemo)(() => {
                        if (d)
                            return (0, g.A)((e) => {
                                d(e);
                            }, n);
                    }, [d, n]);
                    return (0, r.jsx)(_.sN, { ref: c, rangeChanged: v, totalCount: s, endReached: p, ...u });
                },
                v = (e) => {
                    let {
                            className: t,
                            customComponents: a,
                            onGetDataByPage: s,
                            onGetDataByRange: d,
                            itemClassName: u,
                            itemContentCallback: g,
                            listClassName: _,
                            overscan: v = 700,
                            pageSize: p = 20,
                            totalCount: f,
                            totalRequests: x,
                            debounceDurationInMs: b,
                            initialItemCount: y,
                            minInitialItemCount: j = 20,
                            handleRef: A,
                            alwaysShowScrollbar: k = !1,
                            testId: C,
                            isMobileLayout: N = !1,
                            shouldTriggerRangeChangedOn: T,
                            ...L
                        } = e,
                        [w, P] = (0, l.useState)(!1),
                        S = (0, l.useMemo)(
                            () =>
                                (0, n.A)((e) => {
                                    P(e);
                                }, 100),
                            [],
                        ),
                        I = (0, l.useMemo)(() => {
                            var e, t;
                            return N
                                ? {
                                      Scroller: m,
                                      List: null != (e = null == a ? void 0 : a.List) ? e : o,
                                      Item: null == a ? void 0 : a.Item,
                                      ScrollSeekPlaceholder: null == a ? void 0 : a.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: m,
                                      List: null != (t = null == a ? void 0 : a.List) ? t : o,
                                      Item: null == a ? void 0 : a.Item,
                                      Header: null == a ? void 0 : a.Header,
                                      Footer: null == a ? void 0 : a.Footer,
                                      ScrollSeekPlaceholder: null == a ? void 0 : a.ScrollSeekPlaceholder,
                                  };
                        }, [a, x, N]),
                        H = y ? Math.min(y, j) : void 0;
                    return (0, r.jsxs)('div', {
                        className: (0, i.$)(c().root, { [c().root_scrolling]: w || k, [c().root_notScrolling]: !w && !k }, t),
                        'data-test-id': C,
                        children: [
                            N && (null == a ? void 0 : a.Header) && a.Header(),
                            (0, r.jsx)(h, {
                                overscan: v,
                                components: I,
                                listClassName: _,
                                itemClassName: u,
                                isScrolling: S,
                                itemContent: g,
                                scrollerRef: A,
                                totalCount: f,
                                pageSize: p,
                                onPageHandler: s,
                                onRangeHandler: d,
                                debounceDurationInMs: b,
                                initialItemCount: H,
                                shouldTriggerRangeChangedOn: T,
                                ...L,
                            }),
                            N && (null == a ? void 0 : a.Footer) && a.Footer(),
                        ],
                    });
                };
        },
        79923: (e, t, a) => {
            'use strict';
            (a.r(t), a.d(t, { default: () => e6 }));
            // for PulseSync: BEGIN imports for native addon header metadata items
            var pulseSyncHeaderReact = a(53548),
                pulseSyncHeaderJsx = a(88800),
                pulseSyncHeaderText = a(24767),
                pulseSyncHeaderIcon = a(19696);
            // for PulseSync: END imports for native addon header metadata items
            var r = a(88800),
                i = a(58390),
                n = a(84961),
                l = a(53548),
                s = a(50987),
                o = a(80822),
                d = a(37848),
                c = a(17392),
                u = a(23706),
                m = a(18755),
                g = a(62635),
                _ = a(72113),
                h = a(88894),
                v = a(65724),
                p = a(74648),
                f = a(52104),
                x = a(31266),
                b = a(94394),
                y = a(18593),
                j = a(31006),
                A = a(19696),
                k = a(24767),
                C = a(48427),
                N = a(41578),
                T = a(64207),
                L = a(77455),
                w = a(5407),
                P = a(64284),
                S = a(98427),
                I = a(84384),
                H = a(9618),
                R = a(4795),
                E = a(31532),
                B = a(78940),
                D = a(39079),
                O = a(72288),
                M = a(49738),
                U = a(56862),
                z = a(16704),
                W = a(64546),
                F = a(33580),
                q = a(99409),
                V = a(61013),
                K = a(7600),
                G = a(84807),
                $ = a(71227),
                Y = a(39318);
            let X = (0, n.PA)((e) => {
                let { url: t, iconSize: a, controlSize: i, className: n, 'aria-label': l, ref: s } = e,
                    d = (0, B.Z)(t),
                    c = (0, K.S)(),
                    u = (0, G.D)({ delayMs: 1e3 }),
                    g = (0, m.c)((e) => {
                        (c({ to: o.AppScreen.Link, deepLink: t }), d(e));
                    });
                return (0, r.jsx)('div', {
                    ref: s,
                    'data-intersection-property-id': Y.N,
                    className: n,
                    children: (0, r.jsx)($.v, { iconSize: a, size: i, onClick: g, ref: u, 'aria-label': l }),
                });
            });
            var Z = a(93554),
                Q = a(60902),
                J = a(88542),
                ee = a(24792),
                et = a(44230),
                ea = a(77356),
                er = a(49034),
                ei = a(26645),
                en = a(24303),
                el = a.n(en);
            let es = { width: 20, height: 8, tipRadius: 2, fill: 'var(--ym-background-color-primary-enabled-tooltip)' },
                eo = (e) => {
                    let { children: t } = e,
                        {
                            settings: { isMobile: a },
                        } = (0, O.g)(),
                        { contentRef: i } = (0, et.g)(),
                        { setIsOnboardingOpened: n } = (0, ei.w)(),
                        [s, o] = (0, J.d)(),
                        d = (0, er.z)({ id: ea.h.ARTIST_DONATION_BUTTON, ref: s }),
                        [c, u] = (0, l.useState)(d),
                        g = (0, m.c)(() => {
                            (u(!1), n(!1));
                        }),
                        _ = (0, m.c)((e) => {
                            e || (g(), n(!1));
                        });
                    return (0, r.jsxs)(ee.m, {
                        placement: a ? 'top' : 'right',
                        arrowProps: es,
                        offsetOptions: 14,
                        isHoverEnabled: !1,
                        open: c,
                        onOpenChange: _,
                        enableAriaDescribedby: !0,
                        referenceRef: o,
                        children: [
                            t,
                            (0, r.jsxs)(ee.Z, {
                                className: el().donationButtonTooltip,
                                rootNode: i,
                                children: [
                                    (0, r.jsx)(j.t, {
                                        icon: (0, r.jsx)(A.t, { variant: 'close', size: 'xxs' }),
                                        onClick: g,
                                        variant: 'text',
                                        className: el().closeTooltip,
                                        withRipple: !1,
                                    }),
                                    (0, r.jsx)(k.t, {
                                        variant: 'span',
                                        className: el().tooltipText,
                                        children: (0, r.jsx)(p.A, { id: 'onboarding.artist-donation-button-1', values: { br: (0, r.jsx)('br', {}) } }),
                                    }),
                                ],
                            }),
                        ],
                    });
                };
            var ed = a(56446),
                ec = a(19038);
            let eu = (0, n.PA)((e) => {
                    let { artist: t, utmLink: a, withText: i, className: n } = e,
                        { trailer: l } = (0, O.g)(),
                        { shouldShowBuySubscriptionModal: s, showBuySubscriptionModal: d } = (0, H.q)(),
                        c = (0, w.P)(),
                        u = (0, K.S)(),
                        g = (0, m.c)(() => {
                            if (s) return void d();
                            !c() && (null == t ? void 0 : t.id) && (l.setUtmLink(a), l.openArtistTrailer(t.id), u({ to: o.AppScreen.TrailerScreen }));
                        });
                    return (0, r.jsx)(W.WithOffline, {
                        fallback: (0, r.jsx)(ec.L, {
                            children: (0, r.jsx)(ed.k, {
                                size: 's',
                                radius: 'xxxl',
                                iconSize: 'xxs',
                                className: n,
                                onClick: g,
                                children: i && (0, r.jsx)(p.A, { id: 'entity-names.trailer' }),
                            }),
                        }),
                    });
                }),
                em = (0, n.PA)((e) => {
                    // for PulseSync: BEGIN subscribe to addon slot changes and render artist header metadata items
                    let [pulseSyncHeaderSlotRevision, pulseSyncSetHeaderSlotRevision] = (0, pulseSyncHeaderReact.useState)(0);
                    (0, pulseSyncHeaderReact.useEffect)(() => {
                        const onNativeSlotChange = (e) => {
                            if (e.detail === 'headerInfoItems') pulseSyncSetHeaderSlotRevision((e) => e + 1);
                        };
                        document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                        pulseSyncSetHeaderSlotRevision((e) => e + 1);
                        return () => document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    }, []);

                    const pulseSyncInjectHeaderArtistItems = (items) =>
                        window.pulsesyncApi?.injectNativeSlotItems?.('headerInfoItems', items, {
                            eventDetail: null,
                            renderItem: ({ key, payload }) => {
                                const text = String(payload?.text ?? '').trim(),
                                    icon = String(payload?.icon ?? '').trim(),
                                    label = String(payload?.label ?? text).trim();
                                if (!text && !icon) return null;
                                return (0, pulseSyncHeaderJsx.jsxs)(
                                    'div',
                                    {
                                        className: el().label,
                                        ...(label
                                            ? {
                                                  'aria-label': label,
                                              }
                                            : {}),
                                        'data-pulsesync-addon-header-item': 'meta',
                                        children: [
                                            icon &&
                                                (0, pulseSyncHeaderJsx.jsx)(pulseSyncHeaderIcon.t, {
                                                    variant: icon,
                                                    size: 'xxxs',
                                                }),
                                            (0, pulseSyncHeaderJsx.jsx)(pulseSyncHeaderText.t, {
                                                type: 'text',
                                                size: 'm',
                                                weight: 'medium',
                                                variant: 'span',
                                                children: text,
                                            }),
                                        ],
                                    },
                                    key,
                                );
                            },
                        }) ?? items;
                    // for PulseSync: END subscribe to addon slot changes and render artist header metadata items
                    var t, a, i, n, d, u;
                    let { className: g, artistMeta: _, entitiesData: h, forwardRef: K, onCoverClick: G } = e,
                        { shouldShowBuySubscriptionModal: $, showBuySubscriptionModal: Y } = (0, H.q)(),
                        { from: J, utmLink: ee } = (0, I.f)({
                            pageId: S.b.ARTIST,
                            blockId: P.U.ARTIST,
                            contextType: y.K.Artist,
                            contextId: null == _ ? void 0 : _.artist.id,
                        }),
                        et = (0, T.K)(null == _ ? void 0 : _.artist),
                        ea = (0, L.A)(null == _ ? void 0 : _.artist),
                        { formatMessage: er } = (0, s.A)(),
                        [ei, en] = (0, l.useState)(!1),
                        {
                            settings: { isMobile: es },
                            user: ed,
                            slam: { isOfflineModeEnabled: ec },
                            paywall: { modal: em },
                        } = (0, O.g)(),
                        eg = (0, f.g)(),
                        e_ = (0, w.P)(),
                        eh = (0, N.Q)(),
                        ev = !!(null == _ || null == (t = _.artist.trailer) ? void 0 : t.isAvailable) && !es,
                        ep = !es,
                        ef = !!(null == _ ? void 0 : _.donationUrl),
                        ex = es && !ed.isAuthorized,
                        eb = es && !ed.hasPlus && ed.isAuthorized,
                        ey = ex || eb,
                        ej = (0, R.N)(),
                        eA = (0, E.c)(null == _ ? void 0 : _.artist),
                        ek = (() => {
                            let [e, t] = (0, l.useState)(window.innerWidth < 1120),
                                a = (0, l.useMemo)(
                                    () =>
                                        (0, V.A)(
                                            () => {
                                                t(window.innerWidth < 1120);
                                            },
                                            100,
                                            { trailing: !1 },
                                        ),
                                    [t],
                                );
                            return (
                                (0, l.useEffect)(
                                    () => (
                                        window.addEventListener('resize', a),
                                        a(),
                                        () => {
                                            window.removeEventListener('resize', a);
                                        }
                                    ),
                                    [a],
                                ),
                                e
                            );
                        })(),
                        { controlSize: eC, iconSize: eN } = (0, q.q)(es),
                        eT = (0, l.useMemo)(
                            () => ((null == _ ? void 0 : _.artist.isComposer) ? er({ id: 'entity-names.composer' }) : er({ id: 'entity-names.singer' })),
                            [er, null == _ ? void 0 : _.artist.isComposer],
                        ),
                        eL = !!(null == _ ? void 0 : _.brandedButton) && !ec,
                        ew = (0, B.Z)(null != (u = null == _ || null == (a = _.brandedButton) ? void 0 : a.url) ? u : ''),
                        eP = !ek || (ek && !eL),
                        { isPlaying: eS, togglePlay: eI } = (0, D.D)({
                            playContextParams: {
                                contextData: { type: ec ? y.K.Various : y.K.Artist, meta: { id: Number(null == _ ? void 0 : _.artist.id) }, from: J, utmLink: ee },
                                loadContextMeta: !ec,
                                entitiesData: h,
                            },
                        }),
                        eH = (0, m.c)(() => {
                            if (!e_()) {
                                if ($) return void Y();
                                if (ej) return void em.open();
                                (eI(), eS || eg());
                            }
                        }),
                        eR = (0, l.useMemo)(() => {
                            var e, t;
                            return es
                                ? (0, r.jsx)(z.D, {
                                      className: (0, v.$)(el().playControl, { [el().playControl_withLogin]: ey }),
                                      color: ey ? 'secondary' : 'primary',
                                      buttonVariant: 'default',
                                      iconSize: ey ? eN : 'xxl',
                                      size: ey ? eC : void 0,
                                      radius: ey ? 'xxxl' : 'round',
                                      isPlaying: eS,
                                      variant: ey ? 'default' : 'filled',
                                      onClick: eH,
                                      disabled: !(null == _ || null == (t = _.artist) ? void 0 : t.isAvailableForPlaying) || !_.artist.isAvailable,
                                  })
                                : (0, r.jsx)(z.D, {
                                      className: el().playControl,
                                      withRipple: !0,
                                      buttonVariant: 'default',
                                      radius: 'xxxl',
                                      size: 's',
                                      color: 'primary',
                                      iconSize: 'xxs',
                                      isPlaying: eS,
                                      disabled: !(null == _ || null == (e = _.artist) ? void 0 : e.isAvailableForPlaying) || !_.artist.isAvailable,
                                      onClick: eH,
                                      variant: 'default',
                                      children: eP && (0, r.jsx)(p.A, { id: 'player-actions.listen' }),
                                  });
                        }, [eP, null == _ ? void 0 : _.artist.isAvailable, null == _ ? void 0 : _.artist.isAvailableForPlaying, eH, es, eS, ey, eN, eC]),
                        eE = (0, l.useMemo)(
                            () =>
                                ev
                                    ? (0, r.jsx)(x.F, {
                                          blockType: o.EntityTypes.Header,
                                          blockId: o.EntityTypes.Header,
                                          blockPosX: 1,
                                          blockPosY: 1,
                                          objectsCount: 1,
                                          children: (0, r.jsx)(b.B, {
                                              objectType: o.DomainObjectType.Artist,
                                              objectId: null == _ ? void 0 : _.artist.id,
                                              objectPosX: 1,
                                              objectPosY: 1,
                                              children: (0, r.jsx)(eu, {
                                                  artist: null == _ ? void 0 : _.artist,
                                                  utmLink: ee,
                                                  withText: eP,
                                                  className: el().trailerControl,
                                              }),
                                          }),
                                      })
                                    : null,
                            [null == _ ? void 0 : _.artist, eP, ee, ev],
                        ),
                        eB = (0, l.useMemo)(() => {
                            var e;
                            return es && eL
                                ? null
                                : (null == _ ? void 0 : _.donationUrl) && (null == (e = _.artist) ? void 0 : e.id)
                                  ? (0, r.jsx)(x.F, {
                                        blockType: o.EntityTypes.Donations,
                                        blockId: P.U.DONATY,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, r.jsx)(b.B, {
                                            objectType: o.DomainObjectType.Donation,
                                            objectId: _.artist.id,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, r.jsx)(eo, {
                                                children: (0, r.jsx)(X, { className: el().donateControl, iconSize: eN, controlSize: eC, url: eh(_.donationUrl) }),
                                            }),
                                        }),
                                    })
                                  : (0, r.jsx)(U.O, {
                                        onClick: ea,
                                        isPinned: null == _ ? void 0 : _.artist.isPinned,
                                        className: el().pinControl,
                                        isDisabled: !(null == _ ? void 0 : _.artist.isAvailable),
                                    });
                        }, [
                            es,
                            eL,
                            null == _ ? void 0 : _.donationUrl,
                            null == _ ? void 0 : _.artist.id,
                            null == _ ? void 0 : _.artist.isPinned,
                            null == _ ? void 0 : _.artist.isAvailable,
                            ea,
                            eN,
                            eC,
                            eh,
                        ]),
                        eD = (0, l.useMemo)(() => {
                            var e;
                            let t = {
                                    gridTemplateAreas: ''.concat(
                                        ((e) => {
                                            let { isMobile: t, brandedButton: a, trailerButton: r, pinOrDonateControl: i } = e,
                                                n = i ? 'pinOrDonate' : '';
                                            return t
                                                ? a
                                                    ? "'menu play like' 'branded branded branded'"
                                                    : "'menu like ".concat(n, " play '")
                                                : "'play "
                                                      .concat(a ? 'branded' : '', ' ')
                                                      .concat(r ? 'trailer' : '', ' like ')
                                                      .concat(n, " menu'");
                                        })({ isMobile: es, brandedButton: eL, pinOrDonateControl: ef || ep, trailerButton: ev }),
                                    ),
                                },
                                a = {
                                    '--baranded-button-color-background': ((e) => {
                                        if (!e) return null;
                                        let { h: t, s: a, l: r } = (0, F.g8)(e),
                                            i = Math.min(70, Math.max(10, r + 10));
                                        return 'hsl('.concat(t, 'deg, ').concat(a, '%, ').concat(i, '%)');
                                    })(null == _ ? void 0 : _.artist.averageColor),
                                };
                            return (0, r.jsxs)('div', {
                                style: t,
                                className: el().controls,
                                children: [
                                    eR,
                                    eL &&
                                        (0, r.jsx)(W.WithOffline, {
                                            fallback: (0, r.jsx)(j.t, {
                                                className: el().brandedControl,
                                                style: a,
                                                withRipple: !1,
                                                withHover: !1,
                                                radius: 'xxxl',
                                                size: 's',
                                                color: 'primary',
                                                onClick: ew,
                                                variant: 'default',
                                                role: 'link',
                                                children: (0, r.jsx)(k.t, {
                                                    variant: 'span',
                                                    lineClamp: 1,
                                                    children: null == _ || null == (e = _.brandedButton) ? void 0 : e.title,
                                                }),
                                            }),
                                        }),
                                    eE,
                                    (0, r.jsx)(W.WithOffline, {
                                        fallback: (0, r.jsx)(M.c, {
                                            className: el().likeControl,
                                            isLiked: null == _ ? void 0 : _.artist.isLiked,
                                            onClick: et,
                                            withRipple: !es,
                                            iconSize: eN,
                                            size: eC,
                                            variant: 'default',
                                            iconClassName: el().likeIcon,
                                            disabled: !(null == _ ? void 0 : _.artist.isAvailable) || !ed.isAuthorized,
                                        }),
                                    }),
                                    (0, r.jsx)(W.WithOffline, { fallback: eB }),
                                    (0, r.jsx)(C.g, {
                                        artist: null == _ ? void 0 : _.artist,
                                        open: ei,
                                        onOpenChange: en,
                                        className: el().menuControl,
                                        size: eC,
                                        icon: (0, r.jsx)(A.t, { size: eN, variant: 'more' }),
                                        'data-test-id': c.e8.pageHeader.ARTIST_HEADER_CONTEXT_MENU_BUTTON,
                                    }),
                                ],
                            });
                        }, [
                            null == _ ? void 0 : _.artist,
                            null == _ || null == (i = _.brandedButton) ? void 0 : i.title,
                            eC,
                            et,
                            eN,
                            ei,
                            es,
                            ew,
                            eR,
                            eB,
                            eE,
                            ed.isAuthorized,
                            eL,
                            ep,
                            ef,
                            ev,
                        ]),
                        eO = (0, l.useMemo)(
                            () =>
                                (0, r.jsx)('div', {
                                    className: el().meta,
                                    // for PulseSync: BEGIN inject native addon items into artist header metadata
                                    children: pulseSyncInjectHeaderArtistItems(
                                        // for PulseSync: BEGIN drop empty header metadata items before addon injection
                                        [
                                            (null == _ ? void 0 : _.lastMonthListeners) &&
                                                (0, r.jsxs)('div', {
                                                    className: el().label,
                                                    'data-test-id': c.e8.pageHeader.ARTIST_LISTENERS_COUNT,
                                                    children: [
                                                        (0, r.jsx)(A.t, { variant: 'users', size: 'xxxs' }),
                                                        (0, r.jsx)(k.t, {
                                                            type: 'text',
                                                            size: 'm',
                                                            weight: 'medium',
                                                            variant: 'span',
                                                            children: (0, r.jsx)(p.A, { id: 'entity-names.listeners-per-month', values: { counter: _.lastMonthListeners } }),
                                                        }),
                                                    ],
                                                }),
                                        ].filter(Boolean),
                                        // for PulseSync: END drop empty header metadata items before addon injection
                                    ),
                                    // for PulseSync: END inject native addon items into artist header metadata
                                }),
                            // for PulseSync: BEGIN refresh artist header metadata when addon slots change
                            [null == _ ? void 0 : _.lastMonthListeners, pulseSyncHeaderSlotRevision],
                            // for PulseSync: END refresh artist header metadata when addon slots change
                        );
                    return (0, r.jsx)('div', {
                        className: el().root,
                        children: (0, r.jsx)(Z.k, {
                            ref: K,
                            className: g,
                            entityName: eT,
                            title: (null == _ || null == (n = _.artist) ? void 0 : n.name) || '',
                            meta: eO,
                            cover: (0, r.jsx)(Q.I, {
                                coverVariant: 'round',
                                coverUri: null == _ || null == (d = _.artist) ? void 0 : d.coverUri,
                                isAvailable: null == _ ? void 0 : _.artist.isAvailable,
                                onClick: G,
                                'aria-label': G ? er({ id: 'slider.view-artist-covers' }) : void 0,
                            }),
                            controls: eD,
                            disclaimerLabel: eA,
                            headingVariant: 'h1',
                            showMobileLoginButton: ex,
                            showMobileSubscriptionButton: eb,
                        }),
                    });
                }),
                eg = (0, l.forwardRef)((e, t) => (0, r.jsx)(em, { forwardRef: t, ...e }));
            var e_ = a(14847),
                eh = a(3685),
                ev = a(69630),
                ep = a(91959),
                ef = a(50327),
                ex = a(37670),
                eb = a(29595),
                ey = a(74965),
                ej = a(34303),
                eA = a(67174),
                ek = a(66943),
                eC = a(19998),
                eN = a(98904),
                eT = a(60266),
                eL = a(93317),
                ew = a(81685),
                eP = a(30144),
                eS = a(324),
                eI = a(46511),
                eH = a(13012),
                eR = a(57297),
                eE = a(2218),
                eB = a(77863),
                eD = a(45383),
                eO = a(98774);
            async function eM(e, t) {
                var a, r, i, n, l;
                if (!e) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {}, other: {} };
                let s = await (0, eI.W)(t.locale),
                    o = (0, eH.N)(e.artist.name),
                    d = s({ id: 'metadata.artist-title' }, { artistTitle: e.artist.name }),
                    c = s({ id: 'metadata.artist-description' }, { artistTitle: e.artist.name });
                return {
                    robots: (0, eO.G)(e.artist),
                    title: d,
                    description: c,
                    openGraph: (0, eR.i)({
                        ogTitle: o,
                        ogDescription: c,
                        fullUrl: null != (r = t.fullUrl) ? r : '',
                        locale: t.locale,
                        ogImage: null != (i = null == (a = e.artist.cover) ? void 0 : a.uri) ? i : '',
                        siteName: s({ id: 'metadata.yandex-music' }),
                    }),
                    twitter: (0, eE.H)({ cardType: eB.W.APP, title: o, url: t.url, appName: s({ id: 'metadata.yandex-music' }) }),
                    appLinks: (0, eS.X)({
                        additional: { ...t, url: null != (n = t.url) ? n : '', fullUrl: null != (l = t.fullUrl) ? l : '', host: t.host },
                        appName: s({ id: 'metadata.yandex-music' }),
                    }),
                    other: { 'music:musician': e.artist.name },
                    alternates: (0, eD.S)('/artist/:artistId', t.tld, { params: { artistId: e.artist.id } }),
                };
            }
            var eU = a(27342),
                ez = a(63512),
                eW = a(84255),
                eF = a(11510),
                eq = a(71978),
                eV = a(43506),
                eK = a(98644),
                eG = a(93015),
                e$ = a(79418),
                eY = a(19697),
                eX = a.n(eY);
            let eZ = (0, n.PA)((e) => {
                let { artistId: t } = e,
                    a = (0, eq.j)(),
                    { contentScrollRef: n, setContentScrollRef: u } = (0, et.g)(),
                    { formatMessage: _ } = (0, s.A)(),
                    {
                        artist: { offlineArtist: p },
                    } = (0, O.g)(),
                    { trackIds: f, downloadedTracks: x } = p,
                    { from: b } = (0, I.f)({ pageId: S.b.ARTIST, blockId: P.U.TRACK_LIST }),
                    y = (0, eV.v)(),
                    { forceUpdateRefCallback: j, offsetY: A } = (0, g.G)(n),
                    { topColorStyle: k, headerStyle: C } = (0, eh.Q)(null, A),
                    N = x.entitiesData,
                    T = (0, m.c)(() => {
                        a.tracksController && f.ids && x.getData(a.tracksController, f.ids);
                    });
                ((0, eF.L)(T),
                    (0, l.useEffect)(() => {
                        p.meta && x.isResolved && x.items && p.setTracksCount(x.items.length);
                    }, [p, p.meta, x.isResolved, x.items]),
                    (0, l.useEffect)(() => {
                        x.isNeededToLoad && f.isResolved && T();
                    }, [x.isNeededToLoad, f.isResolved, T]),
                    (0, l.useEffect)(
                        () => () => {
                            p.reset();
                        },
                        [p, t],
                    ),
                    (0, ex.J)(p.isResolved));
                let L = (0, l.useMemo)(
                        () =>
                            p.isLoading || !p.meta
                                ? (0, r.jsx)(h.c, { className: eX().header, coverRadius: 'round' })
                                : (0, r.jsx)(eg, { className: eX().header, artistMeta: p.meta, entitiesData: N, ref: j }),
                        [p.isLoading, p.meta, N, j],
                    ),
                    w = (0, l.useMemo)(() => ({ Header: () => L, Footer: () => (0, r.jsx)(eT.A, { children: (0, r.jsx)(eN.w, { className: eX().footer }) }) }), [L]),
                    H = x.items ? x.items.length : 10;
                if (p.isNeededToLoad && y) {
                    let e = [p.getArtist(t, y), f.getIds(t, y)];
                    (0, l.use)(Promise.allSettled(e));
                }
                return (p.isNotFound && (0, i.notFound)(), p.isRejected || f.isRejected || x.isRejected)
                    ? (0, r.jsx)(e_.SomethingWentWrong, {})
                    : (0, r.jsx)(d.a, {
                          shouldTrackIncomingDeeplink: !1,
                          pageId: o.AppScreen.ArtistScreen,
                          pageIdForFrom: S.b.ARTIST,
                          mainObjectId: t,
                          mainObjectType: o.DomainObjectType.Artist,
                          children: (0, r.jsxs)(ev.h, {
                              scrollElement: n,
                              children: [
                                  (0, r.jsx)(eL.Y, { style: C }),
                                  (0, r.jsx)('div', { className: eX().averageColorBackground, style: k }),
                                  (0, r.jsx)(e$.$, {
                                      context: { listAriaLabel: _({ id: 'offline.downloaded-track-list' }) },
                                      className: (0, v.$)(eX().root, eX().important),
                                      listClassName: eX().content,
                                      customComponents: w,
                                      totalCount: H,
                                      itemContentCallback: (e) => {
                                          var a;
                                          let i = null == (a = x.items) ? void 0 : a[e];
                                          return i
                                              ? (0, r.jsx)(eW.D, { track: i, index: e, entitiesData: N, contextId: t, from: b }, i.id)
                                              : (0, r.jsx)(eG.D, { isActive: !0, className: eX().trackShimmer, variant: eK.X.PLAYLIST });
                                      },
                                      debounceDurationInMs: 300,
                                      initialItemCount: H,
                                      handleRef: u,
                                      shouldTriggerRangeChangedOn: [H],
                                      testId: c.Xk.artist.OFFLINE_ARTIST_DOWNLOADED_TRACKS,
                                  }),
                              ],
                          }),
                      });
            });
            var eQ = a(6473),
                eJ = a.n(eQ),
                e0 = a(25772),
                e1 = a(52606),
                e4 = a.n(e1);
            let e8 = (0, n.PA)((e) => {
                    let { artist: t } = e;
                    return (0, r.jsx)(e0.E, {
                        landing: t.landing,
                        errorComponent: (0, r.jsx)(e_.SomethingWentWrong, { className: e4().error, withBackwardControl: !1 }),
                        containerClassName: e4().root,
                    });
                }),
                e2 = (0, n.PA)((e) => {
                    var t, a, n, o, d, v;
                    let { artistId: p, preloadedArtist: f } = e,
                        { notify: x } = (0, ey.l)(),
                        {
                            artist: b,
                            slam: y,
                            modals: { imageSliderModal: j },
                        } = (0, O.g)(),
                        { formatMessage: A } = (0, s.A)(),
                        k = (0, l.useRef)(0),
                        { contentScrollRef: C, setContentScrollRef: N } = (0, et.g)(),
                        { forceUpdateRefCallback: T, offsetY: L } = (0, g.G)(C),
                        w = (0, l.useRef)(null),
                        P = (0, ef.y)(null == b || null == (a = b.meta) || null == (t = a.artist) ? void 0 : t.averageColor),
                        { topColorStyle: S, headerStyle: I } = (0, eh.Q)(P, L),
                        H = null == (n = b.meta) ? void 0 : n.hasCovers,
                        R = (0, i.useSearchParams)();
                    ((0, ez.G)(p),
                        (0, l.useEffect)(() => {
                            let e = R.get(ej.K.BLOCK);
                            e &&
                                b.infoLoadingState.isResolved &&
                                b.landing.isLoaded &&
                                ((e) => {
                                    let { blockId: t, scrollRef: a, headerRef: r } = e,
                                        i = document.getElementById(t);
                                    if (i && a) {
                                        var n;
                                        let e = i.getBoundingClientRect().top,
                                            t = (null == (n = r.current) ? void 0 : n.offsetHeight) ? e - r.current.offsetHeight : e;
                                        a.scrollTo({ top: t - 10, behavior: 'smooth' });
                                    }
                                })({ blockId: e, scrollRef: C, headerRef: w });
                        }, [b.infoLoadingState.isResolved, b.landing.isLoaded, C, R]));
                    let E = (0, ep.S)({ artist: null == (o = b.meta) ? void 0 : o.artist, shouldHistoryBack: !0 });
                    ((0, l.useEffect)(() => {
                        var e;
                        (null == (e = b.meta) ? void 0 : e.artist.isUnsafeLegal) && E();
                    }, [null == (d = b.meta) ? void 0 : d.artist.isUnsafeLegal, E]),
                        (0, eU._)(b, p));
                    let B = (0, m.c)(() => {
                        var e;
                        (null == (e = b.meta) ? void 0 : e.hasCovers) && b.meta.covers && j.openImages({ images: b.meta.covers });
                    });
                    if (y.isOfflineModeEnabled) return (0, r.jsx)(eZ, { artistId: p });
                    if (b.deprecationTargetArtistId) {
                        let { href: e } = (0, eA.u)('/artist/:artistId', { params: { artistId: b.deprecationTargetArtistId } });
                        (0, i.redirect)(e);
                    }
                    ((0, l.useMemo)(
                        () => () => {
                            (b.infoLoadingState.isRejected || (!b.meta && !b.infoLoadingState.isLoading && !b.infoLoadingState.isNeededToLoad)) &&
                                k &&
                                !(k.current > 0) &&
                                (x((0, r.jsx)(ek.h, { error: A({ id: 'artist-errors.error-during-loading-artist' }) }), { containerId: eb.u.ERROR }), k.current++);
                        },
                        [b.infoLoadingState.isRejected, b.infoLoadingState.isLoading, b.infoLoadingState.isNeededToLoad, b.meta, x, A],
                    )(),
                        (0, ex.J)(b.infoLoadingState.isResolved),
                        b.isInfoNotFound && (0, i.notFound)(),
                        ((e) => {
                            var t;
                            let { fullscreenVideoPlayer: a } = (0, O.g)(),
                                r = null == e || null == (t = e.meta) ? void 0 : t.artist,
                                i = null == e ? void 0 : e.infoLoadingState.isLoading,
                                n = null == e ? void 0 : e.infoLoadingState.isRejected,
                                s = (0, l.useCallback)((e) => (n ? {} : r && !i ? eM({ artist: (0, ew.E)(r) }, e) : void 0), [r, i, n]);
                            (0, eP.C)(a.modal.isOpened ? null : s);
                        })(b));
                    let D = (0, l.useMemo)(
                            () =>
                                b.infoLoadingState.isLoading || !b.meta
                                    ? (0, r.jsx)(h.c, { className: eJ().header, coverRadius: 'round' })
                                    : (0, r.jsx)(eg, { className: eJ().header, artistMeta: b.meta, ref: T, onCoverClick: H ? B : void 0 }),
                            [b.infoLoadingState.isLoading, b.meta, H, T, B],
                        ),
                        M = [];
                    return (b.infoLoadingState.isNeededToLoad && M.push(b.getInfo({ artistId: p, preloadedArtist: f })),
                    b.landing.isNeededToLoad && M.push(b.landing.getArtistSkeleton({ artistId: p, skeletonId: u.p.ARTIST }, { preloadBlocksCount: 2 })),
                    M.length && (0, l.use)(Promise.allSettled(M)),
                    b.isInfoSomethingWentWrong)
                        ? (0, r.jsx)(e_.SomethingWentWrong, {})
                        : (null == (v = b.meta) ? void 0 : v.artist.isLegalRejected)
                          ? (0, r.jsx)(eC.M, { data: b.meta.artist.resolvedModalData })
                          : (0, r.jsxs)(ev.h, {
                                scrollElement: C,
                                children: [
                                    (0, r.jsx)(eL.Y, { style: I, innerHeaderRef: w }),
                                    (0, r.jsx)('div', { className: eJ().averageColorBackground, style: S }),
                                    (0, r.jsxs)(_.N, {
                                        className: eJ().root,
                                        containerClassName: eJ().content,
                                        ref: N,
                                        'data-test-id': c.Xk.artist.ARTIST_PAGE,
                                        children: [
                                            (0, r.jsxs)('div', { children: [D, (0, r.jsx)(e8, { artist: b })] }),
                                            (0, r.jsx)(eT.A, { children: (0, r.jsx)(eN.w, { className: eJ().footer }) }),
                                        ],
                                    }),
                                ],
                            });
                }),
                e9 = (0, n.PA)((e) =>
                    (0, r.jsx)(d.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: o.AppScreen.ArtistScreen,
                        pageIdForFrom: S.b.ARTIST,
                        mainObjectId: e.artistId,
                        mainObjectType: o.DomainObjectType.Artist,
                        children: (0, r.jsx)(e2, { ...e }),
                    }),
                );
            var e7 = a(21438);
            let e6 = () => {
                let e = (0, i.useSearchParams)().get('artistId');
                return ((e && (0, e7.L)(e)) || (0, i.notFound)(), (0, r.jsx)(e9, { artistId: e }));
            };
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
        83602: (e, t, a) => {
            'use strict';
            a.d(t, { E: () => u });
            var r = a(9519),
                i = a(72542),
                n = a(21424),
                l = a(4653);
            let s = (e) => l.U.parseAcceptLanguage(null != e ? e : void 0);
            var o = a(53470);
            let d = (e) => {
                var t;
                return null != (t = { ru: o.$.RU, en: o.$.EN, uz: o.$.UZ, kk: o.$.KK }[e]) ? t : o.$.RU;
            };
            var c = a(95330);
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
                    return d((0, n.k)(this.config, this.config.defaultLang));
                }
                getLanguage() {
                    return d((0, n.k)(this.config, this.language));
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
                    return this.config.langs.map((e) => d((0, n.k)(this.config, e)));
                }
                async loadDictionary() {
                    let e = (0, n.k)(this.config, this.language);
                    try {
                        this.dictionary = await (0, c.M)(e);
                    } catch (t) {
                        (t instanceof Error && this.logger.error(t, { language: e }), (this.dictionary = {}));
                    }
                    return this.dictionary;
                }
                constructor({ serverDetectedLocale: e, isBuildTypeDesktop: t, storage: a, changeLanguageHandler: o, logger: d }) {
                    let c;
                    if (
                        ((0, r._)(this, 'language', void 0),
                        (0, r._)(this, 'storage', void 0),
                        (0, r._)(this, 'dictionary', void 0),
                        (0, r._)(this, 'config', void 0),
                        (0, r._)(this, 'logger', void 0),
                        (0, r._)(this, 'changeLanguageHandler', void 0),
                        (0, r._)(this, 'serverDetectedLocale', void 0),
                        (this.storage = a),
                        (this.logger = d),
                        (this.changeLanguageHandler = o),
                        (this.serverDetectedLocale = e),
                        (this.config = i.pE[i.cy]),
                        t)
                    ) {
                        if ('undefined' != typeof navigator) {
                            var u;
                            let e;
                            c = ((e = this.config), new l.U({ brandConfig: e, enableWideLanguageSelectWithBrandLangs: !0 })).getLang({
                                cookieLang: (null == (u = this.storage) ? void 0 : u.get()) || void 0,
                                acceptLangs: s(navigator.languages.join()),
                            });
                        }
                    } else [c] = s(e) || [];
                    this.language = (0, n.k)(this.config, c);
                }
            }
        },
        84160: (e, t, a) => {
            Promise.resolve().then(a.bind(a, 79923));
        },
        84255: (e, t, a) => {
            'use strict';
            a.d(t, { D: () => o });
            var r = a(88800),
                i = a(84961),
                n = a(53548),
                l = a(18593),
                s = a(10829);
            let o = (0, i.PA)((e) => {
                let { track: t, index: a, entitiesData: i, contextId: o, from: d } = e,
                    c = t.id,
                    u = (0, n.useMemo)(
                        () => ({
                            contextData: { type: l.K.Various, meta: { id: o }, from: d },
                            entitiesData: i,
                            queueParams: { index: a, entityId: c },
                            loadContextMeta: !1,
                        }),
                        [o, d, i, a, c],
                    );
                return (0, r.jsx)(s.K, { track: t, playContextParams: u });
            });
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
            var r = a(88800),
                i = a(65724),
                n = a(84961),
                l = a(53548),
                s = a(1952),
                o = a(72288),
                d = a(16472),
                c = a.n(d);
            let u = (0, n.PA)((e) => {
                let { className: t, coverRadius: a = 'm', isActive: n } = e,
                    {
                        settings: { isMobile: d },
                    } = (0, o.g)(),
                    u = (0, l.useMemo)(
                        () =>
                            d
                                ? (0, r.jsxs)('div', {
                                      className: c().controls,
                                      children: [
                                          (0, r.jsx)(s.W, { className: c().button, radius: 'round', isActive: n }),
                                          (0, r.jsx)(s.W, { className: c().button, radius: 'round', isActive: n }),
                                          (0, r.jsx)(s.W, { className: c().button, radius: 'round', isActive: n }),
                                      ],
                                  })
                                : (0, r.jsxs)('div', {
                                      className: c().controls,
                                      children: [
                                          (0, r.jsx)(s.W, { className: c().desktopPlayButton, isActive: n }),
                                          (0, r.jsx)(s.W, { className: c().button, radius: 'round', isActive: n }),
                                          (0, r.jsx)(s.W, { className: c().button, radius: 'round', isActive: n }),
                                          (0, r.jsx)(s.W, { className: c().button, radius: 'round', isActive: n }),
                                      ],
                                  }),
                        [n, d],
                    );
                return (0, r.jsxs)('div', {
                    className: (0, i.$)(c().root, t),
                    children: [
                        (0, r.jsx)(s.W, { className: c().cover, radius: a, isActive: n }),
                        (0, r.jsxs)('div', {
                            className: c().content,
                            children: [
                                (0, r.jsxs)('div', {
                                    className: c().info,
                                    children: [
                                        (0, r.jsx)(s.W, { className: c().entityName, radius: 's', isActive: n }),
                                        (0, r.jsx)(s.W, { className: c().title, radius: 'xl', isActive: n }),
                                        (0, r.jsx)(s.W, { className: c().meta, radius: 's', isActive: n }),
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
            a.d(t, { l: () => r });
            let r = 'ru';
        },
        93554: (e, t, a) => {
            'use strict';
            a.d(t, { k: () => k });
            // for PulseSync: BEGIN imports for native addon header action buttons and tooltips
            var pulseSyncHeaderReact = a(53548),
                pulseSyncHeaderJsx = a(88800),
                pulseSyncHeaderIcon = a(19696),
                pulseSyncHeaderButton = a(31006),
                pulseSyncHeaderTooltip = a(94398);
            // for PulseSync: END imports for native addon header action buttons and tooltips
            var r = a(88800),
                i = a(65724),
                n = a(84961),
                l = a(53548),
                s = a(74648),
                o = a(17392),
                d = a(88542),
                c = a(19696),
                u = a(37322),
                m = a(24767),
                g = a(44450),
                _ = a(26e3),
                h = a(40210),
                v = a(86462),
                p = a(91051),
                f = a(7628),
                x = a(85904),
                b = a.n(x),
                y = a(33169);
            let j = 'entity-header-block-controls',
                A = (0, n.PA)((e) => {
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
                            title: n,
                            meta: g,
                            controls: _,
                            className: h,
                            forwardRef: x,
                            canChangeTitle: A = !1,
                            maxTitleLength: k,
                            onTitleChange: C,
                            cover: N,
                            version: T,
                            onVersionClick: L,
                            disclaimerLabel: w,
                            entityNameIcon: P,
                            headingVariant: S,
                            titleClassName: I,
                            metaClassName: H,
                            contentClassName: R,
                            withHeadingClamp: E,
                            entityNameClassName: B,
                            logo: D,
                            coverCellClassName: O,
                            infoClassName: M,
                            linkTitle: U,
                            onTitleLinkClick: z,
                            showMobileLoginButton: W,
                            showMobileSubscriptionButton: F,
                        } = e,
                        [q, V] = (0, d.d)(),
                        {
                            openPaymentWidgetModal: K,
                            mainText: G,
                            mainTextA11y: $,
                            isShimmerActive: Y,
                            isShimmerVisible: X,
                            oneClickAvailable: Z,
                            oneClickDisclaimerText: Q,
                            oneClickDisclaimerTextA11y: J,
                        } = (0, v.D)({ storeName: 'music', isEnabled: !!F, offerElement: { element: q, intersectionPropertyId: j } }),
                        ee = (0, l.useMemo)(
                            () =>
                                w
                                    ? (0, r.jsx)('div', {
                                          className: b().entityContainer,
                                          children: (0, r.jsx)(u.t, {
                                              size: 'm',
                                              className: b().disclaimerLabel,
                                              'data-test-id': o.e8.pageHeader.DISCLAIMER_LABEL,
                                              children: w,
                                          }),
                                      })
                                    : (0, r.jsxs)(m.t, {
                                          variant: 'div',
                                          type: 'text',
                                          size: 'm',
                                          weight: 'medium',
                                          className: (0, i.$)(b().entityName, B),
                                          'data-test-id': o.e8.pageHeader.ENTITY_NAME,
                                          children: [a, P],
                                      }),
                            [w, a, B, P],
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
                    return (0, r.jsxs)('div', {
                        className: (0, i.$)(
                            b().root,
                            { [b().root_withCover]: (0, l.isValidElement)(N), [b().root_withCoverAndLogo]: (0, l.isValidElement)(D) && (0, l.isValidElement)(N) },
                            h,
                        ),
                        ref: x,
                        'data-test-id': o.e8.pageHeader.ENTITY_HEADER,
                        children: [
                            N && (0, r.jsx)('div', { className: (0, i.$)(b().coverCell, O), children: N }),
                            (0, r.jsxs)('div', {
                                className: (0, i.$)(b().content, R),
                                children: [
                                    (0, r.jsxs)('div', {
                                        className: (0, i.$)(b().info, M),
                                        children: [
                                            ee,
                                            (0, r.jsx)(y.R, {
                                                onTitleLinkClick: z,
                                                link: U,
                                                className: (0, i.$)(b().title, I, { [b().title_withDisclaimerLabel]: !!w }),
                                                title: n,
                                                'aria-labelledby': t,
                                                canChange: A,
                                                maxTitleLength: k,
                                                onChange: C,
                                                version: T,
                                                onVersionClick: L,
                                                headingVariant: S,
                                                withHeadingClamp: E,
                                            }),
                                            !!g && (0, r.jsx)('div', { className: (0, i.$)(b().meta, { [b().meta_withDisclaimerLabel]: !!w }, H), children: g }),
                                        ],
                                    }),
                                    // for PulseSync: BEGIN inject native addon items into the header action group
                                    (0, r.jsx)('div', {
                                        className: b().controls,
                                        'data-test-id': o.e8.pageHeader.BASE_PAGE_HEADER_CONTROLS,
                                        children: pulseSyncInjectHeaderActionsItems(Array.isArray(_) ? _ : [_]),
                                    }),
                                    // for PulseSync: END inject native addon items into the header action group
                                    W &&
                                        (0, r.jsxs)('div', {
                                            className: b().buttonContainer,
                                            children: [
                                                (0, r.jsx)(f.H, {
                                                    size: 'l',
                                                    variant: 'default',
                                                    buttonText: (0, r.jsx)(s.A, { id: 'authorization.enter-and-listen-button' }),
                                                    className: b().loginButton,
                                                    'data-test-id': o.e8.pageHeader.UNAUTHORIZED_BUTTON,
                                                }),
                                                (0, r.jsxs)(m.t, {
                                                    variant: 'div',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    className: b().bonusText,
                                                    children: [
                                                        (0, r.jsx)(c.t, { variant: 'gift', size: 'xxs', className: b().giftIcon }),
                                                        (0, r.jsx)(s.A, { id: 'payment.learn-personal-bonus' }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                    F &&
                                        (0, r.jsxs)('div', {
                                            className: b().buttonContainer,
                                            children: [
                                                (0, r.jsx)(p.b, {
                                                    mainText: G,
                                                    ariaLabel: $,
                                                    mainTextFontSize: 'm',
                                                    ref: V,
                                                    onClick: K,
                                                    isShimmerActive: Y,
                                                    isShimmerVisible: X,
                                                    color: 'primary',
                                                    className: b().button,
                                                    'data-intersection-property-id': j,
                                                    'data-test-id': o.e8.pageHeader.FREEMIUM_BUTTON,
                                                }),
                                                Z &&
                                                    (0, r.jsx)(m.t, {
                                                        variant: 'div',
                                                        size: 's',
                                                        weight: 'normal',
                                                        'aria-label': J,
                                                        className: b().oneClickDisclaimerText,
                                                        'data-test-id': o.e8.pageHeader.DISCLAIMER_TEXT,
                                                        children: Q,
                                                    }),
                                            ],
                                        }),
                                ],
                            }),
                            (0, l.isValidElement)(D) && (0, r.jsx)('div', { className: b().logo, children: D }),
                        ],
                    });
                }),
                k = (0, l.forwardRef)((e, t) =>
                    (0, r.jsx)(g.r, { page: _.l.ENTITY_HEADER, places: [h.R.BOTTOM_BUTTON], children: (0, r.jsx)(A, { forwardRef: t, ...e }) }),
                );
        },
        95330: (e, t, a) => {
            'use strict';
            a.d(t, { M: () => d, X: () => o });
            var r = a(39499),
                i = a(72542);
            let n = async (e) => e.then((e) => e.default),
                l = i.pE[i.cy],
                s = l.langs.reduce((e, t) => (e.set(t, async () => n(a(3017)('./'.concat(t, '.json')))), e), new Map()),
                o = l.langs.reduce((e, t) => (e.set(t, async () => n(a(46646)('./'.concat(t, '.json')))), e), new Map()),
                d = async function (e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : s,
                        a = t.get(e),
                        i = t.get('ru');
                    if (a) return a();
                    if (i) return i();
                    throw new r.t('No translations for '.concat(e, ' or ru languages'));
                };
        },
        97434: (e, t, a) => {
            'use strict';
            a.d(t, { W: () => s });
            var r = a(18755),
                i = a(46422),
                n = a(4370),
                l = a(85587);
            let s = (e, t) => {
                let a = (0, i.W)();
                return (0, r.c)(() => {
                    var r;
                    (null == t || t(),
                        (null == e ? void 0 : e.type) === l.Z.UNSAFE && e.shouldHistoryBack && (a.canBack ? a.back() : a.replaceState({ href: n.Z.main.href })),
                        null == e || null == (r = e.onDisclaimerRejectHandler) || r.call(e));
                });
            };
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
        98939: (e, t, a) => {
            'use strict';
            a.d(t, { dZ: () => h, Nh: () => v, xW: () => c });
            var r = a(9519),
                i = a(98331),
                n = a(95958),
                l = a(33580),
                s = a(16992),
                o = a(69629);
            function d(e, t, a) {
                let r = (function (e) {
                    try {
                        switch (typeof e) {
                            case 'string':
                            case 'number':
                            case 'boolean':
                                return e;
                            case 'object':
                                if (null === e) return;
                                if (Array.isArray(e))
                                    return e.flatMap((e) => {
                                        switch (typeof e) {
                                            case 'string':
                                            case 'number':
                                            case 'boolean':
                                                return [String(e)];
                                            case 'object':
                                                return [null === e ? 'null' : o(e)];
                                            default:
                                                return [];
                                        }
                                    });
                                return o(e);
                            default:
                                return;
                        }
                    } catch (e) {
                        return;
                    }
                })(a);
                void 0 !== r && (e[t] = r);
            }
            let c = [
                'request.headers.cookie',
                'request.headers.x-ya-service-ticket',
                'request.headers.x-ya-user-ticket',
                'request.headers.authorization',
                'request.headers.x-authorization',
                'request.headers.x-yandex-music-crowdtest-token',
                'request.headers.content-security-policy',
                'request.headers.x-ya-balancer-service-ticket',
                'request.headers.x-balancer-tvm-service-ticket',
                'response.headers.cookie',
                'response.headers.set-cookie',
                'response.headers.x-ya-service-ticket',
                'response.headers.x-ya-user-ticket',
                'response.headers.x-ya-balancer-service-ticket',
                'response.headers.x-balancer-tvm-service-ticket',
                'response.headers.x-authorization',
                'response.headers.content-security-policy',
            ];
            function u(e, t) {
                let a = {},
                    r = e instanceof Headers ? e.entries() : Object.entries((0, l.u4)(e) ? e : {}),
                    i = 'request' === t ? n.VT : n.J9;
                for (let [e, t] of r) {
                    let r = e.toLowerCase(),
                        n = c.includes('request.headers.'.concat(r)) || c.includes('response.headers.'.concat(r)) ? 'SECRET' : t;
                    d(a, ''.concat(i, '.').concat(r), n);
                }
                return a;
            }
            function m(e) {
                return (0, l.u4)(e) ? e : {};
            }
            function g(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function _(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class h {
                logError(e, t, a, r) {
                    var i, n, l;
                    let s = m(a.cause),
                        o = m(s.request),
                        d = m(s.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (i = o.method) ? i : d.method,
                            url: g(o.url) || g(o.requestUrl) || g(d.url),
                            headers: null != (n = o.headers) ? n : d.headers,
                            body: 'function' == typeof o.json ? void 0 : null != (l = o.json) ? l : d.json,
                        },
                        response: void 0 === s.response ? void 0 : m(s.response),
                        error: a,
                        retryCount: r,
                    });
                }
                log(e) {
                    var t, a;
                    let { level: r, status: l, request: o, error: c } = e,
                        h = g(o.url),
                        v = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(h),
                        p = (function (e, t, a) {
                            let { request: r, response: i, retryCount: l } = e,
                                s = {};
                            if (
                                (d(s, n.uU, r.method),
                                d(s, n.U_, t),
                                d(s, n.NU, (null == a ? void 0 : a.search) ? a.search.slice(1) : void 0),
                                d(s, 'http.request.body', r.body),
                                d(s, 'http.request.retries', l),
                                Object.assign(s, u(r.headers, 'request')),
                                i)
                            ) {
                                let e = m(i.timings);
                                (d(s, n.z9, _(i)), d(s, n.n4, m(e.phases).total), Object.assign(s, u(i.headers, 'response')));
                            }
                            return s;
                        })(e, h, v),
                        f = 'string' == typeof o.method && o.method ? o.method : 'unknown',
                        x = (0, i.n)({
                            component: 'Resource',
                            status: l,
                            method: f,
                            host: null != (t = null == v ? void 0 : v.origin) ? t : 'unknown',
                            path: null != (a = null == v ? void 0 : v.pathname) ? a : 'unknown',
                        });
                    if (!c) return void this.logger[r](x, p);
                    let [b, y] = (0, s.$)(x, c),
                        j = { ...p, ...y };
                    (d(j, 'exception.data', c.data), this.logger[r](b, j));
                }
                constructor(e) {
                    ((0, r._)(this, 'logger', void 0),
                        (0, r._)(this, 'beforeRequestHook', (e) => {
                            this.log({ level: 'info', status: 'start', request: { method: e.method, url: e.url || e.requestUrl, headers: e.headers, body: e.json } });
                        }),
                        (0, r._)(this, 'beforeRetryHook', (e, t) => {
                            this.logError('retry', 'warn', e, t);
                        }),
                        (0, r._)(this, 'afterResponseHook', (e) => {
                            let t = m(e),
                                a = _(t);
                            if (void 0 !== a && a >= 200 && a <= 299) {
                                let a = m(t.request);
                                this.log({ level: 'info', status: 'end', request: { method: a.method, url: e.url, headers: a.headers, body: a.body }, response: t });
                            }
                            return e;
                        }),
                        (0, r._)(this, 'beforeErrorHook', (e) => (this.logError('fail', 'error', e), e)),
                        (this.logger = e));
                }
            }
            let v = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
        99409: (e, t, a) => {
            'use strict';
            a.d(t, { q: () => r });
            let r = (e) => ({ controlSize: e ? 'l' : 's', iconSize: e ? 'm' : 'xxs' });
        },
        99890: (e, t, a) => {
            'use strict';
            a.d(t, { C8: () => n, UC: () => l, dM: () => s, uV: () => o });
            var r = a(89916),
                i = a(98939);
            let n = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                l = (e) => (e.uid ? 'authorized' : 'no-uid'),
                s = (e) => {
                    if (!(e instanceof r.m5) || !(0, i.Nh)(e.cause)) return 'unexpected';
                    let t = ((e) => {
                        if (!(0, i.Nh)(e.cause)) return;
                        let t = e.cause.response;
                        if ('object' == typeof t && null !== t) {
                            if ('statusCode' in t && 'number' == typeof t.statusCode) return t.statusCode;
                            if ('status' in t && 'number' == typeof t.status) return t.status;
                        }
                    })(e);
                    return void 0 === t ? 'transport' : 401 === t ? '401' : t >= 400 && t < 500 ? '4xx' : t >= 500 && t < 600 ? '5xx' : 'unexpected';
                },
                o = (e) => {
                    try {
                        var t;
                        null == (t = window.musicDesktop) || t.authorization.reportDiagnostic(e);
                    } catch (e) {}
                };
        },
    },
    (e) => {
        (e.O(
            0,
            [
                3005, 3089, 4262, 692, 1191, 3776, 3418, 5389, 5926, 4119, 9685, 5395, 5767, 4316, 7074, 2211, 4604, 7859, 9609, 3377, 1138, 893, 6252, 3076, 727, 6706,
                4771, 4487, 4454, 3075, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 3098, 1924, 9638, 577, 1223, 3881, 7026, 9331, 5200, 1424, 3317, 5847, 2591,
                3291, 79, 467, 3563, 9110, 6820, 6542, 6939, 1401, 5772, 763, 2670, 7358,
            ],
            () => e((e.s = 84160)),
        ),
            (_N_E = e.O()));
    },
]);

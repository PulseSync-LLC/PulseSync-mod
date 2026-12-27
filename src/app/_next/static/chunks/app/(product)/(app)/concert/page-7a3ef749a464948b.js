(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7167],
    {
        1606: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { n: () => a }),
                (function (e) {
                    ((e.ALBUM = 'album_tab'), (e.PRESAVED_ALBUM = 'presaved_album_tab'));
                })(a || (a = {})));
        },
        3685: (e, t, r) => {
            'use strict';
            r.d(t, { Q: () => n });
            var a = r(53548);
            let n = (e, t) => ({
                topColorStyle: (0, a.useMemo)(() => {
                    if (void 0 === t) return;
                    let r = t - 17;
                    return { '--average-color-background': e, transform: 'translateY('.concat(t >= 17 ? 0 : r, 'px)'), opacity: 1 };
                }, [t, e]),
                headerStyle: (0, a.useMemo)(() => ({ '--average-color-background': e }), [e]),
            });
        },
        4182: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { r: () => a }),
                (function (e) {
                    ((e.RU = 'ru'), (e.COM = 'com'), (e.KZ = 'kz'), (e.BY = 'by'), (e.UZ = 'uz'), (e.KG = 'kg'));
                })(a || (a = {})));
        },
        6474: (e) => {
            e.exports = {
                root: 'ConcertPage_root__pqTvU',
                averageColorBackground: 'ConcertPage_averageColorBackground__wj67a',
                header: 'ConcertPage_header__FxHk1',
                container: 'ConcertPage_container__ca9h4',
                footer: 'ConcertPage_footer____Dnb',
                skeleton: 'ConcertPage_skeleton__8aWkf',
                error: 'ConcertPage_error__gcEp_',
            };
        },
        7628: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => m });
            var a = r(88800),
                n = r(74648),
                s = r(58390),
                o = r(17392),
                i = r(18755),
                l = r(31006),
                c = r(24767),
                d = r(99890),
                u = r(4086),
                _ = r(41928);
            let m = (e) => {
                let { size: t = 'm', variant: r = 'default', color: m = 'primary', withRipple: h = !0, buttonText: v, isBlock: g, key: p, className: x } = e,
                    f = (0, s.useRouter)(),
                    b = (0, _.N)().get(u.QG),
                    C = (0, i.c)(() => {
                        b.authorizationUrl && ((0, d.uV)({ stage: 'attempt-start', trigger: 'user' }), f.push(b.authorizationUrl));
                    });
                return (0, a.jsx)(
                    l.t,
                    {
                        onClick: C,
                        className: x,
                        isBlock: g,
                        color: m,
                        variant: r,
                        size: t,
                        radius: 'xxxl',
                        withRipple: h,
                        'data-test-id': o.S7.UNAUTHORIZED_BUTTON,
                        children: v || (0, a.jsx)(c.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, a.jsx)(n.A, { id: 'authorization.enter-button' }) }),
                    },
                    p,
                );
            };
        },
        8021: (e, t, r) => {
            Promise.resolve().then(r.bind(r, 52832));
        },
        11558: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => d });
            var a = r(27403),
                n = r(21891),
                s = r(9330),
                o = 1 / 0;
            let i = function (e) {
                var t,
                    r = (t = e) ? ((t = (0, s.A)(t)) === o || t === -o ? (t < 0 ? -1 : 1) * 17976931348623157e292 : t == t ? t : 0) : 0 === t ? t : 0,
                    a = r % 1;
                return r == r ? (a ? r - a : r) : 0;
            };
            var l = Math.ceil,
                c = Math.max;
            let d = function (e, t, r) {
                t = (r ? (0, n.A)(e, t, r) : void 0 === t) ? 1 : c(i(t), 0);
                var s = null == e ? 0 : e.length;
                if (!s || t < 1) return [];
                for (var o = 0, d = 0, u = Array(l(s / t)); o < s;) u[d++] = (0, a.A)(e, o, (o += t));
                return u;
            };
        },
        12479: (e) => {
            e.exports = { root: 'InfoBlock_root__2D2Mj', infoTitle: 'InfoBlock_infoTitle___At72', link: 'InfoBlock_link__iA21Q' };
        },
        14088: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { E: () => a }),
                (function (e) {
                    ((e.SHOW_AND_LOAD = 'SHOW_AND_LOAD'), (e.LOAD_AND_SHOW = 'LOAD_AND_SHOW'));
                })(a || (a = {})));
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
        16992: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => l });
            var a = r(95958),
                n = r(3176),
                s = r(50273),
                o = r(57276);
            let i = function (e) {
                if (!(0, s.A)(e)) return !1;
                var t = (0, n.A)(e);
                return '[object Error]' == t || '[object DOMException]' == t || ('string' == typeof e.message && 'string' == typeof e.name && !(0, o.A)(e));
            };
            function l(e, t) {
                let r = ((e) => {
                        try {
                            return i(e) ? e : Error(String(e));
                        } catch {
                            return Error('Unknown error');
                        }
                    })(t),
                    n = { [a.R8]: r.message };
                return ('code' in r && ('string' == typeof r.code || 'number' == typeof r.code) && (n[a.Vj] = r.code), [{ name: r.name, message: e, stack: r.stack }, n]);
            }
        },
        26756: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => d });
            var a = r(88800),
                n = r(84961),
                s = r(24767),
                o = r(72288),
                i = r(91292),
                l = r(12479),
                c = r.n(l);
            let d = (0, n.PA)((e) => {
                let { children: t, href: r, className: n } = e,
                    {
                        currentTrackInfo: { modal: l },
                    } = (0, o.g)();
                return r
                    ? (0, a.jsx)(i.N, {
                          className: c().link,
                          href: r,
                          onClick: l.close,
                          children: (0, a.jsx)(s.t, { className: n, variant: 'div', size: 'l', children: t }),
                      })
                    : (0, a.jsx)(s.t, { className: n, variant: 'div', size: 'l', children: t });
            });
        },
        27403: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => a });
            let a = function (e, t, r) {
                var a = -1,
                    n = e.length;
                (t < 0 && (t = -t > n ? 0 : n + t), (r = r > n ? n : r) < 0 && (r += n), (n = t > r ? 0 : (r - t) >>> 0), (t >>>= 0));
                for (var s = Array(n); ++a < n;) s[a] = e[a + t];
                return s;
            };
        },
        33169: (e, t, r) => {
            'use strict';
            r.d(t, { R: () => k });
            // for PulseSync: BEGIN imports for native addon header title items
            var pulseSyncHeaderReact = r(53548),
                pulseSyncHeaderJsx = r(88800),
                pulseSyncHeaderText = r(24767),
                pulseSyncHeaderIcon = r(19696);
            // for PulseSync: END imports for native addon header title items
            var a = r(88800),
                n = r(65724),
                s = r(84961),
                o = r(53548),
                i = r(50987),
                l = r(17392),
                c = r(18755),
                d = r(65840),
                u = r(31006),
                _ = r(19696),
                m = r(97674),
                h = r(24767),
                v = r(63807);
            let g = (e) => {
                let { children: t, title: r, className: n } = e,
                    { setTitleElement: s, setTitle: i } = (0, o.useContext)(v.B),
                    l = (0, o.useRef)(null);
                return (
                    (0, o.useEffect)(() => {
                        ((null == l ? void 0 : l.current) && s(l), r && i(r));
                    }, [l, r, s, i]),
                    (0, o.useEffect)(
                        () => () => {
                            i('');
                        },
                        [i],
                    ),
                    (0, a.jsx)('div', { ref: l, className: n, children: t })
                );
            };
            var p = r(78940),
                x = r(72288),
                f = r(91292),
                b = r(59378),
                C = r(48100),
                N = r.n(C);
            let k = (0, s.PA)((e) => {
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
                        'aria-labelledby': r,
                        canChange: s = !1,
                        onChange: v,
                        maxTitleLength: C,
                        version: k = '',
                        onVersionClick: j,
                        className: y,
                        headingVariant: T = 'h2',
                        withHeadingClamp: w = !0,
                        link: P,
                        onTitleLinkClick: H,
                    } = e,
                    {
                        settings: { isMobile: E },
                    } = (0, x.g)(),
                    { formatMessage: A } = (0, i.A)(),
                    [B, I] = (0, o.useState)(!1),
                    O = (0, o.useRef)(null),
                    S = t.length + k.length > 25,
                    L = (0, p.Z)(null != P ? P : ''),
                    R = (0, c.c)((e) => {
                        (null == H || H(), L(e));
                    }),
                    D = (0, o.useMemo)(
                        () =>
                            E
                                ? { font: N().font_mobile, iconLink: N().arrowWrapper_mobile }
                                : S
                                  ? { font: N().font_long, iconLink: N().arrowWrapper_long }
                                  : { font: N().font_short, iconLink: N().arrowWrapper_short },
                        [E, S],
                    ),
                    M = !E && s && B,
                    z = (0, o.useCallback)(() => {
                        var e;
                        (I(!0), null == (e = O.current) || e.focus());
                    }, []),
                    W = (0, o.useCallback)(
                        (e) => {
                            (I(!1), null == v || v(e));
                        },
                        [v],
                    ),
                    U = (0, d.L)(() =>
                        (0, a.jsx)('span', {
                            className: (0, n.$)(N().arrowWrapper, D.iconLink),
                            children: (0, a.jsx)(_.t, { className: N().titleWithLinkIcon, size: 'xs', variant: 'arrowRight' }),
                        }),
                    ),
                    F = (0, d.L)(() =>
                        (0, a.jsxs)(m.t, {
                            variant: T,
                            id: r,
                            lineClamp: E && w ? 2 : void 0,
                            className: (0, n.$)(N().heading, { [N().heading_withVersion]: k }),
                            'data-test-id': l.e8.pageHeader.ENTITY_TITLE,
                            children: [
                                (0, a.jsx)(h.t, { className: (0, n.$)(N().font, D.font, N().title), variant: 'span', children: t }),
                                k &&
                                    (0, a.jsx)(h.t, {
                                        onClick: j,
                                        className: (0, n.$)(N().font, D.font, N().version, { [N().version_withOtherVersions]: j }),
                                        variant: 'span',
                                        'data-test-id': l.e8.pageHeader.ENTITY_VERSION,
                                        children: ' '.concat(k),
                                    }),
                                P && !E && U,
                            ],
                        }),
                    ),
                    V = (0, d.L)(() =>
                        P
                            ? (0, a.jsxs)(f.N, {
                                  className: N().titleWithLink,
                                  containerClassName: N().linkContainer,
                                  textClassName: N().linkText,
                                  href: P,
                                  onClick: R,
                                  children: [F, E && U],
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
                return (0, a.jsxs)(a.Fragment, {
                    children: [
                        !M &&
                            (0, a.jsxs)('div', {
                                className: (0, n.$)(N().root, y),
                                // for PulseSync: BEGIN inject native addon items into the header title
                                children: pulseSyncInjectHeaderTitleItems([
                                    (0, a.jsx)(g, { title: t, className: N().stickyTitle, children: V }),
                                    s &&
                                        (0, a.jsx)('div', {
                                            className: (0, n.$)(N().editButton, { [N().editButton_centered]: !S && !E }),
                                            children: (0, a.jsx)(u.t, {
                                                onClick: z,
                                                'aria-label': A({ id: 'playlist-actions.change-title' }),
                                                icon: (0, a.jsx)(_.t, { size: 'xxs', variant: 'pencil' }),
                                                size: 's',
                                                radius: 'round',
                                                'data-test-id': l.e8.pageHeader.EDIT_TITLE_BUTTON,
                                            }),
                                        }),
                                ]),
                                // for PulseSync: END inject native addon items into the header title
                            }),
                        M &&
                            (0, a.jsx)('div', {
                                className: N().textFieldContainer,
                                children: (0, a.jsx)(b.A, {
                                    text: t,
                                    className: (0, n.$)(N().font, D.font, N().textField, N().title, { [N().textField_long]: S && !E }),
                                    onChangeFinish: W,
                                    maxTextLength: C,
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
        38053: (e, t, r) => {
            'use strict';
            r.d(t, { O: () => c });
            var a = r(88800),
                n = r(65724),
                s = r(33580),
                o = r(97674),
                i = r(12479),
                l = r.n(i);
            let c = (e) => {
                let { title: t, className: r, titleClassName: i, infoDescription: c, ...d } = e;
                return (0, a.jsxs)('div', {
                    className: (0, n.$)(l().root, r),
                    ...(0, s.OZ)(d),
                    children: [t && (0, a.jsx)(o.t, { variant: 'h4', className: (0, n.$)(l().infoTitle, i), children: t }), c],
                });
            };
        },
        41881: (e, t, r) => {
            'use strict';
            r.d(t, { k: () => i });
            var a = r(88800),
                n = r(53548),
                s = r(58779),
                o = r(32395);
            let i = (0, s.B)(
                { kind: 'provider', requiredProps: ['filterKey', 'filterValue', 'filterPos'], scope: 'filter' },
                ({ children: e, filterKey: t, filterPos: r, filterValue: s }) => {
                    let i = (0, n.useMemo)(() => ({ filterKey: t, filterPos: r, filterValue: s }), [t, r, s]);
                    return (0, a.jsx)(o.S, { value: i, children: e });
                },
            );
        },
        44757: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { A: () => a }),
                (function (e) {
                    ((e.ALL = 'ALL_WAVES_TAB'), (e.LIKED = 'LIKED_WAVES_TAB'), (e.ROOMS = 'WAVE_ROOMS_TAB'));
                })(a || (a = {})));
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
        49407: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { z: () => a }),
                (function (e) {
                    ((e.NONE = 'none'), (e.DEFAULT = 'default'), (e.CUSTOM = 'custom'));
                })(a || (a = {})));
        },
        50327: (e, t, r) => {
            'use strict';
            r.d(t, { y: () => o });
            var a = r(33580),
                n = r(8655),
                s = r(69704);
            let o = (e) => {
                let { theme: t } = (0, s.W)();
                if (e) {
                    let { r, g: s, b: o } = (0, a.E2)(e),
                        i = t === n.S.Light ? 0.15 : 0.7;
                    return 'rgba('.concat(r, ', ').concat(s, ', ').concat(o, ', ').concat(i, ')');
                }
            };
        },
        50735: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { L: () => a }),
                (function (e) {
                    ((e.VIEW = 'VIEW'), (e.CLICK = 'CLICK'));
                })(a || (a = {})));
        },
        52832: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { default: () => em }));
            var a = r(88800),
                n = r(58390),
                s = r(84961),
                o = r(53548),
                i = r(80822),
                l = r(78126),
                c = r(94394),
                d = r(26732),
                u = r(31266),
                _ = r(37848),
                m = r(17392),
                h = r(23706),
                v = r(18755),
                g = r(62635),
                p = r(65840),
                x = r(72113),
                f = r(25772),
                b = r(88894),
                C = r(65724),
                N = r(50987),
                k = r(74648),
                j = r(7600),
                y = r(84807),
                T = r(48686),
                w = r(25005),
                P = r(31006),
                H = r(24767),
                E = r(32506),
                A = r(76484),
                B = r(44167),
                I = r(13060),
                O = r(53587),
                S = r(38053),
                L = r(26756),
                R = r(98953),
                D = r(67174),
                M = r(18130),
                z = r(19696),
                W = r(29595),
                U = r(74965),
                F = r(49343);
            let V = (0, s.PA)((e) => {
                let { className: t, size: r = 's', iconSize: n = 'xxs', withRipple: s, isDisabled: o, entityMeta: i, shareLink: l, onClick: c } = e,
                    { formatMessage: d } = (0, N.A)(),
                    { notify: u } = (0, U.l)(),
                    _ = (0, v.c)(async () => {
                        (null == c || c(),
                            await window.navigator.clipboard.writeText(l),
                            u((0, a.jsx)(F.D, { entityVariant: i.variant, entityTitle: i.title }), { containerId: W.u.INFO }));
                    });
                return (0, a.jsx)(P.t, {
                    className: t,
                    variant: 'default',
                    color: 'secondary',
                    onClick: _,
                    'aria-label': d({ id: 'interface-actions.share' }),
                    size: r,
                    withRipple: s,
                    radius: 'round',
                    disabled: o,
                    icon: (0, a.jsx)(z.t, { variant: 'share', size: n }),
                    'data-test-id': m.S7.SHARE_BUTTON,
                });
            });
            var q = r(93554),
                $ = r(60902),
                K = r(65315),
                G = r.n(K);
            let Y = (0, s.PA)((e) => {
                    var t;
                    let { className: r, forwardRef: n, onCoverClick: s, concert: l, leadArtistId: c, cover: d, description: u } = e,
                        { formatMessage: _, formatDate: h } = (0, N.A)(),
                        { state: g, toggleTrue: x, toggleFalse: f } = (0, w.e)(!1),
                        b = (0, j.S)(),
                        z = (0, y.D)();
                    (0, T.W)();
                    let W = (0, A.Y)()(l),
                        U = (0, v.c)((e) => {
                            (x(), null == e || e.stopPropagation());
                        }),
                        F = (0, v.c)((e) => {
                            (b({ to: i.AppScreen.ConcertPurchaseScreen }), U(e), e.preventDefault());
                        }),
                        K = (0, v.c)(() => {
                            b({ to: i.AppScreen.ShareScreen });
                        }),
                        Y = (0, v.c)(() => {
                            b({ to: i.AppScreen.ArtistScreen });
                        }),
                        { shareLink: X, pathname: J } = (0, M.b)('/concert/:concertId', { params: { concertId: l.id } }),
                        Z = { variant: R.Y.CONCERT, id: l.id, title: null != (t = l.title) ? t : '', path: J },
                        Q = (0, p.L)(() =>
                            l.isIdentityExperimentEnabled
                                ? (0, a.jsxs)('div', {
                                      children: [
                                          (0, a.jsx)(H.t, { className: G().buttonPrice, variant: 'div', size: 'l', weight: 'medium', children: W }),
                                          l.cashbackValuePercent &&
                                              (0, a.jsx)(H.t, {
                                                  className: G().buttonCashback,
                                                  variant: 'div',
                                                  size: 'xs',
                                                  weight: 'medium',
                                                  children: (0, a.jsx)(k.A, { id: 'entity-names.cashback-percent', values: { value: l.cashbackValuePercent } }),
                                              }),
                                      ],
                                  })
                                : W,
                        ),
                        ee = (0, p.L)(() => {
                            let e = l.isIdentityExperimentEnabled ? 'l' : 's',
                                t = l.isIdentityExperimentEnabled ? 'm' : 'xxs';
                            return (0, a.jsxs)('div', {
                                className: G().controls,
                                children: [
                                    (0, a.jsx)(P.t, {
                                        'aria-hidden': !0,
                                        tabIndex: -1,
                                        radius: 'xxxl',
                                        className: (0, C.$)(G().button, { [G().button_redesigned]: l.isIdentityExperimentEnabled }),
                                        size: 's',
                                        variant: 'default',
                                        color: 'primary',
                                        onClick: F,
                                        'data-test-id': m.e8.pageHeader.CONCERT_BUY_TICKET_BUTTON,
                                        children: Q,
                                    }),
                                    (0, a.jsx)(V, { onClick: K, shareLink: X, entityMeta: Z, size: e, iconSize: t }),
                                ],
                            });
                        }),
                        et = (0, o.useMemo)(() => {
                            var e;
                            return [
                                l.city,
                                l.place,
                                h(new Date(null != (e = l.datetime) ? e : ''), { day: 'numeric', month: 'long', hour: 'numeric', minute: 'numeric' }),
                                l.contentRating,
                            ]
                                .filter(Boolean)
                                .join(' • ');
                        }, [l.city, l.place, l.datetime, l.contentRating, h]),
                        er = (0, p.L)(() => {
                            if (!u) return;
                            let e = {
                                    title:
                                        l.isIdentityExperimentEnabled && l.eventKind
                                            ? _({ id: 'concerts.about-event-kind' }, { kind: l.eventKind })
                                            : _({ id: 'track-modal.concert-title' }),
                                    message: u.text,
                                    isExpandable: !0,
                                    visibleLinesCount: 3,
                                },
                                t = (0, p.L)(() => {
                                    if (!u.genre) return;
                                    let e = (0, a.jsx)(L.D, { children: u.genre });
                                    return (0, a.jsx)(S.O, {
                                        title: _({ id: 'track-modal.genre' }),
                                        infoDescription: e,
                                        'data-test-id': m.e8.pageHeader.CONCERT_GENRE_INFO_BLOCK,
                                    });
                                }),
                                r = (0, p.L)(() => {
                                    if (!l.contentRating) return;
                                    let e = (0, a.jsx)(L.D, { children: l.contentRating });
                                    return (0, a.jsx)(S.O, {
                                        title: _({ id: 'track-modal.content-rating' }),
                                        infoDescription: e,
                                        'data-test-id': m.e8.pageHeader.CONCERT_CONTENT_RATING_INFO_BLOCK,
                                    });
                                }),
                                n = (0, p.L)(() => {
                                    if (!u.source) return;
                                    let e = (0, a.jsx)(L.D, { children: u.source });
                                    return (0, a.jsx)(S.O, {
                                        title: _({ id: 'track-modal.source' }),
                                        infoDescription: e,
                                        'data-test-id': m.e8.pageHeader.CONCERT_SOURCE_INFO_BLOCK,
                                    });
                                }),
                                s = (0, a.jsxs)('div', { className: G().bottomContent, children: [t, r, n] });
                            return (0, a.jsx)('div', {
                                className: G().overview,
                                'data-test-id': m.e8.landing.OVERVIEW,
                                children: (0, a.jsx)(E.F, {
                                    modalClassName: (0, C.$)(G().overviewModal, G().important),
                                    textButton: _({ id: 'interface-actions.more-details' }),
                                    buttonClassName: (0, C.$)(G().overviewButton, G().important),
                                    messageModalClassName: G().overviewMessageModal,
                                    messageClassName: G().overviewMessage,
                                    creditsModal: s,
                                    meta: e,
                                    withShowButton: !0,
                                }),
                            });
                        }),
                        ea = (0, o.useMemo)(
                            () =>
                                (0, a.jsxs)('div', {
                                    className: G().meta,
                                    children: [
                                        et &&
                                            (0, a.jsx)(H.t, {
                                                variant: 'span',
                                                type: 'text',
                                                size: 'm',
                                                weight: 'medium',
                                                'data-test-id': m.e8.pageHeader.CONCERT_META_INFO,
                                                children: et,
                                            }),
                                        !l.isIdentityExperimentEnabled && l.cashbackTitle && (0, a.jsx)(I.m, { className: G().cashbackBadge, title: l.cashbackTitle }),
                                        er,
                                    ],
                                }),
                            [l.cashbackTitle, l.isIdentityExperimentEnabled, et, er],
                        ),
                        en = (0, p.L)(() => {
                            if (!c) return;
                            let { href: e } = (0, D.u)('/artist/:artistId', { params: { artistId: c } });
                            return e;
                        }),
                        es = l.isIdentityExperimentEnabled && l.eventKind ? _({ id: 'concerts.event-kind' }, { kind: l.eventKind }) : '';
                    return (0, a.jsxs)('div', {
                        ref: z,
                        className: (0, C.$)(G().root, G().important),
                        children: [
                            (0, a.jsx)(q.k, {
                                onTitleLinkClick: Y,
                                linkTitle: en,
                                ref: n,
                                className: (0, C.$)(r, G().root, G().important),
                                infoClassName: G().info,
                                titleClassName: G().title,
                                entityName: es,
                                title: l.title || '',
                                meta: ea,
                                coverCellClassName: (0, C.$)(G().coverCell, G().important),
                                cover: (0, a.jsx)($.I, {
                                    buttonClassName: (0, C.$)(G().coverButton, G().important),
                                    className: G().cover,
                                    onClick: s,
                                    'aria-label': s ? _({ id: 'slider.view-concert-covers' }) : void 0,
                                    customCover: (0, a.jsx)(O.W, {
                                        datetime: l.datetime,
                                        coverColor: null == d ? void 0 : d.color,
                                        uri: null == d ? void 0 : d.uri,
                                        withMask: !0,
                                    }),
                                }),
                                controls: ee,
                                headingVariant: 'h1',
                            }),
                            (0, a.jsx)(B.h, { dataSessionId: l.dataSessionId, isOpened: g, onOpen: x, onClose: f }),
                        ],
                    });
                }),
                X = (0, o.forwardRef)((e, t) => (0, a.jsx)(Y, { forwardRef: t, ...e }));
            var J = r(14847),
                Z = r(3685),
                Q = r(69630),
                ee = r(98427),
                et = r(50327),
                er = r(44230),
                ea = r(37670),
                en = r(72288),
                es = r(97956),
                eo = r(98904),
                ei = r(60266),
                el = r(93317),
                ec = r(6474),
                ed = r.n(ec);
            let eu = (0, s.PA)((e) => {
                    var t, r;
                    let { concertId: s } = e,
                        {
                            experiments: _,
                            concert: C,
                            modals: { imageSliderModal: N },
                        } = (0, en.g)();
                    (0, l.u)();
                    let { setContentScrollRef: k, contentScrollRef: j } = (0, er.g)(),
                        { forceUpdateRefCallback: y, offsetY: T } = (0, g.G)(j),
                        w = (0, et.y)(null == (r = C.covers) || null == (t = r[0]) ? void 0 : t.color),
                        { topColorStyle: P, headerStyle: H } = (0, Z.Q)(w, T),
                        E = (0, v.c)(() => {
                            C.coversUri.length > 0 && N.openImages({ images: C.coversUri, sizeImage: 800, withAspectRatio: !1 });
                        }),
                        A = _.checkExperiment(es.z.WebNextConcertPage, 'on');
                    ((0, o.useEffect)(
                        () => () => {
                            C.reset();
                        },
                        [C, s],
                    ),
                        (0, ea.J)(C.isResolved));
                    let B = [];
                    if (
                        (C.isNeededToLoad && B.push(C.getInfo({ concertId: s })),
                        C.landing.isNeededToLoad && B.push(C.landing.getConcertSkeleton({ concertId: s, skeletonId: h.p.CONCERT_PAGE }, { preloadBlocksCount: 2 })),
                        B.length && (0, o.use)(Promise.allSettled(B)),
                        (!A || C.isNotFound) && (0, n.notFound)(),
                        C.isRejected)
                    )
                        return (0, a.jsx)(J.SomethingWentWrong, {});
                    let I = (0, p.L)(() => {
                        var e, t;
                        return C.isLoading || !C.meta || C.isRejected
                            ? (0, a.jsx)(b.c, { className: ed().header, isActive: !0 })
                            : (0, a.jsx)(c.B, {
                                  objectType: i.DomainObjectType.Concert,
                                  objectId: null == (e = C.meta) ? void 0 : e.id,
                                  objectPosX: 1,
                                  objectPosY: 1,
                                  children: (0, a.jsx)(X, {
                                      description: C.description,
                                      onCoverClick: E,
                                      leadArtistId: C.leadArtistId,
                                      ref: y,
                                      className: ed().header,
                                      concert: C.meta,
                                      cover: null == (t = C.covers) ? void 0 : t[0],
                                  }),
                              });
                    });
                    return (0, a.jsxs)(Q.h, {
                        scrollElement: j,
                        children: [
                            (0, a.jsx)(el.Y, { style: H, variant: el.V.INNER, showControls: !1 }),
                            (0, a.jsx)('div', { className: ed().averageColorBackground, style: P }),
                            (0, a.jsxs)(x.N, {
                                ref: k,
                                className: ed().root,
                                containerClassName: ed().container,
                                'data-test-id': m.Xk.concert.CONCERT_PAGE,
                                children: [
                                    (0, a.jsxs)('div', {
                                        children: [
                                            (0, a.jsx)(d.h, {
                                                tabId: '',
                                                tabPos: 0,
                                                isTabSelectedByDefault: !1,
                                                children: (0, a.jsx)(u.F, {
                                                    blockId: i.EntityTypes.ConcertHeader,
                                                    blockType: i.EntityTypes.ConcertHeader,
                                                    blockPosX: 1,
                                                    blockPosY: 1,
                                                    objectsCount: 1,
                                                    children: I,
                                                }),
                                            }),
                                            (0, a.jsx)(f.E, {
                                                containerClassName: ed().skeleton,
                                                landing: C.landing,
                                                errorComponent: (0, a.jsx)(J.SomethingWentWrong, { className: ed().error, withBackwardControl: !1 }),
                                            }),
                                        ],
                                    }),
                                    (0, a.jsx)(ei.A, { children: (0, a.jsx)(eo.w, { className: ed().footer }) }),
                                ],
                            }),
                        ],
                    });
                }),
                e_ = (0, s.PA)((e) =>
                    (0, a.jsx)(_.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: i.AppScreen.ConcertScreen,
                        pageIdForFrom: ee.b.CONCERT,
                        mainObjectId: e.concertId,
                        mainObjectType: i.DomainObjectType.Concert,
                        children: (0, a.jsx)(eu, { ...e }),
                    }),
                ),
                em = () => {
                    let e = (0, n.useSearchParams)().get('concertId');
                    return (e || (0, n.notFound)(), (0, a.jsx)(e_, { concertId: e }));
                };
        },
        60902: (e, t, r) => {
            'use strict';
            r.d(t, { I: () => _ });
            var a = r(88800),
                n = r(65724),
                s = r(17392),
                o = r(31006),
                i = r(19696),
                l = r(15757),
                c = r(81877),
                d = r(36232),
                u = r.n(d);
            let _ = (e) => {
                let { coverVariant: t, coverUri: r, isAvailable: d, className: _, withPlusBadge: m, onClick: h, 'aria-label': v, customCover: g, buttonClassName: p } = e;
                return (0, a.jsxs)(l.t, {
                    radius: 'round' === t ? 'round' : 'm',
                    className: (0, n.$)(u().root, _, { [u().root_hoverable]: !!h }),
                    children: [
                        (0, a.jsx)(o.t, {
                            className: (0, n.$)(u().coverButton, p),
                            onClick: h,
                            'aria-label': v,
                            tabIndex: h ? 0 : -1,
                            disabled: !h,
                            'data-test-id': s.S7.ENTITY_COVER_BUTTON,
                            children: g || (0, a.jsx)(c.B, { fit: 'cover', src: r, size: 300, className: u().coverImage, withAvatarReplace: !0, isAvailable: d }),
                        }),
                        m && (0, a.jsx)(i.t, { variant: 'plusBadge', className: u().plusBadge }),
                    ],
                });
            };
        },
        62635: (e, t, r) => {
            'use strict';
            r.d(t, { G: () => o });
            var a = r(5332),
                n = r(88542),
                s = r(53548),
                o = (e) => {
                    let [t, r] = (0, n.d)(),
                        [o, i] = (0, s.useState)(),
                        l = (0, s.useCallback)(() => {
                            let e = t?.getBoundingClientRect();
                            e && i(e.y);
                        }, [t]);
                    return ((0, s.useLayoutEffect)(l), (0, a.L)({ onScroll: l, elementRef: e }), { forceUpdateRefCallback: r, offsetY: o });
                };
        },
        65315: (e) => {
            e.exports = {
                root: 'PageHeaderConcert_root__zghAY',
                important: 'PageHeaderConcert_important__rx2pp',
                coverCell: 'PageHeaderConcert_coverCell__0ppUT',
                cover: 'PageHeaderConcert_cover__mJ4ml',
                controls: 'PageHeaderConcert_controls__7Ggou',
                button: 'PageHeaderConcert_button__zLikp',
                button_redesigned: 'PageHeaderConcert_button_redesigned__L2DSA',
                buttonCashback: 'PageHeaderConcert_buttonCashback__v8U65',
                buttonPrice: 'PageHeaderConcert_buttonPrice__z3YGF',
                meta: 'PageHeaderConcert_meta__5G1EX',
                cashbackBadge: 'PageHeaderConcert_cashbackBadge__HL7QW',
                info: 'PageHeaderConcert_info__wct3b',
                title: 'PageHeaderConcert_title__MoRyD',
                coverButton: 'PageHeaderConcert_coverButton__r79DU',
                bottomContent: 'PageHeaderConcert_bottomContent__d5YKQ',
                overview: 'PageHeaderConcert_overview__vbGCy',
                overviewButton: 'PageHeaderConcert_overviewButton__sXecu',
                overviewMessage: 'PageHeaderConcert_overviewMessage__q95AL',
                overviewMessageModal: 'PageHeaderConcert_overviewMessageModal__OlUO6',
                overviewModal: 'PageHeaderConcert_overviewModal__6Ubd0',
            };
        },
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function r(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function a(e) {
                var a = [];
                return (function e(n) {
                    if (null === n || 'object' != typeof n) return n;
                    if (-1 !== a.indexOf(n)) return '[Circular]';
                    if ((a.push(n), 'function' == typeof n.toJSON))
                        try {
                            var s = e(n.toJSON());
                            return (a.pop(), s);
                        } catch (e) {
                            return r(e);
                        }
                    if (Array.isArray(n)) {
                        var o = n.map(e);
                        return (a.pop(), o);
                    }
                    var i = Object.keys(n).reduce(function (a, s) {
                        return (
                            (a[s] = e(
                                (function (e, a) {
                                    if (t.call(e, a))
                                        try {
                                            return e[a];
                                        } catch (e) {
                                            return r(e);
                                        }
                                    return e[a];
                                })(n, s),
                            )),
                            a
                        );
                    }, {});
                    return (a.pop(), i);
                })(e);
            }
            ((e.exports = function (e, t, r) {
                return JSON.stringify(a(e), t, r);
            }),
                (e.exports.ensureProperties = a));
        },
        72113: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => d });
            var a = r(12540),
                n = r(70767),
                s = r(5332),
                o = r(53548),
                i = r(88800),
                l = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                c = (e) => {
                    let { forwardRef: t, className: r, containerClassName: o, children: c, ...d } = e,
                        u = (0, n.y)(t, null),
                        _ = (0, s.L)({ listenIsScrolling: !0, elementRef: u });
                    return (0, i.jsx)('div', {
                        className: (0, a.t)(l.root, { [l.root_scrolling]: _, [l.root_notScrolling]: !_ }, r),
                        ref: u,
                        ...d,
                        children: (0, i.jsx)('div', { className: (0, a.t)(l.container, o), children: c }),
                    });
                },
                d = (0, o.forwardRef)((e, t) => (0, i.jsx)(c, { forwardRef: t, ...e }));
        },
        76978: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { J: () => a }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(a || (a = {})));
        },
        83464: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { l: () => a }),
                (function (e) {
                    ((e.PLAYLIST_LIKED_TAB = 'liked_playlist_tab'), (e.PLAYLIST_CREATED_TAB = 'created_playlist_tab'));
                })(a || (a = {})));
        },
        85873: (e, t, r) => {
            'use strict';
            r.d(t, { a: () => m });
            var a = r(12540),
                n = r(5298),
                s = r(31006),
                o = r(19696),
                i = r(97674),
                l = r(20329),
                c = r(53548),
                d = r(88800),
                u = r(87819),
                _ = {
                    root: '_root_kr523_1',
                    root_withBlackShadow: '_root_withBlackShadow_kr523_13',
                    root_placement_default: '_root_placement_default_kr523_16',
                    root_placement_center: '_root_placement_center_kr523_19',
                    root_placement_right: '_root_placement_right_kr523_23',
                    root_size_default: '_root_size_default_kr523_26',
                    root_size_fitContent: '_root_size_fitContent_kr523_26',
                    root_size_fullscreen: '_root_size_fullscreen_kr523_37',
                    overlay: '_overlay_kr523_45',
                    overlay_transparent: '_overlay_transparent_kr523_48',
                    overlay_full: '_overlay_full_kr523_51',
                    header: '_header_kr523_55',
                    title: '_title_kr523_65',
                    closeButton: '_closeButton_kr523_70',
                    content: '_content_kr523_75',
                    content_withHeader: '_content_withHeader_kr523_78',
                },
                m = (e) => {
                    let {
                            initialOpen: t = !1,
                            open: r,
                            onOpenChange: m,
                            children: h,
                            className: v,
                            labelClose: g,
                            onClose: p,
                            placement: x = 'default',
                            size: f = 'default',
                            title: b,
                            header: C,
                            showHeader: N = !0,
                            headerClassName: k,
                            style: j,
                            contentClassName: y,
                            overlayClassName: T,
                            portalNode: w,
                            closeOnOutsidePress: P = !0,
                            withOverlay: H = !0,
                            withAnimation: E = !0,
                            closeButtonProps: A,
                            closeButtonDataTestId: B,
                            containerProps: I,
                            titleDataTestId: O,
                            escapeKey: S = !0,
                            lockScroll: L = !0,
                            overlayColor: R = 'transparent',
                            isMobile: D,
                            disableFocusTrap: M = !1,
                            disableGuards: z = !1,
                            restoreFocus: W = !0,
                            enableSwipe: U = !1,
                            swipableProps: F = {},
                            transitionDuration: V = 300,
                            customCloseButton: q,
                            ...$
                        } = e,
                        [K, G] = (0, c.useState)(t),
                        Y = (0, c.useRef)(null),
                        X = null != r ? r : K,
                        { context: J, refs: Z } = (0, u.we)({ open: X, onOpenChange: null != m ? m : G }),
                        { handlers: Q } = (({ ref: e, swipeableProps: t = {}, onClose: r, disableSwipe: a, placement: n, threshold: s }) => {
                            let o = (0, c.useMemo)(() => {
                                switch (n) {
                                    case 'default':
                                    default:
                                        return l.t.BOTTOM;
                                    case 'right':
                                        return l.t.RIGHT;
                                }
                            }, [n]);
                            return (0, l.n)({ ref: e, swipeableProps: t, onClose: r, disableSwipe: a, placement: o, threshold: s });
                        })({ ref: Z.floating, onClose: p, placement: x, disableSwipe: !U || !D || 'center' === x, swipeableProps: { ...F, preventScrollOnSwipe: U } }),
                        ee = (0, u.SV)([Z.setFloating, null == Q ? void 0 : Q.ref]),
                        et = (0, u.It)(J),
                        er = (0, u.s9)(J, { outsidePressEvent: 'mousedown', outsidePress: P, escapeKey: S }),
                        ea = (0, u.kp)(J),
                        { getFloatingProps: en } = (0, u.bv)([et, er, ea]),
                        { status: es } = (0, u.$X)(J),
                        [eo, ei] = (() => {
                            switch (x) {
                                case 'default':
                                    return ['translate(-50%, 10%)', 'translate(-50%, 0)'];
                                case 'center':
                                    return ['translate(-50%, -40%)', 'translate(-50%, -50%)'];
                                case 'right':
                                    return 'u' > typeof document && 'rtl' === document.dir ? ['translateX(-5%)', 'translateX(0)'] : ['translateX(5%)', 'translateX(0)'];
                            }
                        })(),
                        { isMounted: el, styles: ec } = (0, u.DL)(J, { initial: { opacity: 0, transform: eo }, open: { opacity: 1, transform: ei }, duration: V }),
                        ed = (0, c.useMemo)(() => {
                            var e;
                            return {
                                ...j,
                                '--header-height': Y.current ? ''.concat(null == (e = Y.current) ? void 0 : e.clientHeight, 'px') : 0,
                                ...(E ? ec : {}),
                                ...(D && (X || 'close' === es) && 'center' !== x ? { insetInline: 0, insetBlockEnd: 0, transform: 'none' } : {}),
                                onMouseDown: null == Q ? void 0 : Q.onMouseDown,
                            };
                        }, [j, E, ec, X, null == Q ? void 0 : Q.onMouseDown, D, es, x]),
                        eu = (0, c.useCallback)((e) => {
                            e.stopPropagation();
                        }, []);
                    return el
                        ? (0, d.jsxs)(u.XF, {
                              root: null != w ? w : void 0,
                              children: [
                                  H && (0, d.jsx)(u.zR, { className: (0, a.t)(_.overlay, T, _['overlay_'.concat(R)]), onClick: eu }),
                                  (0, d.jsx)(u.s3, {
                                      context: J,
                                      guards: !z,
                                      modal: !M,
                                      returnFocus: W,
                                      children: (0, d.jsx)(n.t, {
                                          enabled: L && X,
                                          children: (0, d.jsxs)('div', {
                                              ...$,
                                              ref: ee,
                                              ...en(),
                                              'aria-modal': !M,
                                              style: ed,
                                              className: (0, a.t)(
                                                  _.root,
                                                  _['root_size_'.concat(f)],
                                                  _['root_placement_'.concat(x)],
                                                  { [_.root_withBlackShadow]: H && 'full' === R },
                                                  v,
                                              ),
                                              ...I,
                                              children: [
                                                  N &&
                                                      (0, d.jsxs)('header', {
                                                          className: (0, a.t)(_.header, k),
                                                          ref: Y,
                                                          children: [
                                                              b && (0, d.jsx)(i.t, { className: _.title, variant: 'h3', 'data-test-id': O, children: b }),
                                                              C,
                                                              null != q
                                                                  ? q
                                                                  : (0, d.jsx)(s.t, {
                                                                        radius: 'round',
                                                                        size: 'xxs',
                                                                        icon: (0, d.jsx)(o.t, { variant: 'close', size: 'xxs' }),
                                                                        onClick: p,
                                                                        'aria-label': g,
                                                                        className: _.closeButton,
                                                                        'data-test-id': B,
                                                                        ...A,
                                                                        color: 'secondary',
                                                                    }),
                                                          ],
                                                      }),
                                                  (0, d.jsx)('div', { className: (0, a.t)(_.content, { [_.content_withHeader]: N }, y), children: h }),
                                              ],
                                          }),
                                      }),
                                  }),
                              ],
                          })
                        : null;
                };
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
        88894: (e, t, r) => {
            'use strict';
            r.d(t, { c: () => u });
            var a = r(88800),
                n = r(65724),
                s = r(84961),
                o = r(53548),
                i = r(1952),
                l = r(72288),
                c = r(16472),
                d = r.n(c);
            let u = (0, s.PA)((e) => {
                let { className: t, coverRadius: r = 'm', isActive: s } = e,
                    {
                        settings: { isMobile: c },
                    } = (0, l.g)(),
                    u = (0, o.useMemo)(
                        () =>
                            c
                                ? (0, a.jsxs)('div', {
                                      className: d().controls,
                                      children: [
                                          (0, a.jsx)(i.W, { className: d().button, radius: 'round', isActive: s }),
                                          (0, a.jsx)(i.W, { className: d().button, radius: 'round', isActive: s }),
                                          (0, a.jsx)(i.W, { className: d().button, radius: 'round', isActive: s }),
                                      ],
                                  })
                                : (0, a.jsxs)('div', {
                                      className: d().controls,
                                      children: [
                                          (0, a.jsx)(i.W, { className: d().desktopPlayButton, isActive: s }),
                                          (0, a.jsx)(i.W, { className: d().button, radius: 'round', isActive: s }),
                                          (0, a.jsx)(i.W, { className: d().button, radius: 'round', isActive: s }),
                                          (0, a.jsx)(i.W, { className: d().button, radius: 'round', isActive: s }),
                                      ],
                                  }),
                        [s, c],
                    );
                return (0, a.jsxs)('div', {
                    className: (0, n.$)(d().root, t),
                    children: [
                        (0, a.jsx)(i.W, { className: d().cover, radius: r, isActive: s }),
                        (0, a.jsxs)('div', {
                            className: d().content,
                            children: [
                                (0, a.jsxs)('div', {
                                    className: d().info,
                                    children: [
                                        (0, a.jsx)(i.W, { className: d().entityName, radius: 's', isActive: s }),
                                        (0, a.jsx)(i.W, { className: d().title, radius: 'xl', isActive: s }),
                                        (0, a.jsx)(i.W, { className: d().meta, radius: 's', isActive: s }),
                                    ],
                                }),
                                u,
                            ],
                        }),
                    ],
                });
            });
        },
        89882: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { H: () => a }),
                (function (e) {
                    ((e.LIKED_WAVE = 'liked_wave_item'), (e.WAVE_ROOM = 'wave_room_item'));
                })(a || (a = {})));
        },
        93554: (e, t, r) => {
            'use strict';
            r.d(t, { k: () => j });
            // for PulseSync: BEGIN imports for native addon header action buttons and tooltips
            var pulseSyncHeaderReact = r(53548),
                pulseSyncHeaderJsx = r(88800),
                pulseSyncHeaderIcon = r(19696),
                pulseSyncHeaderButton = r(31006),
                pulseSyncHeaderTooltip = r(94398);
            // for PulseSync: END imports for native addon header action buttons and tooltips
            var a = r(88800),
                n = r(65724),
                s = r(84961),
                o = r(53548),
                i = r(74648),
                l = r(17392),
                c = r(88542),
                d = r(19696),
                u = r(37322),
                _ = r(24767),
                m = r(44450),
                h = r(26e3),
                v = r(40210),
                g = r(86462),
                p = r(91051),
                x = r(7628),
                f = r(85904),
                b = r.n(f),
                C = r(33169);
            let N = 'entity-header-block-controls',
                k = (0, s.PA)((e) => {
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
                            entityName: r,
                            title: s,
                            meta: m,
                            controls: h,
                            className: v,
                            forwardRef: f,
                            canChangeTitle: k = !1,
                            maxTitleLength: j,
                            onTitleChange: y,
                            cover: T,
                            version: w,
                            onVersionClick: P,
                            disclaimerLabel: H,
                            entityNameIcon: E,
                            headingVariant: A,
                            titleClassName: B,
                            metaClassName: I,
                            contentClassName: O,
                            withHeadingClamp: S,
                            entityNameClassName: L,
                            logo: R,
                            coverCellClassName: D,
                            infoClassName: M,
                            linkTitle: z,
                            onTitleLinkClick: W,
                            showMobileLoginButton: U,
                            showMobileSubscriptionButton: F,
                        } = e,
                        [V, q] = (0, c.d)(),
                        {
                            openPaymentWidgetModal: $,
                            mainText: K,
                            mainTextA11y: G,
                            isShimmerActive: Y,
                            isShimmerVisible: X,
                            oneClickAvailable: J,
                            oneClickDisclaimerText: Z,
                            oneClickDisclaimerTextA11y: Q,
                        } = (0, g.D)({ storeName: 'music', isEnabled: !!F, offerElement: { element: V, intersectionPropertyId: N } }),
                        ee = (0, o.useMemo)(
                            () =>
                                H
                                    ? (0, a.jsx)('div', {
                                          className: b().entityContainer,
                                          children: (0, a.jsx)(u.t, {
                                              size: 'm',
                                              className: b().disclaimerLabel,
                                              'data-test-id': l.e8.pageHeader.DISCLAIMER_LABEL,
                                              children: H,
                                          }),
                                      })
                                    : (0, a.jsxs)(_.t, {
                                          variant: 'div',
                                          type: 'text',
                                          size: 'm',
                                          weight: 'medium',
                                          className: (0, n.$)(b().entityName, L),
                                          'data-test-id': l.e8.pageHeader.ENTITY_NAME,
                                          children: [r, E],
                                      }),
                            [H, r, L, E],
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
                    return (0, a.jsxs)('div', {
                        className: (0, n.$)(
                            b().root,
                            { [b().root_withCover]: (0, o.isValidElement)(T), [b().root_withCoverAndLogo]: (0, o.isValidElement)(R) && (0, o.isValidElement)(T) },
                            v,
                        ),
                        ref: f,
                        'data-test-id': l.e8.pageHeader.ENTITY_HEADER,
                        children: [
                            T && (0, a.jsx)('div', { className: (0, n.$)(b().coverCell, D), children: T }),
                            (0, a.jsxs)('div', {
                                className: (0, n.$)(b().content, O),
                                children: [
                                    (0, a.jsxs)('div', {
                                        className: (0, n.$)(b().info, M),
                                        children: [
                                            ee,
                                            (0, a.jsx)(C.R, {
                                                onTitleLinkClick: W,
                                                link: z,
                                                className: (0, n.$)(b().title, B, { [b().title_withDisclaimerLabel]: !!H }),
                                                title: s,
                                                'aria-labelledby': t,
                                                canChange: k,
                                                maxTitleLength: j,
                                                onChange: y,
                                                version: w,
                                                onVersionClick: P,
                                                headingVariant: A,
                                                withHeadingClamp: S,
                                            }),
                                            !!m && (0, a.jsx)('div', { className: (0, n.$)(b().meta, { [b().meta_withDisclaimerLabel]: !!H }, I), children: m }),
                                        ],
                                    }),
                                    // for PulseSync: BEGIN inject native addon items into the header action group
                                    (0, a.jsx)('div', {
                                        className: b().controls,
                                        'data-test-id': l.e8.pageHeader.BASE_PAGE_HEADER_CONTROLS,
                                        children: pulseSyncInjectHeaderActionsItems(Array.isArray(h) ? h : [h]),
                                    }),
                                    // for PulseSync: END inject native addon items into the header action group
                                    U &&
                                        (0, a.jsxs)('div', {
                                            className: b().buttonContainer,
                                            children: [
                                                (0, a.jsx)(x.H, {
                                                    size: 'l',
                                                    variant: 'default',
                                                    buttonText: (0, a.jsx)(i.A, { id: 'authorization.enter-and-listen-button' }),
                                                    className: b().loginButton,
                                                    'data-test-id': l.e8.pageHeader.UNAUTHORIZED_BUTTON,
                                                }),
                                                (0, a.jsxs)(_.t, {
                                                    variant: 'div',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    className: b().bonusText,
                                                    children: [
                                                        (0, a.jsx)(d.t, { variant: 'gift', size: 'xxs', className: b().giftIcon }),
                                                        (0, a.jsx)(i.A, { id: 'payment.learn-personal-bonus' }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                    F &&
                                        (0, a.jsxs)('div', {
                                            className: b().buttonContainer,
                                            children: [
                                                (0, a.jsx)(p.b, {
                                                    mainText: K,
                                                    ariaLabel: G,
                                                    mainTextFontSize: 'm',
                                                    ref: q,
                                                    onClick: $,
                                                    isShimmerActive: Y,
                                                    isShimmerVisible: X,
                                                    color: 'primary',
                                                    className: b().button,
                                                    'data-intersection-property-id': N,
                                                    'data-test-id': l.e8.pageHeader.FREEMIUM_BUTTON,
                                                }),
                                                J &&
                                                    (0, a.jsx)(_.t, {
                                                        variant: 'div',
                                                        size: 's',
                                                        weight: 'normal',
                                                        'aria-label': Q,
                                                        className: b().oneClickDisclaimerText,
                                                        'data-test-id': l.e8.pageHeader.DISCLAIMER_TEXT,
                                                        children: Z,
                                                    }),
                                            ],
                                        }),
                                ],
                            }),
                            (0, o.isValidElement)(R) && (0, a.jsx)('div', { className: b().logo, children: R }),
                        ],
                    });
                }),
                j = (0, o.forwardRef)((e, t) =>
                    (0, a.jsx)(m.r, { page: h.l.ENTITY_HEADER, places: [v.R.BOTTOM_BUTTON], children: (0, a.jsx)(k, { forwardRef: t, ...e }) }),
                );
        },
        95958: (e, t, r) => {
            'use strict';
            r.d(t, { J9: () => i, NU: () => s, R8: () => d, U_: () => n, VT: () => o, Vj: () => u, n4: () => c, uU: () => a, z9: () => l });
            var a = 'http.method',
                n = 'http.url',
                s = 'http.url.query',
                o = 'http.request.headers',
                i = 'http.response.headers',
                l = 'http.status_code',
                c = 'http.response.duration',
                d = 'exception.message',
                u = 'exception.code';
        },
        98331: (e, t, r) => {
            'use strict';
            function a({ component: e, status: t, method: r, path: a, host: n }) {
                let s = n ? `${n} ` : '';
                return `[${e}] Request ${t} ${r} ${s}${a}`;
            }
            r.d(t, { n: () => a });
        },
        98939: (e, t, r) => {
            'use strict';
            r.d(t, { dZ: () => v, Nh: () => g, xW: () => d });
            var a = r(9519),
                n = r(98331),
                s = r(95958),
                o = r(33580),
                i = r(16992),
                l = r(69629);
            function c(e, t, r) {
                let a = (function (e) {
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
                                                return [null === e ? 'null' : l(e)];
                                            default:
                                                return [];
                                        }
                                    });
                                return l(e);
                            default:
                                return;
                        }
                    } catch (e) {
                        return;
                    }
                })(r);
                void 0 !== a && (e[t] = a);
            }
            let d = [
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
                let r = {},
                    a = e instanceof Headers ? e.entries() : Object.entries((0, o.u4)(e) ? e : {}),
                    n = 'request' === t ? s.VT : s.J9;
                for (let [e, t] of a) {
                    let a = e.toLowerCase(),
                        s = d.includes('request.headers.'.concat(a)) || d.includes('response.headers.'.concat(a)) ? 'SECRET' : t;
                    c(r, ''.concat(n, '.').concat(a), s);
                }
                return r;
            }
            function _(e) {
                return (0, o.u4)(e) ? e : {};
            }
            function m(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function h(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class v {
                logError(e, t, r, a) {
                    var n, s, o;
                    let i = _(r.cause),
                        l = _(i.request),
                        c = _(i.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (n = l.method) ? n : c.method,
                            url: m(l.url) || m(l.requestUrl) || m(c.url),
                            headers: null != (s = l.headers) ? s : c.headers,
                            body: 'function' == typeof l.json ? void 0 : null != (o = l.json) ? o : c.json,
                        },
                        response: void 0 === i.response ? void 0 : _(i.response),
                        error: r,
                        retryCount: a,
                    });
                }
                log(e) {
                    var t, r;
                    let { level: a, status: o, request: l, error: d } = e,
                        v = m(l.url),
                        g = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(v),
                        p = (function (e, t, r) {
                            let { request: a, response: n, retryCount: o } = e,
                                i = {};
                            if (
                                (c(i, s.uU, a.method),
                                c(i, s.U_, t),
                                c(i, s.NU, (null == r ? void 0 : r.search) ? r.search.slice(1) : void 0),
                                c(i, 'http.request.body', a.body),
                                c(i, 'http.request.retries', o),
                                Object.assign(i, u(a.headers, 'request')),
                                n)
                            ) {
                                let e = _(n.timings);
                                (c(i, s.z9, h(n)), c(i, s.n4, _(e.phases).total), Object.assign(i, u(n.headers, 'response')));
                            }
                            return i;
                        })(e, v, g),
                        x = 'string' == typeof l.method && l.method ? l.method : 'unknown',
                        f = (0, n.n)({
                            component: 'Resource',
                            status: o,
                            method: x,
                            host: null != (t = null == g ? void 0 : g.origin) ? t : 'unknown',
                            path: null != (r = null == g ? void 0 : g.pathname) ? r : 'unknown',
                        });
                    if (!d) return void this.logger[a](f, p);
                    let [b, C] = (0, i.$)(f, d),
                        N = { ...p, ...C };
                    (c(N, 'exception.data', d.data), this.logger[a](b, N));
                }
                constructor(e) {
                    ((0, a._)(this, 'logger', void 0),
                        (0, a._)(this, 'beforeRequestHook', (e) => {
                            this.log({ level: 'info', status: 'start', request: { method: e.method, url: e.url || e.requestUrl, headers: e.headers, body: e.json } });
                        }),
                        (0, a._)(this, 'beforeRetryHook', (e, t) => {
                            this.logError('retry', 'warn', e, t);
                        }),
                        (0, a._)(this, 'afterResponseHook', (e) => {
                            let t = _(e),
                                r = h(t);
                            if (void 0 !== r && r >= 200 && r <= 299) {
                                let r = _(t.request);
                                this.log({ level: 'info', status: 'end', request: { method: r.method, url: e.url, headers: r.headers, body: r.body }, response: t });
                            }
                            return e;
                        }),
                        (0, a._)(this, 'beforeErrorHook', (e) => (this.logError('fail', 'error', e), e)),
                        (this.logger = e));
                }
            }
            let g = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
        99150: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { R: () => a }),
                (function (e) {
                    ((e.RADIAL = 'RADIAL'), (e.STACK = 'STACK'));
                })(a || (a = {})));
        },
        99890: (e, t, r) => {
            'use strict';
            r.d(t, { C8: () => s, UC: () => o, dM: () => i, uV: () => l });
            var a = r(89916),
                n = r(98939);
            let s = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                o = (e) => (e.uid ? 'authorized' : 'no-uid'),
                i = (e) => {
                    if (!(e instanceof a.m5) || !(0, n.Nh)(e.cause)) return 'unexpected';
                    let t = ((e) => {
                        if (!(0, n.Nh)(e.cause)) return;
                        let t = e.cause.response;
                        if ('object' == typeof t && null !== t) {
                            if ('statusCode' in t && 'number' == typeof t.statusCode) return t.statusCode;
                            if ('status' in t && 'number' == typeof t.status) return t.status;
                        }
                    })(e);
                    return void 0 === t ? 'transport' : 401 === t ? '401' : t >= 400 && t < 500 ? '4xx' : t >= 500 && t < 600 ? '5xx' : 'unexpected';
                },
                l = (e) => {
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
                4262, 5395, 3089, 3418, 692, 5767, 4316, 5926, 3776, 1191, 4119, 7074, 5389, 2211, 4604, 7859, 9609, 3377, 1138, 893, 6252, 3076, 727, 3005, 7683, 6706,
                4771, 4487, 4454, 3075, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 3098, 9638, 577, 1223, 3881, 7026, 5200, 1424, 3317, 5847, 2591, 3291, 79,
                467, 3563, 9110, 6820, 6542, 6939, 1401, 5772, 763, 2670, 7358,
            ],
            () => e((e.s = 8021)),
        ),
            (_N_E = e.O()));
    },
]);

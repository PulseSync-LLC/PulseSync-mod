(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2233],
    {
        4182: (e, t, r) => {
            'use strict';
            var i;
            (r.d(t, { r: () => i }),
                (function (e) {
                    ((e.RU = 'ru'), (e.COM = 'com'), (e.KZ = 'kz'), (e.BY = 'by'), (e.UZ = 'uz'), (e.KG = 'kg'));
                })(i || (i = {})));
        },
        7628: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => m });
            var i = r(88800),
                n = r(74648),
                s = r(58390),
                o = r(17392),
                a = r(18755),
                l = r(31006),
                c = r(24767),
                d = r(99890),
                u = r(4086),
                _ = r(41928);
            let m = (e) => {
                let { size: t = 'm', variant: r = 'default', color: m = 'primary', withRipple: h = !0, buttonText: p, isBlock: x, key: v, className: C } = e,
                    b = (0, s.useRouter)(),
                    g = (0, _.N)().get(u.QG),
                    k = (0, a.c)(() => {
                        g.authorizationUrl && ((0, d.uV)({ stage: 'attempt-start', trigger: 'user' }), b.push(g.authorizationUrl));
                    });
                return (0, i.jsx)(
                    l.t,
                    {
                        onClick: k,
                        className: C,
                        isBlock: x,
                        color: m,
                        variant: r,
                        size: t,
                        radius: 'xxxl',
                        withRipple: h,
                        'data-test-id': o.S7.UNAUTHORIZED_BUTTON,
                        children: p || (0, i.jsx)(c.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, i.jsx)(n.A, { id: 'authorization.enter-button' }) }),
                    },
                    v,
                );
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
        11558: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => d });
            var i = r(27403),
                n = r(21891),
                s = r(9330),
                o = 1 / 0;
            let a = function (e) {
                var t,
                    r = (t = e) ? ((t = (0, s.A)(t)) === o || t === -o ? (t < 0 ? -1 : 1) * 17976931348623157e292 : t == t ? t : 0) : 0 === t ? t : 0,
                    i = r % 1;
                return r == r ? (i ? r - i : r) : 0;
            };
            var l = Math.ceil,
                c = Math.max;
            let d = function (e, t, r) {
                t = (r ? (0, n.A)(e, t, r) : void 0 === t) ? 1 : c(a(t), 0);
                var s = null == e ? 0 : e.length;
                if (!s || t < 1) return [];
                for (var o = 0, d = 0, u = Array(l(s / t)); o < s;) u[d++] = (0, i.A)(e, o, (o += t));
                return u;
            };
        },
        14847: (e, t, r) => {
            'use strict';
            r.d(t, { SomethingWentWrong: () => w });
            var i = r(88800),
                n = r(65724),
                s = r(84961),
                o = r(53548),
                a = r(74648);
            r(30282);
            var l = r(80822),
                c = r(78126),
                d = r(17533),
                u = r(37848),
                _ = r(31006),
                m = r(19696),
                h = r(97674),
                p = r(24767),
                x = r(44230),
                v = r(4370),
                C = r(72288),
                b = r(97956),
                g = r(16689),
                k = r(74402),
                f = r(78940);
            let N = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var y = r(96856),
                j = r.n(y);
            let T = (0, s.PA)((e) => {
                let { className: t, withBackwardControl: r = !0, onBack: s } = e,
                    { slam: o } = (0, C.g)(),
                    { contentRef: l } = (0, x.g)(),
                    c = (0, f.Z)(v.Z.mymusicDownloadsTracks.href);
                return (0, i.jsxs)('div', {
                    className: (0, n.$)(j().root, t),
                    children: [
                        r &&
                            (0, i.jsx)(g.L, {
                                withBackwardFallback: '/',
                                className: (0, n.$)(j().navigation, { [j().navigation_desktop]: !l }),
                                withForwardControl: !1,
                                onBackwardClick: s,
                            }),
                        (0, i.jsxs)('div', {
                            className: (0, n.$)(j().content, { [j().content_shrink]: !r }),
                            children: [
                                (0, i.jsx)(k._, { className: j().image, src: N.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, i.jsxs)('div', {
                                    className: j().message,
                                    children: [
                                        (0, i.jsx)(h.t, {
                                            className: j().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, i.jsx)(a.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, i.jsx)(p.t, {
                                            className: j().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, i.jsx)(a.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                o.hasDownloadedTracks &&
                                    (0, i.jsx)(_.t, {
                                        className: j().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, i.jsx)(p.t, {
                                            className: j().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, i.jsx)(a.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var E = r(9184),
                S = r.n(E);
            let A = (0, s.PA)((e) => {
                    let { className: t, withBackwardControl: r = !0, onBack: s } = e,
                        u = (0, o.useContext)(C.P),
                        { contentRef: k } = (0, x.g)(),
                        f = null == u ? void 0 : u.experiments.checkExperiment(b.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let N = (0, d.I)(),
                        y = (0, o.useCallback)(() => {
                            (N({
                                actionType: l.ActionType.Refresh,
                                userInteractionType: l.UserInteractionType.Tap,
                                entityType: l.EntityTypes.Error,
                                entityId: l.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = v.Z.main.href));
                        }, [N]);
                    return f
                        ? (0, i.jsx)(T, { className: t, withBackwardControl: r, onBack: s })
                        : (0, i.jsxs)('div', {
                              className: (0, n.$)(S().root, t),
                              children: [
                                  r &&
                                      (0, i.jsx)(g.L, {
                                          withBackwardFallback: '/',
                                          className: (0, n.$)(S().navigation, { [S().navigation_desktop]: !k }),
                                          withForwardControl: !1,
                                          onBackwardClick: s,
                                      }),
                                  (0, i.jsxs)('div', {
                                      className: (0, n.$)(S().content, { [S().content_shrink]: !r }),
                                      children: [
                                          (0, i.jsx)(m.t, { className: S().icon, variant: 'attention', size: 'xxl' }),
                                          (0, i.jsx)(h.t, {
                                              className: (0, n.$)(S().title, S().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, i.jsx)(a.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, i.jsxs)(p.t, {
                                              className: (0, n.$)(S().text, S().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, i.jsx)(a.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, i.jsx)(_.t, {
                                              onClick: y,
                                              className: S().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, i.jsxs)(p.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, i.jsx)(a.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                w = (e) =>
                    (0, i.jsx)(u.a, {
                        pageId: l.AppScreen.ErrorScreen,
                        pageStyle: l.PageStyles.Fullscreen,
                        pagePlacement: l.PagePlacements.Fullscreen,
                        mainObjectType: l.DomainObjectType.NonApplicable,
                        mainObjectId: l.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, i.jsx)(A, { ...e }),
                    });
            w.displayName = 'SomethingWentWrong';
        },
        16782: (e) => {
            e.exports = {
                root: 'BlockHeader_root__j3mbg',
                titleIcon: 'BlockHeader_titleIcon__GQFEK',
                start: 'BlockHeader_start__ZrGP5',
                coverContainer: 'BlockHeader_coverContainer__lATZT',
                cover: 'BlockHeader_cover__koOXq',
                textContainer: 'BlockHeader_textContainer___2wn9',
                title: 'BlockHeader_title__5xlx6',
                description: 'BlockHeader_description__hAk9D',
                description_widthLimit: 'BlockHeader_description_widthLimit__CXxK1',
                linkContainer: 'BlockHeader_linkContainer__EuW_L',
                linkText: 'BlockHeader_linkText__Or6VB',
                heading: 'BlockHeader_heading__4iqvS',
                heading_notAvailable: 'BlockHeader_heading_notAvailable__r_dm1',
                shimmerCover: 'BlockHeader_shimmerCover__m2PJl',
                textShimmerContainer: 'BlockHeader_textShimmerContainer__hT_Zo',
                shimmerTitle: 'BlockHeader_shimmerTitle__kAkgm',
                shimmerDescription: 'BlockHeader_shimmerDescription__Bya4z',
            };
        },
        18486: (e, t, r) => {
            'use strict';
            r.d(t, { T: () => g });
            var i = r(88800),
                n = r(65724),
                s = r(53548),
                o = r(80822),
                a = r(48686),
                l = r(7600),
                c = r(17392),
                d = r(19696),
                u = r(74402),
                _ = r(15757),
                m = r(1952),
                h = r(97674),
                p = r(24767),
                x = r(91292),
                v = r(16782),
                C = r.n(v);
            let b = (e) => {
                    let {
                        className: t,
                        coverUrl: r,
                        labeledForId: v,
                        subTitle: b,
                        title: g,
                        description: k,
                        viewAllActionLink: f,
                        controls: N,
                        titleSize: y = 'm',
                        coverBackgroundColor: j,
                        coverRadius: T = 's',
                        titleClassName: E,
                        titleLineClamp: S,
                        fallbackIconVariant: A,
                        available: w = !0,
                        onViewAllAction: L,
                        titleChildren: B,
                        children: I,
                        headingRef: M,
                        coverContainerClassName: R,
                        headingVariant: O = 'h3',
                        withDescriptionWidthLimit: W = !0,
                        isShimmerVisible: P,
                        isShimmerActive: z,
                        withCover: D,
                        withDescription: U,
                        forwardRef: H,
                        shimmerCoverClassName: $,
                        shouldSendAnalyticsOnLoaded: q,
                        ...F
                    } = e;
                    (0, a.W)({ enabled: !!q });
                    let Y = (0, s.useRef)(null),
                        K = r || D,
                        Z = k || U,
                        V = (0, s.useCallback)(() => {
                            Y.current && 'focus' in Y.current && Y.current.focus();
                        }, []),
                        G = (0, l.S)(),
                        X = (0, s.useCallback)(() => {
                            L ? L() : G({ to: o.AppScreen.Link });
                        }, [G, L]),
                        J = (0, s.useMemo)(
                            () =>
                                g && f && w
                                    ? (0, i.jsxs)(x.N, {
                                          className: C().title,
                                          containerClassName: C().linkContainer,
                                          textClassName: C().linkText,
                                          icon: (0, i.jsx)(d.t, { className: C().titleIcon, size: 'xs', variant: 'arrowRight' }),
                                          iconPosition: 'right',
                                          href: f,
                                          onClick: X,
                                          'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                          children: [
                                              (0, i.jsx)(h.t, {
                                                  id: v,
                                                  className: (0, n.$)(C().heading, E),
                                                  variant: O,
                                                  size: y,
                                                  weight: 'bold',
                                                  lineClamp: S,
                                                  ref: M,
                                                  children: g,
                                              }),
                                              B,
                                          ],
                                      })
                                    : (0, i.jsxs)('div', {
                                          className: C().title,
                                          children: [
                                              (0, i.jsx)(h.t, {
                                                  id: v,
                                                  className: (0, n.$)(C().heading, E, { [C().heading_notAvailable]: !w }),
                                                  variant: O,
                                                  size: y,
                                                  weight: 'bold',
                                                  lineClamp: S,
                                                  ref: M,
                                                  'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                                  children: g,
                                              }),
                                              B,
                                          ],
                                      }),
                            [w, X, M, O, v, g, E, S, y, f, B],
                        ),
                        Q = (0, s.useMemo)(() => (U && P ? (0, i.jsx)(m.W, { isActive: z, className: C().shimmerDescription }) : k), [U, P, k, z]),
                        ee = (0, s.useMemo)(
                            () =>
                                D && P
                                    ? (0, i.jsx)(m.W, { isActive: z, className: (0, n.$)(C().shimmerCover, $), radius: 's' })
                                    : (0, i.jsx)(u._, {
                                          src: r,
                                          fallbackIconVariant: A,
                                          style: { backgroundColor: j },
                                          className: C().cover,
                                          ref: Y,
                                          onClick: V,
                                          fit: 'cover',
                                          withAvatarReplace: !0,
                                          fallbackIconSize: 's',
                                          'aria-hidden': !0,
                                          'data-test-id': c.S7.BLOCK_HEADER_COVER,
                                      }),
                            [j, r, A, V, z, P, $, D],
                        );
                    return (0, i.jsxs)('div', {
                        className: (0, n.$)(C().root, t),
                        ref: H,
                        ...F,
                        'data-test-id': c.S7.BLOCK_HEADER,
                        children: [
                            (0, i.jsxs)('div', {
                                className: C().start,
                                children: [
                                    K && (0, i.jsx)(_.t, { radius: T, className: (0, n.$)(C().coverContainer, R), children: ee }),
                                    (0, i.jsxs)('div', {
                                        className: C().textContainer,
                                        children: [
                                            b,
                                            J,
                                            Z &&
                                                (0, i.jsx)(p.t, {
                                                    id: ''.concat(v, '-description'),
                                                    variant: 'span',
                                                    type: 'text',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    lineClamp: W ? 2 : void 0,
                                                    className: (0, n.$)(C().description, { [C().description_widthLimit]: W }),
                                                    'data-test-id': c.S7.BLOCK_HEADER_DESCRIPTION,
                                                    children: Q,
                                                }),
                                        ],
                                    }),
                                ],
                            }),
                            N || I,
                        ],
                    });
                },
                g = (0, s.forwardRef)((e, t) => (0, i.jsx)(b, { forwardRef: t, ...e }));
        },
        21891: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => a });
            var i = r(44815),
                n = r(83169),
                s = r(19642),
                o = r(30918);
            let a = function (e, t, r) {
                if (!(0, o.A)(r)) return !1;
                var a = typeof t;
                return ('number' == a ? !!((0, n.A)(r) && (0, s.A)(t, r.length)) : 'string' == a && t in r) && (0, i.A)(r[t], e);
            };
        },
        23931: (e) => {
            e.exports = { title: 'CollectionShelfShimmer_title__X3d9J' };
        },
        27403: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => i });
            let i = function (e, t, r) {
                var i = -1,
                    n = e.length;
                (t < 0 && (t = -t > n ? 0 : n + t), (r = r > n ? n : r) < 0 && (r += n), (n = t > r ? 0 : (r - t) >>> 0), (t >>>= 0));
                for (var s = Array(n); ++i < n;) s[i] = e[i + t];
                return s;
            };
        },
        31764: (e, t, r) => {
            'use strict';
            r.d(t, { X: () => _ });
            var i = r(88800),
                n = r(65724),
                s = r(53548),
                o = r(17392),
                a = r(34431),
                l = r(31006),
                c = r(19696),
                d = r(89544),
                u = r.n(d);
            let _ = (e) => {
                let {
                        carouselRef: t,
                        backwardControlClassName: r,
                        forwardControlClassName: d,
                        className: _,
                        withSecondaryColor: m,
                        buttonSize: h = 'xxxs',
                        buttonVariant: p = 'outline',
                    } = e,
                    { swipeBackward: x, swipeForward: v, shouldBackwardButtonBeDisabled: C, shouldForwardButtonBeDisabled: b, shouldHideControls: g } = (0, a.Y)(t),
                    k = (0, s.useCallback)(
                        (e) => {
                            (x(), e.stopPropagation());
                        },
                        [x],
                    ),
                    f = (0, s.useCallback)(
                        (e) => {
                            (v(), e.stopPropagation());
                        },
                        [v],
                    );
                return (0, i.jsxs)('div', {
                    className: (0, n.$)(u().root, _),
                    'data-test-id': o.S7.CAROUSEL_CONTROLS,
                    children: [
                        (0, i.jsx)(l.t, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, n.$)(u().control, r, { [u().control_hidden]: g, [u().control_withSecondaryColor]: m }),
                            onClick: k,
                            size: h,
                            radius: 'round',
                            variant: p,
                            withRipple: !1,
                            icon: (0, i.jsx)(c.t, { size: 'xxs', variant: 'arrowLeft' }),
                            disabled: C,
                            'data-test-id': o.S7.CAROUSEL_CONTROLS_BACKWARD_BUTTON,
                        }),
                        (0, i.jsx)(l.t, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, n.$)(u().control, d, { [u().control_hidden]: g, [u().control_withSecondaryColor]: m }),
                            onClick: f,
                            size: h,
                            radius: 'round',
                            variant: p,
                            withRipple: !1,
                            icon: (0, i.jsx)(c.t, { size: 'xxs', variant: 'arrowRight' }),
                            disabled: b,
                            'data-test-id': o.S7.CAROUSEL_CONTROLS_FORWARD_BUTTON,
                        }),
                    ],
                });
            };
        },
        32187: (e) => {
            e.exports = {
                header: 'CollectionShelfLiked_header__u9MqV',
                shelfColumn: 'CollectionShelfLiked_shelfColumn__4KX_5',
                important: 'CollectionShelfLiked_important__0K3qk',
            };
        },
        33932: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'ControlsBar_root__hZQ_Z',
                item: 'ControlsBar_item__Y7iTC',
                item_buttonArrow: 'ControlsBar_item_buttonArrow__y_Ku0',
                controls: 'ControlsBar_controls__yRO8t',
                trailerIcon: 'ControlsBar_trailerIcon__areYT',
                controls_disabled: 'ControlsBar_controls_disabled___S7Rg',
                likeIcon: 'ControlsBar_likeIcon__eJvkI',
            };
        },
        34250: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'EntityMeta_root__Zn4Th',
                root_disabled: 'EntityMeta_root_disabled__u3DaR',
                albumLink: 'EntityMeta_albumLink__vxRG7',
                artistCaption: 'EntityMeta_artistCaption__3JqiO',
                artistLink: 'EntityMeta_artistLink__rMKgI',
                description: 'EntityMeta_description__cSa2I',
                explicitMark: 'EntityMeta_explicitMark__wOyns',
                likesCount: 'EntityMeta_likesCount__cw2GN',
                subtitle: 'EntityMeta_subtitle__yE1NK',
                title: 'EntityMeta_title__6_ChR',
                titleContainer: 'EntityMeta_titleContainer__WMe1r',
                version: 'EntityMeta_version__7Z948',
                root_disliked: 'EntityMeta_root_disliked__PhzHW',
                title_withVersion: 'EntityMeta_title_withVersion__rbXWv',
                text: 'EntityMeta_text___lB4k',
                icon: 'EntityMeta_icon__tTxs3',
            };
        },
        34431: (e, t, r) => {
            'use strict';
            r.d(t, { Y: () => s });
            var i = r(53548),
                n = r(61013),
                s = (e) => {
                    let [t, r] = (0, i.useState)(!0),
                        [s, o] = (0, i.useState)(!0),
                        a = () => {
                            let t = e?.current;
                            t && (r(0 === t.scrollLeft), o(t.scrollWidth - t.scrollLeft <= t.offsetWidth + 10));
                        };
                    ((0, i.useEffect)(() => {
                        a();
                    }, [e, a]),
                        (0, i.useEffect)(() => {
                            let t = e?.current;
                            return (
                                t?.addEventListener('scroll', a),
                                window.addEventListener('resize', a),
                                () => {
                                    (t?.removeEventListener('scroll', a), window.removeEventListener('resize', a));
                                }
                            );
                        }, [e, a]));
                    let l = (0, i.useMemo)(
                        () =>
                            (0, n.A)(
                                () => {
                                    e && e.current && (e.current.scrollLeft += e.current.offsetWidth / 2);
                                },
                                420,
                                { trailing: !1 },
                            ),
                        [e],
                    );
                    return {
                        swipeBackward: (0, i.useMemo)(
                            () =>
                                (0, n.A)(
                                    () => {
                                        e && e.current && (e.current.scrollLeft -= e.current.offsetWidth / 2);
                                    },
                                    420,
                                    { trailing: !1 },
                                ),
                            [e],
                        ),
                        swipeForward: l,
                        shouldBackwardButtonBeDisabled: t,
                        shouldForwardButtonBeDisabled: s,
                        shouldHideControls: t && s,
                    };
                };
        },
        36623: (e, t, r) => {
            'use strict';
            r.d(t, { E: () => u });
            var i = r(88800),
                n = r(84961),
                s = r(1952),
                o = r(98644),
                a = r(93015),
                l = r(23931),
                c = r.n(l);
            let d = () => Array.from({ length: 5 }, (e) => (0, i.jsx)(a.D, { variant: o.X.PLAYLIST, className: c().track, isActive: !0 }, e)),
                u = (0, n.PA)((e) => {
                    let { className: t, withHeader: r } = e;
                    return (0, i.jsxs)('div', {
                        className: t,
                        children: [r && (0, i.jsx)(s.W, { radius: 'l', width: 100, height: 24, className: c().title, isActive: !0 }), (0, i.jsx)(d, {})],
                    });
                });
        },
        42674: (e) => {
            e.exports = {
                root: 'Login_root__VtFg_',
                title: 'Login_title__dqQz1',
                important: 'Login_important__Z8S9I',
                text: 'Login_text__1uju5',
                button: 'Login_button__ZYvZY',
            };
        },
        44616: (e) => {
            e.exports = {
                root: 'CarouselWithColumnsBlock_root__v_qoo',
                controls: 'CarouselWithColumnsBlock_controls__yCSFo',
                item: 'CarouselWithColumnsBlock_item__RBGs4',
                item_columns_one: 'CarouselWithColumnsBlock_item_columns_one__GuhDB',
                item_columns_two: 'CarouselWithColumnsBlock_item_columns_two__46rgZ',
                column: 'CarouselWithColumnsBlock_column__oMRES',
                backwardControl: 'CarouselWithColumnsBlock_backwardControl__b_uKR',
                controlsContainer: 'CarouselWithColumnsBlock_controlsContainer__4_1Ao',
            };
        },
        46811: (e, t, r) => {
            'use strict';
            r.d(t, { M: () => H });
            var i = r(88800),
                n = r(65724),
                s = r(84961),
                o = r(53548),
                a = r(80822),
                l = r(84807),
                c = r(52104),
                d = r(7600),
                u = r(17392),
                _ = r(18593),
                m = r(18755),
                h = r(65840),
                p = r(70471),
                x = r(24767),
                v = r(60757),
                C = r(29008),
                b = r(13946),
                g = r(5407),
                k = r(84384),
                f = r(4795),
                N = r(78940),
                y = r(55693),
                j = r(39079),
                T = r(72288),
                E = r(62270),
                S = r.n(E),
                A = r(76816),
                w = r(8990),
                L = r(91292),
                B = r(39267),
                I = r(19696),
                M = r(92966),
                R = r(57934),
                O = r(49738),
                W = r(56446),
                P = r(64546),
                z = r(33932),
                D = r.n(z);
            let U = (0, s.PA)((e) => {
                    var t;
                    let { className: r, album: s, likeIconSize: l = 'xxs' } = e,
                        { user: c, trailer: d } = (0, T.g)(),
                        u = (0, g.P)(),
                        { sendLikeSearchFeedback: _ } = (0, y.z)(),
                        h = (0, M.K)(s),
                        [p, x] = (0, o.useState)(!1),
                        v = (0, m.c)(async () => {
                            (p || s.isLiked || (x(!0), null == _ || _()), await h());
                        }),
                        C = (0, R.F)(),
                        b = (0, m.c)((e) => {
                            if ((e.stopPropagation(), u())) return void e.preventDefault();
                            (d.openAlbumTrailer(s.id), C(a.DomainObjectType.Album, String(s.id)));
                        });
                    return (0, i.jsxs)('div', {
                        className: (0, n.$)(D().root, D().controls, r, { [D().controls_disabled]: !s.isAvailable }),
                        children: [
                            s.isAvailable &&
                                (0, i.jsxs)(i.Fragment, {
                                    children: [
                                        (0, i.jsx)(P.WithOffline, {
                                            fallback: (0, i.jsx)(O.c, {
                                                size: 'xs',
                                                iconSize: l,
                                                className: (0, n.$)(D().item, D().likeIcon),
                                                isLiked: s.isLiked,
                                                onClick: v,
                                                disabled: !c.isAuthorized,
                                            }),
                                        }),
                                        (null == (t = s.trailer) ? void 0 : t.isAvailable) &&
                                            (0, i.jsx)(P.WithOffline, {
                                                fallback: (0, i.jsx)(W.k, {
                                                    className: (0, n.$)(D().item, D().trailerIcon),
                                                    iconSize: 'xs',
                                                    variant: 'text',
                                                    onClick: b,
                                                    withRipple: !1,
                                                }),
                                            }),
                                    ],
                                }),
                            (0, i.jsx)('div', {
                                className: (0, n.$)(D().item, D().item_buttonArrow),
                                children: (0, i.jsx)(I.t, { className: S().buttonArrow, variant: 'arrowRight', size: 'xs' }),
                            }),
                        ],
                    });
                }),
                H = (0, s.PA)((e) => {
                    let {
                            className: t,
                            album: r,
                            playbackBlockId: s,
                            pageId: E,
                            coverClassName: I,
                            playButtonIconSize: M,
                            likeIconSize: R,
                            shouldShowReleaseYear: O,
                            description: W,
                        } = e,
                        P = (0, C.r)(r.type),
                        z = (0, l.D)(),
                        { from: D } = (0, k.f)({ pageId: E, blockId: s }),
                        [H, $] = (0, o.useState)(!1),
                        q = (0, c.g)(),
                        F = (0, N.Z)(r.url),
                        Y = (0, g.P)(),
                        { sendNavigateSearchFeedback: K, sendPlaySearchFeedback: Z } = (0, y.z)(),
                        V = (0, d.S)(),
                        {
                            paywall: { modal: G },
                        } = (0, T.g)(),
                        X = (0, f.N)(),
                        {
                            isPlaying: J,
                            isCurrent: Q,
                            togglePlay: ee,
                        } = (0, j.D)({ playContextParams: { contextData: { type: _.K.Album, meta: { id: r.id }, from: D }, loadContextMeta: !0 } }),
                        et = (0, v.c)({ album: r, callback: F }),
                        er = (0, v.c)({ album: r, callback: ee }),
                        ei = (0, m.c)((e) => {
                            (null == K || K(), V({ to: a.AppScreen.AlbumScreen }), et(e));
                        }),
                        en = (0, m.c)(() => {
                            if (!Y()) {
                                if (X) return void G.open();
                                (H || J || ($(!0), null == Z || Z()), er(), J || q());
                            }
                        }),
                        es = (0, m.c)((e) => {
                            ((0, p.P)(e, S().ripple), ei(e));
                        }),
                        eo = (0, m.c)((e) => {
                            (e.stopPropagation(), ei(e));
                        }),
                        ea = r.isAvailable && !r.isCoverRestrictedByContentSettings,
                        el = (0, o.useCallback)(
                            (e) =>
                                (0, i.jsx)(B.q, {
                                    isAvailable: r.isAvailable,
                                    isCoverAvailable: ea,
                                    isDisliked: !1,
                                    coverUri: r.coverUri,
                                    title: r.title,
                                    className: (0, n.$)(S().playButtonCell, I),
                                    alt: ''.concat(P, ' ').concat(r.title),
                                    radius: 'xs',
                                    ...e,
                                }),
                            [r.coverUri, r.isAvailable, r.title, I, P, ea],
                        ),
                        ec = null == el ? void 0 : el({ onPlayButtonClick: en, isPlaying: J, isCurrent: Q, playButtonIconSize: M }),
                        ed = (0, o.useMemo)(
                            () =>
                                r.url && r.isAvailable
                                    ? (0, i.jsx)(L.N, { className: (0, n.$)(S().text, S().titleLink), href: r.url, onClick: eo, children: r.title })
                                    : (0, i.jsx)(x.t, { className: (0, n.$)(S().text, S().titleText), size: 'm', variant: 'div', type: 'text', children: r.title }),
                            [r.isAvailable, r.title, r.url, eo],
                        ),
                        eu = (0, o.useCallback)(
                            (e, t) => {
                                var n;
                                return (null == (n = r.artists) ? void 0 : n.length)
                                    ? (0, i.jsx)(b.i, { linkClassName: e, captionClassName: t, artists: r.artists, lineClamp: 1, withLink: r.isAvailable })
                                    : null;
                            },
                            [r.artists, r.isAvailable],
                        ),
                        e_ = (0, h.L)(() => [r.artistNames, r.title, r.version].filter(Boolean).join(' '));
                    return (0, i.jsxs)(w.C, {
                        ref: z,
                        className: (0, n.$)(S().root, { [S().root_disabled]: !r.isAvailable }, t),
                        'aria-label': e_,
                        onClick: es,
                        'data-test-id': u.Kq.album.HORIZONTAL_ALBUM_CARD,
                        children: [
                            ec,
                            (0, i.jsx)(A.r, {
                                isDisabled: !r.isAvailable,
                                version: r.version,
                                title: ed,
                                artistsComponent: eu,
                                getDescriptionTexts: r.getDescriptionTexts,
                                explicitMarkVariant: r.explicitDisclaimer,
                                likesCount: r.isNonMusic ? r.actualLikesCount : void 0,
                                isLiked: r.isNonMusic ? r.isLiked : void 0,
                                releaseYear: r.isNonMusic && O ? r.year : void 0,
                                description: W,
                            }),
                            (0, i.jsx)(U, { className: S().controlsBar, album: r, likeIconSize: R }),
                        ],
                    });
                });
        },
        48483: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => i });
            let i = (e) => {
                let { index: t, count: r, itemsCountPerColumn: i = 4, showedItemsCountInBlock: n = 8 } = e;
                return { objectPosX: Math.floor(t / i) + 1, objectPosY: (t % i) + 1, objectsCount: r > n ? n : r };
            };
        },
        48686: (e, t, r) => {
            'use strict';
            r.d(t, { W: () => l });
            var i = r(53548),
                n = r(58779),
                s = r(64179),
                o = r(51360),
                a = r(74304);
            let l = (0, n.n)({ event: 'LandingBlock.Loaded', kind: 'hook', requiredScopes: ['screen', 'block'] }, ({ enabled: e = !0 } = {}) => {
                let t = (0, i.useRef)(!1),
                    r = (0, o.N)(),
                    { hash: n } = (0, s.g)(),
                    l = (0, a.w)(),
                    c = (0, i.useMemo)(() => (l ? r.createBlockReporter(l.snapshot) : null), [r, l]);
                (0, i.useEffect)(() => {
                    e && l && c && !t.current && c.loaded({ objectsCount: l.snapshot.block.objectsCount, viewUuid: l.block.loadedSession.start() }) && (t.current = !0);
                }, [e, n, c, l]);
            });
        },
        51059: (e, t, r) => {
            'use strict';
            r.d(t, { m: () => N });
            var i = r(88800),
                n = r(65724),
                s = r(84961),
                o = r(53548),
                a = r(94394),
                l = r(31266),
                c = r(17392),
                d = r(65840),
                u = r(46811),
                _ = r(76843),
                m = r(48483),
                h = r(4370),
                p = r(72288),
                x = r(98644),
                v = r(67984),
                C = r(93015),
                b = r(70441),
                g = r(36623),
                k = r(32187),
                f = r.n(k);
            let N = (0, s.PA)((e) => {
                var t, r, s, k, N;
                let { className: y, itemsCount: j, headerClassName: T, carouselClassName: E, blockPosY: S } = e,
                    {
                        collection: {
                            shelf: { liked: A },
                        },
                    } = (0, p.g)(),
                    w = (0, d.L)(() => {
                        var e;
                        return null == (e = A.entities)
                            ? void 0
                            : e.map((e, t) => {
                                  var r, n;
                                  let s = Math.min(null != (n = null == (r = A.entities) ? void 0 : r.length) ? n : 0, null != j ? j : 0),
                                      { objectPosX: o, objectPosY: l } = (0, m.$)({ index: t, count: s, itemsCountPerColumn: j, showedItemsCountInBlock: s });
                                  if (e.album)
                                      return (0, i.jsx)(
                                          a.B,
                                          {
                                              objectType: e.album.mainObjectType,
                                              objectId: String(e.album.id),
                                              objectPosX: o,
                                              objectPosY: l,
                                              children: (0, i.jsx)(u.M, { playbackBlockId: '', album: e.album }),
                                          },
                                          e.album.getKey(t),
                                      );
                                  let c = (0, b.q)(e.track, t, A.typeForFrom);
                                  return (0, i.jsx)(
                                      a.B,
                                      {
                                          objectType: e.track.objectType,
                                          objectId: e.track.id,
                                          objectPosX: o,
                                          objectPosY: l,
                                          children: (0, i.jsx)(_.K, { track: e.track, playContextParams: c, withPodcastName: !0 }),
                                      },
                                      e.track.getKey(t),
                                  );
                              });
                    });
                return (A.isNeededToLoad && (0, o.use)(A.getData()), !A.isLoading && (null == (t = A.entities) ? void 0 : t.length))
                    ? (0, i.jsx)(l.F, {
                          blockId: null != (s = A.typeForFrom) ? s : '',
                          blockType: null != (k = A.typeForFrom) ? k : '',
                          blockPosX: 1,
                          blockPosY: S,
                          objectsCount: Math.min(null != (N = null == (r = A.entities) ? void 0 : r.length) ? N : 0, null != j ? j : 0),
                          children: (0, i.jsx)(v.$, {
                              shimmer: (0, i.jsx)(C.D, { variant: x.X.PLAYLIST, isActive: !0 }),
                              isShimmerActive: !0,
                              isShimmerVisible: A.isLoading,
                              className: y,
                              carouselItemClassName: (0, n.$)(f().shelfColumn, f().important),
                              blockHeaderClassName: (0, n.$)(f().header, T),
                              carouselClassName: E,
                              blockHeaderTitle: A.title,
                              itemsCountPerColumn: null != j ? j : 0,
                              maxColumnsCount: v.D.ONE,
                              viewAllActionLink: h.Z.collectionShelfLiked.href,
                              'data-test-id': c.Xk.collection.COLLECTION_SHELF_PAGE_SHELF_LIKED_BLOCK,
                              children: w,
                          }),
                      })
                    : (0, i.jsx)(g.E, { className: y, withHeader: !0 });
            });
        },
        57328: (e, t, r) => {
            'use strict';
            r.d(t, { WithAuth: () => v });
            var i = r(88800),
                n = r(84961),
                s = r(58390),
                o = r(65724),
                a = r(74648),
                l = r(17392),
                c = r(97674),
                d = r(24767),
                u = r(7628),
                _ = r(42674),
                m = r.n(_);
            let h = (0, n.PA)(() =>
                (0, i.jsxs)('div', {
                    className: m().root,
                    'data-test-id': l.e8.login.LOGIN_WIDGET,
                    children: [
                        (0, i.jsx)(c.t, {
                            className: (0, o.$)(m().title, m().important),
                            variant: 'h3',
                            size: 'xs',
                            'data-test-id': l.e8.login.LOGIN_TITLE,
                            children: (0, i.jsx)(a.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, i.jsx)(d.t, {
                            className: (0, o.$)(m().text, m().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            'data-test-id': l.e8.login.LOGIN_TEXT,
                            children: (0, i.jsx)(a.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, i.jsx)(u.H, { size: 'l', className: m().button }),
                    ],
                }),
            );
            var p = r(4370),
                x = r(72288);
            let v = (0, n.PA)((e) => {
                let { children: t, withRedirectToMainPage: r } = e,
                    { user: n } = (0, x.g)();
                return n.isAuthorized ? t : (r && (0, s.redirect)(p.Z.main.href), (0, i.jsx)(h, {}));
            });
        },
        58205: (e, t, r) => {
            'use strict';
            r.d(t, { F: () => m });
            var i = r(18755),
                n = r(662),
                s = r(87819),
                o = r(25005),
                a = r(12540),
                l = r(53548),
                c = r(88800),
                d = { root: '_root_1d8u0_1', item: '_item_1d8u0_54' },
                u = (e) => {
                    let { className: t, itemClassName: r, children: i, ref: n, role: s, ...o } = e;
                    return (0, c.jsx)('ol', {
                        ref: n,
                        className: (0, a.t)(d.root, t),
                        ...o,
                        role: null != s ? s : 'list',
                        children: l.Children.map(i, (e) => (0, c.jsx)('li', { className: (0, a.t)(d.item, r), children: e })),
                    });
                },
                _ = (e) => {
                    let {
                            ref: t,
                            children: r,
                            autoplay: { enabled: a, delay: d, stopOnMouseEnter: _, stopOnFocusIn: m, stopOnInteraction: h },
                            onPointerEnter: p,
                            onPointerLeave: x,
                            onPointerDown: v,
                            onPointerUp: C,
                            onPointerCancel: b,
                            onFocus: g,
                            onBlur: k,
                            onScroll: f,
                            onScrollEnd: N,
                            ...y
                        } = e,
                        { state: j, toggleTrue: T, toggleFalse: E } = (0, o.e)(!1),
                        { state: S, toggleTrue: A, toggleFalse: w } = (0, o.e)(!1),
                        { state: L, setState: B, toggleFalse: I } = (0, o.e)(!1),
                        { state: M, setState: R } = (0, o.e)(!1),
                        { state: O, setState: W } = (0, o.e)(!1),
                        { state: P, toggleTrue: z, toggleFalse: D } = (0, o.e)(!1),
                        { state: U, toggleTrue: H } = (0, o.e)(!1),
                        { state: $, setState: q } = (0, o.e)(!1),
                        F = (0, l.useRef)(null),
                        Y = (0, s.SV)([F, t]),
                        K = ((e) => {
                            let t = (0, l.useRef)(void 0),
                                r = (0, i.c)(e);
                            return (
                                (0, l.useEffect)(() => () => clearTimeout(t.current), []),
                                (0, i.c)((e) => {
                                    'onscrollend' in e || (clearTimeout(t.current), (t.current = setTimeout(r, 200)));
                                })
                            );
                        })(D),
                        Z = l.Children.count(r),
                        V = a && Z > 1 && M && O && !$ && !((_ && L) || (m && j) || (h && U) || S || P),
                        G = (0, i.c)((e) => {
                            (B('mouse' === e.pointerType), null == p || p(e));
                        }),
                        X = (0, i.c)((e) => {
                            (I(), w(), null == x || x(e));
                        }),
                        J = (0, i.c)((e) => {
                            (A(), H(), null == v || v(e));
                        }),
                        Q = (0, i.c)((e) => {
                            (w(), null == C || C(e));
                        }),
                        ee = (0, i.c)((e) => {
                            (w(), null == b || b(e));
                        }),
                        et = (0, i.c)((e) => {
                            (S || T(), null == g || g(e));
                        }),
                        er = (0, i.c)((e) => {
                            (e.currentTarget.contains(e.relatedTarget) || E(), null == k || k(e));
                        }),
                        ei = (0, i.c)((e) => {
                            (z(), K(e.currentTarget), null == f || f(e));
                        }),
                        en = (0, i.c)((e) => {
                            (D(), null == N || N(e));
                        });
                    return (
                        (0, l.useEffect)(() => {
                            let e = matchMedia('(prefers-reduced-motion: reduce)'),
                                t = () => q(e.matches);
                            return (t(), e.addEventListener('change', t), () => e.removeEventListener('change', t));
                        }, [q]),
                        (0, l.useEffect)(() => {
                            let e = F.current;
                            if (!e) return;
                            let t = (0, n.Gv)((e) => {
                                R(e.isIntersecting && e.intersectionRatio > 0);
                            });
                            return (t.observe(e), () => t.disconnect());
                        }, [F, R]),
                        (0, l.useEffect)(() => {
                            let e = () => W('visible' === document.visibilityState);
                            return (document.addEventListener('visibilitychange', e), e(), () => document.removeEventListener('visibilitychange', e));
                        }, [W]),
                        (0, l.useEffect)(() => {
                            let e = F.current;
                            if (!e || !V) return;
                            let t = setInterval(() => {
                                let r = ((e) => {
                                    let t = e.scrollWidth - e.clientWidth;
                                    if (t <= 1) return;
                                    let r = getComputedStyle(e),
                                        i = parseFloat(r.scrollPaddingLeft) || 0,
                                        n = parseFloat(r.scrollPaddingRight) || 0,
                                        s = e.getBoundingClientRect().left + e.clientLeft,
                                        o = 0;
                                    for (let r of e.children) {
                                        let a = r.getBoundingClientRect(),
                                            l = getComputedStyle(r).scrollSnapAlign,
                                            c = a.left - s + e.scrollLeft,
                                            d = Math.max(0, Math.min(t, 'center' === l ? c + a.width / 2 - (e.clientWidth + i - n) / 2 : c - i));
                                        if (d > e.scrollLeft + 1) {
                                            o = d;
                                            break;
                                        }
                                    }
                                    if (!(1 >= Math.abs(o - e.scrollLeft))) return o;
                                })(e);
                                void 0 !== r && (clearInterval(t), z(), e.scrollTo({ left: r, behavior: 'smooth' }));
                            }, d);
                            return () => clearInterval(t);
                        }, [F, d, V, Z, z]),
                        (0, c.jsx)(u, {
                            ref: Y,
                            ...y,
                            onPointerEnter: G,
                            onPointerLeave: X,
                            onPointerDown: J,
                            onPointerUp: Q,
                            onPointerCancel: ee,
                            onFocus: et,
                            onBlur: er,
                            onScroll: ei,
                            onScrollEnd: en,
                            children: r,
                        })
                    );
                },
                m = (e) => {
                    let { autoplay: t, ...r } = e;
                    return t ? (0, c.jsx)(_, { ...r, autoplay: t }) : (0, c.jsx)(u, { ...r });
                };
        },
        62270: (e) => {
            e.exports = {
                buttonArrow: 'EntityCard_buttonArrow__ussa7',
                titleLink: 'EntityCard_titleLink__3ucPa',
                titleText: 'EntityCard_titleText___EU9t',
                root: 'EntityCard_root__HNsWx',
                root_disabled: 'EntityCard_root_disabled__qdBaH',
                ripple: 'EntityCard_ripple__iMHNo',
                playButtonCell: 'EntityCard_playButtonCell__AYoR5',
                controlsBarCell: 'EntityCard_controlsBarCell__GpbEX',
                text: 'EntityCard_text__hChwj',
            };
        },
        67984: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => C, D: () => x });
            var i = r(88800),
                n = r(65724),
                s = r(11558),
                o = r(53548),
                a = r(33580),
                l = r(80822),
                c = r(94394),
                d = r(17392),
                u = r(58205),
                _ = r(18486),
                m = r(31764),
                h = r(44616),
                p = r.n(h),
                x = (function (e) {
                    return ((e.ONE = 'one'), (e.TWO = 'two'), e);
                })({});
            let v = (e) => {
                    let {
                            className: t,
                            forwardRef: r,
                            isShimmerVisible: h,
                            isColumnsShimmerVisible: x,
                            isHeaderWithoutControls: v,
                            maxColumnsCount: C,
                            carouselItemClassName: b,
                            carouselClassName: g,
                            children: k,
                            itemsCountPerColumn: f,
                            shimmer: N,
                            viewAllActionLink: y,
                            blockHeaderClassName: j,
                            additionalControl: T,
                            blockHeaderDescription: E,
                            blockHeaderTitle: S,
                            blockHeaderCoverUrl: A,
                            withBlockHeaderDescription: w,
                            withBlockHeaderCover: L,
                            blockHeaderHeadingVariant: B,
                            isShimmerActive: I,
                            shouldResetCarouselScroll: M,
                            beforeCarousel: R,
                            ...O
                        } = e,
                        [W, P] = (0, o.useState)(),
                        z = (0, o.useId)(),
                        D = (0, o.useRef)(null),
                        U = 'two' === C,
                        H = 'string' == typeof y ? String(y) : '',
                        $ = null != x ? x : h,
                        q = (0, o.useCallback)(
                            (e) => {
                                let t = (0, s.A)(e, f).slice(0, U ? 2 : 1);
                                return (
                                    1 === t.length ? P('one') : P('two'),
                                    t.map((e, t) => (0, i.jsx)('div', { className: p().column, 'data-test-id': d.S7.CAROUSEL_WITH_COLUMNS_BLOCK_COLUMN, children: e }, t))
                                );
                            },
                            [f, U],
                        ),
                        F = (0, o.useMemo)(() => {
                            if ($) return q(Array.from({ length: 2 * f }, (e, t) => (0, o.cloneElement)(N, { key: t })));
                            return q(k);
                        }, [k, q, $, f, N]),
                        Y = (0, o.useMemo)(
                            () =>
                                v
                                    ? null
                                    : (0, i.jsxs)('div', {
                                          className: p().controlsContainer,
                                          children: [T, (0, i.jsx)(m.X, { carouselRef: D, className: p().controls, backwardControlClassName: p().backwardControl })],
                                      }),
                            [T, v],
                        );
                    return (
                        (0, o.useEffect)(() => {
                            D.current && M && D.current.scrollTo(0, 0);
                        }, [M]),
                        (0, i.jsxs)('section', {
                            ref: r,
                            className: (0, n.$)(p().root, t),
                            ...(0, a.OZ)(O),
                            children: [
                                (0, i.jsx)(c.B, {
                                    objectType: l.DomainObjectType.Shortcut,
                                    objectId: H,
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    children: (0, i.jsx)(_.T, {
                                        coverUrl: A,
                                        title: S,
                                        description: E,
                                        className: j,
                                        labeledForId: z,
                                        viewAllActionLink: y,
                                        controls: Y,
                                        isShimmerVisible: h,
                                        isShimmerActive: I,
                                        withDescription: w,
                                        withCover: L,
                                        headingVariant: B,
                                    }),
                                }),
                                R,
                                (0, i.jsx)(u.F, {
                                    itemClassName: (0, n.$)(p().item, p()['item_columns_'.concat($ && U ? 'two' : W)], b),
                                    className: g,
                                    ref: D,
                                    'aria-labelledby': z,
                                    'data-test-id': d.S7.CAROUSEL_WITH_COLUMNS_BLOCK_CAROUSEL,
                                    children: F,
                                }),
                            ],
                        })
                    );
                },
                C = (0, o.forwardRef)((e, t) => (0, i.jsx)(v, { forwardRef: t, ...e }));
        },
        70441: (e, t, r) => {
            'use strict';
            r.d(t, { q: () => n });
            var i = r(18593);
            let n = (e, t, r) => {
                let n = { type: i.K.Various, meta: { id: e.id }, from: r || '' };
                return (
                    void 0 !== e.albumId && (n = { type: i.K.Album, meta: { id: e.albumId }, from: r || '' }),
                    { contextData: n, queueParams: { entityId: e.id, index: t }, loadContextMeta: !0 }
                );
            };
        },
        72113: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => d });
            var i = r(12540),
                n = r(70767),
                s = r(5332),
                o = r(53548),
                a = r(88800),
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
                    return (0, a.jsx)('div', {
                        className: (0, i.t)(l.root, { [l.root_scrolling]: _, [l.root_notScrolling]: !_ }, r),
                        ref: u,
                        ...d,
                        children: (0, a.jsx)('div', { className: (0, i.t)(l.container, o), children: c }),
                    });
                },
                d = (0, o.forwardRef)((e, t) => (0, a.jsx)(c, { forwardRef: t, ...e }));
        },
        76816: (e, t, r) => {
            'use strict';
            r.d(t, { r: () => m });
            var i = r(88800),
                n = r(65724),
                s = r(50987),
                o = r(17392),
                a = r(65840),
                l = r(19696),
                c = r(24767),
                d = r(90224),
                u = r(34250),
                _ = r.n(u);
            let m = (e) => {
                let {
                        isDisliked: t,
                        isDisabled: r,
                        description: u,
                        getDescriptionTexts: m,
                        explicitMarkVariant: h,
                        className: p,
                        version: x,
                        title: v,
                        artistsComponent: C,
                        likesCount: b,
                        isLiked: g,
                        releaseYear: k,
                        titleLineClamp: f = 1,
                    } = e,
                    { formatMessage: N, formatNumber: y } = (0, s.A)(),
                    j = (0, a.L)(() => {
                        let e = null == C ? void 0 : C((0, n.$)(_().text, _().artistLink), (0, n.$)(_().text, _().artistCaption));
                        if (!e && !b) return;
                        let t = (0, i.jsx)(c.t, { variant: 'span', size: 'm', weight: 'medium', 'aria-hidden': !0, children: '•' });
                        return (0, i.jsxs)('div', {
                            className: _().subtitle,
                            'data-test-id': o.S7.ENTITY_CARD_ENTITY_META_SUBTITLE,
                            children: [
                                'number' == typeof b &&
                                    b > 0 &&
                                    (0, i.jsxs)('div', {
                                        className: _().likesCount,
                                        'aria-label': N({ id: 'entity-names.likes-counter' }, { counter: b }),
                                        'data-test-id': o.S7.ENTITY_CARD_ENTITY_META_SUBTITLE_LIKES_COUNT,
                                        children: [
                                            (0, i.jsx)(l.t, {
                                                className: _().icon,
                                                variant: g ? 'likedVariant' : 'likeVariant',
                                                size: 'xxs',
                                                'data-test-id': o.S7.ENTITY_CARD_ENTITY_META_SUBTITLE_LIKES_COUNT_ICON,
                                            }),
                                            (0, i.jsx)(c.t, {
                                                variant: 'span',
                                                size: 'm',
                                                weight: 'medium',
                                                'aria-hidden': !0,
                                                'data-test-id': o.S7.ENTITY_CARD_ENTITY_META_SUBTITLE_LIKES_COUNT_TEXT,
                                                children: y(b),
                                            }),
                                        ],
                                    }),
                                !!b && e && t,
                                e,
                                !!k && e && t,
                                (0, i.jsx)(c.t, { variant: 'span', size: 'm', weight: 'medium', children: k }),
                            ],
                        });
                    });
                return (0, i.jsxs)('div', {
                    className: (0, n.$)(_().root, { [_().root_disabled]: r, [_().root_disliked]: t }, p),
                    'data-test-id': o.S7.ENTITY_CARD_ENTITY_META,
                    children: [
                        (0, i.jsxs)('div', {
                            className: _().titleContainer,
                            children: [
                                (0, i.jsxs)(c.t, {
                                    className: (0, n.$)(_().text, _().title, { [_().title_withVersion]: x }),
                                    size: 'm',
                                    variant: 'div',
                                    lineClamp: f,
                                    type: 'text',
                                    'data-test-id': o.S7.ENTITY_CARD_ENTITY_META_TITLE,
                                    children: [
                                        v,
                                        x &&
                                            (0, i.jsx)(c.t, {
                                                className: (0, n.$)(_().text, _().version),
                                                size: 'm',
                                                variant: 'div',
                                                type: 'text',
                                                'data-test-id': o.S7.ENTITY_CARD_ENTITY_META_VERSION,
                                                children: ' '.concat(x),
                                            }),
                                    ],
                                }),
                                h && (0, i.jsx)(d.N, { className: _().explicitMark, getDescriptionTexts: m, variant: h }),
                            ],
                        }),
                        u &&
                            (0, i.jsx)(c.t, {
                                className: (0, n.$)(_().text, _().description),
                                variant: 'span',
                                size: 'm',
                                weight: 'medium',
                                lineClamp: 1,
                                'data-test-id': o.S7.ENTITY_CARD_ENTITY_META_DESCRIPTION,
                                children: u,
                            }),
                        j,
                    ],
                });
            };
        },
        89544: (e) => {
            e.exports = {
                root: 'CarouselControls_root__E_hwc',
                control: 'CarouselControls_control__L8t4i',
                control_hidden: 'CarouselControls_control_hidden__pLrn6',
                control_withSecondaryColor: 'CarouselControls_control_withSecondaryColor__KqSEN',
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
        98939: (e, t, r) => {
            'use strict';
            r.d(t, { dZ: () => p, Nh: () => x, xW: () => d });
            var i = r(9519),
                n = r(98331),
                s = r(95958),
                o = r(33580),
                a = r(16992),
                l = r(69629);
            function c(e, t, r) {
                let i = (function (e) {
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
                void 0 !== i && (e[t] = i);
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
                    i = e instanceof Headers ? e.entries() : Object.entries((0, o.u4)(e) ? e : {}),
                    n = 'request' === t ? s.VT : s.J9;
                for (let [e, t] of i) {
                    let i = e.toLowerCase(),
                        s = d.includes('request.headers.'.concat(i)) || d.includes('response.headers.'.concat(i)) ? 'SECRET' : t;
                    c(r, ''.concat(n, '.').concat(i), s);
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
            class p {
                logError(e, t, r, i) {
                    var n, s, o;
                    let a = _(r.cause),
                        l = _(a.request),
                        c = _(a.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (n = l.method) ? n : c.method,
                            url: m(l.url) || m(l.requestUrl) || m(c.url),
                            headers: null != (s = l.headers) ? s : c.headers,
                            body: 'function' == typeof l.json ? void 0 : null != (o = l.json) ? o : c.json,
                        },
                        response: void 0 === a.response ? void 0 : _(a.response),
                        error: r,
                        retryCount: i,
                    });
                }
                log(e) {
                    var t, r;
                    let { level: i, status: o, request: l, error: d } = e,
                        p = m(l.url),
                        x = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(p),
                        v = (function (e, t, r) {
                            let { request: i, response: n, retryCount: o } = e,
                                a = {};
                            if (
                                (c(a, s.uU, i.method),
                                c(a, s.U_, t),
                                c(a, s.NU, (null == r ? void 0 : r.search) ? r.search.slice(1) : void 0),
                                c(a, 'http.request.body', i.body),
                                c(a, 'http.request.retries', o),
                                Object.assign(a, u(i.headers, 'request')),
                                n)
                            ) {
                                let e = _(n.timings);
                                (c(a, s.z9, h(n)), c(a, s.n4, _(e.phases).total), Object.assign(a, u(n.headers, 'response')));
                            }
                            return a;
                        })(e, p, x),
                        C = 'string' == typeof l.method && l.method ? l.method : 'unknown',
                        b = (0, n.n)({
                            component: 'Resource',
                            status: o,
                            method: C,
                            host: null != (t = null == x ? void 0 : x.origin) ? t : 'unknown',
                            path: null != (r = null == x ? void 0 : x.pathname) ? r : 'unknown',
                        });
                    if (!d) return void this.logger[i](b, v);
                    let [g, k] = (0, a.$)(b, d),
                        f = { ...v, ...k };
                    (c(f, 'exception.data', d.data), this.logger[i](g, f));
                }
                constructor(e) {
                    ((0, i._)(this, 'logger', void 0),
                        (0, i._)(this, 'beforeRequestHook', (e) => {
                            this.log({ level: 'info', status: 'start', request: { method: e.method, url: e.url || e.requestUrl, headers: e.headers, body: e.json } });
                        }),
                        (0, i._)(this, 'beforeRetryHook', (e, t) => {
                            this.logError('retry', 'warn', e, t);
                        }),
                        (0, i._)(this, 'afterResponseHook', (e) => {
                            let t = _(e),
                                r = h(t);
                            if (void 0 !== r && r >= 200 && r <= 299) {
                                let r = _(t.request);
                                this.log({ level: 'info', status: 'end', request: { method: r.method, url: e.url, headers: r.headers, body: r.body }, response: t });
                            }
                            return e;
                        }),
                        (0, i._)(this, 'beforeErrorHook', (e) => (this.logError('fail', 'error', e), e)),
                        (this.logger = e));
                }
            }
            let x = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
        99890: (e, t, r) => {
            'use strict';
            r.d(t, { C8: () => s, UC: () => o, dM: () => a, uV: () => l });
            var i = r(89916),
                n = r(98939);
            let s = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                o = (e) => (e.uid ? 'authorized' : 'no-uid'),
                a = (e) => {
                    if (!(e instanceof i.m5) || !(0, n.Nh)(e.cause)) return 'unexpected';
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
]);

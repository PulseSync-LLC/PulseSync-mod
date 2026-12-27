(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9029],
    {
        3150: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => n });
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
        4044: (e) => {
            e.exports = {
                root: 'NotificationReloadBlocks_root__qNd_1',
                important: 'NotificationReloadBlocks_important__QsAfb',
                text: 'NotificationReloadBlocks_text__TN_U0',
                icon: 'NotificationReloadBlocks_icon__vVN__',
                button: 'NotificationReloadBlocks_button__uXYiL',
                message: 'NotificationReloadBlocks_message__uQ1hC',
            };
        },
        4795: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => r });
            var n = i(72288),
                a = i(97956);
            let r = () => {
                var e, t;
                let {
                    user: i,
                    settings: { browserInfo: r },
                    experiments: s,
                } = (0, n.g)();
                return (
                    !(null == r ? void 0 : r.isTouch) &&
                    i.isAuthorized &&
                    !i.hasPlus &&
                    (null == (t = s.getExperiment(a.z.WebNextDesktopWebFreemium)) || null == (e = t.value) ? void 0 : e.closeListening) === 'on'
                );
            };
        },
        9492: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => f });
            var n = i(88800),
                a = i(65724),
                r = i(53548),
                s = i(50987),
                o = i(74648),
                l = i(17392),
                c = i(31006),
                d = i(19696),
                u = i(24767),
                m = i(59304),
                _ = i(4044),
                p = i.n(_);
            let f = (e) => {
                let { reloadBlocks: t, closeToast: i } = e,
                    _ = (0, r.useRef)(null),
                    { formatMessage: f } = (0, s.A)();
                (0, r.useEffect)(() => {
                    var e;
                    null == (e = _.current) || e.focus({ preventScroll: !0 });
                }, []);
                let v = (0, r.useMemo)(
                    () =>
                        (0, n.jsxs)('div', {
                            className: p().message,
                            'data-test-id': l.S7.NOTIFICATION_RELOAD_BLOCKS,
                            children: [
                                (0, n.jsx)(u.t, {
                                    className: p().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    children: (0, n.jsx)(o.A, { id: 'error-messages.error-load-part-page' }),
                                }),
                                (0, n.jsx)(c.t, {
                                    ref: _,
                                    className: p().button,
                                    onClick: t,
                                    variant: 'text',
                                    'aria-label': f({ id: 'interface-actions.reload-part-page' }),
                                    icon: (0, n.jsx)(d.t, { variant: 'reset', size: 'xxs', className: p().icon }),
                                }),
                            ],
                        }),
                    [f, t],
                );
                return (0, n.jsx)(m.$, { className: (0, a.$)(p().root, p().important), message: v, closeToast: i });
            };
        },
        9590: (e) => {
            e.exports = {
                root: 'EntityCardShimmer_root__Sh7ah',
                subcover: 'EntityCardShimmer_subcover__ESt3R',
                cover: 'EntityCardShimmer_cover__BXtjT',
                cover_round: 'EntityCardShimmer_cover_round__Ci3zW',
                cover_withSubcover: 'EntityCardShimmer_cover_withSubcover__v9l5y',
                infoContainer: 'EntityCardShimmer_infoContainer__22kYk',
                infoContainer_centered: 'EntityCardShimmer_infoContainer_centered__cxlPO',
                title: 'EntityCardShimmer_title__GQ2jX',
                title_withSubcover: 'EntityCardShimmer_title_withSubcover__lBHBC',
                content_linesCount_1: 'EntityCardShimmer_content_linesCount_1__JHlue',
                content_linesCount_2: 'EntityCardShimmer_content_linesCount_2__CMvO5',
                content_linesCount_3: 'EntityCardShimmer_content_linesCount_3__mPzav',
                content_linesCount_4: 'EntityCardShimmer_content_linesCount_4__8KtHO',
            };
        },
        10270: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => c });
            var n = i(56949),
                a = i(53548),
                r = i(18755),
                s = i(44230),
                o = i(72288);
            let l = { width: 400, height: 400 },
                c = (e) => {
                    let { count: t, getEstimateSize: i, getItemKey: c, gap: d, containerRef: u, overscan: m = 2, useVirtualizerMeasurement: _ } = e,
                        {
                            settings: { isMobile: p },
                        } = (0, o.g)(),
                        { contentScrollRef: f } = (0, s.g)(),
                        v = (0, a.useRef)(new Map()),
                        g = (0, a.useRef)(void 0),
                        x = {
                            count: t,
                            gap: d,
                            getItemKey: c,
                            estimateSize: (e) => {
                                let t = v.current.get(String(e));
                                return null != t ? t : i(e);
                            },
                            overscan: m,
                            initialRect: l,
                            isScrollingResetDelay: 50,
                            scrollMargin: ((e, t, i, n) => {
                                if (!t) return 0;
                                let a = t.getBoundingClientRect().top;
                                return e && 1 ? a + window.scrollY : !e && i ? a - (n ? i.getBoundingClientRect().top + i.clientTop : 0) + i.scrollTop : 0;
                            })(p, u, f, _),
                        },
                        h = (0, n.XW)(x),
                        A = (0, n.Te)({ ...x, getScrollElement: () => f, initialOffset: null == f ? void 0 : f.scrollTop }),
                        T = p ? h : A;
                    _ &&
                        (T.shouldAdjustScrollPositionOnItemSizeChange = (e) => {
                            let { scrollElement: t } = T;
                            if (!t) return !1;
                            let i = 'scrollY' in t ? t.scrollY : t.scrollTop;
                            return e.start < i && e.end <= i;
                        });
                    let N = (0, r.c)(() => {
                        T.measure();
                    });
                    return (
                        (0, a.useEffect)(() => {
                            _ ||
                                g.current ||
                                (g.current = new ResizeObserver((e) => {
                                    let t = !1;
                                    (e.forEach((e) => {
                                        let i = e.target.getAttribute('data-index');
                                        if (e.target && i) {
                                            let n = e.contentRect.height;
                                            n && n !== v.current.get(i) && (v.current.set(i, e.contentRect.height), (t = !0));
                                        }
                                    }),
                                        t && N());
                                }));
                        }, [N, _]),
                        { virtualizer: T, resizeObserver: g.current }
                    );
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
        15324: (e) => {
            e.exports = { root: 'VirtualGrid_root__nSEzJ', column: 'VirtualGrid_column__P8hJp', row: 'VirtualGrid_row__PL5V_' };
        },
        21256: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => U });
            var n = i(88800),
                a = i(65724),
                r = i(84961),
                s = i(53548),
                o = i(50987),
                l = i(80822),
                c = i(84807),
                d = i(7600),
                u = i(52104),
                m = i(17392),
                _ = i(18593),
                p = i(18755),
                f = i(65840),
                v = i(71142),
                g = i(19696),
                x = i(15757),
                h = i(24767),
                A = i(91959),
                T = i(64207),
                N = i(77455),
                S = i(5407),
                C = i(57934),
                E = i(84384),
                b = i(4795),
                I = i(78940),
                y = i(55693),
                j = i(39079),
                L = i(72288),
                R = i(81877),
                k = i(49738),
                P = i(91292),
                O = i(56862),
                D = i(16704),
                B = i(56446),
                M = i(36207),
                w = i(48427),
                Y = i(93434),
                z = i.n(Y);
            let U = (0, r.PA)((e) => {
                let { artist: t, className: i, children: r, contentLinesCount: Y, playbackBlockId: U, topTitleElement: W, bottomTitleElement: F } = e,
                    G = (0, c.D)(),
                    {
                        trailer: K,
                        user: X,
                        paywall: { modal: H },
                    } = (0, L.g)(),
                    { from: V, utmLink: $ } = (0, E.f)({ blockId: U, contextId: t.id, contextType: _.K.Artist }),
                    { formatMessage: J } = (0, o.A)(),
                    [q, Q] = (0, s.useState)(!1),
                    [Z, ee] = (0, s.useState)(!1),
                    [et, ei] = (0, s.useState)(!1),
                    { sendLikeSearchFeedback: en, sendNavigateSearchFeedback: ea, sendPlaySearchFeedback: er } = (0, y.z)(),
                    es = (0, d.S)(),
                    eo = (0, u.g)(),
                    el = (0, T.K)(t),
                    ec = (0, N.A)(t),
                    { id: ed, name: eu, coverUri: em, isLiked: e_ } = t,
                    ep = (0, I.Z)(t.url),
                    [ef, ev] = (0, s.useState)(!1),
                    eg = (0, C.F)(),
                    ex = (0, S.P)(),
                    eh = (0, p.c)((e) => {
                        if ((e.stopPropagation(), ex())) return void e.preventDefault();
                        (K.openArtistTrailer(t.id), eg(l.DomainObjectType.Artist, t.id));
                    }),
                    eA = (0, s.useMemo)(() => {
                        let e = J({ id: 'entity-names.artist-name' }, { artistName: eu }),
                            t = e_ ? J({ id: 'entity-names.has-your-like' }) : '';
                        return ''.concat(e, ' ').concat(t);
                    }, [eu, e_, J]),
                    { isPlaying: eT, togglePlay: eN } = (0, j.D)({
                        playContextParams: { contextData: { type: _.K.Artist, meta: { id: Number(ed) }, from: V, utmLink: $ }, loadContextMeta: !0 },
                    }),
                    eS = (0, A.S)({ artist: t, callback: ep }),
                    eC = (0, A.S)({ artist: t, callback: eN }),
                    eE = (0, p.c)((e) => {
                        (null == ea || ea(), es({ to: l.AppScreen.ArtistScreen }), eS(e));
                    }),
                    eb = (0, b.N)(),
                    eI = (0, p.c)(() => {
                        if (!ex()) {
                            if (eb) return void H.open();
                            (q || eT || (Q(!0), null == er || er()), eC(), eT || eo());
                        }
                    }),
                    ey = (0, p.c)(() => {
                        (Z || e_ || (ee(!0), null == en || en()), el());
                    }),
                    ej = (0, p.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    eL = (0, p.c)((e) => {
                        (ei(e), ev(e));
                    }),
                    eR = (0, s.useMemo)(
                        () =>
                            (0, n.jsx)(
                                w.g,
                                {
                                    artist: t,
                                    onOpenChange: eL,
                                    open: et,
                                    onClick: ej,
                                    className: (0, a.$)(z().menuButton, z().control),
                                    size: 's',
                                    icon: (0, n.jsx)(g.t, { size: 'xxs', variant: 'more' }),
                                    'data-test-id': m.Kq.artist.ARTIST_CONTEXT_MENU_BUTTON,
                                },
                                t.getKey('ArtistContextMenu'),
                            ),
                        [t, ej, eL, et],
                    ),
                    ek = (0, s.useMemo)(() => {
                        var e;
                        if (null == t || null == (e = t.trailer) ? void 0 : e.isAvailable)
                            return (0, n.jsx)(
                                M.n,
                                {
                                    children: (0, n.jsx)(B.k, {
                                        className: (0, a.$)(z().trailerButton, z().control),
                                        radius: 'round',
                                        size: 's',
                                        iconSize: 'xxs',
                                        onClick: eh,
                                    }),
                                },
                                t.getKey('ArtistCardTrailerTooltip'),
                            );
                    }, [t, eh]),
                    eP = (0, s.useMemo)(
                        () =>
                            (0, n.jsx)(
                                O.O,
                                { onClick: ec, isPinned: t.isPinned, className: (0, a.$)(z().pinButton, z().control), withRipple: !1 },
                                t.getKey('PinButton'),
                            ),
                        [t, ec],
                    ),
                    eO = (0, f.L)(() => {
                        if (t.isAvailable)
                            return (0, n.jsx)(
                                v.h,
                                {
                                    isVisible: et || ef,
                                    className: z().controls,
                                    radius: 'round',
                                    playControl: (0, n.jsx)(
                                        D.D,
                                        {
                                            buttonVariant: 'default',
                                            withHover: !1,
                                            className: (0, a.$)(z().playButton, z().control),
                                            iconSize: 'xl',
                                            variant: 'filled',
                                            onClick: eI,
                                            isPlaying: eT,
                                            disabled: !t.isAvailableForPlaying,
                                        },
                                        t.getKey('PlayButton'),
                                    ),
                                    likeControl: (0, n.jsx)(
                                        k.c,
                                        {
                                            className: (0, a.$)(z().likeButton, z().control),
                                            isLiked: e_,
                                            onClick: ey,
                                            variant: 'default',
                                            size: 's',
                                            iconSize: 'xxs',
                                            disabled: !X.isAuthorized,
                                        },
                                        t.getKey('LikeButton'),
                                    ),
                                    menuControl: eR,
                                    pinControl: eP,
                                    trailerControl: ek,
                                },
                                t.getKey('ArtistCardControls'),
                            );
                    }),
                    eD = (0, s.useMemo)(
                        () =>
                            (0, n.jsx)(x.t, {
                                className: z().cover,
                                radius: 'round',
                                withShadow: !0,
                                'data-test-id': m.Kq.artist.ARTIST_CARD,
                                children: (0, n.jsxs)('div', {
                                    className: z().coverBlock,
                                    onClick: eE,
                                    children: [
                                        (0, n.jsx)(R.B, {
                                            className: z().image,
                                            src: em,
                                            size: 200,
                                            fit: 'cover',
                                            alt: eA,
                                            withAvatarReplace: !0,
                                            isAvailable: t.isAvailable,
                                            'aria-hidden': !0,
                                        }),
                                        eO,
                                    ],
                                }),
                            }),
                        [eE, em, eA, t.isAvailable, eO],
                    );
                return (0, n.jsx)(v.M, {
                    ref: G,
                    className: (0, a.$)(z().root, i),
                    textPosition: 'center',
                    'aria-label': eA,
                    title: (0, n.jsxs)(n.Fragment, {
                        children: [
                            W,
                            (0, n.jsx)(h.t, {
                                variant: 'div',
                                type: 'entity',
                                size: 's',
                                weight: 'medium',
                                lineClamp: 2,
                                'aria-hidden': !0,
                                children: (0, n.jsx)(P.N, {
                                    className: z().titleLink,
                                    href: t.url,
                                    tabIndex: -1,
                                    'aria-label': eA,
                                    onClick: eE,
                                    'data-test-id': m.Kq.artist.ARTIST_TITLE,
                                    children: eu,
                                }),
                            }),
                            F,
                        ],
                    }),
                    srTitle: (0, n.jsx)(P.N, { className: z().srTitleLink, href: t.url, onClick: eE, children: eA }),
                    contentLinesCount: Y,
                    view: eD,
                    'data-test-id': m.Kq.artist.ARTIST_ITEM,
                    children: r,
                });
            });
        },
        21576: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => u });
            var n = i(88800),
                a = i(84961),
                r = i(53548),
                s = i(88542),
                o = i(47969),
                l = i(53360),
                c = i(15324),
                d = i.n(c);
            let u = (0, a.PA)((e) => {
                let {
                        count: t,
                        rowGap: i,
                        columnGap: a,
                        getEstimateRowSize: c,
                        minColumnCount: u = 2,
                        minColumnWidth: m,
                        maxColumnWidth: _,
                        maxColumnCount: p,
                        renderItemByIndex: f,
                        onChangeRange: v,
                    } = e,
                    [g, x] = (0, s.d)(),
                    {
                        virtualizer: h,
                        rowResizeObserver: A,
                        columnCount: T,
                        indices: N,
                    } = (0, o.L)({
                        count: t,
                        rowGap: i,
                        columnGap: a,
                        getEstimateRowSize: c,
                        minColumnCount: u,
                        minColumnWidth: m,
                        maxColumnWidth: _,
                        maxColumnCount: p,
                        containerRef: g,
                    });
                (0, r.useEffect)(() => {
                    !h.isScrolling && h.range && (null == v || v(h.range, T));
                }, [v, h.isScrolling, h.range, T]);
                let S = { '--virtual-grid-height': ''.concat(h.getTotalSize(), 'px'), '--virtual-grid-column-count': T, '--virtual-grid-column-gap': ''.concat(a, 'px') };
                return (0, n.jsx)('div', {
                    ref: x,
                    style: S,
                    className: d().root,
                    children: h
                        .getVirtualItems()
                        .map((e) =>
                            (0, n.jsx)(
                                l.U,
                                {
                                    className: d().row,
                                    columnClassName: d().column,
                                    virtualItem: e,
                                    resizeObserver: A,
                                    indices: N,
                                    renderItemByIndex: f,
                                    scrollMargin: h.options.scrollMargin,
                                },
                                e.key,
                            ),
                        ),
                });
            });
        },
        25354: (e, t, i) => {
            'use strict';
            i.d(t, { El: () => o, I7: () => l, K$: () => s, cM: () => d, fZ: () => a, tA: () => r, vX: () => n, xi: () => c });
            let n = 16,
                a = 16,
                r = 315,
                s = 170,
                o = 270,
                l = 7,
                c = 30,
                d = 30;
        },
        27262: (e) => {
            e.exports = {
                animation_scaled: 'PinButton_animation_scaled__Aj6LA',
                scale: 'PinButton_scale__nyvJS',
                animation_unscaled: 'PinButton_animation_unscaled__QM3sC',
                unscale: 'PinButton_unscale__a8LwS',
            };
        },
        27817: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => u });
            var n = i(88800),
                a = i(84961),
                r = i(53548),
                s = i(74648),
                o = i(17392),
                l = i(19696),
                c = i(42551),
                d = i(72288);
            let u = (0, a.PA)((e) => {
                let { isPinned: t, onClick: i, disabled: a, className: u, iconClassName: m } = e,
                    { user: _ } = (0, d.g)(),
                    p = t ? 'unpin' : 'pin',
                    f = t ? o.S7.CONTEXT_MENU_UNPIN_BUTTON : o.S7.CONTEXT_MENU_PIN_BUTTON,
                    v = (0, r.useMemo)(() => (t ? (0, n.jsx)(s.A, { id: 'interface-actions.unpin' }) : (0, n.jsx)(s.A, { id: 'interface-actions.pin' })), [t]);
                return (0, n.jsx)(c.Dr, {
                    className: u,
                    onClick: i,
                    icon: (0, n.jsx)(l.t, { className: m, variant: p, size: 'xxs' }),
                    'data-test-id': f,
                    disabled: a || !_.isAuthorized,
                    children: v,
                });
            });
        },
        29201: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => a });
            var n = i(56018);
            let a = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                return e.map((e) => ((0, n.C)(e) ? e : void 0)).filter((e) => void 0 !== e);
            };
        },
        33719: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => A });
            var n = i(88800),
                a = i(65724),
                r = i(53548),
                s = i(17392),
                o = i(74402),
                l = i(12737),
                c = i(24767),
                d = i(50987),
                u = i(74648),
                m = i(18755),
                _ = i(15077),
                p = i(72288),
                f = i(97956),
                v = i(91292),
                g = i(59304),
                x = i(95641),
                h = i.n(x);
            let A = (e) => {
                let {
                        closeToast: t,
                        className: i,
                        coverUri: x,
                        entityTitle: A,
                        entityDescription: T,
                        entityVariant: N,
                        entityUrl: S,
                        customCover: C,
                        radius: E,
                        isPinned: b,
                    } = e,
                    I = (() => {
                        let { formatMessage: e } = (0, d.A)(),
                            { experiments: t } = (0, p.g)();
                        return (0, m.c)((i) => {
                            let { entityVariant: a, values: r, entityTitle: s, entityDescription: o } = i;
                            switch (a) {
                                case _.c.ALBUM:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.album-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.album-pinned-in-menu' }, { entity: s }),
                                    };
                                case _.c.AUDIOBOOK:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.audiobook-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-pinned-in-menu' }, { entity: s }),
                                    };
                                case _.c.FAIRY_TALE:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.fairytale-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-pinned-in-menu' }, { entity: s }),
                                    };
                                case _.c.PODCAST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.podcast-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-pinned-in-menu' }, { entity: s }),
                                    };
                                case _.c.PLAYLIST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.playlist-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-pinned-in-menu' }, { entity: s }),
                                    };
                                case _.c.ARTIST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.artist-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.artist-pinned-in-menu' }, { entity: s }),
                                    };
                                case _.c.VIBE:
                                    if (!t.checkExperiment(f.z.WebNextVibeDescription, 'on'))
                                        return {
                                            caption: (0, n.jsx)(u.A, { id: 'notifications-info.my-vibe-pinned-in-menu', values: r }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-pinned-in-menu' }, { entity: s }),
                                        };
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.entity-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.entity-pinned-in-menu' }, { entity: s, description: o }),
                                    };
                            }
                        });
                    })(),
                    y = (() => {
                        let { formatMessage: e } = (0, d.A)(),
                            { experiments: t } = (0, p.g)();
                        return (0, m.c)((i) => {
                            let { entityVariant: a, values: r, entityTitle: s, entityDescription: o } = i;
                            switch (a) {
                                case _.c.ALBUM:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.album-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.album-unpinned-from-menu' }, { entity: s }),
                                    };
                                case _.c.AUDIOBOOK:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.audiobook-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-unpinned-from-menu' }, { entity: s }),
                                    };
                                case _.c.FAIRY_TALE:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.fairytale-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-unpinned-from-menu' }, { entity: s }),
                                    };
                                case _.c.PODCAST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.podcast-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-unpinned-from-menu' }, { entity: s }),
                                    };
                                case _.c.PLAYLIST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.playlist-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-unpinned-from-menu' }, { entity: s }),
                                    };
                                case _.c.ARTIST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.artist-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.artist-unpinned-from-menu' }, { entity: s }),
                                    };
                                case _.c.VIBE:
                                    if (!t.checkExperiment(f.z.WebNextVibeDescription, 'on'))
                                        return {
                                            caption: (0, n.jsx)(u.A, { id: 'notifications-info.my-vibe-unpinned-from-menu', values: r }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-unpinned-from-menu' }, { entity: s }),
                                        };
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.entity-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.entity-unpinned-from-menu' }, { entity: s, description: o }),
                                    };
                            }
                        });
                    })(),
                    j = (0, r.useMemo)(
                        () =>
                            S
                                ? (0, n.jsx)(v.N, {
                                      className: h().link,
                                      href: S,
                                      title: A,
                                      children: (0, n.jsxs)(c.t, {
                                          className: h().title,
                                          variant: 'span',
                                          type: 'controls',
                                          size: 'm',
                                          lineClamp: 1,
                                          children: ['\xa0', A, '\xa0'],
                                      }),
                                  })
                                : (0, n.jsxs)(c.t, {
                                      className: h().title,
                                      variant: 'span',
                                      type: 'controls',
                                      size: 'm',
                                      lineClamp: 1,
                                      title: A,
                                      children: ['\xa0', A, '\xa0'],
                                  }),
                        [A, S],
                    ),
                    L = (0, r.useMemo)(
                        () => C || (0, n.jsx)(o._, { className: h().image, src: x, size: 100, fit: 'cover', withAvatarReplace: !0, 'aria-hidden': !0 }),
                        [x, C],
                    ),
                    R = (0, r.useMemo)(() => {
                        let e = { entity: j, description: T };
                        return b
                            ? I({ entityVariant: N, values: e, entityTitle: A, entityDescription: T })
                            : y({ entityVariant: N, values: e, entityTitle: A, entityDescription: T });
                    }, [j, T, b, y, N, A, I]);
                return (0, n.jsx)(g.$, {
                    className: (0, a.$)(h().root, { [h().root_withLongText]: N === _.c.AUDIOBOOK }, i),
                    closeToast: t,
                    cover: L,
                    message: (0, n.jsxs)(n.Fragment, {
                        children: [
                            (0, n.jsx)(l.t, { children: (0, n.jsx)('p', { role: 'alert', 'aria-label': R.ariaLabel }) }),
                            (0, n.jsx)(c.t, {
                                className: h().text,
                                variant: 'div',
                                type: 'controls',
                                size: 'm',
                                'data-test-id': s.S7.BASE_NOTIFICATION_PIN_TEXT,
                                'aria-hidden': !0,
                                children: R.caption,
                            }),
                        ],
                    }),
                    coverRadius: E,
                });
            };
        },
        36207: (e, t, i) => {
            'use strict';
            i.d(t, { n: () => s });
            var n = i(88800),
                a = i(50987),
                r = i(24792);
            let s = (e) => {
                let { children: t } = e,
                    { formatMessage: i } = (0, a.A)();
                return (0, n.jsx)(r.m, {
                    placement: 'top',
                    offsetOptions: 8,
                    hoverSettings: { delay: { open: 500, close: 0 } },
                    text: i({ id: 'entity-names.trailer' }),
                    isFocusEnabled: !1,
                    children: t,
                });
            };
        },
        37670: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => r });
            var n = i(53548);
            i(30282);
            var a = i(58390);
            let r = (e) => {
                let t = (0, a.usePathname)(),
                    [i, r] = (0, n.useState)(!1);
                ((0, n.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, n.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !i && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), r(!0));
                    }, [e, i, t]));
            };
        },
        37770: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => c });
            var n = i(88800),
                a = i(65724),
                r = i(17392),
                s = i(1952),
                o = i(9590),
                l = i.n(o);
            let c = (e) => {
                let {
                    isActive: t,
                    className: i,
                    shimmerClassName: o,
                    round: c,
                    'aria-label': d,
                    centered: u,
                    withInfo: m = !0,
                    linesCount: _ = 3,
                    withSubcover: p,
                    radius: f = 'l',
                } = e;
                return (0, n.jsxs)('div', {
                    'aria-label': d,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    className: (0, a.$)(l().root, i),
                    'data-test-id': r.S7.ENTITY_CARD_SHIMMER,
                    children: [
                        p && (0, n.jsx)(s.W, { isActive: t, className: l().subcover, radius: 'l' }),
                        (0, n.jsx)(s.W, { isActive: t, className: (0, a.$)(l().cover, o, { [l().cover_round]: c, [l().cover_withSubcover]: p }), radius: f }),
                        m &&
                            (0, n.jsx)('div', {
                                className: (0, a.$)(l().infoContainer, l()['content_linesCount_'.concat(_)], { [l().infoContainer_centered]: u }),
                                children: (0, n.jsx)(s.W, { isActive: t, className: (0, a.$)(l().title, { [l().title_withSubcover]: p }), radius: 's' }),
                            }),
                    ],
                });
            };
        },
        39525: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 55470));
        },
        47969: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => c });
            var n = i(11558),
                a = i(65840),
                r = i(61013),
                s = i(53548);
            let o = (e) => {
                let { minColumnWidth: t, maxColumnWidth: i, containerWidth: n, totalCount: a, columnGap: r, minColumnCount: s, maxColumnCount: o } = e,
                    l = Math.max(1, Math.floor((n + r) / (t + r))),
                    c = Math.max(s, Math.floor((n + r) / ((i + t) * 0.5 + r)));
                for (let e = s; e <= l; e++) {
                    let a = (n - (e - 1) * r) / e;
                    if (a >= t && a <= i) {
                        c = e;
                        break;
                    }
                }
                return { rowCount: Math.ceil(a / (c = o ? Math.min(c, o) : c)), columnCount: c };
            };
            var l = i(10270);
            let c = (e) => {
                let {
                        count: t,
                        getEstimateRowSize: i,
                        rowGap: c,
                        columnGap: d,
                        minColumnWidth: u,
                        maxColumnWidth: m,
                        minColumnCount: _,
                        maxColumnCount: p,
                        containerRef: f,
                    } = e,
                    { rowCount: v, columnCount: g } = ((e) => {
                        let { containerRef: t, minColumnCount: i, maxColumnWidth: n, minColumnWidth: a, totalCount: l, columnGap: c, maxColumnCount: d } = e,
                            [u, m] = (0, s.useState)({ rowCount: 0, columnCount: 0 }),
                            _ = (0, s.useRef)(null),
                            p = (0, s.useMemo)(
                                () =>
                                    (0, r.A)(
                                        (e) => {
                                            m(
                                                o({
                                                    minColumnWidth: a,
                                                    maxColumnWidth: n,
                                                    containerWidth: e.contentRect.width,
                                                    totalCount: l,
                                                    columnGap: c,
                                                    minColumnCount: i,
                                                    maxColumnCount: d,
                                                }),
                                            );
                                        },
                                        100,
                                        { trailing: !0 },
                                    ),
                                [c, d, n, i, a, l],
                            );
                        return (
                            (0, s.useLayoutEffect)(
                                () => (
                                    _.current && _.current.disconnect(),
                                    (_.current = new ResizeObserver((e) => {
                                        e.forEach(p);
                                    })),
                                    t &&
                                        (m(
                                            o({
                                                minColumnWidth: a,
                                                maxColumnWidth: n,
                                                containerWidth: t.getBoundingClientRect().width,
                                                totalCount: l,
                                                columnGap: c,
                                                minColumnCount: i,
                                                maxColumnCount: d,
                                            }),
                                        ),
                                        _.current.observe(t)),
                                    () => {
                                        var e;
                                        null == (e = _.current) || e.disconnect();
                                    }
                                ),
                                [c, t, p, d, n, i, a, l],
                            ),
                            u
                        );
                    })({ totalCount: t, columnGap: null != d ? d : 0, minColumnCount: _, maxColumnWidth: m, minColumnWidth: u, maxColumnCount: p, containerRef: f }),
                    { virtualizer: x, resizeObserver: h } = (0, l.r)({ count: v, getEstimateSize: i, gap: c, containerRef: f, useVirtualizerMeasurement: !1 }),
                    A = (0, n.A)(
                        Array.from({ length: t }, (e, t) => t),
                        g,
                    ),
                    T = (0, a.L)(() => {
                        var e, t;
                        if (!x.range) return null;
                        let i = null == (e = A[x.range.startIndex]) ? void 0 : e.at(0),
                            n = null == (t = A[x.range.endIndex]) ? void 0 : t.at(-1);
                        return void 0 !== i && void 0 !== n ? { startIndex: i, endIndex: n } : null;
                    });
                return { virtualizer: x, rowResizeObserver: h, indices: A, columnCount: g, visibleRange: T };
            };
        },
        48427: (e, t, i) => {
            'use strict';
            i.d(t, { g: () => ee });
            var n = i(88800),
                a = i(84961),
                r = i(50987),
                s = i(80822),
                o = i(31266),
                l = i(94394),
                c = i(17392),
                d = i(18755),
                u = i(19696),
                m = i(42551),
                _ = i(96706),
                p = i(53548),
                f = i(19388),
                v = i(29595),
                g = i(74965),
                x = i(72288),
                h = i(66943),
                A = i(15757),
                T = i(12737),
                N = i(24767),
                S = i(59304),
                C = i(81877),
                E = i(85074),
                b = i.n(E);
            let I = (e) => {
                let { coverUri: t, title: i, isDisliked: a, closeToast: s } = e,
                    { formatMessage: o } = (0, r.A)(),
                    l = o(a ? { id: 'notifications-info.artist-unavailable-in-recommendations' } : { id: 'notifications-info.artist-available-in-recommendations' });
                return (0, n.jsx)(S.$, {
                    closeToast: s,
                    message: (0, n.jsxs)('div', {
                        className: b().message,
                        children: [
                            (0, n.jsx)(T.t, { children: (0, n.jsx)('p', { role: 'alert', 'aria-label': l }) }),
                            (0, n.jsx)(A.t, {
                                className: b().cover,
                                radius: 'round',
                                children: (0, n.jsx)(C.B, { className: b().image, src: t, alt: i, size: 100, fit: 'cover', withAvatarReplace: !0 }),
                            }),
                            (0, n.jsx)(N.t, { className: b().text, variant: 'div', type: 'controls', size: 'm', 'aria-hidden': !0, children: l }),
                        ],
                    }),
                });
            };
            var y = i(64207),
                j = i(77455),
                L = i(48749),
                R = i(22505),
                k = i(64284),
                P = i(98427),
                O = i(9618),
                D = i(95210),
                B = i(47964),
                M = i(46936),
                w = i(97956),
                Y = i(98953),
                z = i(32721),
                U = i(18130),
                W = i(56117),
                F = i(93091),
                G = i(27817),
                K = i(74064),
                X = i(81066),
                H = i(64546),
                V = i(7600),
                $ = i(18593),
                J = i(5407),
                q = i(84384),
                Q = i(15425);
            let Z = (0, a.PA)((e) => {
                    let { artist: t } = e,
                        { trailer: i } = (0, x.g)(),
                        { shouldShowBuySubscriptionModal: a, showBuySubscriptionModal: r } = (0, O.q)(),
                        o = (0, J.P)(),
                        l = (0, V.S)(),
                        { utmLink: c } = (0, q.f)({ blockId: k.U.ARTIST, contextType: $.K.Artist, contextId: null == t ? void 0 : t.id }),
                        u = (0, d.c)(() => {
                            if (!o()) {
                                if (a) return void r();
                                (null == t ? void 0 : t.id) && (i.setUtmLink(c), i.openArtistTrailer(t.id), l({ to: s.AppScreen.TrailerScreen }));
                            }
                        });
                    return (0, n.jsx)(Q.N, { onClick: u });
                }),
                ee = (0, a.PA)((e) => {
                    var t, i, a;
                    let { artist: A, onOpenChange: T, open: N, ...S } = e,
                        { shouldShowBuySubscriptionModal: C, showBuySubscriptionModal: E } = (0, O.q)(),
                        {
                            settings: { isMobile: b },
                            modals: { artistAboutModal: V },
                            user: $,
                            experiments: J,
                        } = (0, x.g)(),
                        q = (0, j.A)(A),
                        Q = (0, y.K)(A),
                        ee = ((e) => {
                            let { user: t } = (0, x.g)(),
                                { notify: i } = (0, g.l)(),
                                [a, s] = (0, p.useState)(!1),
                                { formatMessage: o } = (0, r.A)();
                            return (0, d.c)(async () => {
                                if (!e) return;
                                if (!t.isAuthorized)
                                    return void i((0, n.jsx)(h.h, { error: o({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: v.u.ERROR });
                                if (a) return;
                                let r = { ...(0, _.HO)(e), isDisliked: !e.isDisliked };
                                s(!0);
                                let l = await e.toggleDislike();
                                (s(!1),
                                    l === f.f.OK
                                        ? i((0, n.jsx)(I, { coverUri: r.coverUri, title: r.name, isDisliked: r.isDisliked }), { containerId: v.u.INFO })
                                        : i((0, n.jsx)(h.h, { error: o({ id: 'error-messages.error-during-action' }) }), { containerId: v.u.ERROR }));
                            });
                        })(A),
                        et = ''.concat(k.U.ARTIST, '-').concat(null == A ? void 0 : A.id),
                        { formatMessage: ei } = (0, r.A)(),
                        { shareLink: en, pathname: ea } = (0, U.b)('/artist/:artistId', { params: { artistId: null != (i = null == A ? void 0 : A.id) ? i : '' } }),
                        er = (0, L.A)({ entityVariant: M.D.ARTIST, urlParams: { id: null == A ? void 0 : A.id } }),
                        { isPlaying: es, togglePlay: eo } = (0, B.B)({
                            seeds: null != (a = null == A ? void 0 : A.seeds) ? a : [],
                            pageIdForFrom: P.b.RADIO,
                            blockIdForFrom: et,
                            parentContextId: null == A ? void 0 : A.id,
                        }),
                        el = ei((null == A ? void 0 : A.isComposer) ? { id: 'artist.about-composer' } : { id: 'artist.about-artist' }),
                        ec = (0, d.c)(() => {
                            if (C && $.isAuthorized) return void E();
                            es || eo();
                        }),
                        ed = (0, d.c)(() => {
                            V.open(null == A ? void 0 : A.id);
                        });
                    (0, D.N)(N);
                    let eu = { variant: Y.Y.ARTIST, id: null == A ? void 0 : A.id, title: null == A ? void 0 : A.name, path: ea },
                        em = J.checkExperiment(w.z.WebEditorsFeatures, 'on'),
                        e_ = null == A || null == (t = A.trailer) ? void 0 : t.isAvailable,
                        ep = J.checkExperiment(w.z.WebNextArtistInfo, 'on'),
                        ef = !J.checkExperiment(w.z.WebNextProductWithoutRecommendation, 'on');
                    return (0, n.jsxs)(m.W1, {
                        isMobile: b,
                        offsetOptions: 10,
                        open: N,
                        onOpenChange: T,
                        ariaLabel: ei({ id: 'interface-actions.context-menu' }),
                        containerDataTestId: c.Kq.artist.ARTIST_CONTEXT_MENU,
                        ...S,
                        children: [
                            em && (0, n.jsx)(H.WithOffline, { fallback: (0, n.jsx)(R.d, { entityVariant: M.D.ARTIST, adminUrl: er }) }),
                            !b && (0, n.jsx)(H.WithOffline, { fallback: (0, n.jsx)(G.L, { onClick: q, isPinned: null == A ? void 0 : A.isPinned }) }),
                            (0, n.jsx)(H.WithOffline, {
                                fallback: (0, n.jsx)(F.T, {
                                    onClick: Q,
                                    isLiked: null == A ? void 0 : A.isLiked,
                                    disabled: !$.isAuthorized || !(null == A ? void 0 : A.isAvailable),
                                }),
                            }),
                            e_ &&
                                (0, n.jsx)(H.WithOffline, {
                                    fallback: (0, n.jsx)(o.F, {
                                        blockType: s.EntityTypes.Menu,
                                        blockId: s.EntityTypes.Menu,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, n.jsx)(l.B, {
                                            objectType: s.DomainObjectType.Artist,
                                            objectId: null == A ? void 0 : A.id,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, n.jsx)(Z, { artist: A }),
                                        }),
                                    }),
                                }),
                            ef &&
                                (0, n.jsx)(H.WithOffline, {
                                    fallback: (0, n.jsx)(X.C, { onClick: ec, disabled: !(null == A ? void 0 : A.isAvailable), variant: z.I.ARTIST, onOpenMenuChange: T }),
                                }),
                            (0, n.jsx)(K.H, { disabled: !A, shareLink: en, entityMeta: eu }),
                            ep &&
                                (0, n.jsx)(H.WithOffline, {
                                    fallback: (0, n.jsx)(m.Dr, {
                                        onClick: ed,
                                        icon: (0, n.jsx)(u.t, { variant: 'info', size: 'xxs' }),
                                        'data-test-id': c.Kq.artist.ARTIST_CONTEXT_MENU_ABOUT_ARTIST_BUTTON,
                                        children: el,
                                    }),
                                }),
                            (0, n.jsx)(H.WithOffline, {
                                fallback: (0, n.jsx)(W.D, {
                                    onClick: ee,
                                    isDisliked: null == A ? void 0 : A.isDisliked,
                                    disabled: !(null == A ? void 0 : A.isAvailable),
                                }),
                            }),
                        ],
                    });
                });
        },
        51072: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => r });
            var n = i(4182),
                a = i(3150);
            let r = (e, t, i) => {
                switch (e) {
                    case a.j.YANDEX:
                        if (t === n.r.RU || t === n.r.KZ || t === n.r.KG) return 'https://ya.ru';
                        return;
                    case a.j.YANDEX_PROJECTS:
                        if (t === n.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                    case a.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                    case a.j.COPYRIGHT_HOLDER:
                        if (t === n.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(i);
                    case a.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(i);
                    case a.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case a.j.HELP:
                        if (t === n.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(i);
                    case a.j.PRIVACY_POLICY:
                        if (t === n.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(i);
                    case a.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === n.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case a.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === n.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case a.j.PAYWALL_CASHBACK_TERMS:
                        if (t === n.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case a.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case a.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(t, '/support/plus');
                }
            };
        },
        51516: (e) => {
            e.exports = { root: 'VirtualGridRow_root___UfbI' };
        },
        53360: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => c });
            var n = i(88800),
                a = i(65724),
                r = i(84961),
                s = i(53548),
                o = i(51516),
                l = i.n(o);
            let c = (0, r.PA)((e) => {
                let { indices: t, virtualItem: i, renderItemByIndex: r, columnClassName: o, className: c, resizeObserver: d, scrollMargin: u } = e,
                    m = (0, s.useRef)(null),
                    _ = t[i.index],
                    p = { '--virtual-grid-row-vertical-offset': ''.concat(i.start - u, 'px') };
                return (
                    (0, s.useEffect)(() => {
                        let e = m.current;
                        if (e)
                            return (
                                null == d || d.observe(e),
                                () => {
                                    null == d || d.unobserve(e);
                                }
                            );
                    }, [d]),
                    (0, n.jsx)('div', {
                        'data-index': i.index,
                        ref: m,
                        style: p,
                        className: (0, a.$)(l().root, c),
                        children: null == _ ? void 0 : _.map((e, t) => (0, n.jsx)('div', { className: o, children: r(e, i.index, t) }, ''.concat(i.key, '_').concat(e))),
                    })
                );
            });
        },
        54099: (e) => {
            e.exports = {
                root: 'GenreArtistsPage_root__PgtIz',
                container: 'GenreArtistsPage_container__NruTu',
                shimmerTitle: 'GenreArtistsPage_shimmerTitle__K2uY9',
                footer: 'GenreArtistsPage_footer__fYaCO',
            };
        },
        54243: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => o });
            var n = i(88800),
                a = i(4370),
                r = i(15077),
                s = i(42729);
            let o = (e) => {
                let { artist: t, closeToast: i } = e;
                return (0, n.jsx)(s.O, {
                    closeToast: i,
                    entityVariant: r.c.ARTIST,
                    entityUrl: t.url,
                    collectionUrl: a.Z.collectionArtists.href,
                    coverUri: t.coverUri,
                    entityTitle: t.name,
                    isLiked: t.isLiked,
                });
            };
        },
        54320: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => d });
            var n = i(88800),
                a = i(53548),
                r = i(18755),
                s = i(9492),
                o = i(29595),
                l = i(74965),
                c = i(74773);
            let d = (e, t) => {
                let { notify: i, dismiss: d } = (0, l.l)(),
                    u = (0, a.useRef)(void 0),
                    m = (0, r.c)(() => {
                        var i;
                        (d({ notificationId: u.current }), (u.current = 0));
                        let n = [...(null != (i = e.lastRejectedPagesList) ? i : [])].reverse().filter((t) => {
                            var i;
                            return (null == (i = e.pageStates) ? void 0 : i[t]) === c.G.REJECT;
                        });
                        (e.resetRejectedPagesState(),
                            n.forEach((e) => {
                                t(e);
                            }));
                    });
                (0, a.useEffect)(() => {
                    e.rejectedPagesCount > 0 && !u.current && (u.current = i((0, n.jsx)(s.L, { reloadBlocks: m }), { containerId: o.u.ERROR, autoClose: !1 }));
                }, [d, m, i, e.rejectedPagesCount]);
            };
        },
        55470: (e, t, i) => {
            'use strict';
            (i.r(t), i.d(t, { default: () => J }));
            var n = i(88800),
                a = i(53548),
                r = i(58390),
                s = i(84961),
                o = i(50987),
                l = i(80822),
                c = i(94394),
                d = i(37848),
                u = i(31266),
                m = i(17392),
                _ = i(18755),
                p = i(72113),
                f = i(97674),
                v = i(14847),
                g = i(21256),
                x = i(69630),
                h = i(21576),
                A = i(64284),
                T = i(98427),
                N = i(46422),
                S = i(44230),
                C = i(37670),
                E = i(34961),
                b = i(53892),
                I = i(54320),
                y = i(98904),
                j = i(60266),
                L = i(93317),
                R = i(37770),
                k = i(25354),
                P = i(30144),
                O = i(72288),
                D = i(324),
                B = i(46511),
                M = i(13012),
                w = i(57297),
                Y = i(2218),
                z = i(77863),
                U = i(45383),
                W = i(40883);
            async function F(e, t) {
                let { locale: i, fullUrl: n, url: a, tld: r, host: s } = t,
                    o = await (0, B.W)(i),
                    l = e.title.fullTitle,
                    c = o({ id: 'metadata.genre-title' }, { genreTitle: l }),
                    d = 'artists' in e ? e.artists : void 0,
                    u = (0, W.f)({ genreTitle: l, artists: d, messageFormatter: o }),
                    m = new URL(''.concat('', '/meta/og-image.png'), 'https://'.concat(s)).href;
                return {
                    title: c,
                    description: u,
                    openGraph: (0, w.i)({
                        ogTitle: (0, M.N)(l),
                        ogDescription: u,
                        fullUrl: null != n ? n : '',
                        locale: i,
                        siteName: o({ id: 'metadata.yandex-music' }),
                        ogImage: m,
                    }),
                    twitter: (0, Y.H)({ cardType: z.W.APP, title: c, url: null != a ? a : '', appName: o({ id: 'metadata.yandex-music' }) }),
                    appLinks: (0, D.X)({
                        additional: { tld: r, url: null != a ? a : '', fullUrl: null != n ? n : '', host: s },
                        appName: o({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, U.S)('/genre/:metatagId/artists', t.tld, { params: { metatagId: e.id } }),
                };
            }
            var G = i(59918),
                K = i(54099),
                X = i.n(K);
            let H = (0, s.PA)((e) => {
                let { metatagId: t, preloadedMeta: i } = e,
                    { artistsSubpage: s } = (0, E.s)(b.n.GENRE),
                    { formatMessage: D } = (0, o.A)(),
                    { contentScrollRef: B, setContentScrollRef: M } = (0, S.g)(),
                    w = (0, N.W)(),
                    Y = (0, _.c)(() => k.tA),
                    z = (0, _.c)(() => (s.isShimmerVisible ? k.xi : s.totalCount)),
                    U = (0, a.useCallback)(
                        (e) => {
                            t && s.getData({ metatagId: t, page: e, pageSize: k.cM });
                        },
                        [s, t],
                    ),
                    W = ((e) => {
                        let { pageSize: t, callback: i } = e;
                        return (0, _.c)((e, n) => {
                            if (!i) return;
                            let a = Math.floor((e.startIndex * n) / t),
                                r = Math.ceil((e.endIndex * n) / t);
                            for (let e = a; e <= r; e++) i(e);
                        });
                    })({ pageSize: k.cM, callback: U });
                (0, I.X)(s.pagesLoader, U);
                let K = (0, a.useCallback)(
                    (e, t, i) => {
                        let a = s.items[e],
                            r = D({ id: 'loading-messages.entity-is-loading' }, { entityName: D({ id: 'entity-names.artist' }) });
                        return a
                            ? (0, n.jsx)(
                                  c.B,
                                  {
                                      objectType: l.DomainObjectType.Artist,
                                      objectId: a.id,
                                      objectPosX: i + 1,
                                      objectPosY: t + 1,
                                      children: (0, n.jsx)(g.a, { playbackBlockId: '', artist: a, contentLinesCount: 3 }),
                                  },
                                  a.id,
                              )
                            : (0, n.jsx)(R.V, { 'aria-label': r, round: !0, centered: !0 });
                    },
                    [s, D],
                );
                return ((0, a.useEffect)(
                    () => () => {
                        s.reset();
                    },
                    [s],
                ),
                s.isNotFound && (0, r.notFound)(),
                (0, C.J)(s.isResolved),
                ((e) => {
                    let { fullscreenVideoPlayer: t } = (0, O.g)(),
                        i = null == e ? void 0 : e.fullTitle,
                        n = null == e ? void 0 : e.isResolved,
                        r = null == e ? void 0 : e.pagesLoader.isInitialRequestRejected,
                        s = (0, a.useCallback)(
                            (t) =>
                                r
                                    ? {}
                                    : e && n && i
                                      ? F(
                                            ((e) => {
                                                var t, i, n;
                                                return {
                                                    id: '',
                                                    title: { title: '', fullTitle: e.fullTitle || '' },
                                                    artists: e.items.map((e) => ({ artist: (0, G.N)(e), popularTracks: [] })),
                                                    pager: {
                                                        page: (null == (t = e.pagesLoader.pager) ? void 0 : t.page) || 0,
                                                        perPage: (null == (i = e.pagesLoader.pager) ? void 0 : i.perPage) || 0,
                                                        total: (null == (n = e.pagesLoader.pager) ? void 0 : n.total) || 0,
                                                    },
                                                };
                                            })(e),
                                            t,
                                        )
                                      : void 0,
                            [e, i, n, r],
                        );
                    (0, P.C)(t.modal.isOpened ? null : s);
                })(s),
                t && s.isNeededToLoad && (0, a.use)(s.getData({ preloadedMeta: i, metatagId: t, page: 0, pageSize: k.cM })),
                s.isSomethingWrong)
                    ? (0, n.jsx)(v.SomethingWentWrong, {})
                    : (0, n.jsx)(d.a, {
                          shouldTrackIncomingDeeplink: !0,
                          pageId: l.AppScreen.GenreArtists,
                          mainObjectType: l.DomainObjectType.MetaTag,
                          mainObjectId: t,
                          pageIdForFrom: T.b.GENRE_ARTISTS,
                          children: (0, n.jsx)(x.h, {
                              scrollElement: B,
                              outerTitle: s.fullTitle,
                              children: (0, n.jsxs)('div', {
                                  className: X().root,
                                  'data-test-id': m.Xk.genre.GENRE_ARTISTS_PAGE,
                                  children: [
                                      (0, n.jsx)(L.Y, {
                                          variant: L.V.TEXT,
                                          withForwardControl: !1,
                                          withBackwardControl: w.canBack,
                                          children: (0, n.jsx)(f.t, { variant: 'h2', weight: 'bold', size: 'xl', lineClamp: 1, children: s.fullTitle }),
                                      }),
                                      (0, n.jsxs)(p.N, {
                                          ref: M,
                                          className: X().root,
                                          containerClassName: X().container,
                                          children: [
                                              (0, n.jsx)(u.F, {
                                                  blockId: A.U.ARTISTS,
                                                  blockType: A.U.ARTISTS,
                                                  blockPosX: 1,
                                                  blockPosY: 1,
                                                  objectsCount: s.totalCount,
                                                  children: (0, n.jsx)(h.Q, {
                                                      maxColumnCount: k.I7,
                                                      count: z(),
                                                      rowGap: k.fZ,
                                                      columnGap: k.vX,
                                                      getEstimateRowSize: Y,
                                                      minColumnWidth: k.K$,
                                                      maxColumnWidth: k.El,
                                                      onChangeRange: W,
                                                      renderItemByIndex: K,
                                                  }),
                                              }),
                                              (0, n.jsx)(j.A, { children: (0, n.jsx)(y.w, { className: X().footer }) }),
                                          ],
                                      }),
                                  ],
                              }),
                          }),
                      });
            });
            var V = i(1952);
            let $ = () => {
                    let e = (0, N.W)(),
                        { contentScrollRef: t, setContentScrollRef: i } = (0, S.g)(),
                        { formatMessage: a } = (0, o.A)(),
                        r = a({ id: 'loading-messages.entity-is-loading' }, { entityName: a({ id: 'entity-names.artist' }) }),
                        s = (0, _.c)(() => (0, n.jsx)(R.V, { 'aria-label': r, round: !0, centered: !0 })),
                        l = (0, _.c)(() => k.tA),
                        c = (0, _.c)(() => void 0);
                    return (0, n.jsx)(x.h, {
                        scrollElement: t,
                        children: (0, n.jsxs)('div', {
                            className: X().root,
                            children: [
                                (0, n.jsx)(L.Y, {
                                    variant: L.V.TEXT,
                                    withForwardControl: !1,
                                    withBackwardControl: e.canBack,
                                    children: (0, n.jsx)(V.W, { className: X().shimmerTitle, radius: 'l' }),
                                }),
                                (0, n.jsx)(p.N, {
                                    ref: i,
                                    className: X().root,
                                    containerClassName: X().container,
                                    children: (0, n.jsx)(h.Q, {
                                        maxColumnCount: k.I7,
                                        count: k.xi,
                                        rowGap: k.fZ,
                                        columnGap: k.vX,
                                        getEstimateRowSize: l,
                                        minColumnWidth: k.K$,
                                        maxColumnWidth: k.El,
                                        onChangeRange: c,
                                        renderItemByIndex: s,
                                    }),
                                }),
                            ],
                        }),
                    });
                },
                J = () => {
                    let e = (0, r.useSearchParams)().get('metatagId');
                    return (e || (0, r.notFound)(), (0, n.jsx)(a.Suspense, { fallback: (0, n.jsx)($, {}), children: (0, n.jsx)(H, { metatagId: e }) }));
                };
        },
        56018: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => a });
            let n = new Set(Object.values(i(6801).M)),
                a = (e) => 'string' == typeof e && n.has(e);
        },
        56117: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => d });
            var n = i(88800),
                a = i(84961),
                r = i(74648),
                s = i(17392),
                o = i(19696),
                l = i(42551),
                c = i(72288);
            let d = (0, a.PA)((e) => {
                let { isDisliked: t, onClick: i, disabled: a, className: d } = e,
                    { user: u } = (0, c.g)();
                return (0, n.jsx)(l.Dr, {
                    onClick: i,
                    className: d,
                    icon: (0, n.jsx)(o.t, { variant: t ? 'disliked' : 'dislike', size: 'xxs' }),
                    role: 'menuitemcheckbox',
                    'aria-checked': t,
                    disabled: a || !u.isAuthorized,
                    'data-test-id': s.S7.CONTEXT_MENU_DISLIKE_BUTTON,
                    children: (0, n.jsx)(r.A, { id: 'interface-actions.do-not-like' }),
                });
            });
        },
        56446: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => u });
            var n = i(88800),
                a = i(53548),
                r = i(50987),
                s = i(17392),
                o = i(31006),
                l = i(19696),
                c = i(39318);
            let d = (e) => {
                    let {
                            variant: t,
                            withRipple: i,
                            size: a,
                            radius: d,
                            iconSize: u,
                            disabled: m,
                            onClick: _,
                            iconClassName: p,
                            className: f,
                            forwardRef: v,
                            style: g,
                            children: x,
                        } = e,
                        { formatMessage: h } = (0, r.A)(),
                        A = h({ id: 'trailer.button-aria-label' });
                    return (0, n.jsx)(o.t, {
                        className: f,
                        color: 'secondary',
                        radius: d,
                        size: a,
                        variant: t,
                        withRipple: i,
                        flexIcon: !0,
                        'aria-label': A,
                        onClick: _,
                        ref: v,
                        icon: (0, n.jsx)(l.t, { variant: 'trailer', size: u, className: p }),
                        disabled: m,
                        'data-intersection-property-id': c.N,
                        style: g,
                        'data-test-id': s.S7.TRAILER_BUTTON,
                        children: x,
                    });
                },
                u = (0, a.forwardRef)((e, t) => (0, n.jsx)(d, { forwardRef: t, ...e }));
        },
        56862: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => f });
            var n = i(88800),
                a = i(65724),
                r = i(84961),
                s = i(53548),
                o = i(50987),
                l = i(17392),
                c = i(10889),
                d = i(31006),
                u = i(19696),
                m = i(72288),
                _ = i(27262),
                p = i.n(_);
            let f = (0, r.PA)((e) => {
                let { isPinned: t, onClick: i, className: r, size: _ = 's', iconSize: f = 'xxs', withScaleAnimation: v = !0, withRipple: g, isDisabled: x } = e,
                    { user: h } = (0, m.g)(),
                    { formatMessage: A } = (0, o.A)(),
                    { scaleAnimation: T, unscaleAnimation: N, handleAnimationEnd: S, handleClick: C } = (0, c.C)({ shouldStartFromUnscale: t, onClick: i, isEnabled: v }),
                    E = t ? 'pin_filled' : 'pin',
                    b = (0, s.useMemo)(() => (t ? A({ id: 'interface-actions.unpin' }) : A({ id: 'interface-actions.pin' })), [A, t]);
                return (0, n.jsx)(d.t, {
                    className: (0, a.$)(p().root, { [p().animation_scaled]: T, [p().animation_unscaled]: N }, r),
                    onAnimationEnd: S,
                    variant: 'default',
                    color: 'secondary',
                    onClick: C,
                    'aria-label': b,
                    'aria-pressed': t,
                    size: _,
                    withRipple: g,
                    radius: 'round',
                    disabled: x || !h.isAuthorized,
                    icon: (0, n.jsx)(u.t, { className: p().icon, variant: E, size: f }),
                    'data-test-id': l.S7.PIN_BUTTON,
                });
            });
        },
        57934: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => p });
            var n = i(53548),
                a = i(80822),
                r = i(78299),
                s = i(97342),
                o = i(98708),
                l = i(64179),
                c = i(21646),
                d = i(58779),
                u = i(98427);
            let m = {
                    [u.b.HOME]: a.LandingBlockPageID.MainScreen,
                    [u.b.SIDEBAR]: a.LandingBlockPageID.Sidebar,
                    [u.b.NON_MUSIC]: a.LandingBlockPageID.NonmusicLandingScreen,
                    [u.b.OWN_COLLECTION]: a.LandingBlockPageID.CollectionLandingScreen,
                    [u.b.LANDING]: a.LandingBlockPageID.DynamicScreen,
                    [u.b.OWN_ARTISTS]: a.LandingBlockPageID.CollectionArtistsScreen,
                    [u.b.SEARCH]: a.LandingBlockPageID.SearchScreen,
                    [u.b.ARTIST]: a.LandingBlockPageID.ArtistScreen,
                    [u.b.CONCERTS]: a.LandingBlockPageID.ConcertsLandingScreen,
                    [u.b.CONCERT]: a.LandingBlockPageID.ConcertScreen,
                    [u.b.CONCERT_LOCATION_SELECTOR]: a.LandingBlockPageID.ConcertLocationSelector,
                    [u.b.ALBUM]: a.LandingBlockPageID.AlbumScreen,
                    [u.b.PLAYLIST]: a.LandingBlockPageID.PlaylistScreen,
                    [u.b.PROMOLANDING_ALBUM]: a.LandingBlockPageID.PromolandingAlbumScreen,
                    [u.b.WAVE_LANDING_SCREEN]: a.LandingBlockPageID.WaveLandingScreen,
                    [u.b.FACT_SCREEN]: a.LandingBlockPageID.FactScreen,
                    [u.b.LUMEN_FACT_SCREEN]: a.LandingBlockPageID.LumenFactScreen,
                    [u.b.COLLECTION_VIBE_ROOMS]: a.LandingBlockPageID.MultivibeScreen,
                    [u.b.MULTIVIBE_SENDING_INVITATION_SCREEN]: a.LandingBlockPageID.MultivibeSendingInvitationScreen,
                    [u.b.MULTIVIBE_ACTION_SCREEN]: a.LandingBlockPageID.MultivibeActionScreen,
                    [u.b.MULTIVIBE_LIMIT_SCREEN]: a.LandingBlockPageID.MultivibeLimitScreen,
                    [u.b.MULTIVIBE_UNIFIED_SCREEN]: a.LandingBlockPageID.MultivibeUnifiedScreen,
                },
                _ = [u.b.HOME, u.b.OWN_COLLECTION, u.b.LANDING, u.b.SEARCH],
                p = (0, d.n)({ event: 'LandingBlock.Navigated/Screen.Navigated', kind: 'hook', requiredScopes: ['screen'] }, () => {
                    var e;
                    let t = null == (e = (0, o.s)()) ? void 0 : e.evgenInstance,
                        { hash: i } = (0, l.g)(),
                        { screen: d, block: u, object: p, tab: f } = (0, c.j)(),
                        v = null == d ? void 0 : d.pageIdForFrom,
                        g = null == d ? void 0 : d.pageId,
                        { tabId: x, tabPos: h, isTabSelectedByDefault: A } = null != f ? f : {},
                        { blockId: T, blockType: N, blockPosX: S, blockPosY: C, objectsCount: E } = null != u ? u : {},
                        { objectType: b, objectId: I, objectPosX: y, objectPosY: j } = null != p ? p : {},
                        L = null == d ? void 0 : d.skeletonId;
                    return (0, n.useCallback)(
                        (e, n) => {
                            if (t && void 0 !== i && v)
                                if (_.some((e) => e === v)) {
                                    if (void 0 === N || void 0 === T || void 0 === b || void 0 === I) return;
                                    let e = m[v];
                                    if (!e) return;
                                    let n = {
                                        hash: i,
                                        pageId: e,
                                        tabId: x,
                                        tabPos: h,
                                        entityType: N,
                                        entityId: T,
                                        entityPosX: S,
                                        entityPosY: C,
                                        isTabSelectedByDefault: A,
                                        objectsCount: E,
                                        objectType: b,
                                        objectId: I,
                                        objectPosX: y,
                                        objectPosY: j,
                                        from: e,
                                        to: a.AppScreen.TrailerScreen,
                                    };
                                    if ((L && (n.skeletonId = L), Object.values(n).some((e) => void 0 === e))) return;
                                    (0, r.QS)(t, n);
                                } else {
                                    if (!g) return;
                                    let r = { hash: i, pageId: g, mainObjectType: e, mainObjectId: n, from: g, to: a.AppScreen.TrailerScreen };
                                    if (Object.values(r).some((e) => void 0 === e)) return;
                                    (0, s.Mu)(t, r);
                                }
                        },
                        [T, S, C, N, i, A, t, I, y, j, b, E, v, g, L, x, h],
                    );
                });
        },
        59918: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => r });
            var n = i(41039),
                a = i(29201);
            let r = (e) => {
                var t, i, r, s, o;
                return e
                    ? {
                          id: e.id,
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
                                            disclaimers: (0, a.H)(e.disclaimers),
                                        };
                                    })) || [],
                          name: e.name,
                          cover: { uri: e.coverUri || '', type: n.Q.PIC, prefix: '', custom: !1 },
                          ogImage: '',
                          derivedColors: { accent: '', average: e.averageColor || '', miniPlayer: '', waveText: '' },
                          available: e.isAvailable,
                          disclaimers: (0, a.H)(e.disclaimers),
                          counts: {
                              directAlbums: (null == (i = e.counts) ? void 0 : i.albums) || 0,
                              alsoAlbums: (null == (r = e.counts) ? void 0 : r.compilations) || 0,
                              tracks: (null == (s = e.counts) ? void 0 : s.tracks) || 0,
                              alsoTracks: 0,
                          },
                          trailer: { available: !!(null == (o = e.trailer) ? void 0 : o.isAvailable) },
                          hasPromotions: !1,
                          genres: [],
                          links: [],
                          ticketsAvailable: !1,
                          ratings: { week: 0, month: 0, day: 0 },
                          composer: e.isComposer || !1,
                          various: e.various || !1,
                      }
                    : {
                          id: '',
                          name: '',
                          various: !1,
                          composer: !1,
                          decomposed: [],
                          ogImage: '',
                          hasPromotions: !1,
                          genres: [],
                          ticketsAvailable: !1,
                          links: [],
                          ratings: { week: 0, month: 0, day: 0 },
                          counts: { directAlbums: 0, alsoAlbums: 0, tracks: 0, alsoTracks: 0 },
                          available: !1,
                          disclaimers: [],
                      };
            };
        },
        60266: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => s });
            var n = i(88800);
            i(30282);
            var a = i(11006),
                r = i.n(a);
            let s = (e) => {
                let { children: t } = e;
                return (0, n.jsx)('footer', { className: r().empty });
            };
        },
        62293: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => a });
            var n = i(97956);
            let a = (e) => {
                let { checkExperiment: t, getDisclaimerContent: i, getExplicitContent: a, userRegion: r } = e;
                return 'ru' === r && t(n.z.WebNextFooterDisclaimer, 'on') ? i() : a();
            };
        },
        64207: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => _ });
            var n = i(88800),
                a = i(96706),
                r = i(53548),
                s = i(50987),
                o = i(19388),
                l = i(29595),
                c = i(74965),
                d = i(72288),
                u = i(66943),
                m = i(54243);
            let _ = (e) => {
                let { user: t } = (0, d.g)(),
                    { notify: i } = (0, c.l)(),
                    [_, p] = (0, r.useState)(!1),
                    { formatMessage: f } = (0, s.A)();
                return (0, r.useCallback)(async () => {
                    if (!e) return;
                    if (!t.isAuthorized) return void i((0, n.jsx)(u.h, { error: f({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (_) return;
                    let r = { ...(0, a.HO)(e), isLiked: !e.isLiked };
                    p(!0);
                    let s = await e.toggleLike();
                    (p(!1),
                        s === o.f.OK
                            ? i((0, n.jsx)(m.T, { artist: r }), { containerId: l.u.INFO })
                            : i((0, n.jsx)(u.h, { error: f({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [e, t.isAuthorized, _, f, i]);
            };
        },
        64247: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => s });
            var n = i(88800),
                a = i(15077),
                r = i(33719);
            let s = (e) => {
                let { artist: t, closeToast: i } = e;
                return (0, n.jsx)(r.k, {
                    closeToast: i,
                    entityVariant: a.c.ARTIST,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    entityTitle: t.name,
                    isPinned: t.isPinned,
                    radius: 'round',
                });
            };
        },
        69630: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => u });
            var n = i(88800),
                a = i(61013),
                r = i(84961),
                s = i(53548),
                o = i(5332),
                l = i(72288),
                c = i(63807);
            let d = (e) => {
                    let { element: t, scrollTop: i, isMobile: n } = e,
                        a = 0.6 * t.clientHeight;
                    return i + (n ? 60 : 76) >= t.offsetTop + a;
                },
                u = (0, r.PA)((e) => {
                    let { children: t, scrollElement: i, outerTitle: r = '', headerElement: u, headerThreshold: m, shouldHideHeader: _ } = e,
                        [p, f] = (0, s.useState)(r),
                        [v, g] = (0, s.useState)(null),
                        [x, h] = (0, s.useState)(null),
                        [A, T] = (0, s.useState)(null),
                        [N, S] = (0, s.useState)(!1),
                        [C, E] = (0, s.useState)(!1),
                        [b, I] = (0, s.useState)(!1),
                        [y, j] = (0, s.useState)(!1),
                        {
                            settings: { isMobile: L },
                        } = (0, l.g)();
                    (0, s.useLayoutEffect)(() => {
                        f(r);
                    }, [r]);
                    let R = (0, s.useCallback)(() => {
                        let e = null != m ? m : 10,
                            t = u ? Number(u.offsetTop) - e : e;
                        t < 0 && (t = 0);
                        let n = (e) => {
                            (I(e > t),
                                _ && j(e > 30),
                                (null == v ? void 0 : v.current) && S(d({ element: null == v ? void 0 : v.current, scrollTop: e, isMobile: L })),
                                (null == x ? void 0 : x.current) && E(d({ element: null == x ? void 0 : x.current, scrollTop: e, isMobile: L })));
                        };
                        L ? n(window.scrollY) : i && n(i.scrollTop);
                    }, [m, u, L, _, v, x, i]);
                    (0, s.useEffect)(() => {
                        L ? 0 === window.scrollY && I(!1) : (i && 0 !== i.scrollTop) || I(!1);
                    }, [i, null == i ? void 0 : i.scrollTop, L]);
                    let k = (0, s.useMemo)(() => (L ? { onScroll: (0, a.A)(R, 200) } : { onScroll: (0, a.A)(R, 200), elementRef: i }), [R, i, L]);
                    (0, o.L)(k);
                    let P = (0, s.useMemo)(
                        () => ({
                            title: p,
                            setTitle: f,
                            titleElement: v,
                            scrollElement: L ? null : i,
                            setTitleElement: g,
                            childElement: x,
                            setChildElement: h,
                            child: A,
                            setChild: T,
                            isScrolledChild: C,
                            isScrolledTitle: N,
                            isScrolling: b,
                            isHeaderHidden: y,
                        }),
                        [p, N, v, i, b, L, A, x, C, y],
                    );
                    return (0, n.jsx)(c.B.Provider, { value: P, children: t });
                });
        },
        77455: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => m });
            var n = i(88800),
                a = i(96706),
                r = i(53548),
                s = i(50987),
                o = i(29595),
                l = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(64247);
            let m = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, l.l)(),
                    { formatMessage: m } = (0, s.A)(),
                    [_, p] = (0, r.useState)(!1);
                return (0, r.useCallback)(async () => {
                    if (!e) return;
                    if (!t.isAuthorized) return void i((0, n.jsx)(d.h, { error: m({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (_) return;
                    let r = { ...(0, a.HO)(e), isPinned: !e.isPinned };
                    p(!0);
                    let s = await e.togglePin();
                    (p(!1),
                        s
                            ? i((0, n.jsx)(u.l, { artist: r }), { containerId: o.u.INFO })
                            : i((0, n.jsx)(d.h, { error: m({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [e, t.isAuthorized, _, m, i]);
            };
        },
        85074: (e) => {
            e.exports = {
                message: 'NotificationDislike_message__RoxZH',
                text: 'NotificationDislike_text__fJHts',
                cover: 'NotificationDislike_cover__N5Oqu',
                image: 'NotificationDislike_image__jn4_4',
            };
        },
        91959: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => a });
            var n = i(58217);
            let a = (e) => {
                let { artist: t, callback: i, shouldHistoryBack: a } = e;
                return (0, n.l)({ entity: t, callback: i, modalBehavior: void 0 === a ? void 0 : { shouldHistoryBack: a }, preventDefaultWhenSafe: !0 });
            };
        },
        93434: (e) => {
            e.exports = {
                controls: 'ArtistCard_controls__jsqqI',
                cover: 'ArtistCard_cover__29ShU',
                root: 'ArtistCard_root__x67BK',
                srTitleLink: 'ArtistCard_srTitleLink__jzfOW',
                coverBlock: 'ArtistCard_coverBlock__dBL4x',
                image: 'ArtistCard_image__pONJx',
                titleLink: 'ArtistCard_titleLink__G8Puz',
                playButton: 'ArtistCard_playButton__XZoTr',
                likeButton: 'ArtistCard_likeButton__LU9TL',
                menuButton: 'ArtistCard_menuButton__EynXG',
                pinButton: 'ArtistCard_pinButton__G_VOi',
                trailerButton: 'ArtistCard_trailerButton__a2NHm',
                control: 'ArtistCard_control___qv5j',
            };
        },
        94144: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => a, P: () => r });
            var n = i(53548);
            let a = (0, n.createContext)(null),
                r = () => (0, n.useContext)(a);
        },
        95641: (e) => {
            e.exports = {
                root_withLongText: 'BaseNotificationPin_root_withLongText__BKqhi',
                title: 'BaseNotificationPin_title__46xmX',
                link: 'BaseNotificationPin_link__4EvPj',
                capitalizedEntity: 'BaseNotificationPin_capitalizedEntity__HePYm',
                text: 'BaseNotificationPin_text__LF3L_',
                image: 'BaseNotificationPin_image__O7ptT',
            };
        },
        98904: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => E });
            var n = i(88800),
                a = i(65724),
                r = i(84961),
                s = i(50987),
                o = i(30282),
                l = i(94144),
                c = i(51072),
                d = i(3150);
            let u = (e) => {
                let { formatMessage: t, language: i, tld: n, year: a } = e;
                return {
                    year: a,
                    yandexMusic: { id: d.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(d.j.YANDEX, n, i) },
                    yandexProjects: { id: d.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(d.j.YANDEX_PROJECTS, n, i) },
                };
            };
            var m = i(62293),
                _ = i(99839);
            let p = (e) => e(new Date(), (0, _.m)());
            var f = i(51611),
                v = i(72288),
                g = i(11006),
                x = i.n(g),
                h = i(17392),
                A = i(24767),
                T = i(91292);
            let N = (e) => {
                    let { className: t, data: i } = e;
                    return (0, n.jsxs)('div', {
                        className: (0, a.$)(x().copyrights, t),
                        'data-test-id': h.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, n.jsxs)(A.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: x().text,
                                children: [
                                    '\xa9 ',
                                    i.year,
                                    ' \xa0',
                                    (0, n.jsx)(T.N, {
                                        target: '_blank',
                                        href: i.yandexMusic.url,
                                        className: (0, a.$)(x().copyrightLink, x().yandexMusicLink),
                                        'data-test-id': h.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: i.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, n.jsx)(A.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, n.jsx)(T.N, {
                                target: '_blank',
                                href: i.yandexProjects.url,
                                className: x().copyrightLink,
                                'data-test-id': h.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: i.yandexProjects.title,
                            }),
                        ],
                    });
                },
                S = (e) => {
                    let { disclaimer: t, links: i } = e;
                    return (0, n.jsxs)('div', {
                        className: x().links,
                        children: [
                            (0, n.jsx)('ol', {
                                className: x().list,
                                'data-test-id': h.S7.FOOTER_LINKS_LIST,
                                children: i.map((e) => {
                                    let { id: t, title: i, url: a } = e;
                                    return (0, n.jsx)(
                                        'li',
                                        {
                                            className: x().item,
                                            children: (0, n.jsx)(T.N, { target: '_blank', href: a, className: x().link, 'data-test-id': h.S7.FOOTER_LINK, children: i }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, n.jsx)(A.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: x().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': h.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                C = (e) => {
                    let { className: t, data: i } = e;
                    return (0, n.jsxs)('footer', {
                        className: (0, a.$)(x().root, x().important, t),
                        'data-test-id': h.S7.FOOTER,
                        children: [(0, n.jsx)(S, { links: i.links, disclaimer: i.disclaimer }), (0, n.jsx)(N, { data: i.copyrights })],
                    });
                };
            (0, r.PA)((e) => {
                let { className: t } = e,
                    { location: i } = (0, v.g)(),
                    { formatDate: a, formatMessage: r } = (0, s.A)(),
                    { language: o } = (0, f.h)(),
                    l = u({ formatMessage: r, language: o, tld: i.tld, year: p(a) });
                return (0, n.jsx)(N, { className: t, data: l });
            });
            let E = (0, r.PA)((e) => {
                var t;
                let { className: i } = e,
                    { experiments: r, location: _, user: g } = (0, v.g)(),
                    { formatDate: h, formatMessage: A } = (0, s.A)(),
                    { isEnabled: T } = null != (t = (0, l.P)()) ? t : {},
                    { language: N } = (0, f.h)(),
                    S = ((e) => {
                        let { checkExperiment: t, formatMessage: i, isWebApplication: n, language: a, tld: r, userRegion: s, year: o } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: i, tld: n, language: a, userRegion: r } = e,
                                    s = { id: d.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(d.j.COPYRIGHT_HOLDER, n, a) },
                                    o = { id: d.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(d.j.PRIVACY_POLICY, n, a) },
                                    l = { id: d.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(d.j.AGREEMENT, n, a) },
                                    u = {
                                        id: d.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(d.j.RECOMMENDATION_RULES, n, a),
                                    },
                                    m = { id: d.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(d.j.HELP, n, a) },
                                    _ = [s, l, u];
                                return (i && 'ru' === r && _.push(o), _.push(m), _);
                            })({ formatMessage: i, isWebApplication: n, language: a, tld: r, userRegion: s }),
                            disclaimer: (0, m.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => i({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => i({ id: 'footer.explicit-content' }),
                                userRegion: s,
                            }),
                            copyrights: u({ formatMessage: i, language: a, tld: r, year: o }),
                        };
                    })({
                        checkExperiment: (e, t) => r.checkExperiment(e, t),
                        formatMessage: A,
                        isWebApplication: o.$3,
                        tld: _.tld,
                        language: N,
                        userRegion: g.account.data.userSessionRegionIso,
                        year: p(h),
                    });
                return (0, n.jsx)(C, { className: (0, a.$)({ [x().root_withOffsetForDeeplink]: T }, i), data: S });
            });
        },
        99839: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => n });
            let n = () => ({ year: 'numeric' });
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 3089, 3418, 692, 1191, 3776, 426, 6706, 4771, 4487, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 9306, 9202, 1546, 5200, 1424,
                3317, 5847, 2591, 9318, 763, 2670, 7358,
            ],
            () => e((e.s = 39525)),
        ),
            (_N_E = e.O()));
    },
]);

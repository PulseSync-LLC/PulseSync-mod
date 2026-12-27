(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1156],
    {
        1698: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => o });
            var n = i(88800),
                a = i(37770);
            let o = (e) => {
                let {
                    isActive: t,
                    itemClassName: i,
                    round: o,
                    centered: r,
                    withInfo: s,
                    count: l = 10,
                    shimmerClassName: c,
                    linesCount: d,
                    'aria-label': u,
                    withSubcover: m,
                } = e;
                return Array.from(Array(l).keys()).map((e) =>
                    (0, n.jsx)(
                        a.V,
                        { isActive: t, linesCount: d, className: i, round: o, centered: r, withInfo: s, withSubcover: m, 'aria-label': u, shimmerClassName: c },
                        e,
                    ),
                );
            };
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
            i.d(t, { N: () => o });
            var n = i(72288),
                a = i(97956);
            let o = () => {
                var e, t;
                let {
                    user: i,
                    settings: { browserInfo: o },
                    experiments: r,
                } = (0, n.g)();
                return (
                    !(null == o ? void 0 : o.isTouch) &&
                    i.isAuthorized &&
                    !i.hasPlus &&
                    (null == (t = r.getExperiment(a.z.WebNextDesktopWebFreemium)) || null == (e = t.value) ? void 0 : e.closeListening) === 'on'
                );
            };
        },
        9492: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => p });
            var n = i(88800),
                a = i(65724),
                o = i(53548),
                r = i(50987),
                s = i(74648),
                l = i(17392),
                c = i(31006),
                d = i(19696),
                u = i(24767),
                m = i(59304),
                f = i(4044),
                _ = i.n(f);
            let p = (e) => {
                let { reloadBlocks: t, closeToast: i } = e,
                    f = (0, o.useRef)(null),
                    { formatMessage: p } = (0, r.A)();
                (0, o.useEffect)(() => {
                    var e;
                    null == (e = f.current) || e.focus({ preventScroll: !0 });
                }, []);
                let v = (0, o.useMemo)(
                    () =>
                        (0, n.jsxs)('div', {
                            className: _().message,
                            'data-test-id': l.S7.NOTIFICATION_RELOAD_BLOCKS,
                            children: [
                                (0, n.jsx)(u.t, {
                                    className: _().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    children: (0, n.jsx)(s.A, { id: 'error-messages.error-load-part-page' }),
                                }),
                                (0, n.jsx)(c.t, {
                                    ref: f,
                                    className: _().button,
                                    onClick: t,
                                    variant: 'text',
                                    'aria-label': p({ id: 'interface-actions.reload-part-page' }),
                                    icon: (0, n.jsx)(d.t, { variant: 'reset', size: 'xxs', className: _().icon }),
                                }),
                            ],
                        }),
                    [p, t],
                );
                return (0, n.jsx)(m.$, { className: (0, a.$)(_().root, _().important), message: v, closeToast: i });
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
        14567: (e, t) => {
            (e.exports = function (e, t, n, a) {
                return JSON.stringify(e, i(t, a), n);
            }).getSerialize = i;
            function i(e, t) {
                var i = [],
                    n = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return i[0] === t ? '[Circular ~]' : '[Circular ~.' + n.slice(0, i.indexOf(t)).join('.') + ']';
                        }),
                    function (a, o) {
                        if (i.length > 0) {
                            var r = i.indexOf(this);
                            (~r ? i.splice(r + 1) : i.push(this), ~r ? n.splice(r, 1 / 0, a) : n.push(a), ~i.indexOf(o) && (o = t.call(this, a, o)));
                        } else i.push(o);
                        return null == e ? o : e.call(this, a, o);
                    }
                );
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
        17533: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => u });
            var n = i(53548),
                a = i(97342),
                o = i(58779),
                r = i(21450),
                s = i(98504),
                l = i(64179),
                c = i(21646),
                d = i(61647);
            let u = (0, o.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(r.I),
                    { hash: t } = (0, l.g)(),
                    { screen: i, tab: o } = (0, c.j)();
                return (0, d.c)((n) => {
                    e &&
                        i &&
                        void 0 !== t &&
                        (0, a.rw)(e, {
                            ...n,
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            skeletonId: i.skeletonId,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            ...(o ?? s.Ve),
                        });
                });
            });
        },
        21256: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => F });
            var n = i(88800),
                a = i(65724),
                o = i(84961),
                r = i(53548),
                s = i(50987),
                l = i(80822),
                c = i(84807),
                d = i(7600),
                u = i(52104),
                m = i(17392),
                f = i(18593),
                _ = i(18755),
                p = i(65840),
                v = i(71142),
                g = i(19696),
                h = i(15757),
                b = i(24767),
                x = i(91959),
                A = i(64207),
                S = i(77455),
                C = i(5407),
                I = i(57934),
                T = i(84384),
                N = i(4795),
                j = i(78940),
                k = i(55693),
                L = i(39079),
                E = i(72288),
                R = i(81877),
                y = i(49738),
                O = i(91292),
                P = i(56862),
                B = i(16704),
                D = i(56446),
                w = i(36207),
                M = i(48427),
                U = i(93434),
                z = i.n(U);
            let F = (0, o.PA)((e) => {
                let { artist: t, className: i, children: o, contentLinesCount: U, playbackBlockId: F, topTitleElement: W, bottomTitleElement: K } = e,
                    V = (0, c.D)(),
                    {
                        trailer: H,
                        user: Y,
                        paywall: { modal: G },
                    } = (0, E.g)(),
                    { from: X, utmLink: $ } = (0, T.f)({ blockId: F, contextId: t.id, contextType: f.K.Artist }),
                    { formatMessage: q } = (0, s.A)(),
                    [J, Z] = (0, r.useState)(!1),
                    [Q, ee] = (0, r.useState)(!1),
                    [et, ei] = (0, r.useState)(!1),
                    { sendLikeSearchFeedback: en, sendNavigateSearchFeedback: ea, sendPlaySearchFeedback: eo } = (0, k.z)(),
                    er = (0, d.S)(),
                    es = (0, u.g)(),
                    el = (0, A.K)(t),
                    ec = (0, S.A)(t),
                    { id: ed, name: eu, coverUri: em, isLiked: ef } = t,
                    e_ = (0, j.Z)(t.url),
                    [ep, ev] = (0, r.useState)(!1),
                    eg = (0, I.F)(),
                    eh = (0, C.P)(),
                    eb = (0, _.c)((e) => {
                        if ((e.stopPropagation(), eh())) return void e.preventDefault();
                        (H.openArtistTrailer(t.id), eg(l.DomainObjectType.Artist, t.id));
                    }),
                    ex = (0, r.useMemo)(() => {
                        let e = q({ id: 'entity-names.artist-name' }, { artistName: eu }),
                            t = ef ? q({ id: 'entity-names.has-your-like' }) : '';
                        return ''.concat(e, ' ').concat(t);
                    }, [eu, ef, q]),
                    { isPlaying: eA, togglePlay: eS } = (0, L.D)({
                        playContextParams: { contextData: { type: f.K.Artist, meta: { id: Number(ed) }, from: X, utmLink: $ }, loadContextMeta: !0 },
                    }),
                    eC = (0, x.S)({ artist: t, callback: e_ }),
                    eI = (0, x.S)({ artist: t, callback: eS }),
                    eT = (0, _.c)((e) => {
                        (null == ea || ea(), er({ to: l.AppScreen.ArtistScreen }), eC(e));
                    }),
                    eN = (0, N.N)(),
                    ej = (0, _.c)(() => {
                        if (!eh()) {
                            if (eN) return void G.open();
                            (J || eA || (Z(!0), null == eo || eo()), eI(), eA || es());
                        }
                    }),
                    ek = (0, _.c)(() => {
                        (Q || ef || (ee(!0), null == en || en()), el());
                    }),
                    eL = (0, _.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    eE = (0, _.c)((e) => {
                        (ei(e), ev(e));
                    }),
                    eR = (0, r.useMemo)(
                        () =>
                            (0, n.jsx)(
                                M.g,
                                {
                                    artist: t,
                                    onOpenChange: eE,
                                    open: et,
                                    onClick: eL,
                                    className: (0, a.$)(z().menuButton, z().control),
                                    size: 's',
                                    icon: (0, n.jsx)(g.t, { size: 'xxs', variant: 'more' }),
                                    'data-test-id': m.Kq.artist.ARTIST_CONTEXT_MENU_BUTTON,
                                },
                                t.getKey('ArtistContextMenu'),
                            ),
                        [t, eL, eE, et],
                    ),
                    ey = (0, r.useMemo)(() => {
                        var e;
                        if (null == t || null == (e = t.trailer) ? void 0 : e.isAvailable)
                            return (0, n.jsx)(
                                w.n,
                                {
                                    children: (0, n.jsx)(D.k, {
                                        className: (0, a.$)(z().trailerButton, z().control),
                                        radius: 'round',
                                        size: 's',
                                        iconSize: 'xxs',
                                        onClick: eb,
                                    }),
                                },
                                t.getKey('ArtistCardTrailerTooltip'),
                            );
                    }, [t, eb]),
                    eO = (0, r.useMemo)(
                        () =>
                            (0, n.jsx)(
                                P.O,
                                { onClick: ec, isPinned: t.isPinned, className: (0, a.$)(z().pinButton, z().control), withRipple: !1 },
                                t.getKey('PinButton'),
                            ),
                        [t, ec],
                    ),
                    eP = (0, p.L)(() => {
                        if (t.isAvailable)
                            return (0, n.jsx)(
                                v.h,
                                {
                                    isVisible: et || ep,
                                    className: z().controls,
                                    radius: 'round',
                                    playControl: (0, n.jsx)(
                                        B.D,
                                        {
                                            buttonVariant: 'default',
                                            withHover: !1,
                                            className: (0, a.$)(z().playButton, z().control),
                                            iconSize: 'xl',
                                            variant: 'filled',
                                            onClick: ej,
                                            isPlaying: eA,
                                            disabled: !t.isAvailableForPlaying,
                                        },
                                        t.getKey('PlayButton'),
                                    ),
                                    likeControl: (0, n.jsx)(
                                        y.c,
                                        {
                                            className: (0, a.$)(z().likeButton, z().control),
                                            isLiked: ef,
                                            onClick: ek,
                                            variant: 'default',
                                            size: 's',
                                            iconSize: 'xxs',
                                            disabled: !Y.isAuthorized,
                                        },
                                        t.getKey('LikeButton'),
                                    ),
                                    menuControl: eR,
                                    pinControl: eO,
                                    trailerControl: ey,
                                },
                                t.getKey('ArtistCardControls'),
                            );
                    }),
                    eB = (0, r.useMemo)(
                        () =>
                            (0, n.jsx)(h.t, {
                                className: z().cover,
                                radius: 'round',
                                withShadow: !0,
                                'data-test-id': m.Kq.artist.ARTIST_CARD,
                                children: (0, n.jsxs)('div', {
                                    className: z().coverBlock,
                                    onClick: eT,
                                    children: [
                                        (0, n.jsx)(R.B, {
                                            className: z().image,
                                            src: em,
                                            size: 200,
                                            fit: 'cover',
                                            alt: ex,
                                            withAvatarReplace: !0,
                                            isAvailable: t.isAvailable,
                                            'aria-hidden': !0,
                                        }),
                                        eP,
                                    ],
                                }),
                            }),
                        [eT, em, ex, t.isAvailable, eP],
                    );
                return (0, n.jsx)(v.M, {
                    ref: V,
                    className: (0, a.$)(z().root, i),
                    textPosition: 'center',
                    'aria-label': ex,
                    title: (0, n.jsxs)(n.Fragment, {
                        children: [
                            W,
                            (0, n.jsx)(b.t, {
                                variant: 'div',
                                type: 'entity',
                                size: 's',
                                weight: 'medium',
                                lineClamp: 2,
                                'aria-hidden': !0,
                                children: (0, n.jsx)(O.N, {
                                    className: z().titleLink,
                                    href: t.url,
                                    tabIndex: -1,
                                    'aria-label': ex,
                                    onClick: eT,
                                    'data-test-id': m.Kq.artist.ARTIST_TITLE,
                                    children: eu,
                                }),
                            }),
                            K,
                        ],
                    }),
                    srTitle: (0, n.jsx)(O.N, { className: z().srTitleLink, href: t.url, onClick: eT, children: ex }),
                    contentLinesCount: U,
                    view: eB,
                    'data-test-id': m.Kq.artist.ARTIST_ITEM,
                    children: o,
                });
            });
        },
        23877: (e, t, i) => {
            'use strict';
            var n;
            (i.d(t, { Q: () => a, c: () => n }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(n || (n = {})));
            let a = { [n.ERROR]: 'error', [n.WARNING]: 'warn', [n.INFO]: 'info', [n.DEBUG]: 'debug', [n.TRACE]: 'trace' };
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
                o = i(53548),
                r = i(74648),
                s = i(17392),
                l = i(19696),
                c = i(42551),
                d = i(72288);
            let u = (0, a.PA)((e) => {
                let { isPinned: t, onClick: i, disabled: a, className: u, iconClassName: m } = e,
                    { user: f } = (0, d.g)(),
                    _ = t ? 'unpin' : 'pin',
                    p = t ? s.S7.CONTEXT_MENU_UNPIN_BUTTON : s.S7.CONTEXT_MENU_PIN_BUTTON,
                    v = (0, o.useMemo)(() => (t ? (0, n.jsx)(r.A, { id: 'interface-actions.unpin' }) : (0, n.jsx)(r.A, { id: 'interface-actions.pin' })), [t]);
                return (0, n.jsx)(c.Dr, {
                    className: u,
                    onClick: i,
                    icon: (0, n.jsx)(l.t, { className: m, variant: _, size: 'xxs' }),
                    'data-test-id': p,
                    disabled: a || !f.isAuthorized,
                    children: v,
                });
            });
        },
        33719: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => x });
            var n = i(88800),
                a = i(65724),
                o = i(53548),
                r = i(17392),
                s = i(74402),
                l = i(12737),
                c = i(24767),
                d = i(50987),
                u = i(74648),
                m = i(18755),
                f = i(15077),
                _ = i(72288),
                p = i(97956),
                v = i(91292),
                g = i(59304),
                h = i(95641),
                b = i.n(h);
            let x = (e) => {
                let {
                        closeToast: t,
                        className: i,
                        coverUri: h,
                        entityTitle: x,
                        entityDescription: A,
                        entityVariant: S,
                        entityUrl: C,
                        customCover: I,
                        radius: T,
                        isPinned: N,
                    } = e,
                    j = (() => {
                        let { formatMessage: e } = (0, d.A)(),
                            { experiments: t } = (0, _.g)();
                        return (0, m.c)((i) => {
                            let { entityVariant: a, values: o, entityTitle: r, entityDescription: s } = i;
                            switch (a) {
                                case f.c.ALBUM:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.album-pinned-in-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.album-pinned-in-menu' }, { entity: r }),
                                    };
                                case f.c.AUDIOBOOK:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.audiobook-pinned-in-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-pinned-in-menu' }, { entity: r }),
                                    };
                                case f.c.FAIRY_TALE:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.fairytale-pinned-in-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-pinned-in-menu' }, { entity: r }),
                                    };
                                case f.c.PODCAST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.podcast-pinned-in-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-pinned-in-menu' }, { entity: r }),
                                    };
                                case f.c.PLAYLIST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.playlist-pinned-in-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-pinned-in-menu' }, { entity: r }),
                                    };
                                case f.c.ARTIST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.artist-pinned-in-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.artist-pinned-in-menu' }, { entity: r }),
                                    };
                                case f.c.VIBE:
                                    if (!t.checkExperiment(p.z.WebNextVibeDescription, 'on'))
                                        return {
                                            caption: (0, n.jsx)(u.A, { id: 'notifications-info.my-vibe-pinned-in-menu', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-pinned-in-menu' }, { entity: r }),
                                        };
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.entity-pinned-in-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.entity-pinned-in-menu' }, { entity: r, description: s }),
                                    };
                            }
                        });
                    })(),
                    k = (() => {
                        let { formatMessage: e } = (0, d.A)(),
                            { experiments: t } = (0, _.g)();
                        return (0, m.c)((i) => {
                            let { entityVariant: a, values: o, entityTitle: r, entityDescription: s } = i;
                            switch (a) {
                                case f.c.ALBUM:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.album-unpinned-from-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.album-unpinned-from-menu' }, { entity: r }),
                                    };
                                case f.c.AUDIOBOOK:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.audiobook-unpinned-from-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-unpinned-from-menu' }, { entity: r }),
                                    };
                                case f.c.FAIRY_TALE:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.fairytale-unpinned-from-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-unpinned-from-menu' }, { entity: r }),
                                    };
                                case f.c.PODCAST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.podcast-unpinned-from-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-unpinned-from-menu' }, { entity: r }),
                                    };
                                case f.c.PLAYLIST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.playlist-unpinned-from-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-unpinned-from-menu' }, { entity: r }),
                                    };
                                case f.c.ARTIST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.artist-unpinned-from-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.artist-unpinned-from-menu' }, { entity: r }),
                                    };
                                case f.c.VIBE:
                                    if (!t.checkExperiment(p.z.WebNextVibeDescription, 'on'))
                                        return {
                                            caption: (0, n.jsx)(u.A, { id: 'notifications-info.my-vibe-unpinned-from-menu', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-unpinned-from-menu' }, { entity: r }),
                                        };
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.entity-unpinned-from-menu', values: o }),
                                        ariaLabel: e({ id: 'notifications-info.entity-unpinned-from-menu' }, { entity: r, description: s }),
                                    };
                            }
                        });
                    })(),
                    L = (0, o.useMemo)(
                        () =>
                            C
                                ? (0, n.jsx)(v.N, {
                                      className: b().link,
                                      href: C,
                                      title: x,
                                      children: (0, n.jsxs)(c.t, {
                                          className: b().title,
                                          variant: 'span',
                                          type: 'controls',
                                          size: 'm',
                                          lineClamp: 1,
                                          children: ['\xa0', x, '\xa0'],
                                      }),
                                  })
                                : (0, n.jsxs)(c.t, {
                                      className: b().title,
                                      variant: 'span',
                                      type: 'controls',
                                      size: 'm',
                                      lineClamp: 1,
                                      title: x,
                                      children: ['\xa0', x, '\xa0'],
                                  }),
                        [x, C],
                    ),
                    E = (0, o.useMemo)(
                        () => I || (0, n.jsx)(s._, { className: b().image, src: h, size: 100, fit: 'cover', withAvatarReplace: !0, 'aria-hidden': !0 }),
                        [h, I],
                    ),
                    R = (0, o.useMemo)(() => {
                        let e = { entity: L, description: A };
                        return N
                            ? j({ entityVariant: S, values: e, entityTitle: x, entityDescription: A })
                            : k({ entityVariant: S, values: e, entityTitle: x, entityDescription: A });
                    }, [L, A, N, k, S, x, j]);
                return (0, n.jsx)(g.$, {
                    className: (0, a.$)(b().root, { [b().root_withLongText]: S === f.c.AUDIOBOOK }, i),
                    closeToast: t,
                    cover: E,
                    message: (0, n.jsxs)(n.Fragment, {
                        children: [
                            (0, n.jsx)(l.t, { children: (0, n.jsx)('p', { role: 'alert', 'aria-label': R.ariaLabel }) }),
                            (0, n.jsx)(c.t, {
                                className: b().text,
                                variant: 'div',
                                type: 'controls',
                                size: 'm',
                                'data-test-id': r.S7.BASE_NOTIFICATION_PIN_TEXT,
                                'aria-hidden': !0,
                                children: R.caption,
                            }),
                        ],
                    }),
                    coverRadius: T,
                });
            };
        },
        36207: (e, t, i) => {
            'use strict';
            i.d(t, { n: () => r });
            var n = i(88800),
                a = i(50987),
                o = i(24792);
            let r = (e) => {
                let { children: t } = e,
                    { formatMessage: i } = (0, a.A)();
                return (0, n.jsx)(o.m, {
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
            i.d(t, { J: () => o });
            var n = i(53548);
            i(30282);
            var a = i(58390);
            let o = (e) => {
                let t = (0, a.usePathname)(),
                    [i, o] = (0, n.useState)(!1);
                ((0, n.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, n.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !i && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), o(!0));
                    }, [e, i, t]));
            };
        },
        37770: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => c });
            var n = i(88800),
                a = i(65724),
                o = i(17392),
                r = i(1952),
                s = i(9590),
                l = i.n(s);
            let c = (e) => {
                let {
                    isActive: t,
                    className: i,
                    shimmerClassName: s,
                    round: c,
                    'aria-label': d,
                    centered: u,
                    withInfo: m = !0,
                    linesCount: f = 3,
                    withSubcover: _,
                    radius: p = 'l',
                } = e;
                return (0, n.jsxs)('div', {
                    'aria-label': d,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    className: (0, a.$)(l().root, i),
                    'data-test-id': o.S7.ENTITY_CARD_SHIMMER,
                    children: [
                        _ && (0, n.jsx)(r.W, { isActive: t, className: l().subcover, radius: 'l' }),
                        (0, n.jsx)(r.W, { isActive: t, className: (0, a.$)(l().cover, s, { [l().cover_round]: c, [l().cover_withSubcover]: _ }), radius: p }),
                        m &&
                            (0, n.jsx)('div', {
                                className: (0, a.$)(l().infoContainer, l()['content_linesCount_'.concat(f)], { [l().infoContainer_centered]: u }),
                                children: (0, n.jsx)(r.W, { isActive: t, className: (0, a.$)(l().title, { [l().title_withSubcover]: _ }), radius: 's' }),
                            }),
                    ],
                });
            };
        },
        44084: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => o });
            var n = i(23877),
                a = i(74021);
            class o extends a.q {
                disableLogToConsole;
                constructor(e) {
                    (super(e), (this.disableLogToConsole = e.disableLogToConsole));
                }
                info(e, t) {
                    this.maxLogLevel >= n.c.INFO && this.logToConsole(n.c.INFO, e, t);
                }
                debug(e, t) {
                    this.maxLogLevel >= n.c.DEBUG && this.logToConsole(n.c.DEBUG, e, t);
                }
                trace(e, t) {
                    this.maxLogLevel >= n.c.TRACE && this.logToConsole(n.c.TRACE, e, t);
                }
                warn(e, t) {
                    (this.maxLogLevel >= n.c.WARNING && this.logToConsole(n.c.WARNING, e, t), this.sendToErrorBooster(n.c.WARNING, e, t));
                }
                error(e, t) {
                    (this.maxLogLevel >= n.c.ERROR && this.logToConsole(n.c.ERROR, e, t), this.sendToErrorBooster(n.c.ERROR, e, t));
                }
                log(e, t) {
                    this.logToConsole(n.c.INFO, e, t);
                }
                logToConsole(e, t, i) {
                    if (this.disableLogToConsole) return;
                    let a = n.Q[e];
                    console[a](...this.formatMessage(e, t, i));
                }
                sendToErrorBooster(e, t, i) {
                    window.Ya.Rum.logError({ message: t, level: e, additional: { data: i ? this.obfuscateData({ ...this.additionalData, ...i }) : {} } });
                }
            }
        },
        48427: (e, t, i) => {
            'use strict';
            i.d(t, { g: () => ee });
            var n = i(88800),
                a = i(84961),
                o = i(50987),
                r = i(80822),
                s = i(31266),
                l = i(94394),
                c = i(17392),
                d = i(18755),
                u = i(19696),
                m = i(42551),
                f = i(96706),
                _ = i(53548),
                p = i(19388),
                v = i(29595),
                g = i(74965),
                h = i(72288),
                b = i(66943),
                x = i(15757),
                A = i(12737),
                S = i(24767),
                C = i(59304),
                I = i(81877),
                T = i(85074),
                N = i.n(T);
            let j = (e) => {
                let { coverUri: t, title: i, isDisliked: a, closeToast: r } = e,
                    { formatMessage: s } = (0, o.A)(),
                    l = s(a ? { id: 'notifications-info.artist-unavailable-in-recommendations' } : { id: 'notifications-info.artist-available-in-recommendations' });
                return (0, n.jsx)(C.$, {
                    closeToast: r,
                    message: (0, n.jsxs)('div', {
                        className: N().message,
                        children: [
                            (0, n.jsx)(A.t, { children: (0, n.jsx)('p', { role: 'alert', 'aria-label': l }) }),
                            (0, n.jsx)(x.t, {
                                className: N().cover,
                                radius: 'round',
                                children: (0, n.jsx)(I.B, { className: N().image, src: t, alt: i, size: 100, fit: 'cover', withAvatarReplace: !0 }),
                            }),
                            (0, n.jsx)(S.t, { className: N().text, variant: 'div', type: 'controls', size: 'm', 'aria-hidden': !0, children: l }),
                        ],
                    }),
                });
            };
            var k = i(64207),
                L = i(77455),
                E = i(48749),
                R = i(22505),
                y = i(64284),
                O = i(98427),
                P = i(9618),
                B = i(95210),
                D = i(47964),
                w = i(46936),
                M = i(97956),
                U = i(98953),
                z = i(32721),
                F = i(18130),
                W = i(56117),
                K = i(93091),
                V = i(27817),
                H = i(74064),
                Y = i(81066),
                G = i(64546),
                X = i(7600),
                $ = i(18593),
                q = i(5407),
                J = i(84384),
                Z = i(15425);
            let Q = (0, a.PA)((e) => {
                    let { artist: t } = e,
                        { trailer: i } = (0, h.g)(),
                        { shouldShowBuySubscriptionModal: a, showBuySubscriptionModal: o } = (0, P.q)(),
                        s = (0, q.P)(),
                        l = (0, X.S)(),
                        { utmLink: c } = (0, J.f)({ blockId: y.U.ARTIST, contextType: $.K.Artist, contextId: null == t ? void 0 : t.id }),
                        u = (0, d.c)(() => {
                            if (!s()) {
                                if (a) return void o();
                                (null == t ? void 0 : t.id) && (i.setUtmLink(c), i.openArtistTrailer(t.id), l({ to: r.AppScreen.TrailerScreen }));
                            }
                        });
                    return (0, n.jsx)(Z.N, { onClick: u });
                }),
                ee = (0, a.PA)((e) => {
                    var t, i, a;
                    let { artist: x, onOpenChange: A, open: S, ...C } = e,
                        { shouldShowBuySubscriptionModal: I, showBuySubscriptionModal: T } = (0, P.q)(),
                        {
                            settings: { isMobile: N },
                            modals: { artistAboutModal: X },
                            user: $,
                            experiments: q,
                        } = (0, h.g)(),
                        J = (0, L.A)(x),
                        Z = (0, k.K)(x),
                        ee = ((e) => {
                            let { user: t } = (0, h.g)(),
                                { notify: i } = (0, g.l)(),
                                [a, r] = (0, _.useState)(!1),
                                { formatMessage: s } = (0, o.A)();
                            return (0, d.c)(async () => {
                                if (!e) return;
                                if (!t.isAuthorized)
                                    return void i((0, n.jsx)(b.h, { error: s({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: v.u.ERROR });
                                if (a) return;
                                let o = { ...(0, f.HO)(e), isDisliked: !e.isDisliked };
                                r(!0);
                                let l = await e.toggleDislike();
                                (r(!1),
                                    l === p.f.OK
                                        ? i((0, n.jsx)(j, { coverUri: o.coverUri, title: o.name, isDisliked: o.isDisliked }), { containerId: v.u.INFO })
                                        : i((0, n.jsx)(b.h, { error: s({ id: 'error-messages.error-during-action' }) }), { containerId: v.u.ERROR }));
                            });
                        })(x),
                        et = ''.concat(y.U.ARTIST, '-').concat(null == x ? void 0 : x.id),
                        { formatMessage: ei } = (0, o.A)(),
                        { shareLink: en, pathname: ea } = (0, F.b)('/artist/:artistId', { params: { artistId: null != (i = null == x ? void 0 : x.id) ? i : '' } }),
                        eo = (0, E.A)({ entityVariant: w.D.ARTIST, urlParams: { id: null == x ? void 0 : x.id } }),
                        { isPlaying: er, togglePlay: es } = (0, D.B)({
                            seeds: null != (a = null == x ? void 0 : x.seeds) ? a : [],
                            pageIdForFrom: O.b.RADIO,
                            blockIdForFrom: et,
                            parentContextId: null == x ? void 0 : x.id,
                        }),
                        el = ei((null == x ? void 0 : x.isComposer) ? { id: 'artist.about-composer' } : { id: 'artist.about-artist' }),
                        ec = (0, d.c)(() => {
                            if (I && $.isAuthorized) return void T();
                            er || es();
                        }),
                        ed = (0, d.c)(() => {
                            X.open(null == x ? void 0 : x.id);
                        });
                    (0, B.N)(S);
                    let eu = { variant: U.Y.ARTIST, id: null == x ? void 0 : x.id, title: null == x ? void 0 : x.name, path: ea },
                        em = q.checkExperiment(M.z.WebEditorsFeatures, 'on'),
                        ef = null == x || null == (t = x.trailer) ? void 0 : t.isAvailable,
                        e_ = q.checkExperiment(M.z.WebNextArtistInfo, 'on'),
                        ep = !q.checkExperiment(M.z.WebNextProductWithoutRecommendation, 'on');
                    return (0, n.jsxs)(m.W1, {
                        isMobile: N,
                        offsetOptions: 10,
                        open: S,
                        onOpenChange: A,
                        ariaLabel: ei({ id: 'interface-actions.context-menu' }),
                        containerDataTestId: c.Kq.artist.ARTIST_CONTEXT_MENU,
                        ...C,
                        children: [
                            em && (0, n.jsx)(G.WithOffline, { fallback: (0, n.jsx)(R.d, { entityVariant: w.D.ARTIST, adminUrl: eo }) }),
                            !N && (0, n.jsx)(G.WithOffline, { fallback: (0, n.jsx)(V.L, { onClick: J, isPinned: null == x ? void 0 : x.isPinned }) }),
                            (0, n.jsx)(G.WithOffline, {
                                fallback: (0, n.jsx)(K.T, {
                                    onClick: Z,
                                    isLiked: null == x ? void 0 : x.isLiked,
                                    disabled: !$.isAuthorized || !(null == x ? void 0 : x.isAvailable),
                                }),
                            }),
                            ef &&
                                (0, n.jsx)(G.WithOffline, {
                                    fallback: (0, n.jsx)(s.F, {
                                        blockType: r.EntityTypes.Menu,
                                        blockId: r.EntityTypes.Menu,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, n.jsx)(l.B, {
                                            objectType: r.DomainObjectType.Artist,
                                            objectId: null == x ? void 0 : x.id,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, n.jsx)(Q, { artist: x }),
                                        }),
                                    }),
                                }),
                            ep &&
                                (0, n.jsx)(G.WithOffline, {
                                    fallback: (0, n.jsx)(Y.C, { onClick: ec, disabled: !(null == x ? void 0 : x.isAvailable), variant: z.I.ARTIST, onOpenMenuChange: A }),
                                }),
                            (0, n.jsx)(H.H, { disabled: !x, shareLink: en, entityMeta: eu }),
                            e_ &&
                                (0, n.jsx)(G.WithOffline, {
                                    fallback: (0, n.jsx)(m.Dr, {
                                        onClick: ed,
                                        icon: (0, n.jsx)(u.t, { variant: 'info', size: 'xxs' }),
                                        'data-test-id': c.Kq.artist.ARTIST_CONTEXT_MENU_ABOUT_ARTIST_BUTTON,
                                        children: el,
                                    }),
                                }),
                            (0, n.jsx)(G.WithOffline, {
                                fallback: (0, n.jsx)(W.D, {
                                    onClick: ee,
                                    isDisliked: null == x ? void 0 : x.isDisliked,
                                    disabled: !(null == x ? void 0 : x.isAvailable),
                                }),
                            }),
                        ],
                    });
                });
        },
        50660: (e) => {
            e.exports = {
                root: 'LabelArtistsPage_root__smTJJ',
                scrollContainer: 'LabelArtistsPage_scrollContainer__alDjs',
                important: 'LabelArtistsPage_important__pOZpi',
                shimmerScrollContainer: 'LabelArtistsPage_shimmerScrollContainer__Znpy2',
                footer: 'LabelArtistsPage_footer__JU2P3',
                item: 'LabelArtistsPage_item__kol2m',
                content: 'LabelArtistsPage_content__4hjcX',
                shimmerTitle: 'LabelArtistsPage_shimmerTitle__hXk1g',
            };
        },
        53470: (e, t, i) => {
            'use strict';
            var n;
            (i.d(t, { $: () => n }),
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
                })(n || (n = {})));
        },
        54243: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => s });
            var n = i(88800),
                a = i(4370),
                o = i(15077),
                r = i(42729);
            let s = (e) => {
                let { artist: t, closeToast: i } = e;
                return (0, n.jsx)(r.O, {
                    closeToast: i,
                    entityVariant: o.c.ARTIST,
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
                o = i(18755),
                r = i(9492),
                s = i(29595),
                l = i(74965),
                c = i(74773);
            let d = (e, t) => {
                let { notify: i, dismiss: d } = (0, l.l)(),
                    u = (0, a.useRef)(void 0),
                    m = (0, o.c)(() => {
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
                    e.rejectedPagesCount > 0 && !u.current && (u.current = i((0, n.jsx)(r.L, { reloadBlocks: m }), { containerId: s.u.ERROR, autoClose: !1 }));
                }, [d, m, i, e.rejectedPagesCount]);
            };
        },
        56117: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => d });
            var n = i(88800),
                a = i(84961),
                o = i(74648),
                r = i(17392),
                s = i(19696),
                l = i(42551),
                c = i(72288);
            let d = (0, a.PA)((e) => {
                let { isDisliked: t, onClick: i, disabled: a, className: d } = e,
                    { user: u } = (0, c.g)();
                return (0, n.jsx)(l.Dr, {
                    onClick: i,
                    className: d,
                    icon: (0, n.jsx)(s.t, { variant: t ? 'disliked' : 'dislike', size: 'xxs' }),
                    role: 'menuitemcheckbox',
                    'aria-checked': t,
                    disabled: a || !u.isAuthorized,
                    'data-test-id': r.S7.CONTEXT_MENU_DISLIKE_BUTTON,
                    children: (0, n.jsx)(o.A, { id: 'interface-actions.do-not-like' }),
                });
            });
        },
        56446: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => u });
            var n = i(88800),
                a = i(53548),
                o = i(50987),
                r = i(17392),
                s = i(31006),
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
                            onClick: f,
                            iconClassName: _,
                            className: p,
                            forwardRef: v,
                            style: g,
                            children: h,
                        } = e,
                        { formatMessage: b } = (0, o.A)(),
                        x = b({ id: 'trailer.button-aria-label' });
                    return (0, n.jsx)(s.t, {
                        className: p,
                        color: 'secondary',
                        radius: d,
                        size: a,
                        variant: t,
                        withRipple: i,
                        flexIcon: !0,
                        'aria-label': x,
                        onClick: f,
                        ref: v,
                        icon: (0, n.jsx)(l.t, { variant: 'trailer', size: u, className: _ }),
                        disabled: m,
                        'data-intersection-property-id': c.N,
                        style: g,
                        'data-test-id': r.S7.TRAILER_BUTTON,
                        children: h,
                    });
                },
                u = (0, a.forwardRef)((e, t) => (0, n.jsx)(d, { forwardRef: t, ...e }));
        },
        56862: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => p });
            var n = i(88800),
                a = i(65724),
                o = i(84961),
                r = i(53548),
                s = i(50987),
                l = i(17392),
                c = i(10889),
                d = i(31006),
                u = i(19696),
                m = i(72288),
                f = i(27262),
                _ = i.n(f);
            let p = (0, o.PA)((e) => {
                let { isPinned: t, onClick: i, className: o, size: f = 's', iconSize: p = 'xxs', withScaleAnimation: v = !0, withRipple: g, isDisabled: h } = e,
                    { user: b } = (0, m.g)(),
                    { formatMessage: x } = (0, s.A)(),
                    { scaleAnimation: A, unscaleAnimation: S, handleAnimationEnd: C, handleClick: I } = (0, c.C)({ shouldStartFromUnscale: t, onClick: i, isEnabled: v }),
                    T = t ? 'pin_filled' : 'pin',
                    N = (0, r.useMemo)(() => (t ? x({ id: 'interface-actions.unpin' }) : x({ id: 'interface-actions.pin' })), [x, t]);
                return (0, n.jsx)(d.t, {
                    className: (0, a.$)(_().root, { [_().animation_scaled]: A, [_().animation_unscaled]: S }, o),
                    onAnimationEnd: C,
                    variant: 'default',
                    color: 'secondary',
                    onClick: I,
                    'aria-label': N,
                    'aria-pressed': t,
                    size: f,
                    withRipple: g,
                    radius: 'round',
                    disabled: h || !b.isAuthorized,
                    icon: (0, n.jsx)(u.t, { className: _().icon, variant: T, size: p }),
                    'data-test-id': l.S7.PIN_BUTTON,
                });
            });
        },
        57934: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => _ });
            var n = i(53548),
                a = i(80822),
                o = i(78299),
                r = i(97342),
                s = i(98708),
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
                f = [u.b.HOME, u.b.OWN_COLLECTION, u.b.LANDING, u.b.SEARCH],
                _ = (0, d.n)({ event: 'LandingBlock.Navigated/Screen.Navigated', kind: 'hook', requiredScopes: ['screen'] }, () => {
                    var e;
                    let t = null == (e = (0, s.s)()) ? void 0 : e.evgenInstance,
                        { hash: i } = (0, l.g)(),
                        { screen: d, block: u, object: _, tab: p } = (0, c.j)(),
                        v = null == d ? void 0 : d.pageIdForFrom,
                        g = null == d ? void 0 : d.pageId,
                        { tabId: h, tabPos: b, isTabSelectedByDefault: x } = null != p ? p : {},
                        { blockId: A, blockType: S, blockPosX: C, blockPosY: I, objectsCount: T } = null != u ? u : {},
                        { objectType: N, objectId: j, objectPosX: k, objectPosY: L } = null != _ ? _ : {},
                        E = null == d ? void 0 : d.skeletonId;
                    return (0, n.useCallback)(
                        (e, n) => {
                            if (t && void 0 !== i && v)
                                if (f.some((e) => e === v)) {
                                    if (void 0 === S || void 0 === A || void 0 === N || void 0 === j) return;
                                    let e = m[v];
                                    if (!e) return;
                                    let n = {
                                        hash: i,
                                        pageId: e,
                                        tabId: h,
                                        tabPos: b,
                                        entityType: S,
                                        entityId: A,
                                        entityPosX: C,
                                        entityPosY: I,
                                        isTabSelectedByDefault: x,
                                        objectsCount: T,
                                        objectType: N,
                                        objectId: j,
                                        objectPosX: k,
                                        objectPosY: L,
                                        from: e,
                                        to: a.AppScreen.TrailerScreen,
                                    };
                                    if ((E && (n.skeletonId = E), Object.values(n).some((e) => void 0 === e))) return;
                                    (0, o.QS)(t, n);
                                } else {
                                    if (!g) return;
                                    let o = { hash: i, pageId: g, mainObjectType: e, mainObjectId: n, from: g, to: a.AppScreen.TrailerScreen };
                                    if (Object.values(o).some((e) => void 0 === e)) return;
                                    (0, r.Mu)(t, o);
                                }
                        },
                        [A, C, I, S, i, x, t, j, k, L, N, T, v, g, E, h, b],
                    );
                });
        },
        64207: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => f });
            var n = i(88800),
                a = i(96706),
                o = i(53548),
                r = i(50987),
                s = i(19388),
                l = i(29595),
                c = i(74965),
                d = i(72288),
                u = i(66943),
                m = i(54243);
            let f = (e) => {
                let { user: t } = (0, d.g)(),
                    { notify: i } = (0, c.l)(),
                    [f, _] = (0, o.useState)(!1),
                    { formatMessage: p } = (0, r.A)();
                return (0, o.useCallback)(async () => {
                    if (!e) return;
                    if (!t.isAuthorized) return void i((0, n.jsx)(u.h, { error: p({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (f) return;
                    let o = { ...(0, a.HO)(e), isLiked: !e.isLiked };
                    _(!0);
                    let r = await e.toggleLike();
                    (_(!1),
                        r === s.f.OK
                            ? i((0, n.jsx)(m.T, { artist: o }), { containerId: l.u.INFO })
                            : i((0, n.jsx)(u.h, { error: p({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [e, t.isAuthorized, f, p, i]);
            };
        },
        64247: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => r });
            var n = i(88800),
                a = i(15077),
                o = i(33719);
            let r = (e) => {
                let { artist: t, closeToast: i } = e;
                return (0, n.jsx)(o.k, {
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
        64485: (e, t, i) => {
            'use strict';
            var n;
            (i.d(t, { _: () => n }),
                (function (e) {
                    ((e.UNKNOWN = 'unknown'),
                        (e.ALBUM = 'album'),
                        (e.SINGLE = 'single'),
                        (e.COMPILATION = 'compilation'),
                        (e.PODCAST = 'podcast'),
                        (e.PRACTICE = 'practice'),
                        (e.FAIRY_TALE = 'fairy-tale'),
                        (e.AUDIOBOOK = 'audiobook'),
                        (e.VIDEO_SINGLE = 'video-single'),
                        (e.VIDEO_ALBUM = 'video-album'),
                        (e.RADIO = 'radio'),
                        (e.ASMR = 'asmr'),
                        (e.NOISE = 'noise'),
                        (e.SOUNDSCAPE = 'soundscape'));
                })(n || (n = {})));
        },
        69630: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => u });
            var n = i(88800),
                a = i(61013),
                o = i(84961),
                r = i(53548),
                s = i(5332),
                l = i(72288),
                c = i(63807);
            let d = (e) => {
                    let { element: t, scrollTop: i, isMobile: n } = e,
                        a = 0.6 * t.clientHeight;
                    return i + (n ? 60 : 76) >= t.offsetTop + a;
                },
                u = (0, o.PA)((e) => {
                    let { children: t, scrollElement: i, outerTitle: o = '', headerElement: u, headerThreshold: m, shouldHideHeader: f } = e,
                        [_, p] = (0, r.useState)(o),
                        [v, g] = (0, r.useState)(null),
                        [h, b] = (0, r.useState)(null),
                        [x, A] = (0, r.useState)(null),
                        [S, C] = (0, r.useState)(!1),
                        [I, T] = (0, r.useState)(!1),
                        [N, j] = (0, r.useState)(!1),
                        [k, L] = (0, r.useState)(!1),
                        {
                            settings: { isMobile: E },
                        } = (0, l.g)();
                    (0, r.useLayoutEffect)(() => {
                        p(o);
                    }, [o]);
                    let R = (0, r.useCallback)(() => {
                        let e = null != m ? m : 10,
                            t = u ? Number(u.offsetTop) - e : e;
                        t < 0 && (t = 0);
                        let n = (e) => {
                            (j(e > t),
                                f && L(e > 30),
                                (null == v ? void 0 : v.current) && C(d({ element: null == v ? void 0 : v.current, scrollTop: e, isMobile: E })),
                                (null == h ? void 0 : h.current) && T(d({ element: null == h ? void 0 : h.current, scrollTop: e, isMobile: E })));
                        };
                        E ? n(window.scrollY) : i && n(i.scrollTop);
                    }, [m, u, E, f, v, h, i]);
                    (0, r.useEffect)(() => {
                        E ? 0 === window.scrollY && j(!1) : (i && 0 !== i.scrollTop) || j(!1);
                    }, [i, null == i ? void 0 : i.scrollTop, E]);
                    let y = (0, r.useMemo)(() => (E ? { onScroll: (0, a.A)(R, 200) } : { onScroll: (0, a.A)(R, 200), elementRef: i }), [R, i, E]);
                    (0, s.L)(y);
                    let O = (0, r.useMemo)(
                        () => ({
                            title: _,
                            setTitle: p,
                            titleElement: v,
                            scrollElement: E ? null : i,
                            setTitleElement: g,
                            childElement: h,
                            setChildElement: b,
                            child: x,
                            setChild: A,
                            isScrolledChild: I,
                            isScrolledTitle: S,
                            isScrolling: N,
                            isHeaderHidden: k,
                        }),
                        [_, S, v, i, N, E, x, h, I, k],
                    );
                    return (0, n.jsx)(c.B.Provider, { value: O, children: t });
                });
        },
        72674: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 90387));
        },
        74021: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => l });
            var n = i(14567),
                a = i(243),
                o = i(4199),
                r = i(33396);
            let s = () => 'SECRET';
            class l {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: i }) {
                    ((this.maxLogLevel = t), (this.secureFields = i), (this.additionalData = e));
                }
                formatMessage(e, t, i = {}, a) {
                    let o,
                        s = String(t instanceof Error && t.stack ? t.stack : t),
                        l = (0, r.A)({ ...this.additionalData, ...i });
                    return (Object.keys(l).length && (o = this.obfuscateData(l)), a) ? `${s} ${n(o)}` : [s, o];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, a.A)(e, t) && (0, o.A)(e, t, s());
                    return e;
                }
            }
        },
        77451: (e, t, i) => {
            'use strict';
            i.d(t, { Jt: () => o, TF: () => s, hZ: () => r });
            var n = function () {
                return (n =
                    Object.assign ||
                    function (e) {
                        for (var t, i = 1, n = arguments.length; i < n; i++)
                            for (var a in (t = arguments[i])) Object.prototype.hasOwnProperty.call(t, a) && (e[a] = t[a]);
                        return e;
                    }).apply(this, arguments);
            };
            function a(e, t) {
                if (!t) return '';
                var i = '; ' + e;
                return !0 === t ? i : i + '=' + t;
            }
            function o(e) {
                return (function (e) {
                    for (var t = {}, i = e ? e.split('; ') : [], n = 0; n < i.length; n++) {
                        var a = i[n].split('='),
                            o = a.slice(1).join('=');
                        '"' === o[0] && (o = o.slice(1, -1));
                        try {
                            t[decodeURIComponent(a[0])] = o.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
                        } catch (e) {}
                    }
                    return t;
                })(document.cookie)[e];
            }
            function r(e, t, i) {
                var o;
                document.cookie =
                    ((o = n({ path: '/' }, i)),
                    encodeURIComponent(e)
                        .replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent)
                        .replace(/\(/g, '%28')
                        .replace(/\)/g, '%29') +
                        '=' +
                        encodeURIComponent(t).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g, decodeURIComponent) +
                        (function (e) {
                            if ('number' == typeof e.expires) {
                                var t = new Date();
                                (t.setMilliseconds(t.getMilliseconds() + 864e5 * e.expires), (e.expires = t));
                            }
                            return (
                                a('Expires', e.expires ? e.expires.toUTCString() : '') +
                                a('Domain', e.domain) +
                                a('Path', e.path) +
                                a('Secure', e.secure) +
                                a('SameSite', e.sameSite)
                            );
                        })(o));
            }
            function s(e, t) {
                r(e, '', n(n({}, t), { expires: -1 }));
            }
        },
        77455: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => m });
            var n = i(88800),
                a = i(96706),
                o = i(53548),
                r = i(50987),
                s = i(29595),
                l = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(64247);
            let m = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, l.l)(),
                    { formatMessage: m } = (0, r.A)(),
                    [f, _] = (0, o.useState)(!1);
                return (0, o.useCallback)(async () => {
                    if (!e) return;
                    if (!t.isAuthorized) return void i((0, n.jsx)(d.h, { error: m({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: s.u.ERROR });
                    if (f) return;
                    let o = { ...(0, a.HO)(e), isPinned: !e.isPinned };
                    _(!0);
                    let r = await e.togglePin();
                    (_(!1),
                        r
                            ? i((0, n.jsx)(u.l, { artist: o }), { containerId: s.u.INFO })
                            : i((0, n.jsx)(d.h, { error: m({ id: 'error-messages.error-during-action' }) }), { containerId: s.u.ERROR }));
                }, [e, t.isAuthorized, f, m, i]);
            };
        },
        78126: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => m });
            var n = i(53548),
                a = i(97342),
                o = i(58779),
                r = i(21450),
                s = i(98504),
                l = i(68573),
                c = i(64179),
                d = i(21646),
                u = i(61647);
            let m = (0, o.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(r.I),
                    { hash: t } = (0, c.g)(),
                    { screen: i, tab: o } = (0, d.j)(),
                    m = (0, n.useContext)(l.k)?.session,
                    { current: f } = (0, n.useRef)(Symbol()),
                    _ = !!i,
                    p = (n) => {
                        if (!e || !m || !i?.pageId || void 0 === t || !_) return !1;
                        let r = {
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            skeletonId: i.skeletonId,
                            viewUuid: i.screenViewUuid,
                            ...(o ?? s.Ve),
                        };
                        return (n ? m.open(f, () => (0, a.Fn)(e, r)) : m.close(f, () => (0, a.PO)(e, r)), !0);
                    },
                    [v, g] = (0, n.useState)(() => ({ session: m, send: p, opened: !1 })),
                    h = v;
                (v.session !== m && g((h = { session: m, send: p, opened: !1 })),
                    (0, n.useInsertionEffect)(() => {
                        _ && void 0 !== t && (h.send = p);
                    }, [h, t, _, p]));
                let b = (0, u.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, n.useEffect)(
                    () => (
                        b(h, !0),
                        () => {
                            (h.opened && b(h, !1), h.session?.release(f));
                        }
                    ),
                    [f, h, b],
                ),
                    (0, n.useEffect)(() => {
                        b(h, !0);
                    }, [h, t, _, b]));
            });
        },
        79418: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => v });
            var n = i(88800),
                a = i(65724),
                o = i(61013),
                r = i(53548);
            let s = (e) => {
                    let { style: t, forwardRef: i, context: a, ...o } = e,
                        r = (null == a ? void 0 : a.listAriaLabel) || void 0,
                        s = (null == a ? void 0 : a.listRole) || 'region';
                    return (0, n.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: s, 'aria-label': r, style: { ...t }, ref: i, ...o });
                },
                l = (0, r.forwardRef)((e, t) => (0, n.jsx)(s, { forwardRef: t, ...e }));
            var c = i(16434),
                d = i.n(c);
            let u = (e) => {
                    let { style: t, forwardRef: i, withFooter: o, withHeader: r, withForceScroll: s, ...l } = e;
                    return (0, n.jsx)('div', {
                        className: (0, a.$)(d().scroller, { [d().scroller_withFooter]: o, [d().scroller_withHeader]: r, [d().scroller_withForceScroll]: s }),
                        style: { ...t },
                        ref: i,
                        ...l,
                        tabIndex: -1,
                    });
                },
                m = (0, r.forwardRef)((e, t) => (0, n.jsx)(u, { forwardRef: t, ...e }));
            var f = i(11689),
                _ = i(75151);
            let p = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: i,
                            onRangeHandler: a,
                            debounceDurationInMs: o = 100,
                            totalCount: s = 0,
                            shouldTriggerRangeChangedOn: l = [],
                            endReached: c,
                            virtuosoRef: d,
                            ...u
                        } = e,
                        [m, p] = (0, r.useState)(null),
                        v = (0, r.useMemo)(
                            () =>
                                (0, f.A)((e) => {
                                    if ((null == a || a(e), l.length > 0 && p(e), t && i)) {
                                        let n = Math.floor(e.endIndex / t) + 1,
                                            a = Math.floor(e.startIndex / t);
                                        for (let e = a; e < n; e++) i(e);
                                    }
                                }, o),
                            [o, a, t, i, l],
                        );
                    (0, r.useEffect)(() => {
                        l.length > 0 && m && v(m);
                    }, l);
                    let g = (0, r.useMemo)(() => {
                        if (c)
                            return (0, f.A)((e) => {
                                c(e);
                            }, o);
                    }, [c, o]);
                    return (0, n.jsx)(_.sN, { ref: d, rangeChanged: v, totalCount: s, endReached: g, ...u });
                },
                v = (e) => {
                    let {
                            className: t,
                            customComponents: i,
                            onGetDataByPage: s,
                            onGetDataByRange: c,
                            itemClassName: u,
                            itemContentCallback: f,
                            listClassName: _,
                            overscan: v = 700,
                            pageSize: g = 20,
                            totalCount: h,
                            totalRequests: b,
                            debounceDurationInMs: x,
                            initialItemCount: A,
                            minInitialItemCount: S = 20,
                            handleRef: C,
                            alwaysShowScrollbar: I = !1,
                            testId: T,
                            isMobileLayout: N = !1,
                            shouldTriggerRangeChangedOn: j,
                            ...k
                        } = e,
                        [L, E] = (0, r.useState)(!1),
                        R = (0, r.useMemo)(
                            () =>
                                (0, o.A)((e) => {
                                    E(e);
                                }, 100),
                            [],
                        ),
                        y = (0, r.useMemo)(() => {
                            var e, t;
                            return N
                                ? {
                                      Scroller: m,
                                      List: null != (e = null == i ? void 0 : i.List) ? e : l,
                                      Item: null == i ? void 0 : i.Item,
                                      ScrollSeekPlaceholder: null == i ? void 0 : i.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: m,
                                      List: null != (t = null == i ? void 0 : i.List) ? t : l,
                                      Item: null == i ? void 0 : i.Item,
                                      Header: null == i ? void 0 : i.Header,
                                      Footer: null == i ? void 0 : i.Footer,
                                      ScrollSeekPlaceholder: null == i ? void 0 : i.ScrollSeekPlaceholder,
                                  };
                        }, [i, b, N]),
                        O = A ? Math.min(A, S) : void 0;
                    return (0, n.jsxs)('div', {
                        className: (0, a.$)(d().root, { [d().root_scrolling]: L || I, [d().root_notScrolling]: !L && !I }, t),
                        'data-test-id': T,
                        children: [
                            N && (null == i ? void 0 : i.Header) && i.Header(),
                            (0, n.jsx)(p, {
                                overscan: v,
                                components: y,
                                listClassName: _,
                                itemClassName: u,
                                isScrolling: R,
                                itemContent: f,
                                scrollerRef: C,
                                totalCount: h,
                                pageSize: g,
                                onPageHandler: s,
                                onRangeHandler: c,
                                debounceDurationInMs: x,
                                initialItemCount: O,
                                shouldTriggerRangeChangedOn: j,
                                ...k,
                            }),
                            N && (null == i ? void 0 : i.Footer) && i.Footer(),
                        ],
                    });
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
        90387: (e, t, i) => {
            'use strict';
            (i.r(t), i.d(t, { default: () => F }));
            var n = i(88800),
                a = i(53548),
                o = i(58390),
                r = i(65724),
                s = i(84961),
                l = i(50987),
                c = i(80822),
                d = i(94394),
                u = i(37848),
                m = i(31266),
                f = i(17392),
                _ = i(18755),
                p = i(97674),
                v = i(14847),
                g = i(21256),
                h = i(69630),
                b = i(64284),
                x = i(98427),
                A = i(46422),
                S = i(44230),
                C = i(37670),
                I = i(34961),
                T = i(53892),
                N = i(72288),
                j = i(54320),
                k = i(98904),
                L = i(60266),
                E = i(93317),
                R = i(37770),
                y = i(79418),
                O = i(64709),
                P = i(50660),
                B = i.n(P);
            let D = (0, s.PA)((e) => {
                let { labelId: t, preloadedLabel: i, preloadedArtists: s } = e,
                    { id: P, name: D, type: w, artistsSubpage: M, reset: U, isNeededToLoad: z, getData: F } = (0, I.s)(T.n.LABEL),
                    {
                        settings: { isMobile: W },
                    } = (0, N.g)(),
                    { formatMessage: K } = (0, l.A)(),
                    { contentScrollRef: V, setContentScrollRef: H } = (0, S.g)(),
                    Y = (0, A.W)(),
                    G = K({ id: 'page.label-artists-header' }, { labelName: D }),
                    X = (0, _.c)((e) => {
                        M.getData({ labelId: Number(t), page: e, pageSize: 20 });
                    });
                ((0, j.X)(M.pagesLoader, X),
                    (0, a.useEffect)(
                        () => () => {
                            (U(), M.reset());
                        },
                        [U, M],
                    ),
                    M.isNotFound && (0, o.notFound)(),
                    (0, O.Q)({ id: Number(P), name: null != D ? D : '', type: null != w ? w : '' }, O.T.ARTISTS),
                    (0, C.J)(M.isResolved));
                let $ = (0, a.useMemo)(() => ({ Footer: () => (0, n.jsx)(L.A, { children: (0, n.jsx)(k.w, { className: B().footer }) }) }), []),
                    q = K({ id: 'entity-names.label-artists-list' }),
                    J = [];
                if (
                    (M.isNeededToLoad && J.push(M.getData({ labelId: Number(t), page: 0, pageSize: 20, preloadedArtists: s })),
                    z && J.push(F({ labelId: Number(t), preloadedLabel: i, withLabelEntities: !1 })),
                    J.length && (0, a.use)(Promise.allSettled(J)),
                    M.isRejected && !M.isNotFound)
                )
                    return (0, n.jsx)(v.SomethingWentWrong, {});
                let Z = M.isShimmerVisible ? 20 : M.totalCount;
                return (0, n.jsx)(u.a, {
                    shouldTrackIncomingDeeplink: !0,
                    pageId: c.AppScreen.LabelArtists,
                    pageIdForFrom: x.b.LABEL_ARTISTS,
                    children: (0, n.jsx)(h.h, {
                        scrollElement: V,
                        outerTitle: G,
                        children: (0, n.jsxs)('div', {
                            className: B().root,
                            'data-test-id': f.Xk.label.LABEL_ARTISTS_PAGE,
                            children: [
                                (0, n.jsx)(E.Y, {
                                    variant: E.V.TEXT,
                                    withForwardControl: !1,
                                    withBackwardControl: Y.canBack,
                                    className: B().header,
                                    children: (0, n.jsx)(p.t, { variant: 'h1', weight: 'bold', size: 'xl', lineClamp: 1, children: G }),
                                }),
                                (0, n.jsx)(m.F, {
                                    blockId: b.U.ARTISTS,
                                    blockType: b.U.ARTISTS,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: M.totalCount,
                                    children: (0, n.jsx)(y.$, {
                                        className: (0, r.$)(B().scrollContainer, B().important),
                                        listClassName: B().content,
                                        itemClassName: B().item,
                                        customComponents: $,
                                        itemContentCallback: (e) => {
                                            let t = M.items[e],
                                                i = K({ id: 'loading-messages.entity-is-loading' }, { entityName: K({ id: 'entity-names.artist' }) });
                                            return t
                                                ? (0, n.jsx)(
                                                      d.B,
                                                      {
                                                          objectType: c.DomainObjectType.Artist,
                                                          objectId: t.id,
                                                          objectPosX: 1,
                                                          objectPosY: e + 1,
                                                          children: (0, n.jsx)(g.a, { playbackBlockId: '', artist: t, contentLinesCount: 4 }, t.id),
                                                      },
                                                      t.id,
                                                  )
                                                : (0, n.jsx)(R.V, { 'aria-label': i, round: !0, centered: !0, linesCount: 4 });
                                        },
                                        totalCount: Z,
                                        initialItemCount: Z,
                                        onGetDataByPage: X,
                                        pageSize: 20,
                                        totalRequests: M.requestsCount,
                                        handleRef: H,
                                        context: { listAriaLabel: q },
                                        isMobileLayout: W,
                                        useWindowScroll: W,
                                    }),
                                }),
                            ],
                        }),
                    }),
                });
            });
            var w = i(1952),
                M = i(1698);
            let U = () => {
                let e = (0, A.W)(),
                    { formatMessage: t } = (0, l.A)(),
                    i = t({ id: 'loading-messages.entity-is-loading' }, { entityName: t({ id: 'entity-names.artist' }) });
                return (0, n.jsx)(h.h, {
                    scrollElement: null,
                    children: (0, n.jsxs)('div', {
                        className: B().root,
                        children: [
                            (0, n.jsx)(E.Y, {
                                variant: E.V.TEXT,
                                withForwardControl: !1,
                                withBackwardControl: e.canBack,
                                children: (0, n.jsx)(w.W, { className: B().shimmerTitle, radius: 'l' }),
                            }),
                            (0, n.jsx)('div', {
                                className: (0, r.$)(B().scrollContainer, B().important, B().shimmerScrollContainer),
                                children: (0, n.jsx)('div', {
                                    className: B().content,
                                    children: (0, n.jsx)(M.e, {
                                        isActive: !0,
                                        itemClassName: B().item,
                                        'aria-label': i,
                                        round: !0,
                                        centered: !0,
                                        linesCount: 4,
                                        count: 20,
                                    }),
                                }),
                            }),
                        ],
                    }),
                });
            };
            var z = i(21438);
            let F = () => {
                let e = (0, o.useSearchParams)().get('labelId');
                return ((e && (0, z.L)(e)) || (0, o.notFound)(), (0, n.jsx)(a.Suspense, { fallback: (0, n.jsx)(U, {}), children: (0, n.jsx)(D, { labelId: e }) }));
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
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 3089, 3418, 692, 1191, 3776, 8917, 6706, 4771, 4487, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 1924, 9306, 9202, 5200, 1424,
                3317, 5847, 2591, 5703, 763, 2670, 7358,
            ],
            () => e((e.s = 72674)),
        ),
            (_N_E = e.O()));
    },
]);

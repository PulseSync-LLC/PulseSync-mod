(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [79],
    {
        108: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => a });
            var s = i(50987),
                r = i(64485);
            let a = (e, t) => {
                let { formatMessage: i } = (0, s.A)();
                if (e)
                    switch (t) {
                        case r._.AUDIOBOOK:
                            return i({ id: 'non-music.shelf-unsubscribe' });
                        case r._.FAIRY_TALE:
                            return i({ id: 'interface-actions.do-not-like' });
                        default:
                            return i({ id: 'interface-actions.subscribed' });
                    }
                switch (t) {
                    case r._.AUDIOBOOK:
                        return i({ id: 'non-music.shelf-subscribe' });
                    case r._.FAIRY_TALE:
                        return i({ id: 'interface-actions.like' });
                    default:
                        return i({ id: 'interface-actions.subscribe' });
                }
            };
        },
        3099: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'Chart_root__ODed_',
                position: 'Chart_position__7UNY9',
                position_disliked: 'Chart_position_disliked__HzjC7',
                position_disabled: 'Chart_position_disabled__poZzD',
                progress: 'Chart_progress__sGj4s',
                progress_up: 'Chart_progress_up__y083c',
                progress_same: 'Chart_progress_same__Cnbdb',
                progress_down: 'Chart_progress_down__lv_ae',
                progress_crown: 'Chart_progress_crown__o__Zm',
                progress_new: 'Chart_progress_new__7DobI',
                progress_disliked: 'Chart_progress_disliked__maVAk',
                progress_disabled: 'Chart_progress_disabled__JoFqG',
                positionShimmer: 'Chart_positionShimmer__6Abak',
            };
        },
        5048: (e, t, i) => {
            'use strict';
            i.d(t, { b: () => a });
            var s = i(64485),
                r = i(15077);
            let a = (e) => {
                switch (e) {
                    case s._.PODCAST:
                        return r.c.PODCAST;
                    case s._.AUDIOBOOK:
                        return r.c.AUDIOBOOK;
                    case s._.FAIRY_TALE:
                        return r.c.FAIRY_TALE;
                    default:
                        return r.c.ALBUM;
                }
            };
        },
        10079: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => Q });
            var s = i(88800),
                r = i(65724),
                a = i(84961),
                n = i(53548),
                l = i(50987),
                o = i(80822),
                c = i(84807),
                d = i(7600),
                u = i(52104),
                _ = i(17392),
                m = i(18593),
                p = i(64485),
                h = i(18755),
                A = i(65840),
                b = i(71142),
                x = i(19696),
                C = i(15757),
                v = i(24767),
                k = i(60757),
                g = i(29008),
                T = i(92966),
                N = i(56651),
                y = i(13946),
                L = i(43443),
                j = i(5407),
                O = i(57934),
                I = i(84384),
                f = i(4795),
                P = i(87762),
                M = i(32414),
                E = i(78940),
                B = i(55693),
                R = i(39079),
                S = i(72288),
                U = i(52726),
                w = i(86298),
                z = i(81877),
                D = i(90224),
                K = i(49738),
                F = i(91292),
                G = i(56862),
                V = i(16704),
                H = i(56446),
                W = i(36207),
                Y = i(41918);
            let $ = { mainAxis: -26, alignmentAxis: -16 },
                q = { isEnabled: !0, width: 20, height: 8, tipRadius: 2, fill: 'var(--ym-background-color-primary-enabled-tooltip)' };
            var X = i(60756),
                J = i(28304),
                Z = i.n(J);
            let Q = (0, a.PA)((e) => {
                let {
                        className: t,
                        children: i,
                        album: a,
                        contentLinesCount: J,
                        playbackBlockId: Q,
                        withLikesCount: ee,
                        withChart: et,
                        withAddition: ei = !0,
                        withArtistName: es = !0,
                        releaseDateFormatter: er = M.s,
                    } = e,
                    ea = (0, c.D)(),
                    {
                        user: en,
                        trailer: el,
                        settings: { isMobile: eo },
                        albumCPA: { isPlusCPAEnabled: ec },
                        paywall: { modal: ed },
                    } = (0, S.g)(),
                    { from: eu, utmLink: e_ } = (0, I.f)({ blockId: Q, contextId: a.id, contextType: m.K.Album, utmForPageIds: a.artistIds }),
                    { formatMessage: em, formatDate: ep } = (0, l.A)(),
                    { sendLikeSearchFeedback: eh, sendNavigateSearchFeedback: eA, sendPlaySearchFeedback: eb } = (0, B.z)(),
                    [ex, eC] = (0, n.useState)(!1),
                    [ev, ek] = (0, n.useState)(!1),
                    [eg, eT] = (0, n.useState)(!1),
                    eN = (0, d.S)(),
                    ey = (0, u.g)(),
                    eL = (0, T.K)(a),
                    ej = (0, N.A)(a),
                    eO = (0, E.Z)(a.url),
                    [eI, ef] = (0, n.useState)(!1),
                    eP = (0, O.F)(),
                    [eM, eE] = (0, n.useState)(!1),
                    eB = (0, j.P)(),
                    { pageAlbumId: eR } = (0, P.T)(),
                    eS = ec({ pageAlbumId: eR, albumId: a.id, isNonMusic: a.isNonMusic }),
                    eU = (0, f.N)(),
                    ew = a.isAvailableOnlyForPlus && !a.isUnsafeLegal && !a.isLegalRejected,
                    ez = ew && !eo,
                    eD = !a.isCoverRestrictedByContentSettings && (a.isAvailable || ez || a.isAudiobook),
                    eK = (0, h.c)((e) => {
                        if ((e.stopPropagation(), eB())) return void e.preventDefault();
                        (el.openAlbumTrailer(a.id), eP(o.DomainObjectType.Album, String(a.id)));
                    }),
                    eF = a.type === p._.SINGLE ? em({ id: 'entity-names.single' }) : void 0,
                    eG = a.releaseDate ? ep(a.releaseDate, er()) : void 0,
                    eV = ((e) => {
                        let t = e.filter((e) => !!e).join(' \xb7 ');
                        return 0 === t.length ? null : t;
                    })([null != eG ? eG : a.year, eF]),
                    eH = (0, g.r)(a.type),
                    eW = (0, n.useMemo)(() => {
                        var e;
                        let t = a.isLiked ? em({ id: 'entity-names.has-your-like' }) : '';
                        return ''
                            .concat(eH, ' ')
                            .concat(a.title, ' ')
                            .concat(null != (e = a.version) ? e : '', ' ')
                            .concat(t);
                    }, [eH, em, a.title, a.isLiked, a.version]),
                    { isPlaying: eY, togglePlay: e$ } = (0, R.D)({
                        playContextParams: { contextData: { type: m.K.Album, meta: { id: a.id }, from: eu, utmLink: e_ }, loadContextMeta: !0 },
                    }),
                    eq = (0, k.c)({ album: a, callback: eO }),
                    eX = (0, k.c)({ album: a, callback: e$ }),
                    eJ = (0, h.c)((e) => {
                        (eN({ to: o.AppScreen.AlbumScreen }), null == eA || eA(), eq(e));
                    }),
                    eZ = (0, h.c)(() => {
                        if (!eB()) {
                            if (eU) return void ed.open();
                            (ev || eY || (ek(!0), null == eb || eb()), eX(), eY || ey());
                        }
                    }),
                    eQ = (0, h.c)(() => {
                        (ex || a.isLiked || (eC(!0), null == eh || eh()), eL());
                    }),
                    e0 = (0, h.c)((e) => {
                        (eT(e), ef(e));
                    }),
                    e8 = (0, n.useMemo)(() => {
                        var e;
                        return (0, s.jsxs)(v.t, {
                            className: (0, r.$)(Z().title, { [Z().title_withVersion]: a.version, [Z().title_withChart]: et }),
                            variant: 'div',
                            type: 'entity',
                            size: 's',
                            weight: 'medium',
                            lineClamp: 2,
                            'aria-hidden': !0,
                            'data-test-id': _.Kq.album.ALBUM_TITLE,
                            children: [
                                (0, s.jsx)(F.N, {
                                    'aria-label': ''.concat(a.title, ' ').concat(null != (e = a.version) ? e : ''),
                                    className: Z().titleLink,
                                    href: a.url,
                                    tabIndex: -1,
                                    onClick: eJ,
                                    'data-test-id': _.Kq.album.ALBUM_TITLE_LINK,
                                    children: a.title,
                                }),
                                a.version &&
                                    (0, s.jsx)(v.t, {
                                        className: Z().version,
                                        variant: 'span',
                                        'data-test-id': _.Kq.album.ALBUM_VERSION,
                                        children: ' '.concat(a.version),
                                    }),
                            ],
                        });
                    }, [a.title, a.url, a.version, eJ, et]),
                    e9 = (0, n.useMemo)(() => {
                        var e;
                        return (0, s.jsx)(F.N, {
                            className: Z().srTitleLink,
                            href: a.url,
                            onClick: eJ,
                            children: ''.concat(a.title, ' ').concat(null != (e = a.version) ? e : ''),
                        });
                    }, [a.title, a.url, a.version, eJ]),
                    e4 = (0, n.useMemo)(() => {
                        var e;
                        if (null == a || null == (e = a.trailer) ? void 0 : e.isAvailable)
                            return (0, s.jsx)(
                                W.n,
                                {
                                    children: (0, s.jsx)(
                                        H.k,
                                        { className: (0, r.$)(Z().trailerButton, Z().control), radius: 'round', size: 's', iconSize: 'xxs', onClick: eK },
                                        a.getKey('TrailerButton'),
                                    ),
                                },
                                a.getKey('AlbumCardTrailerTooltip'),
                            );
                    }, [a, eK]),
                    e7 = (0, n.useMemo)(
                        () =>
                            (0, s.jsx)(
                                X.x,
                                {
                                    album: a,
                                    onOpenChange: e0,
                                    open: eg,
                                    className: (0, r.$)(Z().menuButton, Z().control),
                                    icon: (0, s.jsx)(x.t, { size: 'xxs', variant: 'more' }),
                                    size: 's',
                                    variant: Y.z.CARD,
                                    'data-test-id': _.Kq.album.ALBUM_CONTEXT_MENU_BUTTON,
                                },
                                a.getKey('AlbumContextMenu'),
                            ),
                        [a, e0, eg],
                    ),
                    e5 = (0, n.useCallback)(
                        () =>
                            (0, s.jsx)(
                                V.D,
                                {
                                    className: (0, r.$)(Z().playButton, Z().control),
                                    buttonVariant: 'default',
                                    withHover: !1,
                                    iconSize: 'xl',
                                    variant: 'filled',
                                    onClick: eZ,
                                    isPlaying: eY,
                                    disabled: ez,
                                },
                                a.getKey('PlayButton'),
                            ),
                        [ez, a, eY, eZ],
                    ),
                    e6 = (0, n.useMemo)(
                        () =>
                            ez
                                ? (0, s.jsx)(U.S, {
                                      className: Z().buyPlusPopover,
                                      buttonText: em({ id: 'interface-actions.more-details' }),
                                      isNested: !0,
                                      placement: 'top-start',
                                      isOpened: eM,
                                      onOpenChange: eE,
                                      textVariant: 'album',
                                      albumTextVariant: a.type,
                                      arrowProps: q,
                                      offsetOptions: $,
                                      renderChildren: e5,
                                  })
                                : e5(),
                        [ez, eM, eE, em, e5, a.type],
                    ),
                    e2 = (0, A.L)(() => {
                        if (ez) return;
                        let e = !eS && !en.isAuthorized;
                        return (0, s.jsx)(
                            K.c,
                            {
                                className: (0, r.$)(Z().likeButton, Z().control),
                                isLiked: a.isLiked,
                                onClick: eQ,
                                variant: 'default',
                                size: 's',
                                iconSize: 'xxs',
                                disabled: e,
                            },
                            a.getKey('LikeButton'),
                        );
                    }),
                    e1 = (0, n.useMemo)(() => {
                        if (!ez)
                            return (0, s.jsx)(
                                G.O,
                                { onClick: ej, isPinned: a.isPinned, className: (0, r.$)(Z().pinButton, Z().control), withRipple: !1, isDisabled: ez },
                                a.getKey('PinButton'),
                            );
                    }, [a, ez, ej]),
                    e3 = (0, n.useMemo)(() => {
                        if (a.isAvailable || ez)
                            return (0, s.jsx)(b.h, {
                                isVisible: eg || eI || eM,
                                className: Z().controls,
                                playControl: e6,
                                likeControl: e2,
                                menuControl: e7,
                                pinControl: e1,
                                trailerControl: e4,
                            });
                    }, [a, eg, eI, e7, e4, eM, e6, e2, e1, ez]),
                    te = (0, n.useMemo)(
                        () =>
                            (0, s.jsx)(C.t, {
                                className: Z().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': _.Kq.album.ALBUM_CARD,
                                children: (0, s.jsxs)('div', {
                                    className: Z().coverBlock,
                                    onClick: eJ,
                                    children: [
                                        (0, s.jsx)(z.B, {
                                            className: Z().image,
                                            src: a.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: eW,
                                            withAvatarReplace: !0,
                                            isAvailable: eD,
                                            'aria-hidden': !0,
                                        }),
                                        ew && (0, s.jsx)(x.t, { variant: 'plusBadge', className: Z().plusBadge }),
                                        e3,
                                    ],
                                }),
                            }),
                        [eJ, a.coverUri, eD, eW, e3, ew],
                    );
                return (0, s.jsxs)(b.M, {
                    ref: ea,
                    className: (0, r.$)(Z().root, { [Z().root_withChart]: et }, t),
                    'aria-label': eW,
                    explicitMarkComponent:
                        a.explicitDisclaimer &&
                        (0, s.jsx)(
                            D.N,
                            { className: Z().explicitMark, getDescriptionTexts: a.getDescriptionTexts, variant: a.explicitDisclaimer },
                            a.getKey('AlbumCardExplicitMarkIcon'),
                        ),
                    title: e8,
                    srTitle: e9,
                    contentLinesCount: J,
                    view: te,
                    description:
                        es &&
                        (0, s.jsx)(
                            y.i,
                            { className: Z().artists, artists: a.artists, lineClamp: 1, linkClassName: Z().artistLink, captionSize: 's' },
                            a.getKey('description'),
                        ),
                    chart:
                        et &&
                        a.chart &&
                        (0, s.jsx)(L.t, { withIcon: !0, className: Z().chart, position: a.chart.position, progress: a.chart.progress }, a.getKey('chart')),
                    'data-test-id': _.Kq.album.ALBUM_ITEM,
                    children: [
                        ei && eV && (0, s.jsx)(v.t, { className: Z().addition, variant: 'div', type: 'entity', size: 's', weight: 'medium', lineClamp: 1, children: eV }),
                        ee &&
                            !!a.actualLikesCount &&
                            (0, s.jsx)(w.x, {
                                className: Z().likeTextButton,
                                ariaLabel: em({ id: 'entity-names.likes-counter' }, { counter: a.actualLikesCount }),
                                likesCount: a.actualLikesCount,
                                isLiked: a.isLiked,
                                handleLikeClick: eL,
                            }),
                        i,
                    ],
                });
            });
        },
        15526: (e) => {
            e.exports = { descriptionTextItem: 'DescriptionTextsDisclaimer_descriptionTextItem__XtzRU' };
        },
        17332: (e) => {
            e.exports = { explicitMark: 'ExplicitMarkIcon_explicitMark__0BPeQ' };
        },
        18278: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => c });
            var s = i(88800),
                r = i(53548),
                a = i(17392),
                n = i(24767),
                l = i(15526),
                o = i.n(l);
            let c = (e) => {
                let { getDescriptionTexts: t, entityId: i } = e,
                    [l, c] = (0, r.useState)(null);
                if (
                    ((0, r.useEffect)(() => {
                        t && t().then(c);
                    }, [t]),
                    l)
                )
                    return l.map((e, t) =>
                        (0, s.jsx)(
                            n.t,
                            {
                                className: o().descriptionTextItem,
                                variant: 'div',
                                type: 'text',
                                size: 'm',
                                weight: 'normal',
                                'data-test-id': a.S7.DESCRIPTION_TEXT,
                                children: e,
                            },
                            ''.concat(i, '-descpription-text-').concat(t),
                        ),
                    );
            };
        },
        25883: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => l });
            var s = i(88800),
                r = i(84961),
                a = i(33719),
                n = i(5048);
            let l = (0, r.PA)((e) => {
                let { album: t, closeToast: i } = e,
                    r = (0, n.b)(t.type);
                return (0, s.jsx)(a.k, {
                    closeToast: i,
                    entityVariant: r,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    entityTitle: t.title,
                    isPinned: t.isPinned,
                    radius: 's',
                });
            });
        },
        28304: (e) => {
            e.exports = {
                controls: 'AlbumCard_controls__yuO40',
                cover: 'AlbumCard_cover__zXmdl',
                root: 'AlbumCard_root__vP6k4',
                srTitleLink: 'AlbumCard_srTitleLink__TxBNz',
                root_withChart: 'AlbumCard_root_withChart__J2SZv',
                artists: 'AlbumCard_artists__phKco',
                likeTextButton: 'AlbumCard_likeTextButton__2AQd9',
                coverBlock: 'AlbumCard_coverBlock__94ZzY',
                image: 'AlbumCard_image__Mm55s',
                titleLink: 'AlbumCard_titleLink__u_WLG',
                title: 'AlbumCard_title__8YvhT',
                title_withVersion: 'AlbumCard_title_withVersion__NClAp',
                title_withChart: 'AlbumCard_title_withChart__PVOiJ',
                chart: 'AlbumCard_chart__gASdj',
                version: 'AlbumCard_version__h2aJz',
                artistLink: 'AlbumCard_artistLink__uPR_2',
                playButton: 'AlbumCard_playButton__mYK9R',
                likeButton: 'AlbumCard_likeButton__9B9C0',
                menuButton: 'AlbumCard_menuButton__pxkA6',
                pinButton: 'AlbumCard_pinButton__Mdi_E',
                trailerButton: 'AlbumCard_trailerButton__typHh',
                control: 'AlbumCard_control__qx7Xh',
                plusBadge: 'AlbumCard_plusBadge__i0FkP',
                buyPlusPopover: 'AlbumCard_buyPlusPopover__Kb79C',
            };
        },
        29008: (e, t, i) => {
            'use strict';
            i.d(t, { c: () => n, r: () => l });
            var s = i(53548),
                r = i(50987),
                a = i(64485),
                n = (function (e) {
                    return ((e.PIN = 'pin'), e);
                })({});
            let l = (e, t) => {
                let { formatMessage: i } = (0, r.A)();
                return (0, s.useMemo)(() => {
                    switch (e) {
                        case a._.SINGLE:
                            return i({ id: 'entity-names.single' });
                        case a._.PODCAST:
                            return i({ id: 'entity-names.podcast' });
                        case a._.AUDIOBOOK:
                            if ('pin' === t) return i({ id: 'entity-names.book' });
                            return i({ id: 'entity-names.audio' });
                        case a._.FAIRY_TALE:
                            return i({ id: 'entity-names.fairy-tale' });
                        default:
                            return i({ id: 'entity-names.album' });
                    }
                }, [e, i, t]);
            };
        },
        32414: (e, t, i) => {
            'use strict';
            i.d(t, { s: () => s });
            let s = () => ({ year: 'numeric', month: 'long', day: 'numeric' });
        },
        37438: (e) => {
            e.exports = { root: 'TooltipWithTitle_root__7jLY3', text: 'TooltipWithTitle_text__ElBtq', description: 'TooltipWithTitle_description__HsGcR' };
        },
        41918: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => s });
            var s = (function (e) {
                return ((e.PAGE = 'PAGE'), (e.CARD = 'CARD'), e);
            })({});
        },
        43443: (e, t, i) => {
            'use strict';
            i.d(t, { t: () => p });
            var s = i(88800),
                r = i(65724),
                a = i(84961),
                n = i(53548),
                l = i(50987),
                o = i(17392),
                c = i(88333),
                d = i(19696),
                u = i(24767),
                _ = i(3099),
                m = i.n(_);
            let p = (0, a.PA)((e) => {
                let {
                        progress: t,
                        withIcon: i,
                        withCrownIcon: a,
                        position: _,
                        weight: p = 'normal',
                        isDisliked: h,
                        isDisabled: A,
                        className: b,
                        positionClassName: x,
                    } = e,
                    { formatMessage: C } = (0, l.A)(),
                    v = t || i,
                    k = (0, n.useMemo)(() => {
                        if (a) return 'crown';
                        switch (t) {
                            case c._.UP:
                                return 'chartUp';
                            case c._.DOWN:
                                return 'chartDown';
                            case c._.NEW:
                                return 'chartNew';
                            default:
                                return 'chartSame';
                        }
                    }, [t, a]),
                    g = (0, n.useMemo)(() => {
                        switch (t) {
                            case c._.UP:
                                return C({ id: 'entity-names.chart-up' });
                            case c._.DOWN:
                                return C({ id: 'entity-names.chart-down' });
                            case c._.NEW:
                                return C({ id: 'entity-names.chart-new' });
                            default:
                                return C({ id: 'entity-names.chart-same' });
                        }
                    }, [C, t]),
                    T = a ? 'crown' : t;
                return (0, s.jsxs)('div', {
                    className: (0, r.$)(m().root, b),
                    'data-test-id': o.OA.chart.CHART_PROGRESS,
                    children: [
                        (0, s.jsx)(u.t, {
                            variant: 'div',
                            weight: p,
                            type: 'entity',
                            size: 'm',
                            className: (0, r.$)(m().position, x, { [m().position_disliked]: h, [m().position_disabled]: A }),
                            'data-test-id': o.OA.chart.CHART_PROGRESS_POSITION,
                            children: _,
                        }),
                        v &&
                            (0, s.jsx)(d.t, {
                                variant: k,
                                size: 'xxs',
                                'aria-label': g,
                                className: (0, r.$)(m().progress, m()['progress_'.concat(T)], { [m().progress_disliked]: h, [m().progress_disabled]: A }),
                                'data-test-id': o.OA.chart.CHART_PROGRESS_ICON,
                            }),
                    ],
                });
            });
        },
        44988: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => d });
            var s = i(88800),
                r = i(84961),
                a = i(17392),
                n = i(19696),
                l = i(42551),
                o = i(108),
                c = i(72288);
            let d = (0, r.PA)((e) => {
                let { isLiked: t, onClick: i, className: r, iconClassName: d, albumType: u, disabled: _ } = e,
                    { user: m } = (0, c.g)(),
                    p = t ? 'liked' : 'like',
                    h = (0, o.$)(t, u);
                return (0, s.jsx)(l.Dr, {
                    className: r,
                    onClick: i,
                    icon: (0, s.jsx)(n.t, { className: d, variant: p, size: 'xxs' }),
                    'aria-pressed': t,
                    disabled: _ || !m.isAuthorized,
                    'data-test-id': a.S7.CONTEXT_MENU_SUBSCRIBE_BUTTON,
                    children: h,
                });
            });
        },
        52150: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => s });
            let s = (0, i(53548).createContext)({ pageAlbumId: void 0 });
        },
        56651: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => _ });
            var s = i(88800),
                r = i(96706),
                a = i(53548),
                n = i(50987),
                l = i(29595),
                o = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(25883);
            let _ = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, o.l)(),
                    { formatMessage: _ } = (0, n.A)(),
                    [m, p] = (0, a.useState)(!1);
                return (0, a.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, s.jsx)(d.h, { error: _({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (m) return;
                    let a = { ...(0, r.HO)(e), url: e.url, isPinned: !e.isPinned };
                    p(!0);
                    let n = await e.togglePin();
                    (p(!1),
                        n
                            ? i((0, s.jsx)(u.l, { album: a }), { containerId: l.u.INFO })
                            : i((0, s.jsx)(d.h, { error: _({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [e, _, i, m, t.isAuthorized]);
            };
        },
        60756: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => X });
            var s = i(88800),
                r = i(84961),
                a = i(53548),
                n = i(50987),
                l = i(80822),
                o = i(31266),
                c = i(94394),
                d = i(17392),
                u = i(18755),
                _ = i(65840),
                m = i(42551),
                p = i(67317),
                h = i(29595),
                A = i(74965),
                b = i(72288),
                x = i(66943),
                C = i(92966),
                v = i(56651),
                k = i(48749),
                g = i(22505),
                T = i(5407),
                N = i(64284),
                y = i(98427),
                L = i(9618),
                j = i(87762),
                O = i(95210),
                I = i(47964),
                f = i(46936),
                P = i(97956),
                M = i(98953),
                E = i(32721),
                B = i(18130),
                R = i(74648),
                S = i(19696);
            let U = (0, r.PA)((e) => {
                let { isFinished: t, onClick: i, className: r } = e,
                    { user: n } = (0, b.g)(),
                    l = (0, a.useMemo)(
                        () => (t ? (0, s.jsx)(R.A, { id: 'interface-actions.mark-all-non-listened' }) : (0, s.jsx)(R.A, { id: 'interface-actions.mark-all-listened' })),
                        [t],
                    );
                return (0, s.jsx)(m.Dr, {
                    className: r,
                    onClick: i,
                    icon: (0, s.jsx)(S.t, { variant: 'check', size: 'xxs' }),
                    disabled: !n.isAuthorized,
                    'data-test-id': d.S7.CONTEXT_MENU_MARK_ALL_LISTENED_BUTTON,
                    children: l,
                });
            });
            var w = i(93091),
                z = i(27817),
                D = i(74064),
                K = i(44988),
                F = i(81066),
                G = i(18278),
                V = i(41918),
                H = i(7600),
                W = i(18593),
                Y = i(84384),
                $ = i(15425);
            // for PulseSync: BEGIN imports for native addon context menu items
            var pulseSyncMenuJsx = s,
                pulseSyncMenuItems = m,
                pulseSyncMenuIcons = S;
            // for PulseSync: END imports for native addon context menu items
            // for PulseSync: BEGIN refresh the album menu when native addon slots change
            const PulseSyncAlbumMenuItems = (0, r.PA)(({ inject, items }) => {
                const [, refresh] = (0, a.useReducer)((revision) => revision + 1, 0);
                (0, a.useEffect)(() => {
                    const onNativeSlotChange = (event) => {
                        if (event.detail === 'albumContextMenu') refresh();
                    };
                    document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    refresh();
                    return () => document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                }, []);
                return inject(items);
            });
            const pulseSyncRenderMenuItems = (inject, items) => (0, pulseSyncMenuJsx.jsx)(PulseSyncAlbumMenuItems, { inject, items });
            // for PulseSync: END refresh the album menu when native addon slots change
            // for PulseSync: BEGIN download-to-file action in the album context menu
            var pulseSyncMst = i(40753);
            const pulseSyncDownloadAlbumToFile = (0, r.PA)(({ album }) => {
                const download = (0, a.useCallback)(async () => {
                    let logger;
                    try {
                        if (!album?.id || !(0, pulseSyncMst._n)(album)) return;
                        const { albumResource, modelActionsLogger } = (0, pulseSyncMst._$)(album);
                        logger = modelActionsLogger;
                        const albumId = album.id;
                        const result = await albumResource.getAlbumWithTracksIds({ albumId, resumeStream: !1 });
                        if (!(0, pulseSyncMst._n)(album)) return;
                        const trackIds = (result?.volumes ?? [])
                            .flat()
                            .filter((track) => track?.id)
                            .map((track) => `${track.id}:${albumId}`);
                        if (!trackIds.length) return;
                        const artists = Array.isArray(album.artists)
                            ? album.artists.map((artist) => artist.name).filter(Boolean).join(', ')
                            : album.artistName;
                        const type = album.type ?? 'album';
                        const name = ['album', 'single'].includes(type) && artists ? [artists, album.title].join(' — ') : album.title;
                        window.musicDesktop?.pulsesync.downloads.tracks?.(trackIds, type, name);
                    } catch (error) {
                        logger?.error(error);
                    }
                }, [album]);
                return (0, s.jsx)(m.Dr, {
                    onClick: download,
                    disabled: !album?.id,
                    icon: (0, s.jsx)(S.t, { variant: 'download', size: 'xxs' }),
                    children: 'Скачать в файл',
                });
            });
            // for PulseSync: END download-to-file action in the album context menu
            let q = (0, r.PA)((e) => {
                    let { album: t } = e,
                        {
                            trailer: i,
                            albumCPA: { isPlusCPAPlayerBarEnabled: r },
                        } = (0, b.g)(),
                        { shouldShowBuySubscriptionModal: a, showBuySubscriptionModal: n } = (0, L.q)(),
                        o = (0, T.P)(),
                        c = (0, H.S)(),
                        { utmLink: d } = (0, Y.f)({ blockId: N.U.ALBUM, contextType: W.K.Album, contextId: t.id }),
                        _ = r(t.id, t.isNonMusic),
                        m = (0, u.c)(() => {
                            if (a && !_) return void n();
                            o() || (i.setUtmLink(d), i.openAlbumTrailer(t.id), c({ to: l.AppScreen.TrailerScreen }));
                        });
                    return (0, s.jsx)($.N, { onClick: m, disabled: !t.isAvailable });
                }),
                X = (0, r.PA)((e) => {
                    var t;
                    let { album: i, children: r, onOpenChange: R, open: S, wrapperClassName: H, variant: W, ...Y } = e,
                        { shouldShowBuySubscriptionModal: $, showBuySubscriptionModal: X } = (0, L.q)(),
                        {
                            settings: { isMobile: J },
                            user: Z,
                            experiments: Q,
                            albumCPA: { isPlusCPAEnabled: ee, isPlusCPAPlayerBarEnabled: et },
                        } = (0, b.g)(),
                        ei = (0, C.K)(i),
                        es = (0, v.A)(i),
                        er = ''.concat(N.U.ALBUM, '-').concat(i.id),
                        ea = i.isNonMusic && W === V.z.PAGE,
                        en = Q.checkExperiment(P.z.WebEditorsFeatures, 'on'),
                        el = !i.isNonMusic && !Q.checkExperiment(P.z.WebNextProductWithoutRecommendation, 'on'),
                        { formatMessage: eo } = (0, n.A)(),
                        ec = (0, T.P)(),
                        { pageAlbumId: ed } = (0, j.T)(),
                        eu = ee({ pageAlbumId: ed, albumId: i.id, isNonMusic: i.isNonMusic }),
                        e_ = et(i.id, i.isNonMusic),
                        em = (() => {
                            let { user: e, album: t, fullscreenPlayer: i } = (0, b.g)(),
                                { notify: r } = (0, A.l)(),
                                { formatMessage: l } = (0, n.A)();
                            return (0, a.useCallback)(async () => {
                                var a, n;
                                if (!t) return;
                                let o = i.isOpened ? h.u.FULLSCREEN_ERROR : h.u.ERROR;
                                return e.isAuthorized
                                    ? (await t.setListeningFinishedStatus()) !== p.T.OK
                                        ? void r((0, s.jsx)(x.h, { error: l({ id: 'error-messages.error-during-action' }) }), { containerId: o })
                                        : void (null == (n = t.meta) || n.updateFinished(!(null == (a = t.meta) ? void 0 : a.listeningFinished)))
                                    : void r((0, s.jsx)(x.h, { error: l({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o });
                            }, [l, r, t, e.isAuthorized, i.isOpened]);
                        })(),
                        { shareLink: ep, pathname: eh } = (0, B.b)('/album/:albumId', { params: { albumId: i.id } }),
                        eA = (0, k.A)({ entityVariant: f.D.ALBUM, urlParams: { id: i.id } }),
                        { isPlaying: eb, togglePlay: ex } = (0, I.B)({
                            seeds: null != (t = null == i ? void 0 : i.seeds) ? t : [],
                            pageIdForFrom: y.b.RADIO,
                            blockIdForFrom: er,
                            parentContextId: i.id,
                        }),
                        eC = (0, u.c)(() => {
                            if ($ && Z.isAuthorized) return void X();
                            !ec() && (eb || ex());
                        });
                    (0, O.N)(S);
                    let ev = (0, a.useMemo)(() => {
                            if (!J) return (0, s.jsx)(z.L, { onClick: es, isPinned: i.isPinned });
                        }, [i.isPinned, es, J]),
                        ek = (0, a.useMemo)(() => {
                            let e = !eu && !Z.isAuthorized;
                            return i.isNonMusic
                                ? (0, s.jsx)(K.U, { onClick: ei, isLiked: i.isLiked, albumType: i.type })
                                : (0, s.jsx)(w.T, { onClick: ei, isLiked: i.isLiked, disabled: e });
                        }, [i.isLiked, i.type, ei, i.isNonMusic, Z.isAuthorized, eu]),
                        eg = (0, _.L)(() => {
                            var e;
                            if (!i.isNonMusic && (null == (e = i.trailer) ? void 0 : e.isAvailable))
                                return (0, s.jsx)(o.F, {
                                    blockType: l.EntityTypes.Menu,
                                    blockId: l.EntityTypes.Menu,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: 1,
                                    children: (0, s.jsx)(c.B, {
                                        objectType: l.DomainObjectType.Album,
                                        objectId: String(i.id),
                                        objectPosX: 1,
                                        objectPosY: 1,
                                        children: (0, s.jsx)(q, { album: i }),
                                    }),
                                });
                        }),
                        eT = (0, a.useMemo)(() => {
                            if (el) return (0, s.jsx)(F.C, { onClick: eC, disabled: !i.isAvailable || (e_ && J), variant: E.I.ALBUM, onOpenMenuChange: R });
                        }, [i.isAvailable, eC, el, R, e_, J]),
                        eN = { variant: M.Y.ALBUM, id: i.id, title: i.title, path: eh, albumArtistName: i.artistName, albumArtistId: i.artistId };
                    // for PulseSync: BEGIN album context and native addon menu item rendering
                    const pulseSyncInjectAlbumMenuItems = (items) =>
                        window.pulsesyncApi?.injectNativeSlotItems?.('albumContextMenu', items, {
                            eventDetail: {
                                id: String(i.id),
                                url: eh,
                                ...(i.title ? { title: String(i.title) } : {}),
                            },
                            renderItem: ({ key, payload, activate }) => {
                                const label = String(payload?.label ?? '').trim(),
                                    icon = String(payload?.icon ?? '').trim();
                                if (!label || !icon) return null;
                                return (0, pulseSyncMenuJsx.jsx)(
                                    pulseSyncMenuItems.Dr,
                                    {
                                        icon: (0, pulseSyncMenuJsx.jsx)(pulseSyncMenuIcons.t, { variant: icon, size: 'xxs' }),
                                        onClick: () => {
                                            activate();
                                            R?.(!1);
                                        },
                                        children: label,
                                        'data-pulsesync-addon-menu-item': '',
                                    },
                                    key,
                                );
                            },
                        }) ?? items;
                    // for PulseSync: END album context and native addon menu item rendering
                    return (0, s.jsxs)(m.W1, {
                        isMobile: J,
                        offsetOptions: 10,
                        open: S,
                        onOpenChange: R,
                        ariaLabel: eo({ id: 'interface-actions.context-menu' }),
                        wrapperClassName: H,
                        containerDataTestId: d.Kq.album.ALBUM_CONTEXT_MENU,
                        ...Y,
                        // for PulseSync: BEGIN inject native addon items into the album context menu
                        children: pulseSyncRenderMenuItems(pulseSyncInjectAlbumMenuItems, [
                            J && (0, s.jsx)(G.C, { getDescriptionTexts: i.getDescriptionTexts, entityId: i.id }),
                            en && (0, s.jsx)(g.d, { entityVariant: f.D.ARTIST, adminUrl: eA }),
                            ev,
                            ek,
                            eg,
                            eT,
                            // for PulseSync: BEGIN insert the album download-to-file menu action
                            (0, s.jsx)(pulseSyncDownloadAlbumToFile, { album: i }),
                            // for PulseSync: END insert the album download-to-file menu action
                            r,
                            ea && (0, s.jsx)(U, { onClick: em, isFinished: i.listeningFinished }),
                            (0, s.jsx)(D.H, { shareLink: ep, entityMeta: eN }),
                        ]),
                        // for PulseSync: END inject native addon items into the album context menu
                    });
                });
        },
        60757: (e, t, i) => {
            'use strict';
            i.d(t, { c: () => r });
            var s = i(58217);
            let r = (e) => {
                let { album: t, callback: i, shouldHistoryBack: r } = e;
                return (0, s.l)({ entity: t, callback: i, modalBehavior: void 0 === r ? void 0 : { shouldHistoryBack: r }, preventDefaultWhenSafe: !0 });
            };
        },
        87762: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => a });
            var s = i(53548),
                r = i(52150);
            function a() {
                return (0, s.useContext)(r.H);
            }
        },
        90224: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => h });
            var s = i(88800),
                r = i(65724),
                a = i(84961),
                n = i(53548),
                l = i(50987),
                o = i(17392),
                c = i(19696),
                d = i(62837),
                u = i(72288),
                _ = i(94398),
                m = i(17332),
                p = i.n(m);
            let h = (0, a.PA)((e) => {
                let {
                    className: t, getDescriptionTexts: i, trackId: a, containerClassName: m, variant: h,
                    // for PulseSync: BEGIN accept custom native disclaimer icons
                    iconVariant: iconOverride,
                    // for PulseSync: END accept custom native disclaimer icons
                    size: A = 'xxxs',
                    ...b
                } = e,
                    { formatMessage: x } = (0, l.A)(),
                    {
                        settings: { isMobile: C },
                    } = (0, u.g)(),
                    [v, k] = (0, n.useState)(null);
                (0, n.useEffect)(() => {
                    i && i().then(k);
                }, [i, a]);
                let {
                    iconVariant: g,
                    descriptionText: T,
                    isTooltipEnabled: N,
                    ariaLabel: y,
                } = ((e, t) => {
                    let { variant: i, descriptionTexts: s, isMobile: r } = e,
                        a = (null == s ? void 0 : s.join('\n')) || '';
                    return {
                        iconVariant: ((e) => {
                            switch (e) {
                                case d.JU.E:
                                    return 'explicit';
                                case d.JU.AGE_12:
                                case d.JU.AGE_16:
                                case d.JU.AGE_18:
                                    return 'adult';
                                case d.JU.EXCLAMATION:
                            }
                            return 'exclamation';
                        })(i),
                        descriptionText: a,
                        isTooltipEnabled: !!(null == s ? void 0 : s.length) && !r,
                        ariaLabel: a.length > 0 ? a : t({ id: 'extra-explicit.explicit-mark' }),
                    };
                })({ variant: h, descriptionTexts: v, isMobile: C }, x);
                // for PulseSync: BEGIN resolve native disclaimer icon overrides
                const substituted = h === d.JU.SUBSTITUTED;
                const resolvedIcon = iconOverride && !substituted ? c.resolveIcon(iconOverride) : undefined;
                const iconStyle = substituted || iconOverride ? { width: `var(--ym-icon-size-${A})`, height: `var(--ym-icon-size-${A})` } : undefined;
                // for PulseSync: END resolve native disclaimer icon overrides
                return (0, s.jsx)(_.k, {
                    description: T,
                    placement: 'bottom-start',
                    enabled: N,
                    children: (0, s.jsx)('span', {
                        className: m,
                        children:
                            // for PulseSync: BEGIN render substituted-track badges and custom native disclaimer icons
                            substituted
                                ? (0, s.jsxs)('svg', {
                                      className: (0, r.$)(p().explicitMark, t),
                                      viewBox: '0 0 16 16',
                                      role: 'img',
                                      'aria-label': y,
                                      style: iconStyle,
                                      ...b,
                                      'data-test-id': o.S7.EXPLICIT_MARK_ICON,
                                      children: [
                                          (0, s.jsx)('circle', { cx: '8', cy: '8', r: '5.5', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5' }),
                                          (0, s.jsx)('text', {
                                              x: '8',
                                              y: '9',
                                              fill: 'currentColor',
                                              fontSize: '7',
                                              fontWeight: '700',
                                              textAnchor: 'middle',
                                              dominantBaseline: 'middle',
                                              children: 'S',
                                          }),
                                      ],
                                  })
                                : (0, s.jsx)(c.t, {
                                      className: (0, r.$)(p().explicitMark, t),
                                      'aria-label': y,
                                      variant: iconOverride ? (resolvedIcon?.variant ?? 'exclamation') : g,
                                      size: resolvedIcon ? resolvedIcon.size : A,
                                      style: iconStyle,
                                      ...b,
                                      'data-test-id': o.S7.EXPLICIT_MARK_ICON,
                                  }),
                            // for PulseSync: END render substituted-track badges and custom native disclaimer icons
                    }),
                });
            });
        },
        92966: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => h });
            var s = i(88800),
                r = i(50987),
                a = i(18755),
                n = i(87762),
                l = i(29595),
                o = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(96706),
                _ = i(53548),
                m = i(19388),
                p = i(96295);
            let h = (e) => {
                let {
                        user: t,
                        paywall: i,
                        albumCPA: { isPlusCPAEnabled: h },
                    } = (0, c.g)(),
                    { formatMessage: A } = (0, r.A)(),
                    { notify: b } = (0, o.l)(),
                    x = (() => {
                        let { notify: e } = (0, o.l)(),
                            { fullscreenPlayer: t } = (0, c.g)(),
                            [i, n] = (0, _.useState)(!1),
                            { formatMessage: h } = (0, r.A)();
                        return (0, a.c)(async (r) => {
                            let { album: a, withLink: o = !0, withNotification: c = !0 } = r;
                            if (i) return;
                            let _ = { ...(0, u.HO)(a), url: a.url, isLiked: !a.isLiked };
                            n(!0);
                            let A = await a.toggleLike();
                            if ((n(!1), !c)) return;
                            let b = t.isOpened;
                            A === m.f.OK
                                ? e((0, s.jsx)(p.T, { withLink: o, album: _ }), { containerId: b ? l.u.FULLSCREEN_INFO : l.u.INFO })
                                : e((0, s.jsx)(d.h, { error: h({ id: 'error-messages.error-during-action' }) }), { containerId: b ? l.u.FULLSCREEN_ERROR : l.u.ERROR });
                        });
                    })(),
                    { pageAlbumId: C } = (0, n.T)();
                return (0, a.c)(async () => {
                    if (e)
                        return h({ pageAlbumId: C, albumId: e.id, isNonMusic: e.isNonMusic })
                            ? void i.openModal()
                            : t.isAuthorized
                              ? x({ album: e })
                              : void b((0, s.jsx)(d.h, { error: A({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                });
            };
        },
        94398: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => d });
            var s = i(88800),
                r = i(17392),
                a = i(24792),
                n = i(24767),
                l = i(37438),
                o = i.n(l);
            let c = { padding: 8 },
                d = (e) => {
                    let { description: t, enabled: i, title: l, placement: d = 'top', children: u } = e;
                    return (0, s.jsxs)(a.m, {
                        enabled: i,
                        offsetOptions: 4,
                        shiftOptions: c,
                        flipOptions: c,
                        placement: d,
                        children: [
                            u,
                            (0, s.jsx)(a.Z, {
                                className: o().root,
                                'data-test-id': r.S7.TOOLTIP_WITH_TITLE,
                                children: (0, s.jsxs)('div', {
                                    className: o().text,
                                    children: [
                                        l && (0, s.jsx)(n.t, { variant: 'span', type: 'text', size: 's', weight: 'bold', children: l }),
                                        (0, s.jsx)(n.t, { variant: 'span', type: 'text', size: 's', weight: 'normal', className: o().description, children: t }),
                                    ],
                                }),
                            }),
                        ],
                    });
                };
        },
        96295: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => l });
            var s = i(88800),
                r = i(84961),
                a = i(42729),
                n = i(5048);
            let l = (0, r.PA)((e) => {
                let { album: t, closeToast: i, withLink: r } = e,
                    l = (0, n.b)(t.type);
                return (0, s.jsx)(a.O, {
                    closeToast: i,
                    entityVariant: l,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    collectionUrl: '/collection',
                    entityTitle: t.title,
                    isLiked: t.isLiked,
                    withLink: r,
                });
            });
        },
    },
]);

(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3341, 3763, 5722, 9202],
    {
        1698: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => n });
            var r = i(88800),
                a = i(37770);
            let n = (e) => {
                let {
                    isActive: t,
                    itemClassName: i,
                    round: n,
                    centered: s,
                    withInfo: l,
                    count: o = 10,
                    shimmerClassName: c,
                    linesCount: u,
                    'aria-label': d,
                    withSubcover: m,
                } = e;
                return Array.from(Array(o).keys()).map((e) =>
                    (0, r.jsx)(
                        a.V,
                        { isActive: t, linesCount: u, className: i, round: n, centered: s, withInfo: l, withSubcover: m, 'aria-label': d, shimmerClassName: c },
                        e,
                    ),
                );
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
        9492: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => h });
            var r = i(88800),
                a = i(65724),
                n = i(53548),
                s = i(50987),
                l = i(74648),
                o = i(96817),
                c = i(52300),
                u = i(29504),
                d = i(59304),
                m = i(4044),
                p = i.n(m);
            let h = (e) => {
                let { reloadBlocks: t, closeToast: i } = e,
                    m = (0, n.useRef)(null),
                    { formatMessage: h } = (0, s.A)();
                (0, n.useEffect)(() => {
                    var e;
                    null == (e = m.current) || e.focus();
                }, []);
                let _ = (0, n.useMemo)(
                    () =>
                        (0, r.jsxs)('div', {
                            className: p().message,
                            children: [
                                (0, r.jsx)(u.HL, {
                                    className: p().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    children: (0, r.jsx)(l.A, { id: 'error-messages.error-load-part-page' }),
                                }),
                                (0, r.jsx)(o.$, {
                                    ref: m,
                                    className: p().button,
                                    onClick: t,
                                    variant: 'text',
                                    'aria-label': h({ id: 'interface-actions.reload-part-page' }),
                                    icon: (0, r.jsx)(c.I, { variant: 'reset', size: 'xxs', className: p().icon }),
                                }),
                            ],
                        }),
                    [h, t],
                );
                return (0, r.jsx)(d.$, { className: (0, a.$)(p().root, p().important), message: _, closeToast: i });
            };
        },
        10079: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => Q });
            var r = i(88800),
                a = i(65724),
                n = i(84961),
                s = i(53548),
                l = i(50987),
                o = i(7356),
                c = i(45149),
                u = i(67618),
                d = i(4638),
                m = i(17392),
                p = i(18593),
                h = i(61691),
                _ = i(29993),
                g = i(79070),
                v = i(29832),
                f = i(52300),
                y = i(7555),
                b = i(29504),
                C = i(60757),
                A = i(29008),
                x = i(92966),
                N = i(56651),
                E = i(13946),
                I = i(43443),
                T = i(5407),
                k = i(57934),
                L = i(84384),
                O = i(4795),
                S = i(87762),
                R = i(32414),
                j = i(78940),
                P = i(55693),
                w = i(39079),
                M = i(72288),
                D = i(52726),
                F = i(86298),
                U = i(81877),
                B = i(90224),
                z = i(49738),
                G = i(91292),
                V = i(56862),
                H = i(16704),
                Y = i(56446),
                K = i(36207),
                W = i(41918);
            let X = { mainAxis: -26, alignmentAxis: -16 },
                $ = { isEnabled: !0, width: 20, height: 8, tipRadius: 2, fill: 'var(--ym-background-color-primary-enabled-tooltip)' };
            var q = i(95756),
                J = i(28304),
                Z = i.n(J);
            let Q = (0, n.PA)((e) => {
                let {
                        className: t,
                        children: i,
                        album: n,
                        contentLinesCount: J,
                        withLikesCount: Q,
                        withChart: ee,
                        withAddition: et = !0,
                        withArtistName: ei = !0,
                        releaseDateFormatter: er = R.s,
                    } = e,
                    ea = (0, c.D)(),
                    {
                        user: en,
                        trailer: es,
                        settings: { isMobile: el },
                        albumCPA: { isPlusCPAEnabled: eo },
                        paywall: { modal: ec },
                    } = (0, M.g)(),
                    { from: eu, utmLink: ed } = (0, L.f)({ contextId: n.id, contextType: p.K.Album, utmForPageIds: n.artistIds }),
                    { formatMessage: em, formatDate: ep } = (0, l.A)(),
                    { sendLikeSearchFeedback: eh, sendNavigateSearchFeedback: e_, sendPlaySearchFeedback: eg } = (0, P.z)(),
                    [ev, ef] = (0, s.useState)(!1),
                    [ey, eb] = (0, s.useState)(!1),
                    [eC, eA] = (0, s.useState)(!1),
                    ex = (0, u.S)(),
                    eN = (0, d.g)(),
                    eE = (0, x.K)(n),
                    eI = (0, N.A)(n),
                    eT = (0, j.Z)(n.url),
                    [ek, eL] = (0, s.useState)(!1),
                    eO = (0, k.F)(),
                    [eS, eR] = (0, s.useState)(!1),
                    ej = (0, T.P)(),
                    { pageAlbumId: eP } = (0, S.T)(),
                    ew = eo({ pageAlbumId: eP, albumId: n.id, isNonMusic: n.isNonMusic }),
                    eM = (0, O.N)(),
                    eD = n.isAvailableOnlyForPlus && !n.isUnsafeLegal && !n.isLegalRejected,
                    eF = eD && !el,
                    eU = n.isAvailable || eF || n.isAudiobook,
                    eB = (0, _.c)((e) => {
                        if ((e.stopPropagation(), ej())) return void e.preventDefault();
                        (es.openAlbumTrailer(n.id), eO(o.DomainObjectType.Album, String(n.id)));
                    }),
                    ez = n.type === h._.SINGLE ? em({ id: 'entity-names.single' }) : void 0,
                    eG = n.releaseDate ? ep(n.releaseDate, er()) : void 0,
                    eV = ((e) => {
                        let t = e.filter((e) => !!e).join(' \xb7 ');
                        return 0 === t.length ? null : t;
                    })([null != eG ? eG : n.year, ez]),
                    eH = (0, A.r)(n.type),
                    eY = (0, s.useMemo)(() => {
                        var e;
                        let t = n.isLiked ? em({ id: 'entity-names.has-your-like' }) : '';
                        return ''
                            .concat(eH, ' ')
                            .concat(n.title, ' ')
                            .concat(null != (e = n.version) ? e : '', ' ')
                            .concat(t);
                    }, [eH, em, n.title, n.isLiked, n.version]),
                    { isPlaying: eK, togglePlay: eW } = (0, w.D)({
                        playContextParams: { contextData: { type: p.K.Album, meta: { id: n.id }, from: eu, utmLink: ed }, loadContextMeta: !0 },
                    }),
                    eX = (0, C.c)({ album: n, callback: eT }),
                    e$ = (0, C.c)({ album: n, callback: eW }),
                    eq = (0, _.c)((e) => {
                        (ex({ to: o.AppScreen.AlbumScreen }), null == e_ || e_(), eX(e));
                    }),
                    eJ = (0, _.c)(() => {
                        if (!ej()) {
                            if (eM) return void ec.open();
                            (ey || eK || (eb(!0), null == eg || eg()), e$(), eK || eN());
                        }
                    }),
                    eZ = (0, _.c)(() => {
                        (ev || n.isLiked || (ef(!0), null == eh || eh()), eE());
                    }),
                    eQ = (0, _.c)((e) => {
                        (eA(e), eL(e));
                    }),
                    e0 = (0, s.useMemo)(() => {
                        var e;
                        return (0, r.jsxs)(b.HL, {
                            className: (0, a.$)(Z().title, { [Z().title_withVersion]: n.version, [Z().title_withChart]: ee }),
                            variant: 'div',
                            type: 'entity',
                            size: 's',
                            weight: 'medium',
                            lineClamp: 2,
                            'aria-hidden': !0,
                            'data-test-id': m.Kq.album.ALBUM_TITLE,
                            children: [
                                (0, r.jsx)(G.N, {
                                    'aria-label': ''.concat(n.title, ' ').concat(null != (e = n.version) ? e : ''),
                                    className: Z().titleLink,
                                    href: n.url,
                                    tabIndex: -1,
                                    onClick: eq,
                                    'data-test-id': m.Kq.album.ALBUM_TITLE_LINK,
                                    children: n.title,
                                }),
                                n.version &&
                                    (0, r.jsx)(b.HL, {
                                        className: Z().version,
                                        variant: 'span',
                                        'data-test-id': m.Kq.album.ALBUM_VERSION,
                                        children: ' '.concat(n.version),
                                    }),
                            ],
                        });
                    }, [n.title, n.url, n.version, eq, ee]),
                    e1 = (0, s.useMemo)(() => {
                        var e;
                        return (0, r.jsx)(G.N, {
                            className: Z().srTitleLink,
                            href: n.url,
                            onClick: eq,
                            children: ''.concat(n.title, ' ').concat(null != (e = n.version) ? e : ''),
                        });
                    }, [n.title, n.url, n.version, eq]),
                    e9 = (0, s.useMemo)(() => {
                        var e;
                        if (null == n || null == (e = n.trailer) ? void 0 : e.isAvailable)
                            return (0, r.jsx)(
                                K.n,
                                {
                                    children: (0, r.jsx)(
                                        Y.k,
                                        { className: (0, a.$)(Z().trailerButton, Z().control), radius: 'round', size: 's', iconSize: 'xxs', onClick: eB },
                                        n.getKey('TrailerButton'),
                                    ),
                                },
                                n.getKey('AlbumCardTrailerTooltip'),
                            );
                    }, [n, eB]),
                    e8 = (0, s.useMemo)(
                        () =>
                            (0, r.jsx)(
                                q.x,
                                {
                                    album: n,
                                    onOpenChange: eQ,
                                    open: eC,
                                    className: (0, a.$)(Z().menuButton, Z().control),
                                    icon: (0, r.jsx)(f.I, { size: 'xxs', variant: 'more' }),
                                    size: 's',
                                    variant: W.z.CARD,
                                    'data-test-id': m.Kq.album.ALBUM_CONTEXT_MENU_BUTTON,
                                },
                                n.getKey('AlbumContextMenu'),
                            ),
                        [n, eQ, eC],
                    ),
                    e4 = (0, s.useCallback)(
                        () =>
                            (0, r.jsx)(
                                H.D,
                                {
                                    className: (0, a.$)(Z().playButton, Z().control),
                                    buttonVariant: 'default',
                                    withHover: !1,
                                    iconSize: 'xl',
                                    variant: 'filled',
                                    onClick: eJ,
                                    isPlaying: eK,
                                    disabled: eF,
                                },
                                n.getKey('PlayButton'),
                            ),
                        [eF, n, eK, eJ],
                    ),
                    e2 = (0, s.useMemo)(
                        () =>
                            eF
                                ? (0, r.jsx)(D.S, {
                                      className: Z().buyPlusPopover,
                                      buttonText: em({ id: 'interface-actions.more-details' }),
                                      isNested: !0,
                                      placement: 'top-start',
                                      isOpened: eS,
                                      onOpenChange: eR,
                                      textVariant: 'album',
                                      albumTextVariant: n.type,
                                      arrowProps: $,
                                      offsetOptions: X,
                                      renderChildren: e4,
                                  })
                                : e4(),
                        [eF, eS, eR, em, e4, n.type],
                    ),
                    e7 = (0, g.L)(() => {
                        if (eF) return;
                        let e = !ew && !en.isAuthorized;
                        return (0, r.jsx)(
                            z.c,
                            {
                                className: (0, a.$)(Z().likeButton, Z().control),
                                isLiked: n.isLiked,
                                onClick: eZ,
                                variant: 'default',
                                size: 's',
                                iconSize: 'xxs',
                                disabled: e,
                            },
                            n.getKey('LikeButton'),
                        );
                    }),
                    e5 = (0, s.useMemo)(() => {
                        if (!eF)
                            return (0, r.jsx)(
                                V.O,
                                { onClick: eI, isPinned: n.isPinned, className: (0, a.$)(Z().pinButton, Z().control), withRipple: !1, isDisabled: eF },
                                n.getKey('PinButton'),
                            );
                    }, [n, eF, eI]),
                    e6 = (0, s.useMemo)(() => {
                        if (n.isAvailable || eF)
                            return (0, r.jsx)(v.hg, {
                                isVisible: eC || ek || eS,
                                className: Z().controls,
                                playControl: e2,
                                likeControl: e7,
                                menuControl: e8,
                                pinControl: e5,
                                trailerControl: e9,
                            });
                    }, [n, eC, ek, e8, e9, eS, e2, e7, e5, eF]),
                    e3 = (0, s.useMemo)(
                        () =>
                            (0, r.jsx)(y.t, {
                                className: Z().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': m.Kq.album.ALBUM_CARD,
                                children: (0, r.jsxs)('div', {
                                    className: Z().coverBlock,
                                    onClick: eq,
                                    children: [
                                        (0, r.jsx)(U.B, {
                                            className: Z().image,
                                            src: n.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: eY,
                                            withAvatarReplace: !0,
                                            isAvailable: eU,
                                            'aria-hidden': !0,
                                        }),
                                        eD && (0, r.jsx)(f.I, { variant: 'plusBadge', className: Z().plusBadge }),
                                        e6,
                                    ],
                                }),
                            }),
                        [eq, n.coverUri, eU, eY, e6, eD],
                    );
                return (0, r.jsxs)(v.MN, {
                    ref: ea,
                    className: (0, a.$)(Z().root, { [Z().root_withChart]: ee }, t),
                    'aria-label': eY,
                    explicitMarkComponent:
                        n.explicitDisclaimer &&
                        (0, r.jsx)(
                            B.N,
                            { className: Z().explicitMark, getDescriptionTexts: n.getDescriptionTexts, variant: n.explicitDisclaimer },
                            n.getKey('AlbumCardExplicitMarkIcon'),
                        ),
                    title: e0,
                    srTitle: e1,
                    contentLinesCount: J,
                    view: e3,
                    description:
                        ei &&
                        (0, r.jsx)(
                            E.i,
                            { className: Z().artists, artists: n.artists, lineClamp: 1, linkClassName: Z().artistLink, captionSize: 's' },
                            n.getKey('description'),
                        ),
                    chart:
                        ee &&
                        n.chart &&
                        (0, r.jsx)(I.t, { withIcon: !0, className: Z().chart, position: n.chart.position, progress: n.chart.progress }, n.getKey('chart')),
                    'data-test-id': m.Kq.album.ALBUM_ITEM,
                    children: [
                        et &&
                            eV &&
                            (0, r.jsx)(b.HL, { className: Z().addition, variant: 'div', type: 'entity', size: 's', weight: 'medium', lineClamp: 1, children: eV }),
                        Q &&
                            !!n.actualLikesCount &&
                            (0, r.jsx)(F.x, {
                                className: Z().likeTextButton,
                                ariaLabel: em({ id: 'entity-names.likes-counter' }, { counter: n.actualLikesCount }),
                                likesCount: n.actualLikesCount,
                                isLiked: n.isLiked,
                                handleLikeClick: eE,
                            }),
                        i,
                    ],
                });
            });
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
        13607: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { _: () => r }),
                (function (e) {
                    ((e.UP = 'up'), (e.DOWN = 'down'), (e.SAME = 'same'), (e.NEW = 'new'));
                })(r || (r = {})));
        },
        14567: (e, t) => {
            (e.exports = function (e, t, r, a) {
                return JSON.stringify(e, i(t, a), r);
            }).getSerialize = i;
            function i(e, t) {
                var i = [],
                    r = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return i[0] === t ? '[Circular ~]' : '[Circular ~.' + r.slice(0, i.indexOf(t)).join('.') + ']';
                        }),
                    function (a, n) {
                        if (i.length > 0) {
                            var s = i.indexOf(this);
                            (~s ? i.splice(s + 1) : i.push(this), ~s ? r.splice(s, 1 / 0, a) : r.push(a), ~i.indexOf(n) && (n = t.call(this, a, n)));
                        } else i.push(n);
                        return null == e ? n : e.call(this, a, n);
                    }
                );
            }
        },
        15816: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => m });
            var r = i(53548),
                a = i(32384),
                n = i(92009),
                s = i(90796),
                l = i(6890),
                o = i(62939),
                c = i(19025),
                u = i(58096),
                d = i(84429);
            let m = (0, n.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(s.I),
                    { hash: t } = (0, c.g)(),
                    { screen: i, tab: n } = (0, u.j)(),
                    m = (0, r.useContext)(o.k)?.session,
                    { current: p } = (0, r.useRef)(Symbol()),
                    h = !!i,
                    _ = (r) => {
                        if (!e || !m || !i?.pageId || void 0 === t || !h) return !1;
                        let s = {
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            skeletonId: i.skeletonId,
                            viewUuid: i.screenViewUuid,
                            ...(n ?? l.Ve),
                        };
                        return (r ? m.open(p, () => (0, a.Fn)(e, s)) : m.close(p, () => (0, a.PO)(e, s)), !0);
                    },
                    [g, v] = (0, r.useState)(() => ({ session: m, send: _, opened: !1 })),
                    f = g;
                (g.session !== m && v((f = { session: m, send: _, opened: !1 })),
                    (0, r.useInsertionEffect)(() => {
                        h && void 0 !== t && (f.send = _);
                    }, [f, t, h, _]));
                let y = (0, d.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, r.useEffect)(
                    () => (
                        y(f, !0),
                        () => {
                            (f.opened && y(f, !1), f.session?.release(p));
                        }
                    ),
                    [p, f, y],
                ),
                    (0, r.useEffect)(() => {
                        y(f, !0);
                    }, [f, t, h, y]));
            });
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
        23877: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { Q: () => a, c: () => r }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(r || (r = {})));
            let a = { [r.ERROR]: 'error', [r.WARNING]: 'warn', [r.INFO]: 'info', [r.DEBUG]: 'debug', [r.TRACE]: 'trace' };
        },
        25354: (e, t, i) => {
            'use strict';
            i.d(t, { El: () => l, I7: () => o, K$: () => s, cM: () => u, fZ: () => a, tA: () => n, vX: () => r, xi: () => c });
            let r = 16,
                a = 16,
                n = 315,
                s = 170,
                l = 270,
                o = 7,
                c = 30,
                u = 30;
        },
        25883: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => l });
            var r = i(88800),
                a = i(84961),
                n = i(33719),
                s = i(5048);
            let l = (0, a.PA)((e) => {
                let { album: t, closeToast: i } = e,
                    a = (0, s.b)(t.type);
                return (0, r.jsx)(n.k, {
                    closeToast: i,
                    entityVariant: a,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    entityTitle: t.title,
                    isPinned: t.isPinned,
                    radius: 's',
                });
            });
        },
        27794: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => y });
            var r,
                a,
                n = i(88092),
                s = i(68436);
            function l(e, t) {
                var i = t && t.cache ? t.cache : m,
                    r = t && t.serializer ? t.serializer : u;
                return (
                    t && t.strategy
                        ? t.strategy
                        : function (e, t) {
                              var i,
                                  r,
                                  a = 1 === e.length ? o : c;
                              return ((i = t.cache.create()), (r = t.serializer), a.bind(this, e, i, r));
                          }
                )(e, { cache: i, serializer: r });
            }
            function o(e, t, i, r) {
                var a = null == r || 'number' == typeof r || 'boolean' == typeof r ? r : i(r),
                    n = t.get(a);
                return (void 0 === n && ((n = e.call(this, r)), t.set(a, n)), n);
            }
            function c(e, t, i) {
                var r = Array.prototype.slice.call(arguments, 3),
                    a = i(r),
                    n = t.get(a);
                return (void 0 === n && ((n = e.apply(this, r)), t.set(a, n)), n);
            }
            var u = function () {
                return JSON.stringify(arguments);
            };
            function d() {
                this.cache = Object.create(null);
            }
            ((d.prototype.get = function (e) {
                return this.cache[e];
            }),
                (d.prototype.set = function (e, t) {
                    this.cache[e] = t;
                }));
            var m = {
                    create: function () {
                        return new d();
                    },
                },
                p = {
                    variadic: function (e, t) {
                        var i, r;
                        return ((i = t.cache.create()), (r = t.serializer), c.bind(this, e, i, r));
                    },
                    monadic: function (e, t) {
                        var i, r;
                        return ((i = t.cache.create()), (r = t.serializer), o.bind(this, e, i, r));
                    },
                };
            !(function (e) {
                ((e.MISSING_VALUE = 'MISSING_VALUE'), (e.INVALID_VALUE = 'INVALID_VALUE'), (e.MISSING_INTL_API = 'MISSING_INTL_API'));
            })(r || (r = {}));
            var h = (function (e) {
                    function t(t, i, r) {
                        var a = e.call(this, t) || this;
                        return ((a.code = i), (a.originalMessage = r), a);
                    }
                    return (
                        (0, n.__extends)(t, e),
                        (t.prototype.toString = function () {
                            return '[formatjs Error: '.concat(this.code, '] ').concat(this.message);
                        }),
                        t
                    );
                })(Error),
                _ = (function (e) {
                    function t(t, i, a, n) {
                        return (
                            e.call(
                                this,
                                'Invalid values for "'.concat(t, '": "').concat(i, '". Options are "').concat(Object.keys(a).join('", "'), '"'),
                                r.INVALID_VALUE,
                                n,
                            ) || this
                        );
                    }
                    return ((0, n.__extends)(t, e), t);
                })(h),
                g = (function (e) {
                    function t(t, i, a) {
                        return e.call(this, 'Value for "'.concat(t, '" must be of type ').concat(i), r.INVALID_VALUE, a) || this;
                    }
                    return ((0, n.__extends)(t, e), t);
                })(h),
                v = (function (e) {
                    function t(t, i) {
                        return (
                            e.call(this, 'The intl string context variable "'.concat(t, '" was not provided to the string "').concat(i, '"'), r.MISSING_VALUE, i) || this
                        );
                    }
                    return ((0, n.__extends)(t, e), t);
                })(h);
            function f(e) {
                return {
                    create: function () {
                        return {
                            get: function (t) {
                                return e[t];
                            },
                            set: function (t, i) {
                                e[t] = i;
                            },
                        };
                    },
                };
            }
            !(function (e) {
                ((e[(e.literal = 0)] = 'literal'), (e[(e.object = 1)] = 'object'));
            })(a || (a = {}));
            var y = (function () {
                function e(t, i, o, c) {
                    var u,
                        d,
                        m = this;
                    if (
                        (void 0 === i && (i = e.defaultLocale),
                        (this.formatterCache = { number: {}, dateTime: {}, pluralRules: {} }),
                        (this.format = function (e) {
                            var t = m.formatToParts(e);
                            if (1 === t.length) return t[0].value;
                            var i = t.reduce(function (e, t) {
                                return (e.length && t.type === a.literal && 'string' == typeof e[e.length - 1] ? (e[e.length - 1] += t.value) : e.push(t.value), e);
                            }, []);
                            return i.length <= 1 ? i[0] || '' : i;
                        }),
                        (this.formatToParts = function (e) {
                            return (function e(t, i, n, l, o, c, u) {
                                if (1 === t.length && (0, s.isLiteralElement)(t[0])) return [{ type: a.literal, value: t[0].value }];
                                for (var d = [], m = 0; m < t.length; m++) {
                                    var p = t[m];
                                    if ((0, s.isLiteralElement)(p)) {
                                        d.push({ type: a.literal, value: p.value });
                                        continue;
                                    }
                                    if ((0, s.isPoundElement)(p)) {
                                        'number' == typeof c && d.push({ type: a.literal, value: n.getNumberFormat(i).format(c) });
                                        continue;
                                    }
                                    var f = p.value;
                                    if (!(o && f in o)) throw new v(f, u);
                                    var y = o[f];
                                    if ((0, s.isArgumentElement)(p)) {
                                        ((y && 'string' != typeof y && 'number' != typeof y) || (y = 'string' == typeof y || 'number' == typeof y ? String(y) : ''),
                                            d.push({ type: 'string' == typeof y ? a.literal : a.object, value: y }));
                                        continue;
                                    }
                                    if ((0, s.isDateElement)(p)) {
                                        var b = 'string' == typeof p.style ? l.date[p.style] : (0, s.isDateTimeSkeleton)(p.style) ? p.style.parsedOptions : void 0;
                                        d.push({ type: a.literal, value: n.getDateTimeFormat(i, b).format(y) });
                                        continue;
                                    }
                                    if ((0, s.isTimeElement)(p)) {
                                        var b = 'string' == typeof p.style ? l.time[p.style] : (0, s.isDateTimeSkeleton)(p.style) ? p.style.parsedOptions : l.time.medium;
                                        d.push({ type: a.literal, value: n.getDateTimeFormat(i, b).format(y) });
                                        continue;
                                    }
                                    if ((0, s.isNumberElement)(p)) {
                                        var b = 'string' == typeof p.style ? l.number[p.style] : (0, s.isNumberSkeleton)(p.style) ? p.style.parsedOptions : void 0;
                                        (b && b.scale && (y *= b.scale || 1), d.push({ type: a.literal, value: n.getNumberFormat(i, b).format(y) }));
                                        continue;
                                    }
                                    if ((0, s.isTagElement)(p)) {
                                        var C = p.children,
                                            A = p.value,
                                            x = o[A];
                                        if ('function' != typeof x) throw new g(A, 'function', u);
                                        var N = x(
                                            e(C, i, n, l, o, c).map(function (e) {
                                                return e.value;
                                            }),
                                        );
                                        (Array.isArray(N) || (N = [N]),
                                            d.push.apply(
                                                d,
                                                N.map(function (e) {
                                                    return { type: 'string' == typeof e ? a.literal : a.object, value: e };
                                                }),
                                            ));
                                    }
                                    if ((0, s.isSelectElement)(p)) {
                                        var E = p.options[y] || p.options.other;
                                        if (!E) throw new _(p.value, y, Object.keys(p.options), u);
                                        d.push.apply(d, e(E.value, i, n, l, o));
                                        continue;
                                    }
                                    if ((0, s.isPluralElement)(p)) {
                                        var E = p.options['='.concat(y)];
                                        if (!E) {
                                            if (!Intl.PluralRules)
                                                throw new h(
                                                    'Intl.PluralRules is not available in this environment.\nTry polyfilling it using "@formatjs/intl-pluralrules"\n',
                                                    r.MISSING_INTL_API,
                                                    u,
                                                );
                                            var I = n.getPluralRules(i, { type: p.pluralType }).select(y - (p.offset || 0));
                                            E = p.options[I] || p.options.other;
                                        }
                                        if (!E) throw new _(p.value, y, Object.keys(p.options), u);
                                        d.push.apply(d, e(E.value, i, n, l, o, y - (p.offset || 0)));
                                        continue;
                                    }
                                }
                                return d.length < 2
                                    ? d
                                    : d.reduce(function (e, t) {
                                          var i = e[e.length - 1];
                                          return (i && i.type === a.literal && t.type === a.literal ? (i.value += t.value) : e.push(t), e);
                                      }, []);
                            })(m.ast, m.locales, m.formatters, m.formats, e, void 0, m.message);
                        }),
                        (this.resolvedOptions = function () {
                            var e;
                            return { locale: (null == (e = m.resolvedLocale) ? void 0 : e.toString()) || Intl.NumberFormat.supportedLocalesOf(m.locales)[0] };
                        }),
                        (this.getAst = function () {
                            return m.ast;
                        }),
                        (this.locales = i),
                        (this.resolvedLocale = e.resolveLocale(i)),
                        'string' == typeof t)
                    ) {
                        if (((this.message = t), !e.__parse)) throw TypeError('IntlMessageFormat.__parse must be set to process `message` of type `string`');
                        var y = c || {},
                            b = (y.formatters, (0, n.__rest)(y, ['formatters']));
                        this.ast = e.__parse(t, (0, n.__assign)((0, n.__assign)({}, b), { locale: this.resolvedLocale }));
                    } else this.ast = t;
                    if (!Array.isArray(this.ast)) throw TypeError('A message must be provided as a String or AST.');
                    ((this.formats =
                        ((u = e.formats),
                        o
                            ? Object.keys(u).reduce(
                                  function (e, t) {
                                      var i, r;
                                      return (
                                          (e[t] =
                                              ((i = u[t]),
                                              (r = o[t])
                                                  ? (0, n.__assign)(
                                                        (0, n.__assign)((0, n.__assign)({}, i || {}), r || {}),
                                                        Object.keys(i).reduce(function (e, t) {
                                                            return ((e[t] = (0, n.__assign)((0, n.__assign)({}, i[t]), r[t] || {})), e);
                                                        }, {}),
                                                    )
                                                  : i)),
                                          e
                                      );
                                  },
                                  (0, n.__assign)({}, u),
                              )
                            : u)),
                        (this.formatters =
                            (c && c.formatters) ||
                            (void 0 === (d = this.formatterCache) && (d = { number: {}, dateTime: {}, pluralRules: {} }),
                            {
                                getNumberFormat: l(
                                    function () {
                                        for (var e, t = [], i = 0; i < arguments.length; i++) t[i] = arguments[i];
                                        return new ((e = Intl.NumberFormat).bind.apply(e, (0, n.__spreadArray)([void 0], t, !1)))();
                                    },
                                    { cache: f(d.number), strategy: p.variadic },
                                ),
                                getDateTimeFormat: l(
                                    function () {
                                        for (var e, t = [], i = 0; i < arguments.length; i++) t[i] = arguments[i];
                                        return new ((e = Intl.DateTimeFormat).bind.apply(e, (0, n.__spreadArray)([void 0], t, !1)))();
                                    },
                                    { cache: f(d.dateTime), strategy: p.variadic },
                                ),
                                getPluralRules: l(
                                    function () {
                                        for (var e, t = [], i = 0; i < arguments.length; i++) t[i] = arguments[i];
                                        return new ((e = Intl.PluralRules).bind.apply(e, (0, n.__spreadArray)([void 0], t, !1)))();
                                    },
                                    { cache: f(d.pluralRules), strategy: p.variadic },
                                ),
                            })));
                }
                return (
                    Object.defineProperty(e, 'defaultLocale', {
                        get: function () {
                            return (e.memoizedDefaultLocale || (e.memoizedDefaultLocale = new Intl.NumberFormat().resolvedOptions().locale), e.memoizedDefaultLocale);
                        },
                        enumerable: !1,
                        configurable: !0,
                    }),
                    (e.memoizedDefaultLocale = null),
                    (e.resolveLocale = function (e) {
                        if (void 0 !== Intl.Locale) {
                            var t = Intl.NumberFormat.supportedLocalesOf(e);
                            return new Intl.Locale(t.length > 0 ? t[0] : 'string' == typeof e ? e : e[0]);
                        }
                    }),
                    (e.__parse = s.parse),
                    (e.formats = {
                        number: { integer: { maximumFractionDigits: 0 }, currency: { style: 'currency' }, percent: { style: 'percent' } },
                        date: {
                            short: { month: 'numeric', day: 'numeric', year: '2-digit' },
                            medium: { month: 'short', day: 'numeric', year: 'numeric' },
                            long: { month: 'long', day: 'numeric', year: 'numeric' },
                            full: { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' },
                        },
                        time: {
                            short: { hour: 'numeric', minute: 'numeric' },
                            medium: { hour: 'numeric', minute: 'numeric', second: 'numeric' },
                            long: { hour: 'numeric', minute: 'numeric', second: 'numeric', timeZoneName: 'short' },
                            full: { hour: 'numeric', minute: 'numeric', second: 'numeric', timeZoneName: 'short' },
                        },
                    }),
                    e
                );
            })();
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
            i.d(t, { c: () => s, r: () => l });
            var r = i(53548),
                a = i(50987),
                n = i(61691),
                s = (function (e) {
                    return ((e.PIN = 'pin'), e);
                })({});
            let l = (e, t) => {
                let { formatMessage: i } = (0, a.A)();
                return (0, r.useMemo)(() => {
                    switch (e) {
                        case n._.SINGLE:
                            return i({ id: 'entity-names.single' });
                        case n._.PODCAST:
                            return i({ id: 'entity-names.podcast' });
                        case n._.AUDIOBOOK:
                            if ('pin' === t) return i({ id: 'entity-names.book' });
                            return i({ id: 'entity-names.audio' });
                        case n._.FAIRY_TALE:
                            return i({ id: 'entity-names.fairy-tale' });
                        default:
                            return i({ id: 'entity-names.album' });
                    }
                }, [e, i, t]);
            };
        },
        29201: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => a });
            var r = i(35396);
            let a = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                return e.map((e) => ((0, r.C)(e) ? e : void 0)).filter((e) => void 0 !== e);
            };
        },
        32414: (e, t, i) => {
            'use strict';
            i.d(t, { s: () => r });
            let r = () => ({ year: 'numeric', month: 'long', day: 'numeric' });
        },
        35396: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { C: () => n }),
                (function (e) {
                    // for PulseSync: BEGIN substituted-track enum extension
                    ((e.MODAL = 'modal'),
                        (e.FOREIGN_AGENT = 'foreignAgent'),
                        (e.INFORMATIONAL = 'informational'),
                        (e.AGE_18 = 'age18'),
                        (e.EXPLICIT = 'explicit'),
                        (e.DESCRIPTION_TEXT = 'descriptionText'),
                        (e.AGE_18_ICON = 'age18Icon'),
                        (e.EXPLICIT_ICON = 'explicitIcon'),
                        ((e.EXCLAMATION_ICON = 'exclamationIcon'), (e.SUBSTITUTED_ICON = 'substitutedIcon')));
                    // for PulseSync: END substituted-track enum extension
                })(r || (r = {})));
            let a = new Set(Object.values(r)),
                n = (e) => 'string' == typeof e && a.has(e);
        },
        41918: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => r });
            var r = (function (e) {
                return ((e.PAGE = 'PAGE'), (e.CARD = 'CARD'), e);
            })({});
        },
        43443: (e, t, i) => {
            'use strict';
            i.d(t, { t: () => h });
            var r = i(88800),
                a = i(65724),
                n = i(84961),
                s = i(53548),
                l = i(50987),
                o = i(17392),
                c = i(13607),
                u = i(52300),
                d = i(29504),
                m = i(3099),
                p = i.n(m);
            let h = (0, n.PA)((e) => {
                let {
                        progress: t,
                        withIcon: i,
                        withCrownIcon: n,
                        position: m,
                        weight: h = 'normal',
                        isDisliked: _,
                        isDisabled: g,
                        className: v,
                        positionClassName: f,
                    } = e,
                    { formatMessage: y } = (0, l.A)(),
                    b = t || i,
                    C = (0, s.useMemo)(() => {
                        if (n) return 'crown';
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
                    }, [t, n]),
                    A = (0, s.useMemo)(() => {
                        switch (t) {
                            case c._.UP:
                                return y({ id: 'entity-names.chart-up' });
                            case c._.DOWN:
                                return y({ id: 'entity-names.chart-down' });
                            case c._.NEW:
                                return y({ id: 'entity-names.chart-new' });
                            default:
                                return y({ id: 'entity-names.chart-same' });
                        }
                    }, [y, t]),
                    x = n ? 'crown' : t;
                return (0, r.jsxs)('div', {
                    className: (0, a.$)(p().root, v),
                    'data-test-id': o.OA.chart.CHART_PROGRESS,
                    children: [
                        (0, r.jsx)(d.HL, {
                            variant: 'div',
                            weight: h,
                            type: 'entity',
                            size: 'm',
                            className: (0, a.$)(p().position, f, { [p().position_disliked]: _, [p().position_disabled]: g }),
                            'data-test-id': o.OA.chart.CHART_PROGRESS_POSITION,
                            children: m,
                        }),
                        b &&
                            (0, r.jsx)(u.I, {
                                variant: C,
                                size: 'xxs',
                                'aria-label': A,
                                className: (0, a.$)(p().progress, p()['progress_'.concat(x)], { [p().progress_disliked]: _, [p().progress_disabled]: g }),
                                'data-test-id': o.OA.chart.CHART_PROGRESS_ICON,
                            }),
                    ],
                });
            });
        },
        44084: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => n });
            var r = i(23877),
                a = i(74021);
            class n extends a.q {
                disableLogToConsole;
                constructor(e) {
                    (super(e), (this.disableLogToConsole = e.disableLogToConsole));
                }
                info(e, t) {
                    this.maxLogLevel >= r.c.INFO && this.logToConsole(r.c.INFO, e, t);
                }
                debug(e, t) {
                    this.maxLogLevel >= r.c.DEBUG && this.logToConsole(r.c.DEBUG, e, t);
                }
                trace(e, t) {
                    this.maxLogLevel >= r.c.TRACE && this.logToConsole(r.c.TRACE, e, t);
                }
                warn(e, t) {
                    (this.maxLogLevel >= r.c.WARNING && this.logToConsole(r.c.WARNING, e, t), this.sendToErrorBooster(r.c.WARNING, e, t));
                }
                error(e, t) {
                    (this.maxLogLevel >= r.c.ERROR && this.logToConsole(r.c.ERROR, e, t), this.sendToErrorBooster(r.c.ERROR, e, t));
                }
                log(e, t) {
                    this.logToConsole(r.c.INFO, e, t);
                }
                logToConsole(e, t, i) {
                    if (this.disableLogToConsole) return;
                    let a = r.Q[e];
                    console[a](...this.formatMessage(e, t, i));
                }
                sendToErrorBooster(e, t, i) {
                    window.Ya.Rum.logError({ message: t, level: e, additional: { data: i ? this.obfuscateData({ ...this.additionalData, ...i }) : {} } });
                }
            }
        },
        45700: (e, t) => {
            'use strict';
            var i, r;
            (Object.defineProperty(t, '__esModule', { value: !0 }),
                (t.createNumberElement =
                    t.createLiteralElement =
                    t.isDateTimeSkeleton =
                    t.isNumberSkeleton =
                    t.isTagElement =
                    t.isPoundElement =
                    t.isPluralElement =
                    t.isSelectElement =
                    t.isTimeElement =
                    t.isDateElement =
                    t.isNumberElement =
                    t.isArgumentElement =
                    t.isLiteralElement =
                    t.SKELETON_TYPE =
                    t.TYPE =
                        void 0),
                (function (e) {
                    ((e[(e.literal = 0)] = 'literal'),
                        (e[(e.argument = 1)] = 'argument'),
                        (e[(e.number = 2)] = 'number'),
                        (e[(e.date = 3)] = 'date'),
                        (e[(e.time = 4)] = 'time'),
                        (e[(e.select = 5)] = 'select'),
                        (e[(e.plural = 6)] = 'plural'),
                        (e[(e.pound = 7)] = 'pound'),
                        (e[(e.tag = 8)] = 'tag'));
                })(i || (t.TYPE = i = {})),
                (function (e) {
                    ((e[(e.number = 0)] = 'number'), (e[(e.dateTime = 1)] = 'dateTime'));
                })(r || (t.SKELETON_TYPE = r = {})),
                (t.isLiteralElement = function (e) {
                    return e.type === i.literal;
                }),
                (t.isArgumentElement = function (e) {
                    return e.type === i.argument;
                }),
                (t.isNumberElement = function (e) {
                    return e.type === i.number;
                }),
                (t.isDateElement = function (e) {
                    return e.type === i.date;
                }),
                (t.isTimeElement = function (e) {
                    return e.type === i.time;
                }),
                (t.isSelectElement = function (e) {
                    return e.type === i.select;
                }),
                (t.isPluralElement = function (e) {
                    return e.type === i.plural;
                }),
                (t.isPoundElement = function (e) {
                    return e.type === i.pound;
                }),
                (t.isTagElement = function (e) {
                    return e.type === i.tag;
                }),
                (t.isNumberSkeleton = function (e) {
                    return !!(e && 'object' == typeof e && e.type === r.number);
                }),
                (t.isDateTimeSkeleton = function (e) {
                    return !!(e && 'object' == typeof e && e.type === r.dateTime);
                }),
                (t.createLiteralElement = function (e) {
                    return { type: i.literal, value: e };
                }),
                (t.createNumberElement = function (e, t) {
                    return { type: i.number, value: e, style: t };
                }));
        },
        54320: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => u });
            var r = i(88800),
                a = i(53548),
                n = i(29993),
                s = i(9492),
                l = i(29595),
                o = i(74965),
                c = i(74773);
            let u = (e, t) => {
                let { notify: i, dismiss: u } = (0, o.l)(),
                    d = (0, a.useRef)(void 0),
                    m = (0, n.c)(() => {
                        var i;
                        (u({ notificationId: d.current }), (d.current = 0));
                        let r = [...(null != (i = e.lastRejectedPagesList) ? i : [])].reverse().filter((t) => {
                            var i;
                            return (null == (i = e.pageStates) ? void 0 : i[t]) === c.G.REJECT;
                        });
                        (e.resetRejectedPagesState(),
                            r.forEach((e) => {
                                t(e);
                            }));
                    });
                (0, a.useEffect)(() => {
                    e.rejectedPagesCount > 0 && !d.current && (d.current = i((0, r.jsx)(s.L, { reloadBlocks: m }), { containerId: l.u.ERROR, autoClose: !1 }));
                }, [u, m, i, e.rejectedPagesCount]);
            };
        },
        55761: (e) => {
            e.exports = {
                root: 'GenreAlbumsPage_root__r_Sts',
                scrollContainer: 'GenreAlbumsPage_scrollContainer__K_v_b',
                important: 'GenreAlbumsPage_important__r3P2T',
                shimmerScrollContainer: 'GenreAlbumsPage_shimmerScrollContainer__IpQeU',
                footer: 'GenreAlbumsPage_footer__vmCiR',
                item: 'GenreAlbumsPage_item__zRzB0',
                content: 'GenreAlbumsPage_content__PRJUm',
                shimmerTitle: 'GenreAlbumsPage_shimmerTitle__UW_D5',
            };
        },
        55822: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 96994));
        },
        56651: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => m });
            var r = i(88800),
                a = i(96706),
                n = i(53548),
                s = i(50987),
                l = i(29595),
                o = i(74965),
                c = i(72288),
                u = i(66943),
                d = i(25883);
            let m = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, o.l)(),
                    { formatMessage: m } = (0, s.A)(),
                    [p, h] = (0, n.useState)(!1);
                return (0, n.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, r.jsx)(u.h, { error: m({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (p) return;
                    let n = { ...(0, a.HO)(e), url: e.url, isPinned: !e.isPinned };
                    h(!0);
                    let s = await e.togglePin();
                    (h(!1),
                        s
                            ? i((0, r.jsx)(d.l, { album: n }), { containerId: l.u.INFO })
                            : i((0, r.jsx)(u.h, { error: m({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [e, m, i, p, t.isAuthorized]);
            };
        },
        59918: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => n });
            var r = i(27169),
                a = i(29201);
            let n = (e) => {
                var t, i, n, s, l;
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
                          cover: { uri: e.coverUri || '', type: r.Q.PIC, prefix: '', custom: !1 },
                          ogImage: '',
                          derivedColors: { accent: '', average: e.averageColor || '', miniPlayer: '', waveText: '' },
                          available: e.isAvailable,
                          disclaimers: (0, a.H)(e.disclaimers),
                          counts: {
                              directAlbums: (null == (i = e.counts) ? void 0 : i.albums) || 0,
                              alsoAlbums: (null == (n = e.counts) ? void 0 : n.compilations) || 0,
                              tracks: (null == (s = e.counts) ? void 0 : s.tracks) || 0,
                              alsoTracks: 0,
                          },
                          trailer: { available: !!(null == (l = e.trailer) ? void 0 : l.isAvailable) },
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
            var r = i(88800);
            i(30282);
            var a = i(11006),
                n = i.n(a);
            let s = (e) => {
                let { children: t } = e;
                return (0, r.jsx)('footer', { className: n().empty });
            };
        },
        60757: (e, t, i) => {
            'use strict';
            i.d(t, { c: () => a });
            var r = i(58217);
            let a = (e) => {
                let { album: t, callback: i, shouldHistoryBack: a } = e;
                return (0, r.l)({ entity: t, callback: i, modalBehavior: void 0 === a ? void 0 : { shouldHistoryBack: a }, preventDefaultWhenSafe: !0 });
            };
        },
        62293: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => a });
            var r = i(97956);
            let a = (e) => {
                let { checkExperiment: t, getDisclaimerContent: i, getExplicitContent: a, userRegion: n } = e;
                return 'ru' === n && t(r.z.WebNextFooterDisclaimer, 'on') ? i() : a();
            };
        },
        65338: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => p });
            var r = i(88800),
                a = i(53548),
                n = i(62939),
                s = i(92009),
                l = i(67890),
                o = i(7356),
                c = i(32384),
                u = i(19025);
            let d = new WeakMap();
            class m {
                screenViewUuid;
                queue;
                consumers = new Set();
                loadedTabs = new Set();
                opened = !1;
                pendingOpen = !1;
                closed = !1;
                pendingClose = null;
                constructor(e, t) {
                    this.screenViewUuid = e;
                    let i =
                        d.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                i = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                r = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                i();
                                            } finally {
                                                ((t = !1), e.length > 0 && r());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (i(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), r());
                                },
                            };
                        })();
                    (d.set(t, i), (this.queue = i));
                }
                open(e, t) {
                    ((this.pendingClose = null),
                        this.opened ||
                            this.pendingOpen ||
                            ((this.pendingOpen = !0),
                            this.queue.open(() => {
                                try {
                                    (t(), (this.opened = !0));
                                } finally {
                                    this.pendingOpen = !1;
                                }
                            })),
                        this.consumers.add(e));
                }
                close(e, t) {
                    (this.consumers.delete(e), this.closed || this.pendingClose?.scheduled || ((this.pendingClose = { send: t, scheduled: !1 }), this.scheduleClose()));
                }
                release(e) {
                    (this.consumers.delete(e), this.scheduleClose());
                }
                loadTab(e, t) {
                    this.loadedTabs.has(e) || (t(), this.loadedTabs.add(e));
                }
                scheduleClose() {
                    let e = this.pendingClose;
                    !e ||
                        e.scheduled ||
                        this.consumers.size > 0 ||
                        ((e.scheduled = !0),
                        this.queue.defer(() => {
                            this.pendingClose !== e || this.consumers.size > 0 || ((this.pendingClose = null), e.send(), (this.closed = !0));
                        }));
                }
            }
            let p = (0, s.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...i }) => {
                    let s = (0, l.N)(),
                        d = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === o.DomainObjectType.NonApplicable))))(
                            i,
                        ),
                        [p, h] = (0, a.useState)(() => {
                            let e = new m(s.createScreenSession().screenViewUuid, s);
                            return { client: s, input: i, isReady: d, scope: d ? s.createScreenScope(i, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: i, to: r }) => {
                            let { hash: n } = (0, u.g)(),
                                s = (0, a.useRef)(void 0);
                            (0, a.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === s.current) {
                                    let { href: e, search: t } = window.location;
                                    s.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let a = s.current;
                                a &&
                                    i &&
                                    n &&
                                    ((s.current = null),
                                    (0, c.ID)(e, {
                                        pageId: o.AppScreen.Link,
                                        from: o.AppScreen.Link,
                                        to: r,
                                        hash: n,
                                        deepLink: a,
                                        entityType: o.EntityTypes.Deeplink,
                                        entityId: o.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, n, i, r]);
                        })({ client: s, enabled: t, isScreenReady: d, to: i.pageId }),
                        p.client !== s || p.input.pageId !== i.pageId || p.input.skeletonId !== i.skeletonId)
                    ) {
                        let t = new m(s.createScreenSession().screenViewUuid, s),
                            a = { client: s, input: i, isReady: d, scope: d ? s.createScreenScope(i, t) : null, session: t };
                        return (h(a), (0, r.jsx)(n.k, { value: a, children: e }));
                    }
                    if (
                        p.isReady !== d ||
                        p.input.mainObjectType !== i.mainObjectType ||
                        p.input.mainObjectId !== i.mainObjectId ||
                        p.input.displayReasonId !== i.displayReasonId ||
                        p.input.pageIdForFrom !== i.pageIdForFrom ||
                        p.input.pagePlacement !== i.pagePlacement ||
                        p.input.pageStyle !== i.pageStyle
                    ) {
                        let t = { ...p, input: i, isReady: d, scope: d ? s.createScreenScope(i, p.session) : null };
                        return (h(t), (0, r.jsx)(n.k, { value: t, children: e }));
                    }
                    return (0, r.jsx)(n.k, { value: p, children: e });
                },
            );
        },
        68436: (e, t, i) => {
            'use strict';
            (Object.defineProperty(t, '__esModule', { value: !0 }), (t._Parser = t.parse = void 0));
            var r = i(88092);
            ((t.parse = function () {
                throw Error("You're trying to format an uncompiled message with react-intl without parser, please import from 'react-intl' instead");
            }),
                r.__exportStar(i(45700), t),
                (t._Parser = void 0));
        },
        70278: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => a });
            var r = i(59918);
            let a = (e) => {
                var t;
                if (!e)
                    return {
                        id: 0,
                        title: '',
                        availableForOptions: [],
                        availableForPremiumUsers: !0,
                        artists: [],
                        volumes: [],
                        ogImage: '',
                        availablePartially: !1,
                        trackCount: 0,
                        recent: !1,
                        veryImportant: !1,
                        labels: [],
                        metaType: '',
                        availableForMobile: !0,
                    };
                let i = (null == (t = e.artists) ? void 0 : t.map(r.N)) || [];
                return {
                    id: e.id,
                    title: e.title,
                    type: e.type,
                    coverUri: e.coverUri,
                    year: e.year,
                    version: e.version,
                    availableForOptions: e.availableForOptions || [],
                    availableForPremiumUsers: e.availableForPremiumUsers || !0,
                    artists: i,
                    volumes: [],
                    ogImage: e.coverUri || '',
                    availablePartially: !1,
                    trackCount: e.trackCount || 0,
                    recent: !1,
                    veryImportant: !1,
                    labels: [],
                    metaType: '',
                    availableForMobile: !0,
                };
            };
        },
        74021: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => o });
            var r = i(14567),
                a = i(243),
                n = i(62151),
                s = i(33396);
            let l = () => 'SECRET';
            class o {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: i }) {
                    ((this.maxLogLevel = t), (this.secureFields = i), (this.additionalData = e));
                }
                formatMessage(e, t, i = {}, a) {
                    let n,
                        l = String(t instanceof Error && t.stack ? t.stack : t),
                        o = (0, s.A)({ ...this.additionalData, ...i });
                    return (Object.keys(o).length && (n = this.obfuscateData(o)), a) ? `${l} ${r(n)}` : [l, n];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, a.A)(e, t) && (0, n.A)(e, t, l());
                    return e;
                }
            }
        },
        77451: (e, t, i) => {
            'use strict';
            i.d(t, { Jt: () => n, TF: () => l, hZ: () => s });
            var r = function () {
                return (r =
                    Object.assign ||
                    function (e) {
                        for (var t, i = 1, r = arguments.length; i < r; i++)
                            for (var a in (t = arguments[i])) Object.prototype.hasOwnProperty.call(t, a) && (e[a] = t[a]);
                        return e;
                    }).apply(this, arguments);
            };
            function a(e, t) {
                if (!t) return '';
                var i = '; ' + e;
                return !0 === t ? i : i + '=' + t;
            }
            function n(e) {
                return (function (e) {
                    for (var t = {}, i = e ? e.split('; ') : [], r = 0; r < i.length; r++) {
                        var a = i[r].split('='),
                            n = a.slice(1).join('=');
                        '"' === n[0] && (n = n.slice(1, -1));
                        try {
                            t[decodeURIComponent(a[0])] = n.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
                        } catch (e) {}
                    }
                    return t;
                })(document.cookie)[e];
            }
            function s(e, t, i) {
                var n;
                document.cookie =
                    ((n = r({ path: '/' }, i)),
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
                        })(n));
            }
            function l(e, t) {
                s(e, '', r(r({}, t), { expires: -1 }));
            }
        },
        79418: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => g });
            var r = i(88800),
                a = i(65724),
                n = i(61013),
                s = i(53548);
            let l = (e) => {
                    let { style: t, forwardRef: i, context: a, ...n } = e,
                        s = (null == a ? void 0 : a.listAriaLabel) || void 0,
                        l = (null == a ? void 0 : a.listRole) || 'region';
                    return (0, r.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: l, 'aria-label': s, style: { ...t }, ref: i, ...n });
                },
                o = (0, s.forwardRef)((e, t) => (0, r.jsx)(l, { forwardRef: t, ...e }));
            var c = i(16434),
                u = i.n(c);
            let d = (e) => {
                    let { style: t, forwardRef: i, withFooter: n, withHeader: s, withForceScroll: l, ...o } = e;
                    return (0, r.jsx)('div', {
                        className: (0, a.$)(u().scroller, { [u().scroller_withFooter]: n, [u().scroller_withHeader]: s, [u().scroller_withForceScroll]: l }),
                        style: { ...t },
                        ref: i,
                        ...o,
                        tabIndex: -1,
                    });
                },
                m = (0, s.forwardRef)((e, t) => (0, r.jsx)(d, { forwardRef: t, ...e }));
            var p = i(55482),
                h = i(75151);
            let _ = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: i,
                            onRangeHandler: a,
                            debounceDurationInMs: n = 100,
                            totalCount: l = 0,
                            shouldTriggerRangeChangedOn: o = [],
                            endReached: c,
                            virtuosoRef: u,
                            ...d
                        } = e,
                        [m, _] = (0, s.useState)(null),
                        g = (0, s.useMemo)(
                            () =>
                                (0, p.A)((e) => {
                                    if ((null == a || a(e), o.length > 0 && _(e), t && i)) {
                                        let r = Math.floor(e.endIndex / t) + 1,
                                            a = Math.floor(e.startIndex / t);
                                        for (let e = a; e < r; e++) i(e);
                                    }
                                }, n),
                            [n, a, t, i, o],
                        );
                    (0, s.useEffect)(() => {
                        o.length > 0 && m && g(m);
                    }, o);
                    let v = (0, s.useMemo)(() => {
                        if (c)
                            return (0, p.A)((e) => {
                                c(e);
                            }, n);
                    }, [c, n]);
                    return (0, r.jsx)(h.sN, { ref: u, rangeChanged: g, totalCount: l, endReached: v, ...d });
                },
                g = (e) => {
                    let {
                            className: t,
                            customComponents: i,
                            onGetDataByPage: l,
                            onGetDataByRange: c,
                            itemClassName: d,
                            itemContentCallback: p,
                            listClassName: h,
                            overscan: g = 700,
                            pageSize: v = 20,
                            totalCount: f,
                            totalRequests: y,
                            debounceDurationInMs: b,
                            initialItemCount: C,
                            minInitialItemCount: A = 20,
                            handleRef: x,
                            alwaysShowScrollbar: N = !1,
                            testId: E,
                            isMobileLayout: I = !1,
                            shouldTriggerRangeChangedOn: T,
                            ...k
                        } = e,
                        [L, O] = (0, s.useState)(!1),
                        S = (0, s.useMemo)(
                            () =>
                                (0, n.A)((e) => {
                                    O(e);
                                }, 100),
                            [],
                        ),
                        R = (0, s.useMemo)(() => {
                            var e, t;
                            return I
                                ? {
                                      Scroller: m,
                                      List: null != (e = null == i ? void 0 : i.List) ? e : o,
                                      Item: null == i ? void 0 : i.Item,
                                      ScrollSeekPlaceholder: null == i ? void 0 : i.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: m,
                                      List: null != (t = null == i ? void 0 : i.List) ? t : o,
                                      Item: null == i ? void 0 : i.Item,
                                      Header: null == i ? void 0 : i.Header,
                                      Footer: null == i ? void 0 : i.Footer,
                                      ScrollSeekPlaceholder: null == i ? void 0 : i.ScrollSeekPlaceholder,
                                  };
                        }, [i, y, I]),
                        j = C ? Math.min(C, A) : void 0;
                    return (0, r.jsxs)('div', {
                        className: (0, a.$)(u().root, { [u().root_scrolling]: L || N, [u().root_notScrolling]: !L && !N }, t),
                        'data-test-id': E,
                        children: [
                            I && (null == i ? void 0 : i.Header) && i.Header(),
                            (0, r.jsx)(_, {
                                overscan: g,
                                components: R,
                                listClassName: h,
                                itemClassName: d,
                                isScrolling: S,
                                itemContent: p,
                                scrollerRef: x,
                                totalCount: f,
                                pageSize: v,
                                onPageHandler: l,
                                onRangeHandler: c,
                                debounceDurationInMs: b,
                                initialItemCount: j,
                                shouldTriggerRangeChangedOn: T,
                                ...k,
                            }),
                            I && (null == i ? void 0 : i.Footer) && i.Footer(),
                        ],
                    });
                };
        },
        84218: (e) => {
            e.exports = { icon: 'CardLikes_icon__l95lW', root: 'CardLikes_root__g8ala' };
        },
        86298: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => m });
            var r = i(88800),
                a = i(65724),
                n = i(50987),
                s = i(17392),
                l = i(96817),
                o = i(52300),
                c = i(29504),
                u = i(84218),
                d = i.n(u);
            let m = (e) => {
                let { className: t, isLiked: i, likesCount: u, handleLikeClick: m, ariaLabel: p } = e,
                    { formatNumber: h } = (0, n.A)();
                return (0, r.jsx)(l.$, {
                    className: (0, a.$)(d().root, t),
                    onClick: m,
                    variant: 'text',
                    withRipple: !1,
                    icon: (0, r.jsx)(o.I, { variant: i ? 'likedVariant' : 'likeVariant', size: 'xxs', className: d().icon }),
                    'aria-label': p,
                    'data-test-id': s.S7.CARD_LIKES,
                    children: (0, r.jsx)(c.HL, { variant: 'div', size: 's', type: 'entity', weight: 'medium', children: h(u) }),
                });
            };
        },
        86790: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => E });
            var r = i(88800),
                a = i(65724),
                n = i(84961),
                s = i(50987),
                l = i(30282),
                o = i(94144),
                c = (function (e) {
                    return (
                        (e.YANDEX = 'YANDEX'),
                        (e.YANDEX_PROJECTS = 'YANDEX_PROJECTS'),
                        (e.COPYRIGHT_HOLDER = 'COPYRIGHT_HOLDER'),
                        (e.AGREEMENT = 'AGREEMENT'),
                        (e.RECOMMENDATION_RULES = 'RECOMMENDATION_RULES'),
                        (e.HELP = 'HELP'),
                        (e.PRIVACY_POLICY = 'PRIVACY_POLICY'),
                        e
                    );
                })({});
            let u = (e, t, i) => {
                    switch (e) {
                        case c.YANDEX:
                            if ('ru' === t) return 'https://ya.ru';
                            return;
                        case c.YANDEX_PROJECTS:
                            return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                        case c.COPYRIGHT_HOLDER:
                            return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(i);
                        case c.AGREEMENT:
                            return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(i);
                        case c.RECOMMENDATION_RULES:
                            return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                        case c.HELP:
                            return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(i);
                        case c.PRIVACY_POLICY:
                            return 'https://yandex.'.concat(t, '/legal/confidential/').concat(i);
                    }
                },
                d = (e) => {
                    let { formatMessage: t, language: i, tld: r, year: a } = e;
                    return {
                        year: a,
                        yandexMusic: { id: c.YANDEX, title: t({ id: 'footer.yandex-music' }), url: u(c.YANDEX, r, i) },
                        yandexProjects: { id: c.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: u(c.YANDEX_PROJECTS, r, i) },
                    };
                };
            var m = i(62293),
                p = i(99839);
            let h = (e) => e(new Date(), (0, p.m)());
            var _ = i(51611),
                g = i(72288),
                v = i(11006),
                f = i.n(v),
                y = i(17392),
                b = i(29504),
                C = i(91292);
            let A = (e) => {
                    let { className: t, data: i } = e;
                    return (0, r.jsxs)('div', {
                        className: (0, a.$)(f().copyrights, t),
                        'data-test-id': y.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, r.jsxs)(b.HL, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: f().text,
                                children: [
                                    '\xa9 ',
                                    i.year,
                                    ' \xa0',
                                    (0, r.jsx)(C.N, {
                                        target: '_blank',
                                        href: i.yandexMusic.url,
                                        className: (0, a.$)(f().copyrightLink, f().yandexMusicLink),
                                        'data-test-id': y.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: i.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, r.jsx)(b.HL, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, r.jsx)(C.N, {
                                target: '_blank',
                                href: i.yandexProjects.url,
                                className: f().copyrightLink,
                                'data-test-id': y.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: i.yandexProjects.title,
                            }),
                        ],
                    });
                },
                x = (e) => {
                    let { disclaimer: t, links: i } = e;
                    return (0, r.jsxs)('div', {
                        className: f().links,
                        children: [
                            (0, r.jsx)('ol', {
                                className: f().list,
                                'data-test-id': y.S7.FOOTER_LINKS_LIST,
                                children: i.map((e) => {
                                    let { id: t, title: i, url: a } = e;
                                    return (0, r.jsx)(
                                        'li',
                                        {
                                            className: f().item,
                                            children: (0, r.jsx)(C.N, { target: '_blank', href: a, className: f().link, 'data-test-id': y.S7.FOOTER_LINK, children: i }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, r.jsx)(b.HL, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: f().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': y.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                N = (e) => {
                    let { className: t, data: i } = e;
                    return (0, r.jsxs)('footer', {
                        className: (0, a.$)(f().root, f().important, t),
                        'data-test-id': y.S7.FOOTER,
                        children: [(0, r.jsx)(x, { links: i.links, disclaimer: i.disclaimer }), (0, r.jsx)(A, { data: i.copyrights })],
                    });
                };
            (0, n.PA)((e) => {
                let { className: t } = e,
                    { location: i } = (0, g.g)(),
                    { formatDate: a, formatMessage: n } = (0, s.A)(),
                    { language: l } = (0, _.h)(),
                    o = d({ formatMessage: n, language: l, tld: i.tld, year: h(a) });
                return (0, r.jsx)(A, { className: t, data: o });
            });
            let E = (0, n.PA)((e) => {
                var t;
                let { className: i } = e,
                    { experiments: n, location: p, user: v } = (0, g.g)(),
                    { formatDate: y, formatMessage: b } = (0, s.A)(),
                    { isEnabled: C } = null != (t = (0, o.P)()) ? t : {},
                    { language: A } = (0, _.h)(),
                    x = ((e) => {
                        let { checkExperiment: t, formatMessage: i, isWebApplication: r, language: a, tld: n, userRegion: s, year: l } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: i, tld: r, language: a, userRegion: n } = e,
                                    s = { id: c.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: u(c.COPYRIGHT_HOLDER, r, a) },
                                    l = { id: c.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: u(c.PRIVACY_POLICY, r, a) },
                                    o = { id: c.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: u(c.AGREEMENT, r, a) },
                                    d = { id: c.RECOMMENDATION_RULES, title: t({ id: 'footer.links-recommendation-rules' }), url: u(c.RECOMMENDATION_RULES, r, a) },
                                    m = { id: c.HELP, title: t({ id: 'footer.links-help' }), url: u(c.HELP, r, a) },
                                    p = [s, o, d];
                                return (i && 'ru' === n && p.push(l), p.push(m), p);
                            })({ formatMessage: i, isWebApplication: r, language: a, tld: n, userRegion: s }),
                            disclaimer: (0, m.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => i({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => i({ id: 'footer.explicit-content' }),
                                userRegion: s,
                            }),
                            copyrights: d({ formatMessage: i, language: a, tld: n, year: l }),
                        };
                    })({
                        checkExperiment: (e, t) => n.checkExperiment(e, t),
                        formatMessage: b,
                        isWebApplication: l.$3,
                        tld: p.tld,
                        language: A,
                        userRegion: v.account.data.userSessionRegionIso,
                        year: h(y),
                    });
                return (0, r.jsx)(N, { className: (0, a.$)({ [f().root_withOffsetForDeeplink]: C }, i), data: x });
            });
        },
        88349: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => r });
            let r = (e) => {
                let t = e?.split(':')[0];
                return (t?.includes('.') && t?.split('.').pop()) || '';
            };
        },
        94144: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => a, P: () => n });
            var r = i(53548);
            let a = (0, r.createContext)(null),
                n = () => (0, r.useContext)(a);
        },
        94159: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => d });
            var r = i(53548),
                a = i(32384),
                n = i(92009),
                s = i(90796),
                l = i(6890),
                o = i(19025),
                c = i(58096),
                u = i(84429);
            let d = (0, n.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(s.I),
                    { hash: t } = (0, o.g)(),
                    { screen: i, tab: n } = (0, c.j)();
                return (0, u.c)((r) => {
                    e &&
                        i &&
                        void 0 !== t &&
                        (0, a.rw)(e, {
                            ...r,
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            skeletonId: i.skeletonId,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            ...(n ?? l.Ve),
                        });
                });
            });
        },
        95756: (e, t, i) => {
            'use strict';

            i.d(t, { x: () => K });
            // for PulseSync WebHost: BEGIN imports for native addon context menu items
            var pulseSyncMenuJsx = i(88800),
                pulseSyncMenuItems = i(19934),
                pulseSyncMenuIcons = i(52300);
            // for PulseSync WebHost: END imports for native addon context menu items
            var r = i(88800),
                a = i(84961),
                n = i(53548),
                s = i(50987),
                l = i(7356),
                o = i(17392),
                c = i(18593),
                u = i(29993),
                d = i(19934),
                m = i(18143),
                p = i(29595),
                h = i(74965),
                _ = i(72288),
                g = i(66943),
                v = i(92966),
                f = i(56651),
                y = i(48749),
                b = i(22505),
                C = i(5407),
                A = i(64284),
                x = i(98427),
                N = i(57934),
                E = i(84384),
                I = i(9618),
                T = i(87762),
                k = i(95210),
                L = i(47964),
                O = i(46936),
                S = i(97956),
                R = i(98953),
                j = i(32721),
                P = i(18130),
                w = i(74648),
                M = i(52300);
            let D = (0, a.PA)((e) => {
                let { isFinished: t, onClick: i, className: a } = e,
                    { user: s } = (0, _.g)(),
                    l = (0, n.useMemo)(
                        () => (t ? (0, r.jsx)(w.A, { id: 'interface-actions.mark-all-non-listened' }) : (0, r.jsx)(w.A, { id: 'interface-actions.mark-all-listened' })),
                        [t],
                    );
                return (0, r.jsx)(d.Dr, {
                    className: a,
                    onClick: i,
                    icon: (0, r.jsx)(M.I, { variant: 'check', size: 'xxs' }),
                    disabled: !s.isAuthorized,
                    'data-test-id': o.S7.CONTEXT_MENU_MARK_ALL_LISTENED_BUTTON,
                    children: l,
                });
            });
            var F = i(93091),
                U = i(27817),
                B = i(74064),
                z = i(44988),
                G = i(15425),
                V = i(81066),
                H = i(18278),
                Y = i(41918);
            // for PulseSync: BEGIN download-to-file action in the album context menu
            var pulseSyncMst = i(40753);
            let pulseSyncDownloadAlbumToFile = (0, a.PA)((e) => {
                let { album: t } = e,
                    i = (0, n.useCallback)(async () => {
                        try {
                            let { albumResource: e, modelActionsLogger: i } = (0, pulseSyncMst._$)(t),
                                r = await e.getAlbumWithTracksIds({
                                    albumId: t.id,
                                    resumeStream: !1,
                                }),
                                s = (r?.volumes || [])
                                    .flat()
                                    .map((e) => (e?.id ? ''.concat(e.id, ':').concat(t.id) : null))
                                    .filter(Boolean),
                                a = Array.isArray(t.artists)
                                    ? t.artists
                                          .map((e) => e.name)
                                          .filter(Boolean)
                                          .join(', ')
                                    : t.artistName,
                                n = [t.title];
                            (['album', 'single'].includes(t.type ?? 'album') && a && n.unshift(a),
                                s.length && window.musicDesktop?.pulsesync.downloads.tracks?.(s, t.type ?? 'album', n.join(' — ')));
                        } catch (e) {
                            try {
                                (0, pulseSyncMst._$)(t).modelActionsLogger.error(e);
                            } catch {}
                        }
                    }, [t]);
                return (0, r.jsx)(d.Dr, {
                    onClick: i,
                    disabled: !t?.id,
                    icon: (0, r.jsx)(M.I, {
                        variant: 'download',
                        size: 'xxs',
                    }),
                    children: 'Скачать в файл',
                });
            });
            // for PulseSync: END download-to-file action in the album context menu
            let K = (0, a.PA)((e) => {
                // for PulseSync WebHost: BEGIN refresh the album menu when native addon slots change
                let [, pulseSyncSetAlbumMenuRevision] = (0, n.useState)(0);
                (0, n.useEffect)(() => {
                    const onNativeSlotChange = (event) => {
                        if (event.detail === 'albumContextMenu') pulseSyncSetAlbumMenuRevision((revision) => revision + 1);
                    };
                    document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    pulseSyncSetAlbumMenuRevision((revision) => revision + 1);
                    return () => document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                }, []);
                // for PulseSync WebHost: END refresh the album menu when native addon slots change
                var t, i;
                let { album: a, children: w, onOpenChange: M, open: K, wrapperClassName: W, variant: X, ...$ } = e,
                    { shouldShowBuySubscriptionModal: q, showBuySubscriptionModal: J } = (0, I.q)(),
                    {
                        settings: { isMobile: Z },
                        trailer: Q,
                        user: ee,
                        experiments: et,
                        albumCPA: { isPlusCPAEnabled: ei, isPlusCPAPlayerBarEnabled: er },
                    } = (0, _.g)(),
                    ea = (0, v.K)(a),
                    en = (0, f.A)(a),
                    es = (0, N.F)(),
                    el = ''.concat(A.U.ALBUM, '-').concat(a.id),
                    eo = a.isNonMusic && X === Y.z.PAGE,
                    ec = et.checkExperiment(S.z.WebEditorsFeatures, 'on'),
                    eu = !a.isNonMusic && !et.checkExperiment(S.z.WebNextProductWithoutRecommendation, 'on'),
                    { formatMessage: ed } = (0, s.A)(),
                    em = (0, C.P)(),
                    { pageAlbumId: ep } = (0, T.T)(),
                    eh = ei({ pageAlbumId: ep, albumId: a.id, isNonMusic: a.isNonMusic }),
                    e_ = er(a.id, a.isNonMusic),
                    eg = (() => {
                        let { user: e, album: t, fullscreenPlayer: i } = (0, _.g)(),
                            { notify: a } = (0, h.l)(),
                            { formatMessage: l } = (0, s.A)();
                        return (0, n.useCallback)(async () => {
                            var n, s;
                            if (!t) return;
                            let o = i.isOpened ? p.u.FULLSCREEN_ERROR : p.u.ERROR;
                            return e.isAuthorized
                                ? (await t.setListeningFinishedStatus()) !== m.T.OK
                                    ? void a((0, r.jsx)(g.h, { error: l({ id: 'error-messages.error-during-action' }) }), { containerId: o })
                                    : void (null == (s = t.meta) || s.updateFinished(!(null == (n = t.meta) ? void 0 : n.listeningFinished)))
                                : void a((0, r.jsx)(g.h, { error: l({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o });
                        }, [l, a, t, e.isAuthorized, i.isOpened]);
                    })(),
                    { shareLink: ev, pathname: ef } = (0, P.b)('/album/:albumId', { params: { albumId: a.id } }),
                    ey = (0, y.A)({ entityVariant: O.D.ALBUM, urlParams: { id: a.id } }),
                    { isPlaying: eb, togglePlay: eC } = (0, L.B)({
                        seeds: null != (i = null == a ? void 0 : a.seeds) ? i : [],
                        pageIdForFrom: x.b.RADIO,
                        blockIdForFrom: el,
                        parentContextId: a.id,
                    }),
                    { utmLink: eA } = (0, E.f)({ blockId: A.U.ALBUM, contextType: c.K.Album, contextId: null == a ? void 0 : a.id }),
                    ex = (0, u.c)(() => {
                        if (q && ee.isAuthorized) return void J();
                        !em() && (eb || eC());
                    }),
                    eN = (0, u.c)(() => {
                        if (q && !e_) return void J();
                        em() || (Q.setUtmLink(eA), Q.openAlbumTrailer(a.id), es(l.DomainObjectType.Album, String(a.id)));
                    });
                (0, k.N)(K);
                let eE = (0, n.useMemo)(() => {
                        if (!Z) return (0, r.jsx)(U.L, { onClick: en, isPinned: a.isPinned });
                    }, [a.isPinned, en, Z]),
                    eI = (0, n.useMemo)(() => {
                        let e = !eh && !ee.isAuthorized;
                        return a.isNonMusic
                            ? (0, r.jsx)(z.U, { onClick: ea, isLiked: a.isLiked, albumType: a.type })
                            : (0, r.jsx)(F.T, { onClick: ea, isLiked: a.isLiked, disabled: e });
                    }, [a.isLiked, a.type, ea, a.isNonMusic, ee.isAuthorized, eh]),
                    eT = (0, n.useMemo)(() => {
                        var e;
                        if (!a.isNonMusic && (null == (e = a.trailer) ? void 0 : e.isAvailable)) return (0, r.jsx)(G.N, { onClick: eN, disabled: !a.isAvailable });
                    }, [a.isAvailable, null == (t = a.trailer) ? void 0 : t.isAvailable, a.isNonMusic, eN]),
                    ek = (0, n.useMemo)(() => {
                        if (eu) return (0, r.jsx)(V.C, { onClick: ex, disabled: !a.isAvailable || (e_ && Z), variant: j.I.ALBUM, onOpenMenuChange: M });
                    }, [a.isAvailable, ex, eu, M, e_, Z]),
                    eL = { variant: R.Y.ALBUM, id: a.id, title: a.title, path: ef, albumArtistName: a.artistName, albumArtistId: a.artistId };
                // for PulseSync WebHost: BEGIN album context and native addon menu item rendering
                let pulseSyncInjectAlbumMenuItems = (items) =>
                    window.pulsesyncApi?.injectNativeSlotItems?.('albumContextMenu', items, {
                        eventDetail: {
                            id: String(a.id),
                            url: ef,
                            ...(a.title
                                ? {
                                      title: String(a.title),
                                  }
                                : {}),
                        },
                        renderItem: ({ key, payload, activate }) => {
                            const label = String(payload?.label ?? '').trim(),
                                icon = String(payload?.icon ?? '').trim();
                            if (!label || !icon) return null;
                            return (0, pulseSyncMenuJsx.jsx)(
                                pulseSyncMenuItems.Dr,
                                {
                                    icon: (0, pulseSyncMenuJsx.jsx)(pulseSyncMenuIcons.I, {
                                        variant: icon,
                                        size: 'xxs',
                                    }),
                                    onClick: () => {
                                        (activate(), M(!1));
                                    },
                                    children: label,
                                    'data-pulsesync-addon-menu-item': '',
                                },
                                key,
                            );
                        },
                    }) ?? items;
                // for PulseSync WebHost: END album context and native addon menu item rendering
                return (0, r.jsxs)(d.W1, {
                    isMobile: Z,
                    offsetOptions: 10,
                    open: K,
                    onOpenChange: M,
                    ariaLabel: ed({ id: 'interface-actions.context-menu' }),
                    wrapperClassName: W,
                    containerDataTestId: o.Kq.album.ALBUM_CONTEXT_MENU,
                    ...$,
                    // for PulseSync WebHost: BEGIN inject native addon items into the album context menu
                    children: pulseSyncInjectAlbumMenuItems([
                        Z && (0, r.jsx)(H.C, { getDescriptionTexts: a.getDescriptionTexts, entityId: a.id }),
                        ec && (0, r.jsx)(b.d, { entityVariant: O.D.ARTIST, adminUrl: ey }),
                        eE,
                        eI,
                        eT,
                        ek,
                        // for PulseSync: BEGIN insert the album download-to-file menu action
                        (0, r.jsx)(pulseSyncDownloadAlbumToFile, { album: a }),
                        // for PulseSync: END insert the album download-to-file menu action
                        w,
                        eo && (0, r.jsx)(D, { onClick: eg, isFinished: a.listeningFinished }),
                        (0, r.jsx)(B.H, { shareLink: ev, entityMeta: eL }),
                    ]),
                    // for PulseSync WebHost: END inject native addon items into the album context menu
                });
            });
        },
        96994: (e, t, i) => {
            'use strict';
            (i.r(t), i.d(t, { default: () => W }));
            var r = i(88800),
                a = i(53548),
                n = i(58390),
                s = i(65724),
                l = i(84961),
                o = i(50987),
                c = i(7356),
                u = i(65338),
                d = i(17392),
                m = i(29504),
                p = i(99279),
                h = i(10079),
                _ = i(69630),
                g = i(98427),
                v = i(46422),
                f = i(44230),
                y = i(37670),
                b = i(34961),
                C = i(53892),
                A = i(72288),
                x = i(54320),
                N = i(86790),
                E = i(60266),
                I = i(93317),
                T = i(37770),
                k = i(79418),
                L = i(25354),
                O = i(30144),
                S = i(324),
                R = i(46511),
                j = i(13012),
                P = i(57297),
                w = i(2218),
                M = i(77863),
                D = i(45383),
                F = i(40883);
            async function U(e, t) {
                let { locale: i, fullUrl: r, url: a, tld: n, host: s } = t,
                    l = await (0, R.W)(i),
                    o = e.title.fullTitle,
                    c = l({ id: 'metadata.genre-title' }, { genreTitle: o }),
                    u = (0, F.f)({ genreTitle: o, messageFormatter: l }),
                    d = new URL(''.concat('', '/meta/og-image.png'), 'https://'.concat(s)).href;
                return {
                    title: c,
                    description: u,
                    openGraph: (0, P.i)({
                        ogTitle: (0, j.N)(o),
                        ogDescription: u,
                        fullUrl: null != r ? r : '',
                        locale: i,
                        siteName: l({ id: 'metadata.yandex-music' }),
                        ogImage: d,
                    }),
                    twitter: (0, w.H)({ cardType: M.W.APP, title: c, url: null != a ? a : '', appName: l({ id: 'metadata.yandex-music' }) }),
                    appLinks: (0, S.X)({
                        additional: { tld: n, url: null != a ? a : '', fullUrl: null != r ? r : '', host: s },
                        appName: l({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, D.S)('/genre/:metatagId/albums', t.tld, { params: { metatagId: e.id } }),
                };
            }
            var B = i(70278),
                z = i(55761),
                G = i.n(z);
            let V = (0, l.PA)((e) => {
                let { metatagId: t, preloadedMeta: i } = e,
                    { albumsSubpage: l } = (0, b.s)(C.n.GENRE),
                    {
                        settings: { isMobile: S },
                    } = (0, A.g)(),
                    { formatMessage: R } = (0, o.A)(),
                    { contentScrollRef: j, setContentScrollRef: P } = (0, f.g)(),
                    w = (0, v.W)(),
                    M = (0, a.useCallback)(
                        (e) => {
                            t && l.getData({ metatagId: t, page: e, pageSize: L.cM });
                        },
                        [l, t],
                    );
                ((0, x.X)(l.pagesLoader, M),
                    (0, a.useEffect)(
                        () => () => {
                            l.reset();
                        },
                        [l],
                    ),
                    l.isNotFound && (0, n.notFound)(),
                    (0, y.J)(l.isResolved),
                    ((e) => {
                        let { fullscreenVideoPlayer: t } = (0, A.g)(),
                            i = null == e ? void 0 : e.fullTitle,
                            r = null == e ? void 0 : e.isResolved,
                            n = null == e ? void 0 : e.pagesLoader.isInitialRequestRejected,
                            s = (0, a.useCallback)(
                                (t) =>
                                    n
                                        ? {}
                                        : e && r && i
                                          ? U(
                                                ((e) => {
                                                    var t, i, r;
                                                    return {
                                                        id: '',
                                                        title: { title: '', fullTitle: e.fullTitle || '' },
                                                        albums: e.items.map(B.f),
                                                        pager: {
                                                            page: (null == (t = e.pagesLoader.pager) ? void 0 : t.page) || 0,
                                                            perPage: (null == (i = e.pagesLoader.pager) ? void 0 : i.perPage) || 0,
                                                            total: (null == (r = e.pagesLoader.pager) ? void 0 : r.total) || 0,
                                                        },
                                                    };
                                                })(e),
                                                t,
                                            )
                                          : void 0,
                                [e, i, r, n],
                            );
                        (0, O.C)(t.modal.isOpened ? null : s);
                    })(l));
                let D = (0, a.useMemo)(() => ({ Footer: () => (0, r.jsx)(E.A, { children: (0, r.jsx)(N.w, { className: G().footer }) }) }), []);
                if ((t && l.isNeededToLoad && (0, a.use)(l.getData({ preloadedMeta: i, metatagId: t, page: 0, pageSize: L.cM })), l.isSomethingWrong))
                    return (0, r.jsx)(p.SomethingWentWrong, {});
                let F = l.isShimmerVisible ? 20 : l.totalCount;
                return (0, r.jsx)(u.a, {
                    shouldTrackIncomingDeeplink: !0,
                    pageId: c.AppScreen.GenreAlbums,
                    pageIdForFrom: g.b.GENRE_ALBUMS,
                    children: (0, r.jsx)(_.h, {
                        scrollElement: j,
                        outerTitle: l.fullTitle,
                        children: (0, r.jsxs)('div', {
                            className: G().root,
                            'data-test-id': d.Xk.genre.GENRE_ALBUMS_PAGE,
                            children: [
                                (0, r.jsx)(I.Y, {
                                    variant: I.V.TEXT,
                                    withForwardControl: !1,
                                    withBackwardControl: w.canBack,
                                    children: (0, r.jsx)(m.DZ, { variant: 'h2', weight: 'bold', size: 'xl', lineClamp: 1, children: l.fullTitle }),
                                }),
                                (0, r.jsx)(k.$, {
                                    className: (0, s.$)(G().scrollContainer, G().important),
                                    customComponents: D,
                                    itemContentCallback: (e) => {
                                        let t = l.items[e],
                                            i = R({ id: 'loading-messages.entity-is-loading' }, { entityName: R({ id: 'entity-names.album' }) });
                                        return t ? (0, r.jsx)(h.a, { album: t, contentLinesCount: 4 }, t.id) : (0, r.jsx)(T.V, { 'aria-label': i, linesCount: 4 });
                                    },
                                    totalCount: F,
                                    initialItemCount: F,
                                    onGetDataByPage: M,
                                    pageSize: L.cM,
                                    totalRequests: l.requestsCount,
                                    listClassName: G().content,
                                    itemClassName: G().item,
                                    handleRef: P,
                                    context: { listAriaLabel: R({ id: 'mixes.albums-list' }, { genreName: l.fullTitle || '' }) },
                                    isMobileLayout: S,
                                    useWindowScroll: S,
                                }),
                            ],
                        }),
                    }),
                });
            });
            var H = i(19994),
                Y = i(1698);
            let K = () => {
                    let e = (0, v.W)(),
                        { formatMessage: t } = (0, o.A)(),
                        i = t({ id: 'loading-messages.entity-is-loading' }, { entityName: t({ id: 'entity-names.album' }) });
                    return (0, r.jsx)(_.h, {
                        scrollElement: null,
                        children: (0, r.jsxs)('div', {
                            className: G().root,
                            children: [
                                (0, r.jsx)(I.Y, {
                                    variant: I.V.TEXT,
                                    withForwardControl: !1,
                                    withBackwardControl: e.canBack,
                                    children: (0, r.jsx)(H.W, { className: G().shimmerTitle, radius: 'l' }),
                                }),
                                (0, r.jsx)('div', {
                                    className: (0, s.$)(G().scrollContainer, G().important, G().shimmerScrollContainer),
                                    children: (0, r.jsx)('div', {
                                        className: G().content,
                                        children: (0, r.jsx)(Y.e, { isActive: !0, itemClassName: G().item, 'aria-label': i, linesCount: 4, count: 20 }),
                                    }),
                                }),
                            ],
                        }),
                    });
                },
                W = () => {
                    let e = (0, n.useSearchParams)().get('metatagId');
                    return (e || (0, n.notFound)(), (0, r.jsx)(a.Suspense, { fallback: (0, r.jsx)(K, {}), children: (0, r.jsx)(V, { metatagId: e }) }));
                };
        },
        99839: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => r });
            let r = () => ({ year: 'numeric' });
        },
    },
    (e) => {
        (e.O(
            0,
            [
                9904, 2828, 8809, 1713, 4988, 4829, 1191, 8546, 1568, 6706, 4771, 4487, 2662, 6904, 2112, 987, 4261, 9347, 646, 8614, 8283, 4620, 5151, 2837, 4732, 9087,
                1598, 1928, 943, 9124, 900, 9934, 2470, 7670, 4441, 6374, 2088, 8979, 1352, 763, 2670, 7358,
            ],
            () => e((e.s = 55822)),
        ),
            (_N_E = e.O()));
    },
]);

(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7300],
    {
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
        10079: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => Q });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                n = i(53548),
                l = i(50987),
                o = i(7356),
                d = i(45149),
                u = i(67618),
                c = i(4638),
                m = i(17392),
                p = i(18593),
                h = i(61691),
                g = i(29993),
                _ = i(79070),
                b = i(29832),
                A = i(52300),
                C = i(7555),
                v = i(29504),
                y = i(60757),
                x = i(29008),
                k = i(92966),
                f = i(56651),
                N = i(13946),
                I = i(43443),
                S = i(5407),
                T = i(57934),
                L = i(84384),
                O = i(4795),
                j = i(87762),
                R = i(32414),
                w = i(78940),
                P = i(55693),
                M = i(39079),
                E = i(72288),
                D = i(52726),
                U = i(86298),
                B = i(81877),
                z = i(90224),
                G = i(49738),
                F = i(91292),
                W = i(56862),
                K = i(16704),
                V = i(56446),
                H = i(36207),
                q = i(41918);
            let Y = { mainAxis: -26, alignmentAxis: -16 },
                $ = { isEnabled: !0, width: 20, height: 8, tipRadius: 2, fill: 'var(--ym-background-color-primary-enabled-tooltip)' };
            var X = i(95756),
                Z = i(28304),
                J = i.n(Z);
            let Q = (0, r.PA)((e) => {
                let {
                        className: t,
                        children: i,
                        album: r,
                        contentLinesCount: Z,
                        withLikesCount: Q,
                        withChart: ee,
                        withAddition: et = !0,
                        withArtistName: ei = !0,
                        releaseDateFormatter: ea = R.s,
                    } = e,
                    es = (0, d.D)(),
                    {
                        user: er,
                        trailer: en,
                        settings: { isMobile: el },
                        albumCPA: { isPlusCPAEnabled: eo },
                        paywall: { modal: ed },
                    } = (0, E.g)(),
                    { from: eu, utmLink: ec } = (0, L.f)({ contextId: r.id, contextType: p.K.Album, utmForPageIds: r.artistIds }),
                    { formatMessage: em, formatDate: ep } = (0, l.A)(),
                    { sendLikeSearchFeedback: eh, sendNavigateSearchFeedback: eg, sendPlaySearchFeedback: e_ } = (0, P.z)(),
                    [eb, eA] = (0, n.useState)(!1),
                    [eC, ev] = (0, n.useState)(!1),
                    [ey, ex] = (0, n.useState)(!1),
                    ek = (0, u.S)(),
                    ef = (0, c.g)(),
                    eN = (0, k.K)(r),
                    eI = (0, f.A)(r),
                    eS = (0, w.Z)(r.url),
                    [eT, eL] = (0, n.useState)(!1),
                    eO = (0, T.F)(),
                    [ej, eR] = (0, n.useState)(!1),
                    ew = (0, S.P)(),
                    { pageAlbumId: eP } = (0, j.T)(),
                    eM = eo({ pageAlbumId: eP, albumId: r.id, isNonMusic: r.isNonMusic }),
                    eE = (0, O.N)(),
                    eD = r.isAvailableOnlyForPlus && !r.isUnsafeLegal && !r.isLegalRejected,
                    eU = eD && !el,
                    eB = r.isAvailable || eU || r.isAudiobook,
                    ez = (0, g.c)((e) => {
                        if ((e.stopPropagation(), ew())) return void e.preventDefault();
                        (en.openAlbumTrailer(r.id), eO(o.DomainObjectType.Album, String(r.id)));
                    }),
                    eG = r.type === h._.SINGLE ? em({ id: 'entity-names.single' }) : void 0,
                    eF = r.releaseDate ? ep(r.releaseDate, ea()) : void 0,
                    eW = ((e) => {
                        let t = e.filter((e) => !!e).join(' \xb7 ');
                        return 0 === t.length ? null : t;
                    })([null != eF ? eF : r.year, eG]),
                    eK = (0, x.r)(r.type),
                    eV = (0, n.useMemo)(() => {
                        var e;
                        let t = r.isLiked ? em({ id: 'entity-names.has-your-like' }) : '';
                        return ''
                            .concat(eK, ' ')
                            .concat(r.title, ' ')
                            .concat(null != (e = r.version) ? e : '', ' ')
                            .concat(t);
                    }, [eK, em, r.title, r.isLiked, r.version]),
                    { isPlaying: eH, togglePlay: eq } = (0, M.D)({
                        playContextParams: { contextData: { type: p.K.Album, meta: { id: r.id }, from: eu, utmLink: ec }, loadContextMeta: !0 },
                    }),
                    eY = (0, y.c)({ album: r, callback: eS }),
                    e$ = (0, y.c)({ album: r, callback: eq }),
                    eX = (0, g.c)((e) => {
                        (ek({ to: o.AppScreen.AlbumScreen }), null == eg || eg(), eY(e));
                    }),
                    eZ = (0, g.c)(() => {
                        if (!ew()) {
                            if (eE) return void ed.open();
                            (eC || eH || (ev(!0), null == e_ || e_()), e$(), eH || ef());
                        }
                    }),
                    eJ = (0, g.c)(() => {
                        (eb || r.isLiked || (eA(!0), null == eh || eh()), eN());
                    }),
                    eQ = (0, g.c)((e) => {
                        (ex(e), eL(e));
                    }),
                    e0 = (0, n.useMemo)(() => {
                        var e;
                        return (0, a.jsxs)(v.HL, {
                            className: (0, s.$)(J().title, { [J().title_withVersion]: r.version, [J().title_withChart]: ee }),
                            variant: 'div',
                            type: 'entity',
                            size: 's',
                            weight: 'medium',
                            lineClamp: 2,
                            'aria-hidden': !0,
                            'data-test-id': m.Kq.album.ALBUM_TITLE,
                            children: [
                                (0, a.jsx)(F.N, {
                                    'aria-label': ''.concat(r.title, ' ').concat(null != (e = r.version) ? e : ''),
                                    className: J().titleLink,
                                    href: r.url,
                                    tabIndex: -1,
                                    onClick: eX,
                                    'data-test-id': m.Kq.album.ALBUM_TITLE_LINK,
                                    children: r.title,
                                }),
                                r.version &&
                                    (0, a.jsx)(v.HL, {
                                        className: J().version,
                                        variant: 'span',
                                        'data-test-id': m.Kq.album.ALBUM_VERSION,
                                        children: ' '.concat(r.version),
                                    }),
                            ],
                        });
                    }, [r.title, r.url, r.version, eX, ee]),
                    e9 = (0, n.useMemo)(() => {
                        var e;
                        return (0, a.jsx)(F.N, {
                            className: J().srTitleLink,
                            href: r.url,
                            onClick: eX,
                            children: ''.concat(r.title, ' ').concat(null != (e = r.version) ? e : ''),
                        });
                    }, [r.title, r.url, r.version, eX]),
                    e8 = (0, n.useMemo)(() => {
                        var e;
                        if (null == r || null == (e = r.trailer) ? void 0 : e.isAvailable)
                            return (0, a.jsx)(
                                H.n,
                                {
                                    children: (0, a.jsx)(
                                        V.k,
                                        { className: (0, s.$)(J().trailerButton, J().control), radius: 'round', size: 's', iconSize: 'xxs', onClick: ez },
                                        r.getKey('TrailerButton'),
                                    ),
                                },
                                r.getKey('AlbumCardTrailerTooltip'),
                            );
                    }, [r, ez]),
                    e4 = (0, n.useMemo)(
                        () =>
                            (0, a.jsx)(
                                X.x,
                                {
                                    album: r,
                                    onOpenChange: eQ,
                                    open: ey,
                                    className: (0, s.$)(J().menuButton, J().control),
                                    icon: (0, a.jsx)(A.I, { size: 'xxs', variant: 'more' }),
                                    size: 's',
                                    variant: q.z.CARD,
                                    'data-test-id': m.Kq.album.ALBUM_CONTEXT_MENU_BUTTON,
                                },
                                r.getKey('AlbumContextMenu'),
                            ),
                        [r, eQ, ey],
                    ),
                    e5 = (0, n.useCallback)(
                        () =>
                            (0, a.jsx)(
                                K.D,
                                {
                                    className: (0, s.$)(J().playButton, J().control),
                                    buttonVariant: 'default',
                                    withHover: !1,
                                    iconSize: 'xl',
                                    variant: 'filled',
                                    onClick: eZ,
                                    isPlaying: eH,
                                    disabled: eU,
                                },
                                r.getKey('PlayButton'),
                            ),
                        [eU, r, eH, eZ],
                    ),
                    e1 = (0, n.useMemo)(
                        () =>
                            eU
                                ? (0, a.jsx)(D.S, {
                                      className: J().buyPlusPopover,
                                      buttonText: em({ id: 'interface-actions.more-details' }),
                                      isNested: !0,
                                      placement: 'top-start',
                                      isOpened: ej,
                                      onOpenChange: eR,
                                      textVariant: 'album',
                                      albumTextVariant: r.type,
                                      arrowProps: $,
                                      offsetOptions: Y,
                                      renderChildren: e5,
                                  })
                                : e5(),
                        [eU, ej, eR, em, e5, r.type],
                    ),
                    e2 = (0, _.L)(() => {
                        if (eU) return;
                        let e = !eM && !er.isAuthorized;
                        return (0, a.jsx)(
                            G.c,
                            {
                                className: (0, s.$)(J().likeButton, J().control),
                                isLiked: r.isLiked,
                                onClick: eJ,
                                variant: 'default',
                                size: 's',
                                iconSize: 'xxs',
                                disabled: e,
                            },
                            r.getKey('LikeButton'),
                        );
                    }),
                    e7 = (0, n.useMemo)(() => {
                        if (!eU)
                            return (0, a.jsx)(
                                W.O,
                                { onClick: eI, isPinned: r.isPinned, className: (0, s.$)(J().pinButton, J().control), withRipple: !1, isDisabled: eU },
                                r.getKey('PinButton'),
                            );
                    }, [r, eU, eI]),
                    e6 = (0, n.useMemo)(() => {
                        if (r.isAvailable || eU)
                            return (0, a.jsx)(b.hg, {
                                isVisible: ey || eT || ej,
                                className: J().controls,
                                playControl: e1,
                                likeControl: e2,
                                menuControl: e4,
                                pinControl: e7,
                                trailerControl: e8,
                            });
                    }, [r, ey, eT, e4, e8, ej, e1, e2, e7, eU]),
                    e3 = (0, n.useMemo)(
                        () =>
                            (0, a.jsx)(C.t, {
                                className: J().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': m.Kq.album.ALBUM_CARD,
                                children: (0, a.jsxs)('div', {
                                    className: J().coverBlock,
                                    onClick: eX,
                                    children: [
                                        (0, a.jsx)(B.B, {
                                            className: J().image,
                                            src: r.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: eV,
                                            withAvatarReplace: !0,
                                            isAvailable: eB,
                                            'aria-hidden': !0,
                                        }),
                                        eD && (0, a.jsx)(A.I, { variant: 'plusBadge', className: J().plusBadge }),
                                        e6,
                                    ],
                                }),
                            }),
                        [eX, r.coverUri, eB, eV, e6, eD],
                    );
                return (0, a.jsxs)(b.MN, {
                    ref: es,
                    className: (0, s.$)(J().root, { [J().root_withChart]: ee }, t),
                    'aria-label': eV,
                    explicitMarkComponent:
                        r.explicitDisclaimer &&
                        (0, a.jsx)(
                            z.N,
                            { className: J().explicitMark, getDescriptionTexts: r.getDescriptionTexts, variant: r.explicitDisclaimer },
                            r.getKey('AlbumCardExplicitMarkIcon'),
                        ),
                    title: e0,
                    srTitle: e9,
                    contentLinesCount: Z,
                    view: e3,
                    description:
                        ei &&
                        (0, a.jsx)(
                            N.i,
                            { className: J().artists, artists: r.artists, lineClamp: 1, linkClassName: J().artistLink, captionSize: 's' },
                            r.getKey('description'),
                        ),
                    chart:
                        ee &&
                        r.chart &&
                        (0, a.jsx)(I.t, { withIcon: !0, className: J().chart, position: r.chart.position, progress: r.chart.progress }, r.getKey('chart')),
                    'data-test-id': m.Kq.album.ALBUM_ITEM,
                    children: [
                        et &&
                            eW &&
                            (0, a.jsx)(v.HL, { className: J().addition, variant: 'div', type: 'entity', size: 's', weight: 'medium', lineClamp: 1, children: eW }),
                        Q &&
                            !!r.actualLikesCount &&
                            (0, a.jsx)(U.x, {
                                className: J().likeTextButton,
                                ariaLabel: em({ id: 'entity-names.likes-counter' }, { counter: r.actualLikesCount }),
                                likesCount: r.actualLikesCount,
                                isLiked: r.isLiked,
                                handleLikeClick: eN,
                            }),
                        i,
                    ],
                });
            });
        },
        13607: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { _: () => a }),
                (function (e) {
                    ((e.UP = 'up'), (e.DOWN = 'down'), (e.SAME = 'same'), (e.NEW = 'new'));
                })(a || (a = {})));
        },
        14567: (e, t) => {
            (e.exports = function (e, t, a, s) {
                return JSON.stringify(e, i(t, s), a);
            }).getSerialize = i;
            function i(e, t) {
                var i = [],
                    a = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return i[0] === t ? '[Circular ~]' : '[Circular ~.' + a.slice(0, i.indexOf(t)).join('.') + ']';
                        }),
                    function (s, r) {
                        if (i.length > 0) {
                            var n = i.indexOf(this);
                            (~n ? i.splice(n + 1) : i.push(this), ~n ? a.splice(n, 1 / 0, s) : a.push(s), ~i.indexOf(r) && (r = t.call(this, s, r)));
                        } else i.push(r);
                        return null == e ? r : e.call(this, s, r);
                    }
                );
            }
        },
        15816: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => m });
            var a = i(53548),
                s = i(32384),
                r = i(92009),
                n = i(90796),
                l = i(6890),
                o = i(62939),
                d = i(19025),
                u = i(58096),
                c = i(84429);
            let m = (0, r.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, a.useContext)(n.I),
                    { hash: t } = (0, d.g)(),
                    { screen: i, tab: r } = (0, u.j)(),
                    m = (0, a.useContext)(o.k)?.session,
                    { current: p } = (0, a.useRef)(Symbol()),
                    h = !!i,
                    g = (a) => {
                        if (!e || !m || !i?.pageId || void 0 === t || !h) return !1;
                        let n = {
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            skeletonId: i.skeletonId,
                            viewUuid: i.screenViewUuid,
                            ...(r ?? l.Ve),
                        };
                        return (a ? m.open(p, () => (0, s.Fn)(e, n)) : m.close(p, () => (0, s.PO)(e, n)), !0);
                    },
                    [_, b] = (0, a.useState)(() => ({ session: m, send: g, opened: !1 })),
                    A = _;
                (_.session !== m && b((A = { session: m, send: g, opened: !1 })),
                    (0, a.useInsertionEffect)(() => {
                        h && void 0 !== t && (A.send = g);
                    }, [A, t, h, g]));
                let C = (0, c.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, a.useEffect)(
                    () => (
                        C(A, !0),
                        () => {
                            (A.opened && C(A, !1), A.session?.release(p));
                        }
                    ),
                    [p, A, C],
                ),
                    (0, a.useEffect)(() => {
                        C(A, !0);
                    }, [A, t, h, C]));
            });
        },
        23877: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { Q: () => s, c: () => a }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(a || (a = {})));
            let s = { [a.ERROR]: 'error', [a.WARNING]: 'warn', [a.INFO]: 'info', [a.DEBUG]: 'debug', [a.TRACE]: 'trace' };
        },
        25883: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => l });
            var a = i(88800),
                s = i(84961),
                r = i(33719),
                n = i(5048);
            let l = (0, s.PA)((e) => {
                let { album: t, closeToast: i } = e,
                    s = (0, n.b)(t.type);
                return (0, a.jsx)(r.k, {
                    closeToast: i,
                    entityVariant: s,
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
            var a = i(53548),
                s = i(50987),
                r = i(61691),
                n = (function (e) {
                    return ((e.PIN = 'pin'), e);
                })({});
            let l = (e, t) => {
                let { formatMessage: i } = (0, s.A)();
                return (0, a.useMemo)(() => {
                    switch (e) {
                        case r._.SINGLE:
                            return i({ id: 'entity-names.single' });
                        case r._.PODCAST:
                            return i({ id: 'entity-names.podcast' });
                        case r._.AUDIOBOOK:
                            if ('pin' === t) return i({ id: 'entity-names.book' });
                            return i({ id: 'entity-names.audio' });
                        case r._.FAIRY_TALE:
                            return i({ id: 'entity-names.fairy-tale' });
                        default:
                            return i({ id: 'entity-names.album' });
                    }
                }, [e, i, t]);
            };
        },
        32414: (e, t, i) => {
            'use strict';
            i.d(t, { s: () => a });
            let a = () => ({ year: 'numeric', month: 'long', day: 'numeric' });
        },
        41918: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => a });
            var a = (function (e) {
                return ((e.PAGE = 'PAGE'), (e.CARD = 'CARD'), e);
            })({});
        },
        43443: (e, t, i) => {
            'use strict';
            i.d(t, { t: () => h });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                n = i(53548),
                l = i(50987),
                o = i(17392),
                d = i(13607),
                u = i(52300),
                c = i(29504),
                m = i(3099),
                p = i.n(m);
            let h = (0, r.PA)((e) => {
                let {
                        progress: t,
                        withIcon: i,
                        withCrownIcon: r,
                        position: m,
                        weight: h = 'normal',
                        isDisliked: g,
                        isDisabled: _,
                        className: b,
                        positionClassName: A,
                    } = e,
                    { formatMessage: C } = (0, l.A)(),
                    v = t || i,
                    y = (0, n.useMemo)(() => {
                        if (r) return 'crown';
                        switch (t) {
                            case d._.UP:
                                return 'chartUp';
                            case d._.DOWN:
                                return 'chartDown';
                            case d._.NEW:
                                return 'chartNew';
                            default:
                                return 'chartSame';
                        }
                    }, [t, r]),
                    x = (0, n.useMemo)(() => {
                        switch (t) {
                            case d._.UP:
                                return C({ id: 'entity-names.chart-up' });
                            case d._.DOWN:
                                return C({ id: 'entity-names.chart-down' });
                            case d._.NEW:
                                return C({ id: 'entity-names.chart-new' });
                            default:
                                return C({ id: 'entity-names.chart-same' });
                        }
                    }, [C, t]),
                    k = r ? 'crown' : t;
                return (0, a.jsxs)('div', {
                    className: (0, s.$)(p().root, b),
                    'data-test-id': o.OA.chart.CHART_PROGRESS,
                    children: [
                        (0, a.jsx)(c.HL, {
                            variant: 'div',
                            weight: h,
                            type: 'entity',
                            size: 'm',
                            className: (0, s.$)(p().position, A, { [p().position_disliked]: g, [p().position_disabled]: _ }),
                            'data-test-id': o.OA.chart.CHART_PROGRESS_POSITION,
                            children: m,
                        }),
                        v &&
                            (0, a.jsx)(u.I, {
                                variant: y,
                                size: 'xxs',
                                'aria-label': x,
                                className: (0, s.$)(p().progress, p()['progress_'.concat(k)], { [p().progress_disliked]: g, [p().progress_disabled]: _ }),
                                'data-test-id': o.OA.chart.CHART_PROGRESS_ICON,
                            }),
                    ],
                });
            });
        },
        44084: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => r });
            var a = i(23877),
                s = i(74021);
            class r extends s.q {
                disableLogToConsole;
                constructor(e) {
                    (super(e), (this.disableLogToConsole = e.disableLogToConsole));
                }
                info(e, t) {
                    this.maxLogLevel >= a.c.INFO && this.logToConsole(a.c.INFO, e, t);
                }
                debug(e, t) {
                    this.maxLogLevel >= a.c.DEBUG && this.logToConsole(a.c.DEBUG, e, t);
                }
                trace(e, t) {
                    this.maxLogLevel >= a.c.TRACE && this.logToConsole(a.c.TRACE, e, t);
                }
                warn(e, t) {
                    (this.maxLogLevel >= a.c.WARNING && this.logToConsole(a.c.WARNING, e, t), this.sendToErrorBooster(a.c.WARNING, e, t));
                }
                error(e, t) {
                    (this.maxLogLevel >= a.c.ERROR && this.logToConsole(a.c.ERROR, e, t), this.sendToErrorBooster(a.c.ERROR, e, t));
                }
                log(e, t) {
                    this.logToConsole(a.c.INFO, e, t);
                }
                logToConsole(e, t, i) {
                    if (this.disableLogToConsole) return;
                    let s = a.Q[e];
                    console[s](...this.formatMessage(e, t, i));
                }
                sendToErrorBooster(e, t, i) {
                    window.Ya.Rum.logError({ message: t, level: e, additional: { data: i ? this.obfuscateData({ ...this.additionalData, ...i }) : {} } });
                }
            }
        },
        46591: (e) => {
            e.exports = {
                root: 'ArtistAlbumsPage_root__UVZDz',
                scrollContainer: 'ArtistAlbumsPage_scrollContainer__2FrjI',
                important: 'ArtistAlbumsPage_important__Id_vh',
                footer: 'ArtistAlbumsPage_footer__6Nrct',
                item: 'ArtistAlbumsPage_item__kiegh',
                content: 'ArtistAlbumsPage_content__65D6P',
            };
        },
        47450: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => Z });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                n = i(53548),
                l = i(50987),
                o = i(58390),
                d = i(7356),
                u = i(65338),
                c = i(17392),
                m = i(63565),
                p = i(29993),
                h = i(29504),
                g = i(99279),
                _ = i(10079),
                b = i(96237),
                A = i(69630),
                C = i(91959),
                v = i(98427),
                y = i(46422),
                x = i(44230),
                k = i(37670),
                f = i(72288),
                N = i(87128),
                I = i(54320),
                S = i(19998),
                T = i(86790),
                L = i(60266),
                O = i(93317),
                j = i(37770),
                R = i(79418),
                w = i(81685),
                P = i(30144),
                M = i(324),
                E = i(53073),
                D = i(83418),
                U = i(46511),
                B = i(57297),
                z = i(2218),
                G = i(77863),
                F = i(45383),
                W = i(98774);
            async function K(e, t) {
                var i, a, s;
                if (!e) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {}, other: {} };
                let r = await (0, U.W)(t.locale),
                    n = r({ id: 'metadata.artist-albums-title' }, { artistName: e.artist.name }),
                    l = r({ id: 'metadata.artist-albums-description' }, { artistName: e.artist.name });
                return {
                    robots: (0, W.G)(e.artist),
                    title: n,
                    description: l,
                    openGraph: (0, B.i)({
                        ogTitle: n,
                        ogDescription: l,
                        ogType: 'website',
                        fullUrl: null != (i = t.fullUrl) ? i : '',
                        locale: t.locale,
                        customImage: (0, D.v)({ host: t.host }),
                        siteName: r({ id: 'metadata.yandex-music' }),
                    }),
                    twitter: (0, z.H)({ cardType: G.W.SUMMARY_LARGE_IMAGE, title: n, description: l }),
                    facebook: (0, E.k)(),
                    appLinks: (0, M.X)({
                        additional: { ...t, url: null != (a = t.url) ? a : '', fullUrl: null != (s = t.fullUrl) ? s : '', host: t.host },
                        appName: r({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, F.S)('/artist/:artistId/albums', t.tld, { params: { artistId: e.artist.id } }),
                };
            }
            async function V(e, t) {
                var i, a, s;
                if (!e) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {}, other: {} };
                let r = await (0, U.W)(t.locale),
                    n = r({ id: 'metadata.artist-compilations-title' }, { artistName: e.artist.name }),
                    l = r({ id: 'metadata.artist-compilations-description' }, { artistName: e.artist.name });
                return {
                    robots: (0, W.G)(e.artist),
                    title: n,
                    description: l,
                    openGraph: (0, B.i)({
                        ogTitle: n,
                        ogDescription: l,
                        ogType: 'website',
                        fullUrl: null != (i = t.fullUrl) ? i : '',
                        locale: t.locale,
                        customImage: (0, D.v)({ host: t.host }),
                        siteName: r({ id: 'metadata.yandex-music' }),
                    }),
                    twitter: (0, z.H)({ cardType: G.W.SUMMARY_LARGE_IMAGE, title: n, description: l }),
                    facebook: (0, E.k)(),
                    appLinks: (0, M.X)({
                        additional: { ...t, url: null != (a = t.url) ? a : '', fullUrl: null != (s = t.fullUrl) ? s : '', host: t.host },
                        appName: r({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, F.S)('/artist/:artistId/compilations', t.tld, { params: { artistId: e.artist.id } }),
                };
            }
            async function H(e, t) {
                var i, a, s;
                if (!e) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {}, other: {} };
                let r = await (0, U.W)(t.locale),
                    n = r({ id: 'metadata.artist-discography-title' }, { artistName: e.artist.name }),
                    l = r({ id: 'metadata.artist-discography-description' }, { artistName: e.artist.name });
                return {
                    robots: (0, W.G)(e.artist),
                    title: n,
                    description: l,
                    openGraph: (0, B.i)({
                        ogTitle: n,
                        ogDescription: l,
                        ogType: 'website',
                        fullUrl: null != (i = t.fullUrl) ? i : '',
                        locale: t.locale,
                        customImage: (0, D.v)({ host: t.host }),
                        siteName: r({ id: 'metadata.yandex-music' }),
                    }),
                    twitter: (0, z.H)({ cardType: G.W.SUMMARY_LARGE_IMAGE, title: n, description: l }),
                    facebook: (0, E.k)(),
                    appLinks: (0, M.X)({
                        additional: { ...t, url: null != (a = t.url) ? a : '', fullUrl: null != (s = t.fullUrl) ? s : '', host: t.host },
                        appName: r({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, F.S)('/artist/:artistId/discography', t.tld, { params: { artistId: e.artist.id } }),
                };
            }
            var q = i(27342),
                Y = i(63512),
                $ = i(46591),
                X = i.n($);
            let Z = (0, r.PA)((e) => {
                var t, i, r;
                let { artistId: M, variant: E, preloadedArtist: D, preloadedAlbums: U } = e,
                    {
                        artist: B,
                        settings: { isMobile: z },
                    } = (0, f.g)(),
                    { formatMessage: G } = (0, l.A)(),
                    { contentScrollRef: F, setContentScrollRef: W } = (0, x.g)(),
                    $ = (0, y.W)(),
                    Z = B.albumsSubpage.isShimmerVisible ? b.r3 : B.albumsSubpage.items.length,
                    J = (0, p.c)((e) => {
                        B.albumsSubpage.getData({ artistId: M, page: e, pageSize: b.r3, sort: { sortBy: m.g.YEAR } });
                    });
                (0, I.X)(B.albumsSubpage.pagesLoader, J);
                let Q = (0, C.S)({ artist: null == (t = B.meta) ? void 0 : t.artist, shouldHistoryBack: !0 });
                ((0, Y.G)(M),
                    (0, n.useEffect)(() => {
                        var e;
                        (null == (e = B.meta) ? void 0 : e.artist.isUnsafeLegal) && Q();
                    }, [null == (i = B.meta) ? void 0 : i.artist.isUnsafeLegal, Q]),
                    (0, q._)(B, M),
                    (0, n.useEffect)(
                        () => () => {
                            B.albumsSubpage.reset();
                        },
                        [B, B.albumsSubpage],
                    ),
                    B.albumsSubpage.isNotFound && (0, o.notFound)(),
                    (0, k.J)(B.albumsSubpage.isResolved),
                    ((e, t) => {
                        var i;
                        let { fullscreenVideoPlayer: a } = (0, f.g)(),
                            s = null == e || null == (i = e.meta) ? void 0 : i.artist,
                            r = null == e ? void 0 : e.infoLoadingState.isLoading,
                            l = null == e ? void 0 : e.infoLoadingState.isRejected,
                            o = (0, n.useCallback)(
                                (e) => {
                                    if (l) return {};
                                    if (!s || r) return;
                                    let i = (0, w.E)(s);
                                    switch (t) {
                                        case N.h.ALBUMS:
                                            return K({ artist: i }, e);
                                        case N.h.COMPILATIONS:
                                            return V({ artist: i }, e);
                                        case N.h.DISCOGRAPHY:
                                            return H({ artist: i }, e);
                                    }
                                },
                                [s, r, l, t],
                            );
                        (0, P.C)(a.modal.isOpened ? null : o);
                    })(B, E));
                let ee = (0, n.useMemo)(() => ({ Footer: () => (0, a.jsx)(L.A, { children: (0, a.jsx)(T.w, { className: X().footer }) }) }), []),
                    et = (0, n.useMemo)(() => {
                        switch (E) {
                            case N.h.DISCOGRAPHY:
                                return G({ id: 'page.artist-discography-header' }, { artistName: B.commonSubPage.artistName });
                            case N.h.COMPILATIONS:
                                return G({ id: 'page.artist-compilations-header' }, { artistName: B.commonSubPage.artistName });
                            default:
                                return G({ id: 'page.artist-albums-header' }, { artistName: B.commonSubPage.artistName });
                        }
                    }, [B.commonSubPage.artistName, G, E]),
                    ei = (0, n.useMemo)(() => {
                        switch (E) {
                            case N.h.DISCOGRAPHY:
                                return G({ id: 'entity-names.artist-studio-albums-list' });
                            case N.h.COMPILATIONS:
                                return G({ id: 'entity-names.artist-compilations-list' });
                            default:
                                return G({ id: 'entity-names.artist-albums-list' });
                        }
                    }, [G, E]),
                    ea = (0, n.useMemo)(() => {
                        switch (E) {
                            case N.h.DISCOGRAPHY:
                                return v.b.ARTIST_DISCOGRAPHY;
                            case N.h.COMPILATIONS:
                                return v.b.ARTIST_COMPILATIONS;
                            default:
                                return v.b.ARTIST_ALBUMS;
                        }
                    }, [E]),
                    es = [];
                return (M &&
                    B.albumsSubpage.isNeededToLoad &&
                    (B.albumsSubpage.setVariant(E),
                    es.push(B.albumsSubpage.getData({ artistId: M, page: 0, pageSize: b.r3, sort: { sortBy: m.g.YEAR }, preloadedAlbums: U }))),
                M && B.infoLoadingState.isNeededToLoad && es.push(B.getInfo({ artistId: M, preloadedArtist: D })),
                es.length && (0, n.use)(Promise.allSettled(es)),
                null == (r = B.meta) ? void 0 : r.artist.isLegalRejected)
                    ? (0, a.jsx)(S.M, { data: B.meta.artist.resolvedModalData })
                    : B.albumsSubpage.isRejected && !B.albumsSubpage.isNotFound
                      ? (0, a.jsx)(g.SomethingWentWrong, {})
                      : (0, a.jsx)(u.a, {
                            shouldTrackIncomingDeeplink: !0,
                            pageId: d.AppScreen.ArtistScreen,
                            pageIdForFrom: ea,
                            mainObjectId: M,
                            mainObjectType: d.DomainObjectType.Artist,
                            children: (0, a.jsx)(A.h, {
                                scrollElement: F,
                                outerTitle: et,
                                children: (0, a.jsxs)('div', {
                                    className: X().root,
                                    'data-test-id': c.Xk.artist.ARTIST_ALBUMS_PAGE,
                                    children: [
                                        (0, a.jsx)(O.Y, {
                                            variant: O.V.TEXT,
                                            withForwardControl: !1,
                                            withBackwardControl: $.canBack,
                                            children: (0, a.jsx)(h.DZ, { variant: 'h1', weight: 'bold', size: 'xl', lineClamp: 1, children: et }),
                                        }),
                                        (0, a.jsx)(R.$, {
                                            className: (0, s.$)(X().scrollContainer, X().important),
                                            listClassName: X().content,
                                            itemClassName: X().item,
                                            customComponents: ee,
                                            itemContentCallback: (e) => {
                                                let t = B.albumsSubpage.items[e],
                                                    i = G({ id: 'loading-messages.entity-is-loading' }, { entityName: G({ id: 'entity-names.playlist' }) });
                                                return t
                                                    ? (0, a.jsx)(_.a, { album: t, contentLinesCount: 4 }, t.id)
                                                    : (0, a.jsx)(j.V, { 'aria-label': i, linesCount: 4 });
                                            },
                                            totalCount: Z,
                                            onGetDataByPage: J,
                                            pageSize: b.r3,
                                            totalRequests: B.albumsSubpage.requestsCount,
                                            handleRef: W,
                                            context: { listAriaLabel: ei },
                                            isMobileLayout: z,
                                            useWindowScroll: z,
                                        }),
                                    ],
                                }),
                            }),
                        });
            });
        },
        56651: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => m });
            var a = i(88800),
                s = i(96706),
                r = i(53548),
                n = i(50987),
                l = i(29595),
                o = i(74965),
                d = i(72288),
                u = i(66943),
                c = i(25883);
            let m = (e) => {
                let { user: t } = (0, d.g)(),
                    { notify: i } = (0, o.l)(),
                    { formatMessage: m } = (0, n.A)(),
                    [p, h] = (0, r.useState)(!1);
                return (0, r.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, a.jsx)(u.h, { error: m({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (p) return;
                    let r = { ...(0, s.HO)(e), url: e.url, isPinned: !e.isPinned };
                    h(!0);
                    let n = await e.togglePin();
                    (h(!1),
                        n
                            ? i((0, a.jsx)(c.l, { album: r }), { containerId: l.u.INFO })
                            : i((0, a.jsx)(u.h, { error: m({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [e, m, i, p, t.isAuthorized]);
            };
        },
        60757: (e, t, i) => {
            'use strict';
            i.d(t, { c: () => s });
            var a = i(58217);
            let s = (e) => {
                let { album: t, callback: i, shouldHistoryBack: s } = e;
                return (0, a.l)({ entity: t, callback: i, modalBehavior: void 0 === s ? void 0 : { shouldHistoryBack: s }, preventDefaultWhenSafe: !0 });
            };
        },
        63565: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { g: () => a }),
                (function (e) {
                    ((e.RATING = 'rating'), (e.YEAR = 'year'));
                })(a || (a = {})));
        },
        65338: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => p });
            var a = i(88800),
                s = i(53548),
                r = i(62939),
                n = i(92009),
                l = i(67890),
                o = i(7356),
                d = i(32384),
                u = i(19025);
            let c = new WeakMap();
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
                        c.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                i = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                a = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                i();
                                            } finally {
                                                ((t = !1), e.length > 0 && a());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (i(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), a());
                                },
                            };
                        })();
                    (c.set(t, i), (this.queue = i));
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
            let p = (0, n.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...i }) => {
                    let n = (0, l.N)(),
                        c = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === o.DomainObjectType.NonApplicable))))(
                            i,
                        ),
                        [p, h] = (0, s.useState)(() => {
                            let e = new m(n.createScreenSession().screenViewUuid, n);
                            return { client: n, input: i, isReady: c, scope: c ? n.createScreenScope(i, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: i, to: a }) => {
                            let { hash: r } = (0, u.g)(),
                                n = (0, s.useRef)(void 0);
                            (0, s.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === n.current) {
                                    let { href: e, search: t } = window.location;
                                    n.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let s = n.current;
                                s &&
                                    i &&
                                    r &&
                                    ((n.current = null),
                                    (0, d.ID)(e, {
                                        pageId: o.AppScreen.Link,
                                        from: o.AppScreen.Link,
                                        to: a,
                                        hash: r,
                                        deepLink: s,
                                        entityType: o.EntityTypes.Deeplink,
                                        entityId: o.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, r, i, a]);
                        })({ client: n, enabled: t, isScreenReady: c, to: i.pageId }),
                        p.client !== n || p.input.pageId !== i.pageId || p.input.skeletonId !== i.skeletonId)
                    ) {
                        let t = new m(n.createScreenSession().screenViewUuid, n),
                            s = { client: n, input: i, isReady: c, scope: c ? n.createScreenScope(i, t) : null, session: t };
                        return (h(s), (0, a.jsx)(r.k, { value: s, children: e }));
                    }
                    if (
                        p.isReady !== c ||
                        p.input.mainObjectType !== i.mainObjectType ||
                        p.input.mainObjectId !== i.mainObjectId ||
                        p.input.displayReasonId !== i.displayReasonId ||
                        p.input.pageIdForFrom !== i.pageIdForFrom ||
                        p.input.pagePlacement !== i.pagePlacement ||
                        p.input.pageStyle !== i.pageStyle
                    ) {
                        let t = { ...p, input: i, isReady: c, scope: c ? n.createScreenScope(i, p.session) : null };
                        return (h(t), (0, a.jsx)(r.k, { value: t, children: e }));
                    }
                    return (0, a.jsx)(r.k, { value: p, children: e });
                },
            );
        },
        74021: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => o });
            var a = i(14567),
                s = i(243),
                r = i(62151),
                n = i(33396);
            let l = () => 'SECRET';
            class o {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: i }) {
                    ((this.maxLogLevel = t), (this.secureFields = i), (this.additionalData = e));
                }
                formatMessage(e, t, i = {}, s) {
                    let r,
                        l = String(t instanceof Error && t.stack ? t.stack : t),
                        o = (0, n.A)({ ...this.additionalData, ...i });
                    return (Object.keys(o).length && (r = this.obfuscateData(o)), s) ? `${l} ${a(r)}` : [l, r];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, s.A)(e, t) && (0, r.A)(e, t, l());
                    return e;
                }
            }
        },
        84218: (e) => {
            e.exports = { icon: 'CardLikes_icon__l95lW', root: 'CardLikes_root__g8ala' };
        },
        86298: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => m });
            var a = i(88800),
                s = i(65724),
                r = i(50987),
                n = i(17392),
                l = i(96817),
                o = i(52300),
                d = i(29504),
                u = i(84218),
                c = i.n(u);
            let m = (e) => {
                let { className: t, isLiked: i, likesCount: u, handleLikeClick: m, ariaLabel: p } = e,
                    { formatNumber: h } = (0, r.A)();
                return (0, a.jsx)(l.$, {
                    className: (0, s.$)(c().root, t),
                    onClick: m,
                    variant: 'text',
                    withRipple: !1,
                    icon: (0, a.jsx)(o.I, { variant: i ? 'likedVariant' : 'likeVariant', size: 'xxs', className: c().icon }),
                    'aria-label': p,
                    'data-test-id': n.S7.CARD_LIKES,
                    children: (0, a.jsx)(d.HL, { variant: 'div', size: 's', type: 'entity', weight: 'medium', children: h(u) }),
                });
            };
        },
        87128: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => a });
            var a = (function (e) {
                return ((e.DISCOGRAPHY = 'discography'), (e.ALBUMS = 'albums'), (e.COMPILATIONS = 'compilations'), e);
            })({});
        },
        94159: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => c });
            var a = i(53548),
                s = i(32384),
                r = i(92009),
                n = i(90796),
                l = i(6890),
                o = i(19025),
                d = i(58096),
                u = i(84429);
            let c = (0, r.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, a.useContext)(n.I),
                    { hash: t } = (0, o.g)(),
                    { screen: i, tab: r } = (0, d.j)();
                return (0, u.c)((a) => {
                    e &&
                        i &&
                        void 0 !== t &&
                        (0, s.rw)(e, {
                            ...a,
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            skeletonId: i.skeletonId,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            ...(r ?? l.Ve),
                        });
                });
            });
        },
        95756: (e, t, i) => {
            'use strict';

            i.d(t, { x: () => H });
            // for PulseSync WebHost: BEGIN imports for native addon context menu items
            var pulseSyncMenuJsx = i(88800),
                pulseSyncMenuItems = i(19934),
                pulseSyncMenuIcons = i(52300);
            // for PulseSync WebHost: END imports for native addon context menu items
            var a = i(88800),
                s = i(84961),
                r = i(53548),
                n = i(50987),
                l = i(7356),
                o = i(17392),
                d = i(18593),
                u = i(29993),
                c = i(19934),
                m = i(18143),
                p = i(29595),
                h = i(74965),
                g = i(72288),
                _ = i(66943),
                b = i(92966),
                A = i(56651),
                C = i(48749),
                v = i(22505),
                y = i(5407),
                x = i(64284),
                k = i(98427),
                f = i(57934),
                N = i(84384),
                I = i(9618),
                S = i(87762),
                T = i(95210),
                L = i(47964),
                O = i(46936),
                j = i(97956),
                R = i(98953),
                w = i(32721),
                P = i(18130),
                M = i(74648),
                E = i(52300);
            let D = (0, s.PA)((e) => {
                let { isFinished: t, onClick: i, className: s } = e,
                    { user: n } = (0, g.g)(),
                    l = (0, r.useMemo)(
                        () => (t ? (0, a.jsx)(M.A, { id: 'interface-actions.mark-all-non-listened' }) : (0, a.jsx)(M.A, { id: 'interface-actions.mark-all-listened' })),
                        [t],
                    );
                return (0, a.jsx)(c.Dr, {
                    className: s,
                    onClick: i,
                    icon: (0, a.jsx)(E.I, { variant: 'check', size: 'xxs' }),
                    disabled: !n.isAuthorized,
                    'data-test-id': o.S7.CONTEXT_MENU_MARK_ALL_LISTENED_BUTTON,
                    children: l,
                });
            });
            var U = i(93091),
                B = i(27817),
                z = i(74064),
                G = i(44988),
                F = i(15425),
                W = i(81066),
                K = i(18278),
                V = i(41918);
            // for PulseSync: BEGIN download-to-file action in the album context menu
            var pulseSyncMst = i(40753);
            let pulseSyncDownloadAlbumToFile = (0, s.PA)((e) => {
                let { album: t } = e,
                    i = (0, r.useCallback)(async () => {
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
                return (0, a.jsx)(c.Dr, {
                    onClick: i,
                    disabled: !t?.id,
                    icon: (0, a.jsx)(E.I, {
                        variant: 'download',
                        size: 'xxs',
                    }),
                    children: 'Скачать в файл',
                });
            });
            // for PulseSync: END download-to-file action in the album context menu
            let H = (0, s.PA)((e) => {
                // for PulseSync WebHost: BEGIN refresh the album menu when native addon slots change
                let [, pulseSyncSetAlbumMenuRevision] = (0, r.useState)(0);
                (0, r.useEffect)(() => {
                    const onNativeSlotChange = (event) => {
                        if (event.detail === 'albumContextMenu') pulseSyncSetAlbumMenuRevision((revision) => revision + 1);
                    };
                    document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    pulseSyncSetAlbumMenuRevision((revision) => revision + 1);
                    return () => document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                }, []);
                // for PulseSync WebHost: END refresh the album menu when native addon slots change
                var t, i;
                let { album: s, children: M, onOpenChange: E, open: H, wrapperClassName: q, variant: Y, ...$ } = e,
                    { shouldShowBuySubscriptionModal: X, showBuySubscriptionModal: Z } = (0, I.q)(),
                    {
                        settings: { isMobile: J },
                        trailer: Q,
                        user: ee,
                        experiments: et,
                        albumCPA: { isPlusCPAEnabled: ei, isPlusCPAPlayerBarEnabled: ea },
                    } = (0, g.g)(),
                    es = (0, b.K)(s),
                    er = (0, A.A)(s),
                    en = (0, f.F)(),
                    el = ''.concat(x.U.ALBUM, '-').concat(s.id),
                    eo = s.isNonMusic && Y === V.z.PAGE,
                    ed = et.checkExperiment(j.z.WebEditorsFeatures, 'on'),
                    eu = !s.isNonMusic && !et.checkExperiment(j.z.WebNextProductWithoutRecommendation, 'on'),
                    { formatMessage: ec } = (0, n.A)(),
                    em = (0, y.P)(),
                    { pageAlbumId: ep } = (0, S.T)(),
                    eh = ei({ pageAlbumId: ep, albumId: s.id, isNonMusic: s.isNonMusic }),
                    eg = ea(s.id, s.isNonMusic),
                    e_ = (() => {
                        let { user: e, album: t, fullscreenPlayer: i } = (0, g.g)(),
                            { notify: s } = (0, h.l)(),
                            { formatMessage: l } = (0, n.A)();
                        return (0, r.useCallback)(async () => {
                            var r, n;
                            if (!t) return;
                            let o = i.isOpened ? p.u.FULLSCREEN_ERROR : p.u.ERROR;
                            return e.isAuthorized
                                ? (await t.setListeningFinishedStatus()) !== m.T.OK
                                    ? void s((0, a.jsx)(_.h, { error: l({ id: 'error-messages.error-during-action' }) }), { containerId: o })
                                    : void (null == (n = t.meta) || n.updateFinished(!(null == (r = t.meta) ? void 0 : r.listeningFinished)))
                                : void s((0, a.jsx)(_.h, { error: l({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o });
                        }, [l, s, t, e.isAuthorized, i.isOpened]);
                    })(),
                    { shareLink: eb, pathname: eA } = (0, P.b)('/album/:albumId', { params: { albumId: s.id } }),
                    eC = (0, C.A)({ entityVariant: O.D.ALBUM, urlParams: { id: s.id } }),
                    { isPlaying: ev, togglePlay: ey } = (0, L.B)({
                        seeds: null != (i = null == s ? void 0 : s.seeds) ? i : [],
                        pageIdForFrom: k.b.RADIO,
                        blockIdForFrom: el,
                        parentContextId: s.id,
                    }),
                    { utmLink: ex } = (0, N.f)({ blockId: x.U.ALBUM, contextType: d.K.Album, contextId: null == s ? void 0 : s.id }),
                    ek = (0, u.c)(() => {
                        if (X && ee.isAuthorized) return void Z();
                        !em() && (ev || ey());
                    }),
                    ef = (0, u.c)(() => {
                        if (X && !eg) return void Z();
                        em() || (Q.setUtmLink(ex), Q.openAlbumTrailer(s.id), en(l.DomainObjectType.Album, String(s.id)));
                    });
                (0, T.N)(H);
                let eN = (0, r.useMemo)(() => {
                        if (!J) return (0, a.jsx)(B.L, { onClick: er, isPinned: s.isPinned });
                    }, [s.isPinned, er, J]),
                    eI = (0, r.useMemo)(() => {
                        let e = !eh && !ee.isAuthorized;
                        return s.isNonMusic
                            ? (0, a.jsx)(G.U, { onClick: es, isLiked: s.isLiked, albumType: s.type })
                            : (0, a.jsx)(U.T, { onClick: es, isLiked: s.isLiked, disabled: e });
                    }, [s.isLiked, s.type, es, s.isNonMusic, ee.isAuthorized, eh]),
                    eS = (0, r.useMemo)(() => {
                        var e;
                        if (!s.isNonMusic && (null == (e = s.trailer) ? void 0 : e.isAvailable)) return (0, a.jsx)(F.N, { onClick: ef, disabled: !s.isAvailable });
                    }, [s.isAvailable, null == (t = s.trailer) ? void 0 : t.isAvailable, s.isNonMusic, ef]),
                    eT = (0, r.useMemo)(() => {
                        if (eu) return (0, a.jsx)(W.C, { onClick: ek, disabled: !s.isAvailable || (eg && J), variant: w.I.ALBUM, onOpenMenuChange: E });
                    }, [s.isAvailable, ek, eu, E, eg, J]),
                    eL = { variant: R.Y.ALBUM, id: s.id, title: s.title, path: eA, albumArtistName: s.artistName, albumArtistId: s.artistId };
                // for PulseSync WebHost: BEGIN album context and native addon menu item rendering
                let pulseSyncInjectAlbumMenuItems = (items) =>
                    window.pulsesyncApi?.injectNativeSlotItems?.('albumContextMenu', items, {
                        eventDetail: {
                            id: String(s.id),
                            url: eA,
                            ...(s.title
                                ? {
                                      title: String(s.title),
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
                                        (activate(), E(!1));
                                    },
                                    children: label,
                                    'data-pulsesync-addon-menu-item': '',
                                },
                                key,
                            );
                        },
                    }) ?? items;
                // for PulseSync WebHost: END album context and native addon menu item rendering
                return (0, a.jsxs)(c.W1, {
                    isMobile: J,
                    offsetOptions: 10,
                    open: H,
                    onOpenChange: E,
                    ariaLabel: ec({ id: 'interface-actions.context-menu' }),
                    wrapperClassName: q,
                    containerDataTestId: o.Kq.album.ALBUM_CONTEXT_MENU,
                    ...$,
                    // for PulseSync WebHost: BEGIN inject native addon items into the album context menu
                    children: pulseSyncInjectAlbumMenuItems([
                        J && (0, a.jsx)(K.C, { getDescriptionTexts: s.getDescriptionTexts, entityId: s.id }),
                        ed && (0, a.jsx)(v.d, { entityVariant: O.D.ARTIST, adminUrl: eC }),
                        eN,
                        eI,
                        eS,
                        eT,
                        // for PulseSync: BEGIN insert the album download-to-file menu action
                        (0, a.jsx)(pulseSyncDownloadAlbumToFile, { album: s }),
                        // for PulseSync: END insert the album download-to-file menu action
                        M,
                        eo && (0, a.jsx)(D, { onClick: e_, isFinished: s.listeningFinished }),
                        (0, a.jsx)(z.H, { shareLink: eb, entityMeta: eL }),
                    ]),
                    // for PulseSync WebHost: END inject native addon items into the album context menu
                });
            });
        },
    },
]);

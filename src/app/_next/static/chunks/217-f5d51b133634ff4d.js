(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [217, 3341, 5722],
    {
        1698: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => a });
            var s = i(88800),
                n = i(37770);
            let a = (e) => {
                let {
                    isActive: t,
                    itemClassName: i,
                    round: a,
                    centered: l,
                    withInfo: r,
                    count: o = 10,
                    shimmerClassName: c,
                    linesCount: d,
                    'aria-label': u,
                    withSubcover: m,
                } = e;
                return Array.from(Array(o).keys()).map((e) =>
                    (0, s.jsx)(
                        n.V,
                        { isActive: t, linesCount: d, className: i, round: a, centered: l, withInfo: r, withSubcover: m, 'aria-label': u, shimmerClassName: c },
                        e,
                    ),
                );
            };
        },
        4370: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => n });
            var s = i(67174);
            let n = {
                main: (0, s.u)('/'),
                chart: (0, s.u)('/chart'),
                chartPodcasts: (0, s.u)('/chart/podcasts'),
                collection: (0, s.u)('/collection'),
                collectionAlbums: (0, s.u)('/collection/albums'),
                collectionArtists: (0, s.u)('/collection/artists'),
                collectionClips: (0, s.u)('/collection/clips'),
                collectionDislikes: (0, s.u)('/collection/dislikes'),
                collectionKids: (0, s.u)('/collection/kids'),
                collectionKidsAlbums: (0, s.u)('/collection/kids/albums'),
                collectionKidsPlaylists: (0, s.u)('/collection/kids/playlists'),
                collectionKidsTracks: (0, s.u)('/collection/kids/tracks'),
                collectionNonMusic: (0, s.u)('/collection/non-music'),
                collectionNonMusicLiked: (0, s.u)('/collection/non-music/liked'),
                collectionVibeRooms: (0, s.u)('/collection/multivibes'),
                collectionVibes: (0, s.u)('/collection/vibes'),
                collectionPlaylists: (0, s.u)('/collection/playlists'),
                collectionPlaylistsCreated: (0, s.u)('/collection/playlists/created'),
                collectionPlaylistsLiked: (0, s.u)('/collection/playlists/liked'),
                collectionShelf: (0, s.u)('/collection/shelf'),
                collectionShelfLiked: (0, s.u)('/collection/shelf/liked'),
                collectionShelfNewEpisodes: (0, s.u)('/collection/shelf/new-episodes'),
                collectionShelfRecentlyPlayed: (0, s.u)('/collection/shelf/recently-played'),
                concerts: (0, s.u)('/concerts'),
                kids: (0, s.u)('/kids'),
                mixes: (0, s.u)('/mixes'),
                musicHistory: (0, s.u)('/music-history'),
                muzmarket: (0, s.u)('/muzmarket'),
                mymusic: (0, s.u)('/mymusic'),
                mymusicDownloadsTracks: (0, s.u)('/mymusic/downloads/tracks'),
                multivibe: (0, s.u)('/multivibe'),
                nonMusic: (0, s.u)('/non-music'),
                pay: (0, s.u)('/pay'),
                userSlides: (0, s.u)('/slides/user'),
                search: (0, s.u)('/search'),
                searchHistory: (0, s.u)('/search/history'),
                settings: (0, s.u)('/settings'),
                video: (0, s.u)('/video'),
            };
        },
        10079: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => Q });
            var s = i(88800),
                n = i(65724),
                a = i(84961),
                l = i(53548),
                r = i(50987),
                o = i(7356),
                c = i(45149),
                d = i(67618),
                u = i(4638),
                m = i(17392),
                p = i(18593),
                h = i(61691),
                C = i(29993),
                g = i(79070),
                b = i(29832),
                v = i(52300),
                A = i(7555),
                x = i(29504),
                y = i(60757),
                _ = i(29008),
                k = i(92966),
                f = i(56651),
                T = i(13946),
                N = i(43443),
                j = i(5407),
                I = i(57934),
                L = i(84384),
                O = i(4795),
                S = i(87762),
                P = i(32414),
                R = i(78940),
                w = i(55693),
                E = i(39079),
                M = i(72288),
                B = i(52726),
                D = i(86298),
                U = i(81877),
                z = i(90224),
                F = i(49738),
                K = i(91292),
                V = i(56862),
                W = i(16704),
                q = i(56446),
                G = i(36207),
                H = i(41918);
            let $ = { mainAxis: -26, alignmentAxis: -16 },
                Y = { isEnabled: !0, width: 20, height: 8, tipRadius: 2, fill: 'var(--ym-background-color-primary-enabled-tooltip)' };
            var X = i(95756),
                J = i(28304),
                Z = i.n(J);
            let Q = (0, a.PA)((e) => {
                let {
                        className: t,
                        children: i,
                        album: a,
                        contentLinesCount: J,
                        withLikesCount: Q,
                        withChart: ee,
                        withAddition: et = !0,
                        withArtistName: ei = !0,
                        releaseDateFormatter: es = P.s,
                    } = e,
                    en = (0, c.D)(),
                    {
                        user: ea,
                        trailer: el,
                        settings: { isMobile: er },
                        albumCPA: { isPlusCPAEnabled: eo },
                        paywall: { modal: ec },
                    } = (0, M.g)(),
                    { from: ed, utmLink: eu } = (0, L.f)({ contextId: a.id, contextType: p.K.Album, utmForPageIds: a.artistIds }),
                    { formatMessage: em, formatDate: ep } = (0, r.A)(),
                    { sendLikeSearchFeedback: eh, sendNavigateSearchFeedback: eC, sendPlaySearchFeedback: eg } = (0, w.z)(),
                    [eb, ev] = (0, l.useState)(!1),
                    [eA, ex] = (0, l.useState)(!1),
                    [ey, e_] = (0, l.useState)(!1),
                    ek = (0, d.S)(),
                    ef = (0, u.g)(),
                    eT = (0, k.K)(a),
                    eN = (0, f.A)(a),
                    ej = (0, R.Z)(a.url),
                    [eI, eL] = (0, l.useState)(!1),
                    eO = (0, I.F)(),
                    [eS, eP] = (0, l.useState)(!1),
                    eR = (0, j.P)(),
                    { pageAlbumId: ew } = (0, S.T)(),
                    eE = eo({ pageAlbumId: ew, albumId: a.id, isNonMusic: a.isNonMusic }),
                    eM = (0, O.N)(),
                    eB = a.isAvailableOnlyForPlus && !a.isUnsafeLegal && !a.isLegalRejected,
                    eD = eB && !er,
                    eU = a.isAvailable || eD || a.isAudiobook,
                    ez = (0, C.c)((e) => {
                        if ((e.stopPropagation(), eR())) return void e.preventDefault();
                        (el.openAlbumTrailer(a.id), eO(o.DomainObjectType.Album, String(a.id)));
                    }),
                    eF = a.type === h._.SINGLE ? em({ id: 'entity-names.single' }) : void 0,
                    eK = a.releaseDate ? ep(a.releaseDate, es()) : void 0,
                    eV = ((e) => {
                        let t = e.filter((e) => !!e).join(' \xb7 ');
                        return 0 === t.length ? null : t;
                    })([null != eK ? eK : a.year, eF]),
                    eW = (0, _.r)(a.type),
                    eq = (0, l.useMemo)(() => {
                        var e;
                        let t = a.isLiked ? em({ id: 'entity-names.has-your-like' }) : '';
                        return ''
                            .concat(eW, ' ')
                            .concat(a.title, ' ')
                            .concat(null != (e = a.version) ? e : '', ' ')
                            .concat(t);
                    }, [eW, em, a.title, a.isLiked, a.version]),
                    { isPlaying: eG, togglePlay: eH } = (0, E.D)({
                        playContextParams: { contextData: { type: p.K.Album, meta: { id: a.id }, from: ed, utmLink: eu }, loadContextMeta: !0 },
                    }),
                    e$ = (0, y.c)({ album: a, callback: ej }),
                    eY = (0, y.c)({ album: a, callback: eH }),
                    eX = (0, C.c)((e) => {
                        (ek({ to: o.AppScreen.AlbumScreen }), null == eC || eC(), e$(e));
                    }),
                    eJ = (0, C.c)(() => {
                        if (!eR()) {
                            if (eM) return void ec.open();
                            (eA || eG || (ex(!0), null == eg || eg()), eY(), eG || ef());
                        }
                    }),
                    eZ = (0, C.c)(() => {
                        (eb || a.isLiked || (ev(!0), null == eh || eh()), eT());
                    }),
                    eQ = (0, C.c)((e) => {
                        (e_(e), eL(e));
                    }),
                    e0 = (0, l.useMemo)(() => {
                        var e;
                        return (0, s.jsxs)(x.HL, {
                            className: (0, n.$)(Z().title, { [Z().title_withVersion]: a.version, [Z().title_withChart]: ee }),
                            variant: 'div',
                            type: 'entity',
                            size: 's',
                            weight: 'medium',
                            lineClamp: 2,
                            'aria-hidden': !0,
                            'data-test-id': m.Kq.album.ALBUM_TITLE,
                            children: [
                                (0, s.jsx)(K.N, {
                                    'aria-label': ''.concat(a.title, ' ').concat(null != (e = a.version) ? e : ''),
                                    className: Z().titleLink,
                                    href: a.url,
                                    tabIndex: -1,
                                    onClick: eX,
                                    'data-test-id': m.Kq.album.ALBUM_TITLE_LINK,
                                    children: a.title,
                                }),
                                a.version &&
                                    (0, s.jsx)(x.HL, {
                                        className: Z().version,
                                        variant: 'span',
                                        'data-test-id': m.Kq.album.ALBUM_VERSION,
                                        children: ' '.concat(a.version),
                                    }),
                            ],
                        });
                    }, [a.title, a.url, a.version, eX, ee]),
                    e9 = (0, l.useMemo)(() => {
                        var e;
                        return (0, s.jsx)(K.N, {
                            className: Z().srTitleLink,
                            href: a.url,
                            onClick: eX,
                            children: ''.concat(a.title, ' ').concat(null != (e = a.version) ? e : ''),
                        });
                    }, [a.title, a.url, a.version, eX]),
                    e8 = (0, l.useMemo)(() => {
                        var e;
                        if (null == a || null == (e = a.trailer) ? void 0 : e.isAvailable)
                            return (0, s.jsx)(
                                G.n,
                                {
                                    children: (0, s.jsx)(
                                        q.k,
                                        { className: (0, n.$)(Z().trailerButton, Z().control), radius: 'round', size: 's', iconSize: 'xxs', onClick: ez },
                                        a.getKey('TrailerButton'),
                                    ),
                                },
                                a.getKey('AlbumCardTrailerTooltip'),
                            );
                    }, [a, ez]),
                    e4 = (0, l.useMemo)(
                        () =>
                            (0, s.jsx)(
                                X.x,
                                {
                                    album: a,
                                    onOpenChange: eQ,
                                    open: ey,
                                    className: (0, n.$)(Z().menuButton, Z().control),
                                    icon: (0, s.jsx)(v.I, { size: 'xxs', variant: 'more' }),
                                    size: 's',
                                    variant: H.z.CARD,
                                    'data-test-id': m.Kq.album.ALBUM_CONTEXT_MENU_BUTTON,
                                },
                                a.getKey('AlbumContextMenu'),
                            ),
                        [a, eQ, ey],
                    ),
                    e1 = (0, l.useCallback)(
                        () =>
                            (0, s.jsx)(
                                W.D,
                                {
                                    className: (0, n.$)(Z().playButton, Z().control),
                                    buttonVariant: 'default',
                                    withHover: !1,
                                    iconSize: 'xl',
                                    variant: 'filled',
                                    onClick: eJ,
                                    isPlaying: eG,
                                    disabled: eD,
                                },
                                a.getKey('PlayButton'),
                            ),
                        [eD, a, eG, eJ],
                    ),
                    e7 = (0, l.useMemo)(
                        () =>
                            eD
                                ? (0, s.jsx)(B.S, {
                                      className: Z().buyPlusPopover,
                                      buttonText: em({ id: 'interface-actions.more-details' }),
                                      isNested: !0,
                                      placement: 'top-start',
                                      isOpened: eS,
                                      onOpenChange: eP,
                                      textVariant: 'album',
                                      albumTextVariant: a.type,
                                      arrowProps: Y,
                                      offsetOptions: $,
                                      renderChildren: e1,
                                  })
                                : e1(),
                        [eD, eS, eP, em, e1, a.type],
                    ),
                    e2 = (0, g.L)(() => {
                        if (eD) return;
                        let e = !eE && !ea.isAuthorized;
                        return (0, s.jsx)(
                            F.c,
                            {
                                className: (0, n.$)(Z().likeButton, Z().control),
                                isLiked: a.isLiked,
                                onClick: eZ,
                                variant: 'default',
                                size: 's',
                                iconSize: 'xxs',
                                disabled: e,
                            },
                            a.getKey('LikeButton'),
                        );
                    }),
                    e5 = (0, l.useMemo)(() => {
                        if (!eD)
                            return (0, s.jsx)(
                                V.O,
                                { onClick: eN, isPinned: a.isPinned, className: (0, n.$)(Z().pinButton, Z().control), withRipple: !1, isDisabled: eD },
                                a.getKey('PinButton'),
                            );
                    }, [a, eD, eN]),
                    e6 = (0, l.useMemo)(() => {
                        if (a.isAvailable || eD)
                            return (0, s.jsx)(b.hg, {
                                isVisible: ey || eI || eS,
                                className: Z().controls,
                                playControl: e7,
                                likeControl: e2,
                                menuControl: e4,
                                pinControl: e5,
                                trailerControl: e8,
                            });
                    }, [a, ey, eI, e4, e8, eS, e7, e2, e5, eD]),
                    e3 = (0, l.useMemo)(
                        () =>
                            (0, s.jsx)(A.t, {
                                className: Z().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': m.Kq.album.ALBUM_CARD,
                                children: (0, s.jsxs)('div', {
                                    className: Z().coverBlock,
                                    onClick: eX,
                                    children: [
                                        (0, s.jsx)(U.B, {
                                            className: Z().image,
                                            src: a.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: eq,
                                            withAvatarReplace: !0,
                                            isAvailable: eU,
                                            'aria-hidden': !0,
                                        }),
                                        eB && (0, s.jsx)(v.I, { variant: 'plusBadge', className: Z().plusBadge }),
                                        e6,
                                    ],
                                }),
                            }),
                        [eX, a.coverUri, eU, eq, e6, eB],
                    );
                return (0, s.jsxs)(b.MN, {
                    ref: en,
                    className: (0, n.$)(Z().root, { [Z().root_withChart]: ee }, t),
                    'aria-label': eq,
                    explicitMarkComponent:
                        a.explicitDisclaimer &&
                        (0, s.jsx)(
                            z.N,
                            { className: Z().explicitMark, getDescriptionTexts: a.getDescriptionTexts, variant: a.explicitDisclaimer },
                            a.getKey('AlbumCardExplicitMarkIcon'),
                        ),
                    title: e0,
                    srTitle: e9,
                    contentLinesCount: J,
                    view: e3,
                    description:
                        ei &&
                        (0, s.jsx)(
                            T.i,
                            { className: Z().artists, artists: a.artists, lineClamp: 1, linkClassName: Z().artistLink, captionSize: 's' },
                            a.getKey('description'),
                        ),
                    chart:
                        ee &&
                        a.chart &&
                        (0, s.jsx)(N.t, { withIcon: !0, className: Z().chart, position: a.chart.position, progress: a.chart.progress }, a.getKey('chart')),
                    'data-test-id': m.Kq.album.ALBUM_ITEM,
                    children: [
                        et &&
                            eV &&
                            (0, s.jsx)(x.HL, { className: Z().addition, variant: 'div', type: 'entity', size: 's', weight: 'medium', lineClamp: 1, children: eV }),
                        Q &&
                            !!a.actualLikesCount &&
                            (0, s.jsx)(D.x, {
                                className: Z().likeTextButton,
                                ariaLabel: em({ id: 'entity-names.likes-counter' }, { counter: a.actualLikesCount }),
                                likesCount: a.actualLikesCount,
                                isLiked: a.isLiked,
                                handleLikeClick: eT,
                            }),
                        i,
                    ],
                });
            });
        },
        14567: (e, t) => {
            (e.exports = function (e, t, s, n) {
                return JSON.stringify(e, i(t, n), s);
            }).getSerialize = i;
            function i(e, t) {
                var i = [],
                    s = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return i[0] === t ? '[Circular ~]' : '[Circular ~.' + s.slice(0, i.indexOf(t)).join('.') + ']';
                        }),
                    function (n, a) {
                        if (i.length > 0) {
                            var l = i.indexOf(this);
                            (~l ? i.splice(l + 1) : i.push(this), ~l ? s.splice(l, 1 / 0, n) : s.push(n), ~i.indexOf(a) && (a = t.call(this, n, a)));
                        } else i.push(a);
                        return null == e ? a : e.call(this, n, a);
                    }
                );
            }
        },
        15816: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => m });
            var s = i(53548),
                n = i(32384),
                a = i(92009),
                l = i(90796),
                r = i(6890),
                o = i(62939),
                c = i(19025),
                d = i(58096),
                u = i(84429);
            let m = (0, a.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, s.useContext)(l.I),
                    { hash: t } = (0, c.g)(),
                    { screen: i, tab: a } = (0, d.j)(),
                    m = (0, s.useContext)(o.k)?.session,
                    { current: p } = (0, s.useRef)(Symbol()),
                    h = !!i,
                    C = (s) => {
                        if (!e || !m || !i?.pageId || void 0 === t || !h) return !1;
                        let l = {
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            skeletonId: i.skeletonId,
                            viewUuid: i.screenViewUuid,
                            ...(a ?? r.Ve),
                        };
                        return (s ? m.open(p, () => (0, n.Fn)(e, l)) : m.close(p, () => (0, n.PO)(e, l)), !0);
                    },
                    [g, b] = (0, s.useState)(() => ({ session: m, send: C, opened: !1 })),
                    v = g;
                (g.session !== m && b((v = { session: m, send: C, opened: !1 })),
                    (0, s.useInsertionEffect)(() => {
                        h && void 0 !== t && (v.send = C);
                    }, [v, t, h, C]));
                let A = (0, u.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, s.useEffect)(
                    () => (
                        A(v, !0),
                        () => {
                            (v.opened && A(v, !1), v.session?.release(p));
                        }
                    ),
                    [p, v, A],
                ),
                    (0, s.useEffect)(() => {
                        A(v, !0);
                    }, [v, t, h, A]));
            });
        },
        23877: (e, t, i) => {
            'use strict';
            var s;
            (i.d(t, { Q: () => n, c: () => s }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(s || (s = {})));
            let n = { [s.ERROR]: 'error', [s.WARNING]: 'warn', [s.INFO]: 'info', [s.DEBUG]: 'debug', [s.TRACE]: 'trace' };
        },
        25883: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => r });
            var s = i(88800),
                n = i(84961),
                a = i(33719),
                l = i(5048);
            let r = (0, n.PA)((e) => {
                let { album: t, closeToast: i } = e,
                    n = (0, l.b)(t.type);
                return (0, s.jsx)(a.k, {
                    closeToast: i,
                    entityVariant: n,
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
            i.d(t, { c: () => l, r: () => r });
            var s = i(53548),
                n = i(50987),
                a = i(61691),
                l = (function (e) {
                    return ((e.PIN = 'pin'), e);
                })({});
            let r = (e, t) => {
                let { formatMessage: i } = (0, n.A)();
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
        41918: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => s });
            var s = (function (e) {
                return ((e.PAGE = 'PAGE'), (e.CARD = 'CARD'), e);
            })({});
        },
        44084: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => a });
            var s = i(23877),
                n = i(74021);
            class a extends n.q {
                disableLogToConsole;
                constructor(e) {
                    (super(e), (this.disableLogToConsole = e.disableLogToConsole));
                }
                info(e, t) {
                    this.maxLogLevel >= s.c.INFO && this.logToConsole(s.c.INFO, e, t);
                }
                debug(e, t) {
                    this.maxLogLevel >= s.c.DEBUG && this.logToConsole(s.c.DEBUG, e, t);
                }
                trace(e, t) {
                    this.maxLogLevel >= s.c.TRACE && this.logToConsole(s.c.TRACE, e, t);
                }
                warn(e, t) {
                    (this.maxLogLevel >= s.c.WARNING && this.logToConsole(s.c.WARNING, e, t), this.sendToErrorBooster(s.c.WARNING, e, t));
                }
                error(e, t) {
                    (this.maxLogLevel >= s.c.ERROR && this.logToConsole(s.c.ERROR, e, t), this.sendToErrorBooster(s.c.ERROR, e, t));
                }
                log(e, t) {
                    this.logToConsole(s.c.INFO, e, t);
                }
                logToConsole(e, t, i) {
                    if (this.disableLogToConsole) return;
                    let n = s.Q[e];
                    console[n](...this.formatMessage(e, t, i));
                }
                sendToErrorBooster(e, t, i) {
                    window.Ya.Rum.logError({ message: t, level: e, additional: { data: i ? this.obfuscateData({ ...this.additionalData, ...i }) : {} } });
                }
            }
        },
        48257: (e) => {
            e.exports = {
                root: 'ChartPodcastsPage_root__J5lnx',
                scrollContainer: 'ChartPodcastsPage_scrollContainer__WQTf7',
                important: 'ChartPodcastsPage_important__fW45m',
                shimmerScrollContainer: 'ChartPodcastsPage_shimmerScrollContainer__nOO43',
                footer: 'ChartPodcastsPage_footer__7ytrT',
                item: 'ChartPodcastsPage_item__vGRt8',
                content: 'ChartPodcastsPage_content__NcV4M',
                shimmerTitle: 'ChartPodcastsPage_shimmerTitle__Missw',
            };
        },
        56651: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => m });
            var s = i(88800),
                n = i(96706),
                a = i(53548),
                l = i(50987),
                r = i(29595),
                o = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(25883);
            let m = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, o.l)(),
                    { formatMessage: m } = (0, l.A)(),
                    [p, h] = (0, a.useState)(!1);
                return (0, a.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, s.jsx)(d.h, { error: m({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: r.u.ERROR });
                    if (p) return;
                    let a = { ...(0, n.HO)(e), url: e.url, isPinned: !e.isPinned };
                    h(!0);
                    let l = await e.togglePin();
                    (h(!1),
                        l
                            ? i((0, s.jsx)(u.l, { album: a }), { containerId: r.u.INFO })
                            : i((0, s.jsx)(d.h, { error: m({ id: 'error-messages.error-during-action' }) }), { containerId: r.u.ERROR }));
                }, [e, m, i, p, t.isAuthorized]);
            };
        },
        60757: (e, t, i) => {
            'use strict';
            i.d(t, { c: () => n });
            var s = i(58217);
            let n = (e) => {
                let { album: t, callback: i, shouldHistoryBack: n } = e;
                return (0, s.l)({ entity: t, callback: i, modalBehavior: void 0 === n ? void 0 : { shouldHistoryBack: n }, preventDefaultWhenSafe: !0 });
            };
        },
        65338: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => p });
            var s = i(88800),
                n = i(53548),
                a = i(62939),
                l = i(92009),
                r = i(67890),
                o = i(7356),
                c = i(32384),
                d = i(19025);
            let u = new WeakMap();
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
                        u.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                i = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                s = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                i();
                                            } finally {
                                                ((t = !1), e.length > 0 && s());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (i(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), s());
                                },
                            };
                        })();
                    (u.set(t, i), (this.queue = i));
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
            let p = (0, l.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...i }) => {
                    let l = (0, r.N)(),
                        u = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === o.DomainObjectType.NonApplicable))))(
                            i,
                        ),
                        [p, h] = (0, n.useState)(() => {
                            let e = new m(l.createScreenSession().screenViewUuid, l);
                            return { client: l, input: i, isReady: u, scope: u ? l.createScreenScope(i, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: i, to: s }) => {
                            let { hash: a } = (0, d.g)(),
                                l = (0, n.useRef)(void 0);
                            (0, n.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === l.current) {
                                    let { href: e, search: t } = window.location;
                                    l.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let n = l.current;
                                n &&
                                    i &&
                                    a &&
                                    ((l.current = null),
                                    (0, c.ID)(e, {
                                        pageId: o.AppScreen.Link,
                                        from: o.AppScreen.Link,
                                        to: s,
                                        hash: a,
                                        deepLink: n,
                                        entityType: o.EntityTypes.Deeplink,
                                        entityId: o.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, a, i, s]);
                        })({ client: l, enabled: t, isScreenReady: u, to: i.pageId }),
                        p.client !== l || p.input.pageId !== i.pageId || p.input.skeletonId !== i.skeletonId)
                    ) {
                        let t = new m(l.createScreenSession().screenViewUuid, l),
                            n = { client: l, input: i, isReady: u, scope: u ? l.createScreenScope(i, t) : null, session: t };
                        return (h(n), (0, s.jsx)(a.k, { value: n, children: e }));
                    }
                    if (
                        p.isReady !== u ||
                        p.input.mainObjectType !== i.mainObjectType ||
                        p.input.mainObjectId !== i.mainObjectId ||
                        p.input.displayReasonId !== i.displayReasonId ||
                        p.input.pageIdForFrom !== i.pageIdForFrom ||
                        p.input.pagePlacement !== i.pagePlacement ||
                        p.input.pageStyle !== i.pageStyle
                    ) {
                        let t = { ...p, input: i, isReady: u, scope: u ? l.createScreenScope(i, p.session) : null };
                        return (h(t), (0, s.jsx)(a.k, { value: t, children: e }));
                    }
                    return (0, s.jsx)(a.k, { value: p, children: e });
                },
            );
        },
        70236: (e, t, i) => {
            'use strict';
            i.d(t, { ChartPodcastsPage: () => P });
            var s = i(88800),
                n = i(65724),
                a = i(84961),
                l = i(53548),
                r = i(50987),
                o = i(58390),
                c = i(7356),
                d = i(65338),
                u = i(17392),
                m = i(19994),
                p = i(29504),
                h = i(99279),
                C = i(10079),
                g = i(69630),
                b = i(98427),
                v = i(46422),
                A = i(44230),
                x = i(37670),
                y = i(34961),
                _ = i(53892),
                k = i(72288),
                f = i(86790),
                T = i(60266),
                N = i(93317),
                j = i(37770),
                I = i(79418),
                L = i(76541),
                O = i(48257),
                S = i.n(O);
            let P = (0, a.PA)((e) => {
                let { categoryId: t } = e,
                    { podcastsSubPage: i } = (0, y.s)(_.n.CHART),
                    {
                        settings: { isMobile: a },
                    } = (0, k.g)(),
                    { contentScrollRef: O, setContentScrollRef: P } = (0, A.g)(),
                    { formatMessage: R } = (0, r.A)(),
                    w = (0, v.W)(),
                    E = (0, l.useMemo)(() => ({ Footer: () => (0, s.jsx)(T.A, { children: (0, s.jsx)(f.w, { className: S().footer }) }) }), []),
                    M = (0, l.useMemo)(
                        () =>
                            i.title
                                ? (0, s.jsx)(p.DZ, { id: 'collection-artists-header', variant: 'h1', weight: 'bold', size: 'xl', lineClamp: 1, children: i.title })
                                : (0, s.jsx)(m.W, { className: S().shimmerTitle, radius: 'l' }),
                        [i.title],
                    );
                if (
                    ((0, x.J)(i.isResolved),
                    i.isNotFound && (0, o.notFound)(),
                    (0, l.useEffect)(
                        () => () => {
                            i.reset();
                        },
                        [i],
                    ),
                    i.isNeededToLoad && (0, l.use)(i.getData(t)),
                    i.isSomethingWrong)
                )
                    return (0, s.jsx)(h.SomethingWentWrong, {});
                let B = i.isShimmerVisible ? L.w : i.itemsCount;
                return (0, s.jsx)(d.a, {
                    shouldTrackIncomingDeeplink: !0,
                    pageId: t ? c.AppScreen.ChartPodcastsCategory : c.AppScreen.ChartPodcasts,
                    pageIdForFrom: t ? b.b.CHART_PODCASTS_CATEGORY : b.b.CHART_PODCASTS,
                    children: (0, s.jsx)(g.h, {
                        scrollElement: O,
                        outerTitle: i.title,
                        children: (0, s.jsxs)('div', {
                            className: S().root,
                            'data-test-id': u.Xk.chart.CHART_PODCASTS,
                            children: [
                                (0, s.jsx)(N.Y, { variant: N.V.TEXT, withForwardControl: !1, withBackwardControl: w.canBack, children: M }),
                                (0, s.jsx)(I.$, {
                                    className: (0, n.$)(S().scrollContainer, S().important),
                                    listClassName: S().content,
                                    customComponents: E,
                                    itemContentCallback: (e) => {
                                        let t = i.items[e],
                                            n = R({ id: 'loading-messages.entity-is-loading' }, { entityName: R({ id: 'entity-names.album' }) });
                                        return !t || i.isShimmerVisible
                                            ? (0, s.jsx)(j.V, { 'aria-label': n })
                                            : (0, s.jsx)(C.a, { album: t, contentLinesCount: 3, withLikesCount: !0, withChart: !0, withAddition: !1 });
                                    },
                                    handleRef: P,
                                    initialItemCount: B,
                                    totalCount: B,
                                    isMobileLayout: a,
                                    useWindowScroll: a,
                                    context: { listAriaLabel: R({ id: 'entity-names.chart-podcasts-list' }) },
                                }),
                            ],
                        }),
                    }),
                });
            });
        },
        74021: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => o });
            var s = i(14567),
                n = i(243),
                a = i(62151),
                l = i(33396);
            let r = () => 'SECRET';
            class o {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: i }) {
                    ((this.maxLogLevel = t), (this.secureFields = i), (this.additionalData = e));
                }
                formatMessage(e, t, i = {}, n) {
                    let a,
                        r = String(t instanceof Error && t.stack ? t.stack : t),
                        o = (0, l.A)({ ...this.additionalData, ...i });
                    return (Object.keys(o).length && (a = this.obfuscateData(o)), n) ? `${r} ${s(a)}` : [r, a];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, n.A)(e, t) && (0, a.A)(e, t, r());
                    return e;
                }
            }
        },
        77451: (e, t, i) => {
            'use strict';
            i.d(t, { Jt: () => a, TF: () => r, hZ: () => l });
            var s = function () {
                return (s =
                    Object.assign ||
                    function (e) {
                        for (var t, i = 1, s = arguments.length; i < s; i++)
                            for (var n in (t = arguments[i])) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
                        return e;
                    }).apply(this, arguments);
            };
            function n(e, t) {
                if (!t) return '';
                var i = '; ' + e;
                return !0 === t ? i : i + '=' + t;
            }
            function a(e) {
                return (function (e) {
                    for (var t = {}, i = e ? e.split('; ') : [], s = 0; s < i.length; s++) {
                        var n = i[s].split('='),
                            a = n.slice(1).join('=');
                        '"' === a[0] && (a = a.slice(1, -1));
                        try {
                            t[decodeURIComponent(n[0])] = a.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
                        } catch (e) {}
                    }
                    return t;
                })(document.cookie)[e];
            }
            function l(e, t, i) {
                var a;
                document.cookie =
                    ((a = s({ path: '/' }, i)),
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
                                n('Expires', e.expires ? e.expires.toUTCString() : '') +
                                n('Domain', e.domain) +
                                n('Path', e.path) +
                                n('Secure', e.secure) +
                                n('SameSite', e.sameSite)
                            );
                        })(a));
            }
            function r(e, t) {
                l(e, '', s(s({}, t), { expires: -1 }));
            }
        },
        84218: (e) => {
            e.exports = { icon: 'CardLikes_icon__l95lW', root: 'CardLikes_root__g8ala' };
        },
        86298: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => m });
            var s = i(88800),
                n = i(65724),
                a = i(50987),
                l = i(17392),
                r = i(96817),
                o = i(52300),
                c = i(29504),
                d = i(84218),
                u = i.n(d);
            let m = (e) => {
                let { className: t, isLiked: i, likesCount: d, handleLikeClick: m, ariaLabel: p } = e,
                    { formatNumber: h } = (0, a.A)();
                return (0, s.jsx)(r.$, {
                    className: (0, n.$)(u().root, t),
                    onClick: m,
                    variant: 'text',
                    withRipple: !1,
                    icon: (0, s.jsx)(o.I, { variant: i ? 'likedVariant' : 'likeVariant', size: 'xxs', className: u().icon }),
                    'aria-label': p,
                    'data-test-id': l.S7.CARD_LIKES,
                    children: (0, s.jsx)(c.HL, { variant: 'div', size: 's', type: 'entity', weight: 'medium', children: h(d) }),
                });
            };
        },
        92677: (e, t, i) => {
            'use strict';
            i.d(t, { ChartPodcastsPageSuspenseLoader: () => h });
            var s = i(88800),
                n = i(65724),
                a = i(50987),
                l = i(19994),
                r = i(69630),
                o = i(46422),
                c = i(93317),
                d = i(1698),
                u = i(76541),
                m = i(48257),
                p = i.n(m);
            let h = () => {
                let e = (0, o.W)(),
                    { formatMessage: t } = (0, a.A)(),
                    i = t({ id: 'loading-messages.entity-is-loading' }, { entityName: t({ id: 'entity-names.album' }) });
                return (0, s.jsx)(r.h, {
                    scrollElement: null,
                    children: (0, s.jsxs)('div', {
                        className: p().root,
                        children: [
                            (0, s.jsx)(c.Y, {
                                variant: c.V.TEXT,
                                withForwardControl: !1,
                                withBackwardControl: e.canBack,
                                children: (0, s.jsx)(l.W, { className: p().shimmerTitle, radius: 'l' }),
                            }),
                            (0, s.jsx)('div', {
                                className: (0, n.$)(p().scrollContainer, p().important, p().shimmerScrollContainer),
                                children: (0, s.jsx)('div', {
                                    className: p().content,
                                    children: (0, s.jsx)(d.e, { isActive: !0, itemClassName: p().item, 'aria-label': i, count: u.w }),
                                }),
                            }),
                        ],
                    }),
                });
            };
        },
        94159: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => u });
            var s = i(53548),
                n = i(32384),
                a = i(92009),
                l = i(90796),
                r = i(6890),
                o = i(19025),
                c = i(58096),
                d = i(84429);
            let u = (0, a.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, s.useContext)(l.I),
                    { hash: t } = (0, o.g)(),
                    { screen: i, tab: a } = (0, c.j)();
                return (0, d.c)((s) => {
                    e &&
                        i &&
                        void 0 !== t &&
                        (0, n.rw)(e, {
                            ...s,
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            skeletonId: i.skeletonId,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            ...(a ?? r.Ve),
                        });
                });
            });
        },
        95756: (e, t, i) => {
            'use strict';

            i.d(t, { x: () => G });
            // for PulseSync WebHost: BEGIN imports for native addon context menu items
            var pulseSyncMenuJsx = i(88800),
                pulseSyncMenuItems = i(19934),
                pulseSyncMenuIcons = i(52300);
            // for PulseSync WebHost: END imports for native addon context menu items
            var s = i(88800),
                n = i(84961),
                a = i(53548),
                l = i(50987),
                r = i(7356),
                o = i(17392),
                c = i(18593),
                d = i(29993),
                u = i(19934),
                m = i(18143),
                p = i(29595),
                h = i(74965),
                C = i(72288),
                g = i(66943),
                b = i(92966),
                v = i(56651),
                A = i(48749),
                x = i(22505),
                y = i(5407),
                _ = i(64284),
                k = i(98427),
                f = i(57934),
                T = i(84384),
                N = i(9618),
                j = i(87762),
                I = i(95210),
                L = i(47964),
                O = i(46936),
                S = i(97956),
                P = i(98953),
                R = i(32721),
                w = i(18130),
                E = i(74648),
                M = i(52300);
            let B = (0, n.PA)((e) => {
                let { isFinished: t, onClick: i, className: n } = e,
                    { user: l } = (0, C.g)(),
                    r = (0, a.useMemo)(
                        () => (t ? (0, s.jsx)(E.A, { id: 'interface-actions.mark-all-non-listened' }) : (0, s.jsx)(E.A, { id: 'interface-actions.mark-all-listened' })),
                        [t],
                    );
                return (0, s.jsx)(u.Dr, {
                    className: n,
                    onClick: i,
                    icon: (0, s.jsx)(M.I, { variant: 'check', size: 'xxs' }),
                    disabled: !l.isAuthorized,
                    'data-test-id': o.S7.CONTEXT_MENU_MARK_ALL_LISTENED_BUTTON,
                    children: r,
                });
            });
            var D = i(93091),
                U = i(27817),
                z = i(74064),
                F = i(44988),
                K = i(15425),
                V = i(81066),
                W = i(18278),
                q = i(41918);
            // for PulseSync: BEGIN download-to-file action in the album context menu
            var pulseSyncMst = i(40753);
            let pulseSyncDownloadAlbumToFile = (0, n.PA)((e) => {
                let { album: t } = e,
                    i = (0, a.useCallback)(async () => {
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
                return (0, s.jsx)(u.Dr, {
                    onClick: i,
                    disabled: !t?.id,
                    icon: (0, s.jsx)(M.I, {
                        variant: 'download',
                        size: 'xxs',
                    }),
                    children: 'Скачать в файл',
                });
            });
            // for PulseSync: END download-to-file action in the album context menu
            let G = (0, n.PA)((e) => {
                // for PulseSync WebHost: BEGIN refresh the album menu when native addon slots change
                let [, pulseSyncSetAlbumMenuRevision] = (0, a.useState)(0);
                (0, a.useEffect)(() => {
                    const onNativeSlotChange = (event) => {
                        if (event.detail === 'albumContextMenu') pulseSyncSetAlbumMenuRevision((revision) => revision + 1);
                    };
                    document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    pulseSyncSetAlbumMenuRevision((revision) => revision + 1);
                    return () => document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                }, []);
                // for PulseSync WebHost: END refresh the album menu when native addon slots change
                var t, i;
                let { album: n, children: E, onOpenChange: M, open: G, wrapperClassName: H, variant: $, ...Y } = e,
                    { shouldShowBuySubscriptionModal: X, showBuySubscriptionModal: J } = (0, N.q)(),
                    {
                        settings: { isMobile: Z },
                        trailer: Q,
                        user: ee,
                        experiments: et,
                        albumCPA: { isPlusCPAEnabled: ei, isPlusCPAPlayerBarEnabled: es },
                    } = (0, C.g)(),
                    en = (0, b.K)(n),
                    ea = (0, v.A)(n),
                    el = (0, f.F)(),
                    er = ''.concat(_.U.ALBUM, '-').concat(n.id),
                    eo = n.isNonMusic && $ === q.z.PAGE,
                    ec = et.checkExperiment(S.z.WebEditorsFeatures, 'on'),
                    ed = !n.isNonMusic && !et.checkExperiment(S.z.WebNextProductWithoutRecommendation, 'on'),
                    { formatMessage: eu } = (0, l.A)(),
                    em = (0, y.P)(),
                    { pageAlbumId: ep } = (0, j.T)(),
                    eh = ei({ pageAlbumId: ep, albumId: n.id, isNonMusic: n.isNonMusic }),
                    eC = es(n.id, n.isNonMusic),
                    eg = (() => {
                        let { user: e, album: t, fullscreenPlayer: i } = (0, C.g)(),
                            { notify: n } = (0, h.l)(),
                            { formatMessage: r } = (0, l.A)();
                        return (0, a.useCallback)(async () => {
                            var a, l;
                            if (!t) return;
                            let o = i.isOpened ? p.u.FULLSCREEN_ERROR : p.u.ERROR;
                            return e.isAuthorized
                                ? (await t.setListeningFinishedStatus()) !== m.T.OK
                                    ? void n((0, s.jsx)(g.h, { error: r({ id: 'error-messages.error-during-action' }) }), { containerId: o })
                                    : void (null == (l = t.meta) || l.updateFinished(!(null == (a = t.meta) ? void 0 : a.listeningFinished)))
                                : void n((0, s.jsx)(g.h, { error: r({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o });
                        }, [r, n, t, e.isAuthorized, i.isOpened]);
                    })(),
                    { shareLink: eb, pathname: ev } = (0, w.b)('/album/:albumId', { params: { albumId: n.id } }),
                    eA = (0, A.A)({ entityVariant: O.D.ALBUM, urlParams: { id: n.id } }),
                    { isPlaying: ex, togglePlay: ey } = (0, L.B)({
                        seeds: null != (i = null == n ? void 0 : n.seeds) ? i : [],
                        pageIdForFrom: k.b.RADIO,
                        blockIdForFrom: er,
                        parentContextId: n.id,
                    }),
                    { utmLink: e_ } = (0, T.f)({ blockId: _.U.ALBUM, contextType: c.K.Album, contextId: null == n ? void 0 : n.id }),
                    ek = (0, d.c)(() => {
                        if (X && ee.isAuthorized) return void J();
                        !em() && (ex || ey());
                    }),
                    ef = (0, d.c)(() => {
                        if (X && !eC) return void J();
                        em() || (Q.setUtmLink(e_), Q.openAlbumTrailer(n.id), el(r.DomainObjectType.Album, String(n.id)));
                    });
                (0, I.N)(G);
                let eT = (0, a.useMemo)(() => {
                        if (!Z) return (0, s.jsx)(U.L, { onClick: ea, isPinned: n.isPinned });
                    }, [n.isPinned, ea, Z]),
                    eN = (0, a.useMemo)(() => {
                        let e = !eh && !ee.isAuthorized;
                        return n.isNonMusic
                            ? (0, s.jsx)(F.U, { onClick: en, isLiked: n.isLiked, albumType: n.type })
                            : (0, s.jsx)(D.T, { onClick: en, isLiked: n.isLiked, disabled: e });
                    }, [n.isLiked, n.type, en, n.isNonMusic, ee.isAuthorized, eh]),
                    ej = (0, a.useMemo)(() => {
                        var e;
                        if (!n.isNonMusic && (null == (e = n.trailer) ? void 0 : e.isAvailable)) return (0, s.jsx)(K.N, { onClick: ef, disabled: !n.isAvailable });
                    }, [n.isAvailable, null == (t = n.trailer) ? void 0 : t.isAvailable, n.isNonMusic, ef]),
                    eI = (0, a.useMemo)(() => {
                        if (ed) return (0, s.jsx)(V.C, { onClick: ek, disabled: !n.isAvailable || (eC && Z), variant: R.I.ALBUM, onOpenMenuChange: M });
                    }, [n.isAvailable, ek, ed, M, eC, Z]),
                    eL = { variant: P.Y.ALBUM, id: n.id, title: n.title, path: ev, albumArtistName: n.artistName, albumArtistId: n.artistId };
                // for PulseSync WebHost: BEGIN album context and native addon menu item rendering
                let pulseSyncInjectAlbumMenuItems = (items) =>
                    window.pulsesyncApi?.injectNativeSlotItems?.('albumContextMenu', items, {
                        eventDetail: {
                            id: String(n.id),
                            url: ev,
                            ...(n.title
                                ? {
                                      title: String(n.title),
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
                return (0, s.jsxs)(u.W1, {
                    isMobile: Z,
                    offsetOptions: 10,
                    open: G,
                    onOpenChange: M,
                    ariaLabel: eu({ id: 'interface-actions.context-menu' }),
                    wrapperClassName: H,
                    containerDataTestId: o.Kq.album.ALBUM_CONTEXT_MENU,
                    ...Y,
                    // for PulseSync WebHost: BEGIN inject native addon items into the album context menu
                    children: pulseSyncInjectAlbumMenuItems([
                        Z && (0, s.jsx)(W.C, { getDescriptionTexts: n.getDescriptionTexts, entityId: n.id }),
                        ec && (0, s.jsx)(x.d, { entityVariant: O.D.ARTIST, adminUrl: eA }),
                        eT,
                        eN,
                        ej,
                        eI,
                        // for PulseSync: BEGIN insert the album download-to-file menu action
                        (0, s.jsx)(pulseSyncDownloadAlbumToFile, { album: n }),
                        // for PulseSync: END insert the album download-to-file menu action
                        E,
                        eo && (0, s.jsx)(B, { onClick: eg, isFinished: n.listeningFinished }),
                        (0, s.jsx)(z.H, { shareLink: eb, entityMeta: eL }),
                    ]),
                    // for PulseSync WebHost: END inject native addon items into the album context menu
                });
            });
        },
    },
]);

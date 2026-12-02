(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4602],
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
            i.d(t, { a: () => Z });
            var s = i(88800),
                n = i(65724),
                r = i(84961),
                a = i(53548),
                l = i(50987),
                o = i(7356),
                c = i(45149),
                d = i(67618),
                u = i(4638),
                m = i(17392),
                p = i(18593),
                _ = i(61691),
                h = i(29993),
                C = i(79070),
                A = i(29832),
                y = i(52300),
                g = i(7555),
                b = i(29504),
                x = i(60757),
                E = i(29008),
                k = i(92966),
                O = i(56651),
                N = i(13946),
                v = i(43443),
                T = i(5407),
                I = i(57934),
                f = i(84384),
                P = i(4795),
                L = i(87762),
                S = i(32414),
                j = i(78940),
                R = i(55693),
                D = i(39079),
                M = i(72288),
                w = i(52726),
                U = i(86298),
                B = i(81877),
                F = i(90224),
                z = i(49738),
                H = i(91292),
                K = i(56862),
                Y = i(16704),
                V = i(56446),
                X = i(36207),
                G = i(41918);
            let q = { mainAxis: -26, alignmentAxis: -16 },
                W = { isEnabled: !0, width: 20, height: 8, tipRadius: 2, fill: 'var(--ym-background-color-primary-enabled-tooltip)' };
            var $ = i(95756),
                J = i(28304),
                Q = i.n(J);
            let Z = (0, r.PA)((e) => {
                let {
                        className: t,
                        children: i,
                        album: r,
                        contentLinesCount: J,
                        withLikesCount: Z,
                        withChart: ee,
                        withAddition: et = !0,
                        withArtistName: ei = !0,
                        releaseDateFormatter: es = S.s,
                    } = e,
                    en = (0, c.D)(),
                    {
                        user: er,
                        trailer: ea,
                        settings: { isMobile: el },
                        albumCPA: { isPlusCPAEnabled: eo },
                        paywall: { modal: ec },
                    } = (0, M.g)(),
                    { from: ed, utmLink: eu } = (0, f.f)({ contextId: r.id, contextType: p.K.Album, utmForPageIds: r.artistIds }),
                    { formatMessage: em, formatDate: ep } = (0, l.A)(),
                    { sendLikeSearchFeedback: e_, sendNavigateSearchFeedback: eh, sendPlaySearchFeedback: eC } = (0, R.z)(),
                    [eA, ey] = (0, a.useState)(!1),
                    [eg, eb] = (0, a.useState)(!1),
                    [ex, eE] = (0, a.useState)(!1),
                    ek = (0, d.S)(),
                    eO = (0, u.g)(),
                    eN = (0, k.K)(r),
                    ev = (0, O.A)(r),
                    eT = (0, j.Z)(r.url),
                    [eI, ef] = (0, a.useState)(!1),
                    eP = (0, I.F)(),
                    [eL, eS] = (0, a.useState)(!1),
                    ej = (0, T.P)(),
                    { pageAlbumId: eR } = (0, L.T)(),
                    eD = eo({ pageAlbumId: eR, albumId: r.id, isNonMusic: r.isNonMusic }),
                    eM = (0, P.N)(),
                    ew = r.isAvailableOnlyForPlus && !r.isUnsafeLegal && !r.isLegalRejected,
                    eU = ew && !el,
                    eB = r.isAvailable || eU || r.isAudiobook,
                    eF = (0, h.c)((e) => {
                        if ((e.stopPropagation(), ej())) return void e.preventDefault();
                        (ea.openAlbumTrailer(r.id), eP(o.DomainObjectType.Album, String(r.id)));
                    }),
                    ez = r.type === _._.SINGLE ? em({ id: 'entity-names.single' }) : void 0,
                    eH = r.releaseDate ? ep(r.releaseDate, es()) : void 0,
                    eK = ((e) => {
                        let t = e.filter((e) => !!e).join(' \xb7 ');
                        return 0 === t.length ? null : t;
                    })([null != eH ? eH : r.year, ez]),
                    eY = (0, E.r)(r.type),
                    eV = (0, a.useMemo)(() => {
                        var e;
                        let t = r.isLiked ? em({ id: 'entity-names.has-your-like' }) : '';
                        return ''
                            .concat(eY, ' ')
                            .concat(r.title, ' ')
                            .concat(null != (e = r.version) ? e : '', ' ')
                            .concat(t);
                    }, [eY, em, r.title, r.isLiked, r.version]),
                    { isPlaying: eX, togglePlay: eG } = (0, D.D)({
                        playContextParams: { contextData: { type: p.K.Album, meta: { id: r.id }, from: ed, utmLink: eu }, loadContextMeta: !0 },
                    }),
                    eq = (0, x.c)({ album: r, callback: eT }),
                    eW = (0, x.c)({ album: r, callback: eG }),
                    e$ = (0, h.c)((e) => {
                        (ek({ to: o.AppScreen.AlbumScreen }), null == eh || eh(), eq(e));
                    }),
                    eJ = (0, h.c)(() => {
                        if (!ej()) {
                            if (eM) return void ec.open();
                            (eg || eX || (eb(!0), null == eC || eC()), eW(), eX || eO());
                        }
                    }),
                    eQ = (0, h.c)(() => {
                        (eA || r.isLiked || (ey(!0), null == e_ || e_()), eN());
                    }),
                    eZ = (0, h.c)((e) => {
                        (eE(e), ef(e));
                    }),
                    e0 = (0, a.useMemo)(() => {
                        var e;
                        return (0, s.jsxs)(b.HL, {
                            className: (0, n.$)(Q().title, { [Q().title_withVersion]: r.version, [Q().title_withChart]: ee }),
                            variant: 'div',
                            type: 'entity',
                            size: 's',
                            weight: 'medium',
                            lineClamp: 2,
                            'aria-hidden': !0,
                            'data-test-id': m.Kq.album.ALBUM_TITLE,
                            children: [
                                (0, s.jsx)(H.N, {
                                    'aria-label': ''.concat(r.title, ' ').concat(null != (e = r.version) ? e : ''),
                                    className: Q().titleLink,
                                    href: r.url,
                                    tabIndex: -1,
                                    onClick: e$,
                                    'data-test-id': m.Kq.album.ALBUM_TITLE_LINK,
                                    children: r.title,
                                }),
                                r.version &&
                                    (0, s.jsx)(b.HL, {
                                        className: Q().version,
                                        variant: 'span',
                                        'data-test-id': m.Kq.album.ALBUM_VERSION,
                                        children: ' '.concat(r.version),
                                    }),
                            ],
                        });
                    }, [r.title, r.url, r.version, e$, ee]),
                    e9 = (0, a.useMemo)(() => {
                        var e;
                        return (0, s.jsx)(H.N, {
                            className: Q().srTitleLink,
                            href: r.url,
                            onClick: e$,
                            children: ''.concat(r.title, ' ').concat(null != (e = r.version) ? e : ''),
                        });
                    }, [r.title, r.url, r.version, e$]),
                    e8 = (0, a.useMemo)(() => {
                        var e;
                        if (null == r || null == (e = r.trailer) ? void 0 : e.isAvailable)
                            return (0, s.jsx)(
                                X.n,
                                {
                                    children: (0, s.jsx)(
                                        V.k,
                                        { className: (0, n.$)(Q().trailerButton, Q().control), radius: 'round', size: 's', iconSize: 'xxs', onClick: eF },
                                        r.getKey('TrailerButton'),
                                    ),
                                },
                                r.getKey('AlbumCardTrailerTooltip'),
                            );
                    }, [r, eF]),
                    e4 = (0, a.useMemo)(
                        () =>
                            (0, s.jsx)(
                                $.x,
                                {
                                    album: r,
                                    onOpenChange: eZ,
                                    open: ex,
                                    className: (0, n.$)(Q().menuButton, Q().control),
                                    icon: (0, s.jsx)(y.I, { size: 'xxs', variant: 'more' }),
                                    size: 's',
                                    variant: G.z.CARD,
                                    'data-test-id': m.Kq.album.ALBUM_CONTEXT_MENU_BUTTON,
                                },
                                r.getKey('AlbumContextMenu'),
                            ),
                        [r, eZ, ex],
                    ),
                    e1 = (0, a.useCallback)(
                        () =>
                            (0, s.jsx)(
                                Y.D,
                                {
                                    className: (0, n.$)(Q().playButton, Q().control),
                                    buttonVariant: 'default',
                                    withHover: !1,
                                    iconSize: 'xl',
                                    variant: 'filled',
                                    onClick: eJ,
                                    isPlaying: eX,
                                    disabled: eU,
                                },
                                r.getKey('PlayButton'),
                            ),
                        [eU, r, eX, eJ],
                    ),
                    e6 = (0, a.useMemo)(
                        () =>
                            eU
                                ? (0, s.jsx)(w.S, {
                                      className: Q().buyPlusPopover,
                                      buttonText: em({ id: 'interface-actions.more-details' }),
                                      isNested: !0,
                                      placement: 'top-start',
                                      isOpened: eL,
                                      onOpenChange: eS,
                                      textVariant: 'album',
                                      albumTextVariant: r.type,
                                      arrowProps: W,
                                      offsetOptions: q,
                                      renderChildren: e1,
                                  })
                                : e1(),
                        [eU, eL, eS, em, e1, r.type],
                    ),
                    e2 = (0, C.L)(() => {
                        if (eU) return;
                        let e = !eD && !er.isAuthorized;
                        return (0, s.jsx)(
                            z.c,
                            {
                                className: (0, n.$)(Q().likeButton, Q().control),
                                isLiked: r.isLiked,
                                onClick: eQ,
                                variant: 'default',
                                size: 's',
                                iconSize: 'xxs',
                                disabled: e,
                            },
                            r.getKey('LikeButton'),
                        );
                    }),
                    e7 = (0, a.useMemo)(() => {
                        if (!eU)
                            return (0, s.jsx)(
                                K.O,
                                { onClick: ev, isPinned: r.isPinned, className: (0, n.$)(Q().pinButton, Q().control), withRipple: !1, isDisabled: eU },
                                r.getKey('PinButton'),
                            );
                    }, [r, eU, ev]),
                    e5 = (0, a.useMemo)(() => {
                        if (r.isAvailable || eU)
                            return (0, s.jsx)(A.hg, {
                                isVisible: ex || eI || eL,
                                className: Q().controls,
                                playControl: e6,
                                likeControl: e2,
                                menuControl: e4,
                                pinControl: e7,
                                trailerControl: e8,
                            });
                    }, [r, ex, eI, e4, e8, eL, e6, e2, e7, eU]),
                    e3 = (0, a.useMemo)(
                        () =>
                            (0, s.jsx)(g.t, {
                                className: Q().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': m.Kq.album.ALBUM_CARD,
                                children: (0, s.jsxs)('div', {
                                    className: Q().coverBlock,
                                    onClick: e$,
                                    children: [
                                        (0, s.jsx)(B.B, {
                                            className: Q().image,
                                            src: r.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: eV,
                                            withAvatarReplace: !0,
                                            isAvailable: eB,
                                            'aria-hidden': !0,
                                        }),
                                        ew && (0, s.jsx)(y.I, { variant: 'plusBadge', className: Q().plusBadge }),
                                        e5,
                                    ],
                                }),
                            }),
                        [e$, r.coverUri, eB, eV, e5, ew],
                    );
                return (0, s.jsxs)(A.MN, {
                    ref: en,
                    className: (0, n.$)(Q().root, { [Q().root_withChart]: ee }, t),
                    'aria-label': eV,
                    explicitMarkComponent:
                        r.explicitDisclaimer &&
                        (0, s.jsx)(
                            F.N,
                            { className: Q().explicitMark, getDescriptionTexts: r.getDescriptionTexts, variant: r.explicitDisclaimer },
                            r.getKey('AlbumCardExplicitMarkIcon'),
                        ),
                    title: e0,
                    srTitle: e9,
                    contentLinesCount: J,
                    view: e3,
                    description:
                        ei &&
                        (0, s.jsx)(
                            N.i,
                            { className: Q().artists, artists: r.artists, lineClamp: 1, linkClassName: Q().artistLink, captionSize: 's' },
                            r.getKey('description'),
                        ),
                    chart:
                        ee &&
                        r.chart &&
                        (0, s.jsx)(v.t, { withIcon: !0, className: Q().chart, position: r.chart.position, progress: r.chart.progress }, r.getKey('chart')),
                    'data-test-id': m.Kq.album.ALBUM_ITEM,
                    children: [
                        et &&
                            eK &&
                            (0, s.jsx)(b.HL, { className: Q().addition, variant: 'div', type: 'entity', size: 's', weight: 'medium', lineClamp: 1, children: eK }),
                        Z &&
                            !!r.actualLikesCount &&
                            (0, s.jsx)(U.x, {
                                className: Q().likeTextButton,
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
            var s;
            (i.d(t, { _: () => s }),
                (function (e) {
                    ((e.UP = 'up'), (e.DOWN = 'down'), (e.SAME = 'same'), (e.NEW = 'new'));
                })(s || (s = {})));
        },
        15816: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => m });
            var s = i(53548),
                n = i(32384),
                r = i(92009),
                a = i(90796),
                l = i(6890),
                o = i(62939),
                c = i(19025),
                d = i(58096),
                u = i(84429);
            let m = (0, r.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, s.useContext)(a.I),
                    { hash: t } = (0, c.g)(),
                    { screen: i, tab: r } = (0, d.j)(),
                    m = (0, s.useContext)(o.k)?.session,
                    { current: p } = (0, s.useRef)(Symbol()),
                    _ = !!i,
                    h = (s) => {
                        if (!e || !m || !i?.pageId || void 0 === t || !_) return !1;
                        let a = {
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
                        return (s ? m.open(p, () => (0, n.Fn)(e, a)) : m.close(p, () => (0, n.PO)(e, a)), !0);
                    },
                    [C, A] = (0, s.useState)(() => ({ session: m, send: h, opened: !1 })),
                    y = C;
                (C.session !== m && A((y = { session: m, send: h, opened: !1 })),
                    (0, s.useInsertionEffect)(() => {
                        _ && void 0 !== t && (y.send = h);
                    }, [y, t, _, h]));
                let g = (0, u.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, s.useEffect)(
                    () => (
                        g(y, !0),
                        () => {
                            (y.opened && g(y, !1), y.session?.release(p));
                        }
                    ),
                    [p, y, g],
                ),
                    (0, s.useEffect)(() => {
                        g(y, !0);
                    }, [y, t, _, g]));
            });
        },
        17017: (e, t, i) => {
            'use strict';
            var s;
            (i.d(t, { Z: () => s }),
                (function (e) {
                    ((e.METHOD_NOT_SUPPORTED = 'E_BEACON_METHOD_NOT_SUPPORTED'),
                        (e.NOT_AVAILABLE = 'E_BEACON_NOT_AVAILABLE'),
                        (e.QUEUE_FAILED = 'E_BEACON_QUEUE_FAILED'),
                        (e.NO_RESPONSE_DATA = 'E_BEACON_NO_RESPONSE_DATA'),
                        (e.RETRY_EXHAUSTED = 'E_BEACON_RETRY_EXHAUSTED'));
                })(s || (s = {})));
        },
        19840: (e, t, i) => {
            'use strict';
            (i.d(t, { G: () => n }), i(46606));
            var s = i(91136);
            class n extends s.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(e, t) {
                    (super(e, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: t.cause }),
                        (this.statusCode = t.statusCode),
                        Object.setPrototypeOf(this, n.prototype));
                }
            }
        },
        23950: (e, t, i) => {
            (Promise.resolve().then(i.bind(i, 57328)), Promise.resolve().then(i.bind(i, 91312)));
        },
        25883: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => l });
            var s = i(88800),
                n = i(84961),
                r = i(33719),
                a = i(5048);
            let l = (0, n.PA)((e) => {
                let { album: t, closeToast: i } = e,
                    n = (0, a.b)(t.type);
                return (0, s.jsx)(r.k, {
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
            i.d(t, { c: () => a, r: () => l });
            var s = i(53548),
                n = i(50987),
                r = i(61691),
                a = (function (e) {
                    return ((e.PIN = 'pin'), e);
                })({});
            let l = (e, t) => {
                let { formatMessage: i } = (0, n.A)();
                return (0, s.useMemo)(() => {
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
        43443: (e, t, i) => {
            'use strict';
            i.d(t, { t: () => _ });
            var s = i(88800),
                n = i(65724),
                r = i(84961),
                a = i(53548),
                l = i(50987),
                o = i(17392),
                c = i(13607),
                d = i(52300),
                u = i(29504),
                m = i(3099),
                p = i.n(m);
            let _ = (0, r.PA)((e) => {
                let {
                        progress: t,
                        withIcon: i,
                        withCrownIcon: r,
                        position: m,
                        weight: _ = 'normal',
                        isDisliked: h,
                        isDisabled: C,
                        className: A,
                        positionClassName: y,
                    } = e,
                    { formatMessage: g } = (0, l.A)(),
                    b = t || i,
                    x = (0, a.useMemo)(() => {
                        if (r) return 'crown';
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
                    }, [t, r]),
                    E = (0, a.useMemo)(() => {
                        switch (t) {
                            case c._.UP:
                                return g({ id: 'entity-names.chart-up' });
                            case c._.DOWN:
                                return g({ id: 'entity-names.chart-down' });
                            case c._.NEW:
                                return g({ id: 'entity-names.chart-new' });
                            default:
                                return g({ id: 'entity-names.chart-same' });
                        }
                    }, [g, t]),
                    k = r ? 'crown' : t;
                return (0, s.jsxs)('div', {
                    className: (0, n.$)(p().root, A),
                    'data-test-id': o.OA.chart.CHART_PROGRESS,
                    children: [
                        (0, s.jsx)(u.HL, {
                            variant: 'div',
                            weight: _,
                            type: 'entity',
                            size: 'm',
                            className: (0, n.$)(p().position, y, { [p().position_disliked]: h, [p().position_disabled]: C }),
                            'data-test-id': o.OA.chart.CHART_PROGRESS_POSITION,
                            children: m,
                        }),
                        b &&
                            (0, s.jsx)(d.I, {
                                variant: x,
                                size: 'xxs',
                                'aria-label': E,
                                className: (0, n.$)(p().progress, p()['progress_'.concat(k)], { [p().progress_disliked]: h, [p().progress_disabled]: C }),
                                'data-test-id': o.OA.chart.CHART_PROGRESS_ICON,
                            }),
                    ],
                });
            });
        },
        46606: (e, t, i) => {
            'use strict';
            var s;
            (i.d(t, { X: () => s }),
                (function (e) {
                    ((e[(e.NOT_MODIFIED = 304)] = 'NOT_MODIFIED'),
                        (e[(e.NOT_FOUND = 404)] = 'NOT_FOUND'),
                        (e[(e.BAD_REQUEST = 400)] = 'BAD_REQUEST'),
                        (e[(e.REQUEST_TIMEOUT = 408)] = 'REQUEST_TIMEOUT'),
                        (e[(e.PRECONDITION_FAILED = 412)] = 'PRECONDITION_FAILED'),
                        (e[(e.TEAPOT = 418)] = 'TEAPOT'));
                })(s || (s = {})));
        },
        53080: (e) => {
            e.exports = {
                root: 'CollectionKidsAlbumsPage_root__Fjk4C',
                scrollContainer: 'CollectionKidsAlbumsPage_scrollContainer__OWiCy',
                important: 'CollectionKidsAlbumsPage_important__1ghiQ',
                footer: 'CollectionKidsAlbumsPage_footer__9niUH',
                item: 'CollectionKidsAlbumsPage_item__A5TuB',
                content: 'CollectionKidsAlbumsPage_content__6w_jh',
            };
        },
        56651: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => m });
            var s = i(88800),
                n = i(96706),
                r = i(53548),
                a = i(50987),
                l = i(29595),
                o = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(25883);
            let m = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, o.l)(),
                    { formatMessage: m } = (0, a.A)(),
                    [p, _] = (0, r.useState)(!1);
                return (0, r.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, s.jsx)(d.h, { error: m({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (p) return;
                    let r = { ...(0, n.HO)(e), url: e.url, isPinned: !e.isPinned };
                    _(!0);
                    let a = await e.togglePin();
                    (_(!1),
                        a
                            ? i((0, s.jsx)(u.l, { album: r }), { containerId: l.u.INFO })
                            : i((0, s.jsx)(d.h, { error: m({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [e, m, i, p, t.isAuthorized]);
            };
        },
        60266: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => a });
            var s = i(88800);
            i(30282);
            var n = i(11006),
                r = i.n(n);
            let a = (e) => {
                let { children: t } = e;
                return (0, s.jsx)('footer', { className: r().empty });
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
        62293: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => n });
            var s = i(97956);
            let n = (e) => {
                let { checkExperiment: t, getDisclaimerContent: i, getExplicitContent: n, userRegion: r } = e;
                return 'ru' === r && t(s.z.WebNextFooterDisclaimer, 'on') ? i() : n();
            };
        },
        65338: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => p });
            var s = i(88800),
                n = i(53548),
                r = i(62939),
                a = i(92009),
                l = i(67890),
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
            let p = (0, a.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...i }) => {
                    let a = (0, l.N)(),
                        u = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === o.DomainObjectType.NonApplicable))))(
                            i,
                        ),
                        [p, _] = (0, n.useState)(() => {
                            let e = new m(a.createScreenSession().screenViewUuid, a);
                            return { client: a, input: i, isReady: u, scope: u ? a.createScreenScope(i, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: i, to: s }) => {
                            let { hash: r } = (0, d.g)(),
                                a = (0, n.useRef)(void 0);
                            (0, n.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === a.current) {
                                    let { href: e, search: t } = window.location;
                                    a.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let n = a.current;
                                n &&
                                    i &&
                                    r &&
                                    ((a.current = null),
                                    (0, c.ID)(e, {
                                        pageId: o.AppScreen.Link,
                                        from: o.AppScreen.Link,
                                        to: s,
                                        hash: r,
                                        deepLink: n,
                                        entityType: o.EntityTypes.Deeplink,
                                        entityId: o.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, r, i, s]);
                        })({ client: a, enabled: t, isScreenReady: u, to: i.pageId }),
                        p.client !== a || p.input.pageId !== i.pageId || p.input.skeletonId !== i.skeletonId)
                    ) {
                        let t = new m(a.createScreenSession().screenViewUuid, a),
                            n = { client: a, input: i, isReady: u, scope: u ? a.createScreenScope(i, t) : null, session: t };
                        return (_(n), (0, s.jsx)(r.k, { value: n, children: e }));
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
                        let t = { ...p, input: i, isReady: u, scope: u ? a.createScreenScope(i, p.session) : null };
                        return (_(t), (0, s.jsx)(r.k, { value: t, children: e }));
                    }
                    return (0, s.jsx)(r.k, { value: p, children: e });
                },
            );
        },
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function i(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function s(e) {
                var s = [];
                return (function e(n) {
                    if (null === n || 'object' != typeof n) return n;
                    if (-1 !== s.indexOf(n)) return '[Circular]';
                    if ((s.push(n), 'function' == typeof n.toJSON))
                        try {
                            var r = e(n.toJSON());
                            return (s.pop(), r);
                        } catch (e) {
                            return i(e);
                        }
                    if (Array.isArray(n)) {
                        var a = n.map(e);
                        return (s.pop(), a);
                    }
                    var l = Object.keys(n).reduce(function (s, r) {
                        return (
                            (s[r] = e(
                                (function (e, s) {
                                    if (t.call(e, s))
                                        try {
                                            return e[s];
                                        } catch (e) {
                                            return i(e);
                                        }
                                    return e[s];
                                })(n, r),
                            )),
                            s
                        );
                    }, {});
                    return (s.pop(), l);
                })(e);
            }
            ((e.exports = function (e, t, i) {
                return JSON.stringify(s(e), t, i);
            }),
                (e.exports.ensureProperties = s));
        },
        84218: (e) => {
            e.exports = { icon: 'CardLikes_icon__l95lW', root: 'CardLikes_root__g8ala' };
        },
        86298: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => m });
            var s = i(88800),
                n = i(65724),
                r = i(50987),
                a = i(17392),
                l = i(96817),
                o = i(52300),
                c = i(29504),
                d = i(84218),
                u = i.n(d);
            let m = (e) => {
                let { className: t, isLiked: i, likesCount: d, handleLikeClick: m, ariaLabel: p } = e,
                    { formatNumber: _ } = (0, r.A)();
                return (0, s.jsx)(l.$, {
                    className: (0, n.$)(u().root, t),
                    onClick: m,
                    variant: 'text',
                    withRipple: !1,
                    icon: (0, s.jsx)(o.I, { variant: i ? 'likedVariant' : 'likeVariant', size: 'xxs', className: u().icon }),
                    'aria-label': p,
                    'data-test-id': a.S7.CARD_LIKES,
                    children: (0, s.jsx)(c.HL, { variant: 'div', size: 's', type: 'entity', weight: 'medium', children: _(d) }),
                });
            };
        },
        86790: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => N });
            var s = i(88800),
                n = i(65724),
                r = i(84961),
                a = i(50987),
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
            let d = (e, t, i) => {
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
                u = (e) => {
                    let { formatMessage: t, language: i, tld: s, year: n } = e;
                    return {
                        year: n,
                        yandexMusic: { id: c.YANDEX, title: t({ id: 'footer.yandex-music' }), url: d(c.YANDEX, s, i) },
                        yandexProjects: { id: c.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: d(c.YANDEX_PROJECTS, s, i) },
                    };
                };
            var m = i(62293),
                p = i(99839);
            let _ = (e) => e(new Date(), (0, p.m)());
            var h = i(51611),
                C = i(72288),
                A = i(11006),
                y = i.n(A),
                g = i(17392),
                b = i(29504),
                x = i(91292);
            let E = (e) => {
                    let { className: t, data: i } = e;
                    return (0, s.jsxs)('div', {
                        className: (0, n.$)(y().copyrights, t),
                        'data-test-id': g.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, s.jsxs)(b.HL, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: y().text,
                                children: [
                                    '\xa9 ',
                                    i.year,
                                    ' \xa0',
                                    (0, s.jsx)(x.N, {
                                        target: '_blank',
                                        href: i.yandexMusic.url,
                                        className: (0, n.$)(y().copyrightLink, y().yandexMusicLink),
                                        'data-test-id': g.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: i.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, s.jsx)(b.HL, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, s.jsx)(x.N, {
                                target: '_blank',
                                href: i.yandexProjects.url,
                                className: y().copyrightLink,
                                'data-test-id': g.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: i.yandexProjects.title,
                            }),
                        ],
                    });
                },
                k = (e) => {
                    let { disclaimer: t, links: i } = e;
                    return (0, s.jsxs)('div', {
                        className: y().links,
                        children: [
                            (0, s.jsx)('ol', {
                                className: y().list,
                                'data-test-id': g.S7.FOOTER_LINKS_LIST,
                                children: i.map((e) => {
                                    let { id: t, title: i, url: n } = e;
                                    return (0, s.jsx)(
                                        'li',
                                        {
                                            className: y().item,
                                            children: (0, s.jsx)(x.N, { target: '_blank', href: n, className: y().link, 'data-test-id': g.S7.FOOTER_LINK, children: i }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, s.jsx)(b.HL, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: y().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': g.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                O = (e) => {
                    let { className: t, data: i } = e;
                    return (0, s.jsxs)('footer', {
                        className: (0, n.$)(y().root, y().important, t),
                        'data-test-id': g.S7.FOOTER,
                        children: [(0, s.jsx)(k, { links: i.links, disclaimer: i.disclaimer }), (0, s.jsx)(E, { data: i.copyrights })],
                    });
                };
            (0, r.PA)((e) => {
                let { className: t } = e,
                    { location: i } = (0, C.g)(),
                    { formatDate: n, formatMessage: r } = (0, a.A)(),
                    { language: l } = (0, h.h)(),
                    o = u({ formatMessage: r, language: l, tld: i.tld, year: _(n) });
                return (0, s.jsx)(E, { className: t, data: o });
            });
            let N = (0, r.PA)((e) => {
                var t;
                let { className: i } = e,
                    { experiments: r, location: p, user: A } = (0, C.g)(),
                    { formatDate: g, formatMessage: b } = (0, a.A)(),
                    { isEnabled: x } = null != (t = (0, o.P)()) ? t : {},
                    { language: E } = (0, h.h)(),
                    k = ((e) => {
                        let { checkExperiment: t, formatMessage: i, isWebApplication: s, language: n, tld: r, userRegion: a, year: l } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: i, tld: s, language: n, userRegion: r } = e,
                                    a = { id: c.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: d(c.COPYRIGHT_HOLDER, s, n) },
                                    l = { id: c.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: d(c.PRIVACY_POLICY, s, n) },
                                    o = { id: c.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: d(c.AGREEMENT, s, n) },
                                    u = { id: c.RECOMMENDATION_RULES, title: t({ id: 'footer.links-recommendation-rules' }), url: d(c.RECOMMENDATION_RULES, s, n) },
                                    m = { id: c.HELP, title: t({ id: 'footer.links-help' }), url: d(c.HELP, s, n) },
                                    p = [a, o, u];
                                return (i && 'ru' === r && p.push(l), p.push(m), p);
                            })({ formatMessage: i, isWebApplication: s, language: n, tld: r, userRegion: a }),
                            disclaimer: (0, m.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => i({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => i({ id: 'footer.explicit-content' }),
                                userRegion: a,
                            }),
                            copyrights: u({ formatMessage: i, language: n, tld: r, year: l }),
                        };
                    })({
                        checkExperiment: (e, t) => r.checkExperiment(e, t),
                        formatMessage: b,
                        isWebApplication: l.$3,
                        tld: p.tld,
                        language: E,
                        userRegion: A.account.data.userSessionRegionIso,
                        year: _(g),
                    });
                return (0, s.jsx)(O, { className: (0, n.$)({ [y().root_withOffsetForDeeplink]: x }, i), data: k });
            });
        },
        89916: (e, t, i) => {
            'use strict';
            i.d(t, { GX: () => r.G, X1: () => s.X, m5: () => n.m });
            var s = i(46606),
                n = i(91136),
                r = i(19840);
            i(17017);
        },
        91136: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => n });
            class s extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: i = 'E_INTERNAL', data: n = {}, ...r } = t,
                        a = e || 'Internal error';
                    (super(a, r), (this.message = a), (this.code = i), (this.data = n), (this.stack = Error(a).stack), Object.setPrototypeOf(this, s.prototype));
                }
            }
            class n extends s {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: t = 'E_HTTP_CLIENT', ...i } = {}) {
                    (super(e, { code: t, ...i }), Object.setPrototypeOf(this, n.prototype));
                }
            }
        },
        91312: (e, t, i) => {
            'use strict';
            i.d(t, { CollectionKidsAlbumsPage: () => L });
            var s = i(88800),
                n = i(65724),
                r = i(84961),
                a = i(53548),
                l = i(50987),
                o = i(74648),
                c = i(7356),
                d = i(65338),
                u = i(17392),
                m = i(29504),
                p = i(99279),
                _ = i(10079),
                h = i(69630),
                C = i(98427),
                A = i(46422),
                y = i(44230),
                g = i(37670),
                b = i(72288),
                x = i(54320),
                E = i(86790),
                k = i(60266),
                O = i(93317),
                N = i(37770),
                v = i(79418),
                T = i(71104),
                I = i(45654),
                f = i(53080),
                P = i.n(f);
            let L = (0, r.PA)(() => {
                let {
                        settings: { isMobile: e },
                        collection: {
                            kids: { albums: t },
                        },
                    } = (0, b.g)(),
                    { contentScrollRef: i, setContentScrollRef: r } = (0, y.g)(),
                    f = (0, A.W)(),
                    { formatMessage: L } = (0, l.A)(),
                    S = (0, a.useCallback)(
                        (e) => {
                            t.getData({ page: e, pageSize: T.c });
                        },
                        [t],
                    );
                (0, x.X)(t.pagesLoader, S);
                let j = (0, a.useMemo)(() => ({ Footer: () => (0, s.jsx)(k.A, { children: (0, s.jsx)(E.w, { className: P().footer }) }) }), []),
                    R = t.isShimmerVisible ? 20 : t.items.length;
                return ((0, a.useEffect)(
                    () => () => {
                        t.reset();
                    },
                    [t],
                ),
                (0, g.J)(t.isResolved),
                t.isNeededToLoad && (0, a.use)(t.getData({ pageSize: T.c })),
                t.isRejected)
                    ? (0, s.jsx)(p.SomethingWentWrong, {})
                    : t.isEmpty
                      ? (0, s.jsx)(I.i, { title: L({ id: 'kids.albums-and-podcasts' }) })
                      : (0, s.jsx)(d.a, {
                            shouldTrackIncomingDeeplink: !0,
                            pageId: c.AppScreen.CollectionKidsAlbums,
                            pageIdForFrom: C.b.COLLECTION_KIDS_ALBUMS,
                            children: (0, s.jsx)(h.h, {
                                scrollElement: i,
                                outerTitle: L({ id: 'kids.albums-and-podcasts' }),
                                children: (0, s.jsxs)('div', {
                                    className: P().root,
                                    'data-test-id': u.Xk.collection.COLLECTION_KIDS_ALBUMS_PAGE,
                                    children: [
                                        (0, s.jsx)(O.Y, {
                                            variant: O.V.TEXT,
                                            withForwardControl: !1,
                                            withBackwardControl: f.canBack,
                                            children: (0, s.jsx)(m.DZ, {
                                                variant: 'h2',
                                                weight: 'bold',
                                                size: e ? 'm' : 'xl',
                                                lineClamp: 2,
                                                children: (0, s.jsx)(o.A, { id: 'kids.albums-and-podcasts' }),
                                            }),
                                        }),
                                        (0, s.jsx)(v.$, {
                                            className: (0, n.$)(P().scrollContainer, P().important),
                                            listClassName: P().content,
                                            itemClassName: P().item,
                                            customComponents: j,
                                            itemContentCallback: (e) => {
                                                let i = t.items[e],
                                                    n = L({ id: 'loading-messages.entity-is-loading' }, { entityName: L({ id: 'entity-names.album' }) });
                                                return i
                                                    ? (0, s.jsx)(_.a, { album: i, contentLinesCount: 4, withLikesCount: !0 }, i.id)
                                                    : (0, s.jsx)(N.V, { 'aria-label': n, linesCount: 4 });
                                            },
                                            initialItemCount: R,
                                            totalCount: R,
                                            onGetDataByPage: S,
                                            pageSize: T.c,
                                            totalRequests: t.requestsCount,
                                            handleRef: r,
                                            context: { listAriaLabel: L({ id: 'entity-names.albums' }) },
                                            isMobileLayout: e,
                                            useWindowScroll: e,
                                        }),
                                    ],
                                }),
                            }),
                        });
            });
        },
        94144: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => n, P: () => r });
            var s = i(53548);
            let n = (0, s.createContext)(null),
                r = () => (0, s.useContext)(n);
        },
        94159: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => u });
            var s = i(53548),
                n = i(32384),
                r = i(92009),
                a = i(90796),
                l = i(6890),
                o = i(19025),
                c = i(58096),
                d = i(84429);
            let u = (0, r.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, s.useContext)(a.I),
                    { hash: t } = (0, o.g)(),
                    { screen: i, tab: r } = (0, c.j)();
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
                            ...(r ?? l.Ve),
                        });
                });
            });
        },
        95756: (e, t, i) => {
            'use strict';

            i.d(t, { x: () => X });
            // for PulseSync WebHost: BEGIN imports for native addon context menu items
            var pulseSyncMenuJsx = i(88800),
                pulseSyncMenuItems = i(19934),
                pulseSyncMenuIcons = i(52300);
            // for PulseSync WebHost: END imports for native addon context menu items
            var s = i(88800),
                n = i(84961),
                r = i(53548),
                a = i(50987),
                l = i(7356),
                o = i(17392),
                c = i(18593),
                d = i(29993),
                u = i(19934),
                m = i(18143),
                p = i(29595),
                _ = i(74965),
                h = i(72288),
                C = i(66943),
                A = i(92966),
                y = i(56651),
                g = i(48749),
                b = i(22505),
                x = i(5407),
                E = i(64284),
                k = i(98427),
                O = i(57934),
                N = i(84384),
                v = i(9618),
                T = i(87762),
                I = i(95210),
                f = i(47964),
                P = i(46936),
                L = i(97956),
                S = i(98953),
                j = i(32721),
                R = i(18130),
                D = i(74648),
                M = i(52300);
            let w = (0, n.PA)((e) => {
                let { isFinished: t, onClick: i, className: n } = e,
                    { user: a } = (0, h.g)(),
                    l = (0, r.useMemo)(
                        () => (t ? (0, s.jsx)(D.A, { id: 'interface-actions.mark-all-non-listened' }) : (0, s.jsx)(D.A, { id: 'interface-actions.mark-all-listened' })),
                        [t],
                    );
                return (0, s.jsx)(u.Dr, {
                    className: n,
                    onClick: i,
                    icon: (0, s.jsx)(M.I, { variant: 'check', size: 'xxs' }),
                    disabled: !a.isAuthorized,
                    'data-test-id': o.S7.CONTEXT_MENU_MARK_ALL_LISTENED_BUTTON,
                    children: l,
                });
            });
            var U = i(93091),
                B = i(27817),
                F = i(74064),
                z = i(44988),
                H = i(15425),
                K = i(81066),
                Y = i(18278),
                V = i(41918);
            // for PulseSync: BEGIN download-to-file action in the album context menu
            var pulseSyncMst = i(40753);
            let pulseSyncDownloadAlbumToFile = (0, n.PA)((e) => {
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
            let X = (0, n.PA)((e) => {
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
                let { album: n, children: D, onOpenChange: M, open: X, wrapperClassName: G, variant: q, ...W } = e,
                    { shouldShowBuySubscriptionModal: $, showBuySubscriptionModal: J } = (0, v.q)(),
                    {
                        settings: { isMobile: Q },
                        trailer: Z,
                        user: ee,
                        experiments: et,
                        albumCPA: { isPlusCPAEnabled: ei, isPlusCPAPlayerBarEnabled: es },
                    } = (0, h.g)(),
                    en = (0, A.K)(n),
                    er = (0, y.A)(n),
                    ea = (0, O.F)(),
                    el = ''.concat(E.U.ALBUM, '-').concat(n.id),
                    eo = n.isNonMusic && q === V.z.PAGE,
                    ec = et.checkExperiment(L.z.WebEditorsFeatures, 'on'),
                    ed = !n.isNonMusic && !et.checkExperiment(L.z.WebNextProductWithoutRecommendation, 'on'),
                    { formatMessage: eu } = (0, a.A)(),
                    em = (0, x.P)(),
                    { pageAlbumId: ep } = (0, T.T)(),
                    e_ = ei({ pageAlbumId: ep, albumId: n.id, isNonMusic: n.isNonMusic }),
                    eh = es(n.id, n.isNonMusic),
                    eC = (() => {
                        let { user: e, album: t, fullscreenPlayer: i } = (0, h.g)(),
                            { notify: n } = (0, _.l)(),
                            { formatMessage: l } = (0, a.A)();
                        return (0, r.useCallback)(async () => {
                            var r, a;
                            if (!t) return;
                            let o = i.isOpened ? p.u.FULLSCREEN_ERROR : p.u.ERROR;
                            return e.isAuthorized
                                ? (await t.setListeningFinishedStatus()) !== m.T.OK
                                    ? void n((0, s.jsx)(C.h, { error: l({ id: 'error-messages.error-during-action' }) }), { containerId: o })
                                    : void (null == (a = t.meta) || a.updateFinished(!(null == (r = t.meta) ? void 0 : r.listeningFinished)))
                                : void n((0, s.jsx)(C.h, { error: l({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o });
                        }, [l, n, t, e.isAuthorized, i.isOpened]);
                    })(),
                    { shareLink: eA, pathname: ey } = (0, R.b)('/album/:albumId', { params: { albumId: n.id } }),
                    eg = (0, g.A)({ entityVariant: P.D.ALBUM, urlParams: { id: n.id } }),
                    { isPlaying: eb, togglePlay: ex } = (0, f.B)({
                        seeds: null != (i = null == n ? void 0 : n.seeds) ? i : [],
                        pageIdForFrom: k.b.RADIO,
                        blockIdForFrom: el,
                        parentContextId: n.id,
                    }),
                    { utmLink: eE } = (0, N.f)({ blockId: E.U.ALBUM, contextType: c.K.Album, contextId: null == n ? void 0 : n.id }),
                    ek = (0, d.c)(() => {
                        if ($ && ee.isAuthorized) return void J();
                        !em() && (eb || ex());
                    }),
                    eO = (0, d.c)(() => {
                        if ($ && !eh) return void J();
                        em() || (Z.setUtmLink(eE), Z.openAlbumTrailer(n.id), ea(l.DomainObjectType.Album, String(n.id)));
                    });
                (0, I.N)(X);
                let eN = (0, r.useMemo)(() => {
                        if (!Q) return (0, s.jsx)(B.L, { onClick: er, isPinned: n.isPinned });
                    }, [n.isPinned, er, Q]),
                    ev = (0, r.useMemo)(() => {
                        let e = !e_ && !ee.isAuthorized;
                        return n.isNonMusic
                            ? (0, s.jsx)(z.U, { onClick: en, isLiked: n.isLiked, albumType: n.type })
                            : (0, s.jsx)(U.T, { onClick: en, isLiked: n.isLiked, disabled: e });
                    }, [n.isLiked, n.type, en, n.isNonMusic, ee.isAuthorized, e_]),
                    eT = (0, r.useMemo)(() => {
                        var e;
                        if (!n.isNonMusic && (null == (e = n.trailer) ? void 0 : e.isAvailable)) return (0, s.jsx)(H.N, { onClick: eO, disabled: !n.isAvailable });
                    }, [n.isAvailable, null == (t = n.trailer) ? void 0 : t.isAvailable, n.isNonMusic, eO]),
                    eI = (0, r.useMemo)(() => {
                        if (ed) return (0, s.jsx)(K.C, { onClick: ek, disabled: !n.isAvailable || (eh && Q), variant: j.I.ALBUM, onOpenMenuChange: M });
                    }, [n.isAvailable, ek, ed, M, eh, Q]),
                    ef = { variant: S.Y.ALBUM, id: n.id, title: n.title, path: ey, albumArtistName: n.artistName, albumArtistId: n.artistId };
                // for PulseSync WebHost: BEGIN album context and native addon menu item rendering
                let pulseSyncInjectAlbumMenuItems = (items) =>
                    window.pulsesyncApi?.injectNativeSlotItems?.('albumContextMenu', items, {
                        eventDetail: {
                            id: String(n.id),
                            url: ey,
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
                    isMobile: Q,
                    offsetOptions: 10,
                    open: X,
                    onOpenChange: M,
                    ariaLabel: eu({ id: 'interface-actions.context-menu' }),
                    wrapperClassName: G,
                    containerDataTestId: o.Kq.album.ALBUM_CONTEXT_MENU,
                    ...W,
                    // for PulseSync WebHost: BEGIN inject native addon items into the album context menu
                    children: pulseSyncInjectAlbumMenuItems([
                        Q && (0, s.jsx)(Y.C, { getDescriptionTexts: n.getDescriptionTexts, entityId: n.id }),
                        ec && (0, s.jsx)(b.d, { entityVariant: P.D.ARTIST, adminUrl: eg }),
                        eN,
                        ev,
                        eT,
                        eI,
                        // for PulseSync: BEGIN insert the album download-to-file menu action
                        (0, s.jsx)(pulseSyncDownloadAlbumToFile, { album: n }),
                        // for PulseSync: END insert the album download-to-file menu action
                        D,
                        eo && (0, s.jsx)(w, { onClick: eC, isFinished: n.listeningFinished }),
                        (0, s.jsx)(F.H, { shareLink: eA, entityMeta: ef }),
                    ]),
                    // for PulseSync WebHost: END inject native addon items into the album context menu
                });
            });
        },
        99839: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => s });
            let s = () => ({ year: 'numeric' });
        },
    },
    (e) => {
        (e.O(
            0,
            [
                2828, 9904, 8809, 1713, 4988, 4829, 1191, 8546, 8767, 2513, 6706, 4771, 2662, 6904, 2112, 987, 4261, 9347, 646, 8614, 8283, 4620, 5151, 2837, 4732, 9087,
                1598, 6719, 1928, 943, 9124, 900, 9934, 2470, 7670, 4441, 6374, 2088, 8979, 6298, 763, 2670, 7358,
            ],
            () => e((e.s = 23950)),
        ),
            (_N_E = e.O()));
    },
]);

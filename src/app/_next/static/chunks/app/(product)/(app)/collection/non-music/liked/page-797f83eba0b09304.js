(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6363, 7079],
    {
        2622: (e, t, i) => {
            'use strict';
            i.d(t, { CollectionNonMusicLikedPage: () => S });
            var s = i(88800),
                r = i(65724),
                n = i(84961),
                a = i(53548),
                o = i(50987),
                l = i(74648),
                c = i(7356),
                d = i(65338),
                u = i(17392),
                m = i(29504),
                p = i(99279),
                _ = i(10079),
                h = i(69630),
                g = i(98427),
                x = i(46422),
                v = i(44230),
                y = i(37670),
                k = i(72288),
                C = i(86790),
                b = i(60266),
                N = i(93317),
                A = i(37770),
                E = i(79418),
                f = i(54378),
                O = i(95618),
                j = i.n(O);
            let S = (0, n.PA)(() => {
                var e, t, i;
                let {
                        user: n,
                        collection: { nonMusicLiked: O },
                        settings: { isMobile: S },
                        library: T,
                    } = (0, k.g)(),
                    { formatMessage: I } = (0, o.A)(),
                    { contentScrollRef: L, setContentScrollRef: P } = (0, v.g)(),
                    R = (0, x.W)();
                (0, y.J)(O.isResolved);
                let w = (0, a.useCallback)(
                    (e) => {
                        n.account.data.uid && O.getData({ userId: n.account.data.uid, metaType: 'podcast', page: e, pageSize: 20 });
                    },
                    [O, n.account.data.uid],
                );
                if (O.isRejected) return (0, s.jsx)(p.SomethingWentWrong, {});
                (0, a.useEffect)(
                    () => () => {
                        O.reset();
                    },
                    [O],
                );
                let M = (0, a.useMemo)(() => ({ Footer: () => (0, s.jsx)(b.A, { children: (0, s.jsx)(C.w, { className: j().footer }) }) }), []);
                if (n.account.data.uid && O.isNeededToLoad) {
                    let e = [O.getData({ userId: n.account.data.uid, metaType: 'podcast', pageSize: 20 }), T.getData()];
                    (0, a.use)(Promise.allSettled(e));
                }
                return (0, s.jsx)(d.a, {
                    shouldTrackIncomingDeeplink: !0,
                    pageId: c.AppScreen.OwnPodcasts,
                    pageIdForFrom: g.b.OWN_PODCASTS,
                    children: (0, s.jsx)(h.h, {
                        scrollElement: L,
                        outerTitle: I({ id: 'page.delayed-non-music' }),
                        children: (0, s.jsxs)('div', {
                            className: j().root,
                            'data-test-id': u.Xk.collection.COLLECTION_NON_MUSIC_LIKED_PAGE,
                            children: [
                                (0, s.jsx)(N.Y, {
                                    variant: N.V.TEXT,
                                    withForwardControl: !1,
                                    withBackwardControl: R.canBack,
                                    children: (0, s.jsx)(m.DZ, {
                                        variant: 'h2',
                                        weight: 'bold',
                                        size: 'xl',
                                        lineClamp: 1,
                                        children: (0, s.jsx)(l.A, { id: 'page.delayed-non-music' }),
                                    }),
                                }),
                                O.isEmptyItems && !O.isRejected && (0, s.jsx)(f.M, { className: j().emptyBlock }),
                                (0, s.jsx)(E.$, {
                                    className: (0, r.$)(j().scrollContainer, j().important),
                                    listClassName: j().content,
                                    itemClassName: j().item,
                                    customComponents: M,
                                    itemContentCallback: (e) => {
                                        var t;
                                        let i = null == (t = O.items) ? void 0 : t[e],
                                            r = I({ id: 'loading-messages.entity-is-loading' }, { entityName: I({ id: 'entity-names.podcast' }) });
                                        return i
                                            ? (0, s.jsx)(_.a, { album: i, contentLinesCount: 3, withLikesCount: !0, withAddition: !1 }, i.id)
                                            : (0, s.jsx)(A.V, { 'aria-label': r });
                                    },
                                    totalCount: null != (t = null == (e = O.pager) ? void 0 : e.total) ? t : 0,
                                    onGetDataByPage: w,
                                    pageSize: 20,
                                    totalRequests: null != (i = O.requestsCount) ? i : 0,
                                    handleRef: P,
                                    context: { listAriaLabel: I({ id: 'collection.liked-non-music-list' }) },
                                    isMobileLayout: S,
                                    useWindowScroll: S,
                                }),
                            ],
                        }),
                    }),
                });
            });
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
        4370: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => r });
            var s = i(67174);
            let r = {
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
        7628: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => p });
            var s = i(88800),
                r = i(74648),
                n = i(58390),
                a = i(17392),
                o = i(29993),
                l = i(96817),
                c = i(29504),
                d = i(99890),
                u = i(4086),
                m = i(41928);
            let p = (e) => {
                let { size: t = 'm', variant: i = 'default', color: p = 'primary', withRipple: _ = !0, buttonText: h, isBlock: g, key: x, className: v } = e,
                    y = (0, n.useRouter)(),
                    k = (0, m.N)().get(u.QG),
                    C = (0, o.c)(() => {
                        k.authorizationUrl && ((0, d.uV)({ stage: 'attempt-start', trigger: 'user' }), y.push(k.authorizationUrl));
                    });
                return (0, s.jsx)(
                    l.$,
                    {
                        onClick: C,
                        className: v,
                        isBlock: g,
                        color: p,
                        variant: i,
                        size: t,
                        radius: 'xxxl',
                        withRipple: _,
                        'data-test-id': a.S7.UNAUTHORIZED_BUTTON,
                        children: h || (0, s.jsx)(c.HL, { variant: 'div', size: 'l', lineClamp: 1, children: (0, s.jsx)(r.A, { id: 'authorization.enter-button' }) }),
                    },
                    x,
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
        10079: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => Q });
            var s = i(88800),
                r = i(65724),
                n = i(84961),
                a = i(53548),
                o = i(50987),
                l = i(7356),
                c = i(45149),
                d = i(67618),
                u = i(4638),
                m = i(17392),
                p = i(18593),
                _ = i(61691),
                h = i(29993),
                g = i(79070),
                x = i(29832),
                v = i(52300),
                y = i(7555),
                k = i(29504),
                C = i(60757),
                b = i(29008),
                N = i(92966),
                A = i(56651),
                E = i(13946),
                f = i(43443),
                O = i(5407),
                j = i(57934),
                S = i(84384),
                T = i(4795),
                I = i(87762),
                L = i(32414),
                P = i(78940),
                R = i(55693),
                w = i(39079),
                M = i(72288),
                D = i(52726),
                U = i(86298),
                z = i(81877),
                H = i(90224),
                B = i(49738),
                F = i(91292),
                q = i(56862),
                W = i(16704),
                V = i(56446),
                Y = i(36207),
                K = i(41918);
            let X = { mainAxis: -26, alignmentAxis: -16 },
                $ = { isEnabled: !0, width: 20, height: 8, tipRadius: 2, fill: 'var(--ym-background-color-primary-enabled-tooltip)' };
            var G = i(95756),
                Z = i(28304),
                J = i.n(Z);
            let Q = (0, n.PA)((e) => {
                let {
                        className: t,
                        children: i,
                        album: n,
                        contentLinesCount: Z,
                        withLikesCount: Q,
                        withChart: ee,
                        withAddition: et = !0,
                        withArtistName: ei = !0,
                        releaseDateFormatter: es = L.s,
                    } = e,
                    er = (0, c.D)(),
                    {
                        user: en,
                        trailer: ea,
                        settings: { isMobile: eo },
                        albumCPA: { isPlusCPAEnabled: el },
                        paywall: { modal: ec },
                    } = (0, M.g)(),
                    { from: ed, utmLink: eu } = (0, S.f)({ contextId: n.id, contextType: p.K.Album, utmForPageIds: n.artistIds }),
                    { formatMessage: em, formatDate: ep } = (0, o.A)(),
                    { sendLikeSearchFeedback: e_, sendNavigateSearchFeedback: eh, sendPlaySearchFeedback: eg } = (0, R.z)(),
                    [ex, ev] = (0, a.useState)(!1),
                    [ey, ek] = (0, a.useState)(!1),
                    [eC, eb] = (0, a.useState)(!1),
                    eN = (0, d.S)(),
                    eA = (0, u.g)(),
                    eE = (0, N.K)(n),
                    ef = (0, A.A)(n),
                    eO = (0, P.Z)(n.url),
                    [ej, eS] = (0, a.useState)(!1),
                    eT = (0, j.F)(),
                    [eI, eL] = (0, a.useState)(!1),
                    eP = (0, O.P)(),
                    { pageAlbumId: eR } = (0, I.T)(),
                    ew = el({ pageAlbumId: eR, albumId: n.id, isNonMusic: n.isNonMusic }),
                    eM = (0, T.N)(),
                    eD = n.isAvailableOnlyForPlus && !n.isUnsafeLegal && !n.isLegalRejected,
                    eU = eD && !eo,
                    ez = n.isAvailable || eU || n.isAudiobook,
                    eH = (0, h.c)((e) => {
                        if ((e.stopPropagation(), eP())) return void e.preventDefault();
                        (ea.openAlbumTrailer(n.id), eT(l.DomainObjectType.Album, String(n.id)));
                    }),
                    eB = n.type === _._.SINGLE ? em({ id: 'entity-names.single' }) : void 0,
                    eF = n.releaseDate ? ep(n.releaseDate, es()) : void 0,
                    eq = ((e) => {
                        let t = e.filter((e) => !!e).join(' \xb7 ');
                        return 0 === t.length ? null : t;
                    })([null != eF ? eF : n.year, eB]),
                    eW = (0, b.r)(n.type),
                    eV = (0, a.useMemo)(() => {
                        var e;
                        let t = n.isLiked ? em({ id: 'entity-names.has-your-like' }) : '';
                        return ''
                            .concat(eW, ' ')
                            .concat(n.title, ' ')
                            .concat(null != (e = n.version) ? e : '', ' ')
                            .concat(t);
                    }, [eW, em, n.title, n.isLiked, n.version]),
                    { isPlaying: eY, togglePlay: eK } = (0, w.D)({
                        playContextParams: { contextData: { type: p.K.Album, meta: { id: n.id }, from: ed, utmLink: eu }, loadContextMeta: !0 },
                    }),
                    eX = (0, C.c)({ album: n, callback: eO }),
                    e$ = (0, C.c)({ album: n, callback: eK }),
                    eG = (0, h.c)((e) => {
                        (eN({ to: l.AppScreen.AlbumScreen }), null == eh || eh(), eX(e));
                    }),
                    eZ = (0, h.c)(() => {
                        if (!eP()) {
                            if (eM) return void ec.open();
                            (ey || eY || (ek(!0), null == eg || eg()), e$(), eY || eA());
                        }
                    }),
                    eJ = (0, h.c)(() => {
                        (ex || n.isLiked || (ev(!0), null == e_ || e_()), eE());
                    }),
                    eQ = (0, h.c)((e) => {
                        (eb(e), eS(e));
                    }),
                    e0 = (0, a.useMemo)(() => {
                        var e;
                        return (0, s.jsxs)(k.HL, {
                            className: (0, r.$)(J().title, { [J().title_withVersion]: n.version, [J().title_withChart]: ee }),
                            variant: 'div',
                            type: 'entity',
                            size: 's',
                            weight: 'medium',
                            lineClamp: 2,
                            'aria-hidden': !0,
                            'data-test-id': m.Kq.album.ALBUM_TITLE,
                            children: [
                                (0, s.jsx)(F.N, {
                                    'aria-label': ''.concat(n.title, ' ').concat(null != (e = n.version) ? e : ''),
                                    className: J().titleLink,
                                    href: n.url,
                                    tabIndex: -1,
                                    onClick: eG,
                                    'data-test-id': m.Kq.album.ALBUM_TITLE_LINK,
                                    children: n.title,
                                }),
                                n.version &&
                                    (0, s.jsx)(k.HL, {
                                        className: J().version,
                                        variant: 'span',
                                        'data-test-id': m.Kq.album.ALBUM_VERSION,
                                        children: ' '.concat(n.version),
                                    }),
                            ],
                        });
                    }, [n.title, n.url, n.version, eG, ee]),
                    e8 = (0, a.useMemo)(() => {
                        var e;
                        return (0, s.jsx)(F.N, {
                            className: J().srTitleLink,
                            href: n.url,
                            onClick: eG,
                            children: ''.concat(n.title, ' ').concat(null != (e = n.version) ? e : ''),
                        });
                    }, [n.title, n.url, n.version, eG]),
                    e9 = (0, a.useMemo)(() => {
                        var e;
                        if (null == n || null == (e = n.trailer) ? void 0 : e.isAvailable)
                            return (0, s.jsx)(
                                Y.n,
                                {
                                    children: (0, s.jsx)(
                                        V.k,
                                        { className: (0, r.$)(J().trailerButton, J().control), radius: 'round', size: 's', iconSize: 'xxs', onClick: eH },
                                        n.getKey('TrailerButton'),
                                    ),
                                },
                                n.getKey('AlbumCardTrailerTooltip'),
                            );
                    }, [n, eH]),
                    e4 = (0, a.useMemo)(
                        () =>
                            (0, s.jsx)(
                                G.x,
                                {
                                    album: n,
                                    onOpenChange: eQ,
                                    open: eC,
                                    className: (0, r.$)(J().menuButton, J().control),
                                    icon: (0, s.jsx)(v.I, { size: 'xxs', variant: 'more' }),
                                    size: 's',
                                    variant: K.z.CARD,
                                    'data-test-id': m.Kq.album.ALBUM_CONTEXT_MENU_BUTTON,
                                },
                                n.getKey('AlbumContextMenu'),
                            ),
                        [n, eQ, eC],
                    ),
                    e6 = (0, a.useCallback)(
                        () =>
                            (0, s.jsx)(
                                W.D,
                                {
                                    className: (0, r.$)(J().playButton, J().control),
                                    buttonVariant: 'default',
                                    withHover: !1,
                                    iconSize: 'xl',
                                    variant: 'filled',
                                    onClick: eZ,
                                    isPlaying: eY,
                                    disabled: eU,
                                },
                                n.getKey('PlayButton'),
                            ),
                        [eU, n, eY, eZ],
                    ),
                    e1 = (0, a.useMemo)(
                        () =>
                            eU
                                ? (0, s.jsx)(D.S, {
                                      className: J().buyPlusPopover,
                                      buttonText: em({ id: 'interface-actions.more-details' }),
                                      isNested: !0,
                                      placement: 'top-start',
                                      isOpened: eI,
                                      onOpenChange: eL,
                                      textVariant: 'album',
                                      albumTextVariant: n.type,
                                      arrowProps: $,
                                      offsetOptions: X,
                                      renderChildren: e6,
                                  })
                                : e6(),
                        [eU, eI, eL, em, e6, n.type],
                    ),
                    e2 = (0, g.L)(() => {
                        if (eU) return;
                        let e = !ew && !en.isAuthorized;
                        return (0, s.jsx)(
                            B.c,
                            {
                                className: (0, r.$)(J().likeButton, J().control),
                                isLiked: n.isLiked,
                                onClick: eJ,
                                variant: 'default',
                                size: 's',
                                iconSize: 'xxs',
                                disabled: e,
                            },
                            n.getKey('LikeButton'),
                        );
                    }),
                    e7 = (0, a.useMemo)(() => {
                        if (!eU)
                            return (0, s.jsx)(
                                q.O,
                                { onClick: ef, isPinned: n.isPinned, className: (0, r.$)(J().pinButton, J().control), withRipple: !1, isDisabled: eU },
                                n.getKey('PinButton'),
                            );
                    }, [n, eU, ef]),
                    e5 = (0, a.useMemo)(() => {
                        if (n.isAvailable || eU)
                            return (0, s.jsx)(x.hg, {
                                isVisible: eC || ej || eI,
                                className: J().controls,
                                playControl: e1,
                                likeControl: e2,
                                menuControl: e4,
                                pinControl: e7,
                                trailerControl: e9,
                            });
                    }, [n, eC, ej, e4, e9, eI, e1, e2, e7, eU]),
                    e3 = (0, a.useMemo)(
                        () =>
                            (0, s.jsx)(y.t, {
                                className: J().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': m.Kq.album.ALBUM_CARD,
                                children: (0, s.jsxs)('div', {
                                    className: J().coverBlock,
                                    onClick: eG,
                                    children: [
                                        (0, s.jsx)(z.B, {
                                            className: J().image,
                                            src: n.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: eV,
                                            withAvatarReplace: !0,
                                            isAvailable: ez,
                                            'aria-hidden': !0,
                                        }),
                                        eD && (0, s.jsx)(v.I, { variant: 'plusBadge', className: J().plusBadge }),
                                        e5,
                                    ],
                                }),
                            }),
                        [eG, n.coverUri, ez, eV, e5, eD],
                    );
                return (0, s.jsxs)(x.MN, {
                    ref: er,
                    className: (0, r.$)(J().root, { [J().root_withChart]: ee }, t),
                    'aria-label': eV,
                    explicitMarkComponent:
                        n.explicitDisclaimer &&
                        (0, s.jsx)(
                            H.N,
                            { className: J().explicitMark, getDescriptionTexts: n.getDescriptionTexts, variant: n.explicitDisclaimer },
                            n.getKey('AlbumCardExplicitMarkIcon'),
                        ),
                    title: e0,
                    srTitle: e8,
                    contentLinesCount: Z,
                    view: e3,
                    description:
                        ei &&
                        (0, s.jsx)(
                            E.i,
                            { className: J().artists, artists: n.artists, lineClamp: 1, linkClassName: J().artistLink, captionSize: 's' },
                            n.getKey('description'),
                        ),
                    chart:
                        ee &&
                        n.chart &&
                        (0, s.jsx)(f.t, { withIcon: !0, className: J().chart, position: n.chart.position, progress: n.chart.progress }, n.getKey('chart')),
                    'data-test-id': m.Kq.album.ALBUM_ITEM,
                    children: [
                        et &&
                            eq &&
                            (0, s.jsx)(k.HL, { className: J().addition, variant: 'div', type: 'entity', size: 's', weight: 'medium', lineClamp: 1, children: eq }),
                        Q &&
                            !!n.actualLikesCount &&
                            (0, s.jsx)(U.x, {
                                className: J().likeTextButton,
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
                r = i(32384),
                n = i(92009),
                a = i(90796),
                o = i(6890),
                l = i(62939),
                c = i(19025),
                d = i(58096),
                u = i(84429);
            let m = (0, n.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, s.useContext)(a.I),
                    { hash: t } = (0, c.g)(),
                    { screen: i, tab: n } = (0, d.j)(),
                    m = (0, s.useContext)(l.k)?.session,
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
                            ...(n ?? o.Ve),
                        };
                        return (s ? m.open(p, () => (0, r.Fn)(e, a)) : m.close(p, () => (0, r.PO)(e, a)), !0);
                    },
                    [g, x] = (0, s.useState)(() => ({ session: m, send: h, opened: !1 })),
                    v = g;
                (g.session !== m && x((v = { session: m, send: h, opened: !1 })),
                    (0, s.useInsertionEffect)(() => {
                        _ && void 0 !== t && (v.send = h);
                    }, [v, t, _, h]));
                let y = (0, u.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, s.useEffect)(
                    () => (
                        y(v, !0),
                        () => {
                            (v.opened && y(v, !1), v.session?.release(p));
                        }
                    ),
                    [p, v, y],
                ),
                    (0, s.useEffect)(() => {
                        y(v, !0);
                    }, [v, t, _, y]));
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
            (i.d(t, { G: () => r }), i(46606));
            var s = i(91136);
            class r extends s.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(e, t) {
                    (super(e, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: t.cause }),
                        (this.statusCode = t.statusCode),
                        Object.setPrototypeOf(this, r.prototype));
                }
            }
        },
        25883: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => o });
            var s = i(88800),
                r = i(84961),
                n = i(33719),
                a = i(5048);
            let o = (0, r.PA)((e) => {
                let { album: t, closeToast: i } = e,
                    r = (0, a.b)(t.type);
                return (0, s.jsx)(n.k, {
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
            i.d(t, { c: () => a, r: () => o });
            var s = i(53548),
                r = i(50987),
                n = i(61691),
                a = (function (e) {
                    return ((e.PIN = 'pin'), e);
                })({});
            let o = (e, t) => {
                let { formatMessage: i } = (0, r.A)();
                return (0, s.useMemo)(() => {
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
        42674: (e) => {
            e.exports = {
                root: 'Login_root__VtFg_',
                title: 'Login_title__dqQz1',
                important: 'Login_important__Z8S9I',
                text: 'Login_text__1uju5',
                button: 'Login_button__ZYvZY',
            };
        },
        43443: (e, t, i) => {
            'use strict';
            i.d(t, { t: () => _ });
            var s = i(88800),
                r = i(65724),
                n = i(84961),
                a = i(53548),
                o = i(50987),
                l = i(17392),
                c = i(13607),
                d = i(52300),
                u = i(29504),
                m = i(3099),
                p = i.n(m);
            let _ = (0, n.PA)((e) => {
                let {
                        progress: t,
                        withIcon: i,
                        withCrownIcon: n,
                        position: m,
                        weight: _ = 'normal',
                        isDisliked: h,
                        isDisabled: g,
                        className: x,
                        positionClassName: v,
                    } = e,
                    { formatMessage: y } = (0, o.A)(),
                    k = t || i,
                    C = (0, a.useMemo)(() => {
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
                    b = (0, a.useMemo)(() => {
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
                    N = n ? 'crown' : t;
                return (0, s.jsxs)('div', {
                    className: (0, r.$)(p().root, x),
                    'data-test-id': l.OA.chart.CHART_PROGRESS,
                    children: [
                        (0, s.jsx)(u.HL, {
                            variant: 'div',
                            weight: _,
                            type: 'entity',
                            size: 'm',
                            className: (0, r.$)(p().position, v, { [p().position_disliked]: h, [p().position_disabled]: g }),
                            'data-test-id': l.OA.chart.CHART_PROGRESS_POSITION,
                            children: m,
                        }),
                        k &&
                            (0, s.jsx)(d.I, {
                                variant: C,
                                size: 'xxs',
                                'aria-label': b,
                                className: (0, r.$)(p().progress, p()['progress_'.concat(N)], { [p().progress_disliked]: h, [p().progress_disabled]: g }),
                                'data-test-id': l.OA.chart.CHART_PROGRESS_ICON,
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
        54378: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => d });
            var s = i(88800),
                r = i(65724),
                n = i(74648),
                a = i(52300),
                o = i(29504),
                l = i(78212),
                c = i.n(l);
            let d = (e) => {
                let { className: t } = e;
                return (0, s.jsxs)('div', {
                    className: (0, r.$)(c().emptyContent, t),
                    children: [
                        (0, s.jsx)(a.I, { className: c().emptyContentIcon, size: 'l', variant: 'album' }),
                        (0, s.jsx)(o.DZ, {
                            className: c().emptyContentTitle,
                            variant: 'h3',
                            size: 'xs',
                            children: (0, s.jsx)(n.A, { id: 'error-messages.empty-collection-podcasts-and-books' }),
                        }),
                    ],
                });
            };
        },
        56651: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => m });
            var s = i(88800),
                r = i(96706),
                n = i(53548),
                a = i(50987),
                o = i(29595),
                l = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(25883);
            let m = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, l.l)(),
                    { formatMessage: m } = (0, a.A)(),
                    [p, _] = (0, n.useState)(!1);
                return (0, n.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, s.jsx)(d.h, { error: m({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (p) return;
                    let n = { ...(0, r.HO)(e), url: e.url, isPinned: !e.isPinned };
                    _(!0);
                    let a = await e.togglePin();
                    (_(!1),
                        a
                            ? i((0, s.jsx)(u.l, { album: n }), { containerId: o.u.INFO })
                            : i((0, s.jsx)(d.h, { error: m({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [e, m, i, p, t.isAuthorized]);
            };
        },
        57328: (e, t, i) => {
            'use strict';
            i.d(t, { WithAuth: () => h });
            var s = i(88800),
                r = i(84961),
                n = i(58390),
                a = i(65724),
                o = i(74648),
                l = i(29504),
                c = i(7628),
                d = i(42674),
                u = i.n(d);
            let m = (0, r.PA)(() =>
                (0, s.jsxs)('div', {
                    className: u().root,
                    children: [
                        (0, s.jsx)(l.DZ, {
                            className: (0, a.$)(u().title, u().important),
                            variant: 'h3',
                            size: 'xs',
                            children: (0, s.jsx)(o.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, s.jsx)(l.HL, {
                            className: (0, a.$)(u().text, u().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            children: (0, s.jsx)(o.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, s.jsx)(c.H, { size: 'l', className: u().button }),
                    ],
                }),
            );
            var p = i(4370),
                _ = i(72288);
            let h = (0, r.PA)((e) => {
                let { children: t, withRedirectToMainPage: i } = e,
                    { user: r } = (0, _.g)();
                return r.isAuthorized ? t : (i && (0, n.redirect)(p.Z.main.href), (0, s.jsx)(m, {}));
            });
        },
        60266: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => a });
            var s = i(88800);
            i(30282);
            var r = i(11006),
                n = i.n(r);
            let a = (e) => {
                let { children: t } = e;
                return (0, s.jsx)('footer', { className: n().empty });
            };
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
        62293: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => r });
            var s = i(97956);
            let r = (e) => {
                let { checkExperiment: t, getDisclaimerContent: i, getExplicitContent: r, userRegion: n } = e;
                return 'ru' === n && t(s.z.WebNextFooterDisclaimer, 'on') ? i() : r();
            };
        },
        65338: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => p });
            var s = i(88800),
                r = i(53548),
                n = i(62939),
                a = i(92009),
                o = i(67890),
                l = i(7356),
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
                    let a = (0, o.N)(),
                        u = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === l.DomainObjectType.NonApplicable))))(
                            i,
                        ),
                        [p, _] = (0, r.useState)(() => {
                            let e = new m(a.createScreenSession().screenViewUuid, a);
                            return { client: a, input: i, isReady: u, scope: u ? a.createScreenScope(i, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: i, to: s }) => {
                            let { hash: n } = (0, d.g)(),
                                a = (0, r.useRef)(void 0);
                            (0, r.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === a.current) {
                                    let { href: e, search: t } = window.location;
                                    a.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let r = a.current;
                                r &&
                                    i &&
                                    n &&
                                    ((a.current = null),
                                    (0, c.ID)(e, {
                                        pageId: l.AppScreen.Link,
                                        from: l.AppScreen.Link,
                                        to: s,
                                        hash: n,
                                        deepLink: r,
                                        entityType: l.EntityTypes.Deeplink,
                                        entityId: l.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, n, i, s]);
                        })({ client: a, enabled: t, isScreenReady: u, to: i.pageId }),
                        p.client !== a || p.input.pageId !== i.pageId || p.input.skeletonId !== i.skeletonId)
                    ) {
                        let t = new m(a.createScreenSession().screenViewUuid, a),
                            r = { client: a, input: i, isReady: u, scope: u ? a.createScreenScope(i, t) : null, session: t };
                        return (_(r), (0, s.jsx)(n.k, { value: r, children: e }));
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
                        return (_(t), (0, s.jsx)(n.k, { value: t, children: e }));
                    }
                    return (0, s.jsx)(n.k, { value: p, children: e });
                },
            );
        },
        66363: (e, t, i) => {
            'use strict';
            i.d(t, { NS: () => n, Nh: () => r, xW: () => a });
            var s = i(9519);
            let r = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
            class n {
                getHeaders(e) {
                    return e instanceof Headers ? Object.fromEntries(e.entries()) : e;
                }
                getUrl(e) {
                    return new URL(e || 'https://unknown');
                }
                constructor(e) {
                    ((0, s._)(this, 'logger', void 0),
                        (0, s._)(this, 'beforeRequestHook', (e) => {
                            let t = this.getUrl(e.url);
                            this.logger.info('[Resource] Request started '.concat(e.method, ' ').concat(t.origin, ' ').concat(t.pathname).concat(t.search), {
                                request: { method: e.method, url: e.url, headers: this.getHeaders(e.headers), body: e.json },
                            });
                        }),
                        (0, s._)(this, 'beforeRetryHook', (e, t) => {
                            let i = e.cause;
                            if (r(i)) {
                                var s, n, a, o, l, c, d, u, m, p, _, h, g, x;
                                let r = {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                    request: {
                                        method: (null == (s = i.request) ? void 0 : s.method) || (null == (n = i.options) ? void 0 : n.method),
                                        url: (null == (a = i.request) ? void 0 : a.url) || (null == (o = i.options) ? void 0 : o.url),
                                        headers: this.getHeaders((null == (l = i.request) ? void 0 : l.headers) || (null == (c = i.options) ? void 0 : c.headers)),
                                        body: (null == (d = i.request) ? void 0 : d.json) || (null == (u = i.options) ? void 0 : u.json),
                                        retries: t,
                                    },
                                };
                                void 0 !== i.response &&
                                    (r.response = {
                                        statusCode: i.response.statusCode,
                                        headers: this.getHeaders(i.response.headers),
                                        time: null == (x = i.response.timings) || null == (g = x.phases) ? void 0 : g.total,
                                    });
                                let v = this.getUrl((null == (m = i.request) ? void 0 : m.url) || (null == (p = i.options) ? void 0 : p.url));
                                this.logger.warn(
                                    '[Resource] Retry request '
                                        .concat((null == (_ = i.request) ? void 0 : _.method) || (null == (h = i.options) ? void 0 : h.method), ' ')
                                        .concat(v.origin, ' ')
                                        .concat(v.pathname)
                                        .concat(v.search),
                                    r,
                                );
                            } else
                                this.logger.warn('[Resource] Retry request (unknown)', {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                });
                        }),
                        (0, s._)(this, 'afterResponseHook', (e) => {
                            if ((e.statusCode || e.status) >= 200 && 299 >= (e.statusCode || e.status)) {
                                var t, i;
                                let s = this.getUrl(e.url);
                                this.logger.info(
                                    '[Resource] Request resolved '
                                        .concat(e.statusCode, ' ')
                                        .concat(e.request.method, ' ')
                                        .concat(s.origin, ' ')
                                        .concat(s.pathname)
                                        .concat(s.search),
                                    {
                                        request: { method: e.request.method, url: e.url, headers: this.getHeaders(e.request.headers), body: e.request.body },
                                        response: {
                                            statusCode: e.statusCode || e.status,
                                            headers: this.getHeaders(e.headers),
                                            time: null == (i = e.timings) || null == (t = i.phases) ? void 0 : t.total,
                                        },
                                    },
                                );
                            }
                            return e;
                        }),
                        (0, s._)(this, 'beforeErrorHook', (e) => {
                            let t = e.cause;
                            if (r(t)) {
                                var i, s, n, a, o, l, c, d, u, m, p, _, h, g;
                                let r = {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                    request: {
                                        method: (null == (i = t.request) ? void 0 : i.method) || (null == (s = t.options) ? void 0 : s.method),
                                        url: (null == (n = t.request) ? void 0 : n.url) || (null == (a = t.options) ? void 0 : a.url),
                                        headers: this.getHeaders((null == (o = t.request) ? void 0 : o.headers) || (null == (l = t.options) ? void 0 : l.headers)),
                                        body: (null == (c = t.request) ? void 0 : c.json) || (null == (d = t.options) ? void 0 : d.json),
                                    },
                                };
                                void 0 !== t.response &&
                                    (r.response = {
                                        statusCode: t.response.statusCode || t.response.status,
                                        headers: this.getHeaders(t.response.headers),
                                        time: null == (g = t.response.timings) || null == (h = g.phases) ? void 0 : h.total,
                                    });
                                let x = this.getUrl((null == (u = t.request) ? void 0 : u.url) || (null == (m = t.options) ? void 0 : m.url));
                                this.logger.error(
                                    '[Resource] Request failed '
                                        .concat((null == (p = t.request) ? void 0 : p.method) || (null == (_ = t.options) ? void 0 : _.method), ' ')
                                        .concat(x.origin, ' ')
                                        .concat(x.pathname)
                                        .concat(x.search, ', reason: ')
                                        .concat(e.name),
                                    r,
                                );
                            } else
                                this.logger.error('[Resource] Request failed (unknown), reason: '.concat(e.name), {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                });
                            return e;
                        }),
                        (this.logger = e));
                }
            }
            (i(35412), i(69629));
            let a = [
                'request.headers.cookie',
                'request.headers.x-ya-service-ticket',
                'request.headers.x-ya-user-ticket',
                'request.headers.authorization',
                'request.headers.x-authorization',
                'request.headers.content-security-policy',
                'request.headers.x-ya-balancer-service-ticket',
                'request.headers.x-balancer-tvm-service-ticket',
                'response.headers.set-cookie',
                'response.headers.x-ya-service-ticket',
                'response.headers.x-ya-user-ticket',
                'response.headers.x-ya-balancer-service-ticket',
                'response.headers.x-balancer-tvm-service-ticket',
                'response.headers.x-authorization',
                'response.headers.content-security-policy',
            ];
        },
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function i(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function s(e) {
                var s = [];
                return (function e(r) {
                    if (null === r || 'object' != typeof r) return r;
                    if (-1 !== s.indexOf(r)) return '[Circular]';
                    if ((s.push(r), 'function' == typeof r.toJSON))
                        try {
                            var n = e(r.toJSON());
                            return (s.pop(), n);
                        } catch (e) {
                            return i(e);
                        }
                    if (Array.isArray(r)) {
                        var a = r.map(e);
                        return (s.pop(), a);
                    }
                    var o = Object.keys(r).reduce(function (s, n) {
                        return (
                            (s[n] = e(
                                (function (e, s) {
                                    if (t.call(e, s))
                                        try {
                                            return e[s];
                                        } catch (e) {
                                            return i(e);
                                        }
                                    return e[s];
                                })(r, n),
                            )),
                            s
                        );
                    }, {});
                    return (s.pop(), o);
                })(e);
            }
            ((e.exports = function (e, t, i) {
                return JSON.stringify(s(e), t, i);
            }),
                (e.exports.ensureProperties = s));
        },
        70638: (e, t, i) => {
            (Promise.resolve().then(i.bind(i, 57328)), Promise.resolve().then(i.bind(i, 2622)));
        },
        78212: (e) => {
            e.exports = {
                emptyContent: 'CollectionNonMusicEmpty_emptyContent__Km4Xo',
                emptyContentIcon: 'CollectionNonMusicEmpty_emptyContentIcon__ZHVte',
                emptyContentTitle: 'CollectionNonMusicEmpty_emptyContentTitle__PJIFd',
            };
        },
        79418: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => g });
            var s = i(88800),
                r = i(65724),
                n = i(61013),
                a = i(53548);
            let o = (e) => {
                    let { style: t, forwardRef: i, context: r, ...n } = e,
                        a = (null == r ? void 0 : r.listAriaLabel) || void 0,
                        o = (null == r ? void 0 : r.listRole) || 'region';
                    return (0, s.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: o, 'aria-label': a, style: { ...t }, ref: i, ...n });
                },
                l = (0, a.forwardRef)((e, t) => (0, s.jsx)(o, { forwardRef: t, ...e }));
            var c = i(16434),
                d = i.n(c);
            let u = (e) => {
                    let { style: t, forwardRef: i, withFooter: n, withHeader: a, withForceScroll: o, ...l } = e;
                    return (0, s.jsx)('div', {
                        className: (0, r.$)(d().scroller, { [d().scroller_withFooter]: n, [d().scroller_withHeader]: a, [d().scroller_withForceScroll]: o }),
                        style: { ...t },
                        ref: i,
                        ...l,
                        tabIndex: -1,
                    });
                },
                m = (0, a.forwardRef)((e, t) => (0, s.jsx)(u, { forwardRef: t, ...e }));
            var p = i(55482),
                _ = i(75151);
            let h = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: i,
                            onRangeHandler: r,
                            debounceDurationInMs: n = 100,
                            totalCount: o = 0,
                            shouldTriggerRangeChangedOn: l = [],
                            endReached: c,
                            virtuosoRef: d,
                            ...u
                        } = e,
                        [m, h] = (0, a.useState)(null),
                        g = (0, a.useMemo)(
                            () =>
                                (0, p.A)((e) => {
                                    if ((null == r || r(e), l.length > 0 && h(e), t && i)) {
                                        let s = Math.floor(e.endIndex / t) + 1,
                                            r = Math.floor(e.startIndex / t);
                                        for (let e = r; e < s; e++) i(e);
                                    }
                                }, n),
                            [n, r, t, i, l],
                        );
                    (0, a.useEffect)(() => {
                        l.length > 0 && m && g(m);
                    }, l);
                    let x = (0, a.useMemo)(() => {
                        if (c)
                            return (0, p.A)((e) => {
                                c(e);
                            }, n);
                    }, [c, n]);
                    return (0, s.jsx)(_.sN, { ref: d, rangeChanged: g, totalCount: o, endReached: x, ...u });
                },
                g = (e) => {
                    let {
                            className: t,
                            customComponents: i,
                            onGetDataByPage: o,
                            onGetDataByRange: c,
                            itemClassName: u,
                            itemContentCallback: p,
                            listClassName: _,
                            overscan: g = 700,
                            pageSize: x = 20,
                            totalCount: v,
                            totalRequests: y,
                            debounceDurationInMs: k,
                            initialItemCount: C,
                            minInitialItemCount: b = 20,
                            handleRef: N,
                            alwaysShowScrollbar: A = !1,
                            testId: E,
                            isMobileLayout: f = !1,
                            shouldTriggerRangeChangedOn: O,
                            ...j
                        } = e,
                        [S, T] = (0, a.useState)(!1),
                        I = (0, a.useMemo)(
                            () =>
                                (0, n.A)((e) => {
                                    T(e);
                                }, 100),
                            [],
                        ),
                        L = (0, a.useMemo)(() => {
                            var e, t;
                            return f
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
                        }, [i, y, f]),
                        P = C ? Math.min(C, b) : void 0;
                    return (0, s.jsxs)('div', {
                        className: (0, r.$)(d().root, { [d().root_scrolling]: S || A, [d().root_notScrolling]: !S && !A }, t),
                        'data-test-id': E,
                        children: [
                            f && (null == i ? void 0 : i.Header) && i.Header(),
                            (0, s.jsx)(h, {
                                overscan: g,
                                components: L,
                                listClassName: _,
                                itemClassName: u,
                                isScrolling: I,
                                itemContent: p,
                                scrollerRef: N,
                                totalCount: v,
                                pageSize: x,
                                onPageHandler: o,
                                onRangeHandler: c,
                                debounceDurationInMs: k,
                                initialItemCount: P,
                                shouldTriggerRangeChangedOn: O,
                                ...j,
                            }),
                            f && (null == i ? void 0 : i.Footer) && i.Footer(),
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
            var s = i(88800),
                r = i(65724),
                n = i(50987),
                a = i(17392),
                o = i(96817),
                l = i(52300),
                c = i(29504),
                d = i(84218),
                u = i.n(d);
            let m = (e) => {
                let { className: t, isLiked: i, likesCount: d, handleLikeClick: m, ariaLabel: p } = e,
                    { formatNumber: _ } = (0, n.A)();
                return (0, s.jsx)(o.$, {
                    className: (0, r.$)(u().root, t),
                    onClick: m,
                    variant: 'text',
                    withRipple: !1,
                    icon: (0, s.jsx)(l.I, { variant: i ? 'likedVariant' : 'likeVariant', size: 'xxs', className: u().icon }),
                    'aria-label': p,
                    'data-test-id': a.S7.CARD_LIKES,
                    children: (0, s.jsx)(c.HL, { variant: 'div', size: 's', type: 'entity', weight: 'medium', children: _(d) }),
                });
            };
        },
        86790: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => E });
            var s = i(88800),
                r = i(65724),
                n = i(84961),
                a = i(50987),
                o = i(30282),
                l = i(94144),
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
                    let { formatMessage: t, language: i, tld: s, year: r } = e;
                    return {
                        year: r,
                        yandexMusic: { id: c.YANDEX, title: t({ id: 'footer.yandex-music' }), url: d(c.YANDEX, s, i) },
                        yandexProjects: { id: c.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: d(c.YANDEX_PROJECTS, s, i) },
                    };
                };
            var m = i(62293),
                p = i(99839);
            let _ = (e) => e(new Date(), (0, p.m)());
            var h = i(51611),
                g = i(72288),
                x = i(11006),
                v = i.n(x),
                y = i(17392),
                k = i(29504),
                C = i(91292);
            let b = (e) => {
                    let { className: t, data: i } = e;
                    return (0, s.jsxs)('div', {
                        className: (0, r.$)(v().copyrights, t),
                        'data-test-id': y.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, s.jsxs)(k.HL, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: v().text,
                                children: [
                                    '\xa9 ',
                                    i.year,
                                    ' \xa0',
                                    (0, s.jsx)(C.N, {
                                        target: '_blank',
                                        href: i.yandexMusic.url,
                                        className: (0, r.$)(v().copyrightLink, v().yandexMusicLink),
                                        'data-test-id': y.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: i.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, s.jsx)(k.HL, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, s.jsx)(C.N, {
                                target: '_blank',
                                href: i.yandexProjects.url,
                                className: v().copyrightLink,
                                'data-test-id': y.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: i.yandexProjects.title,
                            }),
                        ],
                    });
                },
                N = (e) => {
                    let { disclaimer: t, links: i } = e;
                    return (0, s.jsxs)('div', {
                        className: v().links,
                        children: [
                            (0, s.jsx)('ol', {
                                className: v().list,
                                'data-test-id': y.S7.FOOTER_LINKS_LIST,
                                children: i.map((e) => {
                                    let { id: t, title: i, url: r } = e;
                                    return (0, s.jsx)(
                                        'li',
                                        {
                                            className: v().item,
                                            children: (0, s.jsx)(C.N, { target: '_blank', href: r, className: v().link, 'data-test-id': y.S7.FOOTER_LINK, children: i }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, s.jsx)(k.HL, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: v().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': y.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                A = (e) => {
                    let { className: t, data: i } = e;
                    return (0, s.jsxs)('footer', {
                        className: (0, r.$)(v().root, v().important, t),
                        'data-test-id': y.S7.FOOTER,
                        children: [(0, s.jsx)(N, { links: i.links, disclaimer: i.disclaimer }), (0, s.jsx)(b, { data: i.copyrights })],
                    });
                };
            (0, n.PA)((e) => {
                let { className: t } = e,
                    { location: i } = (0, g.g)(),
                    { formatDate: r, formatMessage: n } = (0, a.A)(),
                    { language: o } = (0, h.h)(),
                    l = u({ formatMessage: n, language: o, tld: i.tld, year: _(r) });
                return (0, s.jsx)(b, { className: t, data: l });
            });
            let E = (0, n.PA)((e) => {
                var t;
                let { className: i } = e,
                    { experiments: n, location: p, user: x } = (0, g.g)(),
                    { formatDate: y, formatMessage: k } = (0, a.A)(),
                    { isEnabled: C } = null != (t = (0, l.P)()) ? t : {},
                    { language: b } = (0, h.h)(),
                    N = ((e) => {
                        let { checkExperiment: t, formatMessage: i, isWebApplication: s, language: r, tld: n, userRegion: a, year: o } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: i, tld: s, language: r, userRegion: n } = e,
                                    a = { id: c.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: d(c.COPYRIGHT_HOLDER, s, r) },
                                    o = { id: c.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: d(c.PRIVACY_POLICY, s, r) },
                                    l = { id: c.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: d(c.AGREEMENT, s, r) },
                                    u = { id: c.RECOMMENDATION_RULES, title: t({ id: 'footer.links-recommendation-rules' }), url: d(c.RECOMMENDATION_RULES, s, r) },
                                    m = { id: c.HELP, title: t({ id: 'footer.links-help' }), url: d(c.HELP, s, r) },
                                    p = [a, l, u];
                                return (i && 'ru' === n && p.push(o), p.push(m), p);
                            })({ formatMessage: i, isWebApplication: s, language: r, tld: n, userRegion: a }),
                            disclaimer: (0, m.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => i({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => i({ id: 'footer.explicit-content' }),
                                userRegion: a,
                            }),
                            copyrights: u({ formatMessage: i, language: r, tld: n, year: o }),
                        };
                    })({
                        checkExperiment: (e, t) => n.checkExperiment(e, t),
                        formatMessage: k,
                        isWebApplication: o.$3,
                        tld: p.tld,
                        language: b,
                        userRegion: x.account.data.userSessionRegionIso,
                        year: _(y),
                    });
                return (0, s.jsx)(A, { className: (0, r.$)({ [v().root_withOffsetForDeeplink]: C }, i), data: N });
            });
        },
        89916: (e, t, i) => {
            'use strict';
            i.d(t, { GX: () => n.G, X1: () => s.X, m5: () => r.m });
            var s = i(46606),
                r = i(91136),
                n = i(19840);
            i(17017);
        },
        91136: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => r });
            class s extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: i = 'E_INTERNAL', data: r = {}, ...n } = t,
                        a = e || 'Internal error';
                    (super(a, n), (this.message = a), (this.code = i), (this.data = r), (this.stack = Error(a).stack), Object.setPrototypeOf(this, s.prototype));
                }
            }
            class r extends s {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: t = 'E_HTTP_CLIENT', ...i } = {}) {
                    (super(e, { code: t, ...i }), Object.setPrototypeOf(this, r.prototype));
                }
            }
        },
        94144: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => r, P: () => n });
            var s = i(53548);
            let r = (0, s.createContext)(null),
                n = () => (0, s.useContext)(r);
        },
        94159: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => u });
            var s = i(53548),
                r = i(32384),
                n = i(92009),
                a = i(90796),
                o = i(6890),
                l = i(19025),
                c = i(58096),
                d = i(84429);
            let u = (0, n.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, s.useContext)(a.I),
                    { hash: t } = (0, l.g)(),
                    { screen: i, tab: n } = (0, c.j)();
                return (0, d.c)((s) => {
                    e &&
                        i &&
                        void 0 !== t &&
                        (0, r.rw)(e, {
                            ...s,
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            skeletonId: i.skeletonId,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            ...(n ?? o.Ve),
                        });
                });
            });
        },
        95618: (e) => {
            e.exports = {
                root: 'CollectionNonMusicLikedPage_root__0e_hz',
                scrollContainer: 'CollectionNonMusicLikedPage_scrollContainer__OthtN',
                important: 'CollectionNonMusicLikedPage_important__MNJX3',
                footer: 'CollectionNonMusicLikedPage_footer__F_mtD',
                item: 'CollectionNonMusicLikedPage_item__Rb0yS',
                emptyBlock: 'CollectionNonMusicLikedPage_emptyBlock__WAdri',
                content: 'CollectionNonMusicLikedPage_content__9WDX5',
            };
        },
        95756: (e, t, i) => {
            'use strict';

            i.d(t, { x: () => Y });
            // for PulseSync WebHost: BEGIN imports for native addon context menu items
            var pulseSyncMenuJsx = i(88800),
                pulseSyncMenuItems = i(19934),
                pulseSyncMenuIcons = i(52300);
            // for PulseSync WebHost: END imports for native addon context menu items
            var s = i(88800),
                r = i(84961),
                n = i(53548),
                a = i(50987),
                o = i(7356),
                l = i(17392),
                c = i(18593),
                d = i(29993),
                u = i(19934),
                m = i(18143),
                p = i(29595),
                _ = i(74965),
                h = i(72288),
                g = i(66943),
                x = i(92966),
                v = i(56651),
                y = i(48749),
                k = i(22505),
                C = i(5407),
                b = i(64284),
                N = i(98427),
                A = i(57934),
                E = i(84384),
                f = i(9618),
                O = i(87762),
                j = i(95210),
                S = i(47964),
                T = i(46936),
                I = i(97956),
                L = i(98953),
                P = i(32721),
                R = i(18130),
                w = i(74648),
                M = i(52300);
            let D = (0, r.PA)((e) => {
                let { isFinished: t, onClick: i, className: r } = e,
                    { user: a } = (0, h.g)(),
                    o = (0, n.useMemo)(
                        () => (t ? (0, s.jsx)(w.A, { id: 'interface-actions.mark-all-non-listened' }) : (0, s.jsx)(w.A, { id: 'interface-actions.mark-all-listened' })),
                        [t],
                    );
                return (0, s.jsx)(u.Dr, {
                    className: r,
                    onClick: i,
                    icon: (0, s.jsx)(M.I, { variant: 'check', size: 'xxs' }),
                    disabled: !a.isAuthorized,
                    'data-test-id': l.S7.CONTEXT_MENU_MARK_ALL_LISTENED_BUTTON,
                    children: o,
                });
            });
            var U = i(93091),
                z = i(27817),
                H = i(74064),
                B = i(44988),
                F = i(15425),
                q = i(81066),
                W = i(18278),
                V = i(41918);
            // for PulseSync: BEGIN download-to-file action in the album context menu
            var pulseSyncMst = i(40753);
            let pulseSyncDownloadAlbumToFile = (0, r.PA)((e) => {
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
            let Y = (0, r.PA)((e) => {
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
                let { album: r, children: w, onOpenChange: M, open: Y, wrapperClassName: K, variant: X, ...$ } = e,
                    { shouldShowBuySubscriptionModal: G, showBuySubscriptionModal: Z } = (0, f.q)(),
                    {
                        settings: { isMobile: J },
                        trailer: Q,
                        user: ee,
                        experiments: et,
                        albumCPA: { isPlusCPAEnabled: ei, isPlusCPAPlayerBarEnabled: es },
                    } = (0, h.g)(),
                    er = (0, x.K)(r),
                    en = (0, v.A)(r),
                    ea = (0, A.F)(),
                    eo = ''.concat(b.U.ALBUM, '-').concat(r.id),
                    el = r.isNonMusic && X === V.z.PAGE,
                    ec = et.checkExperiment(I.z.WebEditorsFeatures, 'on'),
                    ed = !r.isNonMusic && !et.checkExperiment(I.z.WebNextProductWithoutRecommendation, 'on'),
                    { formatMessage: eu } = (0, a.A)(),
                    em = (0, C.P)(),
                    { pageAlbumId: ep } = (0, O.T)(),
                    e_ = ei({ pageAlbumId: ep, albumId: r.id, isNonMusic: r.isNonMusic }),
                    eh = es(r.id, r.isNonMusic),
                    eg = (() => {
                        let { user: e, album: t, fullscreenPlayer: i } = (0, h.g)(),
                            { notify: r } = (0, _.l)(),
                            { formatMessage: o } = (0, a.A)();
                        return (0, n.useCallback)(async () => {
                            var n, a;
                            if (!t) return;
                            let l = i.isOpened ? p.u.FULLSCREEN_ERROR : p.u.ERROR;
                            return e.isAuthorized
                                ? (await t.setListeningFinishedStatus()) !== m.T.OK
                                    ? void r((0, s.jsx)(g.h, { error: o({ id: 'error-messages.error-during-action' }) }), { containerId: l })
                                    : void (null == (a = t.meta) || a.updateFinished(!(null == (n = t.meta) ? void 0 : n.listeningFinished)))
                                : void r((0, s.jsx)(g.h, { error: o({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l });
                        }, [o, r, t, e.isAuthorized, i.isOpened]);
                    })(),
                    { shareLink: ex, pathname: ev } = (0, R.b)('/album/:albumId', { params: { albumId: r.id } }),
                    ey = (0, y.A)({ entityVariant: T.D.ALBUM, urlParams: { id: r.id } }),
                    { isPlaying: ek, togglePlay: eC } = (0, S.B)({
                        seeds: null != (i = null == r ? void 0 : r.seeds) ? i : [],
                        pageIdForFrom: N.b.RADIO,
                        blockIdForFrom: eo,
                        parentContextId: r.id,
                    }),
                    { utmLink: eb } = (0, E.f)({ blockId: b.U.ALBUM, contextType: c.K.Album, contextId: null == r ? void 0 : r.id }),
                    eN = (0, d.c)(() => {
                        if (G && ee.isAuthorized) return void Z();
                        !em() && (ek || eC());
                    }),
                    eA = (0, d.c)(() => {
                        if (G && !eh) return void Z();
                        em() || (Q.setUtmLink(eb), Q.openAlbumTrailer(r.id), ea(o.DomainObjectType.Album, String(r.id)));
                    });
                (0, j.N)(Y);
                let eE = (0, n.useMemo)(() => {
                        if (!J) return (0, s.jsx)(z.L, { onClick: en, isPinned: r.isPinned });
                    }, [r.isPinned, en, J]),
                    ef = (0, n.useMemo)(() => {
                        let e = !e_ && !ee.isAuthorized;
                        return r.isNonMusic
                            ? (0, s.jsx)(B.U, { onClick: er, isLiked: r.isLiked, albumType: r.type })
                            : (0, s.jsx)(U.T, { onClick: er, isLiked: r.isLiked, disabled: e });
                    }, [r.isLiked, r.type, er, r.isNonMusic, ee.isAuthorized, e_]),
                    eO = (0, n.useMemo)(() => {
                        var e;
                        if (!r.isNonMusic && (null == (e = r.trailer) ? void 0 : e.isAvailable)) return (0, s.jsx)(F.N, { onClick: eA, disabled: !r.isAvailable });
                    }, [r.isAvailable, null == (t = r.trailer) ? void 0 : t.isAvailable, r.isNonMusic, eA]),
                    ej = (0, n.useMemo)(() => {
                        if (ed) return (0, s.jsx)(q.C, { onClick: eN, disabled: !r.isAvailable || (eh && J), variant: P.I.ALBUM, onOpenMenuChange: M });
                    }, [r.isAvailable, eN, ed, M, eh, J]),
                    eS = { variant: L.Y.ALBUM, id: r.id, title: r.title, path: ev, albumArtistName: r.artistName, albumArtistId: r.artistId };
                // for PulseSync WebHost: BEGIN album context and native addon menu item rendering
                let pulseSyncInjectAlbumMenuItems = (items) =>
                    window.pulsesyncApi?.injectNativeSlotItems?.('albumContextMenu', items, {
                        eventDetail: {
                            id: String(r.id),
                            url: ev,
                            ...(r.title
                                ? {
                                      title: String(r.title),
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
                    isMobile: J,
                    offsetOptions: 10,
                    open: Y,
                    onOpenChange: M,
                    ariaLabel: eu({ id: 'interface-actions.context-menu' }),
                    wrapperClassName: K,
                    containerDataTestId: l.Kq.album.ALBUM_CONTEXT_MENU,
                    ...$,
                    // for PulseSync WebHost: BEGIN inject native addon items into the album context menu
                    children: pulseSyncInjectAlbumMenuItems([
                        J && (0, s.jsx)(W.C, { getDescriptionTexts: r.getDescriptionTexts, entityId: r.id }),
                        ec && (0, s.jsx)(k.d, { entityVariant: T.D.ARTIST, adminUrl: ey }),
                        eE,
                        ef,
                        eO,
                        ej,
                        // for PulseSync: BEGIN insert the album download-to-file menu action
                        (0, s.jsx)(pulseSyncDownloadAlbumToFile, { album: r }),
                        // for PulseSync: END insert the album download-to-file menu action
                        w,
                        el && (0, s.jsx)(D, { onClick: eg, isFinished: r.listeningFinished }),
                        (0, s.jsx)(H.H, { shareLink: ex, entityMeta: eS }),
                    ]),
                    // for PulseSync WebHost: END inject native addon items into the album context menu
                });
            });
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
        99279: (e, t, i) => {
            'use strict';
            i.d(t, { SomethingWentWrong: () => S });
            var s = i(88800),
                r = i(65724),
                n = i(84961),
                a = i(53548),
                o = i(74648);
            i(30282);
            var l = i(7356),
                c = i(15816),
                d = i(94159),
                u = i(65338),
                m = i(96817),
                p = i(52300),
                _ = i(29504),
                h = i(44230),
                g = i(4370),
                x = i(72288),
                v = i(97956),
                y = i(56248),
                k = i(90688),
                C = i(78940);
            let b = { src: '/_next/static/media/unstable-music-screen.87f662df.png' };
            var N = i(96856),
                A = i.n(N);
            let E = (0, n.PA)((e) => {
                let { className: t, withBackwardControl: i = !0, onBack: n } = e,
                    { slam: a } = (0, x.g)(),
                    { contentRef: l } = (0, h.g)(),
                    c = (0, C.Z)(g.Z.mymusicDownloadsTracks.href);
                return (0, s.jsxs)('div', {
                    className: (0, r.$)(A().root, t),
                    children: [
                        i &&
                            (0, s.jsx)(y.L, {
                                withBackwardFallback: '/',
                                className: (0, r.$)(A().navigation, { [A().navigation_desktop]: !l }),
                                withForwardControl: !1,
                                onBackwardClick: n,
                            }),
                        (0, s.jsxs)('div', {
                            className: (0, r.$)(A().content, { [A().content_shrink]: !i }),
                            children: [
                                (0, s.jsx)(k._V, { className: A().image, src: b.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, s.jsxs)('div', {
                                    className: A().message,
                                    children: [
                                        (0, s.jsx)(_.DZ, {
                                            className: A().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, s.jsx)(o.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, s.jsx)(_.HL, {
                                            className: A().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, s.jsx)(o.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                a.hasDownloadedTracks &&
                                    (0, s.jsx)(m.$, {
                                        className: A().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, s.jsx)(_.HL, {
                                            className: A().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, s.jsx)(o.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var f = i(9184),
                O = i.n(f);
            let j = (0, n.PA)((e) => {
                    let { className: t, withBackwardControl: i = !0, onBack: n } = e,
                        u = (0, a.useContext)(x.P),
                        { contentRef: k } = (0, h.g)(),
                        C = null == u ? void 0 : u.experiments.checkExperiment(v.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let b = (0, d.I)(),
                        N = (0, a.useCallback)(() => {
                            (b({
                                actionType: l.ActionType.Refresh,
                                userInteractionType: l.UserInteractionType.Tap,
                                entityType: l.EntityTypes.Error,
                                entityId: l.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = g.Z.main.href));
                        }, [b]);
                    return C
                        ? (0, s.jsx)(E, { className: t, withBackwardControl: i, onBack: n })
                        : (0, s.jsxs)('div', {
                              className: (0, r.$)(O().root, t),
                              children: [
                                  i &&
                                      (0, s.jsx)(y.L, {
                                          withBackwardFallback: '/',
                                          className: (0, r.$)(O().navigation, { [O().navigation_desktop]: !k }),
                                          withForwardControl: !1,
                                          onBackwardClick: n,
                                      }),
                                  (0, s.jsxs)('div', {
                                      className: (0, r.$)(O().content, { [O().content_shrink]: !i }),
                                      children: [
                                          (0, s.jsx)(p.I, { className: O().icon, variant: 'attention', size: 'xxl' }),
                                          (0, s.jsx)(_.DZ, {
                                              className: (0, r.$)(O().title, O().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, s.jsx)(o.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, s.jsxs)(_.HL, {
                                              className: (0, r.$)(O().text, O().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, s.jsx)(o.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, s.jsx)(m.$, {
                                              onClick: N,
                                              className: O().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, s.jsxs)(_.HL, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, s.jsx)(o.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                S = (e) =>
                    (0, s.jsx)(u.a, {
                        pageId: l.AppScreen.ErrorScreen,
                        pageStyle: l.PageStyles.Fullscreen,
                        pagePlacement: l.PagePlacements.Fullscreen,
                        mainObjectType: l.DomainObjectType.NonApplicable,
                        mainObjectId: l.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, s.jsx)(j, { ...e }),
                    });
            S.displayName = 'SomethingWentWrong';
        },
        99839: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => s });
            let s = () => ({ year: 'numeric' });
        },
        99890: (e, t, i) => {
            'use strict';
            i.d(t, { C8: () => n, UC: () => a, dM: () => o, uV: () => l });
            var s = i(89916),
                r = i(66363);
            let n = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                a = (e) => (e.uid ? 'authorized' : 'no-uid'),
                o = (e) => {
                    if (!(e instanceof s.m5) || !(0, r.Nh)(e.cause)) return 'unexpected';
                    let t = ((e) => {
                        if (!(0, r.Nh)(e.cause)) return;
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
                2828, 9904, 8809, 1713, 4988, 4829, 1191, 8546, 7599, 4475, 6706, 4771, 2662, 6904, 2112, 987, 4261, 9347, 646, 8614, 8283, 4620, 5151, 2837, 4732, 9087,
                1598, 1928, 943, 9124, 900, 9934, 2470, 7670, 4441, 6374, 2088, 8979, 763, 2670, 7358,
            ],
            () => e((e.s = 70638)),
        ),
            (_N_E = e.O()));
    },
]);

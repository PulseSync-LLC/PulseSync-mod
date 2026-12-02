(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6902],
    {
        3681: (e, i, t) => {
            Promise.resolve().then(t.bind(t, 9133));
        },
        6322: (e, i, t) => {
            'use strict';
            t.d(i, { l: () => r });
            var a = t(88800),
                s = t(15077),
                l = t(33719);
            let r = (e) => {
                let { playlist: i, closeToast: t } = e;
                return (0, a.jsx)(l.k, {
                    closeToast: t,
                    entityVariant: s.c.PLAYLIST,
                    entityUrl: i.url,
                    coverUri: i.coverUri,
                    entityTitle: i.title,
                    isPinned: i.isPinned,
                    radius: 's',
                });
            };
        },
        9133: (e, i, t) => {
            'use strict';
            (t.r(i), t.d(i, { default: () => q }));
            var a = t(88800),
                s = t(53548),
                l = t(58390),
                r = t(65724),
                n = t(84961),
                o = t(50987),
                c = t(7356),
                d = t(65338),
                u = t(19996),
                m = t(66719),
                v = t(29504),
                k = t(99279),
                A = t(74929),
                p = t(21256),
                S = t(69630),
                C = t(80715),
                _ = t(86535),
                h = t(98427),
                L = t(46422),
                T = t(44230),
                x = t(37670),
                b = t(34961),
                y = t(53892),
                I = t(47934),
                g = t(93317),
                P = t(30144),
                j = t(72288),
                R = t(324),
                f = t(46511),
                N = t(13012),
                O = t(57297),
                U = t(2218),
                B = t(77863),
                E = t(45383),
                w = t(40883);
            async function D(e, i) {
                let { locale: t, fullUrl: a, url: s, tld: l, host: r } = i,
                    n = await (0, f.W)(t),
                    o = e.title.fullTitle,
                    c = n({ id: 'metadata.genre-title' }, { genreTitle: o }),
                    d = 'artists' in e ? e.artists : void 0,
                    u = (0, w.f)({ genreTitle: o, artists: d, messageFormatter: n }),
                    m = new URL(''.concat('', '/meta/og-image.png'), 'https://'.concat(r)).href;
                return {
                    title: c,
                    description: u,
                    openGraph: (0, O.i)({
                        ogTitle: (0, N.N)(o),
                        ogDescription: u,
                        fullUrl: null != a ? a : '',
                        locale: t,
                        siteName: n({ id: 'metadata.yandex-music' }),
                        ogImage: m,
                    }),
                    twitter: (0, U.H)({ cardType: B.W.APP, title: c, url: null != s ? s : '', appName: n({ id: 'metadata.yandex-music' }) }),
                    appLinks: (0, R.X)({
                        additional: { tld: l, url: null != s ? s : '', fullUrl: null != a ? a : '', host: r },
                        appName: n({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, E.S)('/genre/:metatagId', i.tld, { params: { metatagId: e.id } }),
                };
            }
            var z = t(70278),
                M = t(59918),
                F = t(68495),
                K = t(75021),
                H = t.n(K);
            let Y = (0, n.PA)((e) => {
                let { metatagId: i, preloadedMeta: t } = e,
                    n = (0, b.s)(y.n.GENRE),
                    { formatMessage: R } = (0, o.A)(),
                    { contentScrollRef: f, setContentScrollRef: N } = (0, T.g)(),
                    O = (0, L.W)();
                return (n.isNotFound && (0, l.notFound)(),
                (0, s.useEffect)(
                    () => () => {
                        n.reset();
                    },
                    [n],
                ),
                (0, x.J)(n.isResolved),
                ((e) => {
                    let { fullscreenVideoPlayer: i } = (0, j.g)(),
                        t = null == e ? void 0 : e.fullTitle,
                        a = null == e ? void 0 : e.isResolved,
                        l = null == e ? void 0 : e.isRejected,
                        r = (0, s.useCallback)(
                            (i) =>
                                l
                                    ? {}
                                    : e && a && t
                                      ? D(
                                            ((e) => ({
                                                id: '',
                                                title: { title: '', fullTitle: e.fullTitle || '' },
                                                liked: !1,
                                                tracks: [],
                                                artists: e.artists.map(M.N),
                                                composers: [],
                                                albums: e.albums.map(z.f),
                                                playlists: e.playlists.map(F.J),
                                            }))(e),
                                            i,
                                        )
                                      : void 0,
                            [e, t, a, l],
                        );
                    (0, P.C)(i.modal.isOpened ? null : r);
                })(n),
                i && n.isNeededToLoad && (0, s.use)(n.getData({ id: i, preloadedMeta: t })),
                n.isRejected && !n.isNotFound)
                    ? (0, a.jsx)(k.SomethingWentWrong, {})
                    : (0, a.jsx)(d.a, {
                          shouldTrackIncomingDeeplink: !0,
                          pageId: c.AppScreen.Genre,
                          pageIdForFrom: h.b.GENRE,
                          children: (0, a.jsxs)(S.h, {
                              scrollElement: f,
                              outerTitle: n.fullTitle,
                              children: [
                                  (0, a.jsx)(g.Y, {
                                      variant: g.V.TEXT,
                                      withForwardControl: !1,
                                      withBackwardControl: O.canBack,
                                      children: (0, a.jsx)(v.DZ, { variant: 'h2', weight: 'bold', size: 'xl', lineClamp: 1, children: n.fullTitle }),
                                  }),
                                  (0, a.jsx)(m.N, {
                                      className: H().root,
                                      containerClassName: H().content,
                                      ref: N,
                                      children: (0, a.jsxs)('div', {
                                          className: H().carouselBlocks,
                                          children: [
                                              n.hasPlaylists &&
                                                  (0, a.jsx)(u.F, {
                                                      blockId: _.h.PLAYLISTS_CAROUSEL,
                                                      blockType: _.h.PLAYLISTS_CAROUSEL,
                                                      blockPosX: 1,
                                                      blockPosY: 1,
                                                      blockIdForFrom: _.h.PLAYLISTS_CAROUSEL,
                                                      objectsCount: n.playlists.length,
                                                      children: (0, a.jsx)(C.E, {
                                                          isShimmerVisible: n.isLoading,
                                                          isShimmerActive: !0,
                                                          headerClassName: (0, r.$)(H().carouselBlockHeader, H().carouselBlock),
                                                          containerClassName: H().carouselBlock,
                                                          playlists: n.playlists,
                                                          title: R({ id: 'entity-names.popular-playlists' }),
                                                          viewAllActionLink: '/genre/'.concat(n.id, '/playlists'),
                                                      }),
                                                  }),
                                              n.hasAlbums &&
                                                  (0, a.jsx)(u.F, {
                                                      blockId: _.h.ALBUMS_CAROUSEL,
                                                      blockType: _.h.ALBUMS_CAROUSEL,
                                                      blockPosX: 1,
                                                      blockPosY: 2,
                                                      blockIdForFrom: _.h.ALBUMS_CAROUSEL,
                                                      objectsCount: n.albums.length,
                                                      children: (0, a.jsx)(A.p, {
                                                          isShimmerVisible: n.isLoading,
                                                          isShimmerActive: !0,
                                                          headerClassName: (0, r.$)(H().carouselBlockHeader, H().carouselBlock),
                                                          containerClassName: H().carouselBlock,
                                                          albums: n.albums,
                                                          title: R({ id: 'entity-names.new-albums' }),
                                                          viewAllActionLink: '/genre/'.concat(n.id, '/albums'),
                                                      }),
                                                  }),
                                              n.hasArtists &&
                                                  (0, a.jsx)(u.F, {
                                                      blockId: _.h.ARTISTS_CAROUSEL,
                                                      blockType: _.h.ARTISTS_CAROUSEL,
                                                      blockPosX: 1,
                                                      blockPosY: 3,
                                                      blockIdForFrom: _.h.ARTISTS_CAROUSEL,
                                                      objectsCount: n.artists.length,
                                                      children: (0, a.jsx)(I.O, {
                                                          isShimmerVisible: n.isLoading,
                                                          isShimmerActive: !0,
                                                          isShimmerCentered: !0,
                                                          isShimmerRounded: !0,
                                                          headerClassName: (0, r.$)(H().carouselBlockHeader, H().carouselBlock),
                                                          containerClassName: H().carouselBlock,
                                                          title: R({ id: 'entity-names.popular-artists' }),
                                                          viewAllActionLink: '/genre/'.concat(n.id, '/artists'),
                                                          children: n.artists.map((e) => (0, a.jsx)(p.a, { artist: e, contentLinesCount: 3 }, e.id)),
                                                      }),
                                                  }),
                                          ],
                                      }),
                                  }),
                              ],
                          }),
                      });
            });
            var V = t(19994);
            let W = () => {
                    let { formatMessage: e } = (0, o.A)(),
                        { contentScrollRef: i, setContentScrollRef: t } = (0, T.g)(),
                        s = (0, L.W)();
                    return (0, a.jsxs)(S.h, {
                        scrollElement: i,
                        children: [
                            (0, a.jsx)(g.Y, {
                                variant: g.V.TEXT,
                                withForwardControl: !1,
                                withBackwardControl: s.canBack,
                                children: (0, a.jsx)(V.W, { className: H().shimmerTitle, radius: 'l' }),
                            }),
                            (0, a.jsx)(m.N, {
                                className: H().root,
                                containerClassName: H().content,
                                ref: t,
                                children: (0, a.jsxs)('div', {
                                    className: H().carouselBlocks,
                                    children: [
                                        (0, a.jsx)(C.E, {
                                            isShimmerVisible: !0,
                                            isShimmerActive: !0,
                                            headerClassName: (0, r.$)(H().carouselBlockHeader, H().carouselBlock),
                                            containerClassName: H().carouselBlock,
                                            title: e({ id: 'entity-names.popular-playlists' }),
                                        }),
                                        (0, a.jsx)(A.p, {
                                            isShimmerVisible: !0,
                                            isShimmerActive: !0,
                                            headerClassName: (0, r.$)(H().carouselBlockHeader, H().carouselBlock),
                                            containerClassName: H().carouselBlock,
                                            title: e({ id: 'entity-names.new-albums' }),
                                        }),
                                        (0, a.jsx)(I.O, {
                                            isShimmerVisible: !0,
                                            isShimmerActive: !0,
                                            isShimmerCentered: !0,
                                            isShimmerRounded: !0,
                                            headerClassName: (0, r.$)(H().carouselBlockHeader, H().carouselBlock),
                                            containerClassName: H().carouselBlock,
                                            title: e({ id: 'entity-names.popular-artists' }),
                                        }),
                                    ],
                                }),
                            }),
                        ],
                    });
                },
                q = () => {
                    let e = (0, l.useSearchParams)().get('metatagId');
                    return (e || (0, l.notFound)(), (0, a.jsx)(s.Suspense, { fallback: (0, a.jsx)(W, {}), children: (0, a.jsx)(Y, { metatagId: e }) }));
                };
        },
        17657: (e) => {
            e.exports = {
                root: 'PlaylistCard_root__i3pR4',
                srTitleLink: 'PlaylistCard_srTitleLink__Gg2Dy',
                controls: 'PlaylistCard_controls__Ej8Rz',
                cover: 'PlaylistCard_cover__tpK5L',
                coverBlock: 'PlaylistCard_coverBlock__1slsN',
                image: 'PlaylistCard_image__Li6oy',
                titleLink: 'PlaylistCard_titleLink__H8qEc',
                artists: 'PlaylistCard_artists__HtVIF',
                artistLink: 'PlaylistCard_artistLink__jx3KB',
                playButton: 'PlaylistCard_playButton__eaduk',
                likeButton: 'PlaylistCard_likeButton__RYXJz',
                menuButton: 'PlaylistCard_menuButton__jFcWr',
                pinButton: 'PlaylistCard_pinButton__jhWnL',
                trailerButton: 'PlaylistCard_trailerButton__Qjg_U',
                control: 'PlaylistCard_control__73YUq',
            };
        },
        19548: (e, i, t) => {
            'use strict';
            t.d(i, { W: () => o });
            var a = t(53548),
                s = t(92009),
                l = t(19025),
                r = t(67890),
                n = t(59886);
            let o = (0, s.n)({ event: 'LandingBlock.Loaded', kind: 'hook', requiredScopes: ['screen', 'block'] }, ({ enabled: e = !0 } = {}) => {
                let i = (0, a.useRef)(!1),
                    t = (0, r.N)(),
                    { hash: s } = (0, l.g)(),
                    o = (0, n.w)(),
                    c = (0, a.useMemo)(() => (o ? t.createBlockReporter(o.snapshot) : null), [t, o]);
                (0, a.useEffect)(() => {
                    e && o && c && !i.current && c.loaded({ objectsCount: o.snapshot.block.objectsCount, viewUuid: o.block.loadedSession.start() }) && (i.current = !0);
                }, [e, s, c, o]);
            });
        },
        19996: (e, i, t) => {
            'use strict';
            t.d(i, { F: () => d });
            var a = t(88800),
                s = t(53548),
                l = t(92009),
                r = t(62939),
                n = t(25356),
                o = t(67890);
            let c = (e, i, t) => {
                    let a = e.createBlockViewSession(),
                        s = !1;
                    return { claimLoadedSession: () => (s ? null : ((s = !0), a)), client: e, identity: i, loadedSession: a, screenSession: t };
                },
                d = (0, l.B)(
                    { kind: 'provider', requiredProps: ['blockId', 'blockType', 'blockPosX', 'blockPosY', 'objectsCount'], scope: 'block' },
                    ({ blockId: e, blockIdForFrom: i, blockPosX: t, blockPosY: l, blockType: d, children: u, objectsCount: m }) => {
                        let v = (0, o.N)(),
                            k = (0, s.useContext)(r.k)?.session,
                            A = [e, d, t, l].join(':'),
                            [p, S] = (0, s.useState)(() => c(v, A, k));
                        (p.client !== v || p.identity !== A || p.screenSession !== k) && S(c(v, A, k));
                        let C = (0, s.useMemo)(
                            () => ({
                                claimLoadedSession: p.claimLoadedSession,
                                loadedSession: p.loadedSession,
                                scope: { blockId: e, blockIdForFrom: i, blockPosX: t, blockPosY: l, blockType: d, objectsCount: m },
                            }),
                            [e, i, t, l, d, m, p.claimLoadedSession, p.loadedSession],
                        );
                        return (0, a.jsx)(n.p, { value: C, children: u });
                    },
                );
        },
        21256: (e, i, t) => {
            'use strict';
            t.d(i, { a: () => F });
            var a = t(88800),
                s = t(65724),
                l = t(84961),
                r = t(53548),
                n = t(50987),
                o = t(7356),
                c = t(45149),
                d = t(67618),
                u = t(4638),
                m = t(17392),
                v = t(18593),
                k = t(29993),
                A = t(79070),
                p = t(29832),
                S = t(52300),
                C = t(7555),
                _ = t(29504),
                h = t(91959),
                L = t(64207),
                T = t(77455),
                x = t(5407),
                b = t(57934),
                y = t(84384),
                I = t(4795),
                g = t(78940),
                P = t(55693),
                j = t(39079),
                R = t(72288),
                f = t(81877),
                N = t(49738),
                O = t(91292),
                U = t(56862),
                B = t(16704),
                E = t(56446),
                w = t(36207),
                D = t(43161),
                z = t(93434),
                M = t.n(z);
            let F = (0, l.PA)((e) => {
                let { artist: i, className: t, children: l, contentLinesCount: z, topTitleElement: F, bottomTitleElement: K } = e,
                    H = (0, c.D)(),
                    {
                        trailer: Y,
                        user: V,
                        paywall: { modal: W },
                    } = (0, R.g)(),
                    { from: q, utmLink: X } = (0, y.f)({ contextId: i.id, contextType: v.K.Artist }),
                    { formatMessage: G } = (0, n.A)(),
                    [$, J] = (0, r.useState)(!1),
                    [Z, Q] = (0, r.useState)(!1),
                    [ee, ei] = (0, r.useState)(!1),
                    { sendLikeSearchFeedback: et, sendNavigateSearchFeedback: ea, sendPlaySearchFeedback: es } = (0, P.z)(),
                    el = (0, d.S)(),
                    er = (0, u.g)(),
                    en = (0, L.K)(i),
                    eo = (0, T.A)(i),
                    { id: ec, name: ed, coverUri: eu, isLiked: em } = i,
                    ev = (0, g.Z)(i.url),
                    [ek, eA] = (0, r.useState)(!1),
                    ep = (0, b.F)(),
                    eS = (0, x.P)(),
                    eC = (0, k.c)((e) => {
                        if ((e.stopPropagation(), eS())) return void e.preventDefault();
                        (Y.openArtistTrailer(i.id), ep(o.DomainObjectType.Artist, i.id));
                    }),
                    e_ = (0, r.useMemo)(() => {
                        let e = G({ id: 'entity-names.artist-name' }, { artistName: ed }),
                            i = em ? G({ id: 'entity-names.has-your-like' }) : '';
                        return ''.concat(e, ' ').concat(i);
                    }, [ed, em, G]),
                    { isPlaying: eh, togglePlay: eL } = (0, j.D)({
                        playContextParams: { contextData: { type: v.K.Artist, meta: { id: Number(ec) }, from: q, utmLink: X }, loadContextMeta: !0 },
                    }),
                    eT = (0, h.S)({ artist: i, callback: ev }),
                    ex = (0, h.S)({ artist: i, callback: eL }),
                    eb = (0, k.c)((e) => {
                        (null == ea || ea(), el({ to: o.AppScreen.ArtistScreen }), eT(e));
                    }),
                    ey = (0, I.N)(),
                    eI = (0, k.c)(() => {
                        if (!eS()) {
                            if (ey) return void W.open();
                            ($ || eh || (J(!0), null == es || es()), ex(), eh || er());
                        }
                    }),
                    eg = (0, k.c)(() => {
                        (Z || em || (Q(!0), null == et || et()), en());
                    }),
                    eP = (0, k.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    ej = (0, k.c)((e) => {
                        (ei(e), eA(e));
                    }),
                    eR = (0, r.useMemo)(
                        () =>
                            (0, a.jsx)(
                                D.g,
                                {
                                    artist: i,
                                    onOpenChange: ej,
                                    open: ee,
                                    onClick: eP,
                                    className: (0, s.$)(M().menuButton, M().control),
                                    size: 's',
                                    icon: (0, a.jsx)(S.I, { size: 'xxs', variant: 'more' }),
                                    'data-test-id': m.Kq.artist.ARTIST_CONTEXT_MENU_BUTTON,
                                },
                                i.getKey('ArtistContextMenu'),
                            ),
                        [i, eP, ej, ee],
                    ),
                    ef = (0, r.useMemo)(() => {
                        var e;
                        if (null == i || null == (e = i.trailer) ? void 0 : e.isAvailable)
                            return (0, a.jsx)(
                                w.n,
                                {
                                    children: (0, a.jsx)(E.k, {
                                        className: (0, s.$)(M().trailerButton, M().control),
                                        radius: 'round',
                                        size: 's',
                                        iconSize: 'xxs',
                                        onClick: eC,
                                    }),
                                },
                                i.getKey('ArtistCardTrailerTooltip'),
                            );
                    }, [i, eC]),
                    eN = (0, r.useMemo)(
                        () =>
                            (0, a.jsx)(
                                U.O,
                                { onClick: eo, isPinned: i.isPinned, className: (0, s.$)(M().pinButton, M().control), withRipple: !1 },
                                i.getKey('PinButton'),
                            ),
                        [i, eo],
                    ),
                    eO = (0, A.L)(() => {
                        if (i.isAvailable)
                            return (0, a.jsx)(
                                p.hg,
                                {
                                    isVisible: ee || ek,
                                    className: M().controls,
                                    radius: 'round',
                                    playControl: (0, a.jsx)(
                                        B.D,
                                        {
                                            buttonVariant: 'default',
                                            withHover: !1,
                                            className: (0, s.$)(M().playButton, M().control),
                                            iconSize: 'xl',
                                            variant: 'filled',
                                            onClick: eI,
                                            isPlaying: eh,
                                            disabled: !i.isAvailableForPlaying,
                                        },
                                        i.getKey('PlayButton'),
                                    ),
                                    likeControl: (0, a.jsx)(
                                        N.c,
                                        {
                                            className: (0, s.$)(M().likeButton, M().control),
                                            isLiked: em,
                                            onClick: eg,
                                            variant: 'default',
                                            size: 's',
                                            iconSize: 'xxs',
                                            disabled: !V.isAuthorized,
                                        },
                                        i.getKey('LikeButton'),
                                    ),
                                    menuControl: eR,
                                    pinControl: eN,
                                    trailerControl: ef,
                                },
                                i.getKey('ArtistCardControls'),
                            );
                    }),
                    eU = (0, r.useMemo)(
                        () =>
                            (0, a.jsx)(C.t, {
                                className: M().cover,
                                radius: 'round',
                                withShadow: !0,
                                'data-test-id': m.Kq.artist.ARTIST_CARD,
                                children: (0, a.jsxs)('div', {
                                    className: M().coverBlock,
                                    onClick: eb,
                                    children: [
                                        (0, a.jsx)(f.B, {
                                            className: M().image,
                                            src: eu,
                                            size: 200,
                                            fit: 'cover',
                                            alt: e_,
                                            withAvatarReplace: !0,
                                            isAvailable: i.isAvailable,
                                            'aria-hidden': !0,
                                        }),
                                        eO,
                                    ],
                                }),
                            }),
                        [eb, eu, e_, i.isAvailable, eO],
                    );
                return (0, a.jsx)(p.MN, {
                    ref: H,
                    className: (0, s.$)(M().root, t),
                    textPosition: 'center',
                    'aria-label': e_,
                    title: (0, a.jsxs)(a.Fragment, {
                        children: [
                            F,
                            (0, a.jsx)(_.HL, {
                                variant: 'div',
                                type: 'entity',
                                size: 's',
                                weight: 'medium',
                                lineClamp: 2,
                                'aria-hidden': !0,
                                children: (0, a.jsx)(O.N, {
                                    className: M().titleLink,
                                    href: i.url,
                                    tabIndex: -1,
                                    'aria-label': e_,
                                    onClick: eb,
                                    'data-test-id': m.Kq.artist.ARTIST_TITLE,
                                    children: ed,
                                }),
                            }),
                            K,
                        ],
                    }),
                    srTitle: (0, a.jsx)(O.N, { className: M().srTitleLink, href: i.url, onClick: eb, children: e_ }),
                    contentLinesCount: z,
                    view: eU,
                    'data-test-id': m.Kq.artist.ARTIST_ITEM,
                    children: l,
                });
            });
        },
        23248: (e, i, t) => {
            'use strict';
            t.d(i, { B: () => c });
            var a = t(88800),
                s = t(53548),
                l = t(92009),
                r = t(25356),
                n = t(69952),
                o = t(67890);
            let c = (0, l.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: i, objectPosX: t, objectPosY: l, objectType: c }) => {
                    let d = (0, o.N)(),
                        u = (0, s.useContext)(r.p)?.loadedSession,
                        m = [c, i, t, l].join(':'),
                        [v, k] = (0, s.useState)(() => ({ client: d, identity: m, blockSession: u, viewSession: d.createBlockViewSession() }));
                    (v.client !== d || v.identity !== m || v.blockSession !== u) &&
                        k({ client: d, identity: m, blockSession: u, viewSession: d.createBlockViewSession() });
                    let A = (0, s.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: i, objectPosX: t, objectPosY: l, objectType: c }, viewSession: v.viewSession }),
                        [i, t, l, c, v.viewSession],
                    );
                    return (0, a.jsx)(n.l, { value: A, children: e });
                },
            );
        },
        24460: (e, i, t) => {
            'use strict';
            t.d(i, { A: () => m });
            var a = t(88800),
                s = t(96706),
                l = t(53548),
                r = t(50987),
                n = t(29595),
                o = t(74965),
                c = t(72288),
                d = t(66943),
                u = t(6322);
            let m = (e) => {
                let { user: i } = (0, c.g)(),
                    { notify: t } = (0, o.l)(),
                    { formatMessage: m } = (0, r.A)(),
                    [v, k] = (0, l.useState)(!1);
                return (0, l.useCallback)(async () => {
                    if (!i.isAuthorized) return void t((0, a.jsx)(d.h, { error: m({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: n.u.ERROR });
                    if (v) return;
                    let l = { ...(0, s.HO)(e), url: e.url, isPinned: !e.isPinned };
                    k(!0);
                    let r = await e.togglePin();
                    (k(!1),
                        r
                            ? t((0, a.jsx)(u.l, { playlist: l }), { containerId: n.u.INFO })
                            : t((0, a.jsx)(d.h, { error: m({ id: 'error-messages.error-during-action' }) }), { containerId: n.u.ERROR }));
                }, [i.isAuthorized, v, e, t, m]);
            };
        },
        29201: (e, i, t) => {
            'use strict';
            t.d(i, { H: () => s });
            var a = t(35396);
            let s = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                return e.map((e) => ((0, a.C)(e) ? e : void 0)).filter((e) => void 0 !== e);
            };
        },
        30832: (e, i, t) => {
            'use strict';
            t.d(i, { T: () => r });
            var a = t(88800),
                s = t(15077),
                l = t(42729);
            let r = (e) => {
                let { playlist: i, closeToast: t } = e;
                return (0, a.jsx)(l.O, {
                    entityVariant: s.c.PLAYLIST,
                    entityUrl: i.url,
                    collectionUrl: '/collection',
                    entityTitle: i.title,
                    isLiked: i.isLiked,
                    closeToast: t,
                    coverUri: i.coverUri,
                });
            };
        },
        35396: (e, i, t) => {
            'use strict';
            var a;
            (t.d(i, { C: () => l }),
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
                })(a || (a = {})));
            let s = new Set(Object.values(a)),
                l = (e) => 'string' == typeof e && s.has(e);
        },
        41911: (e, i, t) => {
            'use strict';
            // for PulseSync: BEGIN import the download icon for playlist menu actions

            var pulseSyncPlaylistDownloadIcons = t(52300);
            // for PulseSync: END import the download icon for playlist menu actions
            t.d(i, { B: () => Q });
            // for PulseSync WebHost: BEGIN imports for native addon context menu items
            var pulseSyncMenuJsx = t(88800),
                pulseSyncMenuItems = t(19934),
                pulseSyncMenuIcons = t(52300);
            // for PulseSync WebHost: END imports for native addon context menu items
            var a = t(88800),
                s = t(65724),
                l = t(84961),
                r = t(53548),
                n = t(50987),
                o = t(7356),
                c = t(45149),
                d = t(67618),
                u = t(4638),
                m = t(17392),
                v = t(18593),
                k = t(29993),
                A = t(79070),
                p = t(29832),
                S = t(52300),
                C = t(7555),
                _ = t(29504),
                h = t(13946),
                L = t(85902),
                T = t(24460),
                x = t(5407),
                b = t(57934),
                y = t(84384),
                I = t(4795),
                g = t(78940),
                P = t(55693),
                j = t(39079),
                R = t(72288),
                f = t(86298),
                N = t(81877),
                O = t(49738),
                U = t(91292),
                B = t(56862),
                E = t(16704),
                w = t(56446),
                D = t(36207),
                z = t(47513),
                M = t(19934),
                F = t(48749),
                K = t(22505),
                H = t(9618),
                Y = t(95210),
                V = t(46936),
                W = t(97956),
                q = t(93091),
                X = t(27817),
                G = t(15425);
            let $ = (0, l.PA)((e) => {
                var i;
                let { playlist: t, onOpenChange: s, open: l, ...r } = e,
                    { shouldShowBuySubscriptionModal: c, showBuySubscriptionModal: d } = (0, H.q)(),
                    {
                        experiments: u,
                        settings: { isMobile: v },
                        trailer: A,
                        user: p,
                    } = (0, R.g)(),
                    S = (0, L.K)(t),
                    C = (0, T.A)(t),
                    _ = (0, b.F)(),
                    { formatMessage: h } = (0, n.A)(),
                    y = (0, x.P)(),
                    I = u.checkExperiment(W.z.WebEditorsFeatures, 'on'),
                    g = (0, F.A)({ entityVariant: V.D.PLAYLIST, urlParams: { id: t.uid, kind: t.kind } });
                (0, Y.N)(l);
                let P = (0, k.c)(() => {
                    if (c) return void d();
                    y() || (A.openPlaylistTrailer(t.id), _(o.DomainObjectType.Playlist, t.id));
                });
                // for PulseSync WebHost: BEGIN playlist context and native addon menu item rendering
                let pulseSyncInjectPlaylistMenuItems = (items) =>
                    window.pulsesyncApi?.injectNativeSlotItems?.('playlistContextMenu', items, {
                        eventDetail: {
                            id: String(t.kind ?? t.id),
                            uuid: String(t.uuid ?? ''),
                            url: String(t.url ?? ''),
                            ...(t.title
                                ? {
                                      title: String(t.title),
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
                                        (activate(), s?.(!1));
                                    },
                                    children: label,
                                    'data-pulsesync-addon-menu-item': '',
                                },
                                key,
                            );
                        },
                    }) ?? items;
                // for PulseSync WebHost: END playlist context and native addon menu item rendering
                return (0, a.jsxs)(M.W1, {
                    title: t.title,
                    onOpenChange: s,
                    open: l,
                    offsetOptions: 10,
                    isMobile: v,
                    ariaLabel: h({ id: 'interface-actions.context-menu' }),
                    containerDataTestId: m.Kq.playlist.PLAYLIST_CONTEXT_MENU,
                    ...r,
                    // for PulseSync WebHost: BEGIN inject native addon items into the playlist context menu
                    children: pulseSyncInjectPlaylistMenuItems([
                        I && (0, a.jsx)(K.d, { entityVariant: V.D.PLAYLIST, adminUrl: t.isFavouritePlaylist ? void 0 : g }),
                        !v && (0, a.jsx)(X.L, { onClick: C, isPinned: t.isPinned }),
                        !t.isFavouritePlaylist && (0, a.jsx)(q.T, { onClick: S, isLiked: t.isLiked, disabled: !p.isAuthorized }),
                        // for PulseSync: BEGIN download-to-file action in the playlist context menu
                        (t.tracksCount ?? 1) > 0 &&
                            (0, a.jsx)(M.Dr, {
                                onClick: t.downloadToFile,
                                icon: (0, a.jsx)(pulseSyncPlaylistDownloadIcons.I, { variant: 'download', size: 'xxs' }),
                                children: 'Скачать в файл',
                            }),
                        // for PulseSync: END download-to-file action in the playlist context menu
                        (null == (i = t.trailer) ? void 0 : i.isAvailable) && (0, a.jsx)(G.N, { onClick: P, disabled: !t.isAvailable }),
                    ]),
                    // for PulseSync WebHost: END inject native addon items into the playlist context menu
                });
            });
            var J = t(17657),
                Z = t.n(J);
            let Q = (0, l.PA)((e) => {
                let { className: i, playlist: t, children: l, contentLinesCount: M, customDescription: F, onCoverMouseDown: K } = e,
                    H = (0, c.D)(),
                    {
                        trailer: Y,
                        user: V,
                        paywall: { modal: W },
                    } = (0, R.g)(),
                    { from: q, utmLink: X } = (0, y.f)({ contextId: t.uuid, contextType: v.K.Playlist }),
                    { formatMessage: G } = (0, n.A)(),
                    { sendLikeSearchFeedback: J, sendNavigateSearchFeedback: Q, sendPlaySearchFeedback: ee } = (0, P.z)(),
                    [ei, et] = (0, r.useState)(!1),
                    [ea, es] = (0, r.useState)(!1),
                    [el, er] = (0, r.useState)(!1),
                    en = (0, z.r)(t),
                    eo = (0, L.K)(t),
                    ec = (0, T.A)(t),
                    ed = (0, d.S)(),
                    eu = (0, u.g)(),
                    em = (0, g.Z)(t.url),
                    ev = (0, b.F)(),
                    ek = (0, x.P)(),
                    eA = (0, k.c)((e) => {
                        if ((e.stopPropagation(), ek())) return void e.preventDefault();
                        (Y.setUtmLink(X), Y.openPlaylistTrailer(t.id), ev(o.DomainObjectType.Playlist, t.id));
                    }),
                    [ep, eS] = (0, r.useState)(!1),
                    { isPlaying: eC, togglePlay: e_ } = (0, j.D)({
                        playContextParams: { contextData: { type: v.K.Playlist, meta: { id: t.id, uuid: t.uuid }, from: q, utmLink: X }, loadContextMeta: !0 },
                    }),
                    eh = (0, k.c)(() => {
                        (ed({ to: o.AppScreen.PlaylistScreen }), null == Q || Q());
                    }),
                    eL = (0, k.c)((e) => {
                        (eh(), em(e));
                    }),
                    eT = (0, I.N)(),
                    ex = (0, k.c)(() => {
                        if (!ek()) {
                            if (eT) return void W.open();
                            (ei || eC || (et(!0), null == ee || ee()), e_(), eC || eu());
                        }
                    }),
                    eb = (0, k.c)(() => {
                        (ea || t.isLiked || (es(!0), null == J || J()), eo());
                    }),
                    ey = (0, k.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    eI = (0, k.c)((e) => {
                        (er(e), eS(e));
                    }),
                    eg = (0, r.useMemo)(() => {
                        var e;
                        return F
                            ? (0, a.jsx)(_.HL, { variant: 'span', type: 'entity', size: 's', weight: 'medium', lineClamp: 2, children: F }, t.getKey('description'))
                            : (null == (e = t.artists) ? void 0 : e.length)
                              ? (0, a.jsx)(
                                    h.i,
                                    { className: Z().artists, artists: t.artists, lineClamp: 1, linkClassName: Z().artistLink, captionSize: 's' },
                                    t.getKey('description'),
                                )
                              : void 0;
                    }, [F, t]),
                    eP = (0, A.L)(() => {
                        if (!t.isFavouritePlaylist)
                            return (0, a.jsx)(
                                O.c,
                                {
                                    className: (0, s.$)(Z().likeButton, Z().control),
                                    isLiked: t.isLiked,
                                    onClick: eb,
                                    variant: 'default',
                                    size: 's',
                                    iconSize: 'xxs',
                                    disabled: !V.isAuthorized,
                                },
                                t.getKey('LikeButton'),
                            );
                    }),
                    ej = (0, r.useMemo)(() => {
                        var e;
                        if (null == t || null == (e = t.trailer) ? void 0 : e.isAvailable)
                            return (0, a.jsx)(
                                D.n,
                                {
                                    children: (0, a.jsx)(
                                        w.k,
                                        { className: (0, s.$)(Z().trailerButton, Z().control), radius: 'round', size: 's', iconSize: 'xxs', onClick: eA },
                                        t.getKey('TrailerButton'),
                                    ),
                                },
                                t.getKey('PlaylilstCardTrailerTooltip'),
                            );
                    }, [eA, t]),
                    eR = (0, r.useMemo)(
                        () => (0, a.jsx)(B.O, { onClick: ec, isPinned: t.isPinned, className: (0, s.$)(Z().pinButton, Z().control), withRipple: !1 }, t.getKey('PinButton')),
                        [ec, t],
                    ),
                    ef = (0, r.useMemo)(
                        () =>
                            (0, a.jsx)(C.t, {
                                className: Z().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': m.Kq.playlist.PLAYLIST_CARD,
                                children: (0, a.jsxs)('div', {
                                    className: Z().coverBlock,
                                    onClick: eL,
                                    onMouseDown: K,
                                    children: [
                                        (0, a.jsx)(N.B, {
                                            className: Z().image,
                                            src: t.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: en,
                                            withAvatarReplace: !0,
                                            'aria-hidden': !0,
                                        }),
                                        (0, a.jsx)(p.hg, {
                                            isVisible: el || ep,
                                            className: Z().controls,
                                            playControl: (0, a.jsx)(
                                                E.D,
                                                {
                                                    className: (0, s.$)(Z().playButton, Z().control),
                                                    buttonVariant: 'default',
                                                    withHover: !1,
                                                    iconSize: 'xl',
                                                    variant: 'filled',
                                                    onClick: ex,
                                                    isPlaying: eC,
                                                    disabled: !t.isAvailable,
                                                },
                                                t.getKey('PlayButton'),
                                            ),
                                            likeControl: eP,
                                            menuControl: (0, a.jsx)(
                                                $,
                                                {
                                                    playlist: t,
                                                    onOpenChange: eI,
                                                    open: el,
                                                    onClick: ey,
                                                    className: (0, s.$)(Z().menuButton, Z().control),
                                                    icon: (0, a.jsx)(S.I, { size: 'xxs', variant: 'more' }),
                                                    size: 's',
                                                    'data-test-id': m.Kq.playlist.PLAYLIST_CONTEXT_MENU_BUTTON,
                                                },
                                                t.getKey('PlaylistContextMenu'),
                                            ),
                                            pinControl: eR,
                                            trailerControl: ej,
                                        }),
                                    ],
                                }),
                            }),
                        [eL, K, t, en, el, ep, ex, eC, eP, eI, ey, eR, ej],
                    ),
                    eN = !!t.actualLikesCount && !t.isLikesCountHidden;
                return (0, a.jsxs)(p.MN, {
                    ref: H,
                    'aria-label': en,
                    className: (0, s.$)(Z().root, i),
                    title: (0, a.jsx)(_.HL, {
                        variant: 'div',
                        type: 'entity',
                        size: 's',
                        weight: 'medium',
                        lineClamp: 2,
                        'aria-hidden': !0,
                        'data-test-id': m.Kq.playlist.PLAYLIST_TITLE,
                        children: (0, a.jsx)(U.N, { className: Z().titleLink, href: t.url, tabIndex: -1, onClick: eh, children: t.title }),
                    }),
                    srTitle: (0, a.jsx)(U.N, { className: Z().srTitleLink, href: t.url, onClick: eh, children: t.title }),
                    contentLinesCount: M,
                    view: ef,
                    description: eg,
                    'data-test-id': m.Kq.playlist.PLAYLIST_ITEM,
                    children: [
                        eN &&
                            (0, a.jsx)(f.x, {
                                ariaLabel: G({ id: 'entity-names.likes-counter' }, { counter: t.actualLikesCount }),
                                likesCount: t.actualLikesCount,
                                isLiked: t.isLiked,
                                handleLikeClick: eo,
                            }),
                        l,
                    ],
                });
            });
        },
        43161: (e, i, t) => {
            'use strict';
            t.d(i, { g: () => J });
            var a = t(88800),
                s = t(84961),
                l = t(50987),
                r = t(7356),
                n = t(17392),
                o = t(18593),
                c = t(29993),
                d = t(52300),
                u = t(19934),
                m = t(96706),
                v = t(53548),
                k = t(79390),
                A = t(29595),
                p = t(74965),
                S = t(72288),
                C = t(66943),
                _ = t(7555),
                h = t(73170),
                L = t(29504),
                T = t(59304),
                x = t(81877),
                b = t(85074),
                y = t.n(b);
            let I = (e) => {
                let { coverUri: i, title: t, isDisliked: s, closeToast: r } = e,
                    { formatMessage: n } = (0, l.A)(),
                    o = n(s ? { id: 'notifications-info.artist-unavailable-in-recommendations' } : { id: 'notifications-info.artist-available-in-recommendations' });
                return (0, a.jsx)(T.$, {
                    closeToast: r,
                    message: (0, a.jsxs)('div', {
                        className: y().message,
                        children: [
                            (0, a.jsx)(h.q, { children: (0, a.jsx)('p', { role: 'alert', 'aria-label': o }) }),
                            (0, a.jsx)(_.t, {
                                className: y().cover,
                                radius: 'round',
                                children: (0, a.jsx)(x.B, { className: y().image, src: i, alt: t, size: 100, fit: 'cover', withAvatarReplace: !0 }),
                            }),
                            (0, a.jsx)(L.HL, { className: y().text, variant: 'div', type: 'controls', size: 'm', 'aria-hidden': !0, children: o }),
                        ],
                    }),
                });
            };
            var g = t(64207),
                P = t(77455),
                j = t(48749),
                R = t(22505),
                f = t(5407),
                N = t(64284),
                O = t(98427),
                U = t(57934),
                B = t(84384),
                E = t(9618),
                w = t(95210),
                D = t(47964),
                z = t(46936),
                M = t(97956),
                F = t(98953),
                K = t(32721),
                H = t(18130),
                Y = t(56117),
                V = t(93091),
                W = t(27817),
                q = t(74064),
                X = t(15425),
                G = t(81066),
                $ = t(64546);
            let J = (0, s.PA)((e) => {
                var i, t, s;
                let { artist: _, onOpenChange: h, open: L, ...T } = e,
                    { shouldShowBuySubscriptionModal: x, showBuySubscriptionModal: b } = (0, E.q)(),
                    {
                        settings: { isMobile: y },
                        modals: { artistAboutModal: J },
                        trailer: Z,
                        user: Q,
                        experiments: ee,
                    } = (0, S.g)(),
                    ei = (0, P.A)(_),
                    et = (0, g.K)(_),
                    ea = ((e) => {
                        let { user: i } = (0, S.g)(),
                            { notify: t } = (0, p.l)(),
                            [s, r] = (0, v.useState)(!1),
                            { formatMessage: n } = (0, l.A)();
                        return (0, c.c)(async () => {
                            if (!e) return;
                            if (!i.isAuthorized)
                                return void t((0, a.jsx)(C.h, { error: n({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: A.u.ERROR });
                            if (s) return;
                            let l = { ...(0, m.HO)(e), isDisliked: !e.isDisliked };
                            r(!0);
                            let o = await e.toggleDislike();
                            (r(!1),
                                o === k.f.OK
                                    ? t((0, a.jsx)(I, { coverUri: l.coverUri, title: l.name, isDisliked: l.isDisliked }), { containerId: A.u.INFO })
                                    : t((0, a.jsx)(C.h, { error: n({ id: 'error-messages.error-during-action' }) }), { containerId: A.u.ERROR }));
                        });
                    })(_),
                    es = (0, U.F)(),
                    el = ''.concat(N.U.ARTIST, '-').concat(null == _ ? void 0 : _.id),
                    { formatMessage: er } = (0, l.A)(),
                    { utmLink: en } = (0, B.f)({ blockId: N.U.ARTIST, contextType: o.K.Artist, contextId: null == _ ? void 0 : _.id }),
                    { shareLink: eo, pathname: ec } = (0, H.b)('/artist/:artistId', { params: { artistId: null != (t = null == _ ? void 0 : _.id) ? t : '' } }),
                    ed = (0, j.A)({ entityVariant: z.D.ARTIST, urlParams: { id: null == _ ? void 0 : _.id } }),
                    { isPlaying: eu, togglePlay: em } = (0, D.B)({
                        seeds: null != (s = null == _ ? void 0 : _.seeds) ? s : [],
                        pageIdForFrom: O.b.RADIO,
                        blockIdForFrom: el,
                        parentContextId: null == _ ? void 0 : _.id,
                    }),
                    ev = (0, f.P)(),
                    ek = er((null == _ ? void 0 : _.isComposer) ? { id: 'artist.about-composer' } : { id: 'artist.about-artist' }),
                    eA = (0, c.c)(() => {
                        if (x && Q.isAuthorized) return void b();
                        eu || em();
                    }),
                    ep = (0, c.c)(() => {
                        if (!ev()) {
                            if (x) return void b();
                            (null == _ ? void 0 : _.id) && (Z.setUtmLink(en), Z.openArtistTrailer(_.id), es(r.DomainObjectType.Artist, _.id));
                        }
                    }),
                    eS = (0, c.c)(() => {
                        J.open(null == _ ? void 0 : _.id);
                    });
                (0, w.N)(L);
                let eC = { variant: F.Y.ARTIST, id: null == _ ? void 0 : _.id, title: null == _ ? void 0 : _.name, path: ec },
                    e_ = ee.checkExperiment(M.z.WebEditorsFeatures, 'on'),
                    eh = null == _ || null == (i = _.trailer) ? void 0 : i.isAvailable,
                    eL = ee.checkExperiment(M.z.WebNextArtistInfo, 'on'),
                    eT = !ee.checkExperiment(M.z.WebNextProductWithoutRecommendation, 'on');
                return (0, a.jsxs)(u.W1, {
                    isMobile: y,
                    offsetOptions: 10,
                    open: L,
                    onOpenChange: h,
                    ariaLabel: er({ id: 'interface-actions.context-menu' }),
                    containerDataTestId: n.Kq.artist.ARTIST_CONTEXT_MENU,
                    ...T,
                    children: [
                        e_ && (0, a.jsx)($.WithOffline, { fallback: (0, a.jsx)(R.d, { entityVariant: z.D.ARTIST, adminUrl: ed }) }),
                        !y && (0, a.jsx)($.WithOffline, { fallback: (0, a.jsx)(W.L, { onClick: ei, isPinned: null == _ ? void 0 : _.isPinned }) }),
                        (0, a.jsx)($.WithOffline, {
                            fallback: (0, a.jsx)(V.T, {
                                onClick: et,
                                isLiked: null == _ ? void 0 : _.isLiked,
                                disabled: !Q.isAuthorized || !(null == _ ? void 0 : _.isAvailable),
                            }),
                        }),
                        eh && (0, a.jsx)($.WithOffline, { fallback: (0, a.jsx)(X.N, { onClick: ep }) }),
                        eT &&
                            (0, a.jsx)($.WithOffline, {
                                fallback: (0, a.jsx)(G.C, { onClick: eA, disabled: !(null == _ ? void 0 : _.isAvailable), variant: K.I.ARTIST, onOpenMenuChange: h }),
                            }),
                        (0, a.jsx)(q.H, { disabled: !_, shareLink: eo, entityMeta: eC }),
                        eL &&
                            (0, a.jsx)($.WithOffline, {
                                fallback: (0, a.jsx)(u.Dr, {
                                    onClick: eS,
                                    icon: (0, a.jsx)(d.I, { variant: 'info', size: 'xxs' }),
                                    'data-test-id': n.Kq.artist.ARTIST_CONTEXT_MENU_ABOUT_ARTIST_BUTTON,
                                    children: ek,
                                }),
                            }),
                        (0, a.jsx)($.WithOffline, {
                            fallback: (0, a.jsx)(Y.D, { onClick: ea, isDisliked: null == _ ? void 0 : _.isDisliked, disabled: !(null == _ ? void 0 : _.isAvailable) }),
                        }),
                    ],
                });
            });
        },
        47513: (e, i, t) => {
            'use strict';
            t.d(i, { r: () => l });
            var a = t(53548),
                s = t(50987);
            let l = (e) => {
                let { formatMessage: i } = (0, s.A)();
                return (0, a.useMemo)(() => {
                    let t = '';
                    e.isLiked && !e.actualLikesCount
                        ? (t = i({ id: 'entity-names.has-your-like' }))
                        : 'number' == typeof e.actualLikesCount &&
                          (t =
                              e.actualLikesCount > 0
                                  ? i({ id: 'entity-names.likes-counter' }, { counter: e.actualLikesCount })
                                  : i({ id: 'entity-names.likes-counter-empty' }));
                    let a = i({ id: 'entity-names.playlist-name' }, { playlistName: e.title });
                    return ''.concat(a, ' ').concat(t);
                }, [i, e]);
            };
        },
        54243: (e, i, t) => {
            'use strict';
            t.d(i, { T: () => n });
            var a = t(88800),
                s = t(4370),
                l = t(15077),
                r = t(42729);
            let n = (e) => {
                let { artist: i, closeToast: t } = e;
                return (0, a.jsx)(r.O, {
                    closeToast: t,
                    entityVariant: l.c.ARTIST,
                    entityUrl: i.url,
                    collectionUrl: s.Z.collectionArtists.href,
                    coverUri: i.coverUri,
                    entityTitle: i.name,
                    isLiked: i.isLiked,
                });
            };
        },
        56117: (e, i, t) => {
            'use strict';
            t.d(i, { D: () => d });
            var a = t(88800),
                s = t(84961),
                l = t(74648),
                r = t(17392),
                n = t(52300),
                o = t(19934),
                c = t(72288);
            let d = (0, s.PA)((e) => {
                let { isDisliked: i, onClick: t, disabled: s, className: d } = e,
                    { user: u } = (0, c.g)();
                return (0, a.jsx)(o.Dr, {
                    onClick: t,
                    className: d,
                    icon: (0, a.jsx)(n.I, { variant: i ? 'disliked' : 'dislike', size: 'xxs' }),
                    role: 'menuitemcheckbox',
                    'aria-checked': i,
                    disabled: s || !u.isAuthorized,
                    'data-test-id': r.S7.CONTEXT_MENU_DISLIKE_BUTTON,
                    children: (0, a.jsx)(l.A, { id: 'interface-actions.do-not-like' }),
                });
            });
        },
        59918: (e, i, t) => {
            'use strict';
            t.d(i, { N: () => l });
            var a = t(27169),
                s = t(29201);
            let l = (e) => {
                var i, t, l, r, n;
                return e
                    ? {
                          id: e.id,
                          decomposed:
                              (null == (i = e.decomposed)
                                  ? void 0
                                  : i.map((e) => {
                                        var i;
                                        return {
                                            id: e.id,
                                            name: e.name,
                                            various: e.various || !1,
                                            composer: e.isComposer || !1,
                                            item: e.separator,
                                            available: null == (i = e.isAvailable) || i,
                                            disclaimers: (0, s.H)(e.disclaimers),
                                        };
                                    })) || [],
                          name: e.name,
                          cover: { uri: e.coverUri || '', type: a.Q.PIC, prefix: '', custom: !1 },
                          ogImage: '',
                          derivedColors: { accent: '', average: e.averageColor || '', miniPlayer: '', waveText: '' },
                          available: e.isAvailable,
                          disclaimers: (0, s.H)(e.disclaimers),
                          counts: {
                              directAlbums: (null == (t = e.counts) ? void 0 : t.albums) || 0,
                              alsoAlbums: (null == (l = e.counts) ? void 0 : l.compilations) || 0,
                              tracks: (null == (r = e.counts) ? void 0 : r.tracks) || 0,
                              alsoTracks: 0,
                          },
                          trailer: { available: !!(null == (n = e.trailer) ? void 0 : n.isAvailable) },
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
        64207: (e, i, t) => {
            'use strict';
            t.d(i, { K: () => v });
            var a = t(88800),
                s = t(96706),
                l = t(53548),
                r = t(50987),
                n = t(79390),
                o = t(29595),
                c = t(74965),
                d = t(72288),
                u = t(66943),
                m = t(54243);
            let v = (e) => {
                let { user: i } = (0, d.g)(),
                    { notify: t } = (0, c.l)(),
                    [v, k] = (0, l.useState)(!1),
                    { formatMessage: A } = (0, r.A)();
                return (0, l.useCallback)(async () => {
                    if (!e) return;
                    if (!i.isAuthorized) return void t((0, a.jsx)(u.h, { error: A({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (v) return;
                    let l = { ...(0, s.HO)(e), isLiked: !e.isLiked };
                    k(!0);
                    let r = await e.toggleLike();
                    (k(!1),
                        r === n.f.OK
                            ? t((0, a.jsx)(m.T, { artist: l }), { containerId: o.u.INFO })
                            : t((0, a.jsx)(u.h, { error: A({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [e, i.isAuthorized, v, A, t]);
            };
        },
        64247: (e, i, t) => {
            'use strict';
            t.d(i, { l: () => r });
            var a = t(88800),
                s = t(15077),
                l = t(33719);
            let r = (e) => {
                let { artist: i, closeToast: t } = e;
                return (0, a.jsx)(l.k, {
                    closeToast: t,
                    entityVariant: s.c.ARTIST,
                    coverUri: i.coverUri,
                    entityUrl: i.url,
                    entityTitle: i.name,
                    isPinned: i.isPinned,
                    radius: 'round',
                });
            };
        },
        68495: (e, i, t) => {
            'use strict';
            t.d(i, { J: () => s });
            var a = t(27169);
            let s = (e) => {
                var i;
                return e
                    ? {
                          playlistUuid: e.uuid,
                          available: e.isAvailable,
                          uid: e.uid,
                          kind: e.kind,
                          title: e.title || '',
                          revision: e.revision || 0,
                          snapshot: 0,
                          trackCount: e.tracksCount || 0,
                          visibility: e.visibility || 'public',
                          collective: !1,
                          created: '',
                          modified: '',
                          isBanner: !1,
                          isPremiere: !1,
                          durationMs: 0,
                          cover: { uri: e.coverUri || '', type: a.Q.PIC, prefix: '', custom: !1 },
                          ogImage: e.coverUri || '',
                          tags: [],
                          likesCount: e.likesCount || 0,
                          generatedPlaylistType: e.generatedPlaylistType || '',
                          trailer: { available: !!(null == (i = e.trailer) ? void 0 : i.isAvailable) },
                      }
                    : {
                          playlistUuid: '',
                          available: !0,
                          uid: 0,
                          kind: 0,
                          title: '',
                          revision: 0,
                          snapshot: 0,
                          trackCount: 0,
                          visibility: 'public',
                          collective: !1,
                          created: '',
                          modified: '',
                          isBanner: !1,
                          isPremiere: !1,
                          durationMs: 0,
                          cover: { uri: '', type: a.Q.PIC, prefix: '', custom: !1 },
                          ogImage: '',
                          tags: [],
                          likesCount: 0,
                          generatedPlaylistType: '',
                          trailer: { available: !0 },
                      };
            };
        },
        70278: (e, i, t) => {
            'use strict';
            t.d(i, { f: () => s });
            var a = t(59918);
            let s = (e) => {
                var i;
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
                let t = (null == (i = e.artists) ? void 0 : i.map(a.N)) || [];
                return {
                    id: e.id,
                    title: e.title,
                    type: e.type,
                    coverUri: e.coverUri,
                    year: e.year,
                    version: e.version,
                    availableForOptions: e.availableForOptions || [],
                    availableForPremiumUsers: e.availableForPremiumUsers || !0,
                    artists: t,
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
        74929: (e, i, t) => {
            'use strict';
            t.d(i, { p: () => u });
            var a = t(88800),
                s = t(53548),
                l = t(7356),
                r = t(19548),
                n = t(23248),
                o = t(47934),
                c = t(10079);
            let d = (e) => {
                    let {
                        forwardRef: i,
                        isShimmerVisible: t,
                        isShimmerActive: s,
                        title: d,
                        description: u,
                        albums: m,
                        className: v,
                        containerClassName: k,
                        headerClassName: A,
                        viewAllActionLink: p,
                        headingRef: S,
                        headingVariant: C,
                        shouldSendAnalyticsOnLoaded: _,
                        ...h
                    } = e;
                    return (
                        (0, r.W)({ enabled: !!_ && !t }),
                        (0, a.jsx)(o.O, {
                            isShimmerVisible: t,
                            isShimmerActive: s,
                            className: v,
                            headerClassName: A,
                            containerClassName: k,
                            ref: i,
                            title: d,
                            description: u,
                            viewAllActionLink: p,
                            headingRef: S,
                            headingVariant: C,
                            ...h,
                            children:
                                null == m
                                    ? void 0
                                    : m.map((e, i) =>
                                          (0, a.jsx)(
                                              n.B,
                                              {
                                                  objectType: l.DomainObjectType.Album,
                                                  objectId: String(e.id),
                                                  objectPosX: i + 1,
                                                  objectPosY: 1,
                                                  children: (0, a.jsx)(c.a, {
                                                      album: e,
                                                      contentLinesCount: 3,
                                                      withAddition: !e.isNonMusic,
                                                      withLikesCount: e.isNonMusic,
                                                  }),
                                              },
                                              e.id,
                                          ),
                                      ),
                        })
                    );
                },
                u = (0, s.forwardRef)((e, i) => (0, a.jsx)(d, { forwardRef: i, ...e }));
        },
        75021: (e) => {
            e.exports = {
                root: 'GenrePage_root___kL_v',
                content: 'GenrePage_content__NRwAJ',
                shimmerTitle: 'GenrePage_shimmerTitle__hrgjK',
                carouselBlocks: 'GenrePage_carouselBlocks__kR63B',
                carouselBlock: 'GenrePage_carouselBlock__QCkpK',
                carouselBlockHeader: 'GenrePage_carouselBlockHeader__u12sn',
            };
        },
        77455: (e, i, t) => {
            'use strict';
            t.d(i, { A: () => m });
            var a = t(88800),
                s = t(96706),
                l = t(53548),
                r = t(50987),
                n = t(29595),
                o = t(74965),
                c = t(72288),
                d = t(66943),
                u = t(64247);
            let m = (e) => {
                let { user: i } = (0, c.g)(),
                    { notify: t } = (0, o.l)(),
                    { formatMessage: m } = (0, r.A)(),
                    [v, k] = (0, l.useState)(!1);
                return (0, l.useCallback)(async () => {
                    if (!e) return;
                    if (!i.isAuthorized) return void t((0, a.jsx)(d.h, { error: m({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: n.u.ERROR });
                    if (v) return;
                    let l = { ...(0, s.HO)(e), isPinned: !e.isPinned };
                    k(!0);
                    let r = await e.togglePin();
                    (k(!1),
                        r
                            ? t((0, a.jsx)(u.l, { artist: l }), { containerId: n.u.INFO })
                            : t((0, a.jsx)(d.h, { error: m({ id: 'error-messages.error-during-action' }) }), { containerId: n.u.ERROR }));
                }, [e, i.isAuthorized, v, m, t]);
            };
        },
        80715: (e, i, t) => {
            'use strict';
            t.d(i, { E: () => u });
            var a = t(88800),
                s = t(53548),
                l = t(7356),
                r = t(19548),
                n = t(23248),
                o = t(47934),
                c = t(41911);
            let d = (e) => {
                    let {
                        forwardRef: i,
                        isShimmerVisible: t,
                        isShimmerActive: s,
                        title: d,
                        description: u,
                        playlists: m,
                        containerClassName: v,
                        className: k,
                        headerClassName: A,
                        viewAllActionLink: p,
                        headingVariant: S,
                        shouldSendAnalyticsOnLoaded: C,
                        ..._
                    } = e;
                    return (
                        (0, r.W)({ enabled: !!C && !t }),
                        (0, a.jsx)(o.O, {
                            isShimmerVisible: t,
                            isShimmerActive: s,
                            className: k,
                            headerClassName: A,
                            containerClassName: v,
                            ref: i,
                            title: d,
                            description: u,
                            viewAllActionLink: p,
                            headingVariant: S,
                            ..._,
                            children:
                                null == m
                                    ? void 0
                                    : m.map((e, i) =>
                                          (0, a.jsx)(
                                              n.B,
                                              {
                                                  objectType: l.DomainObjectType.Playlist,
                                                  objectId: e.id,
                                                  objectPosX: i + 1,
                                                  objectPosY: 1,
                                                  children: (0, a.jsx)(c.B, { playlist: e, contentLinesCount: 3 }),
                                              },
                                              e.key,
                                          ),
                                      ),
                        })
                    );
                },
                u = (0, s.forwardRef)((e, i) => (0, a.jsx)(d, { forwardRef: i, ...e }));
        },
        85074: (e) => {
            e.exports = {
                message: 'NotificationDislike_message__RoxZH',
                text: 'NotificationDislike_text__fJHts',
                cover: 'NotificationDislike_cover__N5Oqu',
                image: 'NotificationDislike_image__jn4_4',
            };
        },
        85902: (e, i, t) => {
            'use strict';
            t.d(i, { K: () => v });
            var a = t(88800),
                s = t(96706),
                l = t(53548),
                r = t(50987),
                n = t(79390),
                o = t(29595),
                c = t(74965),
                d = t(72288),
                u = t(66943),
                m = t(30832);
            let v = (e) => {
                let { user: i } = (0, d.g)(),
                    { notify: t } = (0, c.l)(),
                    [v, k] = (0, l.useState)(!1),
                    { formatMessage: A } = (0, r.A)();
                return (0, l.useCallback)(async () => {
                    if (!i.isAuthorized) return void t((0, a.jsx)(u.h, { error: A({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (v) return;
                    let l = { ...(0, s.HO)(e), url: e.url, isLiked: !e.isLiked };
                    k(!0);
                    let r = await e.toggleLike();
                    (k(!1),
                        r === n.f.OK
                            ? t((0, a.jsx)(m.T, { playlist: l }), { containerId: o.u.INFO })
                            : t((0, a.jsx)(u.h, { error: A({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [i.isAuthorized, v, e, A, t]);
            };
        },
        86535: (e, i, t) => {
            'use strict';
            t.d(i, { h: () => s });
            var a = t(64284),
                s = (function (e) {
                    return (
                        (e[(e.RUP_MAIN_RADIO = ''.concat(a.U.RUP, '_').concat(a.U.MAIN, '-').concat(a.U.RADIO))] = 'RUP_MAIN_RADIO'),
                        (e[(e.DISCOGRAPHY_CAROUSEL = ''.concat(a.U.DISCOGRAPHY, '_').concat(a.U.CAROUSEL))] = 'DISCOGRAPHY_CAROUSEL'),
                        (e[(e.ALBUMS_CAROUSEL = ''.concat(a.U.ALBUMS, '_').concat(a.U.CAROUSEL))] = 'ALBUMS_CAROUSEL'),
                        (e[(e.COMPILATIONS_CAROUSEL = ''.concat(a.U.COMPILATIONS, '_').concat(a.U.CAROUSEL))] = 'COMPILATIONS_CAROUSEL'),
                        (e[(e.PLAYLISTS_CAROUSEL = ''.concat(a.U.PLAYLISTS, '_').concat(a.U.CAROUSEL))] = 'PLAYLISTS_CAROUSEL'),
                        (e[(e.ARTISTS_CAROUSEL = ''.concat(a.U.ARTISTS, '_').concat(a.U.CAROUSEL))] = 'ARTISTS_CAROUSEL'),
                        (e[(e.CLIPS_CAROUSEL = ''.concat(a.U.CLIPS, '_').concat(a.U.CAROUSEL))] = 'CLIPS_CAROUSEL'),
                        (e[(e.DISCOVERY_BLOCK = ''.concat(a.U.DISCOVERY, '_').concat(a.U.BLOCK))] = 'DISCOVERY_BLOCK'),
                        (e[(e.PLAYLISTS_SIMILAR = ''.concat(a.U.PLAYLISTS, '_').concat(a.U.SIMILAR))] = 'PLAYLISTS_SIMILAR'),
                        (e[(e.SEARCH_HISTORY = ''.concat(a.U.SEARCH, '_').concat(a.U.HISTORY))] = 'SEARCH_HISTORY'),
                        (e[(e.PLAYLISTS_SIMILAR_PLAYLIST = ''.concat(a.U.PLAYLISTS, '_').concat(a.U.SIMILAR, '_').concat(a.U.PLAYLIST))] = 'PLAYLISTS_SIMILAR_PLAYLIST'),
                        (e[(e.SEARCH_BEST_RESULTS = ''.concat(a.U.SEARCH, '_').concat(a.U.BEST_RESULTS))] = 'SEARCH_BEST_RESULTS'),
                        (e[(e.SEARCH_OPEN_BEST_RESULTS = ''.concat(a.U.SEARCH, '_').concat(a.U.OPEN_BEST_RESULTS))] = 'SEARCH_OPEN_BEST_RESULTS'),
                        e
                    );
                })({});
        },
        91959: (e, i, t) => {
            'use strict';
            t.d(i, { S: () => s });
            var a = t(58217);
            let s = (e) => {
                let { artist: i, callback: t, shouldHistoryBack: s } = e;
                return (0, a.l)({ entity: i, callback: t, modalBehavior: void 0 === s ? void 0 : { shouldHistoryBack: s }, preventDefaultWhenSafe: !0 });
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
    },
    (e) => {
        (e.O(
            0,
            [
                9904, 2828, 8809, 1713, 4988, 4829, 1191, 916, 6706, 4771, 4487, 2662, 6904, 2112, 987, 4261, 9347, 646, 8614, 8283, 4620, 2837, 9202, 5722, 4732, 9087,
                1598, 6719, 1928, 943, 9124, 900, 9934, 2470, 7670, 4441, 6374, 2088, 8979, 3300, 1352, 763, 2670, 7358,
            ],
            () => e((e.s = 3681)),
        ),
            (_N_E = e.O()));
    },
]);

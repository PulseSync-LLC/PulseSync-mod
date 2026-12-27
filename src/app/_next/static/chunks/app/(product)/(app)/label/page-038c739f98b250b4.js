(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9995],
    {
        2350: (e) => {
            e.exports = {
                root: 'CarouselBlock_root__aeOla',
                controls: 'CarouselBlock_controls__vsHCR',
                shimmerTitle: 'CarouselBlock_shimmerTitle__ZXIRx',
                item: 'CarouselBlock_item__DatZ2',
                important: 'CarouselBlock_important__AARmP',
            };
        },
        5699: (e, t, i) => {
            'use strict';
            (i.r(t), i.d(t, { default: () => q }));
            var a = i(88800),
                r = i(53548),
                s = i(58390),
                l = i(65724),
                n = i(84961),
                o = i(50987),
                c = i(74648),
                d = i(80822),
                _ = i(37848),
                u = i(31266),
                m = i(94394),
                h = i(17392),
                x = i(18755),
                A = i(31006),
                C = i(19696),
                T = i(72113),
                S = i(24767),
                k = i(33169),
                v = i(14847),
                b = i(74929),
                g = i(21256),
                L = i(69630),
                j = i(86535),
                p = i(98427),
                R = i(44230),
                f = i(37670),
                N = i(29595),
                I = i(74965),
                O = i(34961),
                E = i(53892),
                P = i(72288),
                B = i(98953),
                U = i(18130),
                y = i(66943),
                w = i(47934),
                H = i(49343),
                D = i(98904),
                z = i(60266),
                W = i(93317),
                M = i(64709),
                F = i(24378),
                K = i.n(F);
            let Y = (0, n.PA)((e) => {
                var t, i, n, F, Y, V;
                let { labelId: $, preloadedLabel: X } = e,
                    q = (0, O.s)(E.n.LABEL),
                    {
                        settings: { isMobile: Z },
                    } = (0, P.g)(),
                    { formatMessage: G } = (0, o.A)(),
                    { contentScrollRef: J, setContentScrollRef: Q } = (0, R.g)(),
                    { notify: ee } = (0, I.l)(),
                    { shareLink: et } = (0, U.b)('/label/:labelId', { params: { labelId: null != (n = q.id) ? n : '' } }),
                    ei = (0, r.useRef)(null),
                    ea = (0, r.useRef)(0);
                (0, M.Q)({ id: Number(q.id), name: null != (F = q.name) ? F : '', type: null != (Y = q.type) ? Y : '' }, M.T.ROOT);
                let er = (0, x.c)(async () => {
                        (await window.navigator.clipboard.writeText(et),
                            ee((0, a.jsx)(H.D, { entityVariant: B.Y.LABEL, entityTitle: q.name || '' }), { containerId: N.u.INFO }));
                    }),
                    es = (0, r.useMemo)(
                        () =>
                            Z
                                ? (0, a.jsx)(A.t, {
                                      className: K().button,
                                      onClick: er,
                                      icon: (0, a.jsx)(C.t, { variant: 'share', size: 'xxs' }),
                                      size: 'l',
                                      radius: 'xxxl',
                                      'data-test-id': h.Xk.label.SHARE_COPY_LINK_BUTTON,
                                  })
                                : (0, a.jsx)(A.t, {
                                      className: K().button,
                                      onClick: er,
                                      icon: (0, a.jsx)(C.t, { variant: 'share', size: 'xxs' }),
                                      size: 'l',
                                      radius: 'xxxl',
                                      'data-test-id': h.Xk.label.SHARE_COPY_LINK_BUTTON,
                                      children: (0, a.jsx)(c.A, { id: 'interface-actions.share' }),
                                  }),
                        [Z, er],
                    ),
                    el = q.isPublisher ? G({ id: 'entity-names.publisher' }) : G({ id: 'entity-names.label' }),
                    en = q.isPublisher ? G({ id: 'entity-names.non-music-releases' }) : G({ id: 'entity-names.releases' });
                return ((0, r.useEffect)(
                    () => () => {
                        q.reset();
                    },
                    [q],
                ),
                q.isNotFound && (0, s.notFound)(),
                (0, r.useEffect)(
                    () => () => {
                        ea.current = 0;
                    },
                    [q],
                ),
                (0, r.useEffect)(() => {
                    q.isRejected &&
                        ea &&
                        !(ea.current > 0) &&
                        (ee((0, a.jsx)(y.h, { error: G({ id: 'error-messages.error-load-part-page' }) }), { containerId: N.u.ERROR }), ea.current++);
                }, [q.isRejected, ee, G]),
                (0, f.J)(q.isResolved),
                q.isNeededToLoad && (0, r.use)(q.getData({ labelId: Number($), preloadedLabel: X })),
                q.isRejected && !q.isNotFound)
                    ? (0, a.jsx)(v.SomethingWentWrong, {})
                    : (0, a.jsx)(_.a, {
                          shouldTrackIncomingDeeplink: !0,
                          pageId: d.AppScreen.Label,
                          pageIdForFrom: p.b.LABEL,
                          children: (0, a.jsxs)(L.h, {
                              scrollElement: J,
                              children: [
                                  (0, a.jsx)(W.Y, { innerHeaderRef: ei }),
                                  (0, a.jsxs)(T.N, {
                                      className: K().root,
                                      containerClassName: K().content,
                                      ref: Q,
                                      'data-test-id': h.Xk.label.LABEL_PAGE,
                                      children: [
                                          (0, a.jsxs)('div', {
                                              className: K().header,
                                              children: [
                                                  (0, a.jsx)(S.t, { variant: 'div', type: 'text', size: 'm', weight: 'medium', children: el }),
                                                  (0, a.jsx)(k.R, { className: K().title, title: q.name || '', headingVariant: 'h1' }),
                                                  es,
                                              ],
                                          }),
                                          q.hasAlbums &&
                                              q.albums &&
                                              (0, a.jsx)(u.F, {
                                                  blockId: j.h.ALBUMS_CAROUSEL,
                                                  blockType: j.h.ALBUMS_CAROUSEL,
                                                  blockPosX: 1,
                                                  blockPosY: 1,
                                                  objectsCount: q.albums.length,
                                                  children: (0, a.jsx)(b.p, {
                                                      playbackBlockId: '',
                                                      isShimmerVisible: q.isLoading,
                                                      isShimmerActive: !0,
                                                      className: K().carouselContainer,
                                                      headerClassName: (0, l.$)(K().carouselBlock, K().carouselBlockHeader),
                                                      containerClassName: K().carouselBlock,
                                                      title: en,
                                                      viewAllActionLink: q.albumsUrl,
                                                      albums: q.albums,
                                                      headingVariant: 'h2',
                                                      'data-test-id': h.Xk.label.RELEASES_CAROUSEL,
                                                  }),
                                              }),
                                          q.hasArtists &&
                                              (0, a.jsx)(u.F, {
                                                  blockId: j.h.ARTISTS_CAROUSEL,
                                                  blockType: j.h.ARTISTS_CAROUSEL,
                                                  blockPosX: 1,
                                                  blockPosY: Number(q.hasAlbums && !!q.albums) + 1,
                                                  objectsCount: null != (V = null == (t = q.artists) ? void 0 : t.length) ? V : 0,
                                                  children: (0, a.jsx)(w.O, {
                                                      isShimmerVisible: q.isLoading,
                                                      isShimmerActive: !0,
                                                      isShimmerCentered: !0,
                                                      isShimmerRounded: !0,
                                                      headerClassName: (0, l.$)(K().carouselBlockHeader, K().carouselBlock),
                                                      containerClassName: K().carouselBlock,
                                                      viewAllActionLink: q.artistsUrl,
                                                      title: G({ id: 'entity-names.artists' }),
                                                      headingVariant: 'h2',
                                                      'data-test-id': h.Xk.label.ARTISTS_CAROUSEL,
                                                      children:
                                                          null == (i = q.artists)
                                                              ? void 0
                                                              : i.map((e, t) =>
                                                                    (0, a.jsx)(
                                                                        m.B,
                                                                        {
                                                                            objectType: d.DomainObjectType.Artist,
                                                                            objectId: e.id,
                                                                            objectPosX: t + 1,
                                                                            objectPosY: 1,
                                                                            children: (0, a.jsx)(g.a, { artist: e, contentLinesCount: 3, playbackBlockId: '' }),
                                                                        },
                                                                        e.id,
                                                                    ),
                                                                ),
                                                  }),
                                              }),
                                          (0, a.jsx)(z.A, { children: (0, a.jsx)(D.w, { className: K().footer }) }),
                                      ],
                                  }),
                              ],
                          }),
                      });
            });
            var V = i(1952);
            let $ = () => {
                let { contentScrollRef: e, setContentScrollRef: t } = (0, R.g)(),
                    {
                        settings: { isMobile: i },
                    } = (0, P.g)();
                return (0, a.jsxs)(L.h, {
                    scrollElement: e,
                    children: [
                        (0, a.jsx)(W.Y, {}),
                        (0, a.jsxs)(T.N, {
                            className: K().root,
                            containerClassName: K().content,
                            ref: t,
                            children: [
                                (0, a.jsxs)('div', {
                                    className: K().header,
                                    children: [
                                        (0, a.jsx)(V.W, { className: K().shimmerLabelText, radius: 's' }),
                                        (0, a.jsx)(V.W, { className: K().shimmerPageTitle, radius: 'l' }),
                                        (0, a.jsx)(V.W, { className: K().shimmerButton, radius: i ? 'round' : 'xxxl' }),
                                    ],
                                }),
                                (0, a.jsx)(w.O, {
                                    isShimmerVisible: !0,
                                    isShimmerActive: !0,
                                    showHeaderShimmer: !0,
                                    className: K().carouselContainer,
                                    headerClassName: (0, l.$)(K().carouselBlockHeader, K().carouselBlock),
                                    containerClassName: K().carouselBlock,
                                }),
                                (0, a.jsx)(w.O, {
                                    isShimmerVisible: !0,
                                    isShimmerActive: !0,
                                    showHeaderShimmer: !0,
                                    isShimmerCentered: !0,
                                    isShimmerRounded: !0,
                                    headerClassName: (0, l.$)(K().carouselBlockHeader, K().carouselBlock),
                                    containerClassName: K().carouselBlock,
                                }),
                            ],
                        }),
                    ],
                });
            };
            var X = i(21438);
            let q = () => {
                let e = (0, s.useSearchParams)().get('labelId');
                return ((e && (0, X.L)(e)) || (0, s.notFound)(), (0, a.jsx)(r.Suspense, { fallback: (0, a.jsx)($, {}), children: (0, a.jsx)(Y, { labelId: e }) }));
            };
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
        18486: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => k });
            var a = i(88800),
                r = i(65724),
                s = i(53548),
                l = i(80822),
                n = i(48686),
                o = i(7600),
                c = i(17392),
                d = i(19696),
                _ = i(74402),
                u = i(15757),
                m = i(1952),
                h = i(97674),
                x = i(24767),
                A = i(91292),
                C = i(16782),
                T = i.n(C);
            let S = (e) => {
                    let {
                        className: t,
                        coverUrl: i,
                        labeledForId: C,
                        subTitle: S,
                        title: k,
                        description: v,
                        viewAllActionLink: b,
                        controls: g,
                        titleSize: L = 'm',
                        coverBackgroundColor: j,
                        coverRadius: p = 's',
                        titleClassName: R,
                        titleLineClamp: f,
                        fallbackIconVariant: N,
                        available: I = !0,
                        onViewAllAction: O,
                        titleChildren: E,
                        children: P,
                        headingRef: B,
                        coverContainerClassName: U,
                        headingVariant: y = 'h3',
                        withDescriptionWidthLimit: w = !0,
                        isShimmerVisible: H,
                        isShimmerActive: D,
                        withCover: z,
                        withDescription: W,
                        forwardRef: M,
                        shimmerCoverClassName: F,
                        shouldSendAnalyticsOnLoaded: K,
                        ...Y
                    } = e;
                    (0, n.W)({ enabled: !!K });
                    let V = (0, s.useRef)(null),
                        $ = i || z,
                        X = v || W,
                        q = (0, s.useCallback)(() => {
                            V.current && 'focus' in V.current && V.current.focus();
                        }, []),
                        Z = (0, o.S)(),
                        G = (0, s.useCallback)(() => {
                            O ? O() : Z({ to: l.AppScreen.Link });
                        }, [Z, O]),
                        J = (0, s.useMemo)(
                            () =>
                                k && b && I
                                    ? (0, a.jsxs)(A.N, {
                                          className: T().title,
                                          containerClassName: T().linkContainer,
                                          textClassName: T().linkText,
                                          icon: (0, a.jsx)(d.t, { className: T().titleIcon, size: 'xs', variant: 'arrowRight' }),
                                          iconPosition: 'right',
                                          href: b,
                                          onClick: G,
                                          'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                          children: [
                                              (0, a.jsx)(h.t, {
                                                  id: C,
                                                  className: (0, r.$)(T().heading, R),
                                                  variant: y,
                                                  size: L,
                                                  weight: 'bold',
                                                  lineClamp: f,
                                                  ref: B,
                                                  children: k,
                                              }),
                                              E,
                                          ],
                                      })
                                    : (0, a.jsxs)('div', {
                                          className: T().title,
                                          children: [
                                              (0, a.jsx)(h.t, {
                                                  id: C,
                                                  className: (0, r.$)(T().heading, R, { [T().heading_notAvailable]: !I }),
                                                  variant: y,
                                                  size: L,
                                                  weight: 'bold',
                                                  lineClamp: f,
                                                  ref: B,
                                                  'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                                  children: k,
                                              }),
                                              E,
                                          ],
                                      }),
                            [I, G, B, y, C, k, R, f, L, b, E],
                        ),
                        Q = (0, s.useMemo)(() => (W && H ? (0, a.jsx)(m.W, { isActive: D, className: T().shimmerDescription }) : v), [W, H, v, D]),
                        ee = (0, s.useMemo)(
                            () =>
                                z && H
                                    ? (0, a.jsx)(m.W, { isActive: D, className: (0, r.$)(T().shimmerCover, F), radius: 's' })
                                    : (0, a.jsx)(_._, {
                                          src: i,
                                          fallbackIconVariant: N,
                                          style: { backgroundColor: j },
                                          className: T().cover,
                                          ref: V,
                                          onClick: q,
                                          fit: 'cover',
                                          withAvatarReplace: !0,
                                          fallbackIconSize: 's',
                                          'aria-hidden': !0,
                                          'data-test-id': c.S7.BLOCK_HEADER_COVER,
                                      }),
                            [j, i, N, q, D, H, F, z],
                        );
                    return (0, a.jsxs)('div', {
                        className: (0, r.$)(T().root, t),
                        ref: M,
                        ...Y,
                        'data-test-id': c.S7.BLOCK_HEADER,
                        children: [
                            (0, a.jsxs)('div', {
                                className: T().start,
                                children: [
                                    $ && (0, a.jsx)(u.t, { radius: p, className: (0, r.$)(T().coverContainer, U), children: ee }),
                                    (0, a.jsxs)('div', {
                                        className: T().textContainer,
                                        children: [
                                            S,
                                            J,
                                            X &&
                                                (0, a.jsx)(x.t, {
                                                    id: ''.concat(C, '-description'),
                                                    variant: 'span',
                                                    type: 'text',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    lineClamp: w ? 2 : void 0,
                                                    className: (0, r.$)(T().description, { [T().description_widthLimit]: w }),
                                                    'data-test-id': c.S7.BLOCK_HEADER_DESCRIPTION,
                                                    children: Q,
                                                }),
                                        ],
                                    }),
                                ],
                            }),
                            g || P,
                        ],
                    });
                },
                k = (0, s.forwardRef)((e, t) => (0, a.jsx)(S, { forwardRef: t, ...e }));
        },
        21256: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => W });
            var a = i(88800),
                r = i(65724),
                s = i(84961),
                l = i(53548),
                n = i(50987),
                o = i(80822),
                c = i(84807),
                d = i(7600),
                _ = i(52104),
                u = i(17392),
                m = i(18593),
                h = i(18755),
                x = i(65840),
                A = i(71142),
                C = i(19696),
                T = i(15757),
                S = i(24767),
                k = i(91959),
                v = i(64207),
                b = i(77455),
                g = i(5407),
                L = i(57934),
                j = i(84384),
                p = i(4795),
                R = i(78940),
                f = i(55693),
                N = i(39079),
                I = i(72288),
                O = i(81877),
                E = i(49738),
                P = i(91292),
                B = i(56862),
                U = i(16704),
                y = i(56446),
                w = i(36207),
                H = i(48427),
                D = i(93434),
                z = i.n(D);
            let W = (0, s.PA)((e) => {
                let { artist: t, className: i, children: s, contentLinesCount: D, playbackBlockId: W, topTitleElement: M, bottomTitleElement: F } = e,
                    K = (0, c.D)(),
                    {
                        trailer: Y,
                        user: V,
                        paywall: { modal: $ },
                    } = (0, I.g)(),
                    { from: X, utmLink: q } = (0, j.f)({ blockId: W, contextId: t.id, contextType: m.K.Artist }),
                    { formatMessage: Z } = (0, n.A)(),
                    [G, J] = (0, l.useState)(!1),
                    [Q, ee] = (0, l.useState)(!1),
                    [et, ei] = (0, l.useState)(!1),
                    { sendLikeSearchFeedback: ea, sendNavigateSearchFeedback: er, sendPlaySearchFeedback: es } = (0, f.z)(),
                    el = (0, d.S)(),
                    en = (0, _.g)(),
                    eo = (0, v.K)(t),
                    ec = (0, b.A)(t),
                    { id: ed, name: e_, coverUri: eu, isLiked: em } = t,
                    eh = (0, R.Z)(t.url),
                    [ex, eA] = (0, l.useState)(!1),
                    eC = (0, L.F)(),
                    eT = (0, g.P)(),
                    eS = (0, h.c)((e) => {
                        if ((e.stopPropagation(), eT())) return void e.preventDefault();
                        (Y.openArtistTrailer(t.id), eC(o.DomainObjectType.Artist, t.id));
                    }),
                    ek = (0, l.useMemo)(() => {
                        let e = Z({ id: 'entity-names.artist-name' }, { artistName: e_ }),
                            t = em ? Z({ id: 'entity-names.has-your-like' }) : '';
                        return ''.concat(e, ' ').concat(t);
                    }, [e_, em, Z]),
                    { isPlaying: ev, togglePlay: eb } = (0, N.D)({
                        playContextParams: { contextData: { type: m.K.Artist, meta: { id: Number(ed) }, from: X, utmLink: q }, loadContextMeta: !0 },
                    }),
                    eg = (0, k.S)({ artist: t, callback: eh }),
                    eL = (0, k.S)({ artist: t, callback: eb }),
                    ej = (0, h.c)((e) => {
                        (null == er || er(), el({ to: o.AppScreen.ArtistScreen }), eg(e));
                    }),
                    ep = (0, p.N)(),
                    eR = (0, h.c)(() => {
                        if (!eT()) {
                            if (ep) return void $.open();
                            (G || ev || (J(!0), null == es || es()), eL(), ev || en());
                        }
                    }),
                    ef = (0, h.c)(() => {
                        (Q || em || (ee(!0), null == ea || ea()), eo());
                    }),
                    eN = (0, h.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    eI = (0, h.c)((e) => {
                        (ei(e), eA(e));
                    }),
                    eO = (0, l.useMemo)(
                        () =>
                            (0, a.jsx)(
                                H.g,
                                {
                                    artist: t,
                                    onOpenChange: eI,
                                    open: et,
                                    onClick: eN,
                                    className: (0, r.$)(z().menuButton, z().control),
                                    size: 's',
                                    icon: (0, a.jsx)(C.t, { size: 'xxs', variant: 'more' }),
                                    'data-test-id': u.Kq.artist.ARTIST_CONTEXT_MENU_BUTTON,
                                },
                                t.getKey('ArtistContextMenu'),
                            ),
                        [t, eN, eI, et],
                    ),
                    eE = (0, l.useMemo)(() => {
                        var e;
                        if (null == t || null == (e = t.trailer) ? void 0 : e.isAvailable)
                            return (0, a.jsx)(
                                w.n,
                                {
                                    children: (0, a.jsx)(y.k, {
                                        className: (0, r.$)(z().trailerButton, z().control),
                                        radius: 'round',
                                        size: 's',
                                        iconSize: 'xxs',
                                        onClick: eS,
                                    }),
                                },
                                t.getKey('ArtistCardTrailerTooltip'),
                            );
                    }, [t, eS]),
                    eP = (0, l.useMemo)(
                        () =>
                            (0, a.jsx)(
                                B.O,
                                { onClick: ec, isPinned: t.isPinned, className: (0, r.$)(z().pinButton, z().control), withRipple: !1 },
                                t.getKey('PinButton'),
                            ),
                        [t, ec],
                    ),
                    eB = (0, x.L)(() => {
                        if (t.isAvailable)
                            return (0, a.jsx)(
                                A.h,
                                {
                                    isVisible: et || ex,
                                    className: z().controls,
                                    radius: 'round',
                                    playControl: (0, a.jsx)(
                                        U.D,
                                        {
                                            buttonVariant: 'default',
                                            withHover: !1,
                                            className: (0, r.$)(z().playButton, z().control),
                                            iconSize: 'xl',
                                            variant: 'filled',
                                            onClick: eR,
                                            isPlaying: ev,
                                            disabled: !t.isAvailableForPlaying,
                                        },
                                        t.getKey('PlayButton'),
                                    ),
                                    likeControl: (0, a.jsx)(
                                        E.c,
                                        {
                                            className: (0, r.$)(z().likeButton, z().control),
                                            isLiked: em,
                                            onClick: ef,
                                            variant: 'default',
                                            size: 's',
                                            iconSize: 'xxs',
                                            disabled: !V.isAuthorized,
                                        },
                                        t.getKey('LikeButton'),
                                    ),
                                    menuControl: eO,
                                    pinControl: eP,
                                    trailerControl: eE,
                                },
                                t.getKey('ArtistCardControls'),
                            );
                    }),
                    eU = (0, l.useMemo)(
                        () =>
                            (0, a.jsx)(T.t, {
                                className: z().cover,
                                radius: 'round',
                                withShadow: !0,
                                'data-test-id': u.Kq.artist.ARTIST_CARD,
                                children: (0, a.jsxs)('div', {
                                    className: z().coverBlock,
                                    onClick: ej,
                                    children: [
                                        (0, a.jsx)(O.B, {
                                            className: z().image,
                                            src: eu,
                                            size: 200,
                                            fit: 'cover',
                                            alt: ek,
                                            withAvatarReplace: !0,
                                            isAvailable: t.isAvailable,
                                            'aria-hidden': !0,
                                        }),
                                        eB,
                                    ],
                                }),
                            }),
                        [ej, eu, ek, t.isAvailable, eB],
                    );
                return (0, a.jsx)(A.M, {
                    ref: K,
                    className: (0, r.$)(z().root, i),
                    textPosition: 'center',
                    'aria-label': ek,
                    title: (0, a.jsxs)(a.Fragment, {
                        children: [
                            M,
                            (0, a.jsx)(S.t, {
                                variant: 'div',
                                type: 'entity',
                                size: 's',
                                weight: 'medium',
                                lineClamp: 2,
                                'aria-hidden': !0,
                                children: (0, a.jsx)(P.N, {
                                    className: z().titleLink,
                                    href: t.url,
                                    tabIndex: -1,
                                    'aria-label': ek,
                                    onClick: ej,
                                    'data-test-id': u.Kq.artist.ARTIST_TITLE,
                                    children: e_,
                                }),
                            }),
                            F,
                        ],
                    }),
                    srTitle: (0, a.jsx)(P.N, { className: z().srTitleLink, href: t.url, onClick: ej, children: ek }),
                    contentLinesCount: D,
                    view: eU,
                    'data-test-id': u.Kq.artist.ARTIST_ITEM,
                    children: s,
                });
            });
        },
        24378: (e) => {
            e.exports = {
                root: 'LabelPage_root__jquyP',
                content: 'LabelPage_content__9st_X',
                header: 'LabelPage_header__G2xY_',
                title: 'LabelPage_title__BNxeX',
                button: 'LabelPage_button__JXw3C',
                shimmerLabelText: 'LabelPage_shimmerLabelText__rog2x',
                shimmerPageTitle: 'LabelPage_shimmerPageTitle__rSKGh',
                shimmerButton: 'LabelPage_shimmerButton__9ZaQr',
                carouselBlock: 'LabelPage_carouselBlock__zPJmW',
                carouselBlockHeader: 'LabelPage_carouselBlockHeader__dvYqJ',
                carouselContainer: 'LabelPage_carouselContainer__bRVMp',
                footer: 'LabelPage_footer__lvKmF',
            };
        },
        31764: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => u });
            var a = i(88800),
                r = i(65724),
                s = i(53548),
                l = i(17392),
                n = i(34431),
                o = i(31006),
                c = i(19696),
                d = i(89544),
                _ = i.n(d);
            let u = (e) => {
                let {
                        carouselRef: t,
                        backwardControlClassName: i,
                        forwardControlClassName: d,
                        className: u,
                        withSecondaryColor: m,
                        buttonSize: h = 'xxxs',
                        buttonVariant: x = 'outline',
                    } = e,
                    { swipeBackward: A, swipeForward: C, shouldBackwardButtonBeDisabled: T, shouldForwardButtonBeDisabled: S, shouldHideControls: k } = (0, n.Y)(t),
                    v = (0, s.useCallback)(
                        (e) => {
                            (A(), e.stopPropagation());
                        },
                        [A],
                    ),
                    b = (0, s.useCallback)(
                        (e) => {
                            (C(), e.stopPropagation());
                        },
                        [C],
                    );
                return (0, a.jsxs)('div', {
                    className: (0, r.$)(_().root, u),
                    'data-test-id': l.S7.CAROUSEL_CONTROLS,
                    children: [
                        (0, a.jsx)(o.t, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, r.$)(_().control, i, { [_().control_hidden]: k, [_().control_withSecondaryColor]: m }),
                            onClick: v,
                            size: h,
                            radius: 'round',
                            variant: x,
                            withRipple: !1,
                            icon: (0, a.jsx)(c.t, { size: 'xxs', variant: 'arrowLeft' }),
                            disabled: T,
                            'data-test-id': l.S7.CAROUSEL_CONTROLS_BACKWARD_BUTTON,
                        }),
                        (0, a.jsx)(o.t, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, r.$)(_().control, d, { [_().control_hidden]: k, [_().control_withSecondaryColor]: m }),
                            onClick: b,
                            size: h,
                            radius: 'round',
                            variant: x,
                            withRipple: !1,
                            icon: (0, a.jsx)(c.t, { size: 'xxs', variant: 'arrowRight' }),
                            disabled: S,
                            'data-test-id': l.S7.CAROUSEL_CONTROLS_FORWARD_BUTTON,
                        }),
                    ],
                });
            };
        },
        33169: (e, t, i) => {
            'use strict';
            i.d(t, { R: () => g });
            // for PulseSync: BEGIN imports for native addon header title items
            var pulseSyncHeaderReact = i(53548),
                pulseSyncHeaderJsx = i(88800),
                pulseSyncHeaderText = i(24767),
                pulseSyncHeaderIcon = i(19696);
            // for PulseSync: END imports for native addon header title items
            var a = i(88800),
                r = i(65724),
                s = i(84961),
                l = i(53548),
                n = i(50987),
                o = i(17392),
                c = i(18755),
                d = i(65840),
                _ = i(31006),
                u = i(19696),
                m = i(97674),
                h = i(24767),
                x = i(63807);
            let A = (e) => {
                let { children: t, title: i, className: r } = e,
                    { setTitleElement: s, setTitle: n } = (0, l.useContext)(x.B),
                    o = (0, l.useRef)(null);
                return (
                    (0, l.useEffect)(() => {
                        ((null == o ? void 0 : o.current) && s(o), i && n(i));
                    }, [o, i, s, n]),
                    (0, l.useEffect)(
                        () => () => {
                            n('');
                        },
                        [n],
                    ),
                    (0, a.jsx)('div', { ref: o, className: r, children: t })
                );
            };
            var C = i(78940),
                T = i(72288),
                S = i(91292),
                k = i(59378),
                v = i(48100),
                b = i.n(v);
            let g = (0, s.PA)((e) => {
                // for PulseSync: BEGIN refresh header titles when native addon slots change
                let [, pulseSyncSetHeaderSlotRevision] = (0, pulseSyncHeaderReact.useState)(0);
                (0, pulseSyncHeaderReact.useEffect)(() => {
                    const onNativeSlotChange = (e) => {
                        if (e.detail === 'headerTitleItems') pulseSyncSetHeaderSlotRevision((e) => e + 1);
                    };
                    document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    pulseSyncSetHeaderSlotRevision((e) => e + 1);
                    return () => document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                }, []);
                // for PulseSync: END refresh header titles when native addon slots change
                let {
                        title: t = '',
                        'aria-labelledby': i,
                        canChange: s = !1,
                        onChange: x,
                        maxTitleLength: v,
                        version: g = '',
                        onVersionClick: L,
                        className: j,
                        headingVariant: p = 'h2',
                        withHeadingClamp: R = !0,
                        link: f,
                        onTitleLinkClick: N,
                    } = e,
                    {
                        settings: { isMobile: I },
                    } = (0, T.g)(),
                    { formatMessage: O } = (0, n.A)(),
                    [E, P] = (0, l.useState)(!1),
                    B = (0, l.useRef)(null),
                    U = t.length + g.length > 25,
                    y = (0, C.Z)(null != f ? f : ''),
                    w = (0, c.c)((e) => {
                        (null == N || N(), y(e));
                    }),
                    H = (0, l.useMemo)(
                        () =>
                            I
                                ? { font: b().font_mobile, iconLink: b().arrowWrapper_mobile }
                                : U
                                  ? { font: b().font_long, iconLink: b().arrowWrapper_long }
                                  : { font: b().font_short, iconLink: b().arrowWrapper_short },
                        [I, U],
                    ),
                    D = !I && s && E,
                    z = (0, l.useCallback)(() => {
                        var e;
                        (P(!0), null == (e = B.current) || e.focus());
                    }, []),
                    W = (0, l.useCallback)(
                        (e) => {
                            (P(!1), null == x || x(e));
                        },
                        [x],
                    ),
                    M = (0, d.L)(() =>
                        (0, a.jsx)('span', {
                            className: (0, r.$)(b().arrowWrapper, H.iconLink),
                            children: (0, a.jsx)(u.t, { className: b().titleWithLinkIcon, size: 'xs', variant: 'arrowRight' }),
                        }),
                    ),
                    F = (0, d.L)(() =>
                        (0, a.jsxs)(m.t, {
                            variant: p,
                            id: i,
                            lineClamp: I && R ? 2 : void 0,
                            className: (0, r.$)(b().heading, { [b().heading_withVersion]: g }),
                            'data-test-id': o.e8.pageHeader.ENTITY_TITLE,
                            children: [
                                (0, a.jsx)(h.t, { className: (0, r.$)(b().font, H.font, b().title), variant: 'span', children: t }),
                                g &&
                                    (0, a.jsx)(h.t, {
                                        onClick: L,
                                        className: (0, r.$)(b().font, H.font, b().version, { [b().version_withOtherVersions]: L }),
                                        variant: 'span',
                                        'data-test-id': o.e8.pageHeader.ENTITY_VERSION,
                                        children: ' '.concat(g),
                                    }),
                                f && !I && M,
                            ],
                        }),
                    ),
                    K = (0, d.L)(() =>
                        f
                            ? (0, a.jsxs)(S.N, {
                                  className: b().titleWithLink,
                                  containerClassName: b().linkContainer,
                                  textClassName: b().linkText,
                                  href: f,
                                  onClick: w,
                                  children: [F, I && M],
                              })
                            : F,
                    );
                // for PulseSync: BEGIN render native addon items beside header titles
                const pulseSyncInjectHeaderTitleItems = (items) =>
                    window.pulsesyncApi?.injectNativeSlotItems?.('headerTitleItems', items, {
                        eventDetail: null,
                        renderItem: ({ key, payload }) => {
                            const text = String(payload?.text ?? '').trim(),
                                icon = String(payload?.icon ?? '').trim(),
                                label = String(payload?.label ?? text).trim();
                            if (!text && !icon) return null;
                            return (0, pulseSyncHeaderJsx.jsxs)(
                                pulseSyncHeaderText.t,
                                {
                                    variant: 'span',
                                    type: 'text',
                                    size: 's',
                                    weight: 'medium',
                                    ...(label
                                        ? {
                                              'aria-label': label,
                                          }
                                        : {}),
                                    'data-pulsesync-addon-header-item': 'title',
                                    children: [
                                        icon &&
                                            (0, pulseSyncHeaderJsx.jsx)(pulseSyncHeaderIcon.t, {
                                                variant: icon,
                                                size: 'xxs',
                                            }),
                                        text,
                                    ],
                                },
                                key,
                            );
                        },
                    }) ?? items;
                // for PulseSync: END render native addon items beside header titles
                return (0, a.jsxs)(a.Fragment, {
                    children: [
                        !D &&
                            (0, a.jsxs)('div', {
                                className: (0, r.$)(b().root, j),
                                // for PulseSync: BEGIN inject native addon items into the header title
                                children: pulseSyncInjectHeaderTitleItems([
                                    (0, a.jsx)(A, { title: t, className: b().stickyTitle, children: K }),
                                    s &&
                                        (0, a.jsx)('div', {
                                            className: (0, r.$)(b().editButton, { [b().editButton_centered]: !U && !I }),
                                            children: (0, a.jsx)(_.t, {
                                                onClick: z,
                                                'aria-label': O({ id: 'playlist-actions.change-title' }),
                                                icon: (0, a.jsx)(u.t, { size: 'xxs', variant: 'pencil' }),
                                                size: 's',
                                                radius: 'round',
                                                'data-test-id': o.e8.pageHeader.EDIT_TITLE_BUTTON,
                                            }),
                                        }),
                                ]),
                                // for PulseSync: END inject native addon items into the header title
                            }),
                        D &&
                            (0, a.jsx)('div', {
                                className: b().textFieldContainer,
                                children: (0, a.jsx)(k.A, {
                                    text: t,
                                    className: (0, r.$)(b().font, H.font, b().textField, b().title, { [b().textField_long]: U && !I }),
                                    onChangeFinish: W,
                                    maxTextLength: v,
                                    minTextLength: 1,
                                    placeholder: O({ id: 'playlist-actions.enter-title' }),
                                    shouldFinishOnKeyPress: !0,
                                    withOutline: !0,
                                }),
                            }),
                    ],
                });
            });
        },
        34970: (e) => {
            e.exports = { root: 'TextField_root__RO2Hk', root_textarea: 'TextField_root_textarea__N0PF_', root_outline: 'TextField_root_outline__8JfQF' };
        },
        35962: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => s });
            var a = i(88800),
                r = i(37770);
            let s = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                return Array.from({ length: 9 }, (t, i) => (0, a.jsx)(r.V, { ...e }, i));
            };
        },
        47934: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => T });
            var a = i(88800),
                r = i(65724),
                s = i(53548),
                l = i(33580),
                n = i(80822),
                o = i(94394),
                c = i(65840),
                d = i(58205),
                _ = i(1952),
                u = i(18486),
                m = i(31764),
                h = i(35962),
                x = i(2350),
                A = i.n(x);
            let C = (e) => {
                    let {
                            forwardRef: t,
                            shimmerClassName: i,
                            isShimmerVisible: x,
                            isShimmerActive: C,
                            isShimmerWithSubcover: T,
                            isShimmerCentered: S,
                            isShimmerRounded: k,
                            title: v,
                            description: b,
                            coverUrl: g,
                            viewAllActionLink: L,
                            titleChildren: j,
                            headerChildren: p,
                            children: R,
                            className: f,
                            containerClassName: N,
                            headerClassName: I,
                            itemClassName: O,
                            showHeaderShimmer: E = !1,
                            showShimmerInfo: P = !0,
                            showControls: B = !0,
                            headingRef: U,
                            headingVariant: y,
                            customShimmer: w,
                            ...H
                        } = e,
                        D = (0, s.useId)(),
                        z = (0, s.useRef)(null),
                        W = (0, s.useMemo)(
                            () =>
                                E && x
                                    ? (0, a.jsx)('div', { className: I, children: (0, a.jsx)(_.W, { isActive: C, className: A().shimmerTitle, radius: 'l' }) })
                                    : v || b || j || p
                                      ? (0, a.jsx)(o.B, {
                                            objectType: n.DomainObjectType.Shortcut,
                                            objectId: String(L),
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, a.jsx)(u.T, {
                                                className: I,
                                                labeledForId: D,
                                                title: v,
                                                description: b,
                                                coverUrl: g,
                                                viewAllActionLink: L,
                                                controls: B && (0, a.jsx)(m.X, { className: A().controls, carouselRef: z }),
                                                headingRef: U,
                                                headingVariant: y,
                                                withDescription: !!b,
                                                titleChildren: j,
                                                children: p,
                                            }),
                                        })
                                      : void 0,
                            [g, b, I, U, y, D, C, x, B, E, v, j, p, L],
                        ),
                        M = (0, c.L)(() => w || (0, h.k)({ className: i, isActive: C, withInfo: P, withSubcover: T, centered: S, round: k }));
                    return (0, a.jsxs)('section', {
                        ref: t,
                        className: (0, r.$)(A().root, f),
                        ...(0, l.OZ)(H),
                        children: [
                            W,
                            (0, a.jsx)(d.F, {
                                className: N,
                                ref: z,
                                itemClassName: (0, r.$)(A().item, A().important, O),
                                'aria-labelledby': ''.concat(D, ' ').concat(D, '-description'),
                                children: x ? M : R,
                            }),
                        ],
                    });
                },
                T = (0, s.forwardRef)((e, t) => (0, a.jsx)(C, { forwardRef: t, ...e }));
        },
        48100: (e) => {
            e.exports = {
                root: 'PageHeaderTitle_root__ESu2q',
                editButton: 'PageHeaderTitle_editButton__KF4eh',
                editButton_centered: 'PageHeaderTitle_editButton_centered__W9EwU',
                textField: 'PageHeaderTitle_textField__LXJ3X',
                textField_long: 'PageHeaderTitle_textField_long__ReeJz',
                title: 'PageHeaderTitle_title__caKyB',
                version: 'PageHeaderTitle_version__g5BeO',
                version_withOtherVersions: 'PageHeaderTitle_version_withOtherVersions__Amfwk',
                heading: 'PageHeaderTitle_heading__UADXi',
                heading_withVersion: 'PageHeaderTitle_heading_withVersion__jw12r',
                textFieldContainer: 'PageHeaderTitle_textFieldContainer__FSD_B',
                font_long: 'PageHeaderTitle_font_long__q9Leq',
                font_short: 'PageHeaderTitle_font_short__76VRG',
                font_mobile: 'PageHeaderTitle_font_mobile__M1__v',
                stickyTitle: 'PageHeaderTitle_stickyTitle__CL1m4',
                titleWithLinkIcon: 'PageHeaderTitle_titleWithLinkIcon__mBP_B',
                titleWithLink: 'PageHeaderTitle_titleWithLink__pJZN5',
                linkContainer: 'PageHeaderTitle_linkContainer__KUyIF',
                linkText: 'PageHeaderTitle_linkText__rSUmw',
                arrowWrapper: 'PageHeaderTitle_arrowWrapper__cadS3',
                arrowWrapper_long: 'PageHeaderTitle_arrowWrapper_long__xhAjB',
                arrowWrapper_short: 'PageHeaderTitle_arrowWrapper_short__45ema',
                arrowWrapper_mobile: 'PageHeaderTitle_arrowWrapper_mobile__iYnjq',
            };
        },
        48427: (e, t, i) => {
            'use strict';
            i.d(t, { g: () => ee });
            var a = i(88800),
                r = i(84961),
                s = i(50987),
                l = i(80822),
                n = i(31266),
                o = i(94394),
                c = i(17392),
                d = i(18755),
                _ = i(19696),
                u = i(42551),
                m = i(96706),
                h = i(53548),
                x = i(19388),
                A = i(29595),
                C = i(74965),
                T = i(72288),
                S = i(66943),
                k = i(15757),
                v = i(12737),
                b = i(24767),
                g = i(59304),
                L = i(81877),
                j = i(85074),
                p = i.n(j);
            let R = (e) => {
                let { coverUri: t, title: i, isDisliked: r, closeToast: l } = e,
                    { formatMessage: n } = (0, s.A)(),
                    o = n(r ? { id: 'notifications-info.artist-unavailable-in-recommendations' } : { id: 'notifications-info.artist-available-in-recommendations' });
                return (0, a.jsx)(g.$, {
                    closeToast: l,
                    message: (0, a.jsxs)('div', {
                        className: p().message,
                        children: [
                            (0, a.jsx)(v.t, { children: (0, a.jsx)('p', { role: 'alert', 'aria-label': o }) }),
                            (0, a.jsx)(k.t, {
                                className: p().cover,
                                radius: 'round',
                                children: (0, a.jsx)(L.B, { className: p().image, src: t, alt: i, size: 100, fit: 'cover', withAvatarReplace: !0 }),
                            }),
                            (0, a.jsx)(b.t, { className: p().text, variant: 'div', type: 'controls', size: 'm', 'aria-hidden': !0, children: o }),
                        ],
                    }),
                });
            };
            var f = i(64207),
                N = i(77455),
                I = i(48749),
                O = i(22505),
                E = i(64284),
                P = i(98427),
                B = i(9618),
                U = i(95210),
                y = i(47964),
                w = i(46936),
                H = i(97956),
                D = i(98953),
                z = i(32721),
                W = i(18130),
                M = i(56117),
                F = i(93091),
                K = i(27817),
                Y = i(74064),
                V = i(81066),
                $ = i(64546),
                X = i(7600),
                q = i(18593),
                Z = i(5407),
                G = i(84384),
                J = i(15425);
            let Q = (0, r.PA)((e) => {
                    let { artist: t } = e,
                        { trailer: i } = (0, T.g)(),
                        { shouldShowBuySubscriptionModal: r, showBuySubscriptionModal: s } = (0, B.q)(),
                        n = (0, Z.P)(),
                        o = (0, X.S)(),
                        { utmLink: c } = (0, G.f)({ blockId: E.U.ARTIST, contextType: q.K.Artist, contextId: null == t ? void 0 : t.id }),
                        _ = (0, d.c)(() => {
                            if (!n()) {
                                if (r) return void s();
                                (null == t ? void 0 : t.id) && (i.setUtmLink(c), i.openArtistTrailer(t.id), o({ to: l.AppScreen.TrailerScreen }));
                            }
                        });
                    return (0, a.jsx)(J.N, { onClick: _ });
                }),
                ee = (0, r.PA)((e) => {
                    var t, i, r;
                    let { artist: k, onOpenChange: v, open: b, ...g } = e,
                        { shouldShowBuySubscriptionModal: L, showBuySubscriptionModal: j } = (0, B.q)(),
                        {
                            settings: { isMobile: p },
                            modals: { artistAboutModal: X },
                            user: q,
                            experiments: Z,
                        } = (0, T.g)(),
                        G = (0, N.A)(k),
                        J = (0, f.K)(k),
                        ee = ((e) => {
                            let { user: t } = (0, T.g)(),
                                { notify: i } = (0, C.l)(),
                                [r, l] = (0, h.useState)(!1),
                                { formatMessage: n } = (0, s.A)();
                            return (0, d.c)(async () => {
                                if (!e) return;
                                if (!t.isAuthorized)
                                    return void i((0, a.jsx)(S.h, { error: n({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: A.u.ERROR });
                                if (r) return;
                                let s = { ...(0, m.HO)(e), isDisliked: !e.isDisliked };
                                l(!0);
                                let o = await e.toggleDislike();
                                (l(!1),
                                    o === x.f.OK
                                        ? i((0, a.jsx)(R, { coverUri: s.coverUri, title: s.name, isDisliked: s.isDisliked }), { containerId: A.u.INFO })
                                        : i((0, a.jsx)(S.h, { error: n({ id: 'error-messages.error-during-action' }) }), { containerId: A.u.ERROR }));
                            });
                        })(k),
                        et = ''.concat(E.U.ARTIST, '-').concat(null == k ? void 0 : k.id),
                        { formatMessage: ei } = (0, s.A)(),
                        { shareLink: ea, pathname: er } = (0, W.b)('/artist/:artistId', { params: { artistId: null != (i = null == k ? void 0 : k.id) ? i : '' } }),
                        es = (0, I.A)({ entityVariant: w.D.ARTIST, urlParams: { id: null == k ? void 0 : k.id } }),
                        { isPlaying: el, togglePlay: en } = (0, y.B)({
                            seeds: null != (r = null == k ? void 0 : k.seeds) ? r : [],
                            pageIdForFrom: P.b.RADIO,
                            blockIdForFrom: et,
                            parentContextId: null == k ? void 0 : k.id,
                        }),
                        eo = ei((null == k ? void 0 : k.isComposer) ? { id: 'artist.about-composer' } : { id: 'artist.about-artist' }),
                        ec = (0, d.c)(() => {
                            if (L && q.isAuthorized) return void j();
                            el || en();
                        }),
                        ed = (0, d.c)(() => {
                            X.open(null == k ? void 0 : k.id);
                        });
                    (0, U.N)(b);
                    let e_ = { variant: D.Y.ARTIST, id: null == k ? void 0 : k.id, title: null == k ? void 0 : k.name, path: er },
                        eu = Z.checkExperiment(H.z.WebEditorsFeatures, 'on'),
                        em = null == k || null == (t = k.trailer) ? void 0 : t.isAvailable,
                        eh = Z.checkExperiment(H.z.WebNextArtistInfo, 'on'),
                        ex = !Z.checkExperiment(H.z.WebNextProductWithoutRecommendation, 'on');
                    return (0, a.jsxs)(u.W1, {
                        isMobile: p,
                        offsetOptions: 10,
                        open: b,
                        onOpenChange: v,
                        ariaLabel: ei({ id: 'interface-actions.context-menu' }),
                        containerDataTestId: c.Kq.artist.ARTIST_CONTEXT_MENU,
                        ...g,
                        children: [
                            eu && (0, a.jsx)($.WithOffline, { fallback: (0, a.jsx)(O.d, { entityVariant: w.D.ARTIST, adminUrl: es }) }),
                            !p && (0, a.jsx)($.WithOffline, { fallback: (0, a.jsx)(K.L, { onClick: G, isPinned: null == k ? void 0 : k.isPinned }) }),
                            (0, a.jsx)($.WithOffline, {
                                fallback: (0, a.jsx)(F.T, {
                                    onClick: J,
                                    isLiked: null == k ? void 0 : k.isLiked,
                                    disabled: !q.isAuthorized || !(null == k ? void 0 : k.isAvailable),
                                }),
                            }),
                            em &&
                                (0, a.jsx)($.WithOffline, {
                                    fallback: (0, a.jsx)(n.F, {
                                        blockType: l.EntityTypes.Menu,
                                        blockId: l.EntityTypes.Menu,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, a.jsx)(o.B, {
                                            objectType: l.DomainObjectType.Artist,
                                            objectId: null == k ? void 0 : k.id,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, a.jsx)(Q, { artist: k }),
                                        }),
                                    }),
                                }),
                            ex &&
                                (0, a.jsx)($.WithOffline, {
                                    fallback: (0, a.jsx)(V.C, { onClick: ec, disabled: !(null == k ? void 0 : k.isAvailable), variant: z.I.ARTIST, onOpenMenuChange: v }),
                                }),
                            (0, a.jsx)(Y.H, { disabled: !k, shareLink: ea, entityMeta: e_ }),
                            eh &&
                                (0, a.jsx)($.WithOffline, {
                                    fallback: (0, a.jsx)(u.Dr, {
                                        onClick: ed,
                                        icon: (0, a.jsx)(_.t, { variant: 'info', size: 'xxs' }),
                                        'data-test-id': c.Kq.artist.ARTIST_CONTEXT_MENU_ABOUT_ARTIST_BUTTON,
                                        children: eo,
                                    }),
                                }),
                            (0, a.jsx)($.WithOffline, {
                                fallback: (0, a.jsx)(M.D, {
                                    onClick: ee,
                                    isDisliked: null == k ? void 0 : k.isDisliked,
                                    disabled: !(null == k ? void 0 : k.isAvailable),
                                }),
                            }),
                        ],
                    });
                });
        },
        54243: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => n });
            var a = i(88800),
                r = i(4370),
                s = i(15077),
                l = i(42729);
            let n = (e) => {
                let { artist: t, closeToast: i } = e;
                return (0, a.jsx)(l.O, {
                    closeToast: i,
                    entityVariant: s.c.ARTIST,
                    entityUrl: t.url,
                    collectionUrl: r.Z.collectionArtists.href,
                    coverUri: t.coverUri,
                    entityTitle: t.name,
                    isLiked: t.isLiked,
                });
            };
        },
        56117: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => d });
            var a = i(88800),
                r = i(84961),
                s = i(74648),
                l = i(17392),
                n = i(19696),
                o = i(42551),
                c = i(72288);
            let d = (0, r.PA)((e) => {
                let { isDisliked: t, onClick: i, disabled: r, className: d } = e,
                    { user: _ } = (0, c.g)();
                return (0, a.jsx)(o.Dr, {
                    onClick: i,
                    className: d,
                    icon: (0, a.jsx)(n.t, { variant: t ? 'disliked' : 'dislike', size: 'xxs' }),
                    role: 'menuitemcheckbox',
                    'aria-checked': t,
                    disabled: r || !_.isAuthorized,
                    'data-test-id': l.S7.CONTEXT_MENU_DISLIKE_BUTTON,
                    children: (0, a.jsx)(s.A, { id: 'interface-actions.do-not-like' }),
                });
            });
        },
        59378: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => c });
            var a = i(88800),
                r = i(65724),
                s = i(84961),
                l = i(53548),
                n = i(34970),
                o = i.n(n);
            let c = (0, s.PA)((e) => {
                let {
                        className: t,
                        text: i = '',
                        maxTextLength: s,
                        minTextLength: n,
                        variant: c = 'input',
                        shouldFinishOnKeyPress: d = !1,
                        placeholder: _,
                        onChangeFinish: u,
                        withOutline: m = !1,
                        readOnly: h = !1,
                        'aria-label': x,
                        'data-test-id': A,
                    } = e,
                    [C, T] = (0, l.useState)(i),
                    S = (0, l.useRef)(!1),
                    k = (0, l.useRef)(null),
                    v = (0, l.useCallback)((e) => {
                        T(e.target.value);
                    }, []),
                    b = (0, l.useCallback)(
                        (e) => {
                            if (d && ['Enter', 'Escape'].includes(e.key)) {
                                var t;
                                ('Escape' === e.key && (S.current = !0), null == (t = e.currentTarget) || t.blur());
                            }
                        },
                        [d],
                    ),
                    g = (0, l.useCallback)(() => {
                        let e = C.trim();
                        S.current || (n && e.length < n) ? ((S.current = !1), null == u || u(i)) : null == u || u(e);
                    }, [C, S, n, u, i]);
                ((0, l.useEffect)(() => {
                    k.current && ((k.current.selectionStart = k.current.value.length), (k.current.selectionEnd = k.current.value.length));
                }, []),
                    (0, l.useLayoutEffect)(() => {
                        let e = k.current;
                        if (e) {
                            e.style.height = '0px';
                            let t = e.scrollHeight;
                            e.style.height = ''.concat(t, 'px');
                        }
                    }, [k, C]));
                let L = (0, l.useMemo)(() => ('textarea' === c ? (e) => (0, a.jsx)('textarea', { ref: k, rows: 6, ...e }) : (e) => (0, a.jsx)('input', { ...e })), [c]);
                return (0, a.jsx)(L, {
                    className: (0, r.$)(o().root, t, { [o().root_textarea]: 'textarea' === c, [o().root_outline]: m }),
                    type: 'text',
                    value: C,
                    readOnly: h,
                    maxLength: s,
                    onBlur: g,
                    onChange: v,
                    onKeyDown: b,
                    placeholder: _,
                    'aria-label': x,
                    autoFocus: !0,
                    'data-test-id': A,
                });
            });
        },
        64207: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => m });
            var a = i(88800),
                r = i(96706),
                s = i(53548),
                l = i(50987),
                n = i(19388),
                o = i(29595),
                c = i(74965),
                d = i(72288),
                _ = i(66943),
                u = i(54243);
            let m = (e) => {
                let { user: t } = (0, d.g)(),
                    { notify: i } = (0, c.l)(),
                    [m, h] = (0, s.useState)(!1),
                    { formatMessage: x } = (0, l.A)();
                return (0, s.useCallback)(async () => {
                    if (!e) return;
                    if (!t.isAuthorized) return void i((0, a.jsx)(_.h, { error: x({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (m) return;
                    let s = { ...(0, r.HO)(e), isLiked: !e.isLiked };
                    h(!0);
                    let l = await e.toggleLike();
                    (h(!1),
                        l === n.f.OK
                            ? i((0, a.jsx)(u.T, { artist: s }), { containerId: o.u.INFO })
                            : i((0, a.jsx)(_.h, { error: x({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [e, t.isAuthorized, m, x, i]);
            };
        },
        64247: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => l });
            var a = i(88800),
                r = i(15077),
                s = i(33719);
            let l = (e) => {
                let { artist: t, closeToast: i } = e;
                return (0, a.jsx)(s.k, {
                    closeToast: i,
                    entityVariant: r.c.ARTIST,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    entityTitle: t.name,
                    isPinned: t.isPinned,
                    radius: 'round',
                });
            };
        },
        74929: (e, t, i) => {
            'use strict';
            i.d(t, { p: () => d });
            var a = i(88800),
                r = i(53548),
                s = i(48686),
                l = i(94394),
                n = i(47934),
                o = i(10079);
            let c = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: r,
                        title: c,
                        description: d,
                        albums: _,
                        className: u,
                        containerClassName: m,
                        headerClassName: h,
                        viewAllActionLink: x,
                        headingRef: A,
                        headingVariant: C,
                        shouldSendAnalyticsOnLoaded: T,
                        playbackBlockId: S,
                        ...k
                    } = e;
                    return (
                        (0, s.W)({ enabled: !!T && !i }),
                        (0, a.jsx)(n.O, {
                            isShimmerVisible: i,
                            isShimmerActive: r,
                            className: u,
                            headerClassName: h,
                            containerClassName: m,
                            ref: t,
                            title: c,
                            description: d,
                            viewAllActionLink: x,
                            headingRef: A,
                            headingVariant: C,
                            ...k,
                            children:
                                null == _
                                    ? void 0
                                    : _.map((e, t) =>
                                          (0, a.jsx)(
                                              l.B,
                                              {
                                                  objectType: e.mainObjectType,
                                                  objectId: String(e.id),
                                                  objectPosX: t + 1,
                                                  objectPosY: 1,
                                                  children: (0, a.jsx)(o.a, {
                                                      playbackBlockId: S,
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
                d = (0, r.forwardRef)((e, t) => (0, a.jsx)(c, { forwardRef: t, ...e }));
        },
        75729: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 5699));
        },
        77455: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => u });
            var a = i(88800),
                r = i(96706),
                s = i(53548),
                l = i(50987),
                n = i(29595),
                o = i(74965),
                c = i(72288),
                d = i(66943),
                _ = i(64247);
            let u = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, o.l)(),
                    { formatMessage: u } = (0, l.A)(),
                    [m, h] = (0, s.useState)(!1);
                return (0, s.useCallback)(async () => {
                    if (!e) return;
                    if (!t.isAuthorized) return void i((0, a.jsx)(d.h, { error: u({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: n.u.ERROR });
                    if (m) return;
                    let s = { ...(0, r.HO)(e), isPinned: !e.isPinned };
                    h(!0);
                    let l = await e.togglePin();
                    (h(!1),
                        l
                            ? i((0, a.jsx)(_.l, { artist: s }), { containerId: n.u.INFO })
                            : i((0, a.jsx)(d.h, { error: u({ id: 'error-messages.error-during-action' }) }), { containerId: n.u.ERROR }));
                }, [e, t.isAuthorized, m, u, i]);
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
        86535: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => r });
            var a = i(64284),
                r = (function (e) {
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
        89544: (e) => {
            e.exports = {
                root: 'CarouselControls_root__E_hwc',
                control: 'CarouselControls_control__L8t4i',
                control_hidden: 'CarouselControls_control_hidden__pLrn6',
                control_withSecondaryColor: 'CarouselControls_control_withSecondaryColor__KqSEN',
            };
        },
        91959: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => r });
            var a = i(58217);
            let r = (e) => {
                let { artist: t, callback: i, shouldHistoryBack: r } = e;
                return (0, a.l)({ entity: t, callback: i, modalBehavior: void 0 === r ? void 0 : { shouldHistoryBack: r }, preventDefaultWhenSafe: !0 });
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
                5389, 4262, 692, 3089, 3418, 1191, 3776, 8099, 6706, 4771, 4487, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 9306, 2837, 5613, 5200,
                1424, 3317, 5847, 2591, 3291, 79, 5703, 763, 2670, 7358,
            ],
            () => e((e.s = 75729)),
        ),
            (_N_E = e.O()));
    },
]);

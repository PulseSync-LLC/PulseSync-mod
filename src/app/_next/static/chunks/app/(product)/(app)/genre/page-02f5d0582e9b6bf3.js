(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6902],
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
        3046: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 9133));
        },
        6322: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => l });
            var r = i(88800),
                a = i(15077),
                s = i(33719);
            let l = (e) => {
                let { playlist: t, closeToast: i } = e;
                return (0, r.jsx)(s.k, {
                    closeToast: i,
                    entityVariant: a.c.PLAYLIST,
                    entityUrl: t.url,
                    coverUri: t.coverUri,
                    entityTitle: t.title,
                    isPinned: t.isPinned,
                    radius: 's',
                });
            };
        },
        6801: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { M: () => r }),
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
                        (e.EXCLAMATION_ICON = 'exclamationIcon'),
                        (e.SUBSTITUTED_ICON = 'substitutedIcon'));
                    // for PulseSync: END substituted-track enum extension
                })(r || (r = {})));
        },
        9133: (e, t, i) => {
            'use strict';
            (i.r(t), i.d(t, { default: () => $ }));
            var r = i(88800),
                a = i(53548),
                s = i(58390),
                l = i(65724),
                o = i(84961),
                n = i(50987),
                c = i(80822),
                d = i(37848),
                u = i(31266),
                m = i(94394),
                h = i(72113),
                v = i(97674),
                _ = i(14847),
                p = i(74929),
                C = i(21256),
                k = i(69630),
                A = i(80715),
                S = i(86535),
                g = i(98427),
                f = i(46422),
                T = i(44230),
                x = i(37670),
                b = i(34961),
                L = i(53892),
                I = i(47934),
                R = i(93317),
                y = i(30144),
                j = i(72288),
                O = i(324),
                N = i(46511),
                E = i(13012),
                P = i(57297),
                B = i(2218),
                U = i(77863),
                w = i(45383),
                D = i(40883);
            async function M(e, t) {
                let { locale: i, fullUrl: r, url: a, tld: s, host: l } = t,
                    o = await (0, N.W)(i),
                    n = e.title.fullTitle,
                    c = o({ id: 'metadata.genre-title' }, { genreTitle: n }),
                    d = 'artists' in e ? e.artists : void 0,
                    u = (0, D.f)({ genreTitle: n, artists: d, messageFormatter: o }),
                    m = new URL(''.concat('', '/meta/og-image.png'), 'https://'.concat(l)).href;
                return {
                    title: c,
                    description: u,
                    openGraph: (0, P.i)({
                        ogTitle: (0, E.N)(n),
                        ogDescription: u,
                        fullUrl: null != r ? r : '',
                        locale: i,
                        siteName: o({ id: 'metadata.yandex-music' }),
                        ogImage: m,
                    }),
                    twitter: (0, B.H)({ cardType: U.W.APP, title: c, url: null != a ? a : '', appName: o({ id: 'metadata.yandex-music' }) }),
                    appLinks: (0, O.X)({
                        additional: { tld: s, url: null != a ? a : '', fullUrl: null != r ? r : '', host: l },
                        appName: o({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, w.S)('/genre/:metatagId', t.tld, { params: { metatagId: e.id } }),
                };
            }
            var F = i(70278),
                z = i(59918),
                H = i(68495),
                K = i(75021),
                Y = i.n(K);
            let W = (0, o.PA)((e) => {
                let { metatagId: t, preloadedMeta: i } = e,
                    o = (0, b.s)(L.n.GENRE),
                    { formatMessage: O } = (0, n.A)(),
                    { contentScrollRef: N, setContentScrollRef: E } = (0, T.g)(),
                    P = (0, f.W)();
                return (o.isNotFound && (0, s.notFound)(),
                (0, a.useEffect)(
                    () => () => {
                        o.reset();
                    },
                    [o],
                ),
                (0, x.J)(o.isResolved),
                ((e) => {
                    let { fullscreenVideoPlayer: t } = (0, j.g)(),
                        i = null == e ? void 0 : e.fullTitle,
                        r = null == e ? void 0 : e.isResolved,
                        s = null == e ? void 0 : e.isRejected,
                        l = (0, a.useCallback)(
                            (t) =>
                                s
                                    ? {}
                                    : e && r && i
                                      ? M(
                                            ((e) => ({
                                                id: '',
                                                title: { title: '', fullTitle: e.fullTitle || '' },
                                                liked: !1,
                                                tracks: [],
                                                artists: e.artists.map(z.N),
                                                composers: [],
                                                albums: e.albums.map(F.f),
                                                playlists: e.playlists.map(H.J),
                                            }))(e),
                                            t,
                                        )
                                      : void 0,
                            [e, i, r, s],
                        );
                    (0, y.C)(t.modal.isOpened ? null : l);
                })(o),
                t && o.isNeededToLoad && (0, a.use)(o.getData({ id: t, preloadedMeta: i })),
                o.isRejected && !o.isNotFound)
                    ? (0, r.jsx)(_.SomethingWentWrong, {})
                    : (0, r.jsx)(d.a, {
                          shouldTrackIncomingDeeplink: !0,
                          pageId: c.AppScreen.Genre,
                          mainObjectType: c.DomainObjectType.MetaTag,
                          mainObjectId: t,
                          pageIdForFrom: g.b.GENRE,
                          children: (0, r.jsxs)(k.h, {
                              scrollElement: N,
                              outerTitle: o.fullTitle,
                              children: [
                                  (0, r.jsx)(R.Y, {
                                      variant: R.V.TEXT,
                                      withForwardControl: !1,
                                      withBackwardControl: P.canBack,
                                      children: (0, r.jsx)(v.t, { variant: 'h2', weight: 'bold', size: 'xl', lineClamp: 1, children: o.fullTitle }),
                                  }),
                                  (0, r.jsx)(h.N, {
                                      className: Y().root,
                                      containerClassName: Y().content,
                                      ref: E,
                                      children: (0, r.jsxs)('div', {
                                          className: Y().carouselBlocks,
                                          children: [
                                              o.hasPlaylists &&
                                                  (0, r.jsx)(u.F, {
                                                      blockId: S.h.PLAYLISTS_CAROUSEL,
                                                      blockType: S.h.PLAYLISTS_CAROUSEL,
                                                      blockPosX: 1,
                                                      blockPosY: 1,
                                                      blockIdForFrom: S.h.PLAYLISTS_CAROUSEL,
                                                      objectsCount: o.playlists.length,
                                                      children: (0, r.jsx)(A.E, {
                                                          isShimmerVisible: o.isLoading,
                                                          isShimmerActive: !0,
                                                          headerClassName: (0, l.$)(Y().carouselBlockHeader, Y().carouselBlock),
                                                          containerClassName: Y().carouselBlock,
                                                          playlists: o.playlists,
                                                          title: O({ id: 'entity-names.popular-playlists' }),
                                                          viewAllActionLink: '/genre/'.concat(o.id, '/playlists'),
                                                      }),
                                                  }),
                                              o.hasAlbums &&
                                                  (0, r.jsx)(u.F, {
                                                      blockId: S.h.ALBUMS_CAROUSEL,
                                                      blockType: S.h.ALBUMS_CAROUSEL,
                                                      blockPosX: 1,
                                                      blockPosY: 2,
                                                      blockIdForFrom: S.h.ALBUMS_CAROUSEL,
                                                      objectsCount: o.albums.length,
                                                      children: (0, r.jsx)(p.p, {
                                                          isShimmerVisible: o.isLoading,
                                                          isShimmerActive: !0,
                                                          headerClassName: (0, l.$)(Y().carouselBlockHeader, Y().carouselBlock),
                                                          containerClassName: Y().carouselBlock,
                                                          albums: o.albums,
                                                          title: O({ id: 'entity-names.new-albums' }),
                                                          viewAllActionLink: '/genre/'.concat(o.id, '/albums'),
                                                      }),
                                                  }),
                                              o.hasArtists &&
                                                  (0, r.jsx)(u.F, {
                                                      blockId: S.h.ARTISTS_CAROUSEL,
                                                      blockType: S.h.ARTISTS_CAROUSEL,
                                                      blockPosX: 1,
                                                      blockPosY: 3,
                                                      blockIdForFrom: S.h.ARTISTS_CAROUSEL,
                                                      objectsCount: o.artists.length,
                                                      children: (0, r.jsx)(I.O, {
                                                          isShimmerVisible: o.isLoading,
                                                          isShimmerActive: !0,
                                                          isShimmerCentered: !0,
                                                          isShimmerRounded: !0,
                                                          headerClassName: (0, l.$)(Y().carouselBlockHeader, Y().carouselBlock),
                                                          containerClassName: Y().carouselBlock,
                                                          title: O({ id: 'entity-names.popular-artists' }),
                                                          viewAllActionLink: '/genre/'.concat(o.id, '/artists'),
                                                          children: o.artists.map((e, t) =>
                                                              (0, r.jsx)(
                                                                  m.B,
                                                                  {
                                                                      objectType: c.DomainObjectType.Artist,
                                                                      objectId: e.id,
                                                                      objectPosX: t + 1,
                                                                      objectPosY: 1,
                                                                      children: (0, r.jsx)(C.a, { artist: e, contentLinesCount: 3 }),
                                                                  },
                                                                  e.id,
                                                              ),
                                                          ),
                                                      }),
                                                  }),
                                          ],
                                      }),
                                  }),
                              ],
                          }),
                      });
            });
            var V = i(1952);
            let G = () => {
                    let { formatMessage: e } = (0, n.A)(),
                        { contentScrollRef: t, setContentScrollRef: i } = (0, T.g)(),
                        a = (0, f.W)();
                    return (0, r.jsxs)(k.h, {
                        scrollElement: t,
                        children: [
                            (0, r.jsx)(R.Y, {
                                variant: R.V.TEXT,
                                withForwardControl: !1,
                                withBackwardControl: a.canBack,
                                children: (0, r.jsx)(V.W, { className: Y().shimmerTitle, radius: 'l' }),
                            }),
                            (0, r.jsx)(h.N, {
                                className: Y().root,
                                containerClassName: Y().content,
                                ref: i,
                                children: (0, r.jsxs)('div', {
                                    className: Y().carouselBlocks,
                                    children: [
                                        (0, r.jsx)(A.E, {
                                            isShimmerVisible: !0,
                                            isShimmerActive: !0,
                                            headerClassName: (0, l.$)(Y().carouselBlockHeader, Y().carouselBlock),
                                            containerClassName: Y().carouselBlock,
                                            title: e({ id: 'entity-names.popular-playlists' }),
                                        }),
                                        (0, r.jsx)(p.p, {
                                            isShimmerVisible: !0,
                                            isShimmerActive: !0,
                                            headerClassName: (0, l.$)(Y().carouselBlockHeader, Y().carouselBlock),
                                            containerClassName: Y().carouselBlock,
                                            title: e({ id: 'entity-names.new-albums' }),
                                        }),
                                        (0, r.jsx)(I.O, {
                                            isShimmerVisible: !0,
                                            isShimmerActive: !0,
                                            isShimmerCentered: !0,
                                            isShimmerRounded: !0,
                                            headerClassName: (0, l.$)(Y().carouselBlockHeader, Y().carouselBlock),
                                            containerClassName: Y().carouselBlock,
                                            title: e({ id: 'entity-names.popular-artists' }),
                                        }),
                                    ],
                                }),
                            }),
                        ],
                    });
                },
                $ = () => {
                    let e = (0, s.useSearchParams)().get('metatagId');
                    return (e || (0, s.notFound)(), (0, r.jsx)(a.Suspense, { fallback: (0, r.jsx)(G, {}), children: (0, r.jsx)(W, { metatagId: e }) }));
                };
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
                    function (a, s) {
                        if (i.length > 0) {
                            var l = i.indexOf(this);
                            (~l ? i.splice(l + 1) : i.push(this), ~l ? r.splice(l, 1 / 0, a) : r.push(a), ~i.indexOf(s) && (s = t.call(this, a, s)));
                        } else i.push(s);
                        return null == e ? s : e.call(this, a, s);
                    }
                );
            }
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
        17533: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => u });
            var r = i(53548),
                a = i(97342),
                s = i(58779),
                l = i(21450),
                o = i(98504),
                n = i(64179),
                c = i(21646),
                d = i(61647);
            let u = (0, s.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(l.I),
                    { hash: t } = (0, n.g)(),
                    { screen: i, tab: s } = (0, c.j)();
                return (0, d.c)((r) => {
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
                            ...(s ?? o.Ve),
                        });
                });
            });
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
        18486: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => S });
            var r = i(88800),
                a = i(65724),
                s = i(53548),
                l = i(80822),
                o = i(48686),
                n = i(7600),
                c = i(17392),
                d = i(19696),
                u = i(74402),
                m = i(15757),
                h = i(1952),
                v = i(97674),
                _ = i(24767),
                p = i(91292),
                C = i(16782),
                k = i.n(C);
            let A = (e) => {
                    let {
                        className: t,
                        coverUrl: i,
                        labeledForId: C,
                        subTitle: A,
                        title: S,
                        description: g,
                        viewAllActionLink: f,
                        controls: T,
                        titleSize: x = 'm',
                        coverBackgroundColor: b,
                        coverRadius: L = 's',
                        titleClassName: I,
                        titleLineClamp: R,
                        fallbackIconVariant: y,
                        available: j = !0,
                        onViewAllAction: O,
                        titleChildren: N,
                        children: E,
                        headingRef: P,
                        coverContainerClassName: B,
                        headingVariant: U = 'h3',
                        withDescriptionWidthLimit: w = !0,
                        isShimmerVisible: D,
                        isShimmerActive: M,
                        withCover: F,
                        withDescription: z,
                        forwardRef: H,
                        shimmerCoverClassName: K,
                        shouldSendAnalyticsOnLoaded: Y,
                        ...W
                    } = e;
                    (0, o.W)({ enabled: !!Y });
                    let V = (0, s.useRef)(null),
                        G = i || F,
                        $ = g || z,
                        X = (0, s.useCallback)(() => {
                            V.current && 'focus' in V.current && V.current.focus();
                        }, []),
                        q = (0, n.S)(),
                        Z = (0, s.useCallback)(() => {
                            O ? O() : q({ to: l.AppScreen.Link });
                        }, [q, O]),
                        J = (0, s.useMemo)(
                            () =>
                                S && f && j
                                    ? (0, r.jsxs)(p.N, {
                                          className: k().title,
                                          containerClassName: k().linkContainer,
                                          textClassName: k().linkText,
                                          icon: (0, r.jsx)(d.t, { className: k().titleIcon, size: 'xs', variant: 'arrowRight' }),
                                          iconPosition: 'right',
                                          href: f,
                                          onClick: Z,
                                          'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                          children: [
                                              (0, r.jsx)(v.t, {
                                                  id: C,
                                                  className: (0, a.$)(k().heading, I),
                                                  variant: U,
                                                  size: x,
                                                  weight: 'bold',
                                                  lineClamp: R,
                                                  ref: P,
                                                  children: S,
                                              }),
                                              N,
                                          ],
                                      })
                                    : (0, r.jsxs)('div', {
                                          className: k().title,
                                          children: [
                                              (0, r.jsx)(v.t, {
                                                  id: C,
                                                  className: (0, a.$)(k().heading, I, { [k().heading_notAvailable]: !j }),
                                                  variant: U,
                                                  size: x,
                                                  weight: 'bold',
                                                  lineClamp: R,
                                                  ref: P,
                                                  'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                                  children: S,
                                              }),
                                              N,
                                          ],
                                      }),
                            [j, Z, P, U, C, S, I, R, x, f, N],
                        ),
                        Q = (0, s.useMemo)(() => (z && D ? (0, r.jsx)(h.W, { isActive: M, className: k().shimmerDescription }) : g), [z, D, g, M]),
                        ee = (0, s.useMemo)(
                            () =>
                                F && D
                                    ? (0, r.jsx)(h.W, { isActive: M, className: (0, a.$)(k().shimmerCover, K), radius: 's' })
                                    : (0, r.jsx)(u._, {
                                          src: i,
                                          fallbackIconVariant: y,
                                          style: { backgroundColor: b },
                                          className: k().cover,
                                          ref: V,
                                          onClick: X,
                                          fit: 'cover',
                                          withAvatarReplace: !0,
                                          fallbackIconSize: 's',
                                          'aria-hidden': !0,
                                          'data-test-id': c.S7.BLOCK_HEADER_COVER,
                                      }),
                            [b, i, y, X, M, D, K, F],
                        );
                    return (0, r.jsxs)('div', {
                        className: (0, a.$)(k().root, t),
                        ref: H,
                        ...W,
                        'data-test-id': c.S7.BLOCK_HEADER,
                        children: [
                            (0, r.jsxs)('div', {
                                className: k().start,
                                children: [
                                    G && (0, r.jsx)(m.t, { radius: L, className: (0, a.$)(k().coverContainer, B), children: ee }),
                                    (0, r.jsxs)('div', {
                                        className: k().textContainer,
                                        children: [
                                            A,
                                            J,
                                            $ &&
                                                (0, r.jsx)(_.t, {
                                                    id: ''.concat(C, '-description'),
                                                    variant: 'span',
                                                    type: 'text',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    lineClamp: w ? 2 : void 0,
                                                    className: (0, a.$)(k().description, { [k().description_widthLimit]: w }),
                                                    'data-test-id': c.S7.BLOCK_HEADER_DESCRIPTION,
                                                    children: Q,
                                                }),
                                        ],
                                    }),
                                ],
                            }),
                            T || E,
                        ],
                    });
                },
                S = (0, s.forwardRef)((e, t) => (0, r.jsx)(A, { forwardRef: t, ...e }));
        },
        21256: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => z });
            var r = i(88800),
                a = i(65724),
                s = i(84961),
                l = i(53548),
                o = i(50987),
                n = i(80822),
                c = i(84807),
                d = i(7600),
                u = i(52104),
                m = i(17392),
                h = i(18593),
                v = i(18755),
                _ = i(65840),
                p = i(71142),
                C = i(19696),
                k = i(15757),
                A = i(24767),
                S = i(91959),
                g = i(64207),
                f = i(77455),
                T = i(5407),
                x = i(57934),
                b = i(84384),
                L = i(4795),
                I = i(78940),
                R = i(55693),
                y = i(39079),
                j = i(72288),
                O = i(81877),
                N = i(49738),
                E = i(91292),
                P = i(56862),
                B = i(16704),
                U = i(56446),
                w = i(36207),
                D = i(48427),
                M = i(93434),
                F = i.n(M);
            let z = (0, s.PA)((e) => {
                let { artist: t, className: i, children: s, contentLinesCount: M, playbackBlockId: z, topTitleElement: H, bottomTitleElement: K } = e,
                    Y = (0, c.D)(),
                    {
                        trailer: W,
                        user: V,
                        paywall: { modal: G },
                    } = (0, j.g)(),
                    { from: $, utmLink: X } = (0, b.f)({ blockId: z, contextId: t.id, contextType: h.K.Artist }),
                    { formatMessage: q } = (0, o.A)(),
                    [Z, J] = (0, l.useState)(!1),
                    [Q, ee] = (0, l.useState)(!1),
                    [et, ei] = (0, l.useState)(!1),
                    { sendLikeSearchFeedback: er, sendNavigateSearchFeedback: ea, sendPlaySearchFeedback: es } = (0, R.z)(),
                    el = (0, d.S)(),
                    eo = (0, u.g)(),
                    en = (0, g.K)(t),
                    ec = (0, f.A)(t),
                    { id: ed, name: eu, coverUri: em, isLiked: eh } = t,
                    ev = (0, I.Z)(t.url),
                    [e_, ep] = (0, l.useState)(!1),
                    eC = (0, x.F)(),
                    ek = (0, T.P)(),
                    eA = (0, v.c)((e) => {
                        if ((e.stopPropagation(), ek())) return void e.preventDefault();
                        (W.openArtistTrailer(t.id), eC(n.DomainObjectType.Artist, t.id));
                    }),
                    eS = (0, l.useMemo)(() => {
                        let e = q({ id: 'entity-names.artist-name' }, { artistName: eu }),
                            t = eh ? q({ id: 'entity-names.has-your-like' }) : '';
                        return ''.concat(e, ' ').concat(t);
                    }, [eu, eh, q]),
                    { isPlaying: eg, togglePlay: ef } = (0, y.D)({
                        playContextParams: { contextData: { type: h.K.Artist, meta: { id: Number(ed) }, from: $, utmLink: X }, loadContextMeta: !0 },
                    }),
                    eT = (0, S.S)({ artist: t, callback: ev }),
                    ex = (0, S.S)({ artist: t, callback: ef }),
                    eb = (0, v.c)((e) => {
                        (null == ea || ea(), el({ to: n.AppScreen.ArtistScreen }), eT(e));
                    }),
                    eL = (0, L.N)(),
                    eI = (0, v.c)(() => {
                        if (!ek()) {
                            if (eL) return void G.open();
                            (Z || eg || (J(!0), null == es || es()), ex(), eg || eo());
                        }
                    }),
                    eR = (0, v.c)(() => {
                        (Q || eh || (ee(!0), null == er || er()), en());
                    }),
                    ey = (0, v.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    ej = (0, v.c)((e) => {
                        (ei(e), ep(e));
                    }),
                    eO = (0, l.useMemo)(
                        () =>
                            (0, r.jsx)(
                                D.g,
                                {
                                    artist: t,
                                    onOpenChange: ej,
                                    open: et,
                                    onClick: ey,
                                    className: (0, a.$)(F().menuButton, F().control),
                                    size: 's',
                                    icon: (0, r.jsx)(C.t, { size: 'xxs', variant: 'more' }),
                                    'data-test-id': m.Kq.artist.ARTIST_CONTEXT_MENU_BUTTON,
                                },
                                t.getKey('ArtistContextMenu'),
                            ),
                        [t, ey, ej, et],
                    ),
                    eN = (0, l.useMemo)(() => {
                        var e;
                        if (null == t || null == (e = t.trailer) ? void 0 : e.isAvailable)
                            return (0, r.jsx)(
                                w.n,
                                {
                                    children: (0, r.jsx)(U.k, {
                                        className: (0, a.$)(F().trailerButton, F().control),
                                        radius: 'round',
                                        size: 's',
                                        iconSize: 'xxs',
                                        onClick: eA,
                                    }),
                                },
                                t.getKey('ArtistCardTrailerTooltip'),
                            );
                    }, [t, eA]),
                    eE = (0, l.useMemo)(
                        () =>
                            (0, r.jsx)(
                                P.O,
                                { onClick: ec, isPinned: t.isPinned, className: (0, a.$)(F().pinButton, F().control), withRipple: !1 },
                                t.getKey('PinButton'),
                            ),
                        [t, ec],
                    ),
                    eP = (0, _.L)(() => {
                        if (t.isAvailable)
                            return (0, r.jsx)(
                                p.h,
                                {
                                    isVisible: et || e_,
                                    className: F().controls,
                                    radius: 'round',
                                    playControl: (0, r.jsx)(
                                        B.D,
                                        {
                                            buttonVariant: 'default',
                                            withHover: !1,
                                            className: (0, a.$)(F().playButton, F().control),
                                            iconSize: 'xl',
                                            variant: 'filled',
                                            onClick: eI,
                                            isPlaying: eg,
                                            disabled: !t.isAvailableForPlaying,
                                        },
                                        t.getKey('PlayButton'),
                                    ),
                                    likeControl: (0, r.jsx)(
                                        N.c,
                                        {
                                            className: (0, a.$)(F().likeButton, F().control),
                                            isLiked: eh,
                                            onClick: eR,
                                            variant: 'default',
                                            size: 's',
                                            iconSize: 'xxs',
                                            disabled: !V.isAuthorized,
                                        },
                                        t.getKey('LikeButton'),
                                    ),
                                    menuControl: eO,
                                    pinControl: eE,
                                    trailerControl: eN,
                                },
                                t.getKey('ArtistCardControls'),
                            );
                    }),
                    eB = (0, l.useMemo)(
                        () =>
                            (0, r.jsx)(k.t, {
                                className: F().cover,
                                radius: 'round',
                                withShadow: !0,
                                'data-test-id': m.Kq.artist.ARTIST_CARD,
                                children: (0, r.jsxs)('div', {
                                    className: F().coverBlock,
                                    onClick: eb,
                                    children: [
                                        (0, r.jsx)(O.B, {
                                            className: F().image,
                                            src: em,
                                            size: 200,
                                            fit: 'cover',
                                            alt: eS,
                                            withAvatarReplace: !0,
                                            isAvailable: t.isAvailable,
                                            'aria-hidden': !0,
                                        }),
                                        eP,
                                    ],
                                }),
                            }),
                        [eb, em, eS, t.isAvailable, eP],
                    );
                return (0, r.jsx)(p.M, {
                    ref: Y,
                    className: (0, a.$)(F().root, i),
                    textPosition: 'center',
                    'aria-label': eS,
                    title: (0, r.jsxs)(r.Fragment, {
                        children: [
                            H,
                            (0, r.jsx)(A.t, {
                                variant: 'div',
                                type: 'entity',
                                size: 's',
                                weight: 'medium',
                                lineClamp: 2,
                                'aria-hidden': !0,
                                children: (0, r.jsx)(E.N, {
                                    className: F().titleLink,
                                    href: t.url,
                                    tabIndex: -1,
                                    'aria-label': eS,
                                    onClick: eb,
                                    'data-test-id': m.Kq.artist.ARTIST_TITLE,
                                    children: eu,
                                }),
                            }),
                            K,
                        ],
                    }),
                    srTitle: (0, r.jsx)(E.N, { className: F().srTitleLink, href: t.url, onClick: eb, children: eS }),
                    contentLinesCount: M,
                    view: eB,
                    'data-test-id': m.Kq.artist.ARTIST_ITEM,
                    children: s,
                });
            });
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
        24460: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => m });
            var r = i(88800),
                a = i(96706),
                s = i(53548),
                l = i(50987),
                o = i(29595),
                n = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(6322);
            let m = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, n.l)(),
                    { formatMessage: m } = (0, l.A)(),
                    [h, v] = (0, s.useState)(!1);
                return (0, s.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, r.jsx)(d.h, { error: m({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (h) return;
                    let s = { ...(0, a.HO)(e), url: e.url, isPinned: !e.isPinned };
                    v(!0);
                    let l = await e.togglePin();
                    (v(!1),
                        l
                            ? i((0, r.jsx)(u.l, { playlist: s }), { containerId: o.u.INFO })
                            : i((0, r.jsx)(d.h, { error: m({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [t.isAuthorized, h, e, i, m]);
            };
        },
        29201: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => a });
            var r = i(56018);
            let a = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                return e.map((e) => ((0, r.C)(e) ? e : void 0)).filter((e) => void 0 !== e);
            };
        },
        30832: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => l });
            var r = i(88800),
                a = i(15077),
                s = i(42729);
            let l = (e) => {
                let { playlist: t, closeToast: i } = e;
                return (0, r.jsx)(s.O, {
                    entityVariant: a.c.PLAYLIST,
                    entityUrl: t.url,
                    collectionUrl: '/collection',
                    entityTitle: t.title,
                    isLiked: t.isLiked,
                    closeToast: i,
                    coverUri: t.coverUri,
                });
            };
        },
        31764: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => m });
            var r = i(88800),
                a = i(65724),
                s = i(53548),
                l = i(17392),
                o = i(34431),
                n = i(31006),
                c = i(19696),
                d = i(89544),
                u = i.n(d);
            let m = (e) => {
                let {
                        carouselRef: t,
                        backwardControlClassName: i,
                        forwardControlClassName: d,
                        className: m,
                        withSecondaryColor: h,
                        buttonSize: v = 'xxxs',
                        buttonVariant: _ = 'outline',
                    } = e,
                    { swipeBackward: p, swipeForward: C, shouldBackwardButtonBeDisabled: k, shouldForwardButtonBeDisabled: A, shouldHideControls: S } = (0, o.Y)(t),
                    g = (0, s.useCallback)(
                        (e) => {
                            (p(), e.stopPropagation());
                        },
                        [p],
                    ),
                    f = (0, s.useCallback)(
                        (e) => {
                            (C(), e.stopPropagation());
                        },
                        [C],
                    );
                return (0, r.jsxs)('div', {
                    className: (0, a.$)(u().root, m),
                    'data-test-id': l.S7.CAROUSEL_CONTROLS,
                    children: [
                        (0, r.jsx)(n.t, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, a.$)(u().control, i, { [u().control_hidden]: S, [u().control_withSecondaryColor]: h }),
                            onClick: g,
                            size: v,
                            radius: 'round',
                            variant: _,
                            withRipple: !1,
                            icon: (0, r.jsx)(c.t, { size: 'xxs', variant: 'arrowLeft' }),
                            disabled: k,
                            'data-test-id': l.S7.CAROUSEL_CONTROLS_BACKWARD_BUTTON,
                        }),
                        (0, r.jsx)(n.t, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, a.$)(u().control, d, { [u().control_hidden]: S, [u().control_withSecondaryColor]: h }),
                            onClick: f,
                            size: v,
                            radius: 'round',
                            variant: _,
                            withRipple: !1,
                            icon: (0, r.jsx)(c.t, { size: 'xxs', variant: 'arrowRight' }),
                            disabled: A,
                            'data-test-id': l.S7.CAROUSEL_CONTROLS_FORWARD_BUTTON,
                        }),
                    ],
                });
            };
        },
        34431: (e, t, i) => {
            'use strict';
            i.d(t, { Y: () => s });
            var r = i(53548),
                a = i(61013),
                s = (e) => {
                    let [t, i] = (0, r.useState)(!0),
                        [s, l] = (0, r.useState)(!0),
                        o = () => {
                            let t = e?.current;
                            t && (i(0 === t.scrollLeft), l(t.scrollWidth - t.scrollLeft <= t.offsetWidth + 10));
                        };
                    ((0, r.useEffect)(() => {
                        o();
                    }, [e, o]),
                        (0, r.useEffect)(() => {
                            let t = e?.current;
                            return (
                                t?.addEventListener('scroll', o),
                                window.addEventListener('resize', o),
                                () => {
                                    (t?.removeEventListener('scroll', o), window.removeEventListener('resize', o));
                                }
                            );
                        }, [e, o]));
                    let n = (0, r.useMemo)(
                        () =>
                            (0, a.A)(
                                () => {
                                    e && e.current && (e.current.scrollLeft += e.current.offsetWidth / 2);
                                },
                                420,
                                { trailing: !1 },
                            ),
                        [e],
                    );
                    return {
                        swipeBackward: (0, r.useMemo)(
                            () =>
                                (0, a.A)(
                                    () => {
                                        e && e.current && (e.current.scrollLeft -= e.current.offsetWidth / 2);
                                    },
                                    420,
                                    { trailing: !1 },
                                ),
                            [e],
                        ),
                        swipeForward: n,
                        shouldBackwardButtonBeDisabled: t,
                        shouldForwardButtonBeDisabled: s,
                        shouldHideControls: t && s,
                    };
                };
        },
        35962: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => s });
            var r = i(88800),
                a = i(37770);
            let s = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                return Array.from({ length: 9 }, (t, i) => (0, r.jsx)(a.V, { ...e }, i));
            };
        },
        41039: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { Q: () => r }),
                (function (e) {
                    ((e.FROM_ALBUM_COVER = 'from-album-cover'), (e.FROM_ARTIST_PHOTOS = 'from-artist-photos'), (e.PIC = 'pic'), (e.MOSAIC = 'mosaic'));
                })(r || (r = {})));
        },
        43861: (e, t, i) => {
            'use strict';
            i.d(t, { B: () => ei });
            var r = i(88800),
                a = i(65724),
                s = i(84961),
                l = i(53548),
                o = i(50987),
                n = i(80822),
                c = i(84807),
                d = i(7600),
                u = i(52104),
                m = i(17392),
                h = i(18593),
                v = i(18755),
                _ = i(65840),
                p = i(71142),
                C = i(19696),
                k = i(15757),
                A = i(24767),
                S = i(13946),
                g = i(85902),
                f = i(24460),
                T = i(5407),
                x = i(57934),
                b = i(84384),
                L = i(4795),
                I = i(78940),
                R = i(55693),
                y = i(39079),
                j = i(72288),
                O = i(86298),
                N = i(81877),
                E = i(49738),
                P = i(91292),
                B = i(56862),
                U = i(16704),
                w = i(56446),
                D = i(36207),
                M = i(47513),
                F = i(31266),
                z = i(94394),
                H = i(42551),
                K = i(48749),
                Y = i(22505),
                W = i(95210),
                V = i(46936),
                G = i(97956),
                $ = i(93091),
                X = i(27817),
                q = i(9618),
                Z = i(15425);
            // for PulseSync: BEGIN import the download icon for playlist menu actions
            var pulseSyncPlaylistDownloadIcons = C;
            // for PulseSync: END import the download icon for playlist menu actions
            // for PulseSync: BEGIN imports for native addon context menu items
            var pulseSyncMenuJsx = r,
                pulseSyncMenuItems = H,
                pulseSyncMenuIcons = pulseSyncPlaylistDownloadIcons;
            // for PulseSync: END imports for native addon context menu items
            // for PulseSync: BEGIN refresh the playlist menu when native addon slots change
            const PulseSyncPlaylistMenuItems = (0, s.PA)(({ inject, items }) => {
                const [, refresh] = (0, l.useReducer)((revision) => revision + 1, 0);
                (0, l.useEffect)(() => {
                    const onNativeSlotChange = (event) => {
                        if (event.detail === 'playlistContextMenu') refresh();
                    };
                    document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    refresh();
                    return () => document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                }, []);
                return inject(items);
            });
            const pulseSyncRenderMenuItems = (inject, items) => (0, pulseSyncMenuJsx.jsx)(PulseSyncPlaylistMenuItems, { inject, items });
            // for PulseSync: END refresh the playlist menu when native addon slots change
            let J = (0, s.PA)((e) => {
                    let { playlist: t } = e,
                        { trailer: i } = (0, j.g)(),
                        { shouldShowBuySubscriptionModal: a, showBuySubscriptionModal: s } = (0, q.q)(),
                        l = (0, T.P)(),
                        o = (0, d.S)(),
                        c = (0, v.c)(() => {
                            if (a) return void s();
                            l() || (i.openPlaylistTrailer(t.id), o({ to: n.AppScreen.TrailerScreen }));
                        });
                    return (0, r.jsx)(Z.N, { onClick: c, disabled: !t.isAvailable });
                }),
                Q = (0, s.PA)((e) => {
                    var t;
                    let { playlist: i, onOpenChange: a, open: s, ...l } = e,
                        {
                            experiments: c,
                            settings: { isMobile: d },
                            user: u,
                        } = (0, j.g)(),
                        h = (0, g.K)(i),
                        v = (0, f.A)(i),
                        { formatMessage: _ } = (0, o.A)(),
                        p = c.checkExperiment(G.z.WebEditorsFeatures, 'on'),
                        C = (0, K.A)({ entityVariant: V.D.PLAYLIST, urlParams: { id: i.uid, kind: i.kind } });
                    // for PulseSync: BEGIN playlist context and native addon menu item rendering
                    const pulseSyncInjectPlaylistMenuItems = (items) =>
                        window.pulsesyncApi?.injectNativeSlotItems?.('playlistContextMenu', items, {
                            eventDetail: {
                                id: String(i.kind ?? i.id),
                                uuid: String(i.uuid ?? ''),
                                url: String(i.url ?? ''),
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
                                            a?.(!1);
                                        },
                                        children: label,
                                        'data-pulsesync-addon-menu-item': '',
                                    },
                                    key,
                                );
                            },
                        }) ?? items;
                    // for PulseSync: END playlist context and native addon menu item rendering
                    return (
                        (0, W.N)(s),
                        (0, r.jsxs)(H.W1, {
                            title: i.title,
                            onOpenChange: a,
                            open: s,
                            offsetOptions: 10,
                            isMobile: d,
                            ariaLabel: _({ id: 'interface-actions.context-menu' }),
                            containerDataTestId: m.Kq.playlist.PLAYLIST_CONTEXT_MENU,
                            ...l,
                            // for PulseSync: BEGIN inject native addon items into the playlist context menu
                            children: pulseSyncRenderMenuItems(pulseSyncInjectPlaylistMenuItems, [
                                p && (0, r.jsx)(Y.d, { entityVariant: V.D.PLAYLIST, adminUrl: i.isFavouritePlaylist ? void 0 : C }),
                                !d && (0, r.jsx)(X.L, { onClick: v, isPinned: i.isPinned }),
                                !i.isFavouritePlaylist && (0, r.jsx)($.T, { onClick: h, isLiked: i.isLiked, disabled: !u.isAuthorized }),
                                // for PulseSync: BEGIN download-to-file action in the playlist context menu
                                (i.tracksCount ?? 1) > 0 &&
                                    (0, r.jsx)(H.Dr, {
                                        onClick: i.downloadToFile,
                                        icon: (0, r.jsx)(pulseSyncPlaylistDownloadIcons.t, { variant: 'download', size: 'xxs' }),
                                        children: 'Скачать в файл',
                                    }),
                                // for PulseSync: END download-to-file action in the playlist context menu
                                (null == (t = i.trailer) ? void 0 : t.isAvailable) &&
                                    (0, r.jsx)(F.F, {
                                        blockType: n.EntityTypes.Menu,
                                        blockId: n.EntityTypes.Menu,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, r.jsx)(z.B, {
                                            objectType: n.DomainObjectType.Playlist,
                                            objectId: i.id,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, r.jsx)(J, { playlist: i }),
                                        }),
                                    }),
                            ]),
                            // for PulseSync: END inject native addon items into the playlist context menu
                        })
                    );
                });
            var ee = i(17657),
                et = i.n(ee);
            let ei = (0, s.PA)((e) => {
                let { className: t, playlist: i, children: s, contentLinesCount: F, playbackBlockId: z, customDescription: H, onCoverMouseDown: K } = e,
                    Y = (0, c.D)(),
                    {
                        trailer: W,
                        user: V,
                        paywall: { modal: G },
                    } = (0, j.g)(),
                    { from: $, utmLink: X } = (0, b.f)({ blockId: z, contextId: i.uuid, contextType: h.K.Playlist }),
                    { formatMessage: q } = (0, o.A)(),
                    { sendLikeSearchFeedback: Z, sendNavigateSearchFeedback: J, sendPlaySearchFeedback: ee } = (0, R.z)(),
                    [ei, er] = (0, l.useState)(!1),
                    [ea, es] = (0, l.useState)(!1),
                    [el, eo] = (0, l.useState)(!1),
                    en = (0, M.r)(i),
                    ec = (0, g.K)(i),
                    ed = (0, f.A)(i),
                    eu = (0, d.S)(),
                    em = (0, u.g)(),
                    eh = (0, I.Z)(i.url),
                    ev = (0, x.F)(),
                    e_ = (0, T.P)(),
                    ep = (0, v.c)((e) => {
                        if ((e.stopPropagation(), e_())) return void e.preventDefault();
                        (W.setUtmLink(X), W.openPlaylistTrailer(i.id), ev(n.DomainObjectType.Playlist, i.id));
                    }),
                    [eC, ek] = (0, l.useState)(!1),
                    { isPlaying: eA, togglePlay: eS } = (0, y.D)({
                        playContextParams: { contextData: { type: h.K.Playlist, meta: { id: i.id, uuid: i.uuid }, from: $, utmLink: X }, loadContextMeta: !0 },
                    }),
                    eg = (0, v.c)(() => {
                        (eu({ to: n.AppScreen.PlaylistScreen }), null == J || J());
                    }),
                    ef = (0, v.c)((e) => {
                        (eg(), eh(e));
                    }),
                    eT = (0, L.N)(),
                    ex = (0, v.c)(() => {
                        if (!e_()) {
                            if (eT) return void G.open();
                            (ei || eA || (er(!0), null == ee || ee()), eS(), eA || em());
                        }
                    }),
                    eb = (0, v.c)(() => {
                        (ea || i.isLiked || (es(!0), null == Z || Z()), ec());
                    }),
                    eL = (0, v.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    eI = (0, v.c)((e) => {
                        (eo(e), ek(e));
                    }),
                    eR = (0, l.useMemo)(() => {
                        var e;
                        return H
                            ? (0, r.jsx)(A.t, { variant: 'span', type: 'entity', size: 's', weight: 'medium', lineClamp: 2, children: H }, i.getKey('description'))
                            : (null == (e = i.artists) ? void 0 : e.length)
                              ? (0, r.jsx)(
                                    S.i,
                                    { className: et().artists, artists: i.artists, lineClamp: 1, linkClassName: et().artistLink, captionSize: 's' },
                                    i.getKey('description'),
                                )
                              : void 0;
                    }, [H, i]),
                    ey = (0, _.L)(() => {
                        if (!i.isFavouritePlaylist)
                            return (0, r.jsx)(
                                E.c,
                                {
                                    className: (0, a.$)(et().likeButton, et().control),
                                    isLiked: i.isLiked,
                                    onClick: eb,
                                    variant: 'default',
                                    size: 's',
                                    iconSize: 'xxs',
                                    disabled: !V.isAuthorized,
                                },
                                i.getKey('LikeButton'),
                            );
                    }),
                    ej = (0, l.useMemo)(() => {
                        var e;
                        if (null == i || null == (e = i.trailer) ? void 0 : e.isAvailable)
                            return (0, r.jsx)(
                                D.n,
                                {
                                    children: (0, r.jsx)(
                                        w.k,
                                        { className: (0, a.$)(et().trailerButton, et().control), radius: 'round', size: 's', iconSize: 'xxs', onClick: ep },
                                        i.getKey('TrailerButton'),
                                    ),
                                },
                                i.getKey('PlaylilstCardTrailerTooltip'),
                            );
                    }, [ep, i]),
                    eO = (0, l.useMemo)(
                        () =>
                            (0, r.jsx)(
                                B.O,
                                { onClick: ed, isPinned: i.isPinned, className: (0, a.$)(et().pinButton, et().control), withRipple: !1 },
                                i.getKey('PinButton'),
                            ),
                        [ed, i],
                    ),
                    eN = (0, l.useMemo)(
                        () =>
                            (0, r.jsx)(k.t, {
                                className: et().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': m.Kq.playlist.PLAYLIST_CARD,
                                children: (0, r.jsxs)('div', {
                                    className: et().coverBlock,
                                    onClick: ef,
                                    onMouseDown: K,
                                    children: [
                                        (0, r.jsx)(N.B, {
                                            className: et().image,
                                            src: i.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: en,
                                            withAvatarReplace: !0,
                                            'aria-hidden': !0,
                                        }),
                                        (0, r.jsx)(p.h, {
                                            isVisible: el || eC,
                                            className: et().controls,
                                            playControl: (0, r.jsx)(
                                                U.D,
                                                {
                                                    className: (0, a.$)(et().playButton, et().control),
                                                    buttonVariant: 'default',
                                                    withHover: !1,
                                                    iconSize: 'xl',
                                                    variant: 'filled',
                                                    onClick: ex,
                                                    isPlaying: eA,
                                                    disabled: !i.isAvailable,
                                                },
                                                i.getKey('PlayButton'),
                                            ),
                                            likeControl: ey,
                                            menuControl: (0, r.jsx)(
                                                Q,
                                                {
                                                    playlist: i,
                                                    onOpenChange: eI,
                                                    open: el,
                                                    onClick: eL,
                                                    className: (0, a.$)(et().menuButton, et().control),
                                                    icon: (0, r.jsx)(C.t, { size: 'xxs', variant: 'more' }),
                                                    size: 's',
                                                    'data-test-id': m.Kq.playlist.PLAYLIST_CONTEXT_MENU_BUTTON,
                                                },
                                                i.getKey('PlaylistContextMenu'),
                                            ),
                                            pinControl: eO,
                                            trailerControl: ej,
                                        }),
                                    ],
                                }),
                            }),
                        [ef, K, i, en, el, eC, ex, eA, ey, eI, eL, eO, ej],
                    ),
                    eE = !!i.actualLikesCount && !i.isLikesCountHidden;
                return (0, r.jsxs)(p.M, {
                    ref: Y,
                    'aria-label': en,
                    className: (0, a.$)(et().root, t),
                    title: (0, r.jsx)(A.t, {
                        variant: 'div',
                        type: 'entity',
                        size: 's',
                        weight: 'medium',
                        lineClamp: 2,
                        'aria-hidden': !0,
                        'data-test-id': m.Kq.playlist.PLAYLIST_TITLE,
                        children: (0, r.jsx)(P.N, { className: et().titleLink, href: i.url, tabIndex: -1, onClick: eg, children: i.title }),
                    }),
                    srTitle: (0, r.jsx)(P.N, { className: et().srTitleLink, href: i.url, onClick: eg, children: i.title }),
                    contentLinesCount: F,
                    view: eN,
                    description: eR,
                    'data-test-id': m.Kq.playlist.PLAYLIST_ITEM,
                    children: [
                        eE &&
                            (0, r.jsx)(O.x, {
                                ariaLabel: q({ id: 'entity-names.likes-counter' }, { counter: i.actualLikesCount }),
                                likesCount: i.actualLikesCount,
                                isLiked: i.isLiked,
                                handleLikeClick: ec,
                            }),
                        s,
                    ],
                });
            });
        },
        44084: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => s });
            var r = i(23877),
                a = i(74021);
            class s extends a.q {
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
        47513: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => s });
            var r = i(53548),
                a = i(50987);
            let s = (e) => {
                let { formatMessage: t } = (0, a.A)();
                return (0, r.useMemo)(() => {
                    let i = '';
                    e.isLiked && !e.actualLikesCount
                        ? (i = t({ id: 'entity-names.has-your-like' }))
                        : 'number' == typeof e.actualLikesCount &&
                          (i =
                              e.actualLikesCount > 0
                                  ? t({ id: 'entity-names.likes-counter' }, { counter: e.actualLikesCount })
                                  : t({ id: 'entity-names.likes-counter-empty' }));
                    let r = t({ id: 'entity-names.playlist-name' }, { playlistName: e.title });
                    return ''.concat(r, ' ').concat(i);
                }, [t, e]);
            };
        },
        47934: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => k });
            var r = i(88800),
                a = i(65724),
                s = i(53548),
                l = i(33580),
                o = i(80822),
                n = i(94394),
                c = i(65840),
                d = i(58205),
                u = i(1952),
                m = i(18486),
                h = i(31764),
                v = i(35962),
                _ = i(2350),
                p = i.n(_);
            let C = (e) => {
                    let {
                            forwardRef: t,
                            shimmerClassName: i,
                            isShimmerVisible: _,
                            isShimmerActive: C,
                            isShimmerWithSubcover: k,
                            isShimmerCentered: A,
                            isShimmerRounded: S,
                            title: g,
                            description: f,
                            coverUrl: T,
                            viewAllActionLink: x,
                            titleChildren: b,
                            headerChildren: L,
                            children: I,
                            className: R,
                            containerClassName: y,
                            headerClassName: j,
                            itemClassName: O,
                            showHeaderShimmer: N = !1,
                            showShimmerInfo: E = !0,
                            showControls: P = !0,
                            headingRef: B,
                            headingVariant: U,
                            customShimmer: w,
                            ...D
                        } = e,
                        M = (0, s.useId)(),
                        F = (0, s.useRef)(null),
                        z = (0, s.useMemo)(
                            () =>
                                N && _
                                    ? (0, r.jsx)('div', { className: j, children: (0, r.jsx)(u.W, { isActive: C, className: p().shimmerTitle, radius: 'l' }) })
                                    : g || f || b || L
                                      ? (0, r.jsx)(n.B, {
                                            objectType: o.DomainObjectType.Shortcut,
                                            objectId: String(x),
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, r.jsx)(m.T, {
                                                className: j,
                                                labeledForId: M,
                                                title: g,
                                                description: f,
                                                coverUrl: T,
                                                viewAllActionLink: x,
                                                controls: P && (0, r.jsx)(h.X, { className: p().controls, carouselRef: F }),
                                                headingRef: B,
                                                headingVariant: U,
                                                withDescription: !!f,
                                                titleChildren: b,
                                                children: L,
                                            }),
                                        })
                                      : void 0,
                            [T, f, j, B, U, M, C, _, P, N, g, b, L, x],
                        ),
                        H = (0, c.L)(() => w || (0, v.k)({ className: i, isActive: C, withInfo: E, withSubcover: k, centered: A, round: S }));
                    return (0, r.jsxs)('section', {
                        ref: t,
                        className: (0, a.$)(p().root, R),
                        ...(0, l.OZ)(D),
                        children: [
                            z,
                            (0, r.jsx)(d.F, {
                                className: y,
                                ref: F,
                                itemClassName: (0, a.$)(p().item, p().important, O),
                                'aria-labelledby': ''.concat(M, ' ').concat(M, '-description'),
                                children: _ ? H : I,
                            }),
                        ],
                    });
                },
                k = (0, s.forwardRef)((e, t) => (0, r.jsx)(C, { forwardRef: t, ...e }));
        },
        48427: (e, t, i) => {
            'use strict';
            i.d(t, { g: () => ee });
            var r = i(88800),
                a = i(84961),
                s = i(50987),
                l = i(80822),
                o = i(31266),
                n = i(94394),
                c = i(17392),
                d = i(18755),
                u = i(19696),
                m = i(42551),
                h = i(96706),
                v = i(53548),
                _ = i(19388),
                p = i(29595),
                C = i(74965),
                k = i(72288),
                A = i(66943),
                S = i(15757),
                g = i(12737),
                f = i(24767),
                T = i(59304),
                x = i(81877),
                b = i(85074),
                L = i.n(b);
            let I = (e) => {
                let { coverUri: t, title: i, isDisliked: a, closeToast: l } = e,
                    { formatMessage: o } = (0, s.A)(),
                    n = o(a ? { id: 'notifications-info.artist-unavailable-in-recommendations' } : { id: 'notifications-info.artist-available-in-recommendations' });
                return (0, r.jsx)(T.$, {
                    closeToast: l,
                    message: (0, r.jsxs)('div', {
                        className: L().message,
                        children: [
                            (0, r.jsx)(g.t, { children: (0, r.jsx)('p', { role: 'alert', 'aria-label': n }) }),
                            (0, r.jsx)(S.t, {
                                className: L().cover,
                                radius: 'round',
                                children: (0, r.jsx)(x.B, { className: L().image, src: t, alt: i, size: 100, fit: 'cover', withAvatarReplace: !0 }),
                            }),
                            (0, r.jsx)(f.t, { className: L().text, variant: 'div', type: 'controls', size: 'm', 'aria-hidden': !0, children: n }),
                        ],
                    }),
                });
            };
            var R = i(64207),
                y = i(77455),
                j = i(48749),
                O = i(22505),
                N = i(64284),
                E = i(98427),
                P = i(9618),
                B = i(95210),
                U = i(47964),
                w = i(46936),
                D = i(97956),
                M = i(98953),
                F = i(32721),
                z = i(18130),
                H = i(56117),
                K = i(93091),
                Y = i(27817),
                W = i(74064),
                V = i(81066),
                G = i(64546),
                $ = i(7600),
                X = i(18593),
                q = i(5407),
                Z = i(84384),
                J = i(15425);
            let Q = (0, a.PA)((e) => {
                    let { artist: t } = e,
                        { trailer: i } = (0, k.g)(),
                        { shouldShowBuySubscriptionModal: a, showBuySubscriptionModal: s } = (0, P.q)(),
                        o = (0, q.P)(),
                        n = (0, $.S)(),
                        { utmLink: c } = (0, Z.f)({ blockId: N.U.ARTIST, contextType: X.K.Artist, contextId: null == t ? void 0 : t.id }),
                        u = (0, d.c)(() => {
                            if (!o()) {
                                if (a) return void s();
                                (null == t ? void 0 : t.id) && (i.setUtmLink(c), i.openArtistTrailer(t.id), n({ to: l.AppScreen.TrailerScreen }));
                            }
                        });
                    return (0, r.jsx)(J.N, { onClick: u });
                }),
                ee = (0, a.PA)((e) => {
                    var t, i, a;
                    let { artist: S, onOpenChange: g, open: f, ...T } = e,
                        { shouldShowBuySubscriptionModal: x, showBuySubscriptionModal: b } = (0, P.q)(),
                        {
                            settings: { isMobile: L },
                            modals: { artistAboutModal: $ },
                            user: X,
                            experiments: q,
                        } = (0, k.g)(),
                        Z = (0, y.A)(S),
                        J = (0, R.K)(S),
                        ee = ((e) => {
                            let { user: t } = (0, k.g)(),
                                { notify: i } = (0, C.l)(),
                                [a, l] = (0, v.useState)(!1),
                                { formatMessage: o } = (0, s.A)();
                            return (0, d.c)(async () => {
                                if (!e) return;
                                if (!t.isAuthorized)
                                    return void i((0, r.jsx)(A.h, { error: o({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: p.u.ERROR });
                                if (a) return;
                                let s = { ...(0, h.HO)(e), isDisliked: !e.isDisliked };
                                l(!0);
                                let n = await e.toggleDislike();
                                (l(!1),
                                    n === _.f.OK
                                        ? i((0, r.jsx)(I, { coverUri: s.coverUri, title: s.name, isDisliked: s.isDisliked }), { containerId: p.u.INFO })
                                        : i((0, r.jsx)(A.h, { error: o({ id: 'error-messages.error-during-action' }) }), { containerId: p.u.ERROR }));
                            });
                        })(S),
                        et = ''.concat(N.U.ARTIST, '-').concat(null == S ? void 0 : S.id),
                        { formatMessage: ei } = (0, s.A)(),
                        { shareLink: er, pathname: ea } = (0, z.b)('/artist/:artistId', { params: { artistId: null != (i = null == S ? void 0 : S.id) ? i : '' } }),
                        es = (0, j.A)({ entityVariant: w.D.ARTIST, urlParams: { id: null == S ? void 0 : S.id } }),
                        { isPlaying: el, togglePlay: eo } = (0, U.B)({
                            seeds: null != (a = null == S ? void 0 : S.seeds) ? a : [],
                            pageIdForFrom: E.b.RADIO,
                            blockIdForFrom: et,
                            parentContextId: null == S ? void 0 : S.id,
                        }),
                        en = ei((null == S ? void 0 : S.isComposer) ? { id: 'artist.about-composer' } : { id: 'artist.about-artist' }),
                        ec = (0, d.c)(() => {
                            if (x && X.isAuthorized) return void b();
                            el || eo();
                        }),
                        ed = (0, d.c)(() => {
                            $.open(null == S ? void 0 : S.id);
                        });
                    (0, B.N)(f);
                    let eu = { variant: M.Y.ARTIST, id: null == S ? void 0 : S.id, title: null == S ? void 0 : S.name, path: ea },
                        em = q.checkExperiment(D.z.WebEditorsFeatures, 'on'),
                        eh = null == S || null == (t = S.trailer) ? void 0 : t.isAvailable,
                        ev = q.checkExperiment(D.z.WebNextArtistInfo, 'on'),
                        e_ = !q.checkExperiment(D.z.WebNextProductWithoutRecommendation, 'on');
                    return (0, r.jsxs)(m.W1, {
                        isMobile: L,
                        offsetOptions: 10,
                        open: f,
                        onOpenChange: g,
                        ariaLabel: ei({ id: 'interface-actions.context-menu' }),
                        containerDataTestId: c.Kq.artist.ARTIST_CONTEXT_MENU,
                        ...T,
                        children: [
                            em && (0, r.jsx)(G.WithOffline, { fallback: (0, r.jsx)(O.d, { entityVariant: w.D.ARTIST, adminUrl: es }) }),
                            !L && (0, r.jsx)(G.WithOffline, { fallback: (0, r.jsx)(Y.L, { onClick: Z, isPinned: null == S ? void 0 : S.isPinned }) }),
                            (0, r.jsx)(G.WithOffline, {
                                fallback: (0, r.jsx)(K.T, {
                                    onClick: J,
                                    isLiked: null == S ? void 0 : S.isLiked,
                                    disabled: !X.isAuthorized || !(null == S ? void 0 : S.isAvailable),
                                }),
                            }),
                            eh &&
                                (0, r.jsx)(G.WithOffline, {
                                    fallback: (0, r.jsx)(o.F, {
                                        blockType: l.EntityTypes.Menu,
                                        blockId: l.EntityTypes.Menu,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, r.jsx)(n.B, {
                                            objectType: l.DomainObjectType.Artist,
                                            objectId: null == S ? void 0 : S.id,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, r.jsx)(Q, { artist: S }),
                                        }),
                                    }),
                                }),
                            e_ &&
                                (0, r.jsx)(G.WithOffline, {
                                    fallback: (0, r.jsx)(V.C, { onClick: ec, disabled: !(null == S ? void 0 : S.isAvailable), variant: F.I.ARTIST, onOpenMenuChange: g }),
                                }),
                            (0, r.jsx)(W.H, { disabled: !S, shareLink: er, entityMeta: eu }),
                            ev &&
                                (0, r.jsx)(G.WithOffline, {
                                    fallback: (0, r.jsx)(m.Dr, {
                                        onClick: ed,
                                        icon: (0, r.jsx)(u.t, { variant: 'info', size: 'xxs' }),
                                        'data-test-id': c.Kq.artist.ARTIST_CONTEXT_MENU_ABOUT_ARTIST_BUTTON,
                                        children: en,
                                    }),
                                }),
                            (0, r.jsx)(G.WithOffline, {
                                fallback: (0, r.jsx)(H.D, {
                                    onClick: ee,
                                    isDisliked: null == S ? void 0 : S.isDisliked,
                                    disabled: !(null == S ? void 0 : S.isAvailable),
                                }),
                            }),
                        ],
                    });
                });
        },
        48686: (e, t, i) => {
            'use strict';
            i.d(t, { W: () => n });
            var r = i(53548),
                a = i(58779),
                s = i(64179),
                l = i(51360),
                o = i(74304);
            let n = (0, a.n)({ event: 'LandingBlock.Loaded', kind: 'hook', requiredScopes: ['screen', 'block'] }, ({ enabled: e = !0 } = {}) => {
                let t = (0, r.useRef)(!1),
                    i = (0, l.N)(),
                    { hash: a } = (0, s.g)(),
                    n = (0, o.w)(),
                    c = (0, r.useMemo)(() => (n ? i.createBlockReporter(n.snapshot) : null), [i, n]);
                (0, r.useEffect)(() => {
                    e && n && c && !t.current && c.loaded({ objectsCount: n.snapshot.block.objectsCount, viewUuid: n.block.loadedSession.start() }) && (t.current = !0);
                }, [e, a, c, n]);
            });
        },
        53470: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { $: () => r }),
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
                })(r || (r = {})));
        },
        54243: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => o });
            var r = i(88800),
                a = i(4370),
                s = i(15077),
                l = i(42729);
            let o = (e) => {
                let { artist: t, closeToast: i } = e;
                return (0, r.jsx)(l.O, {
                    closeToast: i,
                    entityVariant: s.c.ARTIST,
                    entityUrl: t.url,
                    collectionUrl: a.Z.collectionArtists.href,
                    coverUri: t.coverUri,
                    entityTitle: t.name,
                    isLiked: t.isLiked,
                });
            };
        },
        56018: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => a });
            let r = new Set(Object.values(i(6801).M)),
                a = (e) => 'string' == typeof e && r.has(e);
        },
        56117: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => d });
            var r = i(88800),
                a = i(84961),
                s = i(74648),
                l = i(17392),
                o = i(19696),
                n = i(42551),
                c = i(72288);
            let d = (0, a.PA)((e) => {
                let { isDisliked: t, onClick: i, disabled: a, className: d } = e,
                    { user: u } = (0, c.g)();
                return (0, r.jsx)(n.Dr, {
                    onClick: i,
                    className: d,
                    icon: (0, r.jsx)(o.t, { variant: t ? 'disliked' : 'dislike', size: 'xxs' }),
                    role: 'menuitemcheckbox',
                    'aria-checked': t,
                    disabled: a || !u.isAuthorized,
                    'data-test-id': l.S7.CONTEXT_MENU_DISLIKE_BUTTON,
                    children: (0, r.jsx)(s.A, { id: 'interface-actions.do-not-like' }),
                });
            });
        },
        58205: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => h });
            var r = i(18755),
                a = i(662),
                s = i(87819),
                l = i(25005),
                o = i(12540),
                n = i(53548),
                c = i(88800),
                d = { root: '_root_1d8u0_1', item: '_item_1d8u0_54' },
                u = (e) => {
                    let { className: t, itemClassName: i, children: r, ref: a, role: s, ...l } = e;
                    return (0, c.jsx)('ol', {
                        ref: a,
                        className: (0, o.t)(d.root, t),
                        ...l,
                        role: null != s ? s : 'list',
                        children: n.Children.map(r, (e) => (0, c.jsx)('li', { className: (0, o.t)(d.item, i), children: e })),
                    });
                },
                m = (e) => {
                    let {
                            ref: t,
                            children: i,
                            autoplay: { enabled: o, delay: d, stopOnMouseEnter: m, stopOnFocusIn: h, stopOnInteraction: v },
                            onPointerEnter: _,
                            onPointerLeave: p,
                            onPointerDown: C,
                            onPointerUp: k,
                            onPointerCancel: A,
                            onFocus: S,
                            onBlur: g,
                            onScroll: f,
                            onScrollEnd: T,
                            ...x
                        } = e,
                        { state: b, toggleTrue: L, toggleFalse: I } = (0, l.e)(!1),
                        { state: R, toggleTrue: y, toggleFalse: j } = (0, l.e)(!1),
                        { state: O, setState: N, toggleFalse: E } = (0, l.e)(!1),
                        { state: P, setState: B } = (0, l.e)(!1),
                        { state: U, setState: w } = (0, l.e)(!1),
                        { state: D, toggleTrue: M, toggleFalse: F } = (0, l.e)(!1),
                        { state: z, toggleTrue: H } = (0, l.e)(!1),
                        { state: K, setState: Y } = (0, l.e)(!1),
                        W = (0, n.useRef)(null),
                        V = (0, s.SV)([W, t]),
                        G = ((e) => {
                            let t = (0, n.useRef)(void 0),
                                i = (0, r.c)(e);
                            return (
                                (0, n.useEffect)(() => () => clearTimeout(t.current), []),
                                (0, r.c)((e) => {
                                    'onscrollend' in e || (clearTimeout(t.current), (t.current = setTimeout(i, 200)));
                                })
                            );
                        })(F),
                        $ = n.Children.count(i),
                        X = o && $ > 1 && P && U && !K && !((m && O) || (h && b) || (v && z) || R || D),
                        q = (0, r.c)((e) => {
                            (N('mouse' === e.pointerType), null == _ || _(e));
                        }),
                        Z = (0, r.c)((e) => {
                            (E(), j(), null == p || p(e));
                        }),
                        J = (0, r.c)((e) => {
                            (y(), H(), null == C || C(e));
                        }),
                        Q = (0, r.c)((e) => {
                            (j(), null == k || k(e));
                        }),
                        ee = (0, r.c)((e) => {
                            (j(), null == A || A(e));
                        }),
                        et = (0, r.c)((e) => {
                            (R || L(), null == S || S(e));
                        }),
                        ei = (0, r.c)((e) => {
                            (e.currentTarget.contains(e.relatedTarget) || I(), null == g || g(e));
                        }),
                        er = (0, r.c)((e) => {
                            (M(), G(e.currentTarget), null == f || f(e));
                        }),
                        ea = (0, r.c)((e) => {
                            (F(), null == T || T(e));
                        });
                    return (
                        (0, n.useEffect)(() => {
                            let e = matchMedia('(prefers-reduced-motion: reduce)'),
                                t = () => Y(e.matches);
                            return (t(), e.addEventListener('change', t), () => e.removeEventListener('change', t));
                        }, [Y]),
                        (0, n.useEffect)(() => {
                            let e = W.current;
                            if (!e) return;
                            let t = (0, a.Gv)((e) => {
                                B(e.isIntersecting && e.intersectionRatio > 0);
                            });
                            return (t.observe(e), () => t.disconnect());
                        }, [W, B]),
                        (0, n.useEffect)(() => {
                            let e = () => w('visible' === document.visibilityState);
                            return (document.addEventListener('visibilitychange', e), e(), () => document.removeEventListener('visibilitychange', e));
                        }, [w]),
                        (0, n.useEffect)(() => {
                            let e = W.current;
                            if (!e || !X) return;
                            let t = setInterval(() => {
                                let i = ((e) => {
                                    let t = e.scrollWidth - e.clientWidth;
                                    if (t <= 1) return;
                                    let i = getComputedStyle(e),
                                        r = parseFloat(i.scrollPaddingLeft) || 0,
                                        a = parseFloat(i.scrollPaddingRight) || 0,
                                        s = e.getBoundingClientRect().left + e.clientLeft,
                                        l = 0;
                                    for (let i of e.children) {
                                        let o = i.getBoundingClientRect(),
                                            n = getComputedStyle(i).scrollSnapAlign,
                                            c = o.left - s + e.scrollLeft,
                                            d = Math.max(0, Math.min(t, 'center' === n ? c + o.width / 2 - (e.clientWidth + r - a) / 2 : c - r));
                                        if (d > e.scrollLeft + 1) {
                                            l = d;
                                            break;
                                        }
                                    }
                                    if (!(1 >= Math.abs(l - e.scrollLeft))) return l;
                                })(e);
                                void 0 !== i && (clearInterval(t), M(), e.scrollTo({ left: i, behavior: 'smooth' }));
                            }, d);
                            return () => clearInterval(t);
                        }, [W, d, X, $, M]),
                        (0, c.jsx)(u, {
                            ref: V,
                            ...x,
                            onPointerEnter: q,
                            onPointerLeave: Z,
                            onPointerDown: J,
                            onPointerUp: Q,
                            onPointerCancel: ee,
                            onFocus: et,
                            onBlur: ei,
                            onScroll: er,
                            onScrollEnd: ea,
                            children: i,
                        })
                    );
                },
                h = (e) => {
                    let { autoplay: t, ...i } = e;
                    return t ? (0, c.jsx)(m, { ...i, autoplay: t }) : (0, c.jsx)(u, { ...i });
                };
        },
        59918: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => s });
            var r = i(41039),
                a = i(29201);
            let s = (e) => {
                var t, i, s, l, o;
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
                              alsoAlbums: (null == (s = e.counts) ? void 0 : s.compilations) || 0,
                              tracks: (null == (l = e.counts) ? void 0 : l.tracks) || 0,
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
        64207: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => h });
            var r = i(88800),
                a = i(96706),
                s = i(53548),
                l = i(50987),
                o = i(19388),
                n = i(29595),
                c = i(74965),
                d = i(72288),
                u = i(66943),
                m = i(54243);
            let h = (e) => {
                let { user: t } = (0, d.g)(),
                    { notify: i } = (0, c.l)(),
                    [h, v] = (0, s.useState)(!1),
                    { formatMessage: _ } = (0, l.A)();
                return (0, s.useCallback)(async () => {
                    if (!e) return;
                    if (!t.isAuthorized) return void i((0, r.jsx)(u.h, { error: _({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: n.u.ERROR });
                    if (h) return;
                    let s = { ...(0, a.HO)(e), isLiked: !e.isLiked };
                    v(!0);
                    let l = await e.toggleLike();
                    (v(!1),
                        l === o.f.OK
                            ? i((0, r.jsx)(m.T, { artist: s }), { containerId: n.u.INFO })
                            : i((0, r.jsx)(u.h, { error: _({ id: 'error-messages.error-during-action' }) }), { containerId: n.u.ERROR }));
                }, [e, t.isAuthorized, h, _, i]);
            };
        },
        64247: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => l });
            var r = i(88800),
                a = i(15077),
                s = i(33719);
            let l = (e) => {
                let { artist: t, closeToast: i } = e;
                return (0, r.jsx)(s.k, {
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
            var r;
            (i.d(t, { _: () => r }),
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
                })(r || (r = {})));
        },
        67317: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { T: () => r }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(r || (r = {})));
        },
        68495: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => a });
            var r = i(41039);
            let a = (e) => {
                var t;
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
                          cover: { uri: e.coverUri || '', type: r.Q.PIC, prefix: '', custom: !1 },
                          ogImage: e.coverUri || '',
                          tags: [],
                          likesCount: e.likesCount || 0,
                          generatedPlaylistType: e.generatedPlaylistType || '',
                          trailer: { available: !!(null == (t = e.trailer) ? void 0 : t.isAvailable) },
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
                          cover: { uri: '', type: r.Q.PIC, prefix: '', custom: !1 },
                          ogImage: '',
                          tags: [],
                          likesCount: 0,
                          generatedPlaylistType: '',
                          trailer: { available: !0 },
                      };
            };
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
        72113: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => d });
            var r = i(12540),
                a = i(70767),
                s = i(5332),
                l = i(53548),
                o = i(88800),
                n = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                c = (e) => {
                    let { forwardRef: t, className: i, containerClassName: l, children: c, ...d } = e,
                        u = (0, a.y)(t, null),
                        m = (0, s.L)({ listenIsScrolling: !0, elementRef: u });
                    return (0, o.jsx)('div', {
                        className: (0, r.t)(n.root, { [n.root_scrolling]: m, [n.root_notScrolling]: !m }, i),
                        ref: u,
                        ...d,
                        children: (0, o.jsx)('div', { className: (0, r.t)(n.container, l), children: c }),
                    });
                },
                d = (0, l.forwardRef)((e, t) => (0, o.jsx)(c, { forwardRef: t, ...e }));
        },
        74021: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => n });
            var r = i(14567),
                a = i(243),
                s = i(4199),
                l = i(33396);
            let o = () => 'SECRET';
            class n {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: i }) {
                    ((this.maxLogLevel = t), (this.secureFields = i), (this.additionalData = e));
                }
                formatMessage(e, t, i = {}, a) {
                    let s,
                        o = String(t instanceof Error && t.stack ? t.stack : t),
                        n = (0, l.A)({ ...this.additionalData, ...i });
                    return (Object.keys(n).length && (s = this.obfuscateData(n)), a) ? `${o} ${r(s)}` : [o, s];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, a.A)(e, t) && (0, s.A)(e, t, o());
                    return e;
                }
            }
        },
        74929: (e, t, i) => {
            'use strict';
            i.d(t, { p: () => d });
            var r = i(88800),
                a = i(53548),
                s = i(48686),
                l = i(94394),
                o = i(47934),
                n = i(10079);
            let c = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        title: c,
                        description: d,
                        albums: u,
                        className: m,
                        containerClassName: h,
                        headerClassName: v,
                        viewAllActionLink: _,
                        headingRef: p,
                        headingVariant: C,
                        shouldSendAnalyticsOnLoaded: k,
                        playbackBlockId: A,
                        ...S
                    } = e;
                    return (
                        (0, s.W)({ enabled: !!k && !i }),
                        (0, r.jsx)(o.O, {
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            className: m,
                            headerClassName: v,
                            containerClassName: h,
                            ref: t,
                            title: c,
                            description: d,
                            viewAllActionLink: _,
                            headingRef: p,
                            headingVariant: C,
                            ...S,
                            children:
                                null == u
                                    ? void 0
                                    : u.map((e, t) =>
                                          (0, r.jsx)(
                                              l.B,
                                              {
                                                  objectType: e.mainObjectType,
                                                  objectId: String(e.id),
                                                  objectPosX: t + 1,
                                                  objectPosY: 1,
                                                  children: (0, r.jsx)(n.a, {
                                                      playbackBlockId: A,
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
                d = (0, a.forwardRef)((e, t) => (0, r.jsx)(c, { forwardRef: t, ...e }));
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
        77451: (e, t, i) => {
            'use strict';
            i.d(t, { Jt: () => s, TF: () => o, hZ: () => l });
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
            function s(e) {
                return (function (e) {
                    for (var t = {}, i = e ? e.split('; ') : [], r = 0; r < i.length; r++) {
                        var a = i[r].split('='),
                            s = a.slice(1).join('=');
                        '"' === s[0] && (s = s.slice(1, -1));
                        try {
                            t[decodeURIComponent(a[0])] = s.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
                        } catch (e) {}
                    }
                    return t;
                })(document.cookie)[e];
            }
            function l(e, t, i) {
                var s;
                document.cookie =
                    ((s = r({ path: '/' }, i)),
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
                        })(s));
            }
            function o(e, t) {
                l(e, '', r(r({}, t), { expires: -1 }));
            }
        },
        77455: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => m });
            var r = i(88800),
                a = i(96706),
                s = i(53548),
                l = i(50987),
                o = i(29595),
                n = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(64247);
            let m = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, n.l)(),
                    { formatMessage: m } = (0, l.A)(),
                    [h, v] = (0, s.useState)(!1);
                return (0, s.useCallback)(async () => {
                    if (!e) return;
                    if (!t.isAuthorized) return void i((0, r.jsx)(d.h, { error: m({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (h) return;
                    let s = { ...(0, a.HO)(e), isPinned: !e.isPinned };
                    v(!0);
                    let l = await e.togglePin();
                    (v(!1),
                        l
                            ? i((0, r.jsx)(u.l, { artist: s }), { containerId: o.u.INFO })
                            : i((0, r.jsx)(d.h, { error: m({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [e, t.isAuthorized, h, m, i]);
            };
        },
        78126: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => m });
            var r = i(53548),
                a = i(97342),
                s = i(58779),
                l = i(21450),
                o = i(98504),
                n = i(68573),
                c = i(64179),
                d = i(21646),
                u = i(61647);
            let m = (0, s.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(l.I),
                    { hash: t } = (0, c.g)(),
                    { screen: i, tab: s } = (0, d.j)(),
                    m = (0, r.useContext)(n.k)?.session,
                    { current: h } = (0, r.useRef)(Symbol()),
                    v = !!i,
                    _ = (r) => {
                        if (!e || !m || !i?.pageId || void 0 === t || !v) return !1;
                        let l = {
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            skeletonId: i.skeletonId,
                            viewUuid: i.screenViewUuid,
                            ...(s ?? o.Ve),
                        };
                        return (r ? m.open(h, () => (0, a.Fn)(e, l)) : m.close(h, () => (0, a.PO)(e, l)), !0);
                    },
                    [p, C] = (0, r.useState)(() => ({ session: m, send: _, opened: !1 })),
                    k = p;
                (p.session !== m && C((k = { session: m, send: _, opened: !1 })),
                    (0, r.useInsertionEffect)(() => {
                        v && void 0 !== t && (k.send = _);
                    }, [k, t, v, _]));
                let A = (0, u.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, r.useEffect)(
                    () => (
                        A(k, !0),
                        () => {
                            (k.opened && A(k, !1), k.session?.release(h));
                        }
                    ),
                    [h, k, A],
                ),
                    (0, r.useEffect)(() => {
                        A(k, !0);
                    }, [k, t, v, A]));
            });
        },
        80715: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => u });
            var r = i(88800),
                a = i(53548),
                s = i(80822),
                l = i(48686),
                o = i(94394),
                n = i(47934),
                c = i(43861);
            let d = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        title: d,
                        description: u,
                        playlists: m,
                        containerClassName: h,
                        className: v,
                        headerClassName: _,
                        viewAllActionLink: p,
                        headingVariant: C,
                        shouldSendAnalyticsOnLoaded: k,
                        playbackBlockId: A,
                        ...S
                    } = e;
                    return (
                        (0, l.W)({ enabled: !!k && !i }),
                        (0, r.jsx)(n.O, {
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            className: v,
                            headerClassName: _,
                            containerClassName: h,
                            ref: t,
                            title: d,
                            description: u,
                            viewAllActionLink: p,
                            headingVariant: C,
                            ...S,
                            children:
                                null == m
                                    ? void 0
                                    : m.map((e, t) =>
                                          (0, r.jsx)(
                                              o.B,
                                              {
                                                  objectType: s.DomainObjectType.Playlist,
                                                  objectId: e.id,
                                                  objectPosX: t + 1,
                                                  objectPosY: 1,
                                                  children: (0, r.jsx)(c.B, { playlist: e, contentLinesCount: 3, playbackBlockId: A }),
                                              },
                                              e.key,
                                          ),
                                      ),
                        })
                    );
                },
                u = (0, a.forwardRef)((e, t) => (0, r.jsx)(d, { forwardRef: t, ...e }));
        },
        85074: (e) => {
            e.exports = {
                message: 'NotificationDislike_message__RoxZH',
                text: 'NotificationDislike_text__fJHts',
                cover: 'NotificationDislike_cover__N5Oqu',
                image: 'NotificationDislike_image__jn4_4',
            };
        },
        85902: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => h });
            var r = i(88800),
                a = i(96706),
                s = i(53548),
                l = i(50987),
                o = i(19388),
                n = i(29595),
                c = i(74965),
                d = i(72288),
                u = i(66943),
                m = i(30832);
            let h = (e) => {
                let { user: t } = (0, d.g)(),
                    { notify: i } = (0, c.l)(),
                    [h, v] = (0, s.useState)(!1),
                    { formatMessage: _ } = (0, l.A)();
                return (0, s.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, r.jsx)(u.h, { error: _({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: n.u.ERROR });
                    if (h) return;
                    let s = { ...(0, a.HO)(e), url: e.url, isLiked: !e.isLiked };
                    v(!0);
                    let l = await e.toggleLike();
                    (v(!1),
                        l === o.f.OK
                            ? i((0, r.jsx)(m.T, { playlist: s }), { containerId: n.u.INFO })
                            : i((0, r.jsx)(u.h, { error: _({ id: 'error-messages.error-during-action' }) }), { containerId: n.u.ERROR }));
                }, [t.isAuthorized, h, e, _, i]);
            };
        },
        86535: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => a });
            var r = i(64284),
                a = (function (e) {
                    return (
                        (e[(e.RUP_MAIN_RADIO = ''.concat(r.U.RUP, '_').concat(r.U.MAIN, '-').concat(r.U.RADIO))] = 'RUP_MAIN_RADIO'),
                        (e[(e.DISCOGRAPHY_CAROUSEL = ''.concat(r.U.DISCOGRAPHY, '_').concat(r.U.CAROUSEL))] = 'DISCOGRAPHY_CAROUSEL'),
                        (e[(e.ALBUMS_CAROUSEL = ''.concat(r.U.ALBUMS, '_').concat(r.U.CAROUSEL))] = 'ALBUMS_CAROUSEL'),
                        (e[(e.COMPILATIONS_CAROUSEL = ''.concat(r.U.COMPILATIONS, '_').concat(r.U.CAROUSEL))] = 'COMPILATIONS_CAROUSEL'),
                        (e[(e.PLAYLISTS_CAROUSEL = ''.concat(r.U.PLAYLISTS, '_').concat(r.U.CAROUSEL))] = 'PLAYLISTS_CAROUSEL'),
                        (e[(e.ARTISTS_CAROUSEL = ''.concat(r.U.ARTISTS, '_').concat(r.U.CAROUSEL))] = 'ARTISTS_CAROUSEL'),
                        (e[(e.CLIPS_CAROUSEL = ''.concat(r.U.CLIPS, '_').concat(r.U.CAROUSEL))] = 'CLIPS_CAROUSEL'),
                        (e[(e.DISCOVERY_BLOCK = ''.concat(r.U.DISCOVERY, '_').concat(r.U.BLOCK))] = 'DISCOVERY_BLOCK'),
                        (e[(e.PLAYLISTS_SIMILAR = ''.concat(r.U.PLAYLISTS, '_').concat(r.U.SIMILAR))] = 'PLAYLISTS_SIMILAR'),
                        (e[(e.SEARCH_HISTORY = ''.concat(r.U.SEARCH, '_').concat(r.U.HISTORY))] = 'SEARCH_HISTORY'),
                        (e[(e.PLAYLISTS_SIMILAR_PLAYLIST = ''.concat(r.U.PLAYLISTS, '_').concat(r.U.SIMILAR, '_').concat(r.U.PLAYLIST))] = 'PLAYLISTS_SIMILAR_PLAYLIST'),
                        (e[(e.SEARCH_BEST_RESULTS = ''.concat(r.U.SEARCH, '_').concat(r.U.BEST_RESULTS))] = 'SEARCH_BEST_RESULTS'),
                        (e[(e.SEARCH_OPEN_BEST_RESULTS = ''.concat(r.U.SEARCH, '_').concat(r.U.OPEN_BEST_RESULTS))] = 'SEARCH_OPEN_BEST_RESULTS'),
                        e
                    );
                })({});
        },
        88333: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { _: () => r }),
                (function (e) {
                    ((e.UP = 'up'), (e.DOWN = 'down'), (e.SAME = 'same'), (e.NEW = 'new'));
                })(r || (r = {})));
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
            i.d(t, { S: () => a });
            var r = i(58217);
            let a = (e) => {
                let { artist: t, callback: i, shouldHistoryBack: a } = e;
                return (0, r.l)({ entity: t, callback: i, modalBehavior: void 0 === a ? void 0 : { shouldHistoryBack: a }, preventDefaultWhenSafe: !0 });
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
                4262, 692, 3089, 3418, 1191, 3776, 916, 6706, 4771, 4487, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 9306, 2837, 9202, 5200, 1424,
                3317, 5847, 2591, 3291, 79, 9318, 763, 2670, 7358,
            ],
            () => e((e.s = 3046)),
        ),
            (_N_E = e.O()));
    },
]);

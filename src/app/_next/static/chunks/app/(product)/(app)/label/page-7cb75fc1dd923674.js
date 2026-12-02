(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3341, 5722, 9202, 9995],
    {
        5699: (e, t, i) => {
            'use strict';
            (i.r(t), i.d(t, { default: () => q }));
            var r = i(88800),
                n = i(53548),
                a = i(58390),
                s = i(65724),
                l = i(84961),
                o = i(50987),
                c = i(74648),
                u = i(7356),
                d = i(65338),
                m = i(17392),
                p = i(29993),
                h = i(96817),
                f = i(52300),
                g = i(66719),
                _ = i(29504),
                v = i(33169),
                b = i(99279),
                x = i(74929),
                y = i(21256),
                T = i(69630),
                k = i(98427),
                j = i(44230),
                N = i(37670),
                I = i(29595),
                A = i(74965),
                S = i(34961),
                C = i(53892),
                L = i(72288),
                E = i(98953),
                O = i(18130),
                R = i(66943),
                P = i(47934),
                w = i(49343),
                B = i(86790),
                D = i(60266),
                F = i(93317),
                U = i(64709),
                z = i(24378),
                H = i.n(z);
            let W = (0, l.PA)((e) => {
                var t, i, l, z;
                let { labelId: W, preloadedLabel: V } = e,
                    M = (0, S.s)(C.n.LABEL),
                    {
                        settings: { isMobile: K },
                    } = (0, L.g)(),
                    { formatMessage: q } = (0, o.A)(),
                    { contentScrollRef: G, setContentScrollRef: $ } = (0, j.g)(),
                    { notify: X } = (0, A.l)(),
                    { shareLink: Y } = (0, O.b)('/label/:labelId', { params: { labelId: null != (i = M.id) ? i : '' } }),
                    J = (0, n.useRef)(null),
                    Z = (0, n.useRef)(0);
                (0, U.Q)({ id: Number(M.id), name: null != (l = M.name) ? l : '', type: null != (z = M.type) ? z : '' }, U.T.ROOT);
                let Q = (0, p.c)(async () => {
                        (await window.navigator.clipboard.writeText(Y),
                            X((0, r.jsx)(w.D, { entityVariant: E.Y.LABEL, entityTitle: M.name || '' }), { containerId: I.u.INFO }));
                    }),
                    ee = (0, n.useMemo)(
                        () =>
                            K
                                ? (0, r.jsx)(h.$, {
                                      className: H().button,
                                      onClick: Q,
                                      icon: (0, r.jsx)(f.I, { variant: 'share', size: 'xxs' }),
                                      size: 'l',
                                      radius: 'xxxl',
                                      'data-test-id': m.Xk.label.SHARE_COPY_LINK_BUTTON,
                                  })
                                : (0, r.jsx)(h.$, {
                                      className: H().button,
                                      onClick: Q,
                                      icon: (0, r.jsx)(f.I, { variant: 'share', size: 'xxs' }),
                                      size: 'l',
                                      radius: 'xxxl',
                                      'data-test-id': m.Xk.label.SHARE_COPY_LINK_BUTTON,
                                      children: (0, r.jsx)(c.A, { id: 'interface-actions.share' }),
                                  }),
                        [K, Q],
                    ),
                    et = M.isPublisher ? q({ id: 'entity-names.publisher' }) : q({ id: 'entity-names.label' }),
                    ei = M.isPublisher ? q({ id: 'entity-names.non-music-releases' }) : q({ id: 'entity-names.releases' });
                return ((0, n.useEffect)(
                    () => () => {
                        M.reset();
                    },
                    [M],
                ),
                M.isNotFound && (0, a.notFound)(),
                (0, n.useEffect)(
                    () => () => {
                        Z.current = 0;
                    },
                    [M],
                ),
                (0, n.useEffect)(() => {
                    M.isRejected &&
                        Z &&
                        !(Z.current > 0) &&
                        (X((0, r.jsx)(R.h, { error: q({ id: 'error-messages.error-load-part-page' }) }), { containerId: I.u.ERROR }), Z.current++);
                }, [M.isRejected, X, q]),
                (0, N.J)(M.isResolved),
                M.isNeededToLoad && (0, n.use)(M.getData({ labelId: Number(W), preloadedLabel: V })),
                M.isRejected && !M.isNotFound)
                    ? (0, r.jsx)(b.SomethingWentWrong, {})
                    : (0, r.jsx)(d.a, {
                          shouldTrackIncomingDeeplink: !0,
                          pageId: u.AppScreen.Label,
                          pageIdForFrom: k.b.LABEL,
                          children: (0, r.jsxs)(T.h, {
                              scrollElement: G,
                              children: [
                                  (0, r.jsx)(F.Y, { innerHeaderRef: J }),
                                  (0, r.jsxs)(g.N, {
                                      className: H().root,
                                      containerClassName: H().content,
                                      ref: $,
                                      'data-test-id': m.Xk.label.LABEL_PAGE,
                                      children: [
                                          (0, r.jsxs)('div', {
                                              className: H().header,
                                              children: [
                                                  (0, r.jsx)(_.HL, { variant: 'div', type: 'text', size: 'm', weight: 'medium', children: et }),
                                                  (0, r.jsx)(v.R, { className: H().title, title: M.name || '', headingVariant: 'h1' }),
                                                  ee,
                                              ],
                                          }),
                                          M.hasAlbums &&
                                              M.albums &&
                                              (0, r.jsx)(x.p, {
                                                  isShimmerVisible: M.isLoading,
                                                  isShimmerActive: !0,
                                                  className: H().carouselContainer,
                                                  headerClassName: (0, s.$)(H().carouselBlock, H().carouselBlockHeader),
                                                  containerClassName: H().carouselBlock,
                                                  title: ei,
                                                  viewAllActionLink: M.albumsUrl,
                                                  albums: M.albums,
                                                  headingVariant: 'h2',
                                                  'data-test-id': m.Xk.label.RELEASES_CAROUSEL,
                                              }),
                                          M.hasArtists &&
                                              (0, r.jsx)(P.O, {
                                                  isShimmerVisible: M.isLoading,
                                                  isShimmerActive: !0,
                                                  isShimmerCentered: !0,
                                                  isShimmerRounded: !0,
                                                  headerClassName: (0, s.$)(H().carouselBlockHeader, H().carouselBlock),
                                                  containerClassName: H().carouselBlock,
                                                  viewAllActionLink: M.artistsUrl,
                                                  title: q({ id: 'entity-names.artists' }),
                                                  headingVariant: 'h2',
                                                  'data-test-id': m.Xk.label.ARTISTS_CAROUSEL,
                                                  children: null == (t = M.artists) ? void 0 : t.map((e) => (0, r.jsx)(y.a, { artist: e, contentLinesCount: 3 }, e.id)),
                                              }),
                                          (0, r.jsx)(D.A, { children: (0, r.jsx)(B.w, { className: H().footer }) }),
                                      ],
                                  }),
                              ],
                          }),
                      });
            });
            var V = i(19994);
            let M = () => {
                let { contentScrollRef: e, setContentScrollRef: t } = (0, j.g)(),
                    {
                        settings: { isMobile: i },
                    } = (0, L.g)();
                return (0, r.jsxs)(T.h, {
                    scrollElement: e,
                    children: [
                        (0, r.jsx)(F.Y, {}),
                        (0, r.jsxs)(g.N, {
                            className: H().root,
                            containerClassName: H().content,
                            ref: t,
                            children: [
                                (0, r.jsxs)('div', {
                                    className: H().header,
                                    children: [
                                        (0, r.jsx)(V.W, { className: H().shimmerLabelText, radius: 's' }),
                                        (0, r.jsx)(V.W, { className: H().shimmerPageTitle, radius: 'l' }),
                                        (0, r.jsx)(V.W, { className: H().shimmerButton, radius: i ? 'round' : 'xxxl' }),
                                    ],
                                }),
                                (0, r.jsx)(P.O, {
                                    isShimmerVisible: !0,
                                    isShimmerActive: !0,
                                    showHeaderShimmer: !0,
                                    className: H().carouselContainer,
                                    headerClassName: (0, s.$)(H().carouselBlockHeader, H().carouselBlock),
                                    containerClassName: H().carouselBlock,
                                }),
                                (0, r.jsx)(P.O, {
                                    isShimmerVisible: !0,
                                    isShimmerActive: !0,
                                    showHeaderShimmer: !0,
                                    isShimmerCentered: !0,
                                    isShimmerRounded: !0,
                                    headerClassName: (0, s.$)(H().carouselBlockHeader, H().carouselBlock),
                                    containerClassName: H().carouselBlock,
                                }),
                            ],
                        }),
                    ],
                });
            };
            var K = i(21438);
            let q = () => {
                let e = (0, a.useSearchParams)().get('labelId');
                return ((e && (0, K.L)(e)) || (0, a.notFound)(), (0, r.jsx)(n.Suspense, { fallback: (0, r.jsx)(M, {}), children: (0, r.jsx)(W, { labelId: e }) }));
            };
        },
        7602: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 5699));
        },
        14567: (e, t) => {
            (e.exports = function (e, t, r, n) {
                return JSON.stringify(e, i(t, n), r);
            }).getSerialize = i;
            function i(e, t) {
                var i = [],
                    r = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return i[0] === t ? '[Circular ~]' : '[Circular ~.' + r.slice(0, i.indexOf(t)).join('.') + ']';
                        }),
                    function (n, a) {
                        if (i.length > 0) {
                            var s = i.indexOf(this);
                            (~s ? i.splice(s + 1) : i.push(this), ~s ? r.splice(s, 1 / 0, n) : r.push(n), ~i.indexOf(a) && (a = t.call(this, n, a)));
                        } else i.push(a);
                        return null == e ? a : e.call(this, n, a);
                    }
                );
            }
        },
        15816: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => m });
            var r = i(53548),
                n = i(32384),
                a = i(92009),
                s = i(90796),
                l = i(6890),
                o = i(62939),
                c = i(19025),
                u = i(58096),
                d = i(84429);
            let m = (0, a.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(s.I),
                    { hash: t } = (0, c.g)(),
                    { screen: i, tab: a } = (0, u.j)(),
                    m = (0, r.useContext)(o.k)?.session,
                    { current: p } = (0, r.useRef)(Symbol()),
                    h = !!i,
                    f = (r) => {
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
                            ...(a ?? l.Ve),
                        };
                        return (r ? m.open(p, () => (0, n.Fn)(e, s)) : m.close(p, () => (0, n.PO)(e, s)), !0);
                    },
                    [g, _] = (0, r.useState)(() => ({ session: m, send: f, opened: !1 })),
                    v = g;
                (g.session !== m && _((v = { session: m, send: f, opened: !1 })),
                    (0, r.useInsertionEffect)(() => {
                        h && void 0 !== t && (v.send = f);
                    }, [v, t, h, f]));
                let b = (0, d.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, r.useEffect)(
                    () => (
                        b(v, !0),
                        () => {
                            (v.opened && b(v, !1), v.session?.release(p));
                        }
                    ),
                    [p, v, b],
                ),
                    (0, r.useEffect)(() => {
                        b(v, !0);
                    }, [v, t, h, b]));
            });
        },
        19548: (e, t, i) => {
            'use strict';
            i.d(t, { W: () => o });
            var r = i(53548),
                n = i(92009),
                a = i(19025),
                s = i(67890),
                l = i(59886);
            let o = (0, n.n)({ event: 'LandingBlock.Loaded', kind: 'hook', requiredScopes: ['screen', 'block'] }, ({ enabled: e = !0 } = {}) => {
                let t = (0, r.useRef)(!1),
                    i = (0, s.N)(),
                    { hash: n } = (0, a.g)(),
                    o = (0, l.w)(),
                    c = (0, r.useMemo)(() => (o ? i.createBlockReporter(o.snapshot) : null), [i, o]);
                (0, r.useEffect)(() => {
                    e && o && c && !t.current && c.loaded({ objectsCount: o.snapshot.block.objectsCount, viewUuid: o.block.loadedSession.start() }) && (t.current = !0);
                }, [e, n, c, o]);
            });
        },
        21256: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => H });
            var r = i(88800),
                n = i(65724),
                a = i(84961),
                s = i(53548),
                l = i(50987),
                o = i(7356),
                c = i(45149),
                u = i(67618),
                d = i(4638),
                m = i(17392),
                p = i(18593),
                h = i(29993),
                f = i(79070),
                g = i(29832),
                _ = i(52300),
                v = i(7555),
                b = i(29504),
                x = i(91959),
                y = i(64207),
                T = i(77455),
                k = i(5407),
                j = i(57934),
                N = i(84384),
                I = i(4795),
                A = i(78940),
                S = i(55693),
                C = i(39079),
                L = i(72288),
                E = i(81877),
                O = i(49738),
                R = i(91292),
                P = i(56862),
                w = i(16704),
                B = i(56446),
                D = i(36207),
                F = i(43161),
                U = i(93434),
                z = i.n(U);
            let H = (0, a.PA)((e) => {
                let { artist: t, className: i, children: a, contentLinesCount: U, topTitleElement: H, bottomTitleElement: W } = e,
                    V = (0, c.D)(),
                    {
                        trailer: M,
                        user: K,
                        paywall: { modal: q },
                    } = (0, L.g)(),
                    { from: G, utmLink: $ } = (0, N.f)({ contextId: t.id, contextType: p.K.Artist }),
                    { formatMessage: X } = (0, l.A)(),
                    [Y, J] = (0, s.useState)(!1),
                    [Z, Q] = (0, s.useState)(!1),
                    [ee, et] = (0, s.useState)(!1),
                    { sendLikeSearchFeedback: ei, sendNavigateSearchFeedback: er, sendPlaySearchFeedback: en } = (0, S.z)(),
                    ea = (0, u.S)(),
                    es = (0, d.g)(),
                    el = (0, y.K)(t),
                    eo = (0, T.A)(t),
                    { id: ec, name: eu, coverUri: ed, isLiked: em } = t,
                    ep = (0, A.Z)(t.url),
                    [eh, ef] = (0, s.useState)(!1),
                    eg = (0, j.F)(),
                    e_ = (0, k.P)(),
                    ev = (0, h.c)((e) => {
                        if ((e.stopPropagation(), e_())) return void e.preventDefault();
                        (M.openArtistTrailer(t.id), eg(o.DomainObjectType.Artist, t.id));
                    }),
                    eb = (0, s.useMemo)(() => {
                        let e = X({ id: 'entity-names.artist-name' }, { artistName: eu }),
                            t = em ? X({ id: 'entity-names.has-your-like' }) : '';
                        return ''.concat(e, ' ').concat(t);
                    }, [eu, em, X]),
                    { isPlaying: ex, togglePlay: ey } = (0, C.D)({
                        playContextParams: { contextData: { type: p.K.Artist, meta: { id: Number(ec) }, from: G, utmLink: $ }, loadContextMeta: !0 },
                    }),
                    eT = (0, x.S)({ artist: t, callback: ep }),
                    ek = (0, x.S)({ artist: t, callback: ey }),
                    ej = (0, h.c)((e) => {
                        (null == er || er(), ea({ to: o.AppScreen.ArtistScreen }), eT(e));
                    }),
                    eN = (0, I.N)(),
                    eI = (0, h.c)(() => {
                        if (!e_()) {
                            if (eN) return void q.open();
                            (Y || ex || (J(!0), null == en || en()), ek(), ex || es());
                        }
                    }),
                    eA = (0, h.c)(() => {
                        (Z || em || (Q(!0), null == ei || ei()), el());
                    }),
                    eS = (0, h.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    eC = (0, h.c)((e) => {
                        (et(e), ef(e));
                    }),
                    eL = (0, s.useMemo)(
                        () =>
                            (0, r.jsx)(
                                F.g,
                                {
                                    artist: t,
                                    onOpenChange: eC,
                                    open: ee,
                                    onClick: eS,
                                    className: (0, n.$)(z().menuButton, z().control),
                                    size: 's',
                                    icon: (0, r.jsx)(_.I, { size: 'xxs', variant: 'more' }),
                                    'data-test-id': m.Kq.artist.ARTIST_CONTEXT_MENU_BUTTON,
                                },
                                t.getKey('ArtistContextMenu'),
                            ),
                        [t, eS, eC, ee],
                    ),
                    eE = (0, s.useMemo)(() => {
                        var e;
                        if (null == t || null == (e = t.trailer) ? void 0 : e.isAvailable)
                            return (0, r.jsx)(
                                D.n,
                                {
                                    children: (0, r.jsx)(B.k, {
                                        className: (0, n.$)(z().trailerButton, z().control),
                                        radius: 'round',
                                        size: 's',
                                        iconSize: 'xxs',
                                        onClick: ev,
                                    }),
                                },
                                t.getKey('ArtistCardTrailerTooltip'),
                            );
                    }, [t, ev]),
                    eO = (0, s.useMemo)(
                        () =>
                            (0, r.jsx)(
                                P.O,
                                { onClick: eo, isPinned: t.isPinned, className: (0, n.$)(z().pinButton, z().control), withRipple: !1 },
                                t.getKey('PinButton'),
                            ),
                        [t, eo],
                    ),
                    eR = (0, f.L)(() => {
                        if (t.isAvailable)
                            return (0, r.jsx)(
                                g.hg,
                                {
                                    isVisible: ee || eh,
                                    className: z().controls,
                                    radius: 'round',
                                    playControl: (0, r.jsx)(
                                        w.D,
                                        {
                                            buttonVariant: 'default',
                                            withHover: !1,
                                            className: (0, n.$)(z().playButton, z().control),
                                            iconSize: 'xl',
                                            variant: 'filled',
                                            onClick: eI,
                                            isPlaying: ex,
                                            disabled: !t.isAvailableForPlaying,
                                        },
                                        t.getKey('PlayButton'),
                                    ),
                                    likeControl: (0, r.jsx)(
                                        O.c,
                                        {
                                            className: (0, n.$)(z().likeButton, z().control),
                                            isLiked: em,
                                            onClick: eA,
                                            variant: 'default',
                                            size: 's',
                                            iconSize: 'xxs',
                                            disabled: !K.isAuthorized,
                                        },
                                        t.getKey('LikeButton'),
                                    ),
                                    menuControl: eL,
                                    pinControl: eO,
                                    trailerControl: eE,
                                },
                                t.getKey('ArtistCardControls'),
                            );
                    }),
                    eP = (0, s.useMemo)(
                        () =>
                            (0, r.jsx)(v.t, {
                                className: z().cover,
                                radius: 'round',
                                withShadow: !0,
                                'data-test-id': m.Kq.artist.ARTIST_CARD,
                                children: (0, r.jsxs)('div', {
                                    className: z().coverBlock,
                                    onClick: ej,
                                    children: [
                                        (0, r.jsx)(E.B, {
                                            className: z().image,
                                            src: ed,
                                            size: 200,
                                            fit: 'cover',
                                            alt: eb,
                                            withAvatarReplace: !0,
                                            isAvailable: t.isAvailable,
                                            'aria-hidden': !0,
                                        }),
                                        eR,
                                    ],
                                }),
                            }),
                        [ej, ed, eb, t.isAvailable, eR],
                    );
                return (0, r.jsx)(g.MN, {
                    ref: V,
                    className: (0, n.$)(z().root, i),
                    textPosition: 'center',
                    'aria-label': eb,
                    title: (0, r.jsxs)(r.Fragment, {
                        children: [
                            H,
                            (0, r.jsx)(b.HL, {
                                variant: 'div',
                                type: 'entity',
                                size: 's',
                                weight: 'medium',
                                lineClamp: 2,
                                'aria-hidden': !0,
                                children: (0, r.jsx)(R.N, {
                                    className: z().titleLink,
                                    href: t.url,
                                    tabIndex: -1,
                                    'aria-label': eb,
                                    onClick: ej,
                                    'data-test-id': m.Kq.artist.ARTIST_TITLE,
                                    children: eu,
                                }),
                            }),
                            W,
                        ],
                    }),
                    srTitle: (0, r.jsx)(R.N, { className: z().srTitleLink, href: t.url, onClick: ej, children: eb }),
                    contentLinesCount: U,
                    view: eP,
                    'data-test-id': m.Kq.artist.ARTIST_ITEM,
                    children: a,
                });
            });
        },
        23248: (e, t, i) => {
            'use strict';
            i.d(t, { B: () => c });
            var r = i(88800),
                n = i(53548),
                a = i(92009),
                s = i(25356),
                l = i(69952),
                o = i(67890);
            let c = (0, a.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: t, objectPosX: i, objectPosY: a, objectType: c }) => {
                    let u = (0, o.N)(),
                        d = (0, n.useContext)(s.p)?.loadedSession,
                        m = [c, t, i, a].join(':'),
                        [p, h] = (0, n.useState)(() => ({ client: u, identity: m, blockSession: d, viewSession: u.createBlockViewSession() }));
                    (p.client !== u || p.identity !== m || p.blockSession !== d) &&
                        h({ client: u, identity: m, blockSession: d, viewSession: u.createBlockViewSession() });
                    let f = (0, n.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: t, objectPosX: i, objectPosY: a, objectType: c }, viewSession: p.viewSession }),
                        [t, i, a, c, p.viewSession],
                    );
                    return (0, r.jsx)(l.l, { value: f, children: e });
                },
            );
        },
        23877: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { Q: () => n, c: () => r }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(r || (r = {})));
            let n = { [r.ERROR]: 'error', [r.WARNING]: 'warn', [r.INFO]: 'info', [r.DEBUG]: 'debug', [r.TRACE]: 'trace' };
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
        27794: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => b });
            var r,
                n,
                a = i(88092),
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
                                  n = 1 === e.length ? o : c;
                              return ((i = t.cache.create()), (r = t.serializer), n.bind(this, e, i, r));
                          }
                )(e, { cache: i, serializer: r });
            }
            function o(e, t, i, r) {
                var n = null == r || 'number' == typeof r || 'boolean' == typeof r ? r : i(r),
                    a = t.get(n);
                return (void 0 === a && ((a = e.call(this, r)), t.set(n, a)), a);
            }
            function c(e, t, i) {
                var r = Array.prototype.slice.call(arguments, 3),
                    n = i(r),
                    a = t.get(n);
                return (void 0 === a && ((a = e.apply(this, r)), t.set(n, a)), a);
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
                        var n = e.call(this, t) || this;
                        return ((n.code = i), (n.originalMessage = r), n);
                    }
                    return (
                        (0, a.__extends)(t, e),
                        (t.prototype.toString = function () {
                            return '[formatjs Error: '.concat(this.code, '] ').concat(this.message);
                        }),
                        t
                    );
                })(Error),
                f = (function (e) {
                    function t(t, i, n, a) {
                        return (
                            e.call(
                                this,
                                'Invalid values for "'.concat(t, '": "').concat(i, '". Options are "').concat(Object.keys(n).join('", "'), '"'),
                                r.INVALID_VALUE,
                                a,
                            ) || this
                        );
                    }
                    return ((0, a.__extends)(t, e), t);
                })(h),
                g = (function (e) {
                    function t(t, i, n) {
                        return e.call(this, 'Value for "'.concat(t, '" must be of type ').concat(i), r.INVALID_VALUE, n) || this;
                    }
                    return ((0, a.__extends)(t, e), t);
                })(h),
                _ = (function (e) {
                    function t(t, i) {
                        return (
                            e.call(this, 'The intl string context variable "'.concat(t, '" was not provided to the string "').concat(i, '"'), r.MISSING_VALUE, i) || this
                        );
                    }
                    return ((0, a.__extends)(t, e), t);
                })(h);
            function v(e) {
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
            })(n || (n = {}));
            var b = (function () {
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
                                return (e.length && t.type === n.literal && 'string' == typeof e[e.length - 1] ? (e[e.length - 1] += t.value) : e.push(t.value), e);
                            }, []);
                            return i.length <= 1 ? i[0] || '' : i;
                        }),
                        (this.formatToParts = function (e) {
                            return (function e(t, i, a, l, o, c, u) {
                                if (1 === t.length && (0, s.isLiteralElement)(t[0])) return [{ type: n.literal, value: t[0].value }];
                                for (var d = [], m = 0; m < t.length; m++) {
                                    var p = t[m];
                                    if ((0, s.isLiteralElement)(p)) {
                                        d.push({ type: n.literal, value: p.value });
                                        continue;
                                    }
                                    if ((0, s.isPoundElement)(p)) {
                                        'number' == typeof c && d.push({ type: n.literal, value: a.getNumberFormat(i).format(c) });
                                        continue;
                                    }
                                    var v = p.value;
                                    if (!(o && v in o)) throw new _(v, u);
                                    var b = o[v];
                                    if ((0, s.isArgumentElement)(p)) {
                                        ((b && 'string' != typeof b && 'number' != typeof b) || (b = 'string' == typeof b || 'number' == typeof b ? String(b) : ''),
                                            d.push({ type: 'string' == typeof b ? n.literal : n.object, value: b }));
                                        continue;
                                    }
                                    if ((0, s.isDateElement)(p)) {
                                        var x = 'string' == typeof p.style ? l.date[p.style] : (0, s.isDateTimeSkeleton)(p.style) ? p.style.parsedOptions : void 0;
                                        d.push({ type: n.literal, value: a.getDateTimeFormat(i, x).format(b) });
                                        continue;
                                    }
                                    if ((0, s.isTimeElement)(p)) {
                                        var x = 'string' == typeof p.style ? l.time[p.style] : (0, s.isDateTimeSkeleton)(p.style) ? p.style.parsedOptions : l.time.medium;
                                        d.push({ type: n.literal, value: a.getDateTimeFormat(i, x).format(b) });
                                        continue;
                                    }
                                    if ((0, s.isNumberElement)(p)) {
                                        var x = 'string' == typeof p.style ? l.number[p.style] : (0, s.isNumberSkeleton)(p.style) ? p.style.parsedOptions : void 0;
                                        (x && x.scale && (b *= x.scale || 1), d.push({ type: n.literal, value: a.getNumberFormat(i, x).format(b) }));
                                        continue;
                                    }
                                    if ((0, s.isTagElement)(p)) {
                                        var y = p.children,
                                            T = p.value,
                                            k = o[T];
                                        if ('function' != typeof k) throw new g(T, 'function', u);
                                        var j = k(
                                            e(y, i, a, l, o, c).map(function (e) {
                                                return e.value;
                                            }),
                                        );
                                        (Array.isArray(j) || (j = [j]),
                                            d.push.apply(
                                                d,
                                                j.map(function (e) {
                                                    return { type: 'string' == typeof e ? n.literal : n.object, value: e };
                                                }),
                                            ));
                                    }
                                    if ((0, s.isSelectElement)(p)) {
                                        var N = p.options[b] || p.options.other;
                                        if (!N) throw new f(p.value, b, Object.keys(p.options), u);
                                        d.push.apply(d, e(N.value, i, a, l, o));
                                        continue;
                                    }
                                    if ((0, s.isPluralElement)(p)) {
                                        var N = p.options['='.concat(b)];
                                        if (!N) {
                                            if (!Intl.PluralRules)
                                                throw new h(
                                                    'Intl.PluralRules is not available in this environment.\nTry polyfilling it using "@formatjs/intl-pluralrules"\n',
                                                    r.MISSING_INTL_API,
                                                    u,
                                                );
                                            var I = a.getPluralRules(i, { type: p.pluralType }).select(b - (p.offset || 0));
                                            N = p.options[I] || p.options.other;
                                        }
                                        if (!N) throw new f(p.value, b, Object.keys(p.options), u);
                                        d.push.apply(d, e(N.value, i, a, l, o, b - (p.offset || 0)));
                                        continue;
                                    }
                                }
                                return d.length < 2
                                    ? d
                                    : d.reduce(function (e, t) {
                                          var i = e[e.length - 1];
                                          return (i && i.type === n.literal && t.type === n.literal ? (i.value += t.value) : e.push(t), e);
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
                        var b = c || {},
                            x = (b.formatters, (0, a.__rest)(b, ['formatters']));
                        this.ast = e.__parse(t, (0, a.__assign)((0, a.__assign)({}, x), { locale: this.resolvedLocale }));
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
                                                  ? (0, a.__assign)(
                                                        (0, a.__assign)((0, a.__assign)({}, i || {}), r || {}),
                                                        Object.keys(i).reduce(function (e, t) {
                                                            return ((e[t] = (0, a.__assign)((0, a.__assign)({}, i[t]), r[t] || {})), e);
                                                        }, {}),
                                                    )
                                                  : i)),
                                          e
                                      );
                                  },
                                  (0, a.__assign)({}, u),
                              )
                            : u)),
                        (this.formatters =
                            (c && c.formatters) ||
                            (void 0 === (d = this.formatterCache) && (d = { number: {}, dateTime: {}, pluralRules: {} }),
                            {
                                getNumberFormat: l(
                                    function () {
                                        for (var e, t = [], i = 0; i < arguments.length; i++) t[i] = arguments[i];
                                        return new ((e = Intl.NumberFormat).bind.apply(e, (0, a.__spreadArray)([void 0], t, !1)))();
                                    },
                                    { cache: v(d.number), strategy: p.variadic },
                                ),
                                getDateTimeFormat: l(
                                    function () {
                                        for (var e, t = [], i = 0; i < arguments.length; i++) t[i] = arguments[i];
                                        return new ((e = Intl.DateTimeFormat).bind.apply(e, (0, a.__spreadArray)([void 0], t, !1)))();
                                    },
                                    { cache: v(d.dateTime), strategy: p.variadic },
                                ),
                                getPluralRules: l(
                                    function () {
                                        for (var e, t = [], i = 0; i < arguments.length; i++) t[i] = arguments[i];
                                        return new ((e = Intl.PluralRules).bind.apply(e, (0, a.__spreadArray)([void 0], t, !1)))();
                                    },
                                    { cache: v(d.pluralRules), strategy: p.variadic },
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
        33169: (e, t, i) => {
            'use strict';
            i.d(t, { R: () => T });
            // for PulseSync WebHost: BEGIN imports for native addon header title items
            var pulseSyncHeaderReact = i(53548),
                pulseSyncHeaderJsx = i(88800),
                pulseSyncHeaderText = i(29504),
                pulseSyncHeaderIcon = i(52300);

            // for PulseSync WebHost: END imports for native addon header title items
            var r = i(88800),
                n = i(65724),
                a = i(84961),
                s = i(53548),
                l = i(50987),
                o = i(17392),
                c = i(29993),
                u = i(79070),
                d = i(96817),
                m = i(52300),
                p = i(29504),
                h = i(63807);
            let f = (e) => {
                let { children: t, title: i, className: n } = e,
                    { setTitleElement: a, setTitle: l } = (0, s.useContext)(h.B),
                    o = (0, s.useRef)(null);
                return (
                    (0, s.useEffect)(() => {
                        ((null == o ? void 0 : o.current) && a(o), i && l(i));
                    }, [o, i, a, l]),
                    (0, s.useEffect)(
                        () => () => {
                            l('');
                        },
                        [l],
                    ),
                    (0, r.jsx)('div', { ref: o, className: n, children: t })
                );
            };
            var g = i(78940),
                _ = i(72288),
                v = i(91292),
                b = i(59378),
                x = i(48100),
                y = i.n(x);
            let T = (0, a.PA)((e) => {
                // for PulseSync WebHost: BEGIN refresh header titles when native addon slots change
                let [, pulseSyncSetHeaderSlotRevision] = (0, pulseSyncHeaderReact.useState)(0);
                (0, pulseSyncHeaderReact.useEffect)(() => {
                    const onNativeSlotChange = (e) => {
                        if (e.detail === 'headerTitleItems') pulseSyncSetHeaderSlotRevision((e) => e + 1);
                    };
                    document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    return () => document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                }, []);

                // for PulseSync WebHost: END refresh header titles when native addon slots change
                let {
                        title: t = '',
                        'aria-labelledby': i,
                        canChange: a = !1,
                        onChange: h,
                        maxTitleLength: x,
                        version: T = '',
                        onVersionClick: k,
                        className: j,
                        headingVariant: N = 'h2',
                        withHeadingClamp: I = !0,
                        link: A,
                        onTitleLinkClick: S,
                    } = e,
                    {
                        settings: { isMobile: C },
                    } = (0, _.g)(),
                    { formatMessage: L } = (0, l.A)(),
                    [E, O] = (0, s.useState)(!1),
                    R = (0, s.useRef)(null),
                    P = t.length + T.length > 25,
                    w = (0, g.Z)(null != A ? A : ''),
                    B = (0, c.c)((e) => {
                        (null == S || S(), w(e));
                    }),
                    D = (0, s.useMemo)(
                        () =>
                            C
                                ? { font: y().font_mobile, iconLink: y().arrowWrapper_mobile }
                                : P
                                  ? { font: y().font_long, iconLink: y().arrowWrapper_long }
                                  : { font: y().font_short, iconLink: y().arrowWrapper_short },
                        [C, P],
                    ),
                    F = !C && a && E,
                    U = (0, s.useCallback)(() => {
                        var e;
                        (O(!0), null == (e = R.current) || e.focus());
                    }, []),
                    z = (0, s.useCallback)(
                        (e) => {
                            (O(!1), null == h || h(e));
                        },
                        [h],
                    ),
                    H = (0, u.L)(() =>
                        (0, r.jsx)('span', {
                            className: (0, n.$)(y().arrowWrapper, D.iconLink),
                            children: (0, r.jsx)(m.I, { className: y().titleWithLinkIcon, size: 'xs', variant: 'arrowRight' }),
                        }),
                    ),
                    W = (0, u.L)(() =>
                        (0, r.jsxs)(p.DZ, {
                            variant: N,
                            id: i,
                            lineClamp: C && I ? 2 : void 0,
                            className: (0, n.$)(y().heading, { [y().heading_withVersion]: T }),
                            'data-test-id': o.e8.pageHeader.ENTITY_TITLE,
                            children: [
                                (0, r.jsx)(p.HL, { className: (0, n.$)(y().font, D.font, y().title), variant: 'span', children: t }),
                                T &&
                                    (0, r.jsx)(p.HL, {
                                        onClick: k,
                                        className: (0, n.$)(y().font, D.font, y().version, { [y().version_withOtherVersions]: k }),
                                        variant: 'span',
                                        'data-test-id': o.e8.pageHeader.ENTITY_VERSION,
                                        children: ' '.concat(T),
                                    }),
                                A && !C && H,
                            ],
                        }),
                    ),
                    V = (0, u.L)(() =>
                        A
                            ? (0, r.jsxs)(v.N, {
                                  className: y().titleWithLink,
                                  containerClassName: y().linkContainer,
                                  textClassName: y().linkText,
                                  href: A,
                                  onClick: B,
                                  children: [W, C && H],
                              })
                            : W,
                    );
                // for PulseSync WebHost: BEGIN render native addon items beside header titles
                const pulseSyncInjectHeaderTitleItems = (items) =>
                    window.pulsesyncApi?.injectNativeSlotItems?.('headerTitleItems', items, {
                        eventDetail: null,
                        renderItem: ({ key, payload, positionIndex }) => {
                            const text = String(payload?.text ?? '').trim(),
                                icon = String(payload?.icon ?? '').trim(),
                                label = String(payload?.label ?? text).trim();
                            if (!text && !icon) return null;
                            return (0, pulseSyncHeaderJsx.jsxs)(
                                pulseSyncHeaderText.HL,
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
                                            (0, pulseSyncHeaderJsx.jsx)(pulseSyncHeaderIcon.I, {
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
                // for PulseSync WebHost: END render native addon items beside header titles
                return (0, r.jsxs)(r.Fragment, {
                    children: [
                        !F &&
                            (0, r.jsxs)('div', {
                                className: (0, n.$)(y().root, j),
                                // for PulseSync WebHost: BEGIN inject native addon items into the header title
                                children: pulseSyncInjectHeaderTitleItems([
                                    (0, r.jsx)(f, { title: t, className: y().stickyTitle, children: V }),
                                    a &&
                                        (0, r.jsx)('div', {
                                            className: (0, n.$)(y().editButton, { [y().editButton_centered]: !P && !C }),
                                            children: (0, r.jsx)(d.$, {
                                                onClick: U,
                                                'aria-label': L({ id: 'playlist-actions.change-title' }),
                                                icon: (0, r.jsx)(m.I, { size: 'xxs', variant: 'pencil' }),
                                                size: 's',
                                                radius: 'round',
                                                'data-test-id': o.e8.pageHeader.EDIT_TITLE_BUTTON,
                                            }),
                                        }),
                                ]),
                                // for PulseSync WebHost: END inject native addon items into the header title
                            }),
                        F &&
                            (0, r.jsx)('div', {
                                className: y().textFieldContainer,
                                children: (0, r.jsx)(b.A, {
                                    text: t,
                                    className: (0, n.$)(y().font, D.font, y().textField, y().title, { [y().textField_long]: P && !C }),
                                    onChangeFinish: z,
                                    maxTextLength: x,
                                    minTextLength: 1,
                                    placeholder: L({ id: 'playlist-actions.enter-title' }),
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
        43161: (e, t, i) => {
            'use strict';
            i.d(t, { g: () => J });
            var r = i(88800),
                n = i(84961),
                a = i(50987),
                s = i(7356),
                l = i(17392),
                o = i(18593),
                c = i(29993),
                u = i(52300),
                d = i(19934),
                m = i(96706),
                p = i(53548),
                h = i(79390),
                f = i(29595),
                g = i(74965),
                _ = i(72288),
                v = i(66943),
                b = i(7555),
                x = i(73170),
                y = i(29504),
                T = i(59304),
                k = i(81877),
                j = i(85074),
                N = i.n(j);
            let I = (e) => {
                let { coverUri: t, title: i, isDisliked: n, closeToast: s } = e,
                    { formatMessage: l } = (0, a.A)(),
                    o = l(n ? { id: 'notifications-info.artist-unavailable-in-recommendations' } : { id: 'notifications-info.artist-available-in-recommendations' });
                return (0, r.jsx)(T.$, {
                    closeToast: s,
                    message: (0, r.jsxs)('div', {
                        className: N().message,
                        children: [
                            (0, r.jsx)(x.q, { children: (0, r.jsx)('p', { role: 'alert', 'aria-label': o }) }),
                            (0, r.jsx)(b.t, {
                                className: N().cover,
                                radius: 'round',
                                children: (0, r.jsx)(k.B, { className: N().image, src: t, alt: i, size: 100, fit: 'cover', withAvatarReplace: !0 }),
                            }),
                            (0, r.jsx)(y.HL, { className: N().text, variant: 'div', type: 'controls', size: 'm', 'aria-hidden': !0, children: o }),
                        ],
                    }),
                });
            };
            var A = i(64207),
                S = i(77455),
                C = i(48749),
                L = i(22505),
                E = i(5407),
                O = i(64284),
                R = i(98427),
                P = i(57934),
                w = i(84384),
                B = i(9618),
                D = i(95210),
                F = i(47964),
                U = i(46936),
                z = i(97956),
                H = i(98953),
                W = i(32721),
                V = i(18130),
                M = i(56117),
                K = i(93091),
                q = i(27817),
                G = i(74064),
                $ = i(15425),
                X = i(81066),
                Y = i(64546);
            let J = (0, n.PA)((e) => {
                var t, i, n;
                let { artist: b, onOpenChange: x, open: y, ...T } = e,
                    { shouldShowBuySubscriptionModal: k, showBuySubscriptionModal: j } = (0, B.q)(),
                    {
                        settings: { isMobile: N },
                        modals: { artistAboutModal: J },
                        trailer: Z,
                        user: Q,
                        experiments: ee,
                    } = (0, _.g)(),
                    et = (0, S.A)(b),
                    ei = (0, A.K)(b),
                    er = ((e) => {
                        let { user: t } = (0, _.g)(),
                            { notify: i } = (0, g.l)(),
                            [n, s] = (0, p.useState)(!1),
                            { formatMessage: l } = (0, a.A)();
                        return (0, c.c)(async () => {
                            if (!e) return;
                            if (!t.isAuthorized)
                                return void i((0, r.jsx)(v.h, { error: l({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: f.u.ERROR });
                            if (n) return;
                            let a = { ...(0, m.HO)(e), isDisliked: !e.isDisliked };
                            s(!0);
                            let o = await e.toggleDislike();
                            (s(!1),
                                o === h.f.OK
                                    ? i((0, r.jsx)(I, { coverUri: a.coverUri, title: a.name, isDisliked: a.isDisliked }), { containerId: f.u.INFO })
                                    : i((0, r.jsx)(v.h, { error: l({ id: 'error-messages.error-during-action' }) }), { containerId: f.u.ERROR }));
                        });
                    })(b),
                    en = (0, P.F)(),
                    ea = ''.concat(O.U.ARTIST, '-').concat(null == b ? void 0 : b.id),
                    { formatMessage: es } = (0, a.A)(),
                    { utmLink: el } = (0, w.f)({ blockId: O.U.ARTIST, contextType: o.K.Artist, contextId: null == b ? void 0 : b.id }),
                    { shareLink: eo, pathname: ec } = (0, V.b)('/artist/:artistId', { params: { artistId: null != (i = null == b ? void 0 : b.id) ? i : '' } }),
                    eu = (0, C.A)({ entityVariant: U.D.ARTIST, urlParams: { id: null == b ? void 0 : b.id } }),
                    { isPlaying: ed, togglePlay: em } = (0, F.B)({
                        seeds: null != (n = null == b ? void 0 : b.seeds) ? n : [],
                        pageIdForFrom: R.b.RADIO,
                        blockIdForFrom: ea,
                        parentContextId: null == b ? void 0 : b.id,
                    }),
                    ep = (0, E.P)(),
                    eh = es((null == b ? void 0 : b.isComposer) ? { id: 'artist.about-composer' } : { id: 'artist.about-artist' }),
                    ef = (0, c.c)(() => {
                        if (k && Q.isAuthorized) return void j();
                        ed || em();
                    }),
                    eg = (0, c.c)(() => {
                        if (!ep()) {
                            if (k) return void j();
                            (null == b ? void 0 : b.id) && (Z.setUtmLink(el), Z.openArtistTrailer(b.id), en(s.DomainObjectType.Artist, b.id));
                        }
                    }),
                    e_ = (0, c.c)(() => {
                        J.open(null == b ? void 0 : b.id);
                    });
                (0, D.N)(y);
                let ev = { variant: H.Y.ARTIST, id: null == b ? void 0 : b.id, title: null == b ? void 0 : b.name, path: ec },
                    eb = ee.checkExperiment(z.z.WebEditorsFeatures, 'on'),
                    ex = null == b || null == (t = b.trailer) ? void 0 : t.isAvailable,
                    ey = ee.checkExperiment(z.z.WebNextArtistInfo, 'on'),
                    eT = !ee.checkExperiment(z.z.WebNextProductWithoutRecommendation, 'on');
                return (0, r.jsxs)(d.W1, {
                    isMobile: N,
                    offsetOptions: 10,
                    open: y,
                    onOpenChange: x,
                    ariaLabel: es({ id: 'interface-actions.context-menu' }),
                    containerDataTestId: l.Kq.artist.ARTIST_CONTEXT_MENU,
                    ...T,
                    children: [
                        eb && (0, r.jsx)(Y.WithOffline, { fallback: (0, r.jsx)(L.d, { entityVariant: U.D.ARTIST, adminUrl: eu }) }),
                        !N && (0, r.jsx)(Y.WithOffline, { fallback: (0, r.jsx)(q.L, { onClick: et, isPinned: null == b ? void 0 : b.isPinned }) }),
                        (0, r.jsx)(Y.WithOffline, {
                            fallback: (0, r.jsx)(K.T, {
                                onClick: ei,
                                isLiked: null == b ? void 0 : b.isLiked,
                                disabled: !Q.isAuthorized || !(null == b ? void 0 : b.isAvailable),
                            }),
                        }),
                        ex && (0, r.jsx)(Y.WithOffline, { fallback: (0, r.jsx)($.N, { onClick: eg }) }),
                        eT &&
                            (0, r.jsx)(Y.WithOffline, {
                                fallback: (0, r.jsx)(X.C, { onClick: ef, disabled: !(null == b ? void 0 : b.isAvailable), variant: W.I.ARTIST, onOpenMenuChange: x }),
                            }),
                        (0, r.jsx)(G.H, { disabled: !b, shareLink: eo, entityMeta: ev }),
                        ey &&
                            (0, r.jsx)(Y.WithOffline, {
                                fallback: (0, r.jsx)(d.Dr, {
                                    onClick: e_,
                                    icon: (0, r.jsx)(u.I, { variant: 'info', size: 'xxs' }),
                                    'data-test-id': l.Kq.artist.ARTIST_CONTEXT_MENU_ABOUT_ARTIST_BUTTON,
                                    children: eh,
                                }),
                            }),
                        (0, r.jsx)(Y.WithOffline, {
                            fallback: (0, r.jsx)(M.D, { onClick: er, isDisliked: null == b ? void 0 : b.isDisliked, disabled: !(null == b ? void 0 : b.isAvailable) }),
                        }),
                    ],
                });
            });
        },
        44084: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => a });
            var r = i(23877),
                n = i(74021);
            class a extends n.q {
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
                    let n = r.Q[e];
                    console[n](...this.formatMessage(e, t, i));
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
        54243: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => l });
            var r = i(88800),
                n = i(4370),
                a = i(15077),
                s = i(42729);
            let l = (e) => {
                let { artist: t, closeToast: i } = e;
                return (0, r.jsx)(s.O, {
                    closeToast: i,
                    entityVariant: a.c.ARTIST,
                    entityUrl: t.url,
                    collectionUrl: n.Z.collectionArtists.href,
                    coverUri: t.coverUri,
                    entityTitle: t.name,
                    isLiked: t.isLiked,
                });
            };
        },
        56117: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => u });
            var r = i(88800),
                n = i(84961),
                a = i(74648),
                s = i(17392),
                l = i(52300),
                o = i(19934),
                c = i(72288);
            let u = (0, n.PA)((e) => {
                let { isDisliked: t, onClick: i, disabled: n, className: u } = e,
                    { user: d } = (0, c.g)();
                return (0, r.jsx)(o.Dr, {
                    onClick: i,
                    className: u,
                    icon: (0, r.jsx)(l.I, { variant: t ? 'disliked' : 'dislike', size: 'xxs' }),
                    role: 'menuitemcheckbox',
                    'aria-checked': t,
                    disabled: n || !d.isAuthorized,
                    'data-test-id': s.S7.CONTEXT_MENU_DISLIKE_BUTTON,
                    children: (0, r.jsx)(a.A, { id: 'interface-actions.do-not-like' }),
                });
            });
        },
        59378: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => c });
            var r = i(88800),
                n = i(65724),
                a = i(84961),
                s = i(53548),
                l = i(34970),
                o = i.n(l);
            let c = (0, a.PA)((e) => {
                let {
                        className: t,
                        text: i = '',
                        maxTextLength: a,
                        minTextLength: l,
                        variant: c = 'input',
                        shouldFinishOnKeyPress: u = !1,
                        placeholder: d,
                        onChangeFinish: m,
                        withOutline: p = !1,
                        readOnly: h = !1,
                        'aria-label': f,
                        'data-test-id': g,
                    } = e,
                    [_, v] = (0, s.useState)(i),
                    b = (0, s.useRef)(!1),
                    x = (0, s.useRef)(null),
                    y = (0, s.useCallback)((e) => {
                        v(e.target.value);
                    }, []),
                    T = (0, s.useCallback)(
                        (e) => {
                            if (u && ['Enter', 'Escape'].includes(e.key)) {
                                var t;
                                ('Escape' === e.key && (b.current = !0), null == (t = e.currentTarget) || t.blur());
                            }
                        },
                        [u],
                    ),
                    k = (0, s.useCallback)(() => {
                        let e = _.trim();
                        b.current || (l && e.length < l) ? ((b.current = !1), null == m || m(i)) : null == m || m(e);
                    }, [_, b, l, m, i]);
                ((0, s.useEffect)(() => {
                    x.current && ((x.current.selectionStart = x.current.value.length), (x.current.selectionEnd = x.current.value.length));
                }, []),
                    (0, s.useLayoutEffect)(() => {
                        let e = x.current;
                        if (e) {
                            e.style.height = '0px';
                            let t = e.scrollHeight;
                            e.style.height = ''.concat(t, 'px');
                        }
                    }, [x, _]));
                let j = (0, s.useMemo)(() => ('textarea' === c ? (e) => (0, r.jsx)('textarea', { ref: x, rows: 6, ...e }) : (e) => (0, r.jsx)('input', { ...e })), [c]);
                return (0, r.jsx)(j, {
                    className: (0, n.$)(o().root, t, { [o().root_textarea]: 'textarea' === c, [o().root_outline]: p }),
                    type: 'text',
                    value: _,
                    readOnly: h,
                    maxLength: a,
                    onBlur: k,
                    onChange: y,
                    onKeyDown: T,
                    placeholder: d,
                    'aria-label': f,
                    autoFocus: !0,
                    'data-test-id': g,
                });
            });
        },
        64207: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => p });
            var r = i(88800),
                n = i(96706),
                a = i(53548),
                s = i(50987),
                l = i(79390),
                o = i(29595),
                c = i(74965),
                u = i(72288),
                d = i(66943),
                m = i(54243);
            let p = (e) => {
                let { user: t } = (0, u.g)(),
                    { notify: i } = (0, c.l)(),
                    [p, h] = (0, a.useState)(!1),
                    { formatMessage: f } = (0, s.A)();
                return (0, a.useCallback)(async () => {
                    if (!e) return;
                    if (!t.isAuthorized) return void i((0, r.jsx)(d.h, { error: f({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (p) return;
                    let a = { ...(0, n.HO)(e), isLiked: !e.isLiked };
                    h(!0);
                    let s = await e.toggleLike();
                    (h(!1),
                        s === l.f.OK
                            ? i((0, r.jsx)(m.T, { artist: a }), { containerId: o.u.INFO })
                            : i((0, r.jsx)(d.h, { error: f({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [e, t.isAuthorized, p, f, i]);
            };
        },
        64247: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => s });
            var r = i(88800),
                n = i(15077),
                a = i(33719);
            let s = (e) => {
                let { artist: t, closeToast: i } = e;
                return (0, r.jsx)(a.k, {
                    closeToast: i,
                    entityVariant: n.c.ARTIST,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    entityTitle: t.name,
                    isPinned: t.isPinned,
                    radius: 'round',
                });
            };
        },
        65338: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => p });
            var r = i(88800),
                n = i(53548),
                a = i(62939),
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
                        [p, h] = (0, n.useState)(() => {
                            let e = new m(s.createScreenSession().screenViewUuid, s);
                            return { client: s, input: i, isReady: d, scope: d ? s.createScreenScope(i, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: i, to: r }) => {
                            let { hash: a } = (0, u.g)(),
                                s = (0, n.useRef)(void 0);
                            (0, n.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === s.current) {
                                    let { href: e, search: t } = window.location;
                                    s.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let n = s.current;
                                n &&
                                    i &&
                                    a &&
                                    ((s.current = null),
                                    (0, c.ID)(e, {
                                        pageId: o.AppScreen.Link,
                                        from: o.AppScreen.Link,
                                        to: r,
                                        hash: a,
                                        deepLink: n,
                                        entityType: o.EntityTypes.Deeplink,
                                        entityId: o.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, a, i, r]);
                        })({ client: s, enabled: t, isScreenReady: d, to: i.pageId }),
                        p.client !== s || p.input.pageId !== i.pageId || p.input.skeletonId !== i.skeletonId)
                    ) {
                        let t = new m(s.createScreenSession().screenViewUuid, s),
                            n = { client: s, input: i, isReady: d, scope: d ? s.createScreenScope(i, t) : null, session: t };
                        return (h(n), (0, r.jsx)(a.k, { value: n, children: e }));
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
                        return (h(t), (0, r.jsx)(a.k, { value: t, children: e }));
                    }
                    return (0, r.jsx)(a.k, { value: p, children: e });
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
        74021: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => o });
            var r = i(14567),
                n = i(243),
                a = i(62151),
                s = i(33396);
            let l = () => 'SECRET';
            class o {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: i }) {
                    ((this.maxLogLevel = t), (this.secureFields = i), (this.additionalData = e));
                }
                formatMessage(e, t, i = {}, n) {
                    let a,
                        l = String(t instanceof Error && t.stack ? t.stack : t),
                        o = (0, s.A)({ ...this.additionalData, ...i });
                    return (Object.keys(o).length && (a = this.obfuscateData(o)), n) ? `${l} ${r(a)}` : [l, a];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, n.A)(e, t) && (0, a.A)(e, t, l());
                    return e;
                }
            }
        },
        74929: (e, t, i) => {
            'use strict';
            i.d(t, { p: () => d });
            var r = i(88800),
                n = i(53548),
                a = i(7356),
                s = i(19548),
                l = i(23248),
                o = i(47934),
                c = i(10079);
            let u = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: n,
                        title: u,
                        description: d,
                        albums: m,
                        className: p,
                        containerClassName: h,
                        headerClassName: f,
                        viewAllActionLink: g,
                        headingRef: _,
                        headingVariant: v,
                        shouldSendAnalyticsOnLoaded: b,
                        ...x
                    } = e;
                    return (
                        (0, s.W)({ enabled: !!b && !i }),
                        (0, r.jsx)(o.O, {
                            isShimmerVisible: i,
                            isShimmerActive: n,
                            className: p,
                            headerClassName: f,
                            containerClassName: h,
                            ref: t,
                            title: u,
                            description: d,
                            viewAllActionLink: g,
                            headingRef: _,
                            headingVariant: v,
                            ...x,
                            children:
                                null == m
                                    ? void 0
                                    : m.map((e, t) =>
                                          (0, r.jsx)(
                                              l.B,
                                              {
                                                  objectType: a.DomainObjectType.Album,
                                                  objectId: String(e.id),
                                                  objectPosX: t + 1,
                                                  objectPosY: 1,
                                                  children: (0, r.jsx)(c.a, {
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
                d = (0, n.forwardRef)((e, t) => (0, r.jsx)(u, { forwardRef: t, ...e }));
        },
        77451: (e, t, i) => {
            'use strict';
            i.d(t, { Jt: () => a, TF: () => l, hZ: () => s });
            var r = function () {
                return (r =
                    Object.assign ||
                    function (e) {
                        for (var t, i = 1, r = arguments.length; i < r; i++)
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
                    for (var t = {}, i = e ? e.split('; ') : [], r = 0; r < i.length; r++) {
                        var n = i[r].split('='),
                            a = n.slice(1).join('=');
                        '"' === a[0] && (a = a.slice(1, -1));
                        try {
                            t[decodeURIComponent(n[0])] = a.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
                        } catch (e) {}
                    }
                    return t;
                })(document.cookie)[e];
            }
            function s(e, t, i) {
                var a;
                document.cookie =
                    ((a = r({ path: '/' }, i)),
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
            function l(e, t) {
                s(e, '', r(r({}, t), { expires: -1 }));
            }
        },
        77455: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => m });
            var r = i(88800),
                n = i(96706),
                a = i(53548),
                s = i(50987),
                l = i(29595),
                o = i(74965),
                c = i(72288),
                u = i(66943),
                d = i(64247);
            let m = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, o.l)(),
                    { formatMessage: m } = (0, s.A)(),
                    [p, h] = (0, a.useState)(!1);
                return (0, a.useCallback)(async () => {
                    if (!e) return;
                    if (!t.isAuthorized) return void i((0, r.jsx)(u.h, { error: m({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (p) return;
                    let a = { ...(0, n.HO)(e), isPinned: !e.isPinned };
                    h(!0);
                    let s = await e.togglePin();
                    (h(!1),
                        s
                            ? i((0, r.jsx)(d.l, { artist: a }), { containerId: l.u.INFO })
                            : i((0, r.jsx)(u.h, { error: m({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [e, t.isAuthorized, p, m, i]);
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
        88349: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => r });
            let r = (e) => {
                let t = e?.split(':')[0];
                return (t?.includes('.') && t?.split('.').pop()) || '';
            };
        },
        91959: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => n });
            var r = i(58217);
            let n = (e) => {
                let { artist: t, callback: i, shouldHistoryBack: n } = e;
                return (0, r.l)({ entity: t, callback: i, modalBehavior: void 0 === n ? void 0 : { shouldHistoryBack: n }, preventDefaultWhenSafe: !0 });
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
        94159: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => d });
            var r = i(53548),
                n = i(32384),
                a = i(92009),
                s = i(90796),
                l = i(6890),
                o = i(19025),
                c = i(58096),
                u = i(84429);
            let d = (0, a.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(s.I),
                    { hash: t } = (0, o.g)(),
                    { screen: i, tab: a } = (0, c.j)();
                return (0, u.c)((r) => {
                    e &&
                        i &&
                        void 0 !== t &&
                        (0, n.rw)(e, {
                            ...r,
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            skeletonId: i.skeletonId,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            ...(a ?? l.Ve),
                        });
                });
            });
        },
    },
    (e) => {
        (e.O(
            0,
            [
                9904, 9541, 2828, 8809, 1713, 4988, 4829, 1191, 8546, 8099, 6706, 4771, 4487, 2662, 6904, 2112, 987, 4261, 9347, 646, 8614, 8283, 4620, 2837, 4732, 9087,
                1598, 6719, 1928, 943, 9124, 900, 9934, 2470, 7670, 4441, 6374, 2088, 8979, 3300, 2909, 763, 2670, 7358,
            ],
            () => e((e.s = 7602)),
        ),
            (_N_E = e.O()));
    },
]);

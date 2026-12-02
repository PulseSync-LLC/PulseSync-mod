(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1528],
    {
        2955: (e) => {
            e.exports = {
                header: 'CollectionShelfRecentlyPlayed_header__Nx7Cc',
                shelfColumn: 'CollectionShelfRecentlyPlayed_shelfColumn__9xHhf',
                important: 'CollectionShelfRecentlyPlayed_important__HS0GM',
            };
        },
        4795: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => s });
            var n = r(72288),
                l = r(97956);
            let s = () => {
                var e, t;
                let {
                    user: r,
                    settings: { browserInfo: s },
                    experiments: o,
                } = (0, n.g)();
                return (
                    !(null == s ? void 0 : s.isTouch) &&
                    r.isAuthorized &&
                    !r.hasPlus &&
                    (null == (t = o.getExperiment(l.z.WebNextDesktopWebFreemium)) || null == (e = t.value) ? void 0 : e.closeListening) === 'on'
                );
            };
        },
        15816: (e, t, r) => {
            'use strict';
            r.d(t, { u: () => m });
            var n = r(53548),
                l = r(32384),
                s = r(92009),
                o = r(90796),
                i = r(6890),
                a = r(62939),
                c = r(19025),
                u = r(58096),
                d = r(84429);
            let m = (0, s.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(o.I),
                    { hash: t } = (0, c.g)(),
                    { screen: r, tab: s } = (0, u.j)(),
                    m = (0, n.useContext)(a.k)?.session,
                    { current: p } = (0, n.useRef)(Symbol()),
                    f = !!r,
                    _ = (n) => {
                        if (!e || !m || !r?.pageId || void 0 === t || !f) return !1;
                        let o = {
                            hash: t,
                            pageId: r.pageId,
                            pageStyle: r.pageStyle,
                            pagePlacement: r.pagePlacement,
                            mainObjectType: r.mainObjectType,
                            mainObjectId: r.mainObjectId,
                            skeletonId: r.skeletonId,
                            viewUuid: r.screenViewUuid,
                            ...(s ?? i.Ve),
                        };
                        return (n ? m.open(p, () => (0, l.Fn)(e, o)) : m.close(p, () => (0, l.PO)(e, o)), !0);
                    },
                    [h, C] = (0, n.useState)(() => ({ session: m, send: _, opened: !1 })),
                    v = h;
                (h.session !== m && C((v = { session: m, send: _, opened: !1 })),
                    (0, n.useInsertionEffect)(() => {
                        f && void 0 !== t && (v.send = _);
                    }, [v, t, f, _]));
                let g = (0, d.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, n.useEffect)(
                    () => (
                        g(v, !0),
                        () => {
                            (v.opened && g(v, !1), v.session?.release(p));
                        }
                    ),
                    [p, v, g],
                ),
                    (0, n.useEffect)(() => {
                        g(v, !0);
                    }, [v, t, f, g]));
            });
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
        17017: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { Z: () => n }),
                (function (e) {
                    ((e.METHOD_NOT_SUPPORTED = 'E_BEACON_METHOD_NOT_SUPPORTED'),
                        (e.NOT_AVAILABLE = 'E_BEACON_NOT_AVAILABLE'),
                        (e.QUEUE_FAILED = 'E_BEACON_QUEUE_FAILED'),
                        (e.NO_RESPONSE_DATA = 'E_BEACON_NO_RESPONSE_DATA'),
                        (e.RETRY_EXHAUSTED = 'E_BEACON_RETRY_EXHAUSTED'));
                })(n || (n = {})));
        },
        18486: (e, t, r) => {
            'use strict';
            r.d(t, { T: () => g });
            var n = r(88800),
                l = r(65724),
                s = r(53548),
                o = r(7356),
                i = r(19548),
                a = r(67618),
                c = r(17392),
                u = r(52300),
                d = r(90688),
                m = r(7555),
                p = r(19994),
                f = r(29504),
                _ = r(91292),
                h = r(16782),
                C = r.n(h);
            let v = (e) => {
                    let {
                        className: t,
                        coverUrl: r,
                        labeledForId: h,
                        subTitle: v,
                        title: g,
                        description: b,
                        viewAllActionLink: S,
                        controls: k,
                        titleSize: O = 'm',
                        coverBackgroundColor: y,
                        coverRadius: E = 's',
                        titleClassName: x,
                        titleLineClamp: T,
                        fallbackIconVariant: j,
                        available: N = !0,
                        onViewAllAction: w,
                        titleChildren: L,
                        children: I,
                        headingRef: A,
                        coverContainerClassName: P,
                        headingVariant: R = 'h3',
                        withDescriptionWidthLimit: B = !0,
                        isShimmerVisible: D,
                        isShimmerActive: M,
                        withCover: H,
                        withDescription: F,
                        forwardRef: U,
                        shimmerCoverClassName: W,
                        shouldSendAnalyticsOnLoaded: X,
                        ...V
                    } = e;
                    (0, i.W)({ enabled: !!X });
                    let K = (0, s.useRef)(null),
                        $ = r || H,
                        Y = b || F,
                        z = (0, s.useCallback)(() => {
                            K.current && 'focus' in K.current && K.current.focus();
                        }, []),
                        q = (0, a.S)(),
                        G = (0, s.useCallback)(() => {
                            w ? w() : q({ to: o.AppScreen.Link });
                        }, [q, w]),
                        Z = (0, s.useMemo)(
                            () =>
                                g && S && N
                                    ? (0, n.jsxs)(_.N, {
                                          className: C().title,
                                          containerClassName: C().linkContainer,
                                          textClassName: C().linkText,
                                          icon: (0, n.jsx)(u.I, { className: C().titleIcon, size: 'xs', variant: 'arrowRight' }),
                                          iconPosition: 'right',
                                          href: S,
                                          onClick: G,
                                          'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                          children: [
                                              (0, n.jsx)(f.DZ, {
                                                  id: h,
                                                  className: (0, l.$)(C().heading, x),
                                                  variant: R,
                                                  size: O,
                                                  weight: 'bold',
                                                  lineClamp: T,
                                                  ref: A,
                                                  children: g,
                                              }),
                                              L,
                                          ],
                                      })
                                    : (0, n.jsxs)('div', {
                                          className: C().title,
                                          children: [
                                              (0, n.jsx)(f.DZ, {
                                                  id: h,
                                                  className: (0, l.$)(C().heading, x, { [C().heading_notAvailable]: !N }),
                                                  variant: R,
                                                  size: O,
                                                  weight: 'bold',
                                                  lineClamp: T,
                                                  ref: A,
                                                  'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                                  children: g,
                                              }),
                                              L,
                                          ],
                                      }),
                            [N, G, A, R, h, g, x, T, O, S, L],
                        ),
                        J = (0, s.useMemo)(() => (F && D ? (0, n.jsx)(p.W, { isActive: M, className: C().shimmerDescription }) : b), [F, D, b, M]),
                        Q = (0, s.useMemo)(
                            () =>
                                H && D
                                    ? (0, n.jsx)(p.W, { isActive: M, className: (0, l.$)(C().shimmerCover, W), radius: 's' })
                                    : (0, n.jsx)(d._V, {
                                          src: r,
                                          fallbackIconVariant: j,
                                          style: { backgroundColor: y },
                                          className: C().cover,
                                          ref: K,
                                          onClick: z,
                                          fit: 'cover',
                                          withAvatarReplace: !0,
                                          fallbackIconSize: 's',
                                          'aria-hidden': !0,
                                          'data-test-id': c.S7.BLOCK_HEADER_COVER,
                                      }),
                            [y, r, j, z, M, D, W, H],
                        );
                    return (0, n.jsxs)('div', {
                        className: (0, l.$)(C().root, t),
                        ref: U,
                        ...V,
                        'data-test-id': c.S7.BLOCK_HEADER,
                        children: [
                            (0, n.jsxs)('div', {
                                className: C().start,
                                children: [
                                    $ && (0, n.jsx)(m.t, { radius: E, className: (0, l.$)(C().coverContainer, P), children: Q }),
                                    (0, n.jsxs)('div', {
                                        className: C().textContainer,
                                        children: [
                                            v,
                                            Z,
                                            Y &&
                                                (0, n.jsx)(f.HL, {
                                                    id: ''.concat(h, '-description'),
                                                    variant: 'span',
                                                    type: 'text',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    lineClamp: B ? 2 : void 0,
                                                    className: (0, l.$)(C().description, { [C().description_widthLimit]: B }),
                                                    'data-test-id': c.S7.BLOCK_HEADER_DESCRIPTION,
                                                    children: J,
                                                }),
                                        ],
                                    }),
                                ],
                            }),
                            k || I,
                        ],
                    });
                },
                g = (0, s.forwardRef)((e, t) => (0, n.jsx)(v, { forwardRef: t, ...e }));
        },
        19548: (e, t, r) => {
            'use strict';
            r.d(t, { W: () => a });
            var n = r(53548),
                l = r(92009),
                s = r(19025),
                o = r(67890),
                i = r(59886);
            let a = (0, l.n)({ event: 'LandingBlock.Loaded', kind: 'hook', requiredScopes: ['screen', 'block'] }, ({ enabled: e = !0 } = {}) => {
                let t = (0, n.useRef)(!1),
                    r = (0, o.N)(),
                    { hash: l } = (0, s.g)(),
                    a = (0, i.w)(),
                    c = (0, n.useMemo)(() => (a ? r.createBlockReporter(a.snapshot) : null), [r, a]);
                (0, n.useEffect)(() => {
                    e && a && c && !t.current && c.loaded({ objectsCount: a.snapshot.block.objectsCount, viewUuid: a.block.loadedSession.start() }) && (t.current = !0);
                }, [e, l, c, a]);
            });
        },
        19840: (e, t, r) => {
            'use strict';
            (r.d(t, { G: () => l }), r(46606));
            var n = r(91136);
            class l extends n.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(e, t) {
                    (super(e, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: t.cause }),
                        (this.statusCode = t.statusCode),
                        Object.setPrototypeOf(this, l.prototype));
                }
            }
        },
        23248: (e, t, r) => {
            'use strict';
            r.d(t, { B: () => c });
            var n = r(88800),
                l = r(53548),
                s = r(92009),
                o = r(25356),
                i = r(69952),
                a = r(67890);
            let c = (0, s.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: t, objectPosX: r, objectPosY: s, objectType: c }) => {
                    let u = (0, a.N)(),
                        d = (0, l.useContext)(o.p)?.loadedSession,
                        m = [c, t, r, s].join(':'),
                        [p, f] = (0, l.useState)(() => ({ client: u, identity: m, blockSession: d, viewSession: u.createBlockViewSession() }));
                    (p.client !== u || p.identity !== m || p.blockSession !== d) &&
                        f({ client: u, identity: m, blockSession: d, viewSession: u.createBlockViewSession() });
                    let _ = (0, l.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: t, objectPosX: r, objectPosY: s, objectType: c }, viewSession: p.viewSession }),
                        [t, r, s, c, p.viewSession],
                    );
                    return (0, n.jsx)(i.l, { value: _, children: e });
                },
            );
        },
        23931: (e) => {
            e.exports = { title: 'CollectionShelfShimmer_title__X3d9J' };
        },
        29008: (e, t, r) => {
            'use strict';
            r.d(t, { c: () => o, r: () => i });
            var n = r(53548),
                l = r(50987),
                s = r(61691),
                o = (function (e) {
                    return ((e.PIN = 'pin'), e);
                })({});
            let i = (e, t) => {
                let { formatMessage: r } = (0, l.A)();
                return (0, n.useMemo)(() => {
                    switch (e) {
                        case s._.SINGLE:
                            return r({ id: 'entity-names.single' });
                        case s._.PODCAST:
                            return r({ id: 'entity-names.podcast' });
                        case s._.AUDIOBOOK:
                            if ('pin' === t) return r({ id: 'entity-names.book' });
                            return r({ id: 'entity-names.audio' });
                        case s._.FAIRY_TALE:
                            return r({ id: 'entity-names.fairy-tale' });
                        default:
                            return r({ id: 'entity-names.album' });
                    }
                }, [e, r, t]);
            };
        },
        31764: (e, t, r) => {
            'use strict';
            r.d(t, { X: () => m });
            var n = r(88800),
                l = r(65724),
                s = r(53548),
                o = r(17392),
                i = r(88021),
                a = r(96817),
                c = r(52300),
                u = r(89544),
                d = r.n(u);
            let m = (e) => {
                let {
                        carouselRef: t,
                        backwardControlClassName: r,
                        forwardControlClassName: u,
                        className: m,
                        withSecondaryColor: p,
                        buttonSize: f = 'xxxs',
                        buttonVariant: _ = 'outline',
                    } = e,
                    { swipeBackward: h, swipeForward: C, shouldBackwardButtonBeDisabled: v, shouldForwardButtonBeDisabled: g, shouldHideControls: b } = (0, i.Y)(t),
                    S = (0, s.useCallback)(
                        (e) => {
                            (h(), e.stopPropagation());
                        },
                        [h],
                    ),
                    k = (0, s.useCallback)(
                        (e) => {
                            (C(), e.stopPropagation());
                        },
                        [C],
                    );
                return (0, n.jsxs)('div', {
                    className: (0, l.$)(d().root, m),
                    'data-test-id': o.S7.CAROUSEL_CONTROLS,
                    children: [
                        (0, n.jsx)(a.$, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, l.$)(d().control, r, { [d().control_hidden]: b, [d().control_withSecondaryColor]: p }),
                            onClick: S,
                            size: f,
                            radius: 'round',
                            variant: _,
                            withRipple: !1,
                            icon: (0, n.jsx)(c.I, { size: 'xxs', variant: 'arrowLeft' }),
                            disabled: v,
                            'data-test-id': o.S7.CAROUSEL_CONTROLS_BACKWARD_BUTTON,
                        }),
                        (0, n.jsx)(a.$, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, l.$)(d().control, u, { [d().control_hidden]: b, [d().control_withSecondaryColor]: p }),
                            onClick: k,
                            size: f,
                            radius: 'round',
                            variant: _,
                            withRipple: !1,
                            icon: (0, n.jsx)(c.I, { size: 'xxs', variant: 'arrowRight' }),
                            disabled: g,
                            'data-test-id': o.S7.CAROUSEL_CONTROLS_FORWARD_BUTTON,
                        }),
                    ],
                });
            };
        },
        32187: (e) => {
            e.exports = {
                header: 'CollectionShelfLiked_header__u9MqV',
                shelfColumn: 'CollectionShelfLiked_shelfColumn__4KX_5',
                important: 'CollectionShelfLiked_important__0K3qk',
            };
        },
        33699: (e, t, r) => {
            'use strict';
            r.d(t, { CollectionShelfPage: () => R });
            var n = r(88800),
                l = r(84961),
                s = r(53548),
                o = r(50987),
                i = r(74648),
                a = r(17392),
                c = r(66719),
                u = r(29504),
                d = r(99279),
                m = r(69630),
                p = r(46422),
                f = r(44230),
                _ = r(37670),
                h = r(72288),
                C = r(86790),
                v = r(60266),
                g = r(93317),
                b = r(51059),
                S = r(65724),
                k = r(79070),
                O = r(76843),
                y = r(4370),
                E = r(98644),
                x = r(67984),
                T = r(93015),
                j = r(95259),
                N = r(36623),
                w = r(2955),
                L = r.n(w);
            let I = (0, l.PA)((e) => {
                var t;
                let { className: r, itemsCount: l, headerClassName: o } = e,
                    {
                        sonataState: i,
                        collection: {
                            shelf: { recentlyPlayed: c },
                        },
                    } = (0, h.g)(),
                    u = (0, k.L)(() => {
                        var e;
                        return null == (e = c.entities)
                            ? void 0
                            : e.map((e, t) => {
                                  let r = (0, j.T)(e, c.typeForFrom);
                                  return (0, n.jsx)(
                                      O.K,
                                      {
                                          track: e.track,
                                          playContextParams: {
                                              contextData: r,
                                              queueParams: { index: t, entityId: e.track.id },
                                              loadContextMeta: !1,
                                              entitiesData: i.unloadedEntitiesDataFromModels,
                                          },
                                          withPodcastName: !0,
                                      },
                                      e.track.id,
                                  );
                              });
                    });
                return (c.isNeededToLoad && (0, s.use)(c.getData()), !c.isLoading && (null == (t = c.entities) ? void 0 : t.length))
                    ? (0, n.jsx)(x.$, {
                          blockHeaderClassName: (0, S.$)(L().header, o),
                          className: r,
                          carouselItemClassName: (0, S.$)(L().shelfColumn, L().important),
                          shimmer: (0, n.jsx)(T.D, { variant: E.X.PLAYLIST, isActive: !0 }),
                          isShimmerVisible: c.isLoading,
                          isShimmerActive: !0,
                          maxColumnsCount: x.D.ONE,
                          blockHeaderTitle: c.title,
                          itemsCountPerColumn: null != l ? l : 0,
                          viewAllActionLink: y.Z.collectionShelfRecentlyPlayed.href,
                          'data-test-id': a.Xk.collection.COLLECTION_SHELF_PAGE_RECENTLY_PLAYED_BLOCK,
                          children: u,
                      })
                    : (0, n.jsx)(N.E, { className: r });
            });
            var A = r(38446),
                P = r.n(A);
            let R = (0, l.PA)(() => {
                let {
                        collection: { shelf: e },
                    } = (0, h.g)(),
                    { contentScrollRef: t, setContentScrollRef: r } = (0, f.g)(),
                    { formatMessage: l } = (0, o.A)(),
                    S = (0, p.W)();
                return ((0, s.useEffect)(
                    () => () => {
                        e.reset();
                    },
                    [e],
                ),
                (0, _.J)(e.isResolved),
                e.isRejected)
                    ? (0, n.jsx)(d.SomethingWentWrong, {})
                    : (0, n.jsxs)(m.h, {
                          scrollElement: t,
                          outerTitle: l({ id: 'page.shelf' }),
                          children: [
                              (0, n.jsx)(g.Y, {
                                  variant: g.V.TEXT,
                                  withForwardControl: !1,
                                  withBackwardControl: S.canBack,
                                  children: (0, n.jsx)(u.DZ, {
                                      variant: 'h2',
                                      weight: 'bold',
                                      size: 'xl',
                                      lineClamp: 1,
                                      children: (0, n.jsx)(i.A, { id: 'page.shelf' }),
                                  }),
                              }),
                              (0, n.jsx)(c.N, {
                                  ref: r,
                                  containerClassName: P().scrollableContainer,
                                  className: P().root,
                                  'data-test-id': a.Xk.collection.COLLECTION_SHELF_PAGE,
                                  children: (0, n.jsxs)('div', {
                                      className: P().content,
                                      children: [
                                          e.hasRecentlyPlayed && (0, n.jsx)(I, { className: P().block, headerClassName: P().blockHeader, itemsCount: 5 }),
                                          e.hasLiked && (0, n.jsx)(b.m, { className: P().block, headerClassName: P().blockHeader, itemsCount: 5 }),
                                          (0, n.jsx)(v.A, { children: (0, n.jsx)(C.w, { className: P().footer }) }),
                                      ],
                                  }),
                              }),
                          ],
                      });
            });
        },
        36623: (e, t, r) => {
            'use strict';
            r.d(t, { E: () => d });
            var n = r(88800),
                l = r(84961),
                s = r(19994),
                o = r(98644),
                i = r(93015),
                a = r(23931),
                c = r.n(a);
            let u = () => Array.from({ length: 5 }, (e) => (0, n.jsx)(i.D, { variant: o.X.PLAYLIST, className: c().track, isActive: !0 }, e)),
                d = (0, l.PA)((e) => {
                    let { className: t, withHeader: r } = e;
                    return (0, n.jsxs)('div', {
                        className: t,
                        children: [r && (0, n.jsx)(s.W, { radius: 'l', width: 100, height: 24, className: c().title, isActive: !0 }), (0, n.jsx)(u, {})],
                    });
                });
        },
        37670: (e, t, r) => {
            'use strict';
            r.d(t, { J: () => s });
            var n = r(53548);
            r(30282);
            var l = r(58390);
            let s = (e) => {
                let t = (0, l.usePathname)(),
                    [r, s] = (0, n.useState)(!1);
                ((0, n.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, n.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !r && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), s(!0));
                    }, [e, r, t]));
            };
        },
        38446: (e) => {
            e.exports = {
                root: 'CollectionShelfPage_root__S0__c',
                scrollableContainer: 'CollectionShelfPage_scrollableContainer__9f317',
                content: 'CollectionShelfPage_content__AG3r8',
                block: 'CollectionShelfPage_block__34jyy',
                blockHeader: 'CollectionShelfPage_blockHeader__Qjoln',
                footer: 'CollectionShelfPage_footer__pgWKV',
            };
        },
        39217: (e, t, r) => {
            (Promise.resolve().then(r.bind(r, 57328)), Promise.resolve().then(r.bind(r, 33699)));
        },
        44616: (e) => {
            e.exports = {
                root: 'CarouselWithColumnsBlock_root__v_qoo',
                controls: 'CarouselWithColumnsBlock_controls__yCSFo',
                item: 'CarouselWithColumnsBlock_item__RBGs4',
                item_columns_one: 'CarouselWithColumnsBlock_item_columns_one__GuhDB',
                item_columns_two: 'CarouselWithColumnsBlock_item_columns_two__46rgZ',
                column: 'CarouselWithColumnsBlock_column__oMRES',
                backwardControl: 'CarouselWithColumnsBlock_backwardControl__b_uKR',
                controlsContainer: 'CarouselWithColumnsBlock_controlsContainer__4_1Ao',
            };
        },
        46606: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { X: () => n }),
                (function (e) {
                    ((e[(e.NOT_MODIFIED = 304)] = 'NOT_MODIFIED'),
                        (e[(e.NOT_FOUND = 404)] = 'NOT_FOUND'),
                        (e[(e.BAD_REQUEST = 400)] = 'BAD_REQUEST'),
                        (e[(e.REQUEST_TIMEOUT = 408)] = 'REQUEST_TIMEOUT'),
                        (e[(e.PRECONDITION_FAILED = 412)] = 'PRECONDITION_FAILED'),
                        (e[(e.TEAPOT = 418)] = 'TEAPOT'));
                })(n || (n = {})));
        },
        51059: (e, t, r) => {
            'use strict';
            r.d(t, { m: () => b });
            var n = r(88800),
                l = r(65724),
                s = r(84961),
                o = r(53548),
                i = r(17392),
                a = r(79070),
                c = r(46811),
                u = r(76843),
                d = r(4370),
                m = r(72288),
                p = r(98644),
                f = r(67984),
                _ = r(93015),
                h = r(70441),
                C = r(36623),
                v = r(32187),
                g = r.n(v);
            let b = (0, s.PA)((e) => {
                var t;
                let { className: r, itemsCount: s, headerClassName: v, carouselClassName: b } = e,
                    {
                        collection: {
                            shelf: { liked: S },
                        },
                    } = (0, m.g)(),
                    k = (0, a.L)(() => {
                        var e;
                        return null == (e = S.entities)
                            ? void 0
                            : e.map((e, t) => {
                                  if (e.album) return (0, n.jsx)(c.M, { album: e.album }, e.album.getKey(t));
                                  let r = (0, h.q)(e.track, t, S.typeForFrom);
                                  return (0, n.jsx)(u.K, { track: e.track, playContextParams: r, withPodcastName: !0 }, e.track.getKey(t));
                              });
                    });
                return (S.isNeededToLoad && (0, o.use)(S.getData()), !S.isLoading && (null == (t = S.entities) ? void 0 : t.length))
                    ? (0, n.jsx)(f.$, {
                          shimmer: (0, n.jsx)(_.D, { variant: p.X.PLAYLIST, isActive: !0 }),
                          isShimmerActive: !0,
                          isShimmerVisible: S.isLoading,
                          className: r,
                          carouselItemClassName: (0, l.$)(g().shelfColumn, g().important),
                          blockHeaderClassName: (0, l.$)(g().header, v),
                          carouselClassName: b,
                          blockHeaderTitle: S.title,
                          itemsCountPerColumn: null != s ? s : 0,
                          maxColumnsCount: f.D.ONE,
                          viewAllActionLink: d.Z.collectionShelfLiked.href,
                          'data-test-id': i.Xk.collection.COLLECTION_SHELF_PAGE_SHELF_LIKED_BLOCK,
                          children: k,
                      })
                    : (0, n.jsx)(C.E, { className: r, withHeader: !0 });
            });
        },
        53323: (e, t, r) => {
            'use strict';
            r.d(t, { F: () => u });
            var n,
                l = r(87819),
                s = r(53548),
                o = {
                    5881: (e, t, r) => {
                        function n() {
                            for (var e, t, r = 0, n = ''; r < arguments.length;)
                                (e = arguments[r++]) &&
                                    (t = (function e(t) {
                                        var r,
                                            n,
                                            l = '';
                                        if ('string' == typeof t || 'number' == typeof t) l += t;
                                        else if ('object' == typeof t)
                                            if (Array.isArray(t)) for (r = 0; r < t.length; r++) t[r] && (n = e(t[r])) && (l && (l += ' '), (l += n));
                                            else for (r in t) t[r] && (l && (l += ' '), (l += r));
                                        return l;
                                    })(e)) &&
                                    (n && (n += ' '), (n += t));
                            return n;
                        }
                        (r.r(t), r.d(t, { clsx: () => n, default: () => l }));
                        let l = n;
                    },
                    2876: (e, t, r) => {
                        (r.r(t), r.d(t, { default: () => n }));
                        let n = { root: 'IZnFMW4gXBshJODnvB1P', item: 'VJ9IexhAEuYSCyGiMfN4' };
                    },
                    9097: (e, t) => {
                        var r = Symbol.for('react.transitional.element');
                        function n(e, t, n) {
                            var l = null;
                            if ((void 0 !== n && (l = '' + n), void 0 !== t.key && (l = '' + t.key), 'key' in t))
                                for (var s in ((n = {}), t)) 'key' !== s && (n[s] = t[s]);
                            else n = t;
                            return { $$typeof: r, type: e, key: l, ref: void 0 !== (t = n.ref) ? t : null, props: n };
                        }
                        ((t.Fragment = Symbol.for('react.fragment')), (t.jsx = n), (t.jsxs = n));
                    },
                    4377: (e, t, r) => {
                        e.exports = r(9097);
                    },
                    792: (e, t, r) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.useCallbackRef = void 0));
                        let n = r(810);
                        t.useCallbackRef = function (e) {
                            let t = (0, n.useRef)({
                                stableFn: function () {
                                    for (var e = arguments.length, r = Array(e), n = 0; n < e; n++) r[n] = arguments[n];
                                    return t.current.callback(...r);
                                },
                                callback: e,
                            });
                            return (
                                (0, n.useInsertionEffect)(() => {
                                    t.current.callback = e;
                                }),
                                t.current.stableFn
                            );
                        };
                    },
                    597: (e, t, r) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }),
                            (t.useIntersectionObserver = t.createIntersectionObserver = t.getElementNameByDataAttribute = t.isInViewportNow = t.defaultOptions = void 0));
                        let n = r(810),
                            { innerWidth: l = 0, innerHeight: s = 0 } = window;
                        function o(e) {
                            let { top: t, right: r, bottom: n, left: o } = e.getBoundingClientRect();
                            return ((t >= 0 && t <= s) || (n >= 0 && n <= s)) && ((o >= 0 && o <= l) || (r >= 0 && r <= l));
                        }
                        function i(e) {
                            var t, r;
                            let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 'data-intersection-property-id';
                            return null != (r = null == e || null == (t = e.getAttribute) ? void 0 : t.call(e, n)) ? r : e.attributes[0];
                        }
                        function a(e, t) {
                            let r = new IntersectionObserver((t) => {
                                t.forEach((t) => {
                                    e(t, r);
                                });
                            }, t);
                            return r;
                        }
                        ((t.defaultOptions = { threshold: 0, preflightCheck: !0 }),
                            (t.isInViewportNow = o),
                            (t.getElementNameByDataAttribute = i),
                            (t.createIntersectionObserver = a),
                            (t.useIntersectionObserver = function (e, r, l) {
                                let [{ freezeOnceVisible: s, preflightCheck: c, ...u }, d = !1] =
                                        'boolean' == typeof r || void 0 === r ? [t.defaultOptions, r] : [{ ...t.defaultOptions, ...r }, l],
                                    [m, p] = (0, n.useState)({}),
                                    f = (0, n.useRef)(new Set()),
                                    _ = (0, n.useMemo)(
                                        () =>
                                            d
                                                ? null
                                                : a((e) => {
                                                      let t = i(e.target);
                                                      if (t && _) {
                                                          if (f.current.has(t)) return;
                                                          (p((r) => ({ ...r, [t]: { isIntersecting: e.isIntersecting } })),
                                                              s && e.isIntersecting && (f.current.add(t), _.unobserve(e.target)));
                                                      }
                                                  }, u),
                                        [d],
                                    );
                                return (
                                    (0, n.useLayoutEffect)(
                                        () => (
                                            _ &&
                                                !d &&
                                                e.forEach((e) => {
                                                    if (e.current) {
                                                        let t = !1;
                                                        if (c && (t = o(e.current))) {
                                                            let t = i(e.current);
                                                            p((e) => ({ ...e, [t]: { isIntersecting: !0 } }));
                                                        }
                                                        t || _.observe(e.current);
                                                    }
                                                }),
                                            () => {
                                                _ && _.disconnect();
                                            }
                                        ),
                                        [d, _, e.length],
                                    ),
                                    m
                                );
                            }));
                    },
                    4012: (e, t, r) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.useMergeRefs = void 0));
                        var n = r(1964);
                        Object.defineProperty(t, 'useMergeRefs', {
                            enumerable: !0,
                            get: function () {
                                return n.useMergeRefs;
                            },
                        });
                    },
                    1676: (e, t, r) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.useToggle = void 0));
                        let n = r(810);
                        t.useToggle = (e) => {
                            let [t, r] = (0, n.useState)(e);
                            (0, n.useEffect)(() => {
                                r(e);
                            }, [e]);
                            let l = (0, n.useCallback)(() => {
                                    r((e) => !e);
                                }, []),
                                s = (0, n.useCallback)(() => {
                                    r(!0);
                                }, []),
                                o = (0, n.useCallback)(() => {
                                    r(!1);
                                }, []);
                            return { state: t, toggle: l, setState: r, toggleTrue: s, toggleFalse: o };
                        };
                    },
                    1258: (e, t, r) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.AutoScrollCarousel = void 0));
                        let n = r(4377),
                            l = r(810),
                            s = r(792),
                            o = r(597),
                            i = r(4012),
                            a = r(1676),
                            c = r(7962),
                            u = r(2134),
                            d = r(7262);
                        t.AutoScrollCarousel = (e) => {
                            let {
                                    ref: t,
                                    children: r,
                                    autoplay: { enabled: m, delay: p, stopOnMouseEnter: f, stopOnFocusIn: _, stopOnInteraction: h },
                                    onPointerEnter: C,
                                    onPointerLeave: v,
                                    onPointerDown: g,
                                    onPointerUp: b,
                                    onPointerCancel: S,
                                    onFocus: k,
                                    onBlur: O,
                                    onScroll: y,
                                    onScrollEnd: E,
                                    ...x
                                } = e,
                                { state: T, toggleTrue: j, toggleFalse: N } = (0, a.useToggle)(!1),
                                { state: w, toggleTrue: L, toggleFalse: I } = (0, a.useToggle)(!1),
                                { state: A, setState: P, toggleFalse: R } = (0, a.useToggle)(!1),
                                { state: B, setState: D } = (0, a.useToggle)(!1),
                                { state: M, setState: H } = (0, a.useToggle)(!1),
                                { state: F, toggleTrue: U, toggleFalse: W } = (0, a.useToggle)(!1),
                                { state: X, toggleTrue: V } = (0, a.useToggle)(!1),
                                { state: K, setState: $ } = (0, a.useToggle)(!1),
                                Y = (0, l.useRef)(null),
                                z = (0, i.useMergeRefs)([Y, t]),
                                q = (0, d.useScrollEndFallback)(W),
                                G = l.Children.count(r),
                                Z = m && G > 1 && B && M && !K && !((f && A) || (_ && T) || (h && X) || w || F),
                                J = (0, s.useCallbackRef)((e) => {
                                    (P('mouse' === e.pointerType), null == C || C(e));
                                }),
                                Q = (0, s.useCallbackRef)((e) => {
                                    (R(), I(), null == v || v(e));
                                }),
                                ee = (0, s.useCallbackRef)((e) => {
                                    (L(), V(), null == g || g(e));
                                }),
                                et = (0, s.useCallbackRef)((e) => {
                                    (I(), null == b || b(e));
                                }),
                                er = (0, s.useCallbackRef)((e) => {
                                    (I(), null == S || S(e));
                                }),
                                en = (0, s.useCallbackRef)((e) => {
                                    (w || j(), null == k || k(e));
                                }),
                                el = (0, s.useCallbackRef)((e) => {
                                    (e.currentTarget.contains(e.relatedTarget) || N(), null == O || O(e));
                                }),
                                es = (0, s.useCallbackRef)((e) => {
                                    (U(), q(e.currentTarget), null == y || y(e));
                                }),
                                eo = (0, s.useCallbackRef)((e) => {
                                    (W(), null == E || E(e));
                                });
                            return (
                                (0, l.useEffect)(() => {
                                    let e = matchMedia('(prefers-reduced-motion: reduce)'),
                                        t = () => $(e.matches);
                                    return (t(), e.addEventListener('change', t), () => e.removeEventListener('change', t));
                                }, [$]),
                                (0, l.useEffect)(() => {
                                    let e = Y.current;
                                    if (!e) return;
                                    let t = (0, o.createIntersectionObserver)((e) => {
                                        D(e.isIntersecting && e.intersectionRatio > 0);
                                    });
                                    return (t.observe(e), () => t.disconnect());
                                }, [Y, D]),
                                (0, l.useEffect)(() => {
                                    let e = () => H('visible' === document.visibilityState);
                                    return (document.addEventListener('visibilitychange', e), e(), () => document.removeEventListener('visibilitychange', e));
                                }, [H]),
                                (0, l.useEffect)(() => {
                                    let e = Y.current;
                                    if (!e || !Z) return;
                                    let t = setInterval(() => {
                                        let r = (0, u.getNextCarouselScrollPosition)(e);
                                        void 0 !== r && (clearInterval(t), U(), e.scrollTo({ left: r, behavior: 'smooth' }));
                                    }, p);
                                    return () => clearInterval(t);
                                }, [Y, p, Z, G, U]),
                                (0, n.jsx)(c.CarouselBase, {
                                    ref: z,
                                    ...x,
                                    onPointerEnter: J,
                                    onPointerLeave: Q,
                                    onPointerDown: ee,
                                    onPointerUp: et,
                                    onPointerCancel: er,
                                    onFocus: en,
                                    onBlur: el,
                                    onScroll: es,
                                    onScrollEnd: eo,
                                    children: r,
                                })
                            );
                        };
                    },
                    2134: (e, t) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }),
                            (t.getNextCarouselScrollPosition = void 0),
                            (t.getNextCarouselScrollPosition = (e) => {
                                let t = e.scrollWidth - e.clientWidth;
                                if (t <= 1) return;
                                let r = getComputedStyle(e),
                                    n = parseFloat(r.scrollPaddingLeft) || 0,
                                    l = parseFloat(r.scrollPaddingRight) || 0,
                                    s = e.getBoundingClientRect().left + e.clientLeft,
                                    o = 0;
                                for (let r of e.children) {
                                    let i = r.getBoundingClientRect(),
                                        a = getComputedStyle(r).scrollSnapAlign,
                                        c = i.left - s + e.scrollLeft,
                                        u = Math.max(0, Math.min(t, 'center' === a ? c + i.width / 2 - (e.clientWidth + n - l) / 2 : c - n));
                                    if (u > e.scrollLeft + 1) {
                                        o = u;
                                        break;
                                    }
                                }
                                if (!(1 >= Math.abs(o - e.scrollLeft))) return o;
                            }));
                    },
                    7262: (e, t, r) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.useScrollEndFallback = void 0));
                        let n = r(810),
                            l = r(792);
                        t.useScrollEndFallback = (e) => {
                            let t = (0, n.useRef)(void 0),
                                r = (0, l.useCallbackRef)(e);
                            return (
                                (0, n.useEffect)(() => () => clearTimeout(t.current), []),
                                (0, l.useCallbackRef)((e) => {
                                    'onscrollend' in e || (clearTimeout(t.current), (t.current = setTimeout(r, 200)));
                                })
                            );
                        };
                    },
                    4014: (e, t, r) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Carousel = void 0));
                        let n = r(4377),
                            l = r(1258),
                            s = r(7962);
                        t.Carousel = (e) => {
                            let { autoplay: t, ...r } = e;
                            return t ? (0, n.jsx)(l.AutoScrollCarousel, { ...r, autoplay: t }) : (0, n.jsx)(s.CarouselBase, { ...r });
                        };
                    },
                    7962: function (e, t, r) {
                        var n =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.CarouselBase = void 0));
                        let l = r(4377),
                            s = r(5881),
                            o = r(810),
                            i = n(r(2876));
                        t.CarouselBase = (e) => {
                            let { className: t, itemClassName: r, children: n, ref: a, role: c, ...u } = e;
                            return (0, l.jsx)('ol', {
                                ref: a,
                                className: (0, s.clsx)(i.default.root, t),
                                ...u,
                                role: null != c ? c : 'list',
                                children: o.Children.map(n, (e) => (0, l.jsx)('li', { className: (0, s.clsx)(i.default.item, r), children: e })),
                            });
                        };
                    },
                    1964: (e) => {
                        e.exports = l;
                    },
                    810: (e) => {
                        e.exports = n || (n = r.t(s, 2));
                    },
                },
                i = {};
            function a(e) {
                var t = i[e];
                if (void 0 !== t) return t.exports;
                var r = (i[e] = { exports: {} });
                return (o[e].call(r.exports, r, r.exports, a), r.exports);
            }
            ((a.d = (e, t) => {
                for (var r in t) a.o(t, r) && !a.o(e, r) && Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
            }),
                (a.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
                (a.r = (e) => {
                    ('undefined' != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
                        Object.defineProperty(e, '__esModule', { value: !0 }));
                }));
            var c = {};
            (() => {
                (Object.defineProperty(c, 'X', { value: !0 }), (c.l = void 0));
                var e = a(4014);
                Object.defineProperty(c, 'l', {
                    enumerable: !0,
                    get: function () {
                        return e.Carousel;
                    },
                });
            })();
            var u = c.l;
            c.X;
        },
        56446: (e, t, r) => {
            'use strict';
            r.d(t, { k: () => d });
            var n = r(88800),
                l = r(53548),
                s = r(50987),
                o = r(17392),
                i = r(96817),
                a = r(52300),
                c = r(39318);
            let u = (e) => {
                    let {
                            variant: t,
                            withRipple: r,
                            size: l,
                            radius: u,
                            iconSize: d,
                            disabled: m,
                            onClick: p,
                            iconClassName: f,
                            className: _,
                            forwardRef: h,
                            style: C,
                            children: v,
                        } = e,
                        { formatMessage: g } = (0, s.A)(),
                        b = g({ id: 'trailer.button-aria-label' });
                    return (0, n.jsx)(i.$, {
                        className: _,
                        color: 'secondary',
                        radius: u,
                        size: l,
                        variant: t,
                        withRipple: r,
                        flexIcon: !0,
                        'aria-label': b,
                        onClick: p,
                        ref: h,
                        icon: (0, n.jsx)(a.I, { variant: 'trailer', size: d, className: f }),
                        disabled: m,
                        'data-intersection-property-id': c.N,
                        style: C,
                        'data-test-id': o.S7.TRAILER_BUTTON,
                        children: v,
                    });
                },
                d = (0, l.forwardRef)((e, t) => (0, n.jsx)(u, { forwardRef: t, ...e }));
        },
        60757: (e, t, r) => {
            'use strict';
            r.d(t, { c: () => l });
            var n = r(58217);
            let l = (e) => {
                let { album: t, callback: r, shouldHistoryBack: l } = e;
                return (0, n.l)({ entity: t, callback: r, modalBehavior: void 0 === l ? void 0 : { shouldHistoryBack: l }, preventDefaultWhenSafe: !0 });
            };
        },
        65338: (e, t, r) => {
            'use strict';
            r.d(t, { a: () => p });
            var n = r(88800),
                l = r(53548),
                s = r(62939),
                o = r(92009),
                i = r(67890),
                a = r(7356),
                c = r(32384),
                u = r(19025);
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
                    let r =
                        d.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                r = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                n = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                r();
                                            } finally {
                                                ((t = !1), e.length > 0 && n());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (r(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), n());
                                },
                            };
                        })();
                    (d.set(t, r), (this.queue = r));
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
            let p = (0, o.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...r }) => {
                    let o = (0, i.N)(),
                        d = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === a.DomainObjectType.NonApplicable))))(
                            r,
                        ),
                        [p, f] = (0, l.useState)(() => {
                            let e = new m(o.createScreenSession().screenViewUuid, o);
                            return { client: o, input: r, isReady: d, scope: d ? o.createScreenScope(r, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: r, to: n }) => {
                            let { hash: s } = (0, u.g)(),
                                o = (0, l.useRef)(void 0);
                            (0, l.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === o.current) {
                                    let { href: e, search: t } = window.location;
                                    o.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let l = o.current;
                                l &&
                                    r &&
                                    s &&
                                    ((o.current = null),
                                    (0, c.ID)(e, {
                                        pageId: a.AppScreen.Link,
                                        from: a.AppScreen.Link,
                                        to: n,
                                        hash: s,
                                        deepLink: l,
                                        entityType: a.EntityTypes.Deeplink,
                                        entityId: a.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, s, r, n]);
                        })({ client: o, enabled: t, isScreenReady: d, to: r.pageId }),
                        p.client !== o || p.input.pageId !== r.pageId || p.input.skeletonId !== r.skeletonId)
                    ) {
                        let t = new m(o.createScreenSession().screenViewUuid, o),
                            l = { client: o, input: r, isReady: d, scope: d ? o.createScreenScope(r, t) : null, session: t };
                        return (f(l), (0, n.jsx)(s.k, { value: l, children: e }));
                    }
                    if (
                        p.isReady !== d ||
                        p.input.mainObjectType !== r.mainObjectType ||
                        p.input.mainObjectId !== r.mainObjectId ||
                        p.input.displayReasonId !== r.displayReasonId ||
                        p.input.pageIdForFrom !== r.pageIdForFrom ||
                        p.input.pagePlacement !== r.pagePlacement ||
                        p.input.pageStyle !== r.pageStyle
                    ) {
                        let t = { ...p, input: r, isReady: d, scope: d ? o.createScreenScope(r, p.session) : null };
                        return (f(t), (0, n.jsx)(s.k, { value: t, children: e }));
                    }
                    return (0, n.jsx)(s.k, { value: p, children: e });
                },
            );
        },
        67984: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => v, D: () => h });
            var n = r(88800),
                l = r(65724),
                s = r(35802),
                o = r(53548),
                i = r(35412),
                a = r(7356),
                c = r(23248),
                u = r(17392),
                d = r(53323),
                m = r(18486),
                p = r(31764),
                f = r(44616),
                _ = r.n(f),
                h = (function (e) {
                    return ((e.ONE = 'one'), (e.TWO = 'two'), e);
                })({});
            let C = (e) => {
                    let {
                            className: t,
                            forwardRef: r,
                            isShimmerVisible: f,
                            isColumnsShimmerVisible: h,
                            isHeaderWithoutControls: C,
                            maxColumnsCount: v,
                            carouselItemClassName: g,
                            carouselClassName: b,
                            children: S,
                            itemsCountPerColumn: k,
                            shimmer: O,
                            viewAllActionLink: y,
                            blockHeaderClassName: E,
                            additionalControl: x,
                            blockHeaderDescription: T,
                            blockHeaderTitle: j,
                            blockHeaderCoverUrl: N,
                            withBlockHeaderDescription: w,
                            withBlockHeaderCover: L,
                            blockHeaderHeadingVariant: I,
                            isShimmerActive: A,
                            shouldResetCarouselScroll: P,
                            beforeCarousel: R,
                            ...B
                        } = e,
                        [D, M] = (0, o.useState)(),
                        H = (0, o.useId)(),
                        F = (0, o.useRef)(null),
                        U = 'two' === v,
                        W = 'string' == typeof y ? String(y) : '',
                        X = null != h ? h : f,
                        V = (0, o.useCallback)(
                            (e) => {
                                let t = (0, s.A)(e, k).slice(0, U ? 2 : 1);
                                return (
                                    1 === t.length ? M('one') : M('two'),
                                    t.map((e, t) => (0, n.jsx)('div', { className: _().column, 'data-test-id': u.S7.CAROUSEL_WITH_COLUMNS_BLOCK_COLUMN, children: e }, t))
                                );
                            },
                            [k, U],
                        ),
                        K = (0, o.useMemo)(() => {
                            if (X) return V(Array.from({ length: 2 * k }, (e, t) => (0, o.cloneElement)(O, { key: t })));
                            return V(S);
                        }, [S, V, X, k, O]),
                        $ = (0, o.useMemo)(
                            () =>
                                C
                                    ? null
                                    : (0, n.jsxs)('div', {
                                          className: _().controlsContainer,
                                          children: [x, (0, n.jsx)(p.X, { carouselRef: F, className: _().controls, backwardControlClassName: _().backwardControl })],
                                      }),
                            [x, C],
                        );
                    return (
                        (0, o.useEffect)(() => {
                            F.current && P && F.current.scrollTo(0, 0);
                        }, [P]),
                        (0, n.jsxs)('section', {
                            ref: r,
                            className: (0, l.$)(_().root, t),
                            ...(0, i.OZ)(B),
                            children: [
                                (0, n.jsx)(c.B, {
                                    objectType: a.DomainObjectType.Shortcut,
                                    objectId: W,
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    children: (0, n.jsx)(m.T, {
                                        coverUrl: N,
                                        title: j,
                                        description: T,
                                        className: E,
                                        labeledForId: H,
                                        viewAllActionLink: y,
                                        controls: $,
                                        isShimmerVisible: f,
                                        isShimmerActive: A,
                                        withDescription: w,
                                        withCover: L,
                                        headingVariant: I,
                                    }),
                                }),
                                R,
                                (0, n.jsx)(d.F, {
                                    itemClassName: (0, l.$)(_().item, _()['item_columns_'.concat(X && U ? 'two' : D)], g),
                                    className: b,
                                    ref: F,
                                    'aria-labelledby': H,
                                    'data-test-id': u.S7.CAROUSEL_WITH_COLUMNS_BLOCK_CAROUSEL,
                                    children: K,
                                }),
                            ],
                        })
                    );
                },
                v = (0, o.forwardRef)((e, t) => (0, n.jsx)(C, { forwardRef: t, ...e }));
        },
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function r(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function n(e) {
                var n = [];
                return (function e(l) {
                    if (null === l || 'object' != typeof l) return l;
                    if (-1 !== n.indexOf(l)) return '[Circular]';
                    if ((n.push(l), 'function' == typeof l.toJSON))
                        try {
                            var s = e(l.toJSON());
                            return (n.pop(), s);
                        } catch (e) {
                            return r(e);
                        }
                    if (Array.isArray(l)) {
                        var o = l.map(e);
                        return (n.pop(), o);
                    }
                    var i = Object.keys(l).reduce(function (n, s) {
                        return (
                            (n[s] = e(
                                (function (e, n) {
                                    if (t.call(e, n))
                                        try {
                                            return e[n];
                                        } catch (e) {
                                            return r(e);
                                        }
                                    return e[n];
                                })(l, s),
                            )),
                            n
                        );
                    }, {});
                    return (n.pop(), i);
                })(e);
            }
            ((e.exports = function (e, t, r) {
                return JSON.stringify(n(e), t, r);
            }),
                (e.exports.ensureProperties = n));
        },
        88021: (e, t, r) => {
            'use strict';
            r.d(t, { Y: () => u });
            var n,
                l = r(46257),
                s = r(53548),
                o = {
                    352: (e) => {
                        e.exports = l;
                    },
                    810: (e) => {
                        e.exports = n || (n = r.t(s, 2));
                    },
                },
                i = {};
            function a(e) {
                var t = i[e];
                if (void 0 !== t) return t.exports;
                var r = (i[e] = { exports: {} });
                return (o[e](r, r.exports, a), r.exports);
            }
            var c = {};
            ((() => {
                (Object.defineProperty(c, 'X', { value: !0 }), (c.l = void 0));
                let e = a(810),
                    t = a(352);
                c.l = (r) => {
                    let [n, l] = (0, e.useState)(!0),
                        [s, o] = (0, e.useState)(!0),
                        i = () => {
                            let e = null == r ? void 0 : r.current;
                            e && (l(0 === e.scrollLeft), o(e.scrollWidth - e.scrollLeft <= e.offsetWidth + 10));
                        };
                    ((0, e.useEffect)(() => {
                        i();
                    }, [r, i]),
                        (0, e.useEffect)(() => {
                            let e = null == r ? void 0 : r.current;
                            return (
                                null == e || e.addEventListener('scroll', i),
                                window.addEventListener('resize', i),
                                () => {
                                    (null == e || e.removeEventListener('scroll', i), window.removeEventListener('resize', i));
                                }
                            );
                        }, [r, i]));
                    let a = (0, e.useMemo)(
                        () =>
                            (0, t.throttle)(
                                () => {
                                    r && r.current && (r.current.scrollLeft += r.current.offsetWidth / 2);
                                },
                                420,
                                { trailing: !1 },
                            ),
                        [r],
                    );
                    return {
                        swipeBackward: (0, e.useMemo)(
                            () =>
                                (0, t.throttle)(
                                    () => {
                                        r && r.current && (r.current.scrollLeft -= r.current.offsetWidth / 2);
                                    },
                                    420,
                                    { trailing: !1 },
                                ),
                            [r],
                        ),
                        swipeForward: a,
                        shouldBackwardButtonBeDisabled: n,
                        shouldForwardButtonBeDisabled: s,
                        shouldHideControls: n && s,
                    };
                };
            })(),
                c.X);
            var u = c.l;
        },
        89544: (e) => {
            e.exports = {
                root: 'CarouselControls_root__E_hwc',
                control: 'CarouselControls_control__L8t4i',
                control_hidden: 'CarouselControls_control_hidden__pLrn6',
                control_withSecondaryColor: 'CarouselControls_control_withSecondaryColor__KqSEN',
            };
        },
        89916: (e, t, r) => {
            'use strict';
            r.d(t, { GX: () => s.G, X1: () => n.X, m5: () => l.m });
            var n = r(46606),
                l = r(91136),
                s = r(19840);
            r(17017);
        },
        91136: (e, t, r) => {
            'use strict';
            r.d(t, { m: () => l });
            class n extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: r = 'E_INTERNAL', data: l = {}, ...s } = t,
                        o = e || 'Internal error';
                    (super(o, s), (this.message = o), (this.code = r), (this.data = l), (this.stack = Error(o).stack), Object.setPrototypeOf(this, n.prototype));
                }
            }
            class l extends n {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: t = 'E_HTTP_CLIENT', ...r } = {}) {
                    (super(e, { code: t, ...r }), Object.setPrototypeOf(this, l.prototype));
                }
            }
        },
        94159: (e, t, r) => {
            'use strict';
            r.d(t, { I: () => d });
            var n = r(53548),
                l = r(32384),
                s = r(92009),
                o = r(90796),
                i = r(6890),
                a = r(19025),
                c = r(58096),
                u = r(84429);
            let d = (0, s.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(o.I),
                    { hash: t } = (0, a.g)(),
                    { screen: r, tab: s } = (0, c.j)();
                return (0, u.c)((n) => {
                    e &&
                        r &&
                        void 0 !== t &&
                        (0, l.rw)(e, {
                            ...n,
                            hash: t,
                            pageId: r.pageId,
                            pageStyle: r.pageStyle,
                            pagePlacement: r.pagePlacement,
                            skeletonId: r.skeletonId,
                            mainObjectType: r.mainObjectType,
                            mainObjectId: r.mainObjectId,
                            ...(s ?? i.Ve),
                        });
                });
            });
        },
        95259: (e, t, r) => {
            'use strict';
            r.d(t, { T: () => s });
            var n,
                l = r(18593);
            !(function (e) {
                ((e.ALBUM = 'album'), (e.PLAYLIST = 'playlist'));
            })(n || (n = {}));
            let s = (e, t) => {
                var r, s;
                return e.type === n.ALBUM
                    ? { type: l.K.Album, meta: { id: (null == (s = e.album) ? void 0 : s.id) || 0 }, from: t || '' }
                    : { type: l.K.Playlist, meta: { id: (null == (r = e.playlist) ? void 0 : r.id) || '' }, from: t || '' };
            };
        },
    },
    (e) => {
        (e.O(
            0,
            [
                2828, 9904, 8546, 8809, 4988, 5047, 1191, 4829, 3375, 3730, 6706, 4771, 2662, 6904, 2112, 987, 4261, 9347, 646, 8614, 8283, 4620, 2837, 6949, 4732, 9087,
                1598, 6719, 1928, 943, 9124, 900, 9934, 2470, 7670, 4441, 6374, 8979, 818, 7053, 4260, 763, 2670, 7358,
            ],
            () => e((e.s = 39217)),
        ),
            (_N_E = e.O()));
    },
]);

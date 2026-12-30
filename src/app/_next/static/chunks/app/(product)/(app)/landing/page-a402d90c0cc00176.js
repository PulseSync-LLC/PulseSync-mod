(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2626],
    {
        1606: (e, t, a) => {
            'use strict';
            var l;
            (a.d(t, { n: () => l }),
                (function (e) {
                    ((e.ALBUM = 'album_tab'), (e.PRESAVED_ALBUM = 'presaved_album_tab'));
                })(l || (l = {})));
        },
        5085: (e) => {
            e.exports = {
                container: 'SkeletonBlock_container__BE40w',
                important: 'SkeletonBlock_important__mf3Zo',
                container_withContentVisibility: 'SkeletonBlock_container_withContentVisibility__Iq2_D',
                headerContainer: 'SkeletonBlock_headerContainer__qVrPn',
                tracksContainer: 'SkeletonBlock_tracksContainer__BEMi0',
            };
        },
        5818: (e) => {
            e.exports = {
                coverBlock: 'ArtistCard_coverBlock__YCSus',
                like: 'ArtistCard_like__jmlKc',
                root: 'ArtistCard_root__F4RfA',
                root_selected: 'ArtistCard_root_selected__9Djbq',
                cover: 'ArtistCard_cover__RSTvK',
                image: 'ArtistCard_image__Uab5w',
                name: 'ArtistCard_name__IF9yZ',
                icon: 'ArtistCard_icon__PjbJI',
            };
        },
        7110: (e, t, a) => {
            'use strict';
            (a.r(t), a.d(t, { default: () => eI }));
            var l = a(88800),
                r = a(58390),
                n = a(72288),
                o = a(97956),
                s = a(84961),
                i = a(53548),
                d = a(80822),
                c = a(37848),
                u = a(17392),
                _ = a(18755),
                h = a(72113),
                m = a(97674),
                v = a(25772),
                f = a(14847),
                b = a(20129),
                g = a(13187),
                k = a(69630),
                p = a(98427),
                x = a(46422),
                C = a(44230),
                S = a(37670);
            let A = new Set(Object.values(a(23706).p)),
                E = (e) => A.has(e);
            var N = a(98904),
                I = a(60266),
                w = a(16689),
                j = a(58857),
                L = a.n(j);
            let T = (0, s.PA)((e) => {
                let { skeleton: t } = e,
                    { landing: a } = (0, n.g)(),
                    r = (0, x.W)(),
                    { contentScrollRef: o, setContentScrollRef: s } = (0, C.g)();
                ((0, i.useEffect)(() => () => a.reset(), [a]), (0, S.J)(a.isResolved));
                let A = (0, _.c)(() => {
                    if (a.isLoaded) return a.getSkeleton({ id: a.id || t }, { preloadBlocksCount: 2, withWizardRefresh: !0 });
                });
                if ((a.isNeededToLoad && (0, i.use)(a.getSkeleton({ id: t }, { preloadBlocksCount: 2, withWizardRefresh: !0 })), a.isRejected))
                    return (0, l.jsx)(f.SomethingWentWrong, {});
                let j = !E(a.id) && r.canBack;
                return (0, l.jsxs)(c.a, {
                    shouldTrackIncomingDeeplink: !0,
                    pageId: d.AppScreen.DynamicScreen,
                    pageIdForFrom: p.b.LANDING,
                    skeletonId: t,
                    mainObjectType: d.DomainObjectType.NonApplicable,
                    mainObjectId: '',
                    children: [
                        (0, l.jsx)(k.h, {
                            scrollElement: o,
                            headerThreshold: 134,
                            children: (0, l.jsxs)(h.N, {
                                className: L().root,
                                containerClassName: L().content,
                                ref: s,
                                'data-test-id': u.Xk.landing.LANDING_PAGE,
                                children: [
                                    (0, l.jsxs)('div', {
                                        className: L().header,
                                        children: [
                                            j && (0, l.jsx)(w.L, { withForwardControl: !1, withBackwardControl: j }),
                                            (0, l.jsx)(m.t, {
                                                variant: 'h1',
                                                weight: 'bold',
                                                size: 'xl',
                                                className: L().title,
                                                'data-test-id': u.Xk.landing.LANDING_PAGE_HEADER,
                                                children: a.title,
                                            }),
                                        ],
                                    }),
                                    (0, l.jsx)('div', {
                                        className: L().landing,
                                        children: (0, l.jsx)(v.E, {
                                            landing: a,
                                            errorComponent: (0, l.jsx)(f.SomethingWentWrong, { className: L().error, withBackwardControl: !1 }),
                                        }),
                                    }),
                                    (0, l.jsx)(I.A, { children: (0, l.jsx)(N.w, { className: L().footer }) }),
                                ],
                            }),
                        }),
                        (0, l.jsx)(g.D, {}),
                        (0, l.jsx)(b.p, { onFinishSuccess: A }),
                    ],
                });
            });
            var R = a(11699),
                O = a(12739),
                M = a(85491),
                D = a(93317),
                y = a(65724),
                P = a(4086),
                z = a(41928),
                B = a(74773),
                W = a(63807),
                F = a(87366),
                G = a(76099),
                V = a(21076),
                H = a.n(V);
            let K = (0, s.PA)((e) => {
                var t, a, r;
                let {
                        skeleton: o,
                        landing: s,
                        tabsState: d,
                        tabElementId: c,
                        headerClassName: h,
                        headerVariant: m,
                        stickyHeaderClassName: v,
                        staticHeaderClassName: f,
                        stickyHeaderTabIndex: b,
                        tabWithHeadingTitle: g,
                        tabWithCovers: k,
                        tabWithSubtitle: p,
                    } = e,
                    { tabs: x } = s,
                    { isScrolling: S } = (0, i.useContext)(W.B),
                    { contentScrollRef: A } = (0, C.g)(),
                    {
                        settings: { isMobile: E },
                    } = (0, n.g)(),
                    N = (0, z.N)().get(P.ni),
                    I = null == o || null == (t = o.root) ? void 0 : t.getTabsBlock(),
                    w = (0, i.useRef)(null);
                (0, i.useEffect)(() => {
                    I && N.loadNodes([I.data.id]);
                }, [N, I]);
                let j = (0, _.c)((e) => {
                    var t;
                    (E ? window.scrollTo(0, 0) : A && (A.scrollTop = 0), null == (t = d.onTabChange) || t.call(d, e));
                });
                return (0, l.jsx)(D.Y, {
                    compositeHeaderRef: w,
                    className: (0, y.$)(H().header, h),
                    variant: m,
                    stickyClassName: v,
                    staticClassName: f,
                    stickyChild: (0, l.jsx)(G.wI, {
                        isShimmerVisible: x.isLoading || s.isLoading,
                        className: H().stickyTabs,
                        shimmer: (0, l.jsx)(G.zr, {}),
                        elementId: c,
                        'data-test-id': u.e8.landing.MAIN_TABS,
                        value: d.value,
                        onTabChange: j,
                        children:
                            null == (a = x.data)
                                ? void 0
                                : a.flatMap((e, t) => {
                                      let { meta: a, blocks: r } = e;
                                      return r.length
                                          ? [
                                                (0, l.jsx)(
                                                    F.o,
                                                    {
                                                        className: H().tab,
                                                        value: t,
                                                        'aria-label': a.title,
                                                        title: a.title,
                                                        'aria-hidden': !S && m !== D.V.STICKY,
                                                        tabIndex: null != b ? b : S ? 0 : -1,
                                                    },
                                                    a.id,
                                                ),
                                            ]
                                          : [];
                                  }),
                    }),
                    children: (0, l.jsx)(G.wI, {
                        className: (0, y.$)(H().tabCarousel, H().important),
                        elementId: c,
                        'data-test-id': u.e8.landing.MAIN_TABS,
                        ...d,
                        children:
                            null == (r = x.data)
                                ? void 0
                                : r.flatMap((e, t) => {
                                      let { meta: a, data: r, blocks: n } = e;
                                      return n.length
                                          ? [
                                                (0, l.jsx)(
                                                    F.o,
                                                    {
                                                        className: H().tab,
                                                        value: t,
                                                        'aria-label': a.title,
                                                        title: a.title,
                                                        subtitle: null == r ? void 0 : r.subtitle,
                                                        covers: null == r ? void 0 : r.covers,
                                                        'aria-hidden': S,
                                                        tabIndex: S ? -1 : 0,
                                                        withCovers: k,
                                                        withSubtitle: p,
                                                        withHeading: g,
                                                        isShimmerVisible: x.loadingState === B.G.PENDING,
                                                    },
                                                    a.id,
                                                ),
                                            ]
                                          : [];
                                  }),
                    }),
                });
            });
            var U = a(29517),
                Y = a.n(U),
                $ = a(26732);
            let X = [],
                Z = (e, t) => {
                    let a = (0, i.useCallback)(
                            (t) => {
                                var a;
                                return null != (a = null == e ? void 0 : e.blocksIndexesToShow.onChange(t)) ? a : () => void 0;
                            },
                            [e],
                        ),
                        l = () => {
                            var t;
                            return null != (t = null == e ? void 0 : e.blocksIndexesToShow.value) ? t : X;
                        },
                        r = (0, i.useSyncExternalStore)(a, l, l),
                        n = new Map();
                    return (
                        t.forEach((e, t) => {
                            n.set(e.id, { block: e, blockIndex: t });
                        }),
                        {
                            blockIndexesToShow: r,
                            getBlockBySdkIndex: (t) => {
                                let a = 'number' == typeof t ? (null == e ? void 0 : e.children[t]) : void 0;
                                return a && n.get(a.data.id);
                            },
                        }
                    );
                };
            var q = a(88542),
                J = a(76106);
            let Q = (e) => {
                let t = (0, z.N)().get(P.ni),
                    {
                        settings: { isMobile: a },
                    } = (0, n.g)(),
                    { contentScrollRef: l } = (0, C.g)(),
                    [r, o] = (0, q.d)(),
                    s = a ? 16 : 24;
                return (
                    (0, i.useEffect)(() => {
                        let n = a ? window : l;
                        if (void 0 !== e && r && n) return t.observeList({ container: r, scrollElement: n, tabId: e, sizes: J.X, gap: s, overscan: 3 });
                    }, [r, l, s, a, t, e]),
                    { containerRef: r, setContainerRef: o, gap: s }
                );
            };
            var ee = a(29595),
                et = a(74965),
                ea = a(9492);
            let el = (e) => {
                let { notify: t, dismiss: a } = (0, et.l)(),
                    r = (0, i.useRef)(void 0),
                    n = (0, _.c)(() => {
                        (null == e || e.reloadErrorBlocks(), a({ notificationId: r.current }), (r.current = void 0));
                    });
                (0, i.useEffect)(() => {
                    if (!e) return;
                    let o = e.hasErrorBlocks.onChange(() => {
                        e.hasErrorBlocks.value && !r.current && (r.current = t((0, l.jsx)(ea.L, { reloadBlocks: n }), { containerId: ee.u.ERROR, autoClose: !1 }));
                    });
                    return () => {
                        (o(), void 0 !== r.current && (a({ notificationId: r.current }), (r.current = void 0)));
                    };
                }, [e, t, a, n]);
            };
            var er = a(48686),
                en = a(31266),
                eo = a(65840),
                es = a(86535),
                ei = a(20451),
                ed = a(5085),
                ec = a.n(ed);
            let eu = (0, s.PA)((e) => {
                    let { block: t, ref: a, className: r, containerClassName: s, ...i } = e,
                        {
                            isLoading: d,
                            isLoaded: c,
                            isRejected: u,
                            isShimmerVisible: _,
                            isShimmerActive: h,
                            id: m,
                            type: v,
                            meta: f,
                            data: b,
                            setOutdated: g,
                            setIsNeededToLoad: k,
                        } = t;
                    if ((0, O.Q)(t)) return null;
                    let p = ei.D[t.type];
                    (0, er.W)({ enabled: c });
                    let { settings: x, experiments: C } = (0, n.g)(),
                        S = !C.checkExperiment(o.z.WebNextVirtualSkeleton, 'on') && x.browserInfo && !x.browserInfo.isSafari,
                        A = (0, eo.L)(() => {
                            var e, t;
                            return null != (t = null == a || null == (e = a.current) ? void 0 : e.clientHeight) ? t : 0;
                        });
                    return (0, l.jsx)(
                        p,
                        {
                            setIsNeededToLoad: k,
                            setOutdated: g,
                            isLoaded: c,
                            isLoading: d,
                            isShimmerVisible: _,
                            isShimmerActive: h,
                            isRejected: u,
                            tracksContainerClassName: ec().tracksContainer,
                            containerClassName: (0, y.$)(ec().container, ec().important, s),
                            className: (0, y.$)({ [ec().container_withContentVisibility]: S && A }, r),
                            headerClassName: ec().headerContainer,
                            meta: f,
                            data: b,
                            type: v,
                            ref: a,
                            headingVariant: 'h2',
                            'data-intersection-property-id': t.id,
                            'data-test-id': t.type,
                            ...i,
                        },
                        m,
                    );
                }),
                e_ = (0, s.PA)((e) => {
                    let { ...t } = e;
                    return (0, l.jsx)(en.F, {
                        blockId: t.block.id,
                        blockType: t.block.type,
                        blockIdForFrom: ''.concat(es.h.DISCOVERY_BLOCK, '-').concat(t.block.id),
                        blockPosX: 1,
                        blockPosY: t.blockIndex + 1,
                        objectsCount: t.block.objectsCount,
                        children: (0, l.jsx)(eu, { ...t }),
                    });
                });
            var eh = a(52676);
            let em = (0, s.PA)((e) => {
                    let { block: t, ref: a, onLoad: r, ...n } = e;
                    if (
                        ((0, i.useEffect)(() => {
                            null == r || r();
                        }, [t.isVisible, r]),
                        !(0, O.Q)(t) || !t.isVisible)
                    )
                        return null;
                    let o = eh.Y[t.type];
                    return (0, l.jsx)(o, { data: t.data, ref: a, 'data-intersection-property-id': t.id, ...n });
                }),
                ev = (0, s.PA)((e) => {
                    let { ...t } = e;
                    return (0, l.jsx)(en.F, {
                        blockId: t.block.id,
                        blockType: t.block.type,
                        blockIdForFrom: ''.concat(es.h.DISCOVERY_BLOCK, '-').concat(t.block.id),
                        blockPosX: 1,
                        blockPosY: t.blockIndex + 1,
                        objectsCount: t.block.objectsCount,
                        children: (0, l.jsx)(em, { ...t }),
                    });
                }),
                ef = (0, s.PA)((e) => ((0, O.Q)(e.block) ? (0, l.jsx)(ev, { ...e }) : (0, l.jsx)(e_, { ...e }))),
                eb = (0, s.PA)((e) => {
                    var t, a;
                    let { skeleton: r, landingSdkModel: n } = e,
                        { upperBlocks: o } = n,
                        s = null != (a = null == o ? void 0 : o.length) ? a : 0,
                        { blockIndexesToShow: d, getBlockBySdkIndex: c } = Z(null == r ? void 0 : r.root, null != o ? o : []),
                        u = (0, i.useMemo)(() => Array.from({ length: s }, i.createRef), [s]);
                    el(null == r ? void 0 : r.root);
                    let { setContainerRef: _ } = Q(null == r || null == (t = r.root) ? void 0 : t.data.id);
                    return (null == r ? void 0 : r.root) && s
                        ? (0, l.jsx)($.h, {
                              tabId: '',
                              tabPos: -1,
                              isTabSelectedByDefault: !1,
                              children: (0, l.jsx)('div', {
                                  className: Y().upperBlocks,
                                  ref: _,
                                  children: d.map((e) => {
                                      let t = c(e);
                                      if (!t) return null;
                                      let { block: a, blockIndex: r } = t;
                                      return (0, l.jsx)(ef, { landingSdkModel: n, block: a, blockIndex: r, ref: u[r] }, a.id);
                                  }),
                              }),
                          })
                        : null;
                });
            var eg = a(10270),
                ek = a(34303),
                ep = a(21800),
                ex = a.n(ep);
            let eC = (0, s.PA)((e) => {
                    let { virtualItem: t, resizeObserver: a, style: r, ...n } = e,
                        o = (0, i.useRef)(null),
                        s = (0, i.useRef)(null);
                    return (
                        (0, i.useEffect)(() => {
                            let e = s.current;
                            if (e && a) return (a.observe(e), () => a.unobserve(e));
                        }, [a]),
                        (0, l.jsx)('div', { 'data-index': t.index, className: ex().root, ref: s, style: r, children: (0, l.jsx)(ef, { ...n, ref: o }) })
                    );
                }),
                eS = (0, s.PA)((e) => {
                    var t, a;
                    let { skeleton: n, landingSdkModel: o, tab: s, tabIndex: d } = e,
                        c = (0, r.useSearchParams)(),
                        u = (0, i.useRef)(!0),
                        h = null == n ? void 0 : n.getTabById(s.meta.id),
                        { blockIndexesToShow: m, getBlockBySdkIndex: v } = Z(h, s.blocks);
                    el(h);
                    let { containerRef: f, setContainerRef: b, gap: g } = Q(s.meta.id),
                        k = (0, _.c)((e) => {
                            let t = v(m[e]);
                            if (!t) return 300;
                            let { block: a } = t;
                            return a.isVisible ? J.X[a.type] : 0;
                        }),
                        { virtualizer: p, resizeObserver: x } = (0, eg.r)({
                            count: null != (a = m.length) ? a : 0,
                            gap: g,
                            getEstimateSize: k,
                            containerRef: f,
                            useVirtualizerMeasurement: !1,
                        });
                    (0, i.useEffect)(() => {
                        var e;
                        if (!u.current) return;
                        let t = c.get(ek.K.BLOCK),
                            a = m.findIndex((e) => {
                                var a;
                                return (null == h || null == (a = h.children[e]) ? void 0 : a.data.id) === t;
                            });
                        if (-1 === a) return;
                        let l = null == (e = p.getOffsetForIndex(a, 'center')) ? void 0 : e[0];
                        (p.scrollToIndex(a, { align: 'center', behavior: 'auto' }), p.scrollOffset && l && 100 > Math.abs(p.scrollOffset - l) && (u.current = !1));
                    }, [m, h, c, p]);
                    let C = p.getTotalSize(),
                        S = p.getVirtualItems();
                    return (0, l.jsx)($.h, {
                        tabId: s.meta.id,
                        tabPos: d + 1,
                        isTabSelectedByDefault: (null == (t = o.meta) ? void 0 : t.selectedTabIndex) === d,
                        children: (0, l.jsx)('div', {
                            className: Y().root,
                            style: { height: ''.concat(C, 'px') },
                            ref: b,
                            children: S.map((e) => {
                                let t = v(m[e.index]);
                                if (!t) return null;
                                let { block: a, blockIndex: r } = t;
                                return (0, l.jsx)(
                                    eC,
                                    {
                                        virtualItem: e,
                                        resizeObserver: x,
                                        landingSdkModel: o,
                                        block: a,
                                        blockIndex: r,
                                        isScrolling: p.isScrolling,
                                        style: { transform: 'translate3d(0, '.concat(e.start - p.options.scrollMargin, 'px, 0)') },
                                    },
                                    e.key,
                                );
                            }),
                        }),
                    });
                }),
                eA = (0, s.PA)((e) => {
                    var t;
                    let {
                            skeleton: a,
                            landingSdkModel: r,
                            headerConcealerComponent: n,
                            tabsState: o,
                            containerClassName: s,
                            containerStyle: d,
                            headerClassName: c,
                            tabWithHeadingTitle: u,
                            tabWithCovers: _,
                            tabWithSubtitle: h,
                            stickyHeaderClassName: m,
                            staticHeaderClassName: v,
                            stickyHeaderTabIndex: f,
                            headerVariant: b = D.V.COMPOSITE,
                        } = e,
                        { tabs: g } = r,
                        k = (0, i.useId)();
                    return (0, l.jsxs)(l.Fragment, {
                        children: [
                            (0, l.jsx)(eb, { skeleton: a, landingSdkModel: r }),
                            n,
                            (0, l.jsx)(K, {
                                skeleton: a,
                                landing: r,
                                tabsState: o,
                                tabElementId: k,
                                headerClassName: c,
                                headerVariant: b,
                                stickyHeaderClassName: m,
                                staticHeaderClassName: v,
                                stickyHeaderTabIndex: f,
                                tabWithHeadingTitle: u,
                                tabWithCovers: _,
                                tabWithSubtitle: h,
                            }),
                            (0, l.jsx)('div', {
                                className: s,
                                style: d,
                                children:
                                    null == (t = g.data)
                                        ? void 0
                                        : t.map((e, t) =>
                                              e.blocks.length
                                                  ? (0, l.jsx)(
                                                        M.Kp,
                                                        {
                                                            className: Y().tabPanel,
                                                            name: t,
                                                            value: o.value,
                                                            elementId: k,
                                                            children: (0, l.jsx)(eS, { skeleton: a, landingSdkModel: r, tab: e, tabIndex: t }),
                                                        },
                                                        e.meta.id,
                                                    )
                                                  : null,
                                          ),
                            }),
                        ],
                    });
                }),
                eE = (0, s.PA)((e) => {
                    var t, a, r, n, o, s;
                    let {
                            skeleton: d,
                            landingSdkModel: c,
                            headerConcealerComponent: u,
                            errorComponent: _,
                            containerClassName: h,
                            headerClassName: m,
                            containerStyle: v,
                            tabWithHeadingTitle: f,
                            tabWithCovers: b,
                            tabWithSubtitle: g,
                            staticHeaderClassName: k,
                            stickyHeaderClassName: p,
                            stickyHeaderTabIndex: x,
                            headerVariant: C,
                        } = e,
                        S = ((e) => {
                            var t, a, l;
                            let r = null != (a = null == e || null == (t = e.root) ? void 0 : t.getTabsBlock()) ? a : null,
                                { value: n, onTabChange: o } = (0, M.zb)(null != (l = null == r ? void 0 : r.tabIndex.value) ? l : 0);
                            (0, i.useEffect)(() => {
                                if (!r) return;
                                let e = r.tabIndex.onChange(() => {
                                    null == o || o(r.tabIndex.value);
                                });
                                return () => {
                                    e();
                                };
                            }, [r, o]);
                            let s = (0, i.useCallback)(
                                (e) => {
                                    null == r || r.changeSelectedTab(e);
                                },
                                [r],
                            );
                            return r ? { value: n, onTabChange: s } : { value: 0 };
                        })(d),
                        A = null != (s = null == (t = c.tabs.data) ? void 0 : t.findIndex((e) => e.blocks.length > 0)) ? s : -1,
                        E = (null == (r = c.tabs.data) || null == (a = r[S.value]) ? void 0 : a.blocks.length) ? S.value : A;
                    (0, i.useEffect)(() => {
                        if (E >= 0 && E !== S.value) {
                            var e;
                            null == (e = S.onTabChange) || e.call(S, E);
                        }
                    }, [E, S]);
                    let N = (0, i.useCallback)(
                            (e) => {
                                var t;
                                null == (t = S.onTabChange) || t.call(S, e);
                            },
                            [S],
                        ),
                        I = !!(c.tabs.data && c.tabs.data.filter((e) => e.blocks.length > 0).length > 1),
                        w = null == (n = c.tabs.data) ? void 0 : n[A];
                    return I
                        ? (0, l.jsx)(eA, {
                              skeleton: d,
                              landingSdkModel: c,
                              headerConcealerComponent: u,
                              tabsState: { value: E, onTabChange: N },
                              containerClassName: h,
                              containerStyle: v,
                              headerClassName: m,
                              tabWithHeadingTitle: f,
                              tabWithCovers: b,
                              tabWithSubtitle: g,
                              staticHeaderClassName: k,
                              stickyHeaderClassName: p,
                              stickyHeaderTabIndex: x,
                              headerVariant: C,
                          })
                        : w
                          ? (0, l.jsxs)('div', {
                                className: h,
                                style: v,
                                children: [
                                    (0, l.jsx)(eb, { skeleton: d, landingSdkModel: c }),
                                    u,
                                    (0, l.jsx)(eS, { skeleton: d, landingSdkModel: c, tab: w, tabIndex: A }),
                                ],
                            })
                          : (null == (o = c.upperBlocks) ? void 0 : o.length)
                            ? (0, l.jsxs)('div', { className: h, style: v, children: [(0, l.jsx)(eb, { skeleton: d, landingSdkModel: c }), u] })
                            : c.isLoadedAndEmpty || (c.isLoaded && A < 0)
                              ? (0, l.jsx)('div', { className: h, style: v, children: _ })
                              : null;
                });
            (0, s.PA)((e) => {
                let { skeleton: t } = e,
                    { landingSdkModel: a, wizard: r } = (0, n.g)(),
                    o = (0, x.W)(),
                    { contentScrollRef: s, setContentScrollRef: v } = (0, C.g)(),
                    A = (0, z.N)().get(P.ni);
                ((0, i.useEffect)(() => () => a.reset(), [a]), (0, S.J)(a.isResolved));
                let j = () => ({ type: R.$b.LANDING_PAGE, id: t, showWizard: r.showInLandings }),
                    T = (0, _.c)(() => {
                        var e;
                        let l = null == (e = A.skeleton) ? void 0 : e.data;
                        if ((null == l ? void 0 : l.type) === R.$b.LANDING_PAGE && l.id === t)
                            return (a.reset(), a.loadAndCreateSkeleton({ skeletonData: j(), withWizardRefresh: !0 }));
                    }),
                    { isNeededToInit: M } = a;
                if (
                    (M && a.skeletonMeta
                        ? a.createSkeleton({ skeletonData: j() })
                        : M && (0, i.use)(a.loadAndCreateSkeleton({ skeletonData: j(), preloadBlocksCount: 2, withWizardRefresh: !0 })),
                    ((e) => {
                        let { landingSdkModel: t } = (0, n.g)();
                        (0, i.useEffect)(() => {
                            var a, l, r;
                            let n = [];
                            if (!e) return;
                            let o = (a) => {
                                if ((0, O.Q)(a)) {
                                    var l;
                                    null == (l = a.data) || l.blocks.forEach(o);
                                    return;
                                }
                                let r = e.getNodeById(a.id);
                                r &&
                                    n.push(
                                        r.state.loadingStatus.onChange(() => {
                                            t.handleSdkBlockUpdate(a, r, r.state.loadingStatus.value);
                                        }),
                                    );
                            };
                            for (let e of (null == (a = t.upperBlocks) || a.forEach(o), null != (r = t.tabs.data) ? r : [])) e.blocks.forEach(o);
                            let s = null == (l = e.root) ? void 0 : l.getTabsBlock();
                            if (s) {
                                let e = s.state.loadingStatus.onChange(() => {
                                    t.handleSdkTabsBlockUpdate(s, s.state.loadingStatus.value);
                                });
                                n.push(e);
                            }
                            return () => {
                                n.forEach((e) => e());
                            };
                        }, [e, t, t.tabs.data, t.upperBlocks]);
                    })(A.skeleton),
                    a.isRejected)
                )
                    return (0, l.jsx)(f.SomethingWentWrong, {});
                let D = !E(a.id) && o.canBack;
                return (0, l.jsxs)(c.a, {
                    shouldTrackIncomingDeeplink: !0,
                    pageId: d.AppScreen.DynamicScreen,
                    pageIdForFrom: p.b.LANDING,
                    skeletonId: t,
                    children: [
                        (0, l.jsx)(k.h, {
                            scrollElement: s,
                            headerThreshold: 134,
                            children: (0, l.jsxs)(h.N, {
                                className: L().root,
                                containerClassName: L().content,
                                ref: v,
                                'data-test-id': u.Xk.landing.LANDING_PAGE,
                                children: [
                                    (0, l.jsxs)('div', {
                                        className: L().header,
                                        children: [
                                            D && (0, l.jsx)(w.L, { withForwardControl: !1, withBackwardControl: D }),
                                            (0, l.jsx)(m.t, {
                                                variant: 'h1',
                                                weight: 'bold',
                                                size: 'xl',
                                                className: L().title,
                                                'data-test-id': u.Xk.landing.LANDING_PAGE_HEADER,
                                                children: a.title,
                                            }),
                                        ],
                                    }),
                                    (0, l.jsx)('div', {
                                        className: L().landing,
                                        children: (0, l.jsx)(eE, {
                                            skeleton: A.skeleton,
                                            landingSdkModel: a,
                                            errorComponent: (0, l.jsx)(f.SomethingWentWrong, { className: L().error, withBackwardControl: !1 }),
                                        }),
                                    }),
                                    (0, l.jsx)(I.A, { children: (0, l.jsx)(N.w, { className: L().footer }) }),
                                ],
                            }),
                        }),
                        (0, l.jsx)(g.D, {}),
                        (0, l.jsx)(b.p, { onFinishSuccess: T }),
                    ],
                });
            });
            let eN = (e) => {
                    let { skeleton: t } = e,
                        { experiments: a } = (0, n.g)();
                    return (a.checkExperiment(o.z.WebNextLandingSdk, 'on'), (0, l.jsx)(T, { skeleton: t }));
                },
                eI = () => {
                    let e = (0, r.useSearchParams)(),
                        t = e.get('skeleton');
                    return (t || (0, r.notFound)(), (0, l.jsx)(eN, { skeleton: t }, e.toString()));
                };
        },
        11558: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => c });
            var l = a(27403),
                r = a(21891),
                n = a(9330),
                o = 1 / 0;
            let s = function (e) {
                var t,
                    a = (t = e) ? ((t = (0, n.A)(t)) === o || t === -o ? (t < 0 ? -1 : 1) * 17976931348623157e292 : t == t ? t : 0) : 0 === t ? t : 0,
                    l = a % 1;
                return a == a ? (l ? a - l : a) : 0;
            };
            var i = Math.ceil,
                d = Math.max;
            let c = function (e, t, a) {
                t = (a ? (0, r.A)(e, t, a) : void 0 === t) ? 1 : d(s(t), 0);
                var n = null == e ? 0 : e.length;
                if (!n || t < 1) return [];
                for (var o = 0, c = 0, u = Array(i(n / t)); o < n;) u[c++] = (0, l.A)(e, o, (o += t));
                return u;
            };
        },
        13187: (e, t, a) => {
            'use strict';
            a.d(t, { D: () => o });
            var l = a(84961),
                r = a(53548),
                n = a(72288);
            let o = (0, l.PA)(() => {
                let { wizard: e } = (0, n.g)(),
                    { recordToPersist: t } = e.refresh;
                return (
                    (0, r.useEffect)(() => {
                        e.refresh.persistResponse();
                    }, [t, e]),
                    null
                );
            });
        },
        14088: (e, t, a) => {
            'use strict';
            var l;
            (a.d(t, { E: () => l }),
                (function (e) {
                    ((e.SHOW_AND_LOAD = 'SHOW_AND_LOAD'), (e.LOAD_AND_SHOW = 'LOAD_AND_SHOW'));
                })(l || (l = {})));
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
        17071: (e, t, a) => {
            'use strict';
            a.d(t, { M: () => l });
            var l = (function (e) {
                return (
                    (e.MAIN = 'MAIN'),
                    (e.TRAILER = 'TRAILER'),
                    (e.VIDEO_PLAYER = 'VIDEO_PLAYER'),
                    (e.IMAGE_SLIDER = 'IMAGE_SLIDER'),
                    (e.PROMO_LANDING = 'PROMO_LANDING'),
                    e
                );
            })({});
        },
        20129: (e, t, a) => {
            'use strict';
            a.d(t, { p: () => H });
            var l = a(88800),
                r = a(65724),
                n = a(84961),
                o = a(53548),
                s = a(50987),
                i = a(74648),
                d = a(17392),
                c = a(88542),
                u = a(31006),
                _ = a(85873),
                h = a(85491),
                m = a(97674),
                v = a(24767),
                f = a(32353),
                b = a(29595),
                g = a(74965),
                k = a(51318),
                p = a(17071),
                x = a(38860),
                C = a(72288),
                S = a(27506),
                A = a(97956),
                E = a(74773),
                N = a(66943),
                I = a(53132),
                w = a(37770),
                j = a(87366),
                L = a(76099),
                T = a(79418),
                R = a(84807),
                O = a(71142),
                M = a(19696),
                D = a(15757),
                y = a(81877),
                P = a(60978),
                z = a(5818),
                B = a.n(z);
            let W = (0, n.PA)((e) => {
                let { className: t, artist: a } = e,
                    n = (0, R.D)(),
                    {
                        wizard: { toggleArtistLike: s, isArtistLiked: i },
                    } = (0, C.g)(),
                    { id: c, name: _, coverUri: h } = a,
                    m = (0, o.useCallback)(() => {
                        s(c);
                    }, [s, c]),
                    f = i(c),
                    b = (0, o.useMemo)(
                        () =>
                            (0, l.jsx)(D.t, {
                                className: B().cover,
                                radius: 'round',
                                'data-test-id': d.e8.wizard.ARTIST_CARD,
                                children: (0, l.jsxs)(u.t, {
                                    radius: 'round',
                                    className: B().coverBlock,
                                    variant: 'default',
                                    onClick: m,
                                    withRipple: !1,
                                    withHover: !1,
                                    'aria-pressed': f,
                                    'aria-label': _,
                                    'data-test-id': d.e8.wizard.ARTIST_CARD_BUTTON,
                                    children: [
                                        (0, l.jsx)(y.B, { className: B().image, src: h || P.A.src, fit: 'cover', alt: _, withAvatarReplace: !!h, 'aria-hidden': !0 }),
                                        (0, l.jsx)('div', {
                                            className: (0, r.$)(B().like),
                                            children: (0, l.jsx)(M.t, { variant: 'likedVariant', size: 's', className: B().icon }),
                                        }),
                                    ],
                                }),
                            }),
                        [f, h, _, m],
                    );
                return (0, l.jsx)(O.M, {
                    ref: n,
                    className: (0, r.$)(B().root, { [B().root_selected]: f }, t),
                    textPosition: 'center',
                    title: (0, l.jsx)(v.t, {
                        'aria-hidden': !0,
                        className: B().name,
                        variant: 'div',
                        type: 'entity',
                        size: 'l',
                        weight: 'medium',
                        lineClamp: 2,
                        'data-test-id': d.e8.wizard.ARTIST_CARD_NAME,
                        children: _,
                    }),
                    view: b,
                    'data-test-id': d.Kq.artist.ARTIST_ITEM,
                });
            });
            var F = a(63442),
                G = a.n(F);
            let V = { [f.u.Desktop]: { start: 40, end: 40 }, [f.u.Mobile]: { start: 40, end: 40 } },
                H = (0, n.PA)((e) => {
                    let { onFinishSuccess: t } = e,
                        { formatMessage: a } = (0, s.A)(),
                        {
                            wizard: n,
                            settings: { isMobile: f, isWindowsApplication: R, isLinuxApplication: O },
                            experiments: M,
                        } = (0, C.g)(),
                        { notify: D } = (0, g.l)(),
                        y = (0, x.z)(),
                        [P, z] = (0, c.d)(),
                        B = (0, o.useRef)(!1),
                        F = M.checkExperiment(A.z.WebNextWizard3, 'on'),
                        H = (0, h.zb)(0),
                        K = (0, o.useMemo)(
                            () => (e) => {
                                var t;
                                if (!H.onTabChange || e === H.value) return;
                                H.onTabChange(e);
                                let a = null == (t = n.genres[e]) ? void 0 : t.id;
                                (n.setFilter(a), null == P || P.scrollTo({ top: 0 }));
                            },
                            [n, H, P],
                        ),
                        U = (0, o.useMemo)(() => {
                            switch (n.remainingLikesToFinish) {
                                case 0:
                                    return a({ id: 'wizard.button-done' });
                                case 1:
                                    return a({ id: 'wizard.button-one-more' });
                                default:
                                    return 0 === n.selectedArtistsQuantity ? a({ id: 'wizard.button-tune' }) : a({ id: 'wizard.button-little-more' });
                            }
                        }, [n.remainingLikesToFinish, n.selectedArtistsQuantity, a]),
                        Y = (0, o.useMemo)(
                            () =>
                                (0, l.jsx)(L.wI, {
                                    className: G().tabCarousel,
                                    ...H,
                                    onTabChange: K,
                                    isShimmerVisible: n.loadingState === E.G.PENDING,
                                    shimmer: (0, l.jsx)(L.zr, { isActive: !0, className: G().tabCarousel, count: f ? 2 : 3 }),
                                    children: n.genres.map((e, t) =>
                                        (0, l.jsx)(
                                            j.o,
                                            {
                                                className: (0, r.$)(G().filter, { [G().filter_selected]: t === H.value }),
                                                titleClassName: G().tabTitle,
                                                title: e.title,
                                                value: t,
                                            },
                                            t,
                                        ),
                                    ),
                                }),
                            [n.genres, H, K, n.loadingState, f],
                        ),
                        $ = (0, o.useCallback)(() => {
                            n.loadArtists(60);
                        }, [n]);
                    (0, o.useEffect)(() => {
                        n.filter && $();
                    }, [n.filter, $]);
                    let X = (0, o.useCallback)(async () => {
                        (await n.loadGenres(), $());
                    }, [n, $]);
                    ((0, o.useEffect)(() => {
                        n.modal.isOpened && X();
                    }, [n, n.modal.isOpened, X]),
                        (0, o.useEffect)(() => {
                            n.loadingState === E.G.REJECT &&
                                (n.closeSession(), D((0, l.jsx)(N.h, { error: a({ id: 'error-messages.error-load-wizard' }) }), { containerId: b.u.ERROR }));
                        }, [n, n.loadGenres, n.loadingState, a, D]));
                    let Z = (0, o.useMemo)(
                            () =>
                                (0, l.jsx)(m.t, {
                                    className: G().title,
                                    weight: 'bold',
                                    variant: 'h1',
                                    size: 'l',
                                    'data-test-id': d.e8.wizard.WIZARD_MODAL_TITLE,
                                    children: (0, l.jsx)(i.A, { id: 'wizard.modal-title' }),
                                }),
                            [],
                        ),
                        q = (0, o.useCallback)(async () => {
                            if (!B.current) {
                                B.current = !0;
                                try {
                                    ((await n.finish()) === S.F.OK && (await (null == t ? void 0 : t())), n.closeSession());
                                } finally {
                                    B.current = !1;
                                }
                            }
                        }, [t, n]);
                    return (
                        (0, o.useEffect)(
                            () => (
                                null == y ||
                                    y.addShortcutsListener(p.M.MAIN, k.l.CLOSE, () => {
                                        n.modal.isOpened && q();
                                    }),
                                () => {
                                    null == y || y.removeShortcutsListener(p.M.MAIN, k.l.CLOSE);
                                }
                            ),
                            [q, n.modal.isOpened, y],
                        ),
                        (0, l.jsxs)(_.a, {
                            className: (0, r.$)(G().root, { [G().root_withCustomControls]: R || O }),
                            headerClassName: G().modalHeader,
                            contentClassName: G().modalContent,
                            open: n.modal.isOpened,
                            onOpenChange: n.modal.onOpenChange,
                            onClose: q,
                            size: 'fullscreen',
                            placement: 'center',
                            labelClose: a({ id: 'interface-actions.close' }),
                            closeButtonDataTestId: d.e8.wizard.WIZARD_MODAL_CLOSE_BUTTON,
                            'data-test-id': d.e8.wizard.WIZARD_MODAL,
                            header: f ? Z : void 0,
                            escapeKey: !1,
                            children: [
                                (0, l.jsxs)('div', {
                                    className: G().wrapper,
                                    children: [
                                        !f && Z,
                                        (0, l.jsx)(v.t, {
                                            className: G().text,
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'normal',
                                            'data-test-id': d.e8.wizard.WIZARD_MODAL_TEXT,
                                            children: (0, l.jsx)(i.A, { id: 'wizard.modal-text' }),
                                        }),
                                        F &&
                                            (0, l.jsx)('div', {
                                                className: G().progress,
                                                children: (0, l.jsx)(v.t, {
                                                    variant: 'div',
                                                    size: 'm',
                                                    weight: 'normal',
                                                    lineClamp: 2,
                                                    'data-test-id': d.e8.wizard.WIZARD_MODAL_PROGRESS_TEXT,
                                                    children: n.progressText,
                                                }),
                                            }),
                                        (0, l.jsx)(u.t, {
                                            className: (0, r.$)(G().button, { [G().button_withProgress]: F }),
                                            size: f ? 'm' : 'l',
                                            iconPosition: 'right',
                                            radius: 'xxxl',
                                            color: 'primary',
                                            onClick: q,
                                            disabled: !n.canFinish,
                                            'data-test-id': d.e8.wizard.WIZARD_MODAL_BUTTON,
                                            children: (0, l.jsx)(v.t, { variant: 'div', size: 'm', weight: 'medium', children: U }),
                                        }),
                                    ],
                                }),
                                (0, l.jsxs)('div', {
                                    className: G().mainContainer,
                                    children: [
                                        (0, l.jsx)(I.F, { className: G().carousel, carouselElement: Y, scrollPadding: V }),
                                        (0, l.jsx)(T.$, {
                                            withFooter: !1,
                                            className: (0, r.$)(G().scrollContainer, G().important),
                                            itemContentCallback: (e) => {
                                                let t = n.artistsByGenre[e];
                                                if (!t) {
                                                    let e = a({ id: 'loading-messages.entity-is-loading' }, { entityName: a({ id: 'entity-names.artist' }) });
                                                    return (0, l.jsx)(w.V, { 'aria-label': e, round: !0, centered: !0 });
                                                }
                                                return (0, l.jsx)(W, { artist: t }, t.id);
                                            },
                                            data: n.artistsByGenre,
                                            endReached: $,
                                            listClassName: G().content,
                                            itemClassName: G().item,
                                            pageSize: 60,
                                            handleRef: z,
                                            'data-test-id': d.e8.wizard.WIZARD_MODAL_ARTISTS_GRID,
                                        }),
                                    ],
                                }),
                            ],
                        })
                    );
                });
        },
        21076: (e) => {
            e.exports = {
                tab: 'HeaderTabs_tab__qmO6o',
                tabCarousel: 'HeaderTabs_tabCarousel__0JoCN',
                important: 'HeaderTabs_important__eRbLm',
                header: 'HeaderTabs_header__P_LJZ',
                stickyTabs: 'HeaderTabs_stickyTabs__R5qFO',
            };
        },
        21800: (e) => {
            e.exports = { root: 'VirtualizedSkeletonBlock_root__oFWuv' };
        },
        26506: (e, t, a) => {
            Promise.resolve().then(a.bind(a, 7110));
        },
        27403: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => l });
            let l = function (e, t, a) {
                var l = -1,
                    r = e.length;
                (t < 0 && (t = -t > r ? 0 : r + t), (a = a > r ? r : a) < 0 && (a += r), (r = t > a ? 0 : (a - t) >>> 0), (t >>>= 0));
                for (var n = Array(r); ++l < r;) n[l] = e[l + t];
                return n;
            };
        },
        29517: (e) => {
            e.exports = { root: 'Skeleton_root__TJpzw', upperBlocks: 'Skeleton_upperBlocks__fbW1Q', tabPanel: 'Skeleton_tabPanel__o1Zhn' };
        },
        41881: (e, t, a) => {
            'use strict';
            a.d(t, { k: () => s });
            var l = a(88800),
                r = a(53548),
                n = a(58779),
                o = a(32395);
            let s = (0, n.B)(
                { kind: 'provider', requiredProps: ['filterKey', 'filterValue', 'filterPos'], scope: 'filter' },
                ({ children: e, filterKey: t, filterPos: a, filterValue: n }) => {
                    let s = (0, r.useMemo)(() => ({ filterKey: t, filterPos: a, filterValue: n }), [t, a, n]);
                    return (0, l.jsx)(o.S, { value: s, children: e });
                },
            );
        },
        44757: (e, t, a) => {
            'use strict';
            var l;
            (a.d(t, { A: () => l }),
                (function (e) {
                    ((e.ALL = 'ALL_WAVES_TAB'), (e.LIKED = 'LIKED_WAVES_TAB'), (e.ROOMS = 'WAVE_ROOMS_TAB'));
                })(l || (l = {})));
        },
        49407: (e, t, a) => {
            'use strict';
            var l;
            (a.d(t, { z: () => l }),
                (function (e) {
                    ((e.NONE = 'none'), (e.DEFAULT = 'default'), (e.CUSTOM = 'custom'));
                })(l || (l = {})));
        },
        50735: (e, t, a) => {
            'use strict';
            var l;
            (a.d(t, { L: () => l }),
                (function (e) {
                    ((e.VIEW = 'VIEW'), (e.CLICK = 'CLICK'));
                })(l || (l = {})));
        },
        51318: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => l });
            var l = (function (e) {
                return (
                    (e.TOGGLE_PLAY = 'TOGGLE_PLAY'),
                    (e.TOGGLE_MUTE = 'TOGGLE_MUTE'),
                    (e.INCREASE_VOLUME = 'INCREASE_VOLUME'),
                    (e.DECREASE_VOLUME = 'DECREASE_VOLUME'),
                    (e.LIKE = 'LIKE'),
                    (e.DISLIKE = 'DISLIKE'),
                    (e.MOVE_FORWARD = 'MOVE_FORWARD'),
                    (e.MOVE_BACKWARD = 'MOVE_BACKWARD'),
                    (e.SLIDE_FORWARD = 'SLIDE_FORWARD'),
                    (e.SLIDE_BACKWARD = 'SLIDE_BACKWARD'),
                    (e.TOGGLE_REPEAT = 'TOGGLE_REPEAT'),
                    (e.TOGGLE_SHUFFLE = 'TOGGLE_SHUFFLE'),
                    (e.TOGGLE_FULLSCREEN_PLAYER = 'TOGGLE_FULLSCREEN_PLAYER'),
                    (e.CLOSE = 'CLOSE'),
                    e
                );
            })({});
        },
        58857: (e) => {
            e.exports = {
                content: 'LandingPage_content__ovHlJ',
                root: 'LandingPage_root__B2lPp',
                header: 'LandingPage_header__TiraG',
                title: 'LandingPage_title__gsIx4',
                footer: 'LandingPage_footer__K9y8K',
                error: 'LandingPage_error__mEsH2',
            };
        },
        63442: (e) => {
            e.exports = {
                content: 'WizardModal_content__mLcxg',
                modalHeader: 'WizardModal_modalHeader__BbNjx',
                root: 'WizardModal_root__mrF2y',
                root_withCustomControls: 'WizardModal_root_withCustomControls__t7Kjv',
                modalContent: 'WizardModal_modalContent__OifZs',
                wrapper: 'WizardModal_wrapper__2_8ft',
                title: 'WizardModal_title__fPGJr',
                text: 'WizardModal_text__ntEON',
                progress: 'WizardModal_progress__rOEBz',
                button: 'WizardModal_button__e8bCS',
                button_withProgress: 'WizardModal_button_withProgress__SstpE',
                mainContainer: 'WizardModal_mainContainer__fbjpt',
                carousel: 'WizardModal_carousel__uVcYS',
                scrollContainer: 'WizardModal_scrollContainer__tDrP6',
                important: 'WizardModal_important__7uymQ',
                tabCarousel: 'WizardModal_tabCarousel__AclIV',
                tabTitle: 'WizardModal_tabTitle__7ZAaF',
                filter: 'WizardModal_filter__o2wpn',
                filter_selected: 'WizardModal_filter_selected__qdlMf',
                item: 'WizardModal_item__wUHVg',
            };
        },
        72113: (e, t, a) => {
            'use strict';
            a.d(t, { N: () => c });
            var l = a(12540),
                r = a(70767),
                n = a(5332),
                o = a(53548),
                s = a(88800),
                i = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                d = (e) => {
                    let { forwardRef: t, className: a, containerClassName: o, children: d, ...c } = e,
                        u = (0, r.y)(t, null),
                        _ = (0, n.L)({ listenIsScrolling: !0, elementRef: u });
                    return (0, s.jsx)('div', {
                        className: (0, l.t)(i.root, { [i.root_scrolling]: _, [i.root_notScrolling]: !_ }, a),
                        ref: u,
                        ...c,
                        children: (0, s.jsx)('div', { className: (0, l.t)(i.container, o), children: d }),
                    });
                },
                c = (0, o.forwardRef)((e, t) => (0, s.jsx)(d, { forwardRef: t, ...e }));
        },
        76978: (e, t, a) => {
            'use strict';
            var l;
            (a.d(t, { J: () => l }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(l || (l = {})));
        },
        79418: (e, t, a) => {
            'use strict';
            a.d(t, { $: () => f });
            var l = a(88800),
                r = a(65724),
                n = a(61013),
                o = a(53548);
            let s = (e) => {
                    let { style: t, forwardRef: a, context: r, ...n } = e,
                        o = (null == r ? void 0 : r.listAriaLabel) || void 0,
                        s = (null == r ? void 0 : r.listRole) || 'region';
                    return (0, l.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: s, 'aria-label': o, style: { ...t }, ref: a, ...n });
                },
                i = (0, o.forwardRef)((e, t) => (0, l.jsx)(s, { forwardRef: t, ...e }));
            var d = a(16434),
                c = a.n(d);
            let u = (e) => {
                    let { style: t, forwardRef: a, withFooter: n, withHeader: o, withForceScroll: s, ...i } = e;
                    return (0, l.jsx)('div', {
                        className: (0, r.$)(c().scroller, { [c().scroller_withFooter]: n, [c().scroller_withHeader]: o, [c().scroller_withForceScroll]: s }),
                        style: { ...t },
                        ref: a,
                        ...i,
                        tabIndex: -1,
                    });
                },
                _ = (0, o.forwardRef)((e, t) => (0, l.jsx)(u, { forwardRef: t, ...e }));
            var h = a(11689),
                m = a(75151);
            let v = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: a,
                            onRangeHandler: r,
                            debounceDurationInMs: n = 100,
                            totalCount: s = 0,
                            shouldTriggerRangeChangedOn: i = [],
                            endReached: d,
                            virtuosoRef: c,
                            ...u
                        } = e,
                        [_, v] = (0, o.useState)(null),
                        f = (0, o.useMemo)(
                            () =>
                                (0, h.A)((e) => {
                                    if ((null == r || r(e), i.length > 0 && v(e), t && a)) {
                                        let l = Math.floor(e.endIndex / t) + 1,
                                            r = Math.floor(e.startIndex / t);
                                        for (let e = r; e < l; e++) a(e);
                                    }
                                }, n),
                            [n, r, t, a, i],
                        );
                    (0, o.useEffect)(() => {
                        i.length > 0 && _ && f(_);
                    }, i);
                    let b = (0, o.useMemo)(() => {
                        if (d)
                            return (0, h.A)((e) => {
                                d(e);
                            }, n);
                    }, [d, n]);
                    return (0, l.jsx)(m.sN, { ref: c, rangeChanged: f, totalCount: s, endReached: b, ...u });
                },
                f = (e) => {
                    let {
                            className: t,
                            customComponents: a,
                            onGetDataByPage: s,
                            onGetDataByRange: d,
                            itemClassName: u,
                            itemContentCallback: h,
                            listClassName: m,
                            overscan: f = 700,
                            pageSize: b = 20,
                            totalCount: g,
                            totalRequests: k,
                            debounceDurationInMs: p,
                            initialItemCount: x,
                            minInitialItemCount: C = 20,
                            handleRef: S,
                            alwaysShowScrollbar: A = !1,
                            testId: E,
                            isMobileLayout: N = !1,
                            shouldTriggerRangeChangedOn: I,
                            ...w
                        } = e,
                        [j, L] = (0, o.useState)(!1),
                        T = (0, o.useMemo)(
                            () =>
                                (0, n.A)((e) => {
                                    L(e);
                                }, 100),
                            [],
                        ),
                        R = (0, o.useMemo)(() => {
                            var e, t;
                            return N
                                ? {
                                      Scroller: _,
                                      List: null != (e = null == a ? void 0 : a.List) ? e : i,
                                      Item: null == a ? void 0 : a.Item,
                                      ScrollSeekPlaceholder: null == a ? void 0 : a.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: _,
                                      List: null != (t = null == a ? void 0 : a.List) ? t : i,
                                      Item: null == a ? void 0 : a.Item,
                                      Header: null == a ? void 0 : a.Header,
                                      Footer: null == a ? void 0 : a.Footer,
                                      ScrollSeekPlaceholder: null == a ? void 0 : a.ScrollSeekPlaceholder,
                                  };
                        }, [a, k, N]),
                        O = x ? Math.min(x, C) : void 0;
                    return (0, l.jsxs)('div', {
                        className: (0, r.$)(c().root, { [c().root_scrolling]: j || A, [c().root_notScrolling]: !j && !A }, t),
                        'data-test-id': E,
                        children: [
                            N && (null == a ? void 0 : a.Header) && a.Header(),
                            (0, l.jsx)(v, {
                                overscan: f,
                                components: R,
                                listClassName: m,
                                itemClassName: u,
                                isScrolling: T,
                                itemContent: h,
                                scrollerRef: S,
                                totalCount: g,
                                pageSize: b,
                                onPageHandler: s,
                                onRangeHandler: d,
                                debounceDurationInMs: p,
                                initialItemCount: O,
                                shouldTriggerRangeChangedOn: I,
                                ...w,
                            }),
                            N && (null == a ? void 0 : a.Footer) && a.Footer(),
                        ],
                    });
                };
        },
        83464: (e, t, a) => {
            'use strict';
            var l;
            (a.d(t, { l: () => l }),
                (function (e) {
                    ((e.PLAYLIST_LIKED_TAB = 'liked_playlist_tab'), (e.PLAYLIST_CREATED_TAB = 'created_playlist_tab'));
                })(l || (l = {})));
        },
        85873: (e, t, a) => {
            'use strict';
            a.d(t, { a: () => h });
            var l = a(12540),
                r = a(5298),
                n = a(31006),
                o = a(19696),
                s = a(97674),
                i = a(20329),
                d = a(53548),
                c = a(88800),
                u = a(87819),
                _ = {
                    root: '_root_kr523_1',
                    root_withBlackShadow: '_root_withBlackShadow_kr523_13',
                    root_placement_default: '_root_placement_default_kr523_16',
                    root_placement_center: '_root_placement_center_kr523_19',
                    root_placement_right: '_root_placement_right_kr523_23',
                    root_size_default: '_root_size_default_kr523_26',
                    root_size_fitContent: '_root_size_fitContent_kr523_26',
                    root_size_fullscreen: '_root_size_fullscreen_kr523_37',
                    overlay: '_overlay_kr523_45',
                    overlay_transparent: '_overlay_transparent_kr523_48',
                    overlay_full: '_overlay_full_kr523_51',
                    header: '_header_kr523_55',
                    title: '_title_kr523_65',
                    closeButton: '_closeButton_kr523_70',
                    content: '_content_kr523_75',
                    content_withHeader: '_content_withHeader_kr523_78',
                },
                h = (e) => {
                    let {
                            initialOpen: t = !1,
                            open: a,
                            onOpenChange: h,
                            children: m,
                            className: v,
                            labelClose: f,
                            onClose: b,
                            placement: g = 'default',
                            size: k = 'default',
                            title: p,
                            header: x,
                            showHeader: C = !0,
                            headerClassName: S,
                            style: A,
                            contentClassName: E,
                            overlayClassName: N,
                            portalNode: I,
                            closeOnOutsidePress: w = !0,
                            withOverlay: j = !0,
                            withAnimation: L = !0,
                            closeButtonProps: T,
                            closeButtonDataTestId: R,
                            containerProps: O,
                            titleDataTestId: M,
                            escapeKey: D = !0,
                            lockScroll: y = !0,
                            overlayColor: P = 'transparent',
                            isMobile: z,
                            disableFocusTrap: B = !1,
                            disableGuards: W = !1,
                            restoreFocus: F = !0,
                            enableSwipe: G = !1,
                            swipableProps: V = {},
                            transitionDuration: H = 300,
                            customCloseButton: K,
                            ...U
                        } = e,
                        [Y, $] = (0, d.useState)(t),
                        X = (0, d.useRef)(null),
                        Z = null != a ? a : Y,
                        { context: q, refs: J } = (0, u.we)({ open: Z, onOpenChange: null != h ? h : $ }),
                        { handlers: Q } = (({ ref: e, swipeableProps: t = {}, onClose: a, disableSwipe: l, placement: r, threshold: n }) => {
                            let o = (0, d.useMemo)(() => {
                                switch (r) {
                                    case 'default':
                                    default:
                                        return i.t.BOTTOM;
                                    case 'right':
                                        return i.t.RIGHT;
                                }
                            }, [r]);
                            return (0, i.n)({ ref: e, swipeableProps: t, onClose: a, disableSwipe: l, placement: o, threshold: n });
                        })({ ref: J.floating, onClose: b, placement: g, disableSwipe: !G || !z || 'center' === g, swipeableProps: { ...V, preventScrollOnSwipe: G } }),
                        ee = (0, u.SV)([J.setFloating, null == Q ? void 0 : Q.ref]),
                        et = (0, u.It)(q),
                        ea = (0, u.s9)(q, { outsidePressEvent: 'mousedown', outsidePress: w, escapeKey: D }),
                        el = (0, u.kp)(q),
                        { getFloatingProps: er } = (0, u.bv)([et, ea, el]),
                        { status: en } = (0, u.$X)(q),
                        [eo, es] = (() => {
                            switch (g) {
                                case 'default':
                                    return ['translate(-50%, 10%)', 'translate(-50%, 0)'];
                                case 'center':
                                    return ['translate(-50%, -40%)', 'translate(-50%, -50%)'];
                                case 'right':
                                    return 'u' > typeof document && 'rtl' === document.dir ? ['translateX(-5%)', 'translateX(0)'] : ['translateX(5%)', 'translateX(0)'];
                            }
                        })(),
                        { isMounted: ei, styles: ed } = (0, u.DL)(q, { initial: { opacity: 0, transform: eo }, open: { opacity: 1, transform: es }, duration: H }),
                        ec = (0, d.useMemo)(() => {
                            var e;
                            return {
                                ...A,
                                '--header-height': X.current ? ''.concat(null == (e = X.current) ? void 0 : e.clientHeight, 'px') : 0,
                                ...(L ? ed : {}),
                                ...(z && (Z || 'close' === en) && 'center' !== g ? { insetInline: 0, insetBlockEnd: 0, transform: 'none' } : {}),
                                onMouseDown: null == Q ? void 0 : Q.onMouseDown,
                            };
                        }, [A, L, ed, Z, null == Q ? void 0 : Q.onMouseDown, z, en, g]),
                        eu = (0, d.useCallback)((e) => {
                            e.stopPropagation();
                        }, []);
                    return ei
                        ? (0, c.jsxs)(u.XF, {
                              root: null != I ? I : void 0,
                              children: [
                                  j && (0, c.jsx)(u.zR, { className: (0, l.t)(_.overlay, N, _['overlay_'.concat(P)]), onClick: eu }),
                                  (0, c.jsx)(u.s3, {
                                      context: q,
                                      guards: !W,
                                      modal: !B,
                                      returnFocus: F,
                                      children: (0, c.jsx)(r.t, {
                                          enabled: y && Z,
                                          children: (0, c.jsxs)('div', {
                                              ...U,
                                              ref: ee,
                                              ...er(),
                                              'aria-modal': !B,
                                              style: ec,
                                              className: (0, l.t)(
                                                  _.root,
                                                  _['root_size_'.concat(k)],
                                                  _['root_placement_'.concat(g)],
                                                  { [_.root_withBlackShadow]: j && 'full' === P },
                                                  v,
                                              ),
                                              ...O,
                                              children: [
                                                  C &&
                                                      (0, c.jsxs)('header', {
                                                          className: (0, l.t)(_.header, S),
                                                          ref: X,
                                                          children: [
                                                              p && (0, c.jsx)(s.t, { className: _.title, variant: 'h3', 'data-test-id': M, children: p }),
                                                              x,
                                                              null != K
                                                                  ? K
                                                                  : (0, c.jsx)(n.t, {
                                                                        radius: 'round',
                                                                        size: 'xxs',
                                                                        icon: (0, c.jsx)(o.t, { variant: 'close', size: 'xxs' }),
                                                                        onClick: b,
                                                                        'aria-label': f,
                                                                        className: _.closeButton,
                                                                        'data-test-id': R,
                                                                        ...T,
                                                                        color: 'secondary',
                                                                    }),
                                                          ],
                                                      }),
                                                  (0, c.jsx)('div', { className: (0, l.t)(_.content, { [_.content_withHeader]: C }, E), children: m }),
                                              ],
                                          }),
                                      }),
                                  }),
                              ],
                          })
                        : null;
                };
        },
        89882: (e, t, a) => {
            'use strict';
            var l;
            (a.d(t, { H: () => l }),
                (function (e) {
                    ((e.LIKED_WAVE = 'liked_wave_item'), (e.WAVE_ROOM = 'wave_room_item'));
                })(l || (l = {})));
        },
        99150: (e, t, a) => {
            'use strict';
            var l;
            (a.d(t, { R: () => l }),
                (function (e) {
                    ((e.RADIAL = 'RADIAL'), (e.STACK = 'STACK'));
                })(l || (l = {})));
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 5395, 3089, 3418, 692, 5767, 4316, 5926, 3776, 1191, 4119, 7074, 5389, 2211, 4604, 7859, 9609, 3377, 1138, 893, 6252, 3076, 727, 7160, 6706, 4771,
                4487, 4454, 3075, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 3098, 1924, 9638, 577, 1223, 3881, 7026, 5200, 1424, 3317, 5847, 2591, 3291, 79,
                467, 3563, 9110, 6820, 6542, 6939, 1401, 5772, 1699, 763, 2670, 7358,
            ],
            () => e((e.s = 26506)),
        ),
            (_N_E = e.O()));
    },
]);

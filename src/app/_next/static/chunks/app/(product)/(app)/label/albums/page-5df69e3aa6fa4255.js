(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3008],
    {
        568: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { default: () => et }));
            var l = r(88800),
                o = r(53548),
                s = r(58390),
                a = r(65724),
                i = r(84961),
                n = r(50987),
                d = r(80822),
                c = r(94394),
                u = r(37848),
                m = r(31266),
                _ = r(17392),
                b = r(18755),
                h = r(97674),
                g = r(14847),
                x = r(10079),
                S = r(69630),
                N = r(28487),
                f = r(34303),
                v = r(44440),
                j = r(14912),
                p = r(31661),
                A = r(74648),
                C = r(31006),
                R = r(36070),
                w = r(19696),
                L = r(24767),
                T = r(72288),
                y = r(29645),
                E = r.n(y);
            let I = { [N.g.RATING]: (0, l.jsx)(A.A, { id: 'sort.sort-by-rating' }), [N.g.YEAR]: (0, l.jsx)(A.A, { id: 'sort.sort-by-year' }) },
                B = (0, i.PA)((e) => {
                    var t;
                    let { sortModel: r, onSort: s } = e,
                        {
                            settings: { isMobile: a },
                        } = (0, T.g)(),
                        i = (0, b.c)((e) => {
                            (0, p.W)(e.id) && r.sortBy !== e.id && (r.setSortBy(e.id), s());
                        }),
                        n = (0, o.useMemo)(
                            () =>
                                a
                                    ? (0, l.jsx)(C.t, { radius: 'xxxl', className: E().button, icon: (0, l.jsx)(w.t, { variant: 'filter', size: 'xs' }) })
                                    : (0, l.jsxs)(C.t, {
                                          radius: 'xxxl',
                                          className: E().button,
                                          'data-test-id': _.Kq.sort.SORT_DROPDOWN_BUTTON,
                                          children: [
                                              (0, l.jsx)(L.t, {
                                                  variant: 'span',
                                                  size: 'm',
                                                  weight: 'medium',
                                                  'data-test-id': _.Kq.sort.SORT_DROPDOWN_BUTTON_CAPTION,
                                                  children: r.sortBy ? I[r.sortBy] : (0, l.jsx)(A.A, { id: 'sort.select-filter' }),
                                              }),
                                              (0, l.jsx)(w.t, { size: 'xxs', variant: 'arrowDown', 'data-test-id': _.Kq.sort.SORT_DROPDOWN_BUTTON_ICON }),
                                          ],
                                      }),
                            [a, r.sortBy],
                        );
                    return (0, l.jsx)(R.m, {
                        placement: a ? 'bottom' : 'top',
                        isMobile: a,
                        strategy: 'fixed',
                        className: E().root,
                        onSelect: i,
                        reference: n,
                        offsetOptions: { mainAxis: 10, crossAxis: -50 },
                        defaultValue: null != (t = r.sortBy) ? t : N.g.YEAR,
                        containerClassName: E().container,
                        header: a ? (0, l.jsx)('div', { className: E().header }) : void 0,
                        'data-test-id': _.Kq.sort.SORT_DROPDOWN,
                        children: Object.values(N.g).map((e) => (0, l.jsx)(R.c, { id: e, label: I[e], 'data-test-id': _.Kq.sort.SORT_DROPDOWN_ITEM }, e)),
                    });
                });
            var P = r(64284),
                O = r(98427),
                k = r(46422),
                D = r(44230),
                M = r(37670),
                F = r(34961),
                U = r(53892),
                W = r(54320),
                V = r(98904),
                K = r(60266),
                X = r(93317),
                z = r(37770),
                Y = r(79418),
                q = r(64709),
                H = r(29044),
                $ = r.n(H);
            let G = (0, i.PA)((e) => {
                let { labelId: t, preloadedLabel: r, preloadedAlbums: i, sortBy: A } = e,
                    { id: C, type: R, name: w, albumsSubpage: L, reset: y, isNeededToLoad: E, getData: I, isPublisher: H } = (0, F.s)(U.n.LABEL),
                    {
                        settings: { isMobile: G },
                    } = (0, T.g)(),
                    { formatMessage: Q } = (0, n.A)(),
                    { contentScrollRef: J, setContentScrollRef: Z } = (0, D.g)(),
                    ee = (0, k.W)(),
                    et = H ? Q({ id: 'page.label-podcast-header' }, { labelName: w }) : Q({ id: 'page.label-albums-header' }, { labelName: w }),
                    er = (0, b.c)((e) => {
                        var r;
                        L.getData({ labelId: Number(t), page: e, pageSize: 20, sortBy: null != (r = L.sort.sortBy) ? r : A });
                    }),
                    el = (0, b.c)(() => {
                        (L.reset(), er(0));
                    });
                (((e) => {
                    let { sortModel: t } = e,
                        r = (0, j.X)();
                    ((0, o.useLayoutEffect)(() => {
                        let e = new URL(window.location.href).searchParams.get(f.K.SORT);
                        e && (0, p.W)(e) ? t.setSortBy(e) : t.setSortBy(N.g.YEAR);
                    }, [t]),
                        (0, o.useEffect)(() => {
                            if (t.sortBy) {
                                let e = (0, v.b)(f.K.SORT, t.sortBy);
                                e && r(e);
                            }
                        }, [r, t.sortBy]));
                })({ sortModel: L.sort }),
                    (0, W.X)(L.pagesLoader, er),
                    (0, o.useEffect)(
                        () => () => {
                            (y(), L.reset());
                        },
                        [y, L],
                    ),
                    L.isNotFound && (0, s.notFound)(),
                    (0, q.Q)({ id: Number(C), name: null != w ? w : '', type: null != R ? R : '' }, q.T.ALBUMS),
                    (0, M.J)(L.isResolved));
                let eo = (0, o.useMemo)(() => ({ Footer: () => (0, l.jsx)(K.A, { children: (0, l.jsx)(V.w, { className: $().footer }) }) }), []),
                    es = Q({ id: 'entity-names.label-albums-list' }),
                    ea = [];
                if (L.isNeededToLoad) {
                    var ei;
                    let e = L.sort.sortBy === A || void 0 === L.sort.sortBy;
                    ea.push(L.getData({ labelId: Number(t), page: 0, pageSize: 20, preloadedAlbums: e ? i : void 0, sortBy: null != (ei = L.sort.sortBy) ? ei : A }));
                }
                if (
                    (E && ea.push(I({ labelId: Number(t), preloadedLabel: r, withLabelEntities: !1 })),
                    ea.length && (0, o.use)(Promise.allSettled(ea)),
                    L.isRejected && !L.isNotFound)
                )
                    return (0, l.jsx)(g.SomethingWentWrong, {});
                let en = L.isShimmerVisible ? 20 : L.totalCount;
                return (0, l.jsx)(u.a, {
                    shouldTrackIncomingDeeplink: !0,
                    pageId: d.AppScreen.LabelAlbums,
                    pageIdForFrom: O.b.LABEL_ALBUMS,
                    children: (0, l.jsx)(S.h, {
                        scrollElement: J,
                        outerTitle: et,
                        children: (0, l.jsxs)('div', {
                            className: $().root,
                            'data-test-id': _.Xk.label.LABEL_ALBUMS_PAGE,
                            children: [
                                (0, l.jsxs)(X.Y, {
                                    variant: X.V.TEXT,
                                    withForwardControl: !1,
                                    withBackwardControl: ee.canBack,
                                    children: [
                                        (0, l.jsx)(h.t, { variant: 'h1', weight: 'bold', size: 'xl', lineClamp: 1, children: et }),
                                        (0, l.jsx)(B, { sortModel: L.sort, onSort: el }),
                                    ],
                                }),
                                (0, l.jsx)(m.F, {
                                    blockId: P.U.ALBUMS,
                                    blockType: P.U.ALBUMS,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: L.totalCount,
                                    children: (0, l.jsx)(Y.$, {
                                        className: (0, a.$)($().scrollContainer, $().important),
                                        listClassName: $().content,
                                        itemClassName: $().item,
                                        customComponents: eo,
                                        itemContentCallback: (e) => {
                                            let t = L.items[e],
                                                r = Q({ id: 'loading-messages.entity-is-loading' }, { entityName: Q({ id: 'entity-names.album' }) });
                                            return t
                                                ? (0, l.jsx)(
                                                      c.B,
                                                      {
                                                          objectType: t.mainObjectType,
                                                          objectId: String(t.id),
                                                          objectPosX: 1,
                                                          objectPosY: e + 1,
                                                          children: (0, l.jsx)(x.a, {
                                                              playbackBlockId: '',
                                                              album: t,
                                                              contentLinesCount: 4,
                                                              withAddition: !t.isNonMusic,
                                                              withLikesCount: t.isNonMusic,
                                                          }),
                                                      },
                                                      t.id,
                                                  )
                                                : (0, l.jsx)(z.V, { 'aria-label': r, linesCount: 4 });
                                        },
                                        totalCount: en,
                                        initialItemCount: en,
                                        onGetDataByPage: er,
                                        pageSize: 20,
                                        totalRequests: L.requestsCount,
                                        handleRef: Z,
                                        context: { listAriaLabel: es },
                                        isMobileLayout: G,
                                        useWindowScroll: G,
                                    }),
                                }),
                            ],
                        }),
                    }),
                });
            });
            var Q = r(1952),
                J = r(1698);
            let Z = () => {
                let e = (0, k.W)(),
                    { formatMessage: t } = (0, n.A)(),
                    r = t({ id: 'loading-messages.entity-is-loading' }, { entityName: t({ id: 'entity-names.album' }) });
                return (0, l.jsx)(S.h, {
                    scrollElement: null,
                    children: (0, l.jsxs)('div', {
                        className: $().root,
                        children: [
                            (0, l.jsxs)(X.Y, {
                                variant: X.V.TEXT,
                                withForwardControl: !1,
                                withBackwardControl: e.canBack,
                                children: [
                                    (0, l.jsx)(Q.W, { className: $().shimmerTitle, radius: 'l' }),
                                    (0, l.jsx)(Q.W, { className: $().shimmerSortDropdown, radius: 'xxxl' }),
                                ],
                            }),
                            (0, l.jsx)('div', {
                                className: (0, a.$)($().scrollContainer, $().important, $().shimmerScrollContainer),
                                children: (0, l.jsx)('div', {
                                    className: $().content,
                                    children: (0, l.jsx)(J.e, { isActive: !0, itemClassName: $().item, 'aria-label': r, linesCount: 4, count: 20 }),
                                }),
                            }),
                        ],
                    }),
                });
            };
            var ee = r(21438);
            let et = () => {
                let e = (0, s.useSearchParams)().get('labelId');
                return ((e && (0, ee.L)(e)) || (0, s.notFound)(), (0, l.jsx)(o.Suspense, { fallback: (0, l.jsx)(Z, {}), children: (0, l.jsx)(G, { labelId: e }) }));
            };
        },
        1698: (e, t, r) => {
            'use strict';
            r.d(t, { e: () => s });
            var l = r(88800),
                o = r(37770);
            let s = (e) => {
                let {
                    isActive: t,
                    itemClassName: r,
                    round: s,
                    centered: a,
                    withInfo: i,
                    count: n = 10,
                    shimmerClassName: d,
                    linesCount: c,
                    'aria-label': u,
                    withSubcover: m,
                } = e;
                return Array.from(Array(n).keys()).map((e) =>
                    (0, l.jsx)(
                        o.V,
                        { isActive: t, linesCount: c, className: r, round: s, centered: a, withInfo: i, withSubcover: m, 'aria-label': u, shimmerClassName: d },
                        e,
                    ),
                );
            };
        },
        4044: (e) => {
            e.exports = {
                root: 'NotificationReloadBlocks_root__qNd_1',
                important: 'NotificationReloadBlocks_important__QsAfb',
                text: 'NotificationReloadBlocks_text__TN_U0',
                icon: 'NotificationReloadBlocks_icon__vVN__',
                button: 'NotificationReloadBlocks_button__uXYiL',
                message: 'NotificationReloadBlocks_message__uQ1hC',
            };
        },
        9492: (e, t, r) => {
            'use strict';
            r.d(t, { L: () => h });
            var l = r(88800),
                o = r(65724),
                s = r(53548),
                a = r(50987),
                i = r(74648),
                n = r(17392),
                d = r(31006),
                c = r(19696),
                u = r(24767),
                m = r(59304),
                _ = r(4044),
                b = r.n(_);
            let h = (e) => {
                let { reloadBlocks: t, closeToast: r } = e,
                    _ = (0, s.useRef)(null),
                    { formatMessage: h } = (0, a.A)();
                (0, s.useEffect)(() => {
                    var e;
                    null == (e = _.current) || e.focus({ preventScroll: !0 });
                }, []);
                let g = (0, s.useMemo)(
                    () =>
                        (0, l.jsxs)('div', {
                            className: b().message,
                            'data-test-id': n.S7.NOTIFICATION_RELOAD_BLOCKS,
                            children: [
                                (0, l.jsx)(u.t, {
                                    className: b().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    children: (0, l.jsx)(i.A, { id: 'error-messages.error-load-part-page' }),
                                }),
                                (0, l.jsx)(d.t, {
                                    ref: _,
                                    className: b().button,
                                    onClick: t,
                                    variant: 'text',
                                    'aria-label': h({ id: 'interface-actions.reload-part-page' }),
                                    icon: (0, l.jsx)(c.t, { variant: 'reset', size: 'xxs', className: b().icon }),
                                }),
                            ],
                        }),
                    [h, t],
                );
                return (0, l.jsx)(m.$, { className: (0, o.$)(b().root, b().important), message: g, closeToast: r });
            };
        },
        14912: (e, t, r) => {
            'use strict';
            r.d(t, { X: () => o });
            var l = r(53548);
            let o = () =>
                (0, l.useCallback)((e) => {
                    {
                        let t = window.history.state;
                        window.history.replaceState(t, '', e);
                    }
                }, []);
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
        29044: (e) => {
            e.exports = {
                root: 'LabelAlbumsPage_root__xyWi4',
                scrollContainer: 'LabelAlbumsPage_scrollContainer__zRUlM',
                important: 'LabelAlbumsPage_important__s18oL',
                shimmerScrollContainer: 'LabelAlbumsPage_shimmerScrollContainer__v_um_',
                footer: 'LabelAlbumsPage_footer__dcXFk',
                item: 'LabelAlbumsPage_item__Qjz9F',
                content: 'LabelAlbumsPage_content__jOWKZ',
                shimmerTitle: 'LabelAlbumsPage_shimmerTitle__jbYXl',
                shimmerSortDropdown: 'LabelAlbumsPage_shimmerSortDropdown__LKtgF',
            };
        },
        29645: (e) => {
            e.exports = {
                root: 'SortDropdown_root__d1JmQ',
                button: 'SortDropdown_button__SjTI7',
                header: 'SortDropdown_header__kj8yV',
                container: 'SortDropdown_container__dyVF_',
            };
        },
        31661: (e, t, r) => {
            'use strict';
            r.d(t, { W: () => o });
            var l = r(28487);
            let o = (e) => !!e && (e === l.g.RATING || e === l.g.YEAR);
        },
        34303: (e, t, r) => {
            'use strict';
            r.d(t, { K: () => l });
            var l = (function (e) {
                return (
                    (e.TAB = 'tab'),
                    (e.URL = 'url'),
                    (e.ACTIVE_TAB = 'activeTab'),
                    (e.BLOCK = 'block'),
                    (e.IDS = 'ids'),
                    (e.ACTIVE_INDEX = 'activeIndex'),
                    (e.SORT = 'sort'),
                    (e.OPEN_TRAILER = 'openTrailer'),
                    (e.DEEPLINK = 'deeplink'),
                    (e.SEEDS = 'seeds'),
                    (e.STATION_ID = 'stationId'),
                    (e.OPEN_PLAYER = 'openPlayer'),
                    (e.SCREEN = 'screen'),
                    (e.CLID = 'clid'),
                    (e.UTM_SOURCE = 'utm_source'),
                    (e.YCLID = 'yclid'),
                    (e.UTM_CAMPAIGN = 'utm_campaign'),
                    (e.UTM_MEDIUM = 'utm_medium'),
                    (e.REF_ID = 'ref_id'),
                    (e.LUMEN_AWAKE_PARAM = 'shouldAwakeLumen'),
                    (e.BEST_PLAY = 'bestPlay'),
                    (e.TEXT = 'text'),
                    e
                );
            })({});
        },
        44440: (e, t, r) => {
            'use strict';
            r.d(t, { b: () => l });
            let l = (e, t) => {
                let r = new URL(window.location.href),
                    l = r.searchParams;
                return (l.set(e, t), (r.search = l.toString()), r.toString());
            };
        },
        54320: (e, t, r) => {
            'use strict';
            r.d(t, { X: () => c });
            var l = r(88800),
                o = r(53548),
                s = r(18755),
                a = r(9492),
                i = r(29595),
                n = r(74965),
                d = r(74773);
            let c = (e, t) => {
                let { notify: r, dismiss: c } = (0, n.l)(),
                    u = (0, o.useRef)(void 0),
                    m = (0, s.c)(() => {
                        var r;
                        (c({ notificationId: u.current }), (u.current = 0));
                        let l = [...(null != (r = e.lastRejectedPagesList) ? r : [])].reverse().filter((t) => {
                            var r;
                            return (null == (r = e.pageStates) ? void 0 : r[t]) === d.G.REJECT;
                        });
                        (e.resetRejectedPagesState(),
                            l.forEach((e) => {
                                t(e);
                            }));
                    });
                (0, o.useEffect)(() => {
                    e.rejectedPagesCount > 0 && !u.current && (u.current = r((0, l.jsx)(a.L, { reloadBlocks: m }), { containerId: i.u.ERROR, autoClose: !1 }));
                }, [c, m, r, e.rejectedPagesCount]);
            };
        },
        71774: (e, t, r) => {
            Promise.resolve().then(r.bind(r, 568));
        },
        79418: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => g });
            var l = r(88800),
                o = r(65724),
                s = r(61013),
                a = r(53548);
            let i = (e) => {
                    let { style: t, forwardRef: r, context: o, ...s } = e,
                        a = (null == o ? void 0 : o.listAriaLabel) || void 0,
                        i = (null == o ? void 0 : o.listRole) || 'region';
                    return (0, l.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: i, 'aria-label': a, style: { ...t }, ref: r, ...s });
                },
                n = (0, a.forwardRef)((e, t) => (0, l.jsx)(i, { forwardRef: t, ...e }));
            var d = r(16434),
                c = r.n(d);
            let u = (e) => {
                    let { style: t, forwardRef: r, withFooter: s, withHeader: a, withForceScroll: i, ...n } = e;
                    return (0, l.jsx)('div', {
                        className: (0, o.$)(c().scroller, { [c().scroller_withFooter]: s, [c().scroller_withHeader]: a, [c().scroller_withForceScroll]: i }),
                        style: { ...t },
                        ref: r,
                        ...n,
                        tabIndex: -1,
                    });
                },
                m = (0, a.forwardRef)((e, t) => (0, l.jsx)(u, { forwardRef: t, ...e }));
            var _ = r(11689),
                b = r(75151);
            let h = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: r,
                            onRangeHandler: o,
                            debounceDurationInMs: s = 100,
                            totalCount: i = 0,
                            shouldTriggerRangeChangedOn: n = [],
                            endReached: d,
                            virtuosoRef: c,
                            ...u
                        } = e,
                        [m, h] = (0, a.useState)(null),
                        g = (0, a.useMemo)(
                            () =>
                                (0, _.A)((e) => {
                                    if ((null == o || o(e), n.length > 0 && h(e), t && r)) {
                                        let l = Math.floor(e.endIndex / t) + 1,
                                            o = Math.floor(e.startIndex / t);
                                        for (let e = o; e < l; e++) r(e);
                                    }
                                }, s),
                            [s, o, t, r, n],
                        );
                    (0, a.useEffect)(() => {
                        n.length > 0 && m && g(m);
                    }, n);
                    let x = (0, a.useMemo)(() => {
                        if (d)
                            return (0, _.A)((e) => {
                                d(e);
                            }, s);
                    }, [d, s]);
                    return (0, l.jsx)(b.sN, { ref: c, rangeChanged: g, totalCount: i, endReached: x, ...u });
                },
                g = (e) => {
                    let {
                            className: t,
                            customComponents: r,
                            onGetDataByPage: i,
                            onGetDataByRange: d,
                            itemClassName: u,
                            itemContentCallback: _,
                            listClassName: b,
                            overscan: g = 700,
                            pageSize: x = 20,
                            totalCount: S,
                            totalRequests: N,
                            debounceDurationInMs: f,
                            initialItemCount: v,
                            minInitialItemCount: j = 20,
                            handleRef: p,
                            alwaysShowScrollbar: A = !1,
                            testId: C,
                            isMobileLayout: R = !1,
                            shouldTriggerRangeChangedOn: w,
                            ...L
                        } = e,
                        [T, y] = (0, a.useState)(!1),
                        E = (0, a.useMemo)(
                            () =>
                                (0, s.A)((e) => {
                                    y(e);
                                }, 100),
                            [],
                        ),
                        I = (0, a.useMemo)(() => {
                            var e, t;
                            return R
                                ? {
                                      Scroller: m,
                                      List: null != (e = null == r ? void 0 : r.List) ? e : n,
                                      Item: null == r ? void 0 : r.Item,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: m,
                                      List: null != (t = null == r ? void 0 : r.List) ? t : n,
                                      Item: null == r ? void 0 : r.Item,
                                      Header: null == r ? void 0 : r.Header,
                                      Footer: null == r ? void 0 : r.Footer,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  };
                        }, [r, N, R]),
                        B = v ? Math.min(v, j) : void 0;
                    return (0, l.jsxs)('div', {
                        className: (0, o.$)(c().root, { [c().root_scrolling]: T || A, [c().root_notScrolling]: !T && !A }, t),
                        'data-test-id': C,
                        children: [
                            R && (null == r ? void 0 : r.Header) && r.Header(),
                            (0, l.jsx)(h, {
                                overscan: g,
                                components: I,
                                listClassName: b,
                                itemClassName: u,
                                isScrolling: E,
                                itemContent: _,
                                scrollerRef: p,
                                totalCount: S,
                                pageSize: x,
                                onPageHandler: i,
                                onRangeHandler: d,
                                debounceDurationInMs: f,
                                initialItemCount: B,
                                shouldTriggerRangeChangedOn: w,
                                ...L,
                            }),
                            R && (null == r ? void 0 : r.Footer) && r.Footer(),
                        ],
                    });
                };
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 3089, 3418, 692, 1191, 3776, 8804, 949, 6706, 4771, 4487, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 1924, 9306, 6590, 5200,
                1424, 3317, 5847, 2591, 3291, 79, 5703, 763, 2670, 7358,
            ],
            () => e((e.s = 71774)),
        ),
            (_N_E = e.O()));
    },
]);

(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9940],
    {
        1606: (e, t, o) => {
            'use strict';
            var r;
            (o.d(t, { n: () => r }),
                (function (e) {
                    ((e.ALBUM = 'album_tab'), (e.PRESAVED_ALBUM = 'presaved_album_tab'));
                })(r || (r = {})));
        },
        3515: (e) => {
            e.exports = { root: 'LocationDialogSearchField_root__eYUkc', searchInput: 'LocationDialogSearchField_searchInput__7O9xi' };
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
        10799: (e) => {
            e.exports = {
                root: 'LocationSelector_root__ZHQJl',
                root_disabled: 'LocationSelector_root_disabled__pvwot',
                icon: 'LocationSelector_icon__4o_En',
                text: 'LocationSelector_text__ZgYJ0',
                shimmer: 'LocationSelector_shimmer__NKWIA',
            };
        },
        11558: (e, t, o) => {
            'use strict';
            o.d(t, { A: () => d });
            var r = o(27403),
                a = o(21891),
                n = o(9330),
                l = 1 / 0;
            let s = function (e) {
                var t,
                    o = (t = e) ? ((t = (0, n.A)(t)) === l || t === -l ? (t < 0 ? -1 : 1) * 17976931348623157e292 : t == t ? t : 0) : 0 === t ? t : 0,
                    r = o % 1;
                return o == o ? (r ? o - r : o) : 0;
            };
            var i = Math.ceil,
                c = Math.max;
            let d = function (e, t, o) {
                t = (o ? (0, a.A)(e, t, o) : void 0 === t) ? 1 : c(s(t), 0);
                var n = null == e ? 0 : e.length;
                if (!n || t < 1) return [];
                for (var l = 0, d = 0, _ = Array(i(n / t)); l < n;) _[d++] = (0, r.A)(e, l, (l += t));
                return _;
            };
        },
        13187: (e, t, o) => {
            'use strict';
            o.d(t, { D: () => l });
            var r = o(84961),
                a = o(53548),
                n = o(72288);
            let l = (0, r.PA)(() => {
                let { wizard: e } = (0, n.g)(),
                    { recordToPersist: t } = e.refresh;
                return (
                    (0, a.useEffect)(() => {
                        e.refresh.persistResponse();
                    }, [t, e]),
                    null
                );
            });
        },
        14088: (e, t, o) => {
            'use strict';
            var r;
            (o.d(t, { E: () => r }),
                (function (e) {
                    ((e.SHOW_AND_LOAD = 'SHOW_AND_LOAD'), (e.LOAD_AND_SHOW = 'LOAD_AND_SHOW'));
                })(r || (r = {})));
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
        17071: (e, t, o) => {
            'use strict';
            o.d(t, { M: () => r });
            var r = (function (e) {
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
        20129: (e, t, o) => {
            'use strict';
            o.d(t, { p: () => H });
            var r = o(88800),
                a = o(65724),
                n = o(84961),
                l = o(53548),
                s = o(50987),
                i = o(74648),
                c = o(17392),
                d = o(88542),
                _ = o(31006),
                u = o(85873),
                m = o(85491),
                h = o(97674),
                p = o(24767),
                C = o(32353),
                x = o(29595),
                S = o(74965),
                b = o(51318),
                f = o(17071),
                v = o(38860),
                T = o(72288),
                A = o(27506),
                g = o(97956),
                E = o(74773),
                L = o(66943),
                j = o(53132),
                O = o(37770),
                I = o(87366),
                N = o(76099),
                y = o(79418),
                w = o(84807),
                R = o(71142),
                k = o(19696),
                D = o(15757),
                M = o(81877),
                P = o(60978),
                z = o(5818),
                F = o.n(z);
            let B = (0, n.PA)((e) => {
                let { className: t, artist: o } = e,
                    n = (0, w.D)(),
                    {
                        wizard: { toggleArtistLike: s, isArtistLiked: i },
                    } = (0, T.g)(),
                    { id: d, name: u, coverUri: m } = o,
                    h = (0, l.useCallback)(() => {
                        s(d);
                    }, [s, d]),
                    C = i(d),
                    x = (0, l.useMemo)(
                        () =>
                            (0, r.jsx)(D.t, {
                                className: F().cover,
                                radius: 'round',
                                'data-test-id': c.e8.wizard.ARTIST_CARD,
                                children: (0, r.jsxs)(_.t, {
                                    radius: 'round',
                                    className: F().coverBlock,
                                    variant: 'default',
                                    onClick: h,
                                    withRipple: !1,
                                    withHover: !1,
                                    'aria-pressed': C,
                                    'aria-label': u,
                                    'data-test-id': c.e8.wizard.ARTIST_CARD_BUTTON,
                                    children: [
                                        (0, r.jsx)(M.B, { className: F().image, src: m || P.A.src, fit: 'cover', alt: u, withAvatarReplace: !!m, 'aria-hidden': !0 }),
                                        (0, r.jsx)('div', {
                                            className: (0, a.$)(F().like),
                                            children: (0, r.jsx)(k.t, { variant: 'likedVariant', size: 's', className: F().icon }),
                                        }),
                                    ],
                                }),
                            }),
                        [C, m, u, h],
                    );
                return (0, r.jsx)(R.M, {
                    ref: n,
                    className: (0, a.$)(F().root, { [F().root_selected]: C }, t),
                    textPosition: 'center',
                    title: (0, r.jsx)(p.t, {
                        'aria-hidden': !0,
                        className: F().name,
                        variant: 'div',
                        type: 'entity',
                        size: 'l',
                        weight: 'medium',
                        lineClamp: 2,
                        'data-test-id': c.e8.wizard.ARTIST_CARD_NAME,
                        children: u,
                    }),
                    view: x,
                    'data-test-id': c.Kq.artist.ARTIST_ITEM,
                });
            });
            var W = o(63442),
                G = o.n(W);
            let V = { [C.u.Desktop]: { start: 40, end: 40 }, [C.u.Mobile]: { start: 40, end: 40 } },
                H = (0, n.PA)((e) => {
                    let { onFinishSuccess: t } = e,
                        { formatMessage: o } = (0, s.A)(),
                        {
                            wizard: n,
                            settings: { isMobile: C, isWindowsApplication: w, isLinuxApplication: R },
                            experiments: k,
                        } = (0, T.g)(),
                        { notify: D } = (0, S.l)(),
                        M = (0, v.z)(),
                        [P, z] = (0, d.d)(),
                        F = (0, l.useRef)(!1),
                        W = k.checkExperiment(g.z.WebNextWizard3, 'on'),
                        H = (0, m.zb)(0),
                        K = (0, l.useMemo)(
                            () => (e) => {
                                var t;
                                if (!H.onTabChange || e === H.value) return;
                                H.onTabChange(e);
                                let o = null == (t = n.genres[e]) ? void 0 : t.id;
                                (n.setFilter(o), null == P || P.scrollTo({ top: 0 }));
                            },
                            [n, H, P],
                        ),
                        X = (0, l.useMemo)(() => {
                            switch (n.remainingLikesToFinish) {
                                case 0:
                                    return o({ id: 'wizard.button-done' });
                                case 1:
                                    return o({ id: 'wizard.button-one-more' });
                                default:
                                    return 0 === n.selectedArtistsQuantity ? o({ id: 'wizard.button-tune' }) : o({ id: 'wizard.button-little-more' });
                            }
                        }, [n.remainingLikesToFinish, n.selectedArtistsQuantity, o]),
                        U = (0, l.useMemo)(
                            () =>
                                (0, r.jsx)(N.wI, {
                                    className: G().tabCarousel,
                                    ...H,
                                    onTabChange: K,
                                    isShimmerVisible: n.loadingState === E.G.PENDING,
                                    shimmer: (0, r.jsx)(N.zr, { isActive: !0, className: G().tabCarousel, count: C ? 2 : 3 }),
                                    children: n.genres.map((e, t) =>
                                        (0, r.jsx)(
                                            I.o,
                                            {
                                                className: (0, a.$)(G().filter, { [G().filter_selected]: t === H.value }),
                                                titleClassName: G().tabTitle,
                                                title: e.title,
                                                value: t,
                                            },
                                            t,
                                        ),
                                    ),
                                }),
                            [n.genres, H, K, n.loadingState, C],
                        ),
                        Y = (0, l.useCallback)(() => {
                            n.loadArtists(60);
                        }, [n]);
                    (0, l.useEffect)(() => {
                        n.filter && Y();
                    }, [n.filter, Y]);
                    let Z = (0, l.useCallback)(async () => {
                        (await n.loadGenres(), Y());
                    }, [n, Y]);
                    ((0, l.useEffect)(() => {
                        n.modal.isOpened && Z();
                    }, [n, n.modal.isOpened, Z]),
                        (0, l.useEffect)(() => {
                            n.loadingState === E.G.REJECT &&
                                (n.closeSession(), D((0, r.jsx)(L.h, { error: o({ id: 'error-messages.error-load-wizard' }) }), { containerId: x.u.ERROR }));
                        }, [n, n.loadGenres, n.loadingState, o, D]));
                    let $ = (0, l.useMemo)(
                            () =>
                                (0, r.jsx)(h.t, {
                                    className: G().title,
                                    weight: 'bold',
                                    variant: 'h1',
                                    size: 'l',
                                    'data-test-id': c.e8.wizard.WIZARD_MODAL_TITLE,
                                    children: (0, r.jsx)(i.A, { id: 'wizard.modal-title' }),
                                }),
                            [],
                        ),
                        q = (0, l.useCallback)(async () => {
                            if (!F.current) {
                                F.current = !0;
                                try {
                                    ((await n.finish()) === A.F.OK && (await (null == t ? void 0 : t())), n.closeSession());
                                } finally {
                                    F.current = !1;
                                }
                            }
                        }, [t, n]);
                    return (
                        (0, l.useEffect)(
                            () => (
                                null == M ||
                                    M.addShortcutsListener(f.M.MAIN, b.l.CLOSE, () => {
                                        n.modal.isOpened && q();
                                    }),
                                () => {
                                    null == M || M.removeShortcutsListener(f.M.MAIN, b.l.CLOSE);
                                }
                            ),
                            [q, n.modal.isOpened, M],
                        ),
                        (0, r.jsxs)(u.a, {
                            className: (0, a.$)(G().root, { [G().root_withCustomControls]: w || R }),
                            headerClassName: G().modalHeader,
                            contentClassName: G().modalContent,
                            open: n.modal.isOpened,
                            onOpenChange: n.modal.onOpenChange,
                            onClose: q,
                            size: 'fullscreen',
                            placement: 'center',
                            labelClose: o({ id: 'interface-actions.close' }),
                            closeButtonDataTestId: c.e8.wizard.WIZARD_MODAL_CLOSE_BUTTON,
                            'data-test-id': c.e8.wizard.WIZARD_MODAL,
                            header: C ? $ : void 0,
                            escapeKey: !1,
                            children: [
                                (0, r.jsxs)('div', {
                                    className: G().wrapper,
                                    children: [
                                        !C && $,
                                        (0, r.jsx)(p.t, {
                                            className: G().text,
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'normal',
                                            'data-test-id': c.e8.wizard.WIZARD_MODAL_TEXT,
                                            children: (0, r.jsx)(i.A, { id: 'wizard.modal-text' }),
                                        }),
                                        W &&
                                            (0, r.jsx)('div', {
                                                className: G().progress,
                                                children: (0, r.jsx)(p.t, {
                                                    variant: 'div',
                                                    size: 'm',
                                                    weight: 'normal',
                                                    lineClamp: 2,
                                                    'data-test-id': c.e8.wizard.WIZARD_MODAL_PROGRESS_TEXT,
                                                    children: n.progressText,
                                                }),
                                            }),
                                        (0, r.jsx)(_.t, {
                                            className: (0, a.$)(G().button, { [G().button_withProgress]: W }),
                                            size: C ? 'm' : 'l',
                                            iconPosition: 'right',
                                            radius: 'xxxl',
                                            color: 'primary',
                                            onClick: q,
                                            disabled: !n.canFinish,
                                            'data-test-id': c.e8.wizard.WIZARD_MODAL_BUTTON,
                                            children: (0, r.jsx)(p.t, { variant: 'div', size: 'm', weight: 'medium', children: X }),
                                        }),
                                    ],
                                }),
                                (0, r.jsxs)('div', {
                                    className: G().mainContainer,
                                    children: [
                                        (0, r.jsx)(j.F, { className: G().carousel, carouselElement: U, scrollPadding: V }),
                                        (0, r.jsx)(y.$, {
                                            withFooter: !1,
                                            className: (0, a.$)(G().scrollContainer, G().important),
                                            itemContentCallback: (e) => {
                                                let t = n.artistsByGenre[e];
                                                if (!t) {
                                                    let e = o({ id: 'loading-messages.entity-is-loading' }, { entityName: o({ id: 'entity-names.artist' }) });
                                                    return (0, r.jsx)(O.V, { 'aria-label': e, round: !0, centered: !0 });
                                                }
                                                return (0, r.jsx)(B, { artist: t }, t.id);
                                            },
                                            data: n.artistsByGenre,
                                            endReached: Y,
                                            listClassName: G().content,
                                            itemClassName: G().item,
                                            pageSize: 60,
                                            handleRef: z,
                                            'data-test-id': c.e8.wizard.WIZARD_MODAL_ARTISTS_GRID,
                                        }),
                                    ],
                                }),
                            ],
                        })
                    );
                });
        },
        21927: (e) => {
            e.exports = {
                root: 'LocationDialogContent_root__BH0fV',
                emptyState: 'LocationDialogContent_emptyState__HKHWl',
                emptyStateTitle: 'LocationDialogContent_emptyStateTitle__OP1_t',
                emptyStateSubtitle: 'LocationDialogContent_emptyStateSubtitle__SRjAW',
            };
        },
        26570: (e) => {
            e.exports = {
                root: 'TopConcertsCarousel_root__opMbb',
                controls: 'TopConcertsCarousel_controls__c92PW',
                header: 'TopConcertsCarousel_header__3h3Zn',
                carousel: 'TopConcertsCarousel_carousel__uMke6',
                item: 'TopConcertsCarousel_item__fz8lR',
                important: 'TopConcertsCarousel_important__ZcT6Z',
            };
        },
        27403: (e, t, o) => {
            'use strict';
            o.d(t, { A: () => r });
            let r = function (e, t, o) {
                var r = -1,
                    a = e.length;
                (t < 0 && (t = -t > a ? 0 : a + t), (o = o > a ? a : o) < 0 && (o += a), (a = t > o ? 0 : (o - t) >>> 0), (t >>>= 0));
                for (var n = Array(a); ++r < a;) n[r] = e[r + t];
                return n;
            };
        },
        36139: (e) => {
            e.exports = {
                root: 'ConcertsPage_root__olabl',
                container: 'ConcertsPage_container__qS7xA',
                pageHeader: 'ConcertsPage_pageHeader__KyDH4',
                pageTitle: 'ConcertsPage_pageTitle__VViQV',
                locationSelector: 'ConcertsPage_locationSelector__izo2S',
                footer: 'ConcertsPage_footer__GYRwF',
            };
        },
        41881: (e, t, o) => {
            'use strict';
            o.d(t, { k: () => s });
            var r = o(88800),
                a = o(53548),
                n = o(58779),
                l = o(32395);
            let s = (0, n.B)(
                { kind: 'provider', requiredProps: ['filterKey', 'filterValue', 'filterPos'], scope: 'filter' },
                ({ children: e, filterKey: t, filterPos: o, filterValue: n }) => {
                    let s = (0, a.useMemo)(() => ({ filterKey: t, filterPos: o, filterValue: n }), [t, o, n]);
                    return (0, r.jsx)(l.S, { value: s, children: e });
                },
            );
        },
        44757: (e, t, o) => {
            'use strict';
            var r;
            (o.d(t, { A: () => r }),
                (function (e) {
                    ((e.ALL = 'ALL_WAVES_TAB'), (e.LIKED = 'LIKED_WAVES_TAB'), (e.ROOMS = 'WAVE_ROOMS_TAB'));
                })(r || (r = {})));
        },
        47969: (e, t, o) => {
            'use strict';
            o.d(t, { L: () => c });
            var r = o(11558),
                a = o(65840),
                n = o(61013),
                l = o(53548);
            let s = (e) => {
                let { minColumnWidth: t, maxColumnWidth: o, containerWidth: r, totalCount: a, columnGap: n, minColumnCount: l, maxColumnCount: s } = e,
                    i = Math.max(1, Math.floor((r + n) / (t + n))),
                    c = Math.max(l, Math.floor((r + n) / ((o + t) * 0.5 + n)));
                for (let e = l; e <= i; e++) {
                    let a = (r - (e - 1) * n) / e;
                    if (a >= t && a <= o) {
                        c = e;
                        break;
                    }
                }
                return { rowCount: Math.ceil(a / (c = s ? Math.min(c, s) : c)), columnCount: c };
            };
            var i = o(10270);
            let c = (e) => {
                let {
                        count: t,
                        getEstimateRowSize: o,
                        rowGap: c,
                        columnGap: d,
                        minColumnWidth: _,
                        maxColumnWidth: u,
                        minColumnCount: m,
                        maxColumnCount: h,
                        containerRef: p,
                    } = e,
                    { rowCount: C, columnCount: x } = ((e) => {
                        let { containerRef: t, minColumnCount: o, maxColumnWidth: r, minColumnWidth: a, totalCount: i, columnGap: c, maxColumnCount: d } = e,
                            [_, u] = (0, l.useState)({ rowCount: 0, columnCount: 0 }),
                            m = (0, l.useRef)(null),
                            h = (0, l.useMemo)(
                                () =>
                                    (0, n.A)(
                                        (e) => {
                                            u(
                                                s({
                                                    minColumnWidth: a,
                                                    maxColumnWidth: r,
                                                    containerWidth: e.contentRect.width,
                                                    totalCount: i,
                                                    columnGap: c,
                                                    minColumnCount: o,
                                                    maxColumnCount: d,
                                                }),
                                            );
                                        },
                                        100,
                                        { trailing: !0 },
                                    ),
                                [c, d, r, o, a, i],
                            );
                        return (
                            (0, l.useLayoutEffect)(
                                () => (
                                    m.current && m.current.disconnect(),
                                    (m.current = new ResizeObserver((e) => {
                                        e.forEach(h);
                                    })),
                                    t &&
                                        (u(
                                            s({
                                                minColumnWidth: a,
                                                maxColumnWidth: r,
                                                containerWidth: t.getBoundingClientRect().width,
                                                totalCount: i,
                                                columnGap: c,
                                                minColumnCount: o,
                                                maxColumnCount: d,
                                            }),
                                        ),
                                        m.current.observe(t)),
                                    () => {
                                        var e;
                                        null == (e = m.current) || e.disconnect();
                                    }
                                ),
                                [c, t, h, d, r, o, a, i],
                            ),
                            _
                        );
                    })({ totalCount: t, columnGap: null != d ? d : 0, minColumnCount: m, maxColumnWidth: u, minColumnWidth: _, maxColumnCount: h, containerRef: p }),
                    { virtualizer: S, resizeObserver: b } = (0, i.r)({ count: C, getEstimateSize: o, gap: c, containerRef: p, useVirtualizerMeasurement: !1 }),
                    f = (0, r.A)(
                        Array.from({ length: t }, (e, t) => t),
                        x,
                    ),
                    v = (0, a.L)(() => {
                        var e, t;
                        if (!S.range) return null;
                        let o = null == (e = f[S.range.startIndex]) ? void 0 : e.at(0),
                            r = null == (t = f[S.range.endIndex]) ? void 0 : t.at(-1);
                        return void 0 !== o && void 0 !== r ? { startIndex: o, endIndex: r } : null;
                    });
                return { virtualizer: S, rowResizeObserver: b, indices: f, columnCount: x, visibleRange: v };
            };
        },
        49407: (e, t, o) => {
            'use strict';
            var r;
            (o.d(t, { z: () => r }),
                (function (e) {
                    ((e.NONE = 'none'), (e.DEFAULT = 'default'), (e.CUSTOM = 'custom'));
                })(r || (r = {})));
        },
        49408: (e, t, o) => {
            Promise.resolve().then(o.bind(o, 86584));
        },
        50735: (e, t, o) => {
            'use strict';
            var r;
            (o.d(t, { L: () => r }),
                (function (e) {
                    ((e.VIEW = 'VIEW'), (e.CLICK = 'CLICK'));
                })(r || (r = {})));
        },
        51318: (e, t, o) => {
            'use strict';
            o.d(t, { l: () => r });
            var r = (function (e) {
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
        51516: (e) => {
            e.exports = { root: 'VirtualGridRow_root___UfbI' };
        },
        53360: (e, t, o) => {
            'use strict';
            o.d(t, { U: () => c });
            var r = o(88800),
                a = o(65724),
                n = o(84961),
                l = o(53548),
                s = o(51516),
                i = o.n(s);
            let c = (0, n.PA)((e) => {
                let { indices: t, virtualItem: o, renderItemByIndex: n, columnClassName: s, className: c, resizeObserver: d, scrollMargin: _ } = e,
                    u = (0, l.useRef)(null),
                    m = t[o.index],
                    h = { '--virtual-grid-row-vertical-offset': ''.concat(o.start - _, 'px') };
                return (
                    (0, l.useEffect)(() => {
                        let e = u.current;
                        if (e)
                            return (
                                null == d || d.observe(e),
                                () => {
                                    null == d || d.unobserve(e);
                                }
                            );
                    }, [d]),
                    (0, r.jsx)('div', {
                        'data-index': o.index,
                        ref: u,
                        style: h,
                        className: (0, a.$)(i().root, c),
                        children: null == m ? void 0 : m.map((e, t) => (0, r.jsx)('div', { className: s, children: n(e, o.index, t) }, ''.concat(o.key, '_').concat(e))),
                    })
                );
            });
        },
        55778: (e) => {
            e.exports = {
                root: 'FeedConcerts_root__W7OGN',
                header: 'FeedConcerts_header__Ht1xd',
                container: 'FeedConcerts_container__CONvW',
                column: 'FeedConcerts_column__FpMgx',
                row: 'FeedConcerts_row__HEdtn',
            };
        },
        60932: (e) => {
            e.exports = {
                icon: 'MainSuspenseLoader_icon__MceTD',
                'animate-pop': 'MainSuspenseLoader_animate-pop__vkpff',
                heartbeat: 'MainSuspenseLoader_heartbeat__6RDpM',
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
        72113: (e, t, o) => {
            'use strict';
            o.d(t, { N: () => d });
            var r = o(12540),
                a = o(70767),
                n = o(5332),
                l = o(53548),
                s = o(88800),
                i = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                c = (e) => {
                    let { forwardRef: t, className: o, containerClassName: l, children: c, ...d } = e,
                        _ = (0, a.y)(t, null),
                        u = (0, n.L)({ listenIsScrolling: !0, elementRef: _ });
                    return (0, s.jsx)('div', {
                        className: (0, r.t)(i.root, { [i.root_scrolling]: u, [i.root_notScrolling]: !u }, o),
                        ref: _,
                        ...d,
                        children: (0, s.jsx)('div', { className: (0, r.t)(i.container, l), children: c }),
                    });
                },
                d = (0, l.forwardRef)((e, t) => (0, s.jsx)(c, { forwardRef: t, ...e }));
        },
        72367: (e) => {
            e.exports = { concertCard: 'TopConcerts_concertCard__h86wP' };
        },
        76978: (e, t, o) => {
            'use strict';
            var r;
            (o.d(t, { J: () => r }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(r || (r = {})));
        },
        79418: (e, t, o) => {
            'use strict';
            o.d(t, { $: () => C });
            var r = o(88800),
                a = o(65724),
                n = o(61013),
                l = o(53548);
            let s = (e) => {
                    let { style: t, forwardRef: o, context: a, ...n } = e,
                        l = (null == a ? void 0 : a.listAriaLabel) || void 0,
                        s = (null == a ? void 0 : a.listRole) || 'region';
                    return (0, r.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: s, 'aria-label': l, style: { ...t }, ref: o, ...n });
                },
                i = (0, l.forwardRef)((e, t) => (0, r.jsx)(s, { forwardRef: t, ...e }));
            var c = o(16434),
                d = o.n(c);
            let _ = (e) => {
                    let { style: t, forwardRef: o, withFooter: n, withHeader: l, withForceScroll: s, ...i } = e;
                    return (0, r.jsx)('div', {
                        className: (0, a.$)(d().scroller, { [d().scroller_withFooter]: n, [d().scroller_withHeader]: l, [d().scroller_withForceScroll]: s }),
                        style: { ...t },
                        ref: o,
                        ...i,
                        tabIndex: -1,
                    });
                },
                u = (0, l.forwardRef)((e, t) => (0, r.jsx)(_, { forwardRef: t, ...e }));
            var m = o(11689),
                h = o(75151);
            let p = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: o,
                            onRangeHandler: a,
                            debounceDurationInMs: n = 100,
                            totalCount: s = 0,
                            shouldTriggerRangeChangedOn: i = [],
                            endReached: c,
                            virtuosoRef: d,
                            ..._
                        } = e,
                        [u, p] = (0, l.useState)(null),
                        C = (0, l.useMemo)(
                            () =>
                                (0, m.A)((e) => {
                                    if ((null == a || a(e), i.length > 0 && p(e), t && o)) {
                                        let r = Math.floor(e.endIndex / t) + 1,
                                            a = Math.floor(e.startIndex / t);
                                        for (let e = a; e < r; e++) o(e);
                                    }
                                }, n),
                            [n, a, t, o, i],
                        );
                    (0, l.useEffect)(() => {
                        i.length > 0 && u && C(u);
                    }, i);
                    let x = (0, l.useMemo)(() => {
                        if (c)
                            return (0, m.A)((e) => {
                                c(e);
                            }, n);
                    }, [c, n]);
                    return (0, r.jsx)(h.sN, { ref: d, rangeChanged: C, totalCount: s, endReached: x, ..._ });
                },
                C = (e) => {
                    let {
                            className: t,
                            customComponents: o,
                            onGetDataByPage: s,
                            onGetDataByRange: c,
                            itemClassName: _,
                            itemContentCallback: m,
                            listClassName: h,
                            overscan: C = 700,
                            pageSize: x = 20,
                            totalCount: S,
                            totalRequests: b,
                            debounceDurationInMs: f,
                            initialItemCount: v,
                            minInitialItemCount: T = 20,
                            handleRef: A,
                            alwaysShowScrollbar: g = !1,
                            testId: E,
                            isMobileLayout: L = !1,
                            shouldTriggerRangeChangedOn: j,
                            ...O
                        } = e,
                        [I, N] = (0, l.useState)(!1),
                        y = (0, l.useMemo)(
                            () =>
                                (0, n.A)((e) => {
                                    N(e);
                                }, 100),
                            [],
                        ),
                        w = (0, l.useMemo)(() => {
                            var e, t;
                            return L
                                ? {
                                      Scroller: u,
                                      List: null != (e = null == o ? void 0 : o.List) ? e : i,
                                      Item: null == o ? void 0 : o.Item,
                                      ScrollSeekPlaceholder: null == o ? void 0 : o.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: u,
                                      List: null != (t = null == o ? void 0 : o.List) ? t : i,
                                      Item: null == o ? void 0 : o.Item,
                                      Header: null == o ? void 0 : o.Header,
                                      Footer: null == o ? void 0 : o.Footer,
                                      ScrollSeekPlaceholder: null == o ? void 0 : o.ScrollSeekPlaceholder,
                                  };
                        }, [o, b, L]),
                        R = v ? Math.min(v, T) : void 0;
                    return (0, r.jsxs)('div', {
                        className: (0, a.$)(d().root, { [d().root_scrolling]: I || g, [d().root_notScrolling]: !I && !g }, t),
                        'data-test-id': E,
                        children: [
                            L && (null == o ? void 0 : o.Header) && o.Header(),
                            (0, r.jsx)(p, {
                                overscan: C,
                                components: w,
                                listClassName: h,
                                itemClassName: _,
                                isScrolling: y,
                                itemContent: m,
                                scrollerRef: A,
                                totalCount: S,
                                pageSize: x,
                                onPageHandler: s,
                                onRangeHandler: c,
                                debounceDurationInMs: f,
                                initialItemCount: R,
                                shouldTriggerRangeChangedOn: j,
                                ...O,
                            }),
                            L && (null == o ? void 0 : o.Footer) && o.Footer(),
                        ],
                    });
                };
        },
        83464: (e, t, o) => {
            'use strict';
            var r;
            (o.d(t, { l: () => r }),
                (function (e) {
                    ((e.PLAYLIST_LIKED_TAB = 'liked_playlist_tab'), (e.PLAYLIST_CREATED_TAB = 'created_playlist_tab'));
                })(r || (r = {})));
        },
        85873: (e, t, o) => {
            'use strict';
            o.d(t, { a: () => m });
            var r = o(12540),
                a = o(5298),
                n = o(31006),
                l = o(19696),
                s = o(97674),
                i = o(20329),
                c = o(53548),
                d = o(88800),
                _ = o(87819),
                u = {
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
                m = (e) => {
                    let {
                            initialOpen: t = !1,
                            open: o,
                            onOpenChange: m,
                            children: h,
                            className: p,
                            labelClose: C,
                            onClose: x,
                            placement: S = 'default',
                            size: b = 'default',
                            title: f,
                            header: v,
                            showHeader: T = !0,
                            headerClassName: A,
                            style: g,
                            contentClassName: E,
                            overlayClassName: L,
                            portalNode: j,
                            closeOnOutsidePress: O = !0,
                            withOverlay: I = !0,
                            withAnimation: N = !0,
                            closeButtonProps: y,
                            closeButtonDataTestId: w,
                            containerProps: R,
                            titleDataTestId: k,
                            escapeKey: D = !0,
                            lockScroll: M = !0,
                            overlayColor: P = 'transparent',
                            isMobile: z,
                            disableFocusTrap: F = !1,
                            disableGuards: B = !1,
                            restoreFocus: W = !0,
                            enableSwipe: G = !1,
                            swipableProps: V = {},
                            transitionDuration: H = 300,
                            customCloseButton: K,
                            ...X
                        } = e,
                        [U, Y] = (0, c.useState)(t),
                        Z = (0, c.useRef)(null),
                        $ = null != o ? o : U,
                        { context: q, refs: J } = (0, _.we)({ open: $, onOpenChange: null != m ? m : Y }),
                        { handlers: Q } = (({ ref: e, swipeableProps: t = {}, onClose: o, disableSwipe: r, placement: a, threshold: n }) => {
                            let l = (0, c.useMemo)(() => {
                                switch (a) {
                                    case 'default':
                                    default:
                                        return i.t.BOTTOM;
                                    case 'right':
                                        return i.t.RIGHT;
                                }
                            }, [a]);
                            return (0, i.n)({ ref: e, swipeableProps: t, onClose: o, disableSwipe: r, placement: l, threshold: n });
                        })({ ref: J.floating, onClose: x, placement: S, disableSwipe: !G || !z || 'center' === S, swipeableProps: { ...V, preventScrollOnSwipe: G } }),
                        ee = (0, _.SV)([J.setFloating, null == Q ? void 0 : Q.ref]),
                        et = (0, _.It)(q),
                        eo = (0, _.s9)(q, { outsidePressEvent: 'mousedown', outsidePress: O, escapeKey: D }),
                        er = (0, _.kp)(q),
                        { getFloatingProps: ea } = (0, _.bv)([et, eo, er]),
                        { status: en } = (0, _.$X)(q),
                        [el, es] = (() => {
                            switch (S) {
                                case 'default':
                                    return ['translate(-50%, 10%)', 'translate(-50%, 0)'];
                                case 'center':
                                    return ['translate(-50%, -40%)', 'translate(-50%, -50%)'];
                                case 'right':
                                    return 'u' > typeof document && 'rtl' === document.dir ? ['translateX(-5%)', 'translateX(0)'] : ['translateX(5%)', 'translateX(0)'];
                            }
                        })(),
                        { isMounted: ei, styles: ec } = (0, _.DL)(q, { initial: { opacity: 0, transform: el }, open: { opacity: 1, transform: es }, duration: H }),
                        ed = (0, c.useMemo)(() => {
                            var e;
                            return {
                                ...g,
                                '--header-height': Z.current ? ''.concat(null == (e = Z.current) ? void 0 : e.clientHeight, 'px') : 0,
                                ...(N ? ec : {}),
                                ...(z && ($ || 'close' === en) && 'center' !== S ? { insetInline: 0, insetBlockEnd: 0, transform: 'none' } : {}),
                                onMouseDown: null == Q ? void 0 : Q.onMouseDown,
                            };
                        }, [g, N, ec, $, null == Q ? void 0 : Q.onMouseDown, z, en, S]),
                        e_ = (0, c.useCallback)((e) => {
                            e.stopPropagation();
                        }, []);
                    return ei
                        ? (0, d.jsxs)(_.XF, {
                              root: null != j ? j : void 0,
                              children: [
                                  I && (0, d.jsx)(_.zR, { className: (0, r.t)(u.overlay, L, u['overlay_'.concat(P)]), onClick: e_ }),
                                  (0, d.jsx)(_.s3, {
                                      context: q,
                                      guards: !B,
                                      modal: !F,
                                      returnFocus: W,
                                      children: (0, d.jsx)(a.t, {
                                          enabled: M && $,
                                          children: (0, d.jsxs)('div', {
                                              ...X,
                                              ref: ee,
                                              ...ea(),
                                              'aria-modal': !F,
                                              style: ed,
                                              className: (0, r.t)(
                                                  u.root,
                                                  u['root_size_'.concat(b)],
                                                  u['root_placement_'.concat(S)],
                                                  { [u.root_withBlackShadow]: I && 'full' === P },
                                                  p,
                                              ),
                                              ...R,
                                              children: [
                                                  T &&
                                                      (0, d.jsxs)('header', {
                                                          className: (0, r.t)(u.header, A),
                                                          ref: Z,
                                                          children: [
                                                              f && (0, d.jsx)(s.t, { className: u.title, variant: 'h3', 'data-test-id': k, children: f }),
                                                              v,
                                                              null != K
                                                                  ? K
                                                                  : (0, d.jsx)(n.t, {
                                                                        radius: 'round',
                                                                        size: 'xxs',
                                                                        icon: (0, d.jsx)(l.t, { variant: 'close', size: 'xxs' }),
                                                                        onClick: x,
                                                                        'aria-label': C,
                                                                        className: u.closeButton,
                                                                        'data-test-id': w,
                                                                        ...y,
                                                                        color: 'secondary',
                                                                    }),
                                                          ],
                                                      }),
                                                  (0, d.jsx)('div', { className: (0, r.t)(u.content, { [u.content_withHeader]: T }, E), children: h }),
                                              ],
                                          }),
                                      }),
                                  }),
                              ],
                          })
                        : null;
                };
        },
        86584: (e, t, o) => {
            'use strict';
            (o.r(t), o.d(t, { default: () => eB }));
            var r = o(88800),
                a = o(53548),
                n = o(84961),
                l = o(50987),
                s = o(74648),
                i = o(58390),
                c = o(80822),
                d = o(78126),
                _ = o(26732),
                u = o(31266),
                m = o(94394),
                h = o(37848),
                p = o(17392),
                C = o(23706),
                x = o(18755),
                S = o(88542),
                b = o(72113),
                f = o(97674),
                v = o(48686),
                T = o(47969),
                A = o(53360),
                g = o(38371),
                E = o(36930),
                L = o(72288),
                j = o(18486),
                O = o(55778),
                I = o.n(O);
            let N = (0, n.PA)(() => {
                let e = (0, a.useId)(),
                    { concerts: t } = (0, L.g)(),
                    { formatMessage: o } = (0, l.A)(),
                    [n, s] = (0, S.d)();
                (0, v.W)({ enabled: t.isResolved });
                let i = (0, x.c)(() => {
                        var e;
                        return !t.isShimmerVisible && (null == (e = t.feedConcerts) ? void 0 : e.length) ? t.feedConcerts.length : 50;
                    }),
                    {
                        virtualizer: d,
                        rowResizeObserver: _,
                        columnCount: u,
                        indices: h,
                    } = (0, T.L)({
                        count: i(),
                        rowGap: 32,
                        columnGap: 16,
                        getEstimateRowSize: () => 371,
                        minColumnCount: 2,
                        minColumnWidth: 170,
                        maxColumnWidth: 227,
                        containerRef: n,
                    }),
                    C = { '--feed-concerts-height': ''.concat(d.getTotalSize(), 'px'), '--feed-concerts-column-count': u },
                    b = (0, a.useCallback)(
                        (e) => {
                            var o;
                            let a = null == (o = t.feedConcerts) ? void 0 : o[e];
                            return !a || t.isShimmerVisible
                                ? (0, r.jsx)(E.L, { isActive: t.isShimmerActive })
                                : (0, r.jsx)(m.B, {
                                      objectType: c.DomainObjectType.Concert,
                                      objectId: a.id,
                                      objectPosX: (e % u) + 1,
                                      objectPosY: Math.floor(e / u) + 1,
                                      children: (0, r.jsx)(g.Q, { concert: a }),
                                  });
                        },
                        [u, t.feedConcerts, t.isShimmerActive, t.isShimmerVisible],
                    );
                return (0, r.jsxs)('div', {
                    className: I().root,
                    'data-test-id': p.e8.concerts.CONCERTS_FEED,
                    children: [
                        (0, r.jsx)(j.T, { className: I().header, labeledForId: e, title: o({ id: 'concerts.all-concerts' }), headingVariant: 'h2' }),
                        (0, r.jsx)('div', {
                            'aria-labelledby': e,
                            ref: s,
                            style: C,
                            className: I().container,
                            children: d
                                .getVirtualItems()
                                .map((e) =>
                                    (0, r.jsx)(
                                        A.U,
                                        {
                                            className: I().row,
                                            columnClassName: I().column,
                                            virtualItem: e,
                                            resizeObserver: _,
                                            indices: h,
                                            renderItemByIndex: b,
                                            scrollMargin: d.options.scrollMargin,
                                        },
                                        e.key,
                                    ),
                                ),
                        }),
                    ],
                });
            });
            var y = o(97956),
                w = o(72367),
                R = o.n(w),
                k = o(65724),
                D = o(58205),
                M = o(31764),
                P = o(26570),
                z = o.n(P);
            let F = (e) => {
                    let { children: t } = e,
                        o = (0, a.useId)(),
                        n = (0, a.useRef)(null),
                        { formatMessage: s } = (0, l.A)();
                    return (0, r.jsxs)('div', {
                        className: z().root,
                        'data-test-id': p.e8.concerts.CONCERTS_TOP,
                        children: [
                            (0, r.jsx)(j.T, {
                                className: z().header,
                                labeledForId: o,
                                title: s({ id: 'concerts.top-for-you' }),
                                controls: (0, r.jsx)(M.X, { className: z().controls, carouselRef: n }),
                                headingVariant: 'h2',
                            }),
                            (0, r.jsx)(D.F, { className: z().carousel, ref: n, itemClassName: (0, k.$)(z().item, z().important), 'aria-labelledby': o, children: t }),
                        ],
                    });
                },
                B = (e) => Array.from({ length: 10 }, (t, o) => (0, r.jsx)(E.L, { isActive: e, withPriceButton: !0 }, o)),
                W = (0, n.PA)(() => {
                    let { concerts: e, experiments: t } = (0, L.g)();
                    (0, v.W)({ enabled: e.isResolved });
                    let o = t.checkExperiment(y.z.WebNextConcertsIdentityEventType, 'on'),
                        n = (0, a.useMemo)(() => {
                            var t;
                            return (null == (t = e.topConcerts) ? void 0 : t.length) && !e.isShimmerVisible
                                ? e.topConcerts.map((e, t) =>
                                      (0, r.jsx)(
                                          m.B,
                                          {
                                              objectType: c.DomainObjectType.Concert,
                                              objectId: e.id,
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, r.jsx)('div', {
                                                  className: R().concertCard,
                                                  children: (0, r.jsx)(g.Q, { withMask: o, withPriceButton: !0, withInlineMeta: !0, concert: e }),
                                              }),
                                          },
                                          e.getKey(t),
                                      ),
                                  )
                                : B(e.isShimmerActive);
                        }, [e.isShimmerActive, e.isShimmerVisible, e.topConcerts, o]);
                    return (e.isNeededToLoad && (0, a.use)(e.getData()), (0, r.jsx)(F, { children: n }));
                }),
                G = () => (0, r.jsx)(a.Suspense, { fallback: (0, r.jsx)(F, { children: B(!0) }), children: (0, r.jsx)(W, {}) });
            var V = o(25772),
                H = o(14847),
                K = o(20129),
                X = o(13187),
                U = o(69630),
                Y = o(98427),
                Z = o(44230),
                $ = o(37670),
                q = o(4370),
                J = o(98904),
                Q = o(60266),
                ee = o(93317),
                et = o(29595),
                eo = o(74965),
                er = o(66943),
                ea = o(7600),
                en = o(31006),
                el = o(19696),
                es = o(1952),
                ei = o(24767),
                ec = o(65840),
                ed = o(85873),
                e_ = o(96329),
                eu = o.n(e_);
            function em(e, t) {
                return e.current ? Array.from(t ? e.current.querySelectorAll(t) : e.current.children) : [];
            }
            var eh = o(46640),
                ep = o(84807),
                eC = o(49176),
                ex = o(94037),
                eS = o.n(ex);
            let eb = (e) => {
                let { isSelected: t, onSelect: o, children: a, locationId: n, testId: l } = e,
                    s = (0, eh.D)(),
                    i = (0, ep.D)(),
                    d = (0, x.c)(() => {
                        (s({ actionType: c.ActionType.SearchItemSelected, userInteractionType: c.UserInteractionType.Tap }), o(n));
                    }),
                    _ = (0, x.c)((e) => {
                        (e.key === eC.v.ENTER || e.key === eC.v.SPACE) &&
                            (e.preventDefault(), s({ actionType: c.ActionType.SearchItemSelected, userInteractionType: c.UserInteractionType.Tap }), o(n));
                    });
                return (0, r.jsxs)('li', {
                    ref: i,
                    className: eS().item,
                    role: 'option',
                    'aria-selected': t,
                    tabIndex: 0,
                    onClick: d,
                    onKeyDown: _,
                    'data-test-id': null != l ? l : p.Xk.concerts.CONCERTS_LOCATION_DIALOG_LIST_ITEM,
                    children: [
                        (0, r.jsx)(ei.t, { className: eS().itemText, variant: 'span', size: 'l', weight: 'medium', children: a }),
                        t && (0, r.jsx)(el.t, { className: eS().checkIcon, variant: 'check', size: 'xs', 'aria-hidden': 'true' }),
                    ],
                });
            };
            var ef = o(92115),
                ev = o.n(ef);
            let eT = (0, n.PA)((e) => {
                let { showAutoDetect: t, isAutoDetect: o, filteredLocations: n, selectedLocationId: i, onSelectLocation: d, onSelectAutoDetect: _ } = e,
                    { formatMessage: h } = (0, l.A)(),
                    C = (0, a.useRef)(null);
                !(function (e, t = {}) {
                    let { navigationItemsSelector: o, activeAttributeName: r = 'aria-selected' } = t,
                        n = (0, a.useCallback)(
                            (t) => {
                                let r = em(e, o);
                                if (!r.length) return;
                                let a = t.target,
                                    n = r.indexOf(a);
                                if (-1 === n) return;
                                let [l] = r,
                                    s = r.at(-1),
                                    i = null;
                                switch (t.key) {
                                    case 'ArrowLeft':
                                    case 'ArrowUp':
                                        i = r[n - 1] || s;
                                        break;
                                    case 'ArrowRight':
                                    case 'ArrowDown':
                                        i = r[n + 1] || l;
                                        break;
                                    case 'Home':
                                        i = l;
                                        break;
                                    case 'End':
                                        i = s;
                                }
                                null !== i && (i.focus(), t.preventDefault());
                            },
                            [o, e],
                        );
                    ((0, a.useEffect)(() => {
                        let t = e.current;
                        return (t?.addEventListener('keydown', n), () => t?.removeEventListener('keydown', n));
                    }, [e, n]),
                        (0, a.useEffect)(() => {
                            em(e, o).forEach((e) => {
                                e.hasAttribute(r) && (e.tabIndex = 'true' === e.getAttribute(r) ? 0 : -1);
                            });
                        }));
                })(C, { navigationItemsSelector: '[role="option"]' });
                let x = n.length,
                    S = (0, ec.L)(() => {
                        let e = n.find((e) => e.id === i),
                            t = n.filter((e) => e.id !== i),
                            o = [];
                        return (e && o.push(e), o.push(...t), o);
                    });
                return (0, r.jsx)(u.F, {
                    blockType: c.EntityTypes.LocationList,
                    blockId: c.EntityTypes.LocationList,
                    blockPosX: 1,
                    blockPosY: 2,
                    objectsCount: x,
                    children: (0, r.jsxs)('ul', {
                        ref: C,
                        className: ev().root,
                        role: 'listbox',
                        'aria-label': h({ id: 'concerts.cities-list' }),
                        'data-test-id': p.Xk.concerts.CONCERTS_LOCATION_DIALOG_LIST,
                        children: [
                            t &&
                                (0, r.jsx)(m.B, {
                                    objectType: c.DomainObjectType.LocationAutoDetect,
                                    objectId: c.DomainObjectType.LocationAutoDetect,
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    children: (0, r.jsx)(eb, {
                                        isSelected: o,
                                        onSelect: _,
                                        testId: p.Xk.concerts.CONCERTS_LOCATION_DIALOG_NEARBY_ITEM,
                                        children: (0, r.jsx)(s.A, { id: 'concerts.concerts-nearby' }),
                                    }),
                                }),
                            S.map((e, o) =>
                                (0, r.jsx)(
                                    m.B,
                                    {
                                        objectType: c.DomainObjectType.Location,
                                        objectId: String(e.id),
                                        objectPosX: 1,
                                        objectPosY: t ? o + 2 : o + 1,
                                        children: (0, r.jsx)(eb, { isSelected: e.id === i, onSelect: d, locationId: e.id, children: e.name }),
                                    },
                                    e.id,
                                ),
                            ),
                        ],
                    }),
                });
            });
            var eA = o(21927),
                eg = o.n(eA);
            let eE = (0, n.PA)((e) => {
                let { onClose: t } = e,
                    { concerts: o } = (0, L.g)(),
                    { locationSelection: a } = o,
                    { filteredLocations: n, searchText: l, selectedLocationId: i, isAutoDetect: c } = a,
                    _ = !l.trim(),
                    u = _ || n.length > 0,
                    m = (0, x.c)((e) => {
                        void 0 !== e && (a.setSelectedLocation(e), t());
                    }),
                    h = (0, x.c)(() => {
                        (a.setSelectedLocation(null), t());
                    });
                (0, d.u)();
                let C = (0, ec.L)(() =>
                        (0, r.jsx)(eT, { showAutoDetect: _, isAutoDetect: c, filteredLocations: n, selectedLocationId: i, onSelectLocation: m, onSelectAutoDetect: h }),
                    ),
                    S = (0, ec.L)(() =>
                        (0, r.jsxs)('div', {
                            className: eg().emptyState,
                            'data-test-id': p.Xk.concerts.CONCERTS_LOCATION_DIALOG_EMPTY_STATE,
                            children: [
                                (0, r.jsx)(f.t, {
                                    className: eg().emptyStateTitle,
                                    variant: 'h3',
                                    weight: 'bold',
                                    size: 's',
                                    children: (0, r.jsx)(s.A, { id: 'concerts.nothing-found' }),
                                }),
                                (0, r.jsx)(ei.t, {
                                    className: eg().emptyStateSubtitle,
                                    variant: 'span',
                                    size: 'm',
                                    children: (0, r.jsx)(s.A, { id: 'concerts.try-different-query' }),
                                }),
                            ],
                        }),
                    );
                return (0, r.jsx)('div', { className: eg().root, children: u ? C : S });
            });
            var eL = o(71899),
                ej = o(3515),
                eO = o.n(ej);
            let eI = (e) => {
                    let { searchText: t, onChange: o, onReset: a } = e,
                        { formatMessage: n } = (0, l.A)(),
                        s = (0, ep.D)();
                    return (0, r.jsx)('div', {
                        ref: s,
                        className: eO().root,
                        children: (0, r.jsx)(eL.D, {
                            className: eO().searchInput,
                            placeholder: n({ id: 'concerts.find-city' }),
                            initialValue: t,
                            correctedValue: null,
                            onChange: o,
                            onResetClick: a,
                            resetButtonAriaLabel: n({ id: 'interface-actions.reset-search-input' }),
                            withResetButton: !1,
                            autoFocus: !0,
                            innerInputProps: { 'data-test-id': p.Xk.concerts.CONCERTS_LOCATION_DIALOG_SEARCH_INPUT },
                        }),
                    });
                },
                eN = (0, n.PA)((e) => {
                    let { isOpen: t, onClose: o } = e,
                        { formatMessage: n } = (0, l.A)(),
                        {
                            concerts: s,
                            settings: { isMobile: i },
                        } = (0, L.g)(),
                        { locationSelection: d } = s,
                        { searchText: _ } = d,
                        h = (0, x.c)((e) => {
                            d.setSearchText(e);
                        }),
                        C = (0, x.c)(() => {
                            d.resetSearchText();
                        }),
                        S = (0, x.c)((e) => {
                            e || o();
                        });
                    (0, a.useEffect)(() => {
                        t || d.resetSearchText();
                    }, [t, d]);
                    let b = (0, ec.L)(() =>
                            (0, r.jsx)(u.F, {
                                blockType: c.EntityTypes.Search,
                                blockId: c.EntityTypes.Search,
                                blockPosX: 1,
                                blockPosY: 1,
                                objectsCount: 1,
                                children: (0, r.jsx)(m.B, {
                                    objectType: c.DomainObjectType.SearchField,
                                    objectId: c.DomainObjectType.SearchField,
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    children: (0, r.jsx)(eI, { searchText: _, onChange: h, onReset: C }),
                                }),
                            }),
                        ),
                        f = (0, ec.L)(() => {
                            if (!i)
                                return (0, r.jsx)(en.t, {
                                    radius: 'round',
                                    color: 'secondary',
                                    size: 'xxs',
                                    icon: (0, r.jsx)(el.t, { variant: 'close', size: 'xxs' }),
                                    onClick: o,
                                    'aria-label': n({ id: 'interface-actions.close' }),
                                    className: eu().desktopCloseButton,
                                    'data-test-id': p.Xk.concerts.CONCERTS_LOCATION_DIALOG_CLOSE_BUTTON,
                                });
                        });
                    return (0, r.jsx)(ed.a, {
                        open: t,
                        onClose: o,
                        onOpenChange: S,
                        placement: i ? 'default' : 'center',
                        size: i ? 'fullscreen' : 'fitContent',
                        className: eu().root,
                        labelClose: n({ id: 'interface-actions.close' }),
                        closeButtonProps: { className: eu().closeButton },
                        closeButtonDataTestId: p.Xk.concerts.CONCERTS_LOCATION_DIALOG_CLOSE_BUTTON,
                        headerClassName: eu().header,
                        header: b,
                        customCloseButton: f,
                        isMobile: i,
                        enableSwipe: i,
                        overlayColor: i ? 'transparent' : 'full',
                        'data-test-id': p.Xk.concerts.CONCERTS_LOCATION_DIALOG_MODAL,
                        children: t && (0, r.jsx)(eE, { onClose: o }),
                    });
                });
            var ey = o(10799),
                ew = o.n(ey);
            let eR = (0, n.PA)((e) => {
                var t;
                let { className: o } = e,
                    { concerts: n } = (0, L.g)(),
                    { locationSelection: l } = n,
                    i = (0, ea.S)(),
                    [d, _] = (0, a.useState)(0),
                    u = (0, x.c)(() => {
                        (i({ to: c.AppScreen.ConcertLocationSelector }), _((e) => e + 1), l.modal.open());
                    });
                if (l.shouldShowShimmer) return (0, r.jsx)(es.W, { className: (0, k.$)(ew().root, ew().shimmer, o), isActive: !0, radius: 'xxxl' });
                let m = l.hasLocations,
                    C = null != (t = l.selectedLocationName) ? t : (0, r.jsx)(s.A, { id: 'concerts.nearby' });
                return (0, r.jsxs)(r.Fragment, {
                    children: [
                        (0, r.jsx)(en.t, {
                            className: (0, k.$)(ew().root, o, { [ew().root_disabled]: !m }),
                            variant: 'text',
                            size: 's',
                            icon: (0, r.jsx)(el.t, { variant: 'arrowDown', size: 'xxxs' }),
                            iconPosition: 'right',
                            iconClassName: ew().icon,
                            withRipple: !1,
                            'aria-live': 'polite',
                            'aria-haspopup': 'dialog',
                            'aria-expanded': l.modal.isOpened,
                            disabled: !m,
                            onClick: u,
                            'data-test-id': p.Xk.concerts.CONCERTS_LOCATION_SELECTOR_BUTTON,
                            children: (0, r.jsx)(ei.t, {
                                className: ew().text,
                                variant: 'span',
                                type: 'controls',
                                size: 'l',
                                weight: 'medium',
                                lineClamp: 1,
                                children: C,
                            }),
                        }),
                        m &&
                            (0, r.jsx)(
                                h.a,
                                {
                                    shouldTrackIncomingDeeplink: !1,
                                    pageId: c.AppScreen.ConcertLocationSelector,
                                    pageIdForFrom: Y.b.CONCERT_LOCATION_SELECTOR,
                                    mainObjectId: Y.b.CONCERT_LOCATION_SELECTOR,
                                    mainObjectType: c.DomainObjectType.Location,
                                    pageStyle: c.PageStyles.Fullscreen,
                                    pagePlacement: c.PagePlacements.Fullscreen,
                                    children: (0, r.jsx)(eN, { isOpen: l.modal.isOpened, onClose: l.modal.close }),
                                },
                                d,
                            ),
                    ],
                });
            });
            var ek = o(36139),
                eD = o.n(ek);
            let eM = (0, n.PA)(() => {
                    var e, t, o, n, h, v, T, A, g;
                    let { formatMessage: E } = (0, l.A)(),
                        { setContentScrollRef: j, contentScrollRef: O } = (0, Z.g)(),
                        { concerts: I, experiments: w, user: R } = (0, L.g)(),
                        [k, D] = (0, S.d)();
                    (0, d.u)();
                    let M = null != (v = null == (e = I.landing.meta) ? void 0 : e.selectedTabIndex) ? v : 0,
                        P = null != (T = null == (o = I.landing.tabs.data) || null == (t = o[M]) ? void 0 : t.blocks.length) ? T : 0;
                    (w.checkExperiment(y.z.WebNextConcertsTab, 'on') || (0, i.notFound)(),
                        R.hasPlus || (0, i.redirect)(q.Z.main.href),
                        (0, a.useEffect)(
                            () => () => {
                                I.resetPageData();
                            },
                            [I],
                        ),
                        I.isLocationSelectionExperimentEnabled && I.locationSelection.isNeededToLoad && (0, a.use)(I.locationSelection.getLocations()),
                        (0, $.J)(I.landing.isResolved),
                        (() => {
                            let e = (0, a.useRef)(1),
                                { concerts: t } = (0, L.g)(),
                                { notify: o } = (0, eo.l)(),
                                { formatMessage: n } = (0, l.A)();
                            (0, a.useEffect)(() => {
                                e && (t.isRejected && o((0, r.jsx)(er.h, { error: n({ id: 'concerts.feed-error' }) }), { containerId: et.u.ERROR }), e.current--);
                            }, [t.isRejected, n, o]);
                        })());
                    let z = (0, x.c)(() => {
                        if (I.landing.isLoaded) return I.landing.getSkeleton({ id: C.p.CONCERTS }, { preloadBlocksCount: 2, withWizardRefresh: !0 });
                    });
                    return (I.landing.isNeededToLoad && (0, a.use)(I.landing.getSkeleton({ id: C.p.CONCERTS }, { preloadBlocksCount: 2, withWizardRefresh: !0 })),
                    I.landing.isRejected)
                        ? (0, r.jsx)(H.SomethingWentWrong, {})
                        : (0, r.jsxs)(r.Fragment, {
                              children: [
                                  (0, r.jsxs)(U.h, {
                                      scrollElement: O,
                                      outerTitle: E({ id: 'entity-names.concerts' }),
                                      headerElement: k,
                                      children: [
                                          (0, r.jsx)(ee.Y, { variant: ee.V.TEXT, showControls: !1 }),
                                          (0, r.jsxs)(b.N, {
                                              ref: j,
                                              className: eD().root,
                                              containerClassName: eD().container,
                                              'data-test-id': p.Xk.concerts.CONCERTS_PAGE,
                                              children: [
                                                  (0, r.jsxs)('div', {
                                                      className: eD().pageHeader,
                                                      ref: D,
                                                      children: [
                                                          (0, r.jsx)(f.t, {
                                                              variant: 'h1',
                                                              weight: 'bold',
                                                              size: 'xl',
                                                              className: eD().pageTitle,
                                                              'data-test-id': p.Xk.concerts.CONCERTS_PAGE_TITLE,
                                                              children: (0, r.jsx)(s.A, { id: 'entity-names.concerts' }),
                                                          }),
                                                          I.isLocationSelectionExperimentEnabled &&
                                                              (0, r.jsx)(_.h, {
                                                                  tabId: '',
                                                                  tabPos: 0,
                                                                  isTabSelectedByDefault: !1,
                                                                  children: (0, r.jsx)(u.F, {
                                                                      blockId: c.EntityTypes.ConcertTabHeader,
                                                                      blockType: c.EntityTypes.ConcertTabHeader,
                                                                      blockPosX: 1,
                                                                      blockPosY: 1,
                                                                      objectsCount: 1,
                                                                      children: (0, r.jsx)(m.B, {
                                                                          objectType: c.DomainObjectType.Location,
                                                                          objectId: c.DomainObjectType.Location,
                                                                          objectPosX: 1,
                                                                          objectPosY: 1,
                                                                          children: (0, r.jsx)(eR, { className: eD().locationSelector }),
                                                                      }),
                                                                  }),
                                                              }),
                                                      ],
                                                  }),
                                                  (0, r.jsx)(_.h, {
                                                      tabId: '',
                                                      tabPos: 0,
                                                      isTabSelectedByDefault: !1,
                                                      children: (0, r.jsx)(u.F, {
                                                          blockId: c.EntityTypes.ConcertTabHeader,
                                                          blockType: c.EntityTypes.ConcertTabHeader,
                                                          blockPosX: 1,
                                                          blockPosY: 1,
                                                          objectsCount: null != (A = null == (n = I.topConcerts) ? void 0 : n.length) ? A : 0,
                                                          children: (0, r.jsx)(G, {}),
                                                      }),
                                                  }),
                                                  (0, r.jsx)(V.E, { landing: I.landing, errorComponent: (0, r.jsx)(H.SomethingWentWrong, { withBackwardControl: !1 }) }),
                                                  (0, r.jsx)(_.h, {
                                                      tabId: '',
                                                      tabPos: 0,
                                                      isTabSelectedByDefault: !1,
                                                      children: (0, r.jsx)(u.F, {
                                                          blockId: c.EntityTypes.ConcertTabFeed,
                                                          blockType: c.EntityTypes.ConcertTabFeed,
                                                          blockPosX: 1,
                                                          blockPosY: P + 2,
                                                          objectsCount: null != (g = null == (h = I.feedConcerts) ? void 0 : h.length) ? g : 0,
                                                          children: (0, r.jsx)(N, {}),
                                                      }),
                                                  }),
                                                  (0, r.jsx)(Q.A, { children: (0, r.jsx)(J.w, { className: eD().footer }) }),
                                              ],
                                          }),
                                      ],
                                  }),
                                  (0, r.jsx)(X.D, {}),
                                  (0, r.jsx)(K.p, { onFinishSuccess: z }),
                              ],
                          });
                }),
                eP = () =>
                    (0, r.jsx)(h.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: c.AppScreen.ConcertsLandingScreen,
                        pageIdForFrom: Y.b.CONCERTS,
                        children: (0, r.jsx)(eM, {}),
                    });
            var ez = o(87396);
            let eF = () => (0, r.jsx)(ez.MainSuspenseLoader, { style: { position: 'absolute', background: 'var(--ym-background-color-primary-enabled-content)' } }),
                eB = () => (0, r.jsx)(a.Suspense, { fallback: (0, r.jsx)(eF, {}), children: (0, r.jsx)(eP, {}) });
        },
        87396: (e, t, o) => {
            'use strict';
            o.d(t, { MainSuspenseLoader: () => s });
            var r = o(88800),
                a = o(19696),
                n = o(60932),
                l = o.n(n);
            let s = (e) => {
                let { style: t } = e,
                    o = {
                        display: 'flex',
                        position: 'fixed',
                        insetBlockStart: 0,
                        insetInlineEnd: 0,
                        insetBlockEnd: 0,
                        insetInlineStart: 0,
                        zIndex: 'var(--ym-z-index-loader)',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden',
                        background: 'var(--ym-background-color-primary-enabled-basic)',
                        ...t,
                    };
                return (0, r.jsx)('div', {
                    style: o,
                    children: (0, r.jsx)(a.t, {
                        variant: 'musicLogo',
                        style: { width: '100%', maxWidth: '100px', color: 'var(--ym-logo-color-primary-variant)' },
                        className: l().icon,
                    }),
                });
            };
        },
        89882: (e, t, o) => {
            'use strict';
            var r;
            (o.d(t, { H: () => r }),
                (function (e) {
                    ((e.LIKED_WAVE = 'liked_wave_item'), (e.WAVE_ROOM = 'wave_room_item'));
                })(r || (r = {})));
        },
        92115: (e) => {
            e.exports = { root: 'LocationDialogList_root__BjLJb' };
        },
        94037: (e) => {
            e.exports = {
                item: 'LocationDialogListItem_item__a0z5H',
                itemText: 'LocationDialogListItem_itemText__t5XG5',
                checkIcon: 'LocationDialogListItem_checkIcon__AfJMx',
            };
        },
        96329: (e) => {
            e.exports = {
                root: 'LocationDialog_root__mAfDO',
                closeButton: 'LocationDialog_closeButton__gecsT',
                desktopCloseButton: 'LocationDialog_desktopCloseButton__jzdnV',
                header: 'LocationDialog_header__Se7S8',
            };
        },
        99150: (e, t, o) => {
            'use strict';
            var r;
            (o.d(t, { R: () => r }),
                (function (e) {
                    ((e.RADIAL = 'RADIAL'), (e.STACK = 'STACK'));
                })(r || (r = {})));
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 5395, 3089, 5767, 3418, 692, 4316, 5926, 3776, 1191, 4119, 7074, 5389, 2211, 4604, 7859, 9609, 3377, 1138, 893, 6252, 3076, 727, 2632, 6706, 4771,
                4487, 4454, 3075, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 3098, 1924, 9638, 577, 1223, 3881, 7026, 5200, 1424, 3317, 5847, 2591, 3291, 79,
                467, 3563, 9110, 6820, 6542, 6939, 1401, 5772, 763, 2670, 7358,
            ],
            () => e((e.s = 49408)),
        ),
            (_N_E = e.O()));
    },
]);

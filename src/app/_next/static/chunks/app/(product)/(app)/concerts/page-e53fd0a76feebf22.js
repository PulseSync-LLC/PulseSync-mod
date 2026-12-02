(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9940],
    {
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
            o.d(t, { p: () => V });
            var r = o(88800),
                a = o(65724),
                n = o(84961),
                i = o(53548),
                l = o(50987),
                s = o(74648),
                c = o(17392),
                d = o(50408),
                u = o(96817),
                _ = o(11372),
                m = o(98225),
                h = o(29504),
                p = o(32353),
                C = o(29595),
                x = o(74965),
                b = o(51318),
                g = o(17071),
                S = o(38860),
                T = o(72288),
                j = o(27506),
                v = o(97956),
                L = o(74773),
                E = o(66943),
                A = o(94058),
                f = o(37770),
                I = o(87366),
                O = o(76099),
                N = o(79418),
                y = o(45149),
                R = o(29832),
                w = o(52300),
                D = o(7555),
                k = o(81877),
                M = o(60978),
                P = o(5818),
                z = o.n(P);
            let F = (0, n.PA)((e) => {
                let { className: t, artist: o } = e,
                    n = (0, y.D)(),
                    {
                        wizard: { toggleArtistLike: l, isArtistLiked: s },
                    } = (0, T.g)(),
                    { id: d, name: _, coverUri: m } = o,
                    p = (0, i.useCallback)(() => {
                        l(d);
                    }, [l, d]),
                    C = s(d),
                    x = (0, i.useMemo)(
                        () =>
                            (0, r.jsx)(D.t, {
                                className: z().cover,
                                radius: 'round',
                                'data-test-id': c.e8.wizard.ARTIST_CARD,
                                children: (0, r.jsxs)(u.$, {
                                    radius: 'round',
                                    className: z().coverBlock,
                                    variant: 'default',
                                    onClick: p,
                                    withRipple: !1,
                                    withHover: !1,
                                    'aria-pressed': C,
                                    'aria-label': _,
                                    'data-test-id': c.e8.wizard.ARTIST_CARD_BUTTON,
                                    children: [
                                        (0, r.jsx)(k.B, { className: z().image, src: m || M.A.src, fit: 'cover', alt: _, withAvatarReplace: !!m, 'aria-hidden': !0 }),
                                        (0, r.jsx)('div', {
                                            className: (0, a.$)(z().like),
                                            children: (0, r.jsx)(w.I, { variant: 'likedVariant', size: 's', className: z().icon }),
                                        }),
                                    ],
                                }),
                            }),
                        [C, m, _, p],
                    );
                return (0, r.jsx)(R.MN, {
                    ref: n,
                    className: (0, a.$)(z().root, { [z().root_selected]: C }, t),
                    textPosition: 'center',
                    title: (0, r.jsx)(h.HL, {
                        'aria-hidden': !0,
                        className: z().name,
                        variant: 'div',
                        type: 'entity',
                        size: 'l',
                        weight: 'medium',
                        lineClamp: 2,
                        'data-test-id': c.e8.wizard.ARTIST_CARD_NAME,
                        children: _,
                    }),
                    view: x,
                    'data-test-id': c.Kq.artist.ARTIST_ITEM,
                });
            });
            var W = o(63442),
                G = o.n(W);
            let B = { [p.u.Desktop]: { start: 40, end: 40 }, [p.u.Mobile]: { start: 40, end: 40 } },
                V = (0, n.PA)((e) => {
                    let { onFinishSuccess: t } = e,
                        { formatMessage: o } = (0, l.A)(),
                        {
                            wizard: n,
                            settings: { isMobile: p, isWindowsApplication: y, isLinuxApplication: R },
                            experiments: w,
                            user: D,
                        } = (0, T.g)(),
                        { notify: k } = (0, x.l)(),
                        M = (0, S.z)(),
                        [P, z] = (0, d.d)(),
                        W = (0, i.useRef)(!1),
                        V = w.checkExperiment(v.z.WebNextWizard3, 'on'),
                        H = (0, m.zb)(0),
                        U = (0, i.useMemo)(
                            () => (e) => {
                                var t;
                                if (!H.onTabChange || e === H.value) return;
                                H.onTabChange(e);
                                let o = null == (t = n.genres[e]) ? void 0 : t.id;
                                (n.setFilter(o), null == P || P.scrollTo({ top: 0 }));
                            },
                            [n, H, P],
                        ),
                        X = (0, i.useMemo)(() => {
                            switch (n.remainingLikesToFinish) {
                                case 0:
                                    return o({ id: 'wizard.button-done' });
                                case 1:
                                    return o({ id: 'wizard.button-one-more' });
                                default:
                                    return 0 === n.selectedArtistsQuantity ? o({ id: 'wizard.button-tune' }) : o({ id: 'wizard.button-little-more' });
                            }
                        }, [n.remainingLikesToFinish, n.selectedArtistsQuantity, o]),
                        Y = (0, i.useMemo)(
                            () =>
                                (0, r.jsx)(O.wI, {
                                    className: G().tabCarousel,
                                    ...H,
                                    onTabChange: U,
                                    isShimmerVisible: n.loadingState === L.G.PENDING,
                                    shimmer: (0, r.jsx)(O.zr, { isActive: !0, className: G().tabCarousel, count: p ? 2 : 3 }),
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
                            [n.genres, H, U, n.loadingState, p],
                        ),
                        K = (0, i.useCallback)(() => {
                            n.loadArtists(60);
                        }, [n]);
                    (0, i.useEffect)(() => {
                        n.filter && K();
                    }, [n.filter, K]);
                    let Z = (0, i.useCallback)(async () => {
                        (await n.loadGenres(), K());
                    }, [n, K]);
                    ((0, i.useEffect)(() => {
                        n.modal.isOpened && Z();
                    }, [n, n.modal.isOpened, Z]),
                        (0, i.useEffect)(() => {
                            n.loadingState === L.G.REJECT &&
                                (n.modal.close(), k((0, r.jsx)(E.h, { error: o({ id: 'error-messages.error-load-wizard' }) }), { containerId: C.u.ERROR }));
                        }, [n, n.loadGenres, n.loadingState, o, k]));
                    let $ = (0, i.useMemo)(
                            () =>
                                (0, r.jsx)(h.DZ, {
                                    className: G().title,
                                    weight: 'bold',
                                    variant: 'h1',
                                    size: 'l',
                                    'data-test-id': c.e8.wizard.WIZARD_MODAL_TITLE,
                                    children: (0, r.jsx)(s.A, { id: 'wizard.modal-title' }),
                                }),
                            [],
                        ),
                        q = (0, i.useCallback)(async () => {
                            if (!W.current) {
                                W.current = !0;
                                try {
                                    ((await n.finish()) === j.F.OK && (await D.getSettings(), await (null == t ? void 0 : t())), n.modal.close());
                                } finally {
                                    W.current = !1;
                                }
                            }
                        }, [t, D, n]);
                    return (
                        (0, i.useEffect)(
                            () => (
                                null == M ||
                                    M.addShortcutsListener(g.M.MAIN, b.l.CLOSE, () => {
                                        n.modal.isOpened && q();
                                    }),
                                () => {
                                    null == M || M.removeShortcutsListener(g.M.MAIN, b.l.CLOSE);
                                }
                            ),
                            [q, n.modal.isOpened, M],
                        ),
                        (0, r.jsxs)(_.a, {
                            className: (0, a.$)(G().root, { [G().root_withCustomControls]: y || R }),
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
                            header: p && $,
                            escapeKey: !1,
                            children: [
                                (0, r.jsxs)('div', {
                                    className: G().wrapper,
                                    children: [
                                        !p && $,
                                        (0, r.jsx)(h.HL, {
                                            className: G().text,
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'normal',
                                            'data-test-id': c.e8.wizard.WIZARD_MODAL_TEXT,
                                            children: (0, r.jsx)(s.A, { id: 'wizard.modal-text' }),
                                        }),
                                        V &&
                                            (0, r.jsx)('div', {
                                                className: G().progress,
                                                children: (0, r.jsx)(h.HL, {
                                                    variant: 'div',
                                                    size: 'm',
                                                    weight: 'normal',
                                                    lineClamp: 2,
                                                    'data-test-id': c.e8.wizard.WIZARD_MODAL_PROGRESS_TEXT,
                                                    children: n.progressText,
                                                }),
                                            }),
                                        (0, r.jsx)(u.$, {
                                            className: (0, a.$)(G().button, { [G().button_withProgress]: V }),
                                            size: p ? 'm' : 'l',
                                            iconPosition: 'right',
                                            radius: 'xxxl',
                                            color: 'primary',
                                            onClick: q,
                                            disabled: !n.canFinish,
                                            'data-test-id': c.e8.wizard.WIZARD_MODAL_BUTTON,
                                            children: (0, r.jsx)(h.HL, { variant: 'div', size: 'm', weight: 'medium', children: X }),
                                        }),
                                    ],
                                }),
                                (0, r.jsxs)('div', {
                                    className: G().mainContainer,
                                    children: [
                                        (0, r.jsx)(A.F, { className: G().carousel, carouselElement: Y, scrollPadding: B }),
                                        (0, r.jsx)(N.$, {
                                            withFooter: !1,
                                            className: (0, a.$)(G().scrollContainer, G().important),
                                            itemContentCallback: (e) => {
                                                let t = n.artistsByGenre[e];
                                                if (!t) {
                                                    let e = o({ id: 'loading-messages.entity-is-loading' }, { entityName: o({ id: 'entity-names.artist' }) });
                                                    return (0, r.jsx)(f.V, { 'aria-label': e, round: !0, centered: !0 });
                                                }
                                                return (0, r.jsx)(F, { artist: t }, t.id);
                                            },
                                            data: n.artistsByGenre,
                                            endReached: K,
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
        21313: (e, t, o) => {
            Promise.resolve().then(o.bind(o, 72865));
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
        47969: (e, t, o) => {
            'use strict';
            o.d(t, { L: () => c });
            var r = o(35802),
                a = o(79070),
                n = o(61013),
                i = o(53548);
            let l = (e) => {
                let { minColumnWidth: t, maxColumnWidth: o, containerWidth: r, totalCount: a, columnGap: n, minColumnCount: i, maxColumnCount: l } = e,
                    s = Math.max(1, Math.floor((r + n) / (t + n))),
                    c = Math.max(i, Math.floor((r + n) / ((o + t) * 0.5 + n)));
                for (let e = i; e <= s; e++) {
                    let a = (r - (e - 1) * n) / e;
                    if (a >= t && a <= o) {
                        c = e;
                        break;
                    }
                }
                return { rowCount: Math.ceil(a / (c = l ? Math.min(c, l) : c)), columnCount: c };
            };
            var s = o(10270);
            let c = (e) => {
                let {
                        count: t,
                        getEstimateRowSize: o,
                        rowGap: c,
                        columnGap: d,
                        minColumnWidth: u,
                        maxColumnWidth: _,
                        minColumnCount: m,
                        maxColumnCount: h,
                        containerRef: p,
                    } = e,
                    { rowCount: C, columnCount: x } = ((e) => {
                        let { containerRef: t, minColumnCount: o, maxColumnWidth: r, minColumnWidth: a, totalCount: s, columnGap: c, maxColumnCount: d } = e,
                            [u, _] = (0, i.useState)({ rowCount: 0, columnCount: 0 }),
                            m = (0, i.useRef)(null),
                            h = (0, i.useMemo)(
                                () =>
                                    (0, n.A)(
                                        (e) => {
                                            _(
                                                l({
                                                    minColumnWidth: a,
                                                    maxColumnWidth: r,
                                                    containerWidth: e.contentRect.width,
                                                    totalCount: s,
                                                    columnGap: c,
                                                    minColumnCount: o,
                                                    maxColumnCount: d,
                                                }),
                                            );
                                        },
                                        100,
                                        { trailing: !0 },
                                    ),
                                [c, d, r, o, a, s],
                            );
                        return (
                            (0, i.useLayoutEffect)(
                                () => (
                                    m.current && m.current.disconnect(),
                                    (m.current = new ResizeObserver((e) => {
                                        e.forEach(h);
                                    })),
                                    t &&
                                        (_(
                                            l({
                                                minColumnWidth: a,
                                                maxColumnWidth: r,
                                                containerWidth: t.getBoundingClientRect().width,
                                                totalCount: s,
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
                                [c, t, h, d, r, o, a, s],
                            ),
                            u
                        );
                    })({ totalCount: t, columnGap: null != d ? d : 0, minColumnCount: m, maxColumnWidth: _, minColumnWidth: u, maxColumnCount: h, containerRef: p }),
                    { virtualizer: b, resizeObserver: g } = (0, s.r)({ count: C, getEstimateSize: o, gap: c, containerRef: p, useVirtualizerMeasurement: !1 }),
                    S = (0, r.A)(
                        Array.from({ length: t }, (e, t) => t),
                        x,
                    ),
                    T = (0, a.L)(() => {
                        var e, t;
                        if (!b.range) return null;
                        let o = null == (e = S[b.range.startIndex]) ? void 0 : e.at(0),
                            r = null == (t = S[b.range.endIndex]) ? void 0 : t.at(-1);
                        return void 0 !== o && void 0 !== r ? { startIndex: o, endIndex: r } : null;
                    });
                return { virtualizer: b, rowResizeObserver: g, indices: S, columnCount: x, visibleRange: T };
            };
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
                i = o(53548),
                l = o(51516),
                s = o.n(l);
            let c = (0, n.PA)((e) => {
                let { indices: t, virtualItem: o, renderItemByIndex: n, columnClassName: l, className: c, resizeObserver: d, scrollMargin: u } = e,
                    _ = (0, i.useRef)(null),
                    m = t[o.index],
                    h = { '--virtual-grid-row-vertical-offset': ''.concat(o.start - u, 'px') };
                return (
                    (0, i.useEffect)(() => {
                        let e = _.current;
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
                        ref: _,
                        style: h,
                        className: (0, a.$)(s().root, c),
                        children: null == m ? void 0 : m.map((e, t) => (0, r.jsx)('div', { className: l, children: n(e, o.index, t) }, ''.concat(o.key, '_').concat(e))),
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
        72367: (e) => {
            e.exports = { concertCard: 'TopConcerts_concertCard__h86wP' };
        },
        72865: (e, t, o) => {
            'use strict';
            (o.r(t), o.d(t, { default: () => eB }));
            var r = o(88800),
                a = o(53548),
                n = o.t(a, 2),
                i = o(84961),
                l = o(50987),
                s = o(74648),
                c = o(58390),
                d = o(7356),
                u = o(15816),
                _ = o(97882),
                m = o(19996),
                h = o(23248),
                p = o(65338),
                C = o(17392),
                x = o(46312),
                b = o(29993),
                g = o(50408),
                S = o(66719),
                T = o(29504),
                j = o(19548),
                v = o(47969),
                L = o(53360),
                E = o(38371),
                A = o(36930),
                f = o(72288),
                I = o(18486),
                O = o(55778),
                N = o.n(O);
            let y = (0, i.PA)(() => {
                let e = (0, a.useId)(),
                    { concerts: t } = (0, f.g)(),
                    { formatMessage: o } = (0, l.A)(),
                    [n, i] = (0, g.d)();
                (0, j.W)({ enabled: t.isResolved });
                let s = (0, b.c)(() => {
                        var e;
                        return !t.isShimmerVisible && (null == (e = t.feedConcerts) ? void 0 : e.length) ? t.feedConcerts.length : 50;
                    }),
                    {
                        virtualizer: c,
                        rowResizeObserver: u,
                        columnCount: _,
                        indices: m,
                    } = (0, v.L)({
                        count: s(),
                        rowGap: 32,
                        columnGap: 16,
                        getEstimateRowSize: () => 371,
                        minColumnCount: 2,
                        minColumnWidth: 170,
                        maxColumnWidth: 227,
                        containerRef: n,
                    }),
                    p = { '--feed-concerts-height': ''.concat(c.getTotalSize(), 'px'), '--feed-concerts-column-count': _ },
                    x = (0, a.useCallback)(
                        (e) => {
                            var o;
                            let a = null == (o = t.feedConcerts) ? void 0 : o[e];
                            return !a || t.isShimmerVisible
                                ? (0, r.jsx)(A.L, { isActive: t.isShimmerActive })
                                : (0, r.jsx)(h.B, {
                                      objectType: d.DomainObjectType.Concert,
                                      objectId: a.id,
                                      objectPosX: (e % _) + 1,
                                      objectPosY: Math.floor(e / _) + 1,
                                      children: (0, r.jsx)(E.Q, { concert: a }),
                                  });
                        },
                        [_, t.feedConcerts, t.isShimmerActive, t.isShimmerVisible],
                    );
                return (0, r.jsxs)('div', {
                    className: N().root,
                    'data-test-id': C.e8.concerts.CONCERTS_FEED,
                    children: [
                        (0, r.jsx)(I.T, { className: N().header, labeledForId: e, title: o({ id: 'concerts.all-concerts' }), headingVariant: 'h2' }),
                        (0, r.jsx)('div', {
                            'aria-labelledby': e,
                            ref: i,
                            style: p,
                            className: N().container,
                            children: c
                                .getVirtualItems()
                                .map((e) =>
                                    (0, r.jsx)(
                                        L.U,
                                        {
                                            className: N().row,
                                            columnClassName: N().column,
                                            virtualItem: e,
                                            resizeObserver: u,
                                            indices: m,
                                            renderItemByIndex: x,
                                            scrollMargin: c.options.scrollMargin,
                                        },
                                        e.key,
                                    ),
                                ),
                        }),
                    ],
                });
            });
            var R = o(97956),
                w = o(72367),
                D = o.n(w),
                k = o(65724),
                M = o(53323),
                P = o(31764),
                z = o(26570),
                F = o.n(z);
            let W = (e) => {
                    let { children: t } = e,
                        o = (0, a.useId)(),
                        n = (0, a.useRef)(null),
                        { formatMessage: i } = (0, l.A)();
                    return (0, r.jsxs)('div', {
                        className: F().root,
                        'data-test-id': C.e8.concerts.CONCERTS_TOP,
                        children: [
                            (0, r.jsx)(I.T, {
                                className: F().header,
                                labeledForId: o,
                                title: i({ id: 'concerts.top-for-you' }),
                                controls: (0, r.jsx)(P.X, { className: F().controls, carouselRef: n }),
                                headingVariant: 'h2',
                            }),
                            (0, r.jsx)(M.F, { className: F().carousel, ref: n, itemClassName: (0, k.$)(F().item, F().important), 'aria-labelledby': o, children: t }),
                        ],
                    });
                },
                G = (e) => Array.from({ length: 10 }, (t, o) => (0, r.jsx)(A.L, { isActive: e, withPriceButton: !0 }, o)),
                B = (0, i.PA)(() => {
                    let { concerts: e, experiments: t } = (0, f.g)();
                    (0, j.W)({ enabled: e.isResolved });
                    let o = t.checkExperiment(R.z.WebNextConcertsIdentityEventType, 'on'),
                        n = (0, a.useMemo)(() => {
                            var t;
                            return (null == (t = e.topConcerts) ? void 0 : t.length) && !e.isShimmerVisible
                                ? e.topConcerts.map((e, t) =>
                                      (0, r.jsx)(
                                          h.B,
                                          {
                                              objectType: d.DomainObjectType.Concert,
                                              objectId: e.id,
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, r.jsx)('div', {
                                                  className: D().concertCard,
                                                  children: (0, r.jsx)(E.Q, { withMask: o, withPriceButton: !0, withInlineMeta: !0, concert: e }),
                                              }),
                                          },
                                          e.getKey(t),
                                      ),
                                  )
                                : G(e.isShimmerActive);
                        }, [e.isShimmerActive, e.isShimmerVisible, e.topConcerts, o]);
                    return (e.isNeededToLoad && (0, a.use)(e.getData()), (0, r.jsx)(W, { children: n }));
                }),
                V = () => (0, r.jsx)(a.Suspense, { fallback: (0, r.jsx)(W, { children: G(!0) }), children: (0, r.jsx)(B, {}) });
            var H = o(25772),
                U = o(99279),
                X = o(20129),
                Y = o(69630),
                K = o(98427),
                Z = o(44230),
                $ = o(37670),
                q = o(4370),
                J = o(86790),
                Q = o(60266),
                ee = o(93317),
                et = o(29595),
                eo = o(74965),
                er = o(66943),
                ea = o(67618),
                en = o(96817),
                ei = o(52300),
                el = o(19994),
                es = o(79070),
                ec = o(11372),
                ed = o(96329),
                eu = o.n(ed),
                e_ = {
                    810: (e) => {
                        e.exports = n;
                    },
                },
                em = {},
                eh = {};
            ((() => {
                (Object.defineProperty(eh, '__esModule', { value: !0 }), (eh.useKeyboardNavigation = void 0));
                let e = (function e(t) {
                    var o = em[t];
                    if (void 0 !== o) return o.exports;
                    var r = (em[t] = { exports: {} });
                    return (e_[t](r, r.exports, e), r.exports);
                })(810);
                function t(e, t) {
                    return e.current ? Array.from(t ? e.current.querySelectorAll(t) : e.current.children) : [];
                }
                eh.useKeyboardNavigation = function (o) {
                    let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                        { navigationItemsSelector: a, activeAttributeName: n = 'aria-selected' } = r,
                        i = (0, e.useCallback)(
                            (e) => {
                                let r = t(o, a);
                                if (!r.length) return;
                                let n = e.target,
                                    i = r.indexOf(n);
                                if (-1 === i) return;
                                let [l] = r,
                                    s = r.at(-1),
                                    c = null;
                                switch (e.key) {
                                    case 'ArrowLeft':
                                    case 'ArrowUp':
                                        c = r[i - 1] || s;
                                        break;
                                    case 'ArrowRight':
                                    case 'ArrowDown':
                                        c = r[i + 1] || l;
                                        break;
                                    case 'Home':
                                        c = l;
                                        break;
                                    case 'End':
                                        c = s;
                                }
                                null !== c && (c.focus(), e.preventDefault());
                            },
                            [a, o],
                        );
                    ((0, e.useEffect)(() => {
                        let e = o.current;
                        return (null == e || e.addEventListener('keydown', i), () => (null == e ? void 0 : e.removeEventListener('keydown', i)));
                    }, [o, i]),
                        (0, e.useEffect)(() => {
                            t(o, a).forEach((e) => {
                                e.hasAttribute(n) && ('true' === e.getAttribute(n) ? (e.tabIndex = 0) : (e.tabIndex = -1));
                            });
                        }));
                };
            })(),
                eh.__esModule);
            var ep = eh.useKeyboardNavigation,
                eC = o(94854),
                ex = o(45149),
                eb = o(49176),
                eg = o(94037),
                eS = o.n(eg);
            let eT = (e) => {
                let { isSelected: t, onSelect: o, children: a, locationId: n, testId: i } = e,
                    l = (0, eC.D)(),
                    s = (0, ex.D)(),
                    c = (0, b.c)(() => {
                        (l({ actionType: d.ActionType.SearchItemSelected, userInteractionType: d.UserInteractionType.Tap }), o(n));
                    }),
                    u = (0, b.c)((e) => {
                        (e.key === eb.v.ENTER || e.key === eb.v.SPACE) &&
                            (e.preventDefault(), l({ actionType: d.ActionType.SearchItemSelected, userInteractionType: d.UserInteractionType.Tap }), o(n));
                    });
                return (0, r.jsxs)('li', {
                    ref: s,
                    className: eS().item,
                    role: 'option',
                    'aria-selected': t,
                    tabIndex: 0,
                    onClick: c,
                    onKeyDown: u,
                    'data-test-id': null != i ? i : C.Xk.concerts.CONCERTS_LOCATION_DIALOG_LIST_ITEM,
                    children: [
                        (0, r.jsx)(T.HL, { className: eS().itemText, variant: 'span', size: 'l', weight: 'medium', children: a }),
                        t && (0, r.jsx)(ei.I, { className: eS().checkIcon, variant: 'check', size: 'xs', 'aria-hidden': 'true' }),
                    ],
                });
            };
            var ej = o(92115),
                ev = o.n(ej);
            let eL = (0, i.PA)((e) => {
                let { showAutoDetect: t, isAutoDetect: o, filteredLocations: n, selectedLocationId: i, onSelectLocation: c, onSelectAutoDetect: u } = e,
                    { formatMessage: _ } = (0, l.A)(),
                    p = (0, a.useRef)(null);
                ep(p, { navigationItemsSelector: '[role="option"]' });
                let x = n.length,
                    b = (0, es.L)(() => {
                        let e = n.find((e) => e.id === i),
                            t = n.filter((e) => e.id !== i),
                            o = [];
                        return (e && o.push(e), o.push(...t), o);
                    });
                return (0, r.jsx)(m.F, {
                    blockType: d.EntityTypes.LocationList,
                    blockId: d.EntityTypes.LocationList,
                    blockPosX: 1,
                    blockPosY: 2,
                    objectsCount: x,
                    children: (0, r.jsxs)('ul', {
                        ref: p,
                        className: ev().root,
                        role: 'listbox',
                        'aria-label': _({ id: 'concerts.cities-list' }),
                        'data-test-id': C.Xk.concerts.CONCERTS_LOCATION_DIALOG_LIST,
                        children: [
                            t &&
                                (0, r.jsx)(h.B, {
                                    objectType: d.DomainObjectType.LocationAutoDetect,
                                    objectId: d.DomainObjectType.LocationAutoDetect,
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    children: (0, r.jsx)(eT, {
                                        isSelected: o,
                                        onSelect: u,
                                        testId: C.Xk.concerts.CONCERTS_LOCATION_DIALOG_NEARBY_ITEM,
                                        children: (0, r.jsx)(s.A, { id: 'concerts.concerts-nearby' }),
                                    }),
                                }),
                            b.map((e, o) =>
                                (0, r.jsx)(
                                    h.B,
                                    {
                                        objectType: d.DomainObjectType.Location,
                                        objectId: String(e.id),
                                        objectPosX: 1,
                                        objectPosY: t ? o + 2 : o + 1,
                                        children: (0, r.jsx)(eT, { isSelected: e.id === i, onSelect: c, locationId: e.id, children: e.name }),
                                    },
                                    e.id,
                                ),
                            ),
                        ],
                    }),
                });
            });
            var eE = o(21927),
                eA = o.n(eE);
            let ef = (0, i.PA)((e) => {
                let { onClose: t } = e,
                    { concerts: o } = (0, f.g)(),
                    { locationSelection: a } = o,
                    { filteredLocations: n, searchText: i, selectedLocationId: l, isAutoDetect: c } = a,
                    d = !i.trim(),
                    _ = d || n.length > 0,
                    m = (0, b.c)((e) => {
                        void 0 !== e && (a.setSelectedLocation(e), t());
                    }),
                    h = (0, b.c)(() => {
                        (a.setSelectedLocation(null), t());
                    });
                (0, u.u)();
                let p = (0, es.L)(() =>
                        (0, r.jsx)(eL, { showAutoDetect: d, isAutoDetect: c, filteredLocations: n, selectedLocationId: l, onSelectLocation: m, onSelectAutoDetect: h }),
                    ),
                    x = (0, es.L)(() =>
                        (0, r.jsxs)('div', {
                            className: eA().emptyState,
                            'data-test-id': C.Xk.concerts.CONCERTS_LOCATION_DIALOG_EMPTY_STATE,
                            children: [
                                (0, r.jsx)(T.DZ, {
                                    className: eA().emptyStateTitle,
                                    variant: 'h3',
                                    weight: 'bold',
                                    size: 's',
                                    children: (0, r.jsx)(s.A, { id: 'concerts.nothing-found' }),
                                }),
                                (0, r.jsx)(T.HL, {
                                    className: eA().emptyStateSubtitle,
                                    variant: 'span',
                                    size: 'm',
                                    children: (0, r.jsx)(s.A, { id: 'concerts.try-different-query' }),
                                }),
                            ],
                        }),
                    );
                return (0, r.jsx)('div', { className: eA().root, children: _ ? p : x });
            });
            var eI = o(23237),
                eO = o(3515),
                eN = o.n(eO);
            let ey = (e) => {
                    let { searchText: t, onChange: o, onReset: a } = e,
                        { formatMessage: n } = (0, l.A)(),
                        i = (0, ex.D)();
                    return (0, r.jsx)('div', {
                        ref: i,
                        className: eN().root,
                        children: (0, r.jsx)(eI.D, {
                            className: eN().searchInput,
                            placeholder: n({ id: 'concerts.find-city' }),
                            initialValue: t,
                            correctedValue: null,
                            onChange: o,
                            onResetClick: a,
                            resetButtonAriaLabel: n({ id: 'interface-actions.reset-search-input' }),
                            withResetButton: !1,
                            autoFocus: !0,
                            innerInputProps: { 'data-test-id': C.Xk.concerts.CONCERTS_LOCATION_DIALOG_SEARCH_INPUT },
                        }),
                    });
                },
                eR = (0, i.PA)((e) => {
                    let { isOpen: t, onClose: o } = e,
                        { formatMessage: n } = (0, l.A)(),
                        {
                            concerts: i,
                            settings: { isMobile: s },
                        } = (0, f.g)(),
                        { locationSelection: c } = i,
                        { searchText: u } = c,
                        _ = (0, b.c)((e) => {
                            c.setSearchText(e);
                        }),
                        p = (0, b.c)(() => {
                            c.resetSearchText();
                        }),
                        x = (0, b.c)((e) => {
                            e || o();
                        });
                    (0, a.useEffect)(() => {
                        t || c.resetSearchText();
                    }, [t, c]);
                    let g = (0, es.L)(() =>
                            (0, r.jsx)(m.F, {
                                blockType: d.EntityTypes.Search,
                                blockId: d.EntityTypes.Search,
                                blockPosX: 1,
                                blockPosY: 1,
                                objectsCount: 1,
                                children: (0, r.jsx)(h.B, {
                                    objectType: d.DomainObjectType.SearchField,
                                    objectId: d.DomainObjectType.SearchField,
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    children: (0, r.jsx)(ey, { searchText: u, onChange: _, onReset: p }),
                                }),
                            }),
                        ),
                        S = (0, es.L)(() => {
                            if (!s)
                                return (0, r.jsx)(en.$, {
                                    radius: 'round',
                                    color: 'secondary',
                                    size: 'xxs',
                                    icon: (0, r.jsx)(ei.I, { variant: 'close', size: 'xxs' }),
                                    onClick: o,
                                    'aria-label': n({ id: 'interface-actions.close' }),
                                    className: eu().desktopCloseButton,
                                    'data-test-id': C.Xk.concerts.CONCERTS_LOCATION_DIALOG_CLOSE_BUTTON,
                                });
                        });
                    return (0, r.jsx)(ec.a, {
                        open: t,
                        onClose: o,
                        onOpenChange: x,
                        placement: s ? 'default' : 'center',
                        size: s ? 'fullscreen' : 'fitContent',
                        className: eu().root,
                        labelClose: n({ id: 'interface-actions.close' }),
                        closeButtonProps: { className: eu().closeButton, 'data-test-id': C.Xk.concerts.CONCERTS_LOCATION_DIALOG_CLOSE_BUTTON },
                        headerClassName: eu().header,
                        header: g,
                        customCloseButton: S,
                        isMobile: s,
                        enableSwipe: s,
                        overlayColor: s ? 'transparent' : 'full',
                        'data-test-id': C.Xk.concerts.CONCERTS_LOCATION_DIALOG_MODAL,
                        children: t && (0, r.jsx)(ef, { onClose: o }),
                    });
                });
            var ew = o(10799),
                eD = o.n(ew);
            let ek = (0, i.PA)((e) => {
                var t;
                let { className: o } = e,
                    { concerts: n } = (0, f.g)(),
                    { locationSelection: i } = n,
                    l = (0, ea.S)(),
                    [c, u] = (0, a.useState)(0),
                    _ = (0, b.c)(() => {
                        (l({ to: d.AppScreen.ConcertLocationSelector }), u((e) => e + 1), i.modal.open());
                    });
                if (i.shouldShowShimmer) return (0, r.jsx)(el.W, { className: (0, k.$)(eD().root, eD().shimmer, o), isActive: !0, radius: 'xxxl' });
                let m = i.hasLocations,
                    h = null != (t = i.selectedLocationName) ? t : (0, r.jsx)(s.A, { id: 'concerts.nearby' });
                return (0, r.jsxs)(r.Fragment, {
                    children: [
                        (0, r.jsx)(en.$, {
                            className: (0, k.$)(eD().root, o, { [eD().root_disabled]: !m }),
                            variant: 'text',
                            size: 's',
                            icon: (0, r.jsx)(ei.I, { variant: 'arrowDown', size: 'xxxs' }),
                            iconPosition: 'right',
                            iconClassName: eD().icon,
                            withRipple: !1,
                            'aria-live': 'polite',
                            'aria-haspopup': 'dialog',
                            'aria-expanded': i.modal.isOpened,
                            disabled: !m,
                            onClick: _,
                            'data-test-id': C.Xk.concerts.CONCERTS_LOCATION_SELECTOR_BUTTON,
                            children: (0, r.jsx)(T.HL, {
                                className: eD().text,
                                variant: 'span',
                                type: 'controls',
                                size: 'l',
                                weight: 'medium',
                                lineClamp: 1,
                                children: h,
                            }),
                        }),
                        m &&
                            (0, r.jsx)(
                                p.a,
                                {
                                    shouldTrackIncomingDeeplink: !1,
                                    pageId: d.AppScreen.ConcertLocationSelector,
                                    pageIdForFrom: K.b.CONCERT_LOCATION_SELECTOR,
                                    mainObjectId: K.b.CONCERT_LOCATION_SELECTOR,
                                    mainObjectType: d.DomainObjectType.Location,
                                    pageStyle: d.PageStyles.Fullscreen,
                                    pagePlacement: d.PagePlacements.Fullscreen,
                                    children: (0, r.jsx)(eR, { isOpen: i.modal.isOpened, onClose: i.modal.close }),
                                },
                                c,
                            ),
                    ],
                });
            });
            var eM = o(36139),
                eP = o.n(eM);
            let ez = (0, i.PA)(() => {
                    var e, t, o, n, i, p, j, v, L;
                    let { formatMessage: E } = (0, l.A)(),
                        { setContentScrollRef: A, contentScrollRef: I } = (0, Z.g)(),
                        { concerts: O, experiments: N, user: w } = (0, f.g)(),
                        [D, k] = (0, g.d)();
                    (0, u.u)();
                    let M = null != (p = null == (e = O.landing.meta) ? void 0 : e.selectedTabIndex) ? p : 0,
                        P = null != (j = null == (o = O.landing.tabs.data) || null == (t = o[M]) ? void 0 : t.blocks.length) ? j : 0;
                    (N.checkExperiment(R.z.WebNextConcertsTab, 'on') || (0, c.notFound)(),
                        w.hasPlus || (0, c.redirect)(q.Z.main.href),
                        (0, a.useEffect)(
                            () => () => {
                                O.resetPageData();
                            },
                            [O],
                        ),
                        O.isLocationSelectionExperimentEnabled && O.locationSelection.isNeededToLoad && (0, a.use)(O.locationSelection.getLocations()),
                        (0, $.J)(O.landing.isResolved),
                        (() => {
                            let e = (0, a.useRef)(1),
                                { concerts: t } = (0, f.g)(),
                                { notify: o } = (0, eo.l)(),
                                { formatMessage: n } = (0, l.A)();
                            (0, a.useEffect)(() => {
                                e && (t.isRejected && o((0, r.jsx)(er.h, { error: n({ id: 'concerts.feed-error' }) }), { containerId: et.u.ERROR }), e.current--);
                            }, [t.isRejected, n, o]);
                        })());
                    let z = (0, b.c)(() => {
                        if (O.landing.isLoaded) return O.landing.getSkeleton({ id: x.p.CONCERTS, showWizard: w.settings.showWizard }, { preloadBlocksCount: 2 });
                    });
                    return (O.landing.isNeededToLoad &&
                        (0, a.use)(O.landing.getSkeleton({ id: x.p.CONCERTS, showWizard: w.settings.showWizard }, { preloadBlocksCount: 2 })),
                    O.landing.isRejected)
                        ? (0, r.jsx)(U.SomethingWentWrong, {})
                        : (0, r.jsxs)(r.Fragment, {
                              children: [
                                  (0, r.jsxs)(Y.h, {
                                      scrollElement: I,
                                      outerTitle: E({ id: 'entity-names.concerts' }),
                                      headerElement: D,
                                      children: [
                                          (0, r.jsx)(ee.Y, { variant: ee.V.TEXT, showControls: !1 }),
                                          (0, r.jsxs)(S.N, {
                                              ref: A,
                                              className: eP().root,
                                              containerClassName: eP().container,
                                              'data-test-id': C.Xk.concerts.CONCERTS_PAGE,
                                              children: [
                                                  (0, r.jsxs)('div', {
                                                      className: eP().pageHeader,
                                                      ref: k,
                                                      children: [
                                                          (0, r.jsx)(T.DZ, {
                                                              variant: 'h1',
                                                              weight: 'bold',
                                                              size: 'xl',
                                                              className: eP().pageTitle,
                                                              'data-test-id': C.Xk.concerts.CONCERTS_PAGE_TITLE,
                                                              children: (0, r.jsx)(s.A, { id: 'entity-names.concerts' }),
                                                          }),
                                                          O.isLocationSelectionExperimentEnabled &&
                                                              (0, r.jsx)(_.h, {
                                                                  tabId: '',
                                                                  tabPos: 0,
                                                                  isTabSelectedByDefault: !1,
                                                                  children: (0, r.jsx)(m.F, {
                                                                      blockId: d.EntityTypes.ConcertTabHeader,
                                                                      blockType: d.EntityTypes.ConcertTabHeader,
                                                                      blockPosX: 1,
                                                                      blockPosY: 1,
                                                                      objectsCount: 1,
                                                                      children: (0, r.jsx)(h.B, {
                                                                          objectType: d.DomainObjectType.Location,
                                                                          objectId: d.DomainObjectType.Location,
                                                                          objectPosX: 1,
                                                                          objectPosY: 1,
                                                                          children: (0, r.jsx)(ek, { className: eP().locationSelector }),
                                                                      }),
                                                                  }),
                                                              }),
                                                      ],
                                                  }),
                                                  (0, r.jsx)(_.h, {
                                                      tabId: '',
                                                      tabPos: 0,
                                                      isTabSelectedByDefault: !1,
                                                      children: (0, r.jsx)(m.F, {
                                                          blockId: d.EntityTypes.ConcertTabHeader,
                                                          blockType: d.EntityTypes.ConcertTabHeader,
                                                          blockPosX: 1,
                                                          blockPosY: 1,
                                                          objectsCount: null != (v = null == (n = O.topConcerts) ? void 0 : n.length) ? v : 0,
                                                          children: (0, r.jsx)(V, {}),
                                                      }),
                                                  }),
                                                  (0, r.jsx)(H.E, { landing: O.landing, errorComponent: (0, r.jsx)(U.SomethingWentWrong, { withBackwardControl: !1 }) }),
                                                  (0, r.jsx)(_.h, {
                                                      tabId: '',
                                                      tabPos: 0,
                                                      isTabSelectedByDefault: !1,
                                                      children: (0, r.jsx)(m.F, {
                                                          blockId: d.EntityTypes.ConcertTabFeed,
                                                          blockType: d.EntityTypes.ConcertTabFeed,
                                                          blockPosX: 1,
                                                          blockPosY: P + 2,
                                                          objectsCount: null != (L = null == (i = O.feedConcerts) ? void 0 : i.length) ? L : 0,
                                                          children: (0, r.jsx)(y, {}),
                                                      }),
                                                  }),
                                                  (0, r.jsx)(Q.A, { children: (0, r.jsx)(J.w, { className: eP().footer }) }),
                                              ],
                                          }),
                                      ],
                                  }),
                                  (0, r.jsx)(X.p, { onFinishSuccess: z }),
                              ],
                          });
                }),
                eF = () =>
                    (0, r.jsx)(p.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: d.AppScreen.ConcertsLandingScreen,
                        pageIdForFrom: K.b.CONCERTS,
                        children: (0, r.jsx)(ez, {}),
                    });
            var eW = o(87396);
            let eG = () => (0, r.jsx)(eW.MainSuspenseLoader, { style: { position: 'absolute', background: 'var(--ym-background-color-primary-enabled-content)' } }),
                eB = () => (0, r.jsx)(a.Suspense, { fallback: (0, r.jsx)(eG, {}), children: (0, r.jsx)(eF, {}) });
        },
        79418: (e, t, o) => {
            'use strict';
            o.d(t, { $: () => C });
            var r = o(88800),
                a = o(65724),
                n = o(61013),
                i = o(53548);
            let l = (e) => {
                    let { style: t, forwardRef: o, context: a, ...n } = e,
                        i = (null == a ? void 0 : a.listAriaLabel) || void 0,
                        l = (null == a ? void 0 : a.listRole) || 'region';
                    return (0, r.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: l, 'aria-label': i, style: { ...t }, ref: o, ...n });
                },
                s = (0, i.forwardRef)((e, t) => (0, r.jsx)(l, { forwardRef: t, ...e }));
            var c = o(16434),
                d = o.n(c);
            let u = (e) => {
                    let { style: t, forwardRef: o, withFooter: n, withHeader: i, withForceScroll: l, ...s } = e;
                    return (0, r.jsx)('div', {
                        className: (0, a.$)(d().scroller, { [d().scroller_withFooter]: n, [d().scroller_withHeader]: i, [d().scroller_withForceScroll]: l }),
                        style: { ...t },
                        ref: o,
                        ...s,
                        tabIndex: -1,
                    });
                },
                _ = (0, i.forwardRef)((e, t) => (0, r.jsx)(u, { forwardRef: t, ...e }));
            var m = o(55482),
                h = o(75151);
            let p = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: o,
                            onRangeHandler: a,
                            debounceDurationInMs: n = 100,
                            totalCount: l = 0,
                            shouldTriggerRangeChangedOn: s = [],
                            endReached: c,
                            virtuosoRef: d,
                            ...u
                        } = e,
                        [_, p] = (0, i.useState)(null),
                        C = (0, i.useMemo)(
                            () =>
                                (0, m.A)((e) => {
                                    if ((null == a || a(e), s.length > 0 && p(e), t && o)) {
                                        let r = Math.floor(e.endIndex / t) + 1,
                                            a = Math.floor(e.startIndex / t);
                                        for (let e = a; e < r; e++) o(e);
                                    }
                                }, n),
                            [n, a, t, o, s],
                        );
                    (0, i.useEffect)(() => {
                        s.length > 0 && _ && C(_);
                    }, s);
                    let x = (0, i.useMemo)(() => {
                        if (c)
                            return (0, m.A)((e) => {
                                c(e);
                            }, n);
                    }, [c, n]);
                    return (0, r.jsx)(h.sN, { ref: d, rangeChanged: C, totalCount: l, endReached: x, ...u });
                },
                C = (e) => {
                    let {
                            className: t,
                            customComponents: o,
                            onGetDataByPage: l,
                            onGetDataByRange: c,
                            itemClassName: u,
                            itemContentCallback: m,
                            listClassName: h,
                            overscan: C = 700,
                            pageSize: x = 20,
                            totalCount: b,
                            totalRequests: g,
                            debounceDurationInMs: S,
                            initialItemCount: T,
                            minInitialItemCount: j = 20,
                            handleRef: v,
                            alwaysShowScrollbar: L = !1,
                            testId: E,
                            isMobileLayout: A = !1,
                            shouldTriggerRangeChangedOn: f,
                            ...I
                        } = e,
                        [O, N] = (0, i.useState)(!1),
                        y = (0, i.useMemo)(
                            () =>
                                (0, n.A)((e) => {
                                    N(e);
                                }, 100),
                            [],
                        ),
                        R = (0, i.useMemo)(() => {
                            var e, t;
                            return A
                                ? {
                                      Scroller: _,
                                      List: null != (e = null == o ? void 0 : o.List) ? e : s,
                                      Item: null == o ? void 0 : o.Item,
                                      ScrollSeekPlaceholder: null == o ? void 0 : o.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: _,
                                      List: null != (t = null == o ? void 0 : o.List) ? t : s,
                                      Item: null == o ? void 0 : o.Item,
                                      Header: null == o ? void 0 : o.Header,
                                      Footer: null == o ? void 0 : o.Footer,
                                      ScrollSeekPlaceholder: null == o ? void 0 : o.ScrollSeekPlaceholder,
                                  };
                        }, [o, g, A]),
                        w = T ? Math.min(T, j) : void 0;
                    return (0, r.jsxs)('div', {
                        className: (0, a.$)(d().root, { [d().root_scrolling]: O || L, [d().root_notScrolling]: !O && !L }, t),
                        'data-test-id': E,
                        children: [
                            A && (null == o ? void 0 : o.Header) && o.Header(),
                            (0, r.jsx)(p, {
                                overscan: C,
                                components: R,
                                listClassName: h,
                                itemClassName: u,
                                isScrolling: y,
                                itemContent: m,
                                scrollerRef: v,
                                totalCount: b,
                                pageSize: x,
                                onPageHandler: l,
                                onRangeHandler: c,
                                debounceDurationInMs: S,
                                initialItemCount: w,
                                shouldTriggerRangeChangedOn: f,
                                ...I,
                            }),
                            A && (null == o ? void 0 : o.Footer) && o.Footer(),
                        ],
                    });
                };
        },
        87396: (e, t, o) => {
            'use strict';
            o.d(t, { MainSuspenseLoader: () => l });
            var r = o(88800),
                a = o(52300),
                n = o(60932),
                i = o.n(n);
            let l = (e) => {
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
                    children: (0, r.jsx)(a.I, {
                        variant: 'musicLogo',
                        style: { width: '100%', maxWidth: '100px', color: 'var(--ym-logo-color-primary-variant)' },
                        className: i().icon,
                    }),
                });
            };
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
        94159: (e, t, o) => {
            'use strict';
            o.d(t, { I: () => u });
            var r = o(53548),
                a = o(32384),
                n = o(92009),
                i = o(90796),
                l = o(6890),
                s = o(19025),
                c = o(58096),
                d = o(84429);
            let u = (0, n.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(i.I),
                    { hash: t } = (0, s.g)(),
                    { screen: o, tab: n } = (0, c.j)();
                return (0, d.c)((r) => {
                    e &&
                        o &&
                        void 0 !== t &&
                        (0, a.rw)(e, {
                            ...r,
                            hash: t,
                            pageId: o.pageId,
                            pageStyle: o.pageStyle,
                            pagePlacement: o.pagePlacement,
                            skeletonId: o.skeletonId,
                            mainObjectType: o.mainObjectType,
                            mainObjectId: o.mainObjectId,
                            ...(n ?? l.Ve),
                        });
                });
            });
        },
        96329: (e) => {
            e.exports = {
                root: 'LocationDialog_root__mAfDO',
                closeButton: 'LocationDialog_closeButton__gecsT',
                desktopCloseButton: 'LocationDialog_desktopCloseButton__jzdnV',
                header: 'LocationDialog_header__Se7S8',
            };
        },
    },
    (e) => {
        (e.O(
            0,
            [
                9904, 2148, 1491, 6582, 2828, 8809, 5047, 4988, 1191, 4829, 1713, 9541, 4863, 1635, 2803, 2218, 1138, 1109, 893, 6252, 9192, 727, 8546, 1969, 6706, 4771,
                4487, 5201, 3075, 2662, 6904, 2112, 987, 4261, 9347, 8614, 8283, 4620, 5151, 1223, 2171, 5214, 9907, 4732, 9087, 1598, 6719, 1928, 943, 9124, 900, 9934,
                2470, 7670, 4441, 6374, 2088, 8979, 818, 7053, 4322, 3300, 1372, 5823, 6820, 1079, 99, 1401, 5772, 763, 2670, 7358,
            ],
            () => e((e.s = 21313)),
        ),
            (_N_E = e.O()));
    },
]);

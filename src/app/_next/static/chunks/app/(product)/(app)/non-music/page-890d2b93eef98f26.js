(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9556],
    {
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
            a.d(t, { M: () => r });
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
        20129: (e, t, a) => {
            'use strict';
            a.d(t, { p: () => H });
            var r = a(88800),
                l = a(65724),
                i = a(84961),
                o = a(53548),
                s = a(50987),
                n = a(74648),
                d = a(17392),
                c = a(50408),
                _ = a(96817),
                u = a(11372),
                m = a(98225),
                h = a(29504),
                g = a(32353),
                C = a(29595),
                E = a(74965),
                A = a(51318),
                S = a(17071),
                N = a(38860),
                M = a(72288),
                v = a(27506),
                p = a(97956),
                I = a(74773),
                w = a(66943),
                R = a(94058),
                f = a(37770),
                L = a(87366),
                x = a(76099),
                O = a(79418),
                b = a(45149),
                z = a(29832),
                T = a(52300),
                j = a(7555),
                D = a(81877),
                W = a(60978),
                k = a(5818),
                P = a.n(k);
            let y = (0, i.PA)((e) => {
                let { className: t, artist: a } = e,
                    i = (0, b.D)(),
                    {
                        wizard: { toggleArtistLike: s, isArtistLiked: n },
                    } = (0, M.g)(),
                    { id: c, name: u, coverUri: m } = a,
                    g = (0, o.useCallback)(() => {
                        s(c);
                    }, [s, c]),
                    C = n(c),
                    E = (0, o.useMemo)(
                        () =>
                            (0, r.jsx)(j.t, {
                                className: P().cover,
                                radius: 'round',
                                'data-test-id': d.e8.wizard.ARTIST_CARD,
                                children: (0, r.jsxs)(_.$, {
                                    radius: 'round',
                                    className: P().coverBlock,
                                    variant: 'default',
                                    onClick: g,
                                    withRipple: !1,
                                    withHover: !1,
                                    'aria-pressed': C,
                                    'aria-label': u,
                                    'data-test-id': d.e8.wizard.ARTIST_CARD_BUTTON,
                                    children: [
                                        (0, r.jsx)(D.B, { className: P().image, src: m || W.A.src, fit: 'cover', alt: u, withAvatarReplace: !!m, 'aria-hidden': !0 }),
                                        (0, r.jsx)('div', {
                                            className: (0, l.$)(P().like),
                                            children: (0, r.jsx)(T.I, { variant: 'likedVariant', size: 's', className: P().icon }),
                                        }),
                                    ],
                                }),
                            }),
                        [C, m, u, g],
                    );
                return (0, r.jsx)(z.MN, {
                    ref: i,
                    className: (0, l.$)(P().root, { [P().root_selected]: C }, t),
                    textPosition: 'center',
                    title: (0, r.jsx)(h.HL, {
                        'aria-hidden': !0,
                        className: P().name,
                        variant: 'div',
                        type: 'entity',
                        size: 'l',
                        weight: 'medium',
                        lineClamp: 2,
                        'data-test-id': d.e8.wizard.ARTIST_CARD_NAME,
                        children: u,
                    }),
                    view: E,
                    'data-test-id': d.Kq.artist.ARTIST_ITEM,
                });
            });
            var G = a(63442),
                F = a.n(G);
            let V = { [g.u.Desktop]: { start: 40, end: 40 }, [g.u.Mobile]: { start: 40, end: 40 } },
                H = (0, i.PA)((e) => {
                    let { onFinishSuccess: t } = e,
                        { formatMessage: a } = (0, s.A)(),
                        {
                            wizard: i,
                            settings: { isMobile: g, isWindowsApplication: b, isLinuxApplication: z },
                            experiments: T,
                            user: j,
                        } = (0, M.g)(),
                        { notify: D } = (0, E.l)(),
                        W = (0, N.z)(),
                        [k, P] = (0, c.d)(),
                        G = (0, o.useRef)(!1),
                        H = T.checkExperiment(p.z.WebNextWizard3, 'on'),
                        U = (0, m.zb)(0),
                        B = (0, o.useMemo)(
                            () => (e) => {
                                var t;
                                if (!U.onTabChange || e === U.value) return;
                                U.onTabChange(e);
                                let a = null == (t = i.genres[e]) ? void 0 : t.id;
                                (i.setFilter(a), null == k || k.scrollTo({ top: 0 }));
                            },
                            [i, U, k],
                        ),
                        K = (0, o.useMemo)(() => {
                            switch (i.remainingLikesToFinish) {
                                case 0:
                                    return a({ id: 'wizard.button-done' });
                                case 1:
                                    return a({ id: 'wizard.button-one-more' });
                                default:
                                    return 0 === i.selectedArtistsQuantity ? a({ id: 'wizard.button-tune' }) : a({ id: 'wizard.button-little-more' });
                            }
                        }, [i.remainingLikesToFinish, i.selectedArtistsQuantity, a]),
                        Z = (0, o.useMemo)(
                            () =>
                                (0, r.jsx)(x.wI, {
                                    className: F().tabCarousel,
                                    ...U,
                                    onTabChange: B,
                                    isShimmerVisible: i.loadingState === I.G.PENDING,
                                    shimmer: (0, r.jsx)(x.zr, { isActive: !0, className: F().tabCarousel, count: g ? 2 : 3 }),
                                    children: i.genres.map((e, t) =>
                                        (0, r.jsx)(
                                            L.o,
                                            {
                                                className: (0, l.$)(F().filter, { [F().filter_selected]: t === U.value }),
                                                titleClassName: F().tabTitle,
                                                title: e.title,
                                                value: t,
                                            },
                                            t,
                                        ),
                                    ),
                                }),
                            [i.genres, U, B, i.loadingState, g],
                        ),
                        $ = (0, o.useCallback)(() => {
                            i.loadArtists(60);
                        }, [i]);
                    (0, o.useEffect)(() => {
                        i.filter && $();
                    }, [i.filter, $]);
                    let Y = (0, o.useCallback)(async () => {
                        (await i.loadGenres(), $());
                    }, [i, $]);
                    ((0, o.useEffect)(() => {
                        i.modal.isOpened && Y();
                    }, [i, i.modal.isOpened, Y]),
                        (0, o.useEffect)(() => {
                            i.loadingState === I.G.REJECT &&
                                (i.modal.close(), D((0, r.jsx)(w.h, { error: a({ id: 'error-messages.error-load-wizard' }) }), { containerId: C.u.ERROR }));
                        }, [i, i.loadGenres, i.loadingState, a, D]));
                    let q = (0, o.useMemo)(
                            () =>
                                (0, r.jsx)(h.DZ, {
                                    className: F().title,
                                    weight: 'bold',
                                    variant: 'h1',
                                    size: 'l',
                                    'data-test-id': d.e8.wizard.WIZARD_MODAL_TITLE,
                                    children: (0, r.jsx)(n.A, { id: 'wizard.modal-title' }),
                                }),
                            [],
                        ),
                        J = (0, o.useCallback)(async () => {
                            if (!G.current) {
                                G.current = !0;
                                try {
                                    ((await i.finish()) === v.F.OK && (await j.getSettings(), await (null == t ? void 0 : t())), i.modal.close());
                                } finally {
                                    G.current = !1;
                                }
                            }
                        }, [t, j, i]);
                    return (
                        (0, o.useEffect)(
                            () => (
                                null == W ||
                                    W.addShortcutsListener(S.M.MAIN, A.l.CLOSE, () => {
                                        i.modal.isOpened && J();
                                    }),
                                () => {
                                    null == W || W.removeShortcutsListener(S.M.MAIN, A.l.CLOSE);
                                }
                            ),
                            [J, i.modal.isOpened, W],
                        ),
                        (0, r.jsxs)(u.a, {
                            className: (0, l.$)(F().root, { [F().root_withCustomControls]: b || z }),
                            headerClassName: F().modalHeader,
                            contentClassName: F().modalContent,
                            open: i.modal.isOpened,
                            onOpenChange: i.modal.onOpenChange,
                            onClose: J,
                            size: 'fullscreen',
                            placement: 'center',
                            labelClose: a({ id: 'interface-actions.close' }),
                            closeButtonDataTestId: d.e8.wizard.WIZARD_MODAL_CLOSE_BUTTON,
                            'data-test-id': d.e8.wizard.WIZARD_MODAL,
                            header: g && q,
                            escapeKey: !1,
                            children: [
                                (0, r.jsxs)('div', {
                                    className: F().wrapper,
                                    children: [
                                        !g && q,
                                        (0, r.jsx)(h.HL, {
                                            className: F().text,
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'normal',
                                            'data-test-id': d.e8.wizard.WIZARD_MODAL_TEXT,
                                            children: (0, r.jsx)(n.A, { id: 'wizard.modal-text' }),
                                        }),
                                        H &&
                                            (0, r.jsx)('div', {
                                                className: F().progress,
                                                children: (0, r.jsx)(h.HL, {
                                                    variant: 'div',
                                                    size: 'm',
                                                    weight: 'normal',
                                                    lineClamp: 2,
                                                    'data-test-id': d.e8.wizard.WIZARD_MODAL_PROGRESS_TEXT,
                                                    children: i.progressText,
                                                }),
                                            }),
                                        (0, r.jsx)(_.$, {
                                            className: (0, l.$)(F().button, { [F().button_withProgress]: H }),
                                            size: g ? 'm' : 'l',
                                            iconPosition: 'right',
                                            radius: 'xxxl',
                                            color: 'primary',
                                            onClick: J,
                                            disabled: !i.canFinish,
                                            'data-test-id': d.e8.wizard.WIZARD_MODAL_BUTTON,
                                            children: (0, r.jsx)(h.HL, { variant: 'div', size: 'm', weight: 'medium', children: K }),
                                        }),
                                    ],
                                }),
                                (0, r.jsxs)('div', {
                                    className: F().mainContainer,
                                    children: [
                                        (0, r.jsx)(R.F, { className: F().carousel, carouselElement: Z, scrollPadding: V }),
                                        (0, r.jsx)(O.$, {
                                            withFooter: !1,
                                            className: (0, l.$)(F().scrollContainer, F().important),
                                            itemContentCallback: (e) => {
                                                let t = i.artistsByGenre[e];
                                                if (!t) {
                                                    let e = a({ id: 'loading-messages.entity-is-loading' }, { entityName: a({ id: 'entity-names.artist' }) });
                                                    return (0, r.jsx)(f.V, { 'aria-label': e, round: !0, centered: !0 });
                                                }
                                                return (0, r.jsx)(y, { artist: t }, t.id);
                                            },
                                            data: i.artistsByGenre,
                                            endReached: $,
                                            listClassName: F().content,
                                            itemClassName: F().item,
                                            pageSize: 60,
                                            handleRef: P,
                                            'data-test-id': d.e8.wizard.WIZARD_MODAL_ARTISTS_GRID,
                                        }),
                                    ],
                                }),
                            ],
                        })
                    );
                });
        },
        45441: (e, t, a) => {
            'use strict';
            a.d(t, { NonMusicPage: () => b });
            var r = a(88800),
                l = a(65724),
                i = a(84961),
                o = a(53548),
                s = a(50987),
                n = a(74648),
                d = a(7356),
                c = a(65338),
                _ = a(17392),
                u = a(46312),
                m = a(29993),
                h = a(50408),
                g = a(66719),
                C = a(29504),
                E = a(53779),
                A = a(25772),
                S = a(99279),
                N = a(20129),
                M = a(69630),
                v = a(98427),
                p = a(44230),
                I = a(37670),
                w = a(72288),
                R = a(86790),
                f = a(60266),
                L = a(93317),
                x = a(79895),
                O = a.n(x);
            let b = (0, i.PA)(() => {
                let { nonMusic: e, user: t } = (0, w.g)(),
                    { formatMessage: a } = (0, s.A)(),
                    { contentScrollRef: i, setContentScrollRef: x } = (0, p.g)(),
                    [b, z] = (0, h.d)();
                ((0, o.useEffect)(() => () => e.landing.reset(), [e.landing]), (0, I.J)(e.landing.isResolved));
                let T = (0, E._)(e.landing),
                    j = (0, m.c)(() => {
                        if (e.landing.isLoaded) return e.landing.getSkeleton({ id: u.p.NON_MUSIC, showWizard: t.settings.showWizard }, { preloadBlocksCount: 2 });
                    });
                return (
                    e.landing.isNeededToLoad && (0, o.use)(e.landing.getSkeleton({ id: u.p.NON_MUSIC, showWizard: t.settings.showWizard }, { preloadBlocksCount: 2 })),
                    (0, r.jsxs)(c.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: d.AppScreen.NonmusicLandingScreen,
                        pageIdForFrom: v.b.NON_MUSIC,
                        children: [
                            (0, r.jsxs)(M.h, {
                                scrollElement: i,
                                outerTitle: a({ id: 'entity-names.podcasts-and-books' }),
                                headerElement: b,
                                shouldHideHeader: e.landing.hasUpperBlocks,
                                children: [
                                    (0, r.jsx)(L.Y, {
                                        variant: L.V.TEXT,
                                        showControls: !1,
                                        disableStickyVariant: !0,
                                        children: (0, r.jsx)('div', {
                                            className: O().header,
                                            children: (0, r.jsx)(C.DZ, {
                                                variant: 'h1',
                                                weight: 'bold',
                                                size: 'xl',
                                                children: (0, r.jsx)(n.A, { id: 'entity-names.podcasts-and-books' }),
                                            }),
                                        }),
                                    }),
                                    (0, r.jsxs)(g.N, {
                                        className: O().root,
                                        containerClassName: O().content,
                                        ref: x,
                                        'data-test-id': _.Xk.nonMusic.NON_MUSIC_PAGE,
                                        children: [
                                            (0, r.jsx)('div', {
                                                className: (0, l.$)(O().landing, { [O().landing_onlyWizard]: T }),
                                                children: (0, r.jsx)(A.E, {
                                                    landing: e.landing,
                                                    headerConcealerComponent: (0, r.jsx)('div', { ref: z }),
                                                    errorComponent: (0, r.jsx)(S.SomethingWentWrong, { className: O().error, withBackwardControl: !1 }),
                                                }),
                                            }),
                                            (0, r.jsx)(f.A, { children: (0, r.jsx)(R.w, { className: O().footer }) }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, r.jsx)(N.p, { onFinishSuccess: j }),
                        ],
                    })
                );
            });
        },
        51318: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => r });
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
        53779: (e, t, a) => {
            'use strict';
            a.d(t, { _: () => l });
            var r = a(82212);
            let l = (e) => {
                var t, a, l, i;
                return (
                    !!Array.isArray(e.tabs.data) &&
                    1 === e.tabs.data.length &&
                    (null == (a = e.tabs.data[0]) || null == (t = a.blocks) ? void 0 : t.length) === 1 &&
                    (null == (i = e.tabs.data[0]) || null == (l = i.blocks[0]) ? void 0 : l.type) === r.t.WIZARD
                );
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
        78595: (e, t, a) => {
            Promise.resolve().then(a.bind(a, 45441));
        },
        79418: (e, t, a) => {
            'use strict';
            a.d(t, { $: () => C });
            var r = a(88800),
                l = a(65724),
                i = a(61013),
                o = a(53548);
            let s = (e) => {
                    let { style: t, forwardRef: a, context: l, ...i } = e,
                        o = (null == l ? void 0 : l.listAriaLabel) || void 0,
                        s = (null == l ? void 0 : l.listRole) || 'region';
                    return (0, r.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: s, 'aria-label': o, style: { ...t }, ref: a, ...i });
                },
                n = (0, o.forwardRef)((e, t) => (0, r.jsx)(s, { forwardRef: t, ...e }));
            var d = a(16434),
                c = a.n(d);
            let _ = (e) => {
                    let { style: t, forwardRef: a, withFooter: i, withHeader: o, withForceScroll: s, ...n } = e;
                    return (0, r.jsx)('div', {
                        className: (0, l.$)(c().scroller, { [c().scroller_withFooter]: i, [c().scroller_withHeader]: o, [c().scroller_withForceScroll]: s }),
                        style: { ...t },
                        ref: a,
                        ...n,
                        tabIndex: -1,
                    });
                },
                u = (0, o.forwardRef)((e, t) => (0, r.jsx)(_, { forwardRef: t, ...e }));
            var m = a(55482),
                h = a(75151);
            let g = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: a,
                            onRangeHandler: l,
                            debounceDurationInMs: i = 100,
                            totalCount: s = 0,
                            shouldTriggerRangeChangedOn: n = [],
                            endReached: d,
                            virtuosoRef: c,
                            ..._
                        } = e,
                        [u, g] = (0, o.useState)(null),
                        C = (0, o.useMemo)(
                            () =>
                                (0, m.A)((e) => {
                                    if ((null == l || l(e), n.length > 0 && g(e), t && a)) {
                                        let r = Math.floor(e.endIndex / t) + 1,
                                            l = Math.floor(e.startIndex / t);
                                        for (let e = l; e < r; e++) a(e);
                                    }
                                }, i),
                            [i, l, t, a, n],
                        );
                    (0, o.useEffect)(() => {
                        n.length > 0 && u && C(u);
                    }, n);
                    let E = (0, o.useMemo)(() => {
                        if (d)
                            return (0, m.A)((e) => {
                                d(e);
                            }, i);
                    }, [d, i]);
                    return (0, r.jsx)(h.sN, { ref: c, rangeChanged: C, totalCount: s, endReached: E, ..._ });
                },
                C = (e) => {
                    let {
                            className: t,
                            customComponents: a,
                            onGetDataByPage: s,
                            onGetDataByRange: d,
                            itemClassName: _,
                            itemContentCallback: m,
                            listClassName: h,
                            overscan: C = 700,
                            pageSize: E = 20,
                            totalCount: A,
                            totalRequests: S,
                            debounceDurationInMs: N,
                            initialItemCount: M,
                            minInitialItemCount: v = 20,
                            handleRef: p,
                            alwaysShowScrollbar: I = !1,
                            testId: w,
                            isMobileLayout: R = !1,
                            shouldTriggerRangeChangedOn: f,
                            ...L
                        } = e,
                        [x, O] = (0, o.useState)(!1),
                        b = (0, o.useMemo)(
                            () =>
                                (0, i.A)((e) => {
                                    O(e);
                                }, 100),
                            [],
                        ),
                        z = (0, o.useMemo)(() => {
                            var e, t;
                            return R
                                ? {
                                      Scroller: u,
                                      List: null != (e = null == a ? void 0 : a.List) ? e : n,
                                      Item: null == a ? void 0 : a.Item,
                                      ScrollSeekPlaceholder: null == a ? void 0 : a.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: u,
                                      List: null != (t = null == a ? void 0 : a.List) ? t : n,
                                      Item: null == a ? void 0 : a.Item,
                                      Header: null == a ? void 0 : a.Header,
                                      Footer: null == a ? void 0 : a.Footer,
                                      ScrollSeekPlaceholder: null == a ? void 0 : a.ScrollSeekPlaceholder,
                                  };
                        }, [a, S, R]),
                        T = M ? Math.min(M, v) : void 0;
                    return (0, r.jsxs)('div', {
                        className: (0, l.$)(c().root, { [c().root_scrolling]: x || I, [c().root_notScrolling]: !x && !I }, t),
                        'data-test-id': w,
                        children: [
                            R && (null == a ? void 0 : a.Header) && a.Header(),
                            (0, r.jsx)(g, {
                                overscan: C,
                                components: z,
                                listClassName: h,
                                itemClassName: _,
                                isScrolling: b,
                                itemContent: m,
                                scrollerRef: p,
                                totalCount: A,
                                pageSize: E,
                                onPageHandler: s,
                                onRangeHandler: d,
                                debounceDurationInMs: N,
                                initialItemCount: T,
                                shouldTriggerRangeChangedOn: f,
                                ...L,
                            }),
                            R && (null == a ? void 0 : a.Footer) && a.Footer(),
                        ],
                    });
                };
        },
        79895: (e) => {
            e.exports = {
                root: 'NonMusicPage_root__IPKkH',
                content: 'NonMusicPage_content__7_TYy',
                header: 'NonMusicPage_header__dijgk',
                landing: 'NonMusicPage_landing__kGKTh',
                landing_onlyWizard: 'NonMusicPage_landing_onlyWizard__P9nN3',
                footer: 'NonMusicPage_footer__juz5v',
                error: 'NonMusicPage_error__oW0V3',
            };
        },
        94159: (e, t, a) => {
            'use strict';
            a.d(t, { I: () => _ });
            var r = a(53548),
                l = a(32384),
                i = a(92009),
                o = a(90796),
                s = a(6890),
                n = a(19025),
                d = a(58096),
                c = a(84429);
            let _ = (0, i.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(o.I),
                    { hash: t } = (0, n.g)(),
                    { screen: a, tab: i } = (0, d.j)();
                return (0, c.c)((r) => {
                    e &&
                        a &&
                        void 0 !== t &&
                        (0, l.rw)(e, {
                            ...r,
                            hash: t,
                            pageId: a.pageId,
                            pageStyle: a.pageStyle,
                            pagePlacement: a.pagePlacement,
                            skeletonId: a.skeletonId,
                            mainObjectType: a.mainObjectType,
                            mainObjectId: a.mainObjectId,
                            ...(i ?? s.Ve),
                        });
                });
            });
        },
    },
    (e) => {
        (e.O(
            0,
            [
                9904, 6582, 2828, 8809, 5047, 4988, 1191, 4829, 1713, 9541, 4863, 1635, 2803, 2218, 1138, 1109, 893, 6252, 9192, 727, 8546, 6966, 6706, 4771, 4487, 5201,
                3075, 2662, 6904, 2112, 987, 4261, 9347, 8614, 8283, 4620, 5151, 1223, 2171, 5214, 9907, 4732, 9087, 1598, 6719, 1928, 943, 9124, 900, 9934, 2470, 7670,
                4441, 6374, 2088, 8979, 818, 7053, 4322, 3300, 1372, 5823, 6820, 1079, 99, 1401, 5772, 763, 2670, 7358,
            ],
            () => e((e.s = 78595)),
        ),
            (_N_E = e.O()));
    },
]);

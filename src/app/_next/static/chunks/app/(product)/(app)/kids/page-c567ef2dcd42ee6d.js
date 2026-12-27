(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8074],
    {
        1606: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { n: () => a }),
                (function (e) {
                    ((e.ALBUM = 'album_tab'), (e.PRESAVED_ALBUM = 'presaved_album_tab'));
                })(a || (a = {})));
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
        11558: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => _ });
            var a = r(27403),
                l = r(21891),
                o = r(9330),
                s = 1 / 0;
            let i = function (e) {
                var t,
                    r = (t = e) ? ((t = (0, o.A)(t)) === s || t === -s ? (t < 0 ? -1 : 1) * 17976931348623157e292 : t == t ? t : 0) : 0 === t ? t : 0,
                    a = r % 1;
                return r == r ? (a ? r - a : r) : 0;
            };
            var n = Math.ceil,
                d = Math.max;
            let _ = function (e, t, r) {
                t = (r ? (0, l.A)(e, t, r) : void 0 === t) ? 1 : d(i(t), 0);
                var o = null == e ? 0 : e.length;
                if (!o || t < 1) return [];
                for (var s = 0, _ = 0, c = Array(n(o / t)); s < o;) c[_++] = (0, a.A)(e, s, (s += t));
                return c;
            };
        },
        13187: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => s });
            var a = r(84961),
                l = r(53548),
                o = r(72288);
            let s = (0, a.PA)(() => {
                let { wizard: e } = (0, o.g)(),
                    { recordToPersist: t } = e.refresh;
                return (
                    (0, l.useEffect)(() => {
                        e.refresh.persistResponse();
                    }, [t, e]),
                    null
                );
            });
        },
        14088: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { E: () => a }),
                (function (e) {
                    ((e.SHOW_AND_LOAD = 'SHOW_AND_LOAD'), (e.LOAD_AND_SHOW = 'LOAD_AND_SHOW'));
                })(a || (a = {})));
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
        17071: (e, t, r) => {
            'use strict';
            r.d(t, { M: () => a });
            var a = (function (e) {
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
        18509: (e, t, r) => {
            'use strict';
            r.d(t, { KidsPage: () => D });
            var a = r(88800),
                l = r(65724),
                o = r(84961),
                s = r(53548),
                i = r(50987),
                n = r(74648),
                d = r(80822),
                _ = r(37848),
                c = r(17392),
                u = r(23706),
                m = r(18755),
                h = r(72113),
                A = r(97674),
                f = r(53779),
                v = r(25772),
                g = r(14847),
                p = r(20129),
                E = r(13187),
                C = r(69630),
                S = r(98427),
                w = r(44230),
                x = r(37670),
                R = r(72288),
                L = r(98904),
                O = r(60266),
                N = r(93317),
                I = r(43969),
                M = r.n(I);
            let D = (0, o.PA)(() => {
                let { kids: e } = (0, R.g)(),
                    { formatMessage: t } = (0, i.A)(),
                    { contentScrollRef: r, setContentScrollRef: o } = (0, w.g)();
                ((0, s.useEffect)(() => () => e.landing.reset(), [e.landing]), (0, x.J)(e.landing.isResolved));
                let I = (0, f._)(e.landing),
                    D = (0, m.c)(() => {
                        if (e.landing.isLoaded) return e.landing.getSkeleton({ id: u.p.KIDS }, { preloadBlocksCount: 2, withWizardRefresh: !0 });
                    });
                return (
                    e.landing.isNeededToLoad && (0, s.use)(e.landing.getSkeleton({ id: u.p.KIDS }, { preloadBlocksCount: 2, withWizardRefresh: !0 })),
                    (0, a.jsxs)(_.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: d.AppScreen.Kids,
                        pageIdForFrom: S.b.KIDS,
                        children: [
                            (0, a.jsxs)(C.h, {
                                scrollElement: r,
                                outerTitle: t({ id: 'kids.for-kids' }),
                                children: [
                                    (0, a.jsx)(N.Y, {
                                        variant: N.V.TEXT,
                                        showControls: !1,
                                        children: (0, a.jsx)('div', {
                                            className: M().header,
                                            children: (0, a.jsx)(A.t, { variant: 'h1', weight: 'bold', size: 'xl', children: (0, a.jsx)(n.A, { id: 'kids.for-kids' }) }),
                                        }),
                                    }),
                                    (0, a.jsxs)(h.N, {
                                        className: M().root,
                                        containerClassName: M().content,
                                        ref: o,
                                        'data-test-id': c.Xk.kids.KIDS_PAGE,
                                        children: [
                                            (0, a.jsx)('div', {
                                                className: (0, l.$)(M().landing, { [M().landing_onlyWizard]: I }),
                                                children: (0, a.jsx)(v.E, {
                                                    landing: e.landing,
                                                    errorComponent: (0, a.jsx)(g.SomethingWentWrong, { className: M().error, withBackwardControl: !1 }),
                                                }),
                                            }),
                                            (0, a.jsx)(O.A, { children: (0, a.jsx)(L.w, { className: M().footer }) }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, a.jsx)(E.D, {}),
                            (0, a.jsx)(p.p, { onFinishSuccess: D }),
                        ],
                    })
                );
            });
        },
        20129: (e, t, r) => {
            'use strict';
            r.d(t, { p: () => V });
            var a = r(88800),
                l = r(65724),
                o = r(84961),
                s = r(53548),
                i = r(50987),
                n = r(74648),
                d = r(17392),
                _ = r(88542),
                c = r(31006),
                u = r(85873),
                m = r(85491),
                h = r(97674),
                A = r(24767),
                f = r(32353),
                v = r(29595),
                g = r(74965),
                p = r(51318),
                E = r(17071),
                C = r(38860),
                S = r(72288),
                w = r(27506),
                x = r(97956),
                R = r(74773),
                L = r(66943),
                O = r(53132),
                N = r(37770),
                I = r(87366),
                M = r(76099),
                D = r(79418),
                b = r(84807),
                T = r(71142),
                z = r(19696),
                k = r(15757),
                j = r(81877),
                y = r(60978),
                P = r(5818),
                W = r.n(P);
            let K = (0, o.PA)((e) => {
                let { className: t, artist: r } = e,
                    o = (0, b.D)(),
                    {
                        wizard: { toggleArtistLike: i, isArtistLiked: n },
                    } = (0, S.g)(),
                    { id: _, name: u, coverUri: m } = r,
                    h = (0, s.useCallback)(() => {
                        i(_);
                    }, [i, _]),
                    f = n(_),
                    v = (0, s.useMemo)(
                        () =>
                            (0, a.jsx)(k.t, {
                                className: W().cover,
                                radius: 'round',
                                'data-test-id': d.e8.wizard.ARTIST_CARD,
                                children: (0, a.jsxs)(c.t, {
                                    radius: 'round',
                                    className: W().coverBlock,
                                    variant: 'default',
                                    onClick: h,
                                    withRipple: !1,
                                    withHover: !1,
                                    'aria-pressed': f,
                                    'aria-label': u,
                                    'data-test-id': d.e8.wizard.ARTIST_CARD_BUTTON,
                                    children: [
                                        (0, a.jsx)(j.B, { className: W().image, src: m || y.A.src, fit: 'cover', alt: u, withAvatarReplace: !!m, 'aria-hidden': !0 }),
                                        (0, a.jsx)('div', {
                                            className: (0, l.$)(W().like),
                                            children: (0, a.jsx)(z.t, { variant: 'likedVariant', size: 's', className: W().icon }),
                                        }),
                                    ],
                                }),
                            }),
                        [f, m, u, h],
                    );
                return (0, a.jsx)(T.M, {
                    ref: o,
                    className: (0, l.$)(W().root, { [W().root_selected]: f }, t),
                    textPosition: 'center',
                    title: (0, a.jsx)(A.t, {
                        'aria-hidden': !0,
                        className: W().name,
                        variant: 'div',
                        type: 'entity',
                        size: 'l',
                        weight: 'medium',
                        lineClamp: 2,
                        'data-test-id': d.e8.wizard.ARTIST_CARD_NAME,
                        children: u,
                    }),
                    view: v,
                    'data-test-id': d.Kq.artist.ARTIST_ITEM,
                });
            });
            var F = r(63442),
                B = r.n(F);
            let G = { [f.u.Desktop]: { start: 40, end: 40 }, [f.u.Mobile]: { start: 40, end: 40 } },
                V = (0, o.PA)((e) => {
                    let { onFinishSuccess: t } = e,
                        { formatMessage: r } = (0, i.A)(),
                        {
                            wizard: o,
                            settings: { isMobile: f, isWindowsApplication: b, isLinuxApplication: T },
                            experiments: z,
                        } = (0, S.g)(),
                        { notify: k } = (0, g.l)(),
                        j = (0, C.z)(),
                        [y, P] = (0, _.d)(),
                        W = (0, s.useRef)(!1),
                        F = z.checkExperiment(x.z.WebNextWizard3, 'on'),
                        V = (0, m.zb)(0),
                        H = (0, s.useMemo)(
                            () => (e) => {
                                var t;
                                if (!V.onTabChange || e === V.value) return;
                                V.onTabChange(e);
                                let r = null == (t = o.genres[e]) ? void 0 : t.id;
                                (o.setFilter(r), null == y || y.scrollTo({ top: 0 }));
                            },
                            [o, V, y],
                        ),
                        U = (0, s.useMemo)(() => {
                            switch (o.remainingLikesToFinish) {
                                case 0:
                                    return r({ id: 'wizard.button-done' });
                                case 1:
                                    return r({ id: 'wizard.button-one-more' });
                                default:
                                    return 0 === o.selectedArtistsQuantity ? r({ id: 'wizard.button-tune' }) : r({ id: 'wizard.button-little-more' });
                            }
                        }, [o.remainingLikesToFinish, o.selectedArtistsQuantity, r]),
                        Z = (0, s.useMemo)(
                            () =>
                                (0, a.jsx)(M.wI, {
                                    className: B().tabCarousel,
                                    ...V,
                                    onTabChange: H,
                                    isShimmerVisible: o.loadingState === R.G.PENDING,
                                    shimmer: (0, a.jsx)(M.zr, { isActive: !0, className: B().tabCarousel, count: f ? 2 : 3 }),
                                    children: o.genres.map((e, t) =>
                                        (0, a.jsx)(
                                            I.o,
                                            {
                                                className: (0, l.$)(B().filter, { [B().filter_selected]: t === V.value }),
                                                titleClassName: B().tabTitle,
                                                title: e.title,
                                                value: t,
                                            },
                                            t,
                                        ),
                                    ),
                                }),
                            [o.genres, V, H, o.loadingState, f],
                        ),
                        $ = (0, s.useCallback)(() => {
                            o.loadArtists(60);
                        }, [o]);
                    (0, s.useEffect)(() => {
                        o.filter && $();
                    }, [o.filter, $]);
                    let Y = (0, s.useCallback)(async () => {
                        (await o.loadGenres(), $());
                    }, [o, $]);
                    ((0, s.useEffect)(() => {
                        o.modal.isOpened && Y();
                    }, [o, o.modal.isOpened, Y]),
                        (0, s.useEffect)(() => {
                            o.loadingState === R.G.REJECT &&
                                (o.closeSession(), k((0, a.jsx)(L.h, { error: r({ id: 'error-messages.error-load-wizard' }) }), { containerId: v.u.ERROR }));
                        }, [o, o.loadGenres, o.loadingState, r, k]));
                    let X = (0, s.useMemo)(
                            () =>
                                (0, a.jsx)(h.t, {
                                    className: B().title,
                                    weight: 'bold',
                                    variant: 'h1',
                                    size: 'l',
                                    'data-test-id': d.e8.wizard.WIZARD_MODAL_TITLE,
                                    children: (0, a.jsx)(n.A, { id: 'wizard.modal-title' }),
                                }),
                            [],
                        ),
                        q = (0, s.useCallback)(async () => {
                            if (!W.current) {
                                W.current = !0;
                                try {
                                    ((await o.finish()) === w.F.OK && (await (null == t ? void 0 : t())), o.closeSession());
                                } finally {
                                    W.current = !1;
                                }
                            }
                        }, [t, o]);
                    return (
                        (0, s.useEffect)(
                            () => (
                                null == j ||
                                    j.addShortcutsListener(E.M.MAIN, p.l.CLOSE, () => {
                                        o.modal.isOpened && q();
                                    }),
                                () => {
                                    null == j || j.removeShortcutsListener(E.M.MAIN, p.l.CLOSE);
                                }
                            ),
                            [q, o.modal.isOpened, j],
                        ),
                        (0, a.jsxs)(u.a, {
                            className: (0, l.$)(B().root, { [B().root_withCustomControls]: b || T }),
                            headerClassName: B().modalHeader,
                            contentClassName: B().modalContent,
                            open: o.modal.isOpened,
                            onOpenChange: o.modal.onOpenChange,
                            onClose: q,
                            size: 'fullscreen',
                            placement: 'center',
                            labelClose: r({ id: 'interface-actions.close' }),
                            closeButtonDataTestId: d.e8.wizard.WIZARD_MODAL_CLOSE_BUTTON,
                            'data-test-id': d.e8.wizard.WIZARD_MODAL,
                            header: f ? X : void 0,
                            escapeKey: !1,
                            children: [
                                (0, a.jsxs)('div', {
                                    className: B().wrapper,
                                    children: [
                                        !f && X,
                                        (0, a.jsx)(A.t, {
                                            className: B().text,
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'normal',
                                            'data-test-id': d.e8.wizard.WIZARD_MODAL_TEXT,
                                            children: (0, a.jsx)(n.A, { id: 'wizard.modal-text' }),
                                        }),
                                        F &&
                                            (0, a.jsx)('div', {
                                                className: B().progress,
                                                children: (0, a.jsx)(A.t, {
                                                    variant: 'div',
                                                    size: 'm',
                                                    weight: 'normal',
                                                    lineClamp: 2,
                                                    'data-test-id': d.e8.wizard.WIZARD_MODAL_PROGRESS_TEXT,
                                                    children: o.progressText,
                                                }),
                                            }),
                                        (0, a.jsx)(c.t, {
                                            className: (0, l.$)(B().button, { [B().button_withProgress]: F }),
                                            size: f ? 'm' : 'l',
                                            iconPosition: 'right',
                                            radius: 'xxxl',
                                            color: 'primary',
                                            onClick: q,
                                            disabled: !o.canFinish,
                                            'data-test-id': d.e8.wizard.WIZARD_MODAL_BUTTON,
                                            children: (0, a.jsx)(A.t, { variant: 'div', size: 'm', weight: 'medium', children: U }),
                                        }),
                                    ],
                                }),
                                (0, a.jsxs)('div', {
                                    className: B().mainContainer,
                                    children: [
                                        (0, a.jsx)(O.F, { className: B().carousel, carouselElement: Z, scrollPadding: G }),
                                        (0, a.jsx)(D.$, {
                                            withFooter: !1,
                                            className: (0, l.$)(B().scrollContainer, B().important),
                                            itemContentCallback: (e) => {
                                                let t = o.artistsByGenre[e];
                                                if (!t) {
                                                    let e = r({ id: 'loading-messages.entity-is-loading' }, { entityName: r({ id: 'entity-names.artist' }) });
                                                    return (0, a.jsx)(N.V, { 'aria-label': e, round: !0, centered: !0 });
                                                }
                                                return (0, a.jsx)(K, { artist: t }, t.id);
                                            },
                                            data: o.artistsByGenre,
                                            endReached: $,
                                            listClassName: B().content,
                                            itemClassName: B().item,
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
        27403: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => a });
            let a = function (e, t, r) {
                var a = -1,
                    l = e.length;
                (t < 0 && (t = -t > l ? 0 : l + t), (r = r > l ? l : r) < 0 && (r += l), (l = t > r ? 0 : (r - t) >>> 0), (t >>>= 0));
                for (var o = Array(l); ++a < l;) o[a] = e[a + t];
                return o;
            };
        },
        41881: (e, t, r) => {
            'use strict';
            r.d(t, { k: () => i });
            var a = r(88800),
                l = r(53548),
                o = r(58779),
                s = r(32395);
            let i = (0, o.B)(
                { kind: 'provider', requiredProps: ['filterKey', 'filterValue', 'filterPos'], scope: 'filter' },
                ({ children: e, filterKey: t, filterPos: r, filterValue: o }) => {
                    let i = (0, l.useMemo)(() => ({ filterKey: t, filterPos: r, filterValue: o }), [t, r, o]);
                    return (0, a.jsx)(s.S, { value: i, children: e });
                },
            );
        },
        43969: (e) => {
            e.exports = {
                root: 'KidsPage_root__yycsJ',
                content: 'KidsPage_content__08pPR',
                header: 'KidsPage_header__2Gk2l',
                landing: 'KidsPage_landing__3QZZj',
                landing_onlyWizard: 'KidsPage_landing_onlyWizard__xKyDo',
                footer: 'KidsPage_footer__p7SVD',
                error: 'KidsPage_error__qa7Qo',
            };
        },
        44757: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { A: () => a }),
                (function (e) {
                    ((e.ALL = 'ALL_WAVES_TAB'), (e.LIKED = 'LIKED_WAVES_TAB'), (e.ROOMS = 'WAVE_ROOMS_TAB'));
                })(a || (a = {})));
        },
        49407: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { z: () => a }),
                (function (e) {
                    ((e.NONE = 'none'), (e.DEFAULT = 'default'), (e.CUSTOM = 'custom'));
                })(a || (a = {})));
        },
        50735: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { L: () => a }),
                (function (e) {
                    ((e.VIEW = 'VIEW'), (e.CLICK = 'CLICK'));
                })(a || (a = {})));
        },
        51318: (e, t, r) => {
            'use strict';
            r.d(t, { l: () => a });
            var a = (function (e) {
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
        53779: (e, t, r) => {
            'use strict';
            r.d(t, { _: () => l });
            var a = r(58522);
            let l = (e) => {
                var t, r, l, o;
                return (
                    !!Array.isArray(e.tabs.data) &&
                    1 === e.tabs.data.length &&
                    (null == (r = e.tabs.data[0]) || null == (t = r.blocks) ? void 0 : t.length) === 1 &&
                    (null == (o = e.tabs.data[0]) || null == (l = o.blocks[0]) ? void 0 : l.type) === a.t.WIZARD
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
        72113: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => _ });
            var a = r(12540),
                l = r(70767),
                o = r(5332),
                s = r(53548),
                i = r(88800),
                n = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                d = (e) => {
                    let { forwardRef: t, className: r, containerClassName: s, children: d, ..._ } = e,
                        c = (0, l.y)(t, null),
                        u = (0, o.L)({ listenIsScrolling: !0, elementRef: c });
                    return (0, i.jsx)('div', {
                        className: (0, a.t)(n.root, { [n.root_scrolling]: u, [n.root_notScrolling]: !u }, r),
                        ref: c,
                        ..._,
                        children: (0, i.jsx)('div', { className: (0, a.t)(n.container, s), children: d }),
                    });
                },
                _ = (0, s.forwardRef)((e, t) => (0, i.jsx)(d, { forwardRef: t, ...e }));
        },
        72193: (e, t, r) => {
            Promise.resolve().then(r.bind(r, 18509));
        },
        76978: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { J: () => a }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(a || (a = {})));
        },
        79418: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => f });
            var a = r(88800),
                l = r(65724),
                o = r(61013),
                s = r(53548);
            let i = (e) => {
                    let { style: t, forwardRef: r, context: l, ...o } = e,
                        s = (null == l ? void 0 : l.listAriaLabel) || void 0,
                        i = (null == l ? void 0 : l.listRole) || 'region';
                    return (0, a.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: i, 'aria-label': s, style: { ...t }, ref: r, ...o });
                },
                n = (0, s.forwardRef)((e, t) => (0, a.jsx)(i, { forwardRef: t, ...e }));
            var d = r(16434),
                _ = r.n(d);
            let c = (e) => {
                    let { style: t, forwardRef: r, withFooter: o, withHeader: s, withForceScroll: i, ...n } = e;
                    return (0, a.jsx)('div', {
                        className: (0, l.$)(_().scroller, { [_().scroller_withFooter]: o, [_().scroller_withHeader]: s, [_().scroller_withForceScroll]: i }),
                        style: { ...t },
                        ref: r,
                        ...n,
                        tabIndex: -1,
                    });
                },
                u = (0, s.forwardRef)((e, t) => (0, a.jsx)(c, { forwardRef: t, ...e }));
            var m = r(11689),
                h = r(75151);
            let A = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: r,
                            onRangeHandler: l,
                            debounceDurationInMs: o = 100,
                            totalCount: i = 0,
                            shouldTriggerRangeChangedOn: n = [],
                            endReached: d,
                            virtuosoRef: _,
                            ...c
                        } = e,
                        [u, A] = (0, s.useState)(null),
                        f = (0, s.useMemo)(
                            () =>
                                (0, m.A)((e) => {
                                    if ((null == l || l(e), n.length > 0 && A(e), t && r)) {
                                        let a = Math.floor(e.endIndex / t) + 1,
                                            l = Math.floor(e.startIndex / t);
                                        for (let e = l; e < a; e++) r(e);
                                    }
                                }, o),
                            [o, l, t, r, n],
                        );
                    (0, s.useEffect)(() => {
                        n.length > 0 && u && f(u);
                    }, n);
                    let v = (0, s.useMemo)(() => {
                        if (d)
                            return (0, m.A)((e) => {
                                d(e);
                            }, o);
                    }, [d, o]);
                    return (0, a.jsx)(h.sN, { ref: _, rangeChanged: f, totalCount: i, endReached: v, ...c });
                },
                f = (e) => {
                    let {
                            className: t,
                            customComponents: r,
                            onGetDataByPage: i,
                            onGetDataByRange: d,
                            itemClassName: c,
                            itemContentCallback: m,
                            listClassName: h,
                            overscan: f = 700,
                            pageSize: v = 20,
                            totalCount: g,
                            totalRequests: p,
                            debounceDurationInMs: E,
                            initialItemCount: C,
                            minInitialItemCount: S = 20,
                            handleRef: w,
                            alwaysShowScrollbar: x = !1,
                            testId: R,
                            isMobileLayout: L = !1,
                            shouldTriggerRangeChangedOn: O,
                            ...N
                        } = e,
                        [I, M] = (0, s.useState)(!1),
                        D = (0, s.useMemo)(
                            () =>
                                (0, o.A)((e) => {
                                    M(e);
                                }, 100),
                            [],
                        ),
                        b = (0, s.useMemo)(() => {
                            var e, t;
                            return L
                                ? {
                                      Scroller: u,
                                      List: null != (e = null == r ? void 0 : r.List) ? e : n,
                                      Item: null == r ? void 0 : r.Item,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: u,
                                      List: null != (t = null == r ? void 0 : r.List) ? t : n,
                                      Item: null == r ? void 0 : r.Item,
                                      Header: null == r ? void 0 : r.Header,
                                      Footer: null == r ? void 0 : r.Footer,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  };
                        }, [r, p, L]),
                        T = C ? Math.min(C, S) : void 0;
                    return (0, a.jsxs)('div', {
                        className: (0, l.$)(_().root, { [_().root_scrolling]: I || x, [_().root_notScrolling]: !I && !x }, t),
                        'data-test-id': R,
                        children: [
                            L && (null == r ? void 0 : r.Header) && r.Header(),
                            (0, a.jsx)(A, {
                                overscan: f,
                                components: b,
                                listClassName: h,
                                itemClassName: c,
                                isScrolling: D,
                                itemContent: m,
                                scrollerRef: w,
                                totalCount: g,
                                pageSize: v,
                                onPageHandler: i,
                                onRangeHandler: d,
                                debounceDurationInMs: E,
                                initialItemCount: T,
                                shouldTriggerRangeChangedOn: O,
                                ...N,
                            }),
                            L && (null == r ? void 0 : r.Footer) && r.Footer(),
                        ],
                    });
                };
        },
        83464: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { l: () => a }),
                (function (e) {
                    ((e.PLAYLIST_LIKED_TAB = 'liked_playlist_tab'), (e.PLAYLIST_CREATED_TAB = 'created_playlist_tab'));
                })(a || (a = {})));
        },
        85873: (e, t, r) => {
            'use strict';
            r.d(t, { a: () => m });
            var a = r(12540),
                l = r(5298),
                o = r(31006),
                s = r(19696),
                i = r(97674),
                n = r(20329),
                d = r(53548),
                _ = r(88800),
                c = r(87819),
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
                            open: r,
                            onOpenChange: m,
                            children: h,
                            className: A,
                            labelClose: f,
                            onClose: v,
                            placement: g = 'default',
                            size: p = 'default',
                            title: E,
                            header: C,
                            showHeader: S = !0,
                            headerClassName: w,
                            style: x,
                            contentClassName: R,
                            overlayClassName: L,
                            portalNode: O,
                            closeOnOutsidePress: N = !0,
                            withOverlay: I = !0,
                            withAnimation: M = !0,
                            closeButtonProps: D,
                            closeButtonDataTestId: b,
                            containerProps: T,
                            titleDataTestId: z,
                            escapeKey: k = !0,
                            lockScroll: j = !0,
                            overlayColor: y = 'transparent',
                            isMobile: P,
                            disableFocusTrap: W = !1,
                            disableGuards: K = !1,
                            restoreFocus: F = !0,
                            enableSwipe: B = !1,
                            swipableProps: G = {},
                            transitionDuration: V = 300,
                            customCloseButton: H,
                            ...U
                        } = e,
                        [Z, $] = (0, d.useState)(t),
                        Y = (0, d.useRef)(null),
                        X = null != r ? r : Z,
                        { context: q, refs: J } = (0, c.we)({ open: X, onOpenChange: null != m ? m : $ }),
                        { handlers: Q } = (({ ref: e, swipeableProps: t = {}, onClose: r, disableSwipe: a, placement: l, threshold: o }) => {
                            let s = (0, d.useMemo)(() => {
                                switch (l) {
                                    case 'default':
                                    default:
                                        return n.t.BOTTOM;
                                    case 'right':
                                        return n.t.RIGHT;
                                }
                            }, [l]);
                            return (0, n.n)({ ref: e, swipeableProps: t, onClose: r, disableSwipe: a, placement: s, threshold: o });
                        })({ ref: J.floating, onClose: v, placement: g, disableSwipe: !B || !P || 'center' === g, swipeableProps: { ...G, preventScrollOnSwipe: B } }),
                        ee = (0, c.SV)([J.setFloating, null == Q ? void 0 : Q.ref]),
                        et = (0, c.It)(q),
                        er = (0, c.s9)(q, { outsidePressEvent: 'mousedown', outsidePress: N, escapeKey: k }),
                        ea = (0, c.kp)(q),
                        { getFloatingProps: el } = (0, c.bv)([et, er, ea]),
                        { status: eo } = (0, c.$X)(q),
                        [es, ei] = (() => {
                            switch (g) {
                                case 'default':
                                    return ['translate(-50%, 10%)', 'translate(-50%, 0)'];
                                case 'center':
                                    return ['translate(-50%, -40%)', 'translate(-50%, -50%)'];
                                case 'right':
                                    return 'u' > typeof document && 'rtl' === document.dir ? ['translateX(-5%)', 'translateX(0)'] : ['translateX(5%)', 'translateX(0)'];
                            }
                        })(),
                        { isMounted: en, styles: ed } = (0, c.DL)(q, { initial: { opacity: 0, transform: es }, open: { opacity: 1, transform: ei }, duration: V }),
                        e_ = (0, d.useMemo)(() => {
                            var e;
                            return {
                                ...x,
                                '--header-height': Y.current ? ''.concat(null == (e = Y.current) ? void 0 : e.clientHeight, 'px') : 0,
                                ...(M ? ed : {}),
                                ...(P && (X || 'close' === eo) && 'center' !== g ? { insetInline: 0, insetBlockEnd: 0, transform: 'none' } : {}),
                                onMouseDown: null == Q ? void 0 : Q.onMouseDown,
                            };
                        }, [x, M, ed, X, null == Q ? void 0 : Q.onMouseDown, P, eo, g]),
                        ec = (0, d.useCallback)((e) => {
                            e.stopPropagation();
                        }, []);
                    return en
                        ? (0, _.jsxs)(c.XF, {
                              root: null != O ? O : void 0,
                              children: [
                                  I && (0, _.jsx)(c.zR, { className: (0, a.t)(u.overlay, L, u['overlay_'.concat(y)]), onClick: ec }),
                                  (0, _.jsx)(c.s3, {
                                      context: q,
                                      guards: !K,
                                      modal: !W,
                                      returnFocus: F,
                                      children: (0, _.jsx)(l.t, {
                                          enabled: j && X,
                                          children: (0, _.jsxs)('div', {
                                              ...U,
                                              ref: ee,
                                              ...el(),
                                              'aria-modal': !W,
                                              style: e_,
                                              className: (0, a.t)(
                                                  u.root,
                                                  u['root_size_'.concat(p)],
                                                  u['root_placement_'.concat(g)],
                                                  { [u.root_withBlackShadow]: I && 'full' === y },
                                                  A,
                                              ),
                                              ...T,
                                              children: [
                                                  S &&
                                                      (0, _.jsxs)('header', {
                                                          className: (0, a.t)(u.header, w),
                                                          ref: Y,
                                                          children: [
                                                              E && (0, _.jsx)(i.t, { className: u.title, variant: 'h3', 'data-test-id': z, children: E }),
                                                              C,
                                                              null != H
                                                                  ? H
                                                                  : (0, _.jsx)(o.t, {
                                                                        radius: 'round',
                                                                        size: 'xxs',
                                                                        icon: (0, _.jsx)(s.t, { variant: 'close', size: 'xxs' }),
                                                                        onClick: v,
                                                                        'aria-label': f,
                                                                        className: u.closeButton,
                                                                        'data-test-id': b,
                                                                        ...D,
                                                                        color: 'secondary',
                                                                    }),
                                                          ],
                                                      }),
                                                  (0, _.jsx)('div', { className: (0, a.t)(u.content, { [u.content_withHeader]: S }, R), children: h }),
                                              ],
                                          }),
                                      }),
                                  }),
                              ],
                          })
                        : null;
                };
        },
        89882: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { H: () => a }),
                (function (e) {
                    ((e.LIKED_WAVE = 'liked_wave_item'), (e.WAVE_ROOM = 'wave_room_item'));
                })(a || (a = {})));
        },
        99150: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { R: () => a }),
                (function (e) {
                    ((e.RADIAL = 'RADIAL'), (e.STACK = 'STACK'));
                })(a || (a = {})));
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 5395, 3089, 3418, 692, 5767, 4316, 5926, 3776, 1191, 4119, 7074, 5389, 2211, 4604, 7859, 9609, 3377, 1138, 893, 6252, 3076, 727, 5696, 6706, 4771,
                4487, 4454, 3075, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 3098, 1924, 9638, 577, 1223, 3881, 7026, 5200, 1424, 3317, 5847, 2591, 3291, 79,
                467, 3563, 9110, 6820, 6542, 6939, 1401, 5772, 763, 2670, 7358,
            ],
            () => e((e.s = 72193)),
        ),
            (_N_E = e.O()));
    },
]);

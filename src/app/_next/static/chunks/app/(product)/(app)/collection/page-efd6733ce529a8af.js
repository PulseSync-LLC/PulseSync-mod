(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8143],
    {
        1606: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { n: () => a }),
                (function (e) {
                    ((e.ALBUM = 'album_tab'), (e.PRESAVED_ALBUM = 'presaved_album_tab'));
                })(a || (a = {})));
        },
        5295: (e, t, r) => {
            'use strict';
            r.d(t, { e: () => o });
            var a = r(54683);
            let o = (e, t, r) => {
                let o = null != t ? t : a.wT,
                    i = null != r ? r : a.by,
                    l = (0, a.de)((0, a.aq)(e), o, i),
                    n = Math.round(255 * l[0]),
                    s = Math.round(255 * l[1]),
                    c = Math.round(255 * l[2]);
                return 'rgb('.concat(n, ', ').concat(s, ', ').concat(c, ')');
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
        7887: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { E: () => a }),
                (function (e) {
                    ((e.KIDS = 'kids'), (e.BOOKMATE = 'bookmate'));
                })(a || (a = {})));
        },
        11558: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => d });
            var a = r(27403),
                o = r(21891),
                i = r(9330),
                l = 1 / 0;
            let n = function (e) {
                var t,
                    r = (t = e) ? ((t = (0, i.A)(t)) === l || t === -l ? (t < 0 ? -1 : 1) * 17976931348623157e292 : t == t ? t : 0) : 0 === t ? t : 0,
                    a = r % 1;
                return r == r ? (a ? r - a : r) : 0;
            };
            var s = Math.ceil,
                c = Math.max;
            let d = function (e, t, r) {
                t = (r ? (0, o.A)(e, t, r) : void 0 === t) ? 1 : c(n(t), 0);
                var i = null == e ? 0 : e.length;
                if (!i || t < 1) return [];
                for (var l = 0, d = 0, _ = Array(s(i / t)); l < i;) _[d++] = (0, a.A)(e, l, (l += t));
                return _;
            };
        },
        12771: (e, t, r) => {
            (Promise.resolve().then(r.bind(r, 57328)),
                Promise.resolve().then(r.bind(r, 29681)),
                Promise.resolve().then(r.bind(r, 20551)),
                Promise.resolve().then(r.bind(r, 8679)),
                Promise.resolve().then(r.bind(r, 64546)));
        },
        13187: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => l });
            var a = r(84961),
                o = r(53548),
                i = r(72288);
            let l = (0, a.PA)(() => {
                let { wizard: e } = (0, i.g)(),
                    { recordToPersist: t } = e.refresh;
                return (
                    (0, o.useEffect)(() => {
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
        20129: (e, t, r) => {
            'use strict';
            r.d(t, { p: () => U });
            var a = r(88800),
                o = r(65724),
                i = r(84961),
                l = r(53548),
                n = r(50987),
                s = r(74648),
                c = r(17392),
                d = r(88542),
                _ = r(31006),
                u = r(85873),
                m = r(85491),
                h = r(97674),
                C = r(24767),
                p = r(32353),
                A = r(29595),
                f = r(74965),
                g = r(51318),
                v = r(17071),
                E = r(38860),
                x = r(72288),
                L = r(27506),
                w = r(97956),
                O = r(74773),
                b = r(66943),
                T = r(53132),
                N = r(37770),
                R = r(87366),
                S = r(76099),
                j = r(79418),
                k = r(84807),
                I = r(71142),
                M = r(19696),
                y = r(15757),
                P = r(81877),
                D = r(60978),
                z = r(5818),
                W = r.n(z);
            let B = (0, i.PA)((e) => {
                let { className: t, artist: r } = e,
                    i = (0, k.D)(),
                    {
                        wizard: { toggleArtistLike: n, isArtistLiked: s },
                    } = (0, x.g)(),
                    { id: d, name: u, coverUri: m } = r,
                    h = (0, l.useCallback)(() => {
                        n(d);
                    }, [n, d]),
                    p = s(d),
                    A = (0, l.useMemo)(
                        () =>
                            (0, a.jsx)(y.t, {
                                className: W().cover,
                                radius: 'round',
                                'data-test-id': c.e8.wizard.ARTIST_CARD,
                                children: (0, a.jsxs)(_.t, {
                                    radius: 'round',
                                    className: W().coverBlock,
                                    variant: 'default',
                                    onClick: h,
                                    withRipple: !1,
                                    withHover: !1,
                                    'aria-pressed': p,
                                    'aria-label': u,
                                    'data-test-id': c.e8.wizard.ARTIST_CARD_BUTTON,
                                    children: [
                                        (0, a.jsx)(P.B, { className: W().image, src: m || D.A.src, fit: 'cover', alt: u, withAvatarReplace: !!m, 'aria-hidden': !0 }),
                                        (0, a.jsx)('div', {
                                            className: (0, o.$)(W().like),
                                            children: (0, a.jsx)(M.t, { variant: 'likedVariant', size: 's', className: W().icon }),
                                        }),
                                    ],
                                }),
                            }),
                        [p, m, u, h],
                    );
                return (0, a.jsx)(I.M, {
                    ref: i,
                    className: (0, o.$)(W().root, { [W().root_selected]: p }, t),
                    textPosition: 'center',
                    title: (0, a.jsx)(C.t, {
                        'aria-hidden': !0,
                        className: W().name,
                        variant: 'div',
                        type: 'entity',
                        size: 'l',
                        weight: 'medium',
                        lineClamp: 2,
                        'data-test-id': c.e8.wizard.ARTIST_CARD_NAME,
                        children: u,
                    }),
                    view: A,
                    'data-test-id': c.Kq.artist.ARTIST_ITEM,
                });
            });
            var H = r(63442),
                F = r.n(H);
            let G = { [p.u.Desktop]: { start: 40, end: 40 }, [p.u.Mobile]: { start: 40, end: 40 } },
                U = (0, i.PA)((e) => {
                    let { onFinishSuccess: t } = e,
                        { formatMessage: r } = (0, n.A)(),
                        {
                            wizard: i,
                            settings: { isMobile: p, isWindowsApplication: k, isLinuxApplication: I },
                            experiments: M,
                        } = (0, x.g)(),
                        { notify: y } = (0, f.l)(),
                        P = (0, E.z)(),
                        [D, z] = (0, d.d)(),
                        W = (0, l.useRef)(!1),
                        H = M.checkExperiment(w.z.WebNextWizard3, 'on'),
                        U = (0, m.zb)(0),
                        V = (0, l.useMemo)(
                            () => (e) => {
                                var t;
                                if (!U.onTabChange || e === U.value) return;
                                U.onTabChange(e);
                                let r = null == (t = i.genres[e]) ? void 0 : t.id;
                                (i.setFilter(r), null == D || D.scrollTo({ top: 0 }));
                            },
                            [i, U, D],
                        ),
                        K = (0, l.useMemo)(() => {
                            switch (i.remainingLikesToFinish) {
                                case 0:
                                    return r({ id: 'wizard.button-done' });
                                case 1:
                                    return r({ id: 'wizard.button-one-more' });
                                default:
                                    return 0 === i.selectedArtistsQuantity ? r({ id: 'wizard.button-tune' }) : r({ id: 'wizard.button-little-more' });
                            }
                        }, [i.remainingLikesToFinish, i.selectedArtistsQuantity, r]),
                        $ = (0, l.useMemo)(
                            () =>
                                (0, a.jsx)(S.wI, {
                                    className: F().tabCarousel,
                                    ...U,
                                    onTabChange: V,
                                    isShimmerVisible: i.loadingState === O.G.PENDING,
                                    shimmer: (0, a.jsx)(S.zr, { isActive: !0, className: F().tabCarousel, count: p ? 2 : 3 }),
                                    children: i.genres.map((e, t) =>
                                        (0, a.jsx)(
                                            R.o,
                                            {
                                                className: (0, o.$)(F().filter, { [F().filter_selected]: t === U.value }),
                                                titleClassName: F().tabTitle,
                                                title: e.title,
                                                value: t,
                                            },
                                            t,
                                        ),
                                    ),
                                }),
                            [i.genres, U, V, i.loadingState, p],
                        ),
                        Y = (0, l.useCallback)(() => {
                            i.loadArtists(60);
                        }, [i]);
                    (0, l.useEffect)(() => {
                        i.filter && Y();
                    }, [i.filter, Y]);
                    let Z = (0, l.useCallback)(async () => {
                        (await i.loadGenres(), Y());
                    }, [i, Y]);
                    ((0, l.useEffect)(() => {
                        i.modal.isOpened && Z();
                    }, [i, i.modal.isOpened, Z]),
                        (0, l.useEffect)(() => {
                            i.loadingState === O.G.REJECT &&
                                (i.closeSession(), y((0, a.jsx)(b.h, { error: r({ id: 'error-messages.error-load-wizard' }) }), { containerId: A.u.ERROR }));
                        }, [i, i.loadGenres, i.loadingState, r, y]));
                    let X = (0, l.useMemo)(
                            () =>
                                (0, a.jsx)(h.t, {
                                    className: F().title,
                                    weight: 'bold',
                                    variant: 'h1',
                                    size: 'l',
                                    'data-test-id': c.e8.wizard.WIZARD_MODAL_TITLE,
                                    children: (0, a.jsx)(s.A, { id: 'wizard.modal-title' }),
                                }),
                            [],
                        ),
                        q = (0, l.useCallback)(async () => {
                            if (!W.current) {
                                W.current = !0;
                                try {
                                    ((await i.finish()) === L.F.OK && (await (null == t ? void 0 : t())), i.closeSession());
                                } finally {
                                    W.current = !1;
                                }
                            }
                        }, [t, i]);
                    return (
                        (0, l.useEffect)(
                            () => (
                                null == P ||
                                    P.addShortcutsListener(v.M.MAIN, g.l.CLOSE, () => {
                                        i.modal.isOpened && q();
                                    }),
                                () => {
                                    null == P || P.removeShortcutsListener(v.M.MAIN, g.l.CLOSE);
                                }
                            ),
                            [q, i.modal.isOpened, P],
                        ),
                        (0, a.jsxs)(u.a, {
                            className: (0, o.$)(F().root, { [F().root_withCustomControls]: k || I }),
                            headerClassName: F().modalHeader,
                            contentClassName: F().modalContent,
                            open: i.modal.isOpened,
                            onOpenChange: i.modal.onOpenChange,
                            onClose: q,
                            size: 'fullscreen',
                            placement: 'center',
                            labelClose: r({ id: 'interface-actions.close' }),
                            closeButtonDataTestId: c.e8.wizard.WIZARD_MODAL_CLOSE_BUTTON,
                            'data-test-id': c.e8.wizard.WIZARD_MODAL,
                            header: p ? X : void 0,
                            escapeKey: !1,
                            children: [
                                (0, a.jsxs)('div', {
                                    className: F().wrapper,
                                    children: [
                                        !p && X,
                                        (0, a.jsx)(C.t, {
                                            className: F().text,
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'normal',
                                            'data-test-id': c.e8.wizard.WIZARD_MODAL_TEXT,
                                            children: (0, a.jsx)(s.A, { id: 'wizard.modal-text' }),
                                        }),
                                        H &&
                                            (0, a.jsx)('div', {
                                                className: F().progress,
                                                children: (0, a.jsx)(C.t, {
                                                    variant: 'div',
                                                    size: 'm',
                                                    weight: 'normal',
                                                    lineClamp: 2,
                                                    'data-test-id': c.e8.wizard.WIZARD_MODAL_PROGRESS_TEXT,
                                                    children: i.progressText,
                                                }),
                                            }),
                                        (0, a.jsx)(_.t, {
                                            className: (0, o.$)(F().button, { [F().button_withProgress]: H }),
                                            size: p ? 'm' : 'l',
                                            iconPosition: 'right',
                                            radius: 'xxxl',
                                            color: 'primary',
                                            onClick: q,
                                            disabled: !i.canFinish,
                                            'data-test-id': c.e8.wizard.WIZARD_MODAL_BUTTON,
                                            children: (0, a.jsx)(C.t, { variant: 'div', size: 'm', weight: 'medium', children: K }),
                                        }),
                                    ],
                                }),
                                (0, a.jsxs)('div', {
                                    className: F().mainContainer,
                                    children: [
                                        (0, a.jsx)(T.F, { className: F().carousel, carouselElement: $, scrollPadding: G }),
                                        (0, a.jsx)(j.$, {
                                            withFooter: !1,
                                            className: (0, o.$)(F().scrollContainer, F().important),
                                            itemContentCallback: (e) => {
                                                let t = i.artistsByGenre[e];
                                                if (!t) {
                                                    let e = r({ id: 'loading-messages.entity-is-loading' }, { entityName: r({ id: 'entity-names.artist' }) });
                                                    return (0, a.jsx)(N.V, { 'aria-label': e, round: !0, centered: !0 });
                                                }
                                                return (0, a.jsx)(B, { artist: t }, t.id);
                                            },
                                            data: i.artistsByGenre,
                                            endReached: Y,
                                            listClassName: F().content,
                                            itemClassName: F().item,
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
        27403: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => a });
            let a = function (e, t, r) {
                var a = -1,
                    o = e.length;
                (t < 0 && (t = -t > o ? 0 : o + t), (r = r > o ? o : r) < 0 && (r += o), (o = t > r ? 0 : (r - t) >>> 0), (t >>>= 0));
                for (var i = Array(o); ++a < o;) i[a] = e[a + t];
                return i;
            };
        },
        29681: (e, t, r) => {
            'use strict';
            r.d(t, { CollectionPage: () => et });
            var a = r(88800),
                o = r(65724),
                i = r(84961),
                l = r(53548),
                n = r(50987),
                s = r(80822),
                c = r(37848),
                d = r(17392),
                _ = r(23706),
                u = r(18755),
                m = r(72113),
                h = r(53779),
                C = r(25772),
                p = r(14847),
                A = r(20129),
                f = r(13187),
                g = r(67858),
                v = r(69630),
                E = r(98427),
                x = r(44230),
                L = r(37670),
                w = r(72288),
                O = r(98904),
                b = r(60266),
                T = r(34726),
                N = r.n(T),
                R = r(26732),
                S = r(31266),
                j = r(94394),
                k = r(33580),
                I = r(97956),
                M = r(74648),
                y = r(97674),
                P = r(24767),
                D = r(5295),
                z = r(63807),
                W = r(94398),
                B = r(7600),
                H = r(84807),
                F = r(31006),
                G = r(78940),
                U = r(48360),
                V = r(90286),
                K = r.n(V);
            let $ = (0, i.PA)((e) => {
                let { chatUrl: t, className: r } = e,
                    { user: i, paywall: c, lumen: _ } = (0, w.g)(),
                    { formatMessage: m } = (0, n.A)(),
                    h = (0, G.Z)(t),
                    C = (0, B.S)(),
                    p = (0, H.D)(),
                    A = m({ id: 'collection.lumen-chat' });
                (0, l.useEffect)(() => {
                    _.isNeededToLoad && _.getData();
                }, [_, _.isNeededToLoad]);
                let f = (0, u.c)((e) => {
                    if ((e.stopPropagation(), C({ to: s.AppScreen.LumenChat, deepLink: t }), !i.hasPlus)) return void c.openModal();
                    h(e);
                });
                return (0, a.jsx)(F.t, {
                    ref: p,
                    className: (0, o.$)(K().root, r),
                    variant: 'text',
                    withRipple: !1,
                    onClick: f,
                    'aria-label': A,
                    'data-test-id': d.Xk.collection.COLLECTION_LUMEN_BUTTON,
                    children: (0, a.jsx)(U.$, { variant: 'faceCover', size: 'orig', className: K().image, fit: 'contain' }),
                });
            });
            var Y = r(42044),
                Z = r.n(Y);
            let X = (0, i.PA)((e) => {
                let { chatUrl: t, isCollectionColorVisible: r } = e,
                    { user: i } = (0, w.g)(),
                    { formatMessage: s } = (0, n.A)(),
                    { isScrolling: c, isHeaderHidden: d } = (0, l.useContext)(z.B),
                    _ = !c && !d,
                    u = (0, l.useMemo)(() => {
                        if (r && i.collectionHue) return { '--collection-color': (0, D.e)(i.collectionHue) };
                    }, [r, i.collectionHue]),
                    m = (0, l.useMemo)(
                        () => ({
                            color: (e) =>
                                (0, a.jsx)(W.k, {
                                    title: s({ id: 'collection.collection-color-title' }),
                                    description: s({ id: 'collection.collection-color-description' }),
                                    placement: 'right',
                                    children: (0, a.jsx)('span', { className: Z().collectionColor, style: u, children: e }),
                                }),
                        }),
                        [u, s],
                    );
                return (0, a.jsx)('header', {
                    className: (0, o.$)(Z().root, Z().staticHeader),
                    children: (0, a.jsxs)('div', {
                        className: (0, o.$)(Z().staticContent, { [Z().staticContent_hidden]: !_ }),
                        children: [
                            (0, a.jsxs)('div', {
                                className: Z().title,
                                children: [
                                    (0, a.jsx)(y.t, { variant: 'h1', weight: 'bold', size: 'xl', children: (0, a.jsx)(M.A, { id: 'entity-names.collection' }) }),
                                    r &&
                                        (0, a.jsx)(P.t, {
                                            className: Z().description,
                                            variant: 'div',
                                            size: 'm',
                                            children: (0, a.jsx)(M.A, { id: 'collection.collection-color', values: m }),
                                        }),
                                ],
                            }),
                            t && _ && (0, a.jsx)($, { chatUrl: t }),
                        ],
                    }),
                });
            });
            var q = r(93317);
            let J = (e) => {
                    let { chatUrl: t } = e,
                        { isScrolling: r, scrollElement: i, title: n } = (0, l.useContext)(z.B),
                        s = (0, u.c)(() => {
                            (null != i ? i : window).scrollTo({ top: 0, behavior: 'smooth' });
                        });
                    return (0, a.jsx)('div', {
                        className: Z().root,
                        onClick: s,
                        children: (0, a.jsx)(q.Y, {
                            variant: q.V.STICKY,
                            'aria-hidden': !r,
                            stickyClassName: (0, o.$)(Z().stickyHeader, Z().important, { [Z().stickyHeader_withLumen]: t }),
                            stickyChild: (0, a.jsxs)(a.Fragment, {
                                children: [
                                    (0, a.jsx)(y.t, {
                                        className: Z().stickyTitle,
                                        variant: 'h2',
                                        weight: 'bold',
                                        size: 's',
                                        lineClamp: 1,
                                        'aria-hidden': !0,
                                        children: n,
                                    }),
                                    t && r && (0, a.jsx)($, { chatUrl: t, className: Z().stickyLumen }),
                                ],
                            }),
                        }),
                    });
                },
                Q = (0, i.PA)((e) => {
                    let { isCollectionColorVisible: t } = e,
                        r = (() => {
                            var e, t;
                            let { experiments: r } = (0, w.g)(),
                                a = r.getExperiment(I.z.WebNextLumenCollectionEntryPoint),
                                o = (null == a || null == (e = a.value) ? void 0 : e.title) === 'on',
                                i = null == a || null == (t = a.value) ? void 0 : t.chat_url;
                            if (!o || 'string' != typeof i) return;
                            let l = (0, k.Rj)(i, { allowedProtocols: new Set([k.cy.HTTPS]) });
                            if (l.isAllowed) return l.url.href;
                        })();
                    return (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(X, { chatUrl: r, isCollectionColorVisible: t }), (0, a.jsx)(J, { chatUrl: r })] });
                }),
                ee = (e) =>
                    (0, a.jsx)(R.h, {
                        tabId: '',
                        tabPos: 0,
                        isTabSelectedByDefault: !1,
                        children: (0, a.jsx)(S.F, {
                            blockId: s.EntityTypes.LumenEntryPoint,
                            blockType: s.EntityTypes.LumenEntryPoint,
                            blockPosX: 1,
                            blockPosY: 1,
                            objectsCount: 1,
                            children: (0, a.jsx)(j.B, {
                                objectType: s.DomainObjectType.Lumen,
                                objectId: '',
                                objectPosX: 1,
                                objectPosY: 1,
                                children: (0, a.jsx)(Q, { ...e }),
                            }),
                        }),
                    }),
                et = (0, i.PA)(() => {
                    let { collection: e, user: t, library: r } = (0, w.g)(),
                        { contentScrollRef: i, setContentScrollRef: T } = (0, x.g)(),
                        { formatMessage: R } = (0, n.A)(),
                        S = !e.landing.isRejected && !!t.collectionHue;
                    ((0, l.useEffect)(() => () => e.landing.reset(), [e.landing]), (0, L.J)(e.landing.isResolved));
                    let j = (0, h._)(e.landing),
                        k = (0, u.c)(() => {
                            if (e.landing.isLoaded) return e.landing.getSkeleton({ id: _.p.WEB_COLLECTION }, { preloadBlocksCount: 2, withWizardRefresh: !0 });
                        });
                    if (((0, g.y)(k), e.landing.isNeededToLoad)) {
                        let t = r.getData();
                        (0, l.use)(Promise.allSettled([e.landing.getSkeleton({ id: _.p.WEB_COLLECTION }, { preloadBlocksCount: 2, withWizardRefresh: !0 }), t]));
                    }
                    return (0, a.jsxs)(c.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: s.AppScreen.CollectionLandingScreen,
                        pageIdForFrom: E.b.OWN_COLLECTION,
                        children: [
                            (0, a.jsxs)(v.h, {
                                scrollElement: i,
                                outerTitle: R({ id: 'entity-names.collection' }),
                                children: [
                                    (0, a.jsx)(ee, { isCollectionColorVisible: S }),
                                    (0, a.jsxs)(m.N, {
                                        className: (0, o.$)(N().root, { [N().root_withCollectionColor]: S }),
                                        containerClassName: N().content,
                                        ref: T,
                                        children: [
                                            (0, a.jsx)('div', {
                                                className: (0, o.$)(N().landing, { [N().landing_onlyWizard]: j }),
                                                'data-test-id': d.Xk.collection.COLLECTION_PAGE,
                                                children: (0, a.jsx)(C.E, {
                                                    landing: e.landing,
                                                    errorComponent: (0, a.jsx)(p.SomethingWentWrong, { className: N().error, withBackwardControl: !1 }),
                                                }),
                                            }),
                                            (0, a.jsx)(b.A, { children: (0, a.jsx)(O.w, { className: N().footer }) }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, a.jsx)(f.D, {}),
                            (0, a.jsx)(A.p, { onFinishSuccess: k }),
                        ],
                    });
                });
        },
        34726: (e) => {
            e.exports = {
                root: 'CollectionPage_root__CZAxL',
                root_withCollectionColor: 'CollectionPage_root_withCollectionColor__4kV02',
                content: 'CollectionPage_content__c3f8z',
                landing: 'CollectionPage_landing__B4jW_',
                landing_onlyWizard: 'CollectionPage_landing_onlyWizard__umeEK',
                footer: 'CollectionPage_footer__9kzD0',
                footer_onlyWizard: 'CollectionPage_footer_onlyWizard__FxCwa',
                error: 'CollectionPage_error__xs4ZH',
            };
        },
        41039: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { Q: () => a }),
                (function (e) {
                    ((e.FROM_ALBUM_COVER = 'from-album-cover'), (e.FROM_ARTIST_PHOTOS = 'from-artist-photos'), (e.PIC = 'pic'), (e.MOSAIC = 'mosaic'));
                })(a || (a = {})));
        },
        41881: (e, t, r) => {
            'use strict';
            r.d(t, { k: () => n });
            var a = r(88800),
                o = r(53548),
                i = r(58779),
                l = r(32395);
            let n = (0, i.B)(
                { kind: 'provider', requiredProps: ['filterKey', 'filterValue', 'filterPos'], scope: 'filter' },
                ({ children: e, filterKey: t, filterPos: r, filterValue: i }) => {
                    let n = (0, o.useMemo)(() => ({ filterKey: t, filterPos: r, filterValue: i }), [t, r, i]);
                    return (0, a.jsx)(l.S, { value: n, children: e });
                },
            );
        },
        42044: (e) => {
            e.exports = {
                root: 'CollectionPageHeader_root__w7O2V',
                staticHeader: 'CollectionPageHeader_staticHeader__AySwR',
                staticContent: 'CollectionPageHeader_staticContent__hw1c8',
                staticContent_hidden: 'CollectionPageHeader_staticContent_hidden__xwfkN',
                stickyHeader: 'CollectionPageHeader_stickyHeader__sRA5m',
                important: 'CollectionPageHeader_important__vAeIM',
                stickyHeader_withLumen: 'CollectionPageHeader_stickyHeader_withLumen__I0vVu',
                stickyTitle: 'CollectionPageHeader_stickyTitle__E8CFd',
                title: 'CollectionPageHeader_title__7jMY7',
                description: 'CollectionPageHeader_description__HkJfi',
                collectionColor: 'CollectionPageHeader_collectionColor__gwUiT',
                stickyLumen: 'CollectionPageHeader_stickyLumen__5BWAu',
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
        45361: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { w: () => a }), ((a || (a = {})).SMART_PREVIEW = 'smart_preview'));
        },
        48360: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => n });
            var a = r(88800),
                o = r(84961),
                i = r(74402),
                l = r(55750);
            let n = (0, o.PA)((e) => {
                let { variant: t = 'cover', ...r } = e,
                    { uri: o, fallback: n } = (0, l.x)()[t];
                return (0, a.jsx)(i._, { ...r, src: o, fallbackSrc: n, draggable: !1, withAvatarReplace: !0, withFallback: !1, withLoadingIndicator: !1 });
            });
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
            r.d(t, { _: () => o });
            var a = r(58522);
            let o = (e) => {
                var t, r, o, i;
                return (
                    !!Array.isArray(e.tabs.data) &&
                    1 === e.tabs.data.length &&
                    (null == (r = e.tabs.data[0]) || null == (t = r.blocks) ? void 0 : t.length) === 1 &&
                    (null == (i = e.tabs.data[0]) || null == (o = i.blocks[0]) ? void 0 : o.type) === a.t.WIZARD
                );
            };
        },
        61180: (e, t, r) => {
            'use strict';
            r.d(t, { Q: () => i, q: () => o });
            let a = new Set(),
                o = (e) => (
                    a.add(e),
                    () => {
                        a.delete(e);
                    }
                ),
                i = () => {
                    a.forEach((e) => {
                        e();
                    });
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
        67858: (e, t, r) => {
            'use strict';
            r.d(t, { y: () => i });
            var a = r(53548);
            r(30282);
            var o = r(61180);
            let i = (e) => {
                (0, a.useEffect)(() => (0, o.q)(e), [e]);
            };
        },
        72113: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => d });
            var a = r(12540),
                o = r(70767),
                i = r(5332),
                l = r(53548),
                n = r(88800),
                s = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                c = (e) => {
                    let { forwardRef: t, className: r, containerClassName: l, children: c, ...d } = e,
                        _ = (0, o.y)(t, null),
                        u = (0, i.L)({ listenIsScrolling: !0, elementRef: _ });
                    return (0, n.jsx)('div', {
                        className: (0, a.t)(s.root, { [s.root_scrolling]: u, [s.root_notScrolling]: !u }, r),
                        ref: _,
                        ...d,
                        children: (0, n.jsx)('div', { className: (0, a.t)(s.container, l), children: c }),
                    });
                },
                d = (0, l.forwardRef)((e, t) => (0, n.jsx)(c, { forwardRef: t, ...e }));
        },
        76978: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { J: () => a }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(a || (a = {})));
        },
        77451: (e, t, r) => {
            'use strict';
            r.d(t, { Jt: () => i, TF: () => n, hZ: () => l });
            var a = function () {
                return (a =
                    Object.assign ||
                    function (e) {
                        for (var t, r = 1, a = arguments.length; r < a; r++)
                            for (var o in (t = arguments[r])) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
                        return e;
                    }).apply(this, arguments);
            };
            function o(e, t) {
                if (!t) return '';
                var r = '; ' + e;
                return !0 === t ? r : r + '=' + t;
            }
            function i(e) {
                return (function (e) {
                    for (var t = {}, r = e ? e.split('; ') : [], a = 0; a < r.length; a++) {
                        var o = r[a].split('='),
                            i = o.slice(1).join('=');
                        '"' === i[0] && (i = i.slice(1, -1));
                        try {
                            t[decodeURIComponent(o[0])] = i.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
                        } catch (e) {}
                    }
                    return t;
                })(document.cookie)[e];
            }
            function l(e, t, r) {
                var i;
                document.cookie =
                    ((i = a({ path: '/' }, r)),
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
                                o('Expires', e.expires ? e.expires.toUTCString() : '') +
                                o('Domain', e.domain) +
                                o('Path', e.path) +
                                o('Secure', e.secure) +
                                o('SameSite', e.sameSite)
                            );
                        })(i));
            }
            function n(e, t) {
                l(e, '', a(a({}, t), { expires: -1 }));
            }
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
                o = r(5298),
                i = r(31006),
                l = r(19696),
                n = r(97674),
                s = r(20329),
                c = r(53548),
                d = r(88800),
                _ = r(87819),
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
                            className: C,
                            labelClose: p,
                            onClose: A,
                            placement: f = 'default',
                            size: g = 'default',
                            title: v,
                            header: E,
                            showHeader: x = !0,
                            headerClassName: L,
                            style: w,
                            contentClassName: O,
                            overlayClassName: b,
                            portalNode: T,
                            closeOnOutsidePress: N = !0,
                            withOverlay: R = !0,
                            withAnimation: S = !0,
                            closeButtonProps: j,
                            closeButtonDataTestId: k,
                            containerProps: I,
                            titleDataTestId: M,
                            escapeKey: y = !0,
                            lockScroll: P = !0,
                            overlayColor: D = 'transparent',
                            isMobile: z,
                            disableFocusTrap: W = !1,
                            disableGuards: B = !1,
                            restoreFocus: H = !0,
                            enableSwipe: F = !1,
                            swipableProps: G = {},
                            transitionDuration: U = 300,
                            customCloseButton: V,
                            ...K
                        } = e,
                        [$, Y] = (0, c.useState)(t),
                        Z = (0, c.useRef)(null),
                        X = null != r ? r : $,
                        { context: q, refs: J } = (0, _.we)({ open: X, onOpenChange: null != m ? m : Y }),
                        { handlers: Q } = (({ ref: e, swipeableProps: t = {}, onClose: r, disableSwipe: a, placement: o, threshold: i }) => {
                            let l = (0, c.useMemo)(() => {
                                switch (o) {
                                    case 'default':
                                    default:
                                        return s.t.BOTTOM;
                                    case 'right':
                                        return s.t.RIGHT;
                                }
                            }, [o]);
                            return (0, s.n)({ ref: e, swipeableProps: t, onClose: r, disableSwipe: a, placement: l, threshold: i });
                        })({ ref: J.floating, onClose: A, placement: f, disableSwipe: !F || !z || 'center' === f, swipeableProps: { ...G, preventScrollOnSwipe: F } }),
                        ee = (0, _.SV)([J.setFloating, null == Q ? void 0 : Q.ref]),
                        et = (0, _.It)(q),
                        er = (0, _.s9)(q, { outsidePressEvent: 'mousedown', outsidePress: N, escapeKey: y }),
                        ea = (0, _.kp)(q),
                        { getFloatingProps: eo } = (0, _.bv)([et, er, ea]),
                        { status: ei } = (0, _.$X)(q),
                        [el, en] = (() => {
                            switch (f) {
                                case 'default':
                                    return ['translate(-50%, 10%)', 'translate(-50%, 0)'];
                                case 'center':
                                    return ['translate(-50%, -40%)', 'translate(-50%, -50%)'];
                                case 'right':
                                    return 'u' > typeof document && 'rtl' === document.dir ? ['translateX(-5%)', 'translateX(0)'] : ['translateX(5%)', 'translateX(0)'];
                            }
                        })(),
                        { isMounted: es, styles: ec } = (0, _.DL)(q, { initial: { opacity: 0, transform: el }, open: { opacity: 1, transform: en }, duration: U }),
                        ed = (0, c.useMemo)(() => {
                            var e;
                            return {
                                ...w,
                                '--header-height': Z.current ? ''.concat(null == (e = Z.current) ? void 0 : e.clientHeight, 'px') : 0,
                                ...(S ? ec : {}),
                                ...(z && (X || 'close' === ei) && 'center' !== f ? { insetInline: 0, insetBlockEnd: 0, transform: 'none' } : {}),
                                onMouseDown: null == Q ? void 0 : Q.onMouseDown,
                            };
                        }, [w, S, ec, X, null == Q ? void 0 : Q.onMouseDown, z, ei, f]),
                        e_ = (0, c.useCallback)((e) => {
                            e.stopPropagation();
                        }, []);
                    return es
                        ? (0, d.jsxs)(_.XF, {
                              root: null != T ? T : void 0,
                              children: [
                                  R && (0, d.jsx)(_.zR, { className: (0, a.t)(u.overlay, b, u['overlay_'.concat(D)]), onClick: e_ }),
                                  (0, d.jsx)(_.s3, {
                                      context: q,
                                      guards: !B,
                                      modal: !W,
                                      returnFocus: H,
                                      children: (0, d.jsx)(o.t, {
                                          enabled: P && X,
                                          children: (0, d.jsxs)('div', {
                                              ...K,
                                              ref: ee,
                                              ...eo(),
                                              'aria-modal': !W,
                                              style: ed,
                                              className: (0, a.t)(
                                                  u.root,
                                                  u['root_size_'.concat(g)],
                                                  u['root_placement_'.concat(f)],
                                                  { [u.root_withBlackShadow]: R && 'full' === D },
                                                  C,
                                              ),
                                              ...I,
                                              children: [
                                                  x &&
                                                      (0, d.jsxs)('header', {
                                                          className: (0, a.t)(u.header, L),
                                                          ref: Z,
                                                          children: [
                                                              v && (0, d.jsx)(n.t, { className: u.title, variant: 'h3', 'data-test-id': M, children: v }),
                                                              E,
                                                              null != V
                                                                  ? V
                                                                  : (0, d.jsx)(i.t, {
                                                                        radius: 'round',
                                                                        size: 'xxs',
                                                                        icon: (0, d.jsx)(l.t, { variant: 'close', size: 'xxs' }),
                                                                        onClick: A,
                                                                        'aria-label': p,
                                                                        className: u.closeButton,
                                                                        'data-test-id': k,
                                                                        ...j,
                                                                        color: 'secondary',
                                                                    }),
                                                          ],
                                                      }),
                                                  (0, d.jsx)('div', { className: (0, a.t)(u.content, { [u.content_withHeader]: x }, O), children: h }),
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
        90286: (e) => {
            e.exports = { root: 'CollectionLumenEntry_root__cVdqM', image: 'CollectionLumenEntry_image___EUNM' };
        },
        91121: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { K: () => a }),
                (function (e) {
                    ((e.EXPLICIT = 'explicit'), (e.CLEAN = 'clean'));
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
                4262, 5395, 3089, 3418, 692, 5767, 4316, 5926, 3776, 1191, 4119, 7074, 5389, 2211, 4604, 7859, 9609, 3377, 1138, 893, 6252, 3076, 727, 9249, 6706, 4771,
                4487, 4454, 3075, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 3098, 1924, 9638, 577, 1223, 3881, 7026, 3345, 5200, 1424, 3317, 5847, 2591, 3291,
                79, 467, 3563, 9110, 6820, 6542, 6939, 1401, 5772, 3502, 219, 5314, 763, 2670, 7358,
            ],
            () => e((e.s = 12771)),
        ),
            (_N_E = e.O()));
    },
]);

(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2839],
    {
        597: (e) => {
            e.exports = {
                viewport: 'AnimatedSearchInputText_viewport__u75Lt',
                phrase: 'AnimatedSearchInputText_phrase__4UX_G',
                phrase_last: 'AnimatedSearchInputText_phrase_last__UEo_B',
                phraseContent: 'AnimatedSearchInputText_phraseContent__GDAaa',
                text: 'AnimatedSearchInputText_text__Yinjg',
                base: 'AnimatedSearchInputText_base__49jn_',
                gradient: 'AnimatedSearchInputText_gradient__ET9p_',
                'animated-search-input-text-gradient': 'AnimatedSearchInputText_animated-search-input-text-gradient__u_iqf',
                gradientStop: 'AnimatedSearchInputText_gradientStop___ehIy',
                gradientStop_start: 'AnimatedSearchInputText_gradientStop_start__y1iyr',
                gradientStop_middle: 'AnimatedSearchInputText_gradientStop_middle__7Ojsx',
                gradientStop_end: 'AnimatedSearchInputText_gradientStop_end__suNEa',
                root: 'AnimatedSearchInputText_root__3H8oP',
                'animated-search-input-text-phrase': 'AnimatedSearchInputText_animated-search-input-text-phrase__xxBCh',
                'animated-search-input-text-phrase-last': 'AnimatedSearchInputText_animated-search-input-text-phrase-last__zII_U',
                root_active: 'AnimatedSearchInputText_root_active__mXt1h',
                root_safari: 'AnimatedSearchInputText_root_safari__OMxq_',
                'animated-search-input-text-phrase-safari': 'AnimatedSearchInputText_animated-search-input-text-phrase-safari__93BWx',
                'animated-search-input-text-phrase-last-safari': 'AnimatedSearchInputText_animated-search-input-text-phrase-last-safari__rGLqU',
                'animated-search-input-text-content-safari': 'AnimatedSearchInputText_animated-search-input-text-content-safari__XtJjl',
            };
        },
        1606: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { n: () => a }),
                (function (e) {
                    ((e.ALBUM = 'album_tab'), (e.PRESAVED_ALBUM = 'presaved_album_tab'));
                })(a || (a = {})));
        },
        3448: (e) => {
            e.exports = { root: 'SearchBestResultsPlaylistBlock_root__HLU50' };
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
        5885: (e) => {
            e.exports = {
                root: 'MixedEntitiesBlock_root__Zs8l2',
                controls: 'MixedEntitiesBlock_controls__mOhq7',
                item: 'MixedEntitiesBlock_item__uRvxc',
                item_withMultipleColumns: 'MixedEntitiesBlock_item_withMultipleColumns__ziUqI',
                column: 'MixedEntitiesBlock_column__sHpUC',
            };
        },
        6424: (e) => {
            e.exports = { cover: 'SearchBestResultsClipBlock_cover___5Wwj' };
        },
        6668: (e, t, r) => {
            'use strict';
            r.d(t, { w: () => i });
            var a = r(53548),
                s = r(18755);
            let i = () => {
                let e = (0, a.useRef)(new Map());
                return (
                    (0, a.useLayoutEffect)(
                        () => (
                            e.current.size > 0 && e.current.clear(),
                            () => {
                                e.current.clear();
                            }
                        ),
                        [],
                    ),
                    (0, s.c)((t, r) => (e.current.has(t) ? e.current.get(t) : (e.current.set(t, r), r)))
                );
            };
        },
        7628: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => _ });
            var a = r(88800),
                s = r(74648),
                i = r(58390),
                o = r(17392),
                n = r(18755),
                l = r(31006),
                c = r(24767),
                d = r(99890),
                u = r(4086),
                m = r(41928);
            let _ = (e) => {
                let { size: t = 'm', variant: r = 'default', color: _ = 'primary', withRipple: h = !0, buttonText: p, isBlock: x, key: b, className: v } = e,
                    S = (0, i.useRouter)(),
                    j = (0, m.N)().get(u.QG),
                    C = (0, n.c)(() => {
                        j.authorizationUrl && ((0, d.uV)({ stage: 'attempt-start', trigger: 'user' }), S.push(j.authorizationUrl));
                    });
                return (0, a.jsx)(
                    l.t,
                    {
                        onClick: C,
                        className: v,
                        isBlock: x,
                        color: _,
                        variant: r,
                        size: t,
                        radius: 'xxxl',
                        withRipple: h,
                        'data-test-id': o.S7.UNAUTHORIZED_BUTTON,
                        children: p || (0, a.jsx)(c.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, a.jsx)(s.A, { id: 'authorization.enter-button' }) }),
                    },
                    b,
                );
            };
        },
        9629: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { r: () => a }),
                (function (e) {
                    ((e.TRACK = 'best_result_track'),
                        (e.ARTIST = 'best_result_artist'),
                        (e.CONCERT = 'best_result_concert'),
                        (e.RECENT_RELEASE = 'best_result_recent_release'),
                        (e.ALBUM = 'best_result_album'),
                        (e.WAVE = 'best_result_wave'),
                        (e.ARTISTS_RELATED = 'best_result_artists_related'),
                        (e.OVERVIEW = 'best_result_overview'),
                        (e.PODCAST = 'best_result_podcast'),
                        (e.PODCAST_EPISODE = 'best_result_podcast_episode'),
                        (e.NON_MUSIC = 'best_result_non_music'),
                        (e.CLIP = 'best_result_clip'),
                        (e.UPCOMING = 'best_result_upcoming'),
                        (e.PLAYLIST = 'best_result_playlist'),
                        (e.BOOK_CHAPTER = 'best_result_book_chapter'));
                })(a || (a = {})));
        },
        11558: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => d });
            var a = r(27403),
                s = r(21891),
                i = r(9330),
                o = 1 / 0;
            let n = function (e) {
                var t,
                    r = (t = e) ? ((t = (0, i.A)(t)) === o || t === -o ? (t < 0 ? -1 : 1) * 17976931348623157e292 : t == t ? t : 0) : 0 === t ? t : 0,
                    a = r % 1;
                return r == r ? (a ? r - a : r) : 0;
            };
            var l = Math.ceil,
                c = Math.max;
            let d = function (e, t, r) {
                t = (r ? (0, s.A)(e, t, r) : void 0 === t) ? 1 : c(n(t), 0);
                var i = null == e ? 0 : e.length;
                if (!i || t < 1) return [];
                for (var o = 0, d = 0, u = Array(l(i / t)); o < i;) u[d++] = (0, a.A)(e, o, (o += t));
                return u;
            };
        },
        12360: (e) => {
            e.exports = { root: 'SearchBestResultsAlbumBlock_root__j7nJ4' };
        },
        13187: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => o });
            var a = r(84961),
                s = r(53548),
                i = r(72288);
            let o = (0, a.PA)(() => {
                let { wizard: e } = (0, i.g)(),
                    { recordToPersist: t } = e.refresh;
                return (
                    (0, s.useEffect)(() => {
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
        15324: (e) => {
            e.exports = { root: 'VirtualGrid_root__nSEzJ', column: 'VirtualGrid_column__P8hJp', row: 'VirtualGrid_row__PL5V_' };
        },
        15925: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { $: () => a }),
                (function (e) {
                    ((e.TOP = 'top'),
                        (e.TRACK = 'track'),
                        (e.CLIP = 'clip'),
                        (e.ALBUM = 'album'),
                        (e.ARTIST = 'artist'),
                        (e.PLAYLIST = 'playlist'),
                        (e.KIDS_MUSIC = 'kids-music'),
                        (e.KIDS_PLAYLIST = 'kids-playlist'),
                        (e.SPOKEN_PLAYLIST = 'spoken-playlist'),
                        (e.PODCAST = 'podcast'),
                        (e.BOOK = 'book'),
                        (e.KIDS_PODCAST = 'kids-podcast'),
                        (e.KIDS_BOOK = 'kids-book'),
                        (e.WAVES = 'waves'),
                        (e.CONCERT = 'concert'));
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
        16992: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => l });
            var a = r(95958),
                s = r(3176),
                i = r(50273),
                o = r(57276);
            let n = function (e) {
                if (!(0, i.A)(e)) return !1;
                var t = (0, s.A)(e);
                return '[object Error]' == t || '[object DOMException]' == t || ('string' == typeof e.message && 'string' == typeof e.name && !(0, o.A)(e));
            };
            function l(e, t) {
                let r = ((e) => {
                        try {
                            return n(e) ? e : Error(String(e));
                        } catch {
                            return Error('Unknown error');
                        }
                    })(t),
                    s = { [a.R8]: r.message };
                return ('code' in r && ('string' == typeof r.code || 'number' == typeof r.code) && (s[a.Vj] = r.code), [{ name: r.name, message: e, stack: r.stack }, s]);
            }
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
            r.d(t, { p: () => G });
            var a = r(88800),
                s = r(65724),
                i = r(84961),
                o = r(53548),
                n = r(50987),
                l = r(74648),
                c = r(17392),
                d = r(88542),
                u = r(31006),
                m = r(85873),
                _ = r(85491),
                h = r(97674),
                p = r(24767),
                x = r(32353),
                b = r(29595),
                v = r(74965),
                S = r(51318),
                j = r(17071),
                C = r(38860),
                A = r(72288),
                y = r(27506),
                g = r(97956),
                f = r(74773),
                T = r(66943),
                I = r(53132),
                k = r(37770),
                P = r(87366),
                E = r(76099),
                R = r(79418),
                N = r(84807),
                L = r(71142),
                B = r(19696),
                O = r(15757),
                w = r(81877),
                D = r(60978),
                M = r(5818),
                z = r.n(M);
            let V = (0, i.PA)((e) => {
                let { className: t, artist: r } = e,
                    i = (0, N.D)(),
                    {
                        wizard: { toggleArtistLike: n, isArtistLiked: l },
                    } = (0, A.g)(),
                    { id: d, name: m, coverUri: _ } = r,
                    h = (0, o.useCallback)(() => {
                        n(d);
                    }, [n, d]),
                    x = l(d),
                    b = (0, o.useMemo)(
                        () =>
                            (0, a.jsx)(O.t, {
                                className: z().cover,
                                radius: 'round',
                                'data-test-id': c.e8.wizard.ARTIST_CARD,
                                children: (0, a.jsxs)(u.t, {
                                    radius: 'round',
                                    className: z().coverBlock,
                                    variant: 'default',
                                    onClick: h,
                                    withRipple: !1,
                                    withHover: !1,
                                    'aria-pressed': x,
                                    'aria-label': m,
                                    'data-test-id': c.e8.wizard.ARTIST_CARD_BUTTON,
                                    children: [
                                        (0, a.jsx)(w.B, { className: z().image, src: _ || D.A.src, fit: 'cover', alt: m, withAvatarReplace: !!_, 'aria-hidden': !0 }),
                                        (0, a.jsx)('div', {
                                            className: (0, s.$)(z().like),
                                            children: (0, a.jsx)(B.t, { variant: 'likedVariant', size: 's', className: z().icon }),
                                        }),
                                    ],
                                }),
                            }),
                        [x, _, m, h],
                    );
                return (0, a.jsx)(L.M, {
                    ref: i,
                    className: (0, s.$)(z().root, { [z().root_selected]: x }, t),
                    textPosition: 'center',
                    title: (0, a.jsx)(p.t, {
                        'aria-hidden': !0,
                        className: z().name,
                        variant: 'div',
                        type: 'entity',
                        size: 'l',
                        weight: 'medium',
                        lineClamp: 2,
                        'data-test-id': c.e8.wizard.ARTIST_CARD_NAME,
                        children: m,
                    }),
                    view: b,
                    'data-test-id': c.Kq.artist.ARTIST_ITEM,
                });
            });
            var U = r(63442),
                H = r.n(U);
            let W = { [x.u.Desktop]: { start: 40, end: 40 }, [x.u.Mobile]: { start: 40, end: 40 } },
                G = (0, i.PA)((e) => {
                    let { onFinishSuccess: t } = e,
                        { formatMessage: r } = (0, n.A)(),
                        {
                            wizard: i,
                            settings: { isMobile: x, isWindowsApplication: N, isLinuxApplication: L },
                            experiments: B,
                        } = (0, A.g)(),
                        { notify: O } = (0, v.l)(),
                        w = (0, C.z)(),
                        [D, M] = (0, d.d)(),
                        z = (0, o.useRef)(!1),
                        U = B.checkExperiment(g.z.WebNextWizard3, 'on'),
                        G = (0, _.zb)(0),
                        F = (0, o.useMemo)(
                            () => (e) => {
                                var t;
                                if (!G.onTabChange || e === G.value) return;
                                G.onTabChange(e);
                                let r = null == (t = i.genres[e]) ? void 0 : t.id;
                                (i.setFilter(r), null == D || D.scrollTo({ top: 0 }));
                            },
                            [i, G, D],
                        ),
                        Y = (0, o.useMemo)(() => {
                            switch (i.remainingLikesToFinish) {
                                case 0:
                                    return r({ id: 'wizard.button-done' });
                                case 1:
                                    return r({ id: 'wizard.button-one-more' });
                                default:
                                    return 0 === i.selectedArtistsQuantity ? r({ id: 'wizard.button-tune' }) : r({ id: 'wizard.button-little-more' });
                            }
                        }, [i.remainingLikesToFinish, i.selectedArtistsQuantity, r]),
                        X = (0, o.useMemo)(
                            () =>
                                (0, a.jsx)(E.wI, {
                                    className: H().tabCarousel,
                                    ...G,
                                    onTabChange: F,
                                    isShimmerVisible: i.loadingState === f.G.PENDING,
                                    shimmer: (0, a.jsx)(E.zr, { isActive: !0, className: H().tabCarousel, count: x ? 2 : 3 }),
                                    children: i.genres.map((e, t) =>
                                        (0, a.jsx)(
                                            P.o,
                                            {
                                                className: (0, s.$)(H().filter, { [H().filter_selected]: t === G.value }),
                                                titleClassName: H().tabTitle,
                                                title: e.title,
                                                value: t,
                                            },
                                            t,
                                        ),
                                    ),
                                }),
                            [i.genres, G, F, i.loadingState, x],
                        ),
                        $ = (0, o.useCallback)(() => {
                            i.loadArtists(60);
                        }, [i]);
                    (0, o.useEffect)(() => {
                        i.filter && $();
                    }, [i.filter, $]);
                    let q = (0, o.useCallback)(async () => {
                        (await i.loadGenres(), $());
                    }, [i, $]);
                    ((0, o.useEffect)(() => {
                        i.modal.isOpened && q();
                    }, [i, i.modal.isOpened, q]),
                        (0, o.useEffect)(() => {
                            i.loadingState === f.G.REJECT &&
                                (i.closeSession(), O((0, a.jsx)(T.h, { error: r({ id: 'error-messages.error-load-wizard' }) }), { containerId: b.u.ERROR }));
                        }, [i, i.loadGenres, i.loadingState, r, O]));
                    let K = (0, o.useMemo)(
                            () =>
                                (0, a.jsx)(h.t, {
                                    className: H().title,
                                    weight: 'bold',
                                    variant: 'h1',
                                    size: 'l',
                                    'data-test-id': c.e8.wizard.WIZARD_MODAL_TITLE,
                                    children: (0, a.jsx)(l.A, { id: 'wizard.modal-title' }),
                                }),
                            [],
                        ),
                        Z = (0, o.useCallback)(async () => {
                            if (!z.current) {
                                z.current = !0;
                                try {
                                    ((await i.finish()) === y.F.OK && (await (null == t ? void 0 : t())), i.closeSession());
                                } finally {
                                    z.current = !1;
                                }
                            }
                        }, [t, i]);
                    return (
                        (0, o.useEffect)(
                            () => (
                                null == w ||
                                    w.addShortcutsListener(j.M.MAIN, S.l.CLOSE, () => {
                                        i.modal.isOpened && Z();
                                    }),
                                () => {
                                    null == w || w.removeShortcutsListener(j.M.MAIN, S.l.CLOSE);
                                }
                            ),
                            [Z, i.modal.isOpened, w],
                        ),
                        (0, a.jsxs)(m.a, {
                            className: (0, s.$)(H().root, { [H().root_withCustomControls]: N || L }),
                            headerClassName: H().modalHeader,
                            contentClassName: H().modalContent,
                            open: i.modal.isOpened,
                            onOpenChange: i.modal.onOpenChange,
                            onClose: Z,
                            size: 'fullscreen',
                            placement: 'center',
                            labelClose: r({ id: 'interface-actions.close' }),
                            closeButtonDataTestId: c.e8.wizard.WIZARD_MODAL_CLOSE_BUTTON,
                            'data-test-id': c.e8.wizard.WIZARD_MODAL,
                            header: x ? K : void 0,
                            escapeKey: !1,
                            children: [
                                (0, a.jsxs)('div', {
                                    className: H().wrapper,
                                    children: [
                                        !x && K,
                                        (0, a.jsx)(p.t, {
                                            className: H().text,
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'normal',
                                            'data-test-id': c.e8.wizard.WIZARD_MODAL_TEXT,
                                            children: (0, a.jsx)(l.A, { id: 'wizard.modal-text' }),
                                        }),
                                        U &&
                                            (0, a.jsx)('div', {
                                                className: H().progress,
                                                children: (0, a.jsx)(p.t, {
                                                    variant: 'div',
                                                    size: 'm',
                                                    weight: 'normal',
                                                    lineClamp: 2,
                                                    'data-test-id': c.e8.wizard.WIZARD_MODAL_PROGRESS_TEXT,
                                                    children: i.progressText,
                                                }),
                                            }),
                                        (0, a.jsx)(u.t, {
                                            className: (0, s.$)(H().button, { [H().button_withProgress]: U }),
                                            size: x ? 'm' : 'l',
                                            iconPosition: 'right',
                                            radius: 'xxxl',
                                            color: 'primary',
                                            onClick: Z,
                                            disabled: !i.canFinish,
                                            'data-test-id': c.e8.wizard.WIZARD_MODAL_BUTTON,
                                            children: (0, a.jsx)(p.t, { variant: 'div', size: 'm', weight: 'medium', children: Y }),
                                        }),
                                    ],
                                }),
                                (0, a.jsxs)('div', {
                                    className: H().mainContainer,
                                    children: [
                                        (0, a.jsx)(I.F, { className: H().carousel, carouselElement: X, scrollPadding: W }),
                                        (0, a.jsx)(R.$, {
                                            withFooter: !1,
                                            className: (0, s.$)(H().scrollContainer, H().important),
                                            itemContentCallback: (e) => {
                                                let t = i.artistsByGenre[e];
                                                if (!t) {
                                                    let e = r({ id: 'loading-messages.entity-is-loading' }, { entityName: r({ id: 'entity-names.artist' }) });
                                                    return (0, a.jsx)(k.V, { 'aria-label': e, round: !0, centered: !0 });
                                                }
                                                return (0, a.jsx)(V, { artist: t }, t.id);
                                            },
                                            data: i.artistsByGenre,
                                            endReached: $,
                                            listClassName: H().content,
                                            itemClassName: H().item,
                                            pageSize: 60,
                                            handleRef: M,
                                            'data-test-id': c.e8.wizard.WIZARD_MODAL_ARTISTS_GRID,
                                        }),
                                    ],
                                }),
                            ],
                        })
                    );
                });
        },
        20445: (e) => {
            e.exports = {
                root: 'AnimatedSearchInput_root__9y1dF',
                root_introActive: 'AnimatedSearchInput_root_introActive__NzQ59',
                searchInput: 'AnimatedSearchInput_searchInput__fhfbv',
                searchInputContent: 'AnimatedSearchInput_searchInputContent___J4zD',
                mirrorViewport: 'AnimatedSearchInput_mirrorViewport__1S69P',
                mirrorContent: 'AnimatedSearchInput_mirrorContent__fjXLS',
                haze: 'AnimatedSearchInput_haze__q7hJQ',
                haze_visible: 'AnimatedSearchInput_haze_visible__qw91M',
            };
        },
        21576: (e, t, r) => {
            'use strict';
            r.d(t, { Q: () => u });
            var a = r(88800),
                s = r(84961),
                i = r(53548),
                o = r(88542),
                n = r(47969),
                l = r(53360),
                c = r(15324),
                d = r.n(c);
            let u = (0, s.PA)((e) => {
                let {
                        count: t,
                        rowGap: r,
                        columnGap: s,
                        getEstimateRowSize: c,
                        minColumnCount: u = 2,
                        minColumnWidth: m,
                        maxColumnWidth: _,
                        maxColumnCount: h,
                        renderItemByIndex: p,
                        onChangeRange: x,
                    } = e,
                    [b, v] = (0, o.d)(),
                    {
                        virtualizer: S,
                        rowResizeObserver: j,
                        columnCount: C,
                        indices: A,
                    } = (0, n.L)({
                        count: t,
                        rowGap: r,
                        columnGap: s,
                        getEstimateRowSize: c,
                        minColumnCount: u,
                        minColumnWidth: m,
                        maxColumnWidth: _,
                        maxColumnCount: h,
                        containerRef: b,
                    });
                (0, i.useEffect)(() => {
                    !S.isScrolling && S.range && (null == x || x(S.range, C));
                }, [x, S.isScrolling, S.range, C]);
                let y = { '--virtual-grid-height': ''.concat(S.getTotalSize(), 'px'), '--virtual-grid-column-count': C, '--virtual-grid-column-gap': ''.concat(s, 'px') };
                return (0, a.jsx)('div', {
                    ref: v,
                    style: y,
                    className: d().root,
                    children: S.getVirtualItems().map((e) =>
                        (0, a.jsx)(
                            l.U,
                            {
                                className: d().row,
                                columnClassName: d().column,
                                virtualItem: e,
                                resizeObserver: j,
                                indices: A,
                                renderItemByIndex: p,
                                scrollMargin: S.options.scrollMargin,
                            },
                            e.key,
                        ),
                    ),
                });
            });
        },
        22549: (e) => {
            e.exports = {
                root: 'SearchEntities_root__OHn_e',
                container: 'SearchEntities_container__mT8FY',
                queryToVibe: 'SearchEntities_queryToVibe__F4lY_',
                correctedTextBlock: 'SearchEntities_correctedTextBlock__B4b8e',
                footer: 'SearchEntities_footer__AUX9I',
                block: 'SearchEntities_block__yLWMc',
                video: 'SearchEntities_video__ndT3a',
                concertShimmer: 'SearchEntities_concertShimmer__QR0OC',
                entityCardShimmer: 'SearchEntities_entityCardShimmer__MSRgj',
            };
        },
        27403: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => a });
            let a = function (e, t, r) {
                var a = -1,
                    s = e.length;
                (t < 0 && (t = -t > s ? 0 : s + t), (r = r > s ? s : r) < 0 && (r += s), (s = t > r ? 0 : (r - t) >>> 0), (t >>>= 0));
                for (var i = Array(s); ++a < s;) i[a] = e[a + t];
                return i;
            };
        },
        28777: (e) => {
            e.exports = { root: 'SearchBestResults_root__12Tlp', root_withSingleResult: 'SearchBestResults_root_withSingleResult__qAMCB' };
        },
        33301: (e) => {
            e.exports = {
                button: 'SearchHistoryBlockMobile_button__Wh_Q6',
                header: 'SearchHistoryBlockMobile_header__Lx4On',
                mixedEntitiesBlock: 'SearchHistoryBlockMobile_mixedEntitiesBlock__cJ3o_',
                buttonContainer: 'SearchHistoryBlockMobile_buttonContainer__IppED',
            };
        },
        34232: (e, t, r) => {
            'use strict';
            r.d(t, { y: () => a });
            let a = (e) => (e ? e.replace('-', '_') : null);
        },
        35786: (e) => {
            e.exports = {
                root: 'SearchBestResultsPodcastEpisodeBlock_root__YHMZ5',
                cover: 'SearchBestResultsPodcastEpisodeBlock_cover__QuzER',
                podcastMeta: 'SearchBestResultsPodcastEpisodeBlock_podcastMeta__u2dSw',
                important: 'SearchBestResultsPodcastEpisodeBlock_important__qJ_Ej',
                titleContainer: 'SearchBestResultsPodcastEpisodeBlock_titleContainer__MNogD',
                text: 'SearchBestResultsPodcastEpisodeBlock_text__uJpwJ',
                progress: 'SearchBestResultsPodcastEpisodeBlock_progress__ftBpc',
            };
        },
        35948: (e, t, r) => {
            'use strict';
            r.d(t, { x: () => a, y: () => s });
            let a = '(prefers-reduced-motion: reduce)',
                s = () => window.matchMedia(a).matches;
        },
        37717: (e, t, r) => {
            'use strict';
            r.d(t, { t: () => p });
            var a = r(88800),
                s = r(53548),
                i = r(50987),
                o = r(74648),
                n = r(58390),
                l = r(18755),
                c = r(29595),
                d = r(74965),
                u = r(4370),
                m = r(72288),
                _ = r(59304),
                h = r(66943);
            let p = (e) => {
                let { user: t, search: r } = (0, m.g)(),
                    { formatMessage: p } = (0, i.A)(),
                    { notify: x } = (0, d.l)(),
                    b = (0, n.useRouter)();
                return (
                    (0, s.useEffect)(() => {
                        r.isEmptyHistory && b.push(u.Z.search.href);
                    }, [r.isEmptyHistory, b]),
                    (0, l.c)(() => {
                        try {
                            (t.account.data.uid && r.clearHistory({ userId: t.account.data.uid }),
                                x((0, a.jsx)(_.$, { message: (0, a.jsx)(o.A, { id: 'search.cleared-history' }) }), { containerId: c.u.INFO }),
                                e && e(),
                                b.push(u.Z.search.href));
                        } catch (e) {
                            x((0, a.jsx)(h.h, { error: p({ id: 'error-messages.error-during-action' }) }), { containerId: c.u.ERROR });
                        }
                    })
                );
            };
        },
        39151: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { n: () => a }),
                (function (e) {
                    ((e.ALL = 'all'),
                        (e.TRACK = 'track'),
                        (e.ALBUM = 'album'),
                        (e.ARTIST = 'artist'),
                        (e.PLAYLIST = 'playlist'),
                        (e.WAVE = 'wave'),
                        (e.GENRE = 'genre'),
                        (e.USER = 'user'),
                        (e.UGC_TRACK = 'ugc_track'),
                        (e.PODCAST = 'podcast'),
                        (e.PODCAST_EPISODE = 'podcast_episode'),
                        (e.VIDEO = 'video'),
                        (e.LYRICS = 'lyrics'),
                        (e.CLIP = 'clip'),
                        (e.BOOK = 'book'),
                        (e.CONCERT = 'concert'));
                })(a || (a = {})));
        },
        41881: (e, t, r) => {
            'use strict';
            r.d(t, { k: () => n });
            var a = r(88800),
                s = r(53548),
                i = r(58779),
                o = r(32395);
            let n = (0, i.B)(
                { kind: 'provider', requiredProps: ['filterKey', 'filterValue', 'filterPos'], scope: 'filter' },
                ({ children: e, filterKey: t, filterPos: r, filterValue: i }) => {
                    let n = (0, s.useMemo)(() => ({ filterKey: t, filterPos: r, filterValue: i }), [t, r, i]);
                    return (0, a.jsx)(o.S, { value: n, children: e });
                },
            );
        },
        44757: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { A: () => a }),
                (function (e) {
                    ((e.ALL = 'ALL_WAVES_TAB'), (e.LIKED = 'LIKED_WAVES_TAB'), (e.ROOMS = 'WAVE_ROOMS_TAB'));
                })(a || (a = {})));
        },
        47969: (e, t, r) => {
            'use strict';
            r.d(t, { L: () => c });
            var a = r(11558),
                s = r(65840),
                i = r(61013),
                o = r(53548);
            let n = (e) => {
                let { minColumnWidth: t, maxColumnWidth: r, containerWidth: a, totalCount: s, columnGap: i, minColumnCount: o, maxColumnCount: n } = e,
                    l = Math.max(1, Math.floor((a + i) / (t + i))),
                    c = Math.max(o, Math.floor((a + i) / ((r + t) * 0.5 + i)));
                for (let e = o; e <= l; e++) {
                    let s = (a - (e - 1) * i) / e;
                    if (s >= t && s <= r) {
                        c = e;
                        break;
                    }
                }
                return { rowCount: Math.ceil(s / (c = n ? Math.min(c, n) : c)), columnCount: c };
            };
            var l = r(10270);
            let c = (e) => {
                let {
                        count: t,
                        getEstimateRowSize: r,
                        rowGap: c,
                        columnGap: d,
                        minColumnWidth: u,
                        maxColumnWidth: m,
                        minColumnCount: _,
                        maxColumnCount: h,
                        containerRef: p,
                    } = e,
                    { rowCount: x, columnCount: b } = ((e) => {
                        let { containerRef: t, minColumnCount: r, maxColumnWidth: a, minColumnWidth: s, totalCount: l, columnGap: c, maxColumnCount: d } = e,
                            [u, m] = (0, o.useState)({ rowCount: 0, columnCount: 0 }),
                            _ = (0, o.useRef)(null),
                            h = (0, o.useMemo)(
                                () =>
                                    (0, i.A)(
                                        (e) => {
                                            m(
                                                n({
                                                    minColumnWidth: s,
                                                    maxColumnWidth: a,
                                                    containerWidth: e.contentRect.width,
                                                    totalCount: l,
                                                    columnGap: c,
                                                    minColumnCount: r,
                                                    maxColumnCount: d,
                                                }),
                                            );
                                        },
                                        100,
                                        { trailing: !0 },
                                    ),
                                [c, d, a, r, s, l],
                            );
                        return (
                            (0, o.useLayoutEffect)(
                                () => (
                                    _.current && _.current.disconnect(),
                                    (_.current = new ResizeObserver((e) => {
                                        e.forEach(h);
                                    })),
                                    t &&
                                        (m(
                                            n({
                                                minColumnWidth: s,
                                                maxColumnWidth: a,
                                                containerWidth: t.getBoundingClientRect().width,
                                                totalCount: l,
                                                columnGap: c,
                                                minColumnCount: r,
                                                maxColumnCount: d,
                                            }),
                                        ),
                                        _.current.observe(t)),
                                    () => {
                                        var e;
                                        null == (e = _.current) || e.disconnect();
                                    }
                                ),
                                [c, t, h, d, a, r, s, l],
                            ),
                            u
                        );
                    })({ totalCount: t, columnGap: null != d ? d : 0, minColumnCount: _, maxColumnWidth: m, minColumnWidth: u, maxColumnCount: h, containerRef: p }),
                    { virtualizer: v, resizeObserver: S } = (0, l.r)({ count: x, getEstimateSize: r, gap: c, containerRef: p, useVirtualizerMeasurement: !1 }),
                    j = (0, a.A)(
                        Array.from({ length: t }, (e, t) => t),
                        b,
                    ),
                    C = (0, s.L)(() => {
                        var e, t;
                        if (!v.range) return null;
                        let r = null == (e = j[v.range.startIndex]) ? void 0 : e.at(0),
                            a = null == (t = j[v.range.endIndex]) ? void 0 : t.at(-1);
                        return void 0 !== r && void 0 !== a ? { startIndex: r, endIndex: a } : null;
                    });
                return { virtualizer: v, rowResizeObserver: S, indices: j, columnCount: b, visibleRange: C };
            };
        },
        48637: (e, t, r) => {
            Promise.resolve().then(r.bind(r, 93297));
        },
        48704: (e, t, r) => {
            'use strict';
            r.d(t, { n: () => h });
            var a = r(88800),
                s = r(65724),
                i = r(84961),
                o = r(53548),
                n = r(74648),
                l = r(17392),
                c = r(97674),
                d = r(84273),
                u = r(1698),
                m = r(70662),
                _ = r.n(m);
            let h = (0, i.PA)((e) => {
                let { isShimmerVisible: t, isShimmerActive: r, withTitle: i, mixes: m, shimmerCount: h = 5, className: p } = e,
                    x = (0, o.useMemo)(
                        () =>
                            t
                                ? (0, a.jsx)(u.e, { isActive: r, round: !1, centered: !1, withInfo: !1, count: h })
                                : m.map((e) => (0, a.jsx)(d.N, { title: e.title, weblink: e.weblink, covers: e.covers, imagesLayoutType: e.imagesLayoutType }, e.id)),
                        [r, t, m, h],
                    );
                return (0, a.jsxs)('div', {
                    'data-test-id': l.e8.mixes.MIXES_GRID_CONTAINER,
                    children: [
                        i &&
                            (0, a.jsx)(c.t, {
                                className: _().mixesTitle,
                                size: 's',
                                weight: 'bold',
                                variant: 'h3',
                                'data-test-id': l.e8.mixes.MIXES_GRID_HEADER,
                                children: (0, a.jsx)(n.A, { id: 'entity-names.mixes' }),
                            }),
                        (0, a.jsx)('div', { className: (0, s.$)(_().mixesGrid, p), children: x }),
                    ],
                });
            });
        },
        48827: (e, t, r) => {
            'use strict';
            r.d(t, { X: () => u });
            var a = r(53548),
                s = r(97342),
                i = r(58779),
                o = r(21450),
                n = r(98504),
                l = r(64179),
                c = r(21646),
                d = r(61647);
            let u = (0, i.n)({ event: 'Screen.Started', kind: 'hook', requiredScopes: ['screen'] }, (e) => {
                let t = (0, a.useContext)(o.I),
                    { hash: r } = (0, l.g)(),
                    { screen: i, tab: u } = (0, c.j)();
                return (0, d.c)(() => {
                    t &&
                        i &&
                        void 0 !== r &&
                        (0, s.BP)(t, {
                            ...e,
                            hash: r,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            skeletonId: i.skeletonId,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            ...(u ?? n.Ve),
                        });
                });
            });
        },
        48864: (e) => {
            e.exports = {
                root: 'SearchBestResultsUpcomingBlock_root__baVsK',
                important: 'SearchBestResultsUpcomingBlock_important__v_XW8',
                cover: 'SearchBestResultsUpcomingBlock_cover__c45Xf',
                coverImage: 'SearchBestResultsUpcomingBlock_coverImage___mLf5',
                lockIcon: 'SearchBestResultsUpcomingBlock_lockIcon__yaBf_',
                likeButton: 'SearchBestResultsUpcomingBlock_likeButton__Srh_v',
            };
        },
        48937: (e) => {
            e.exports = {
                root: 'SearchBestResultsShimmer_root__xMCOZ',
                container: 'SearchBestResultsShimmer_container__Je48X',
                entity: 'SearchBestResultsShimmer_entity____sr1',
                important: 'SearchBestResultsShimmer_important__vbFUa',
                cover: 'SearchBestResultsShimmer_cover__rzY5m',
                meta: 'SearchBestResultsShimmer_meta__GlLPe',
                title: 'SearchBestResultsShimmer_title__AXYX8',
                subtitle: 'SearchBestResultsShimmer_subtitle__IULSY',
            };
        },
        49407: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { z: () => a }),
                (function (e) {
                    ((e.NONE = 'none'), (e.DEFAULT = 'default'), (e.CUSTOM = 'custom'));
                })(a || (a = {})));
        },
        50392: (e) => {
            e.exports = { root: 'SearchBestResultsNonMusicBlock_root__YagzT' };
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
        51516: (e) => {
            e.exports = { root: 'VirtualGridRow_root___UfbI' };
        },
        53360: (e, t, r) => {
            'use strict';
            r.d(t, { U: () => c });
            var a = r(88800),
                s = r(65724),
                i = r(84961),
                o = r(53548),
                n = r(51516),
                l = r.n(n);
            let c = (0, i.PA)((e) => {
                let { indices: t, virtualItem: r, renderItemByIndex: i, columnClassName: n, className: c, resizeObserver: d, scrollMargin: u } = e,
                    m = (0, o.useRef)(null),
                    _ = t[r.index],
                    h = { '--virtual-grid-row-vertical-offset': ''.concat(r.start - u, 'px') };
                return (
                    (0, o.useEffect)(() => {
                        let e = m.current;
                        if (e)
                            return (
                                null == d || d.observe(e),
                                () => {
                                    null == d || d.unobserve(e);
                                }
                            );
                    }, [d]),
                    (0, a.jsx)('div', {
                        'data-index': r.index,
                        ref: m,
                        style: h,
                        className: (0, s.$)(l().root, c),
                        children: null == _ ? void 0 : _.map((e, t) => (0, a.jsx)('div', { className: n, children: i(e, r.index, t) }, ''.concat(r.key, '_').concat(e))),
                    })
                );
            });
        },
        58373: (e) => {
            e.exports = {
                root: 'SearchColumnShimmer_root__PDf3Y',
                infoContainer: 'SearchColumnShimmer_infoContainer__cQ8_H',
                textContainer: 'SearchColumnShimmer_textContainer__IekgL',
                title: 'SearchColumnShimmer_title__IorPg',
                description: 'SearchColumnShimmer_description__nNupy',
                cover: 'SearchColumnShimmer_cover__58jV8',
                action: 'SearchColumnShimmer_action__JbJGl',
            };
        },
        61084: (e) => {
            e.exports = { root: 'SearchBestResultsRecentReleaseBlock_root___1Eoa' };
        },
        61909: (e) => {
            e.exports = { root: 'SearchCorrectedText_root__ZM2f2', link: 'SearchCorrectedText_link__eORMG', text: 'SearchCorrectedText_text__HKgvL' };
        },
        61956: (e) => {
            e.exports = { root: 'VirtualListItem_root__j_Qqv' };
        },
        62297: (e) => {
            e.exports = {
                root: 'SearchHistoryBlockDesktop_root__jKICZ',
                controls: 'SearchHistoryBlockDesktop_controls__5JPBt',
                header: 'SearchHistoryBlockDesktop_header__zOALK',
                clearButton: 'SearchHistoryBlockDesktop_clearButton__kN4Nk',
                content: 'SearchHistoryBlockDesktop_content__doQsC',
            };
        },
        62586: (e) => {
            e.exports = {
                carouselBlock: 'MixesCarousel_carouselBlock__ZpMU2',
                carouselHeader: 'MixesCarousel_carouselHeader__6mMHX',
                mixItem: 'MixesCarousel_mixItem__YNSsB',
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
        63865: (e) => {
            e.exports = { root: 'SearchConcert_root__1DJPQ' };
        },
        63955: (e, t, r) => {
            'use strict';
            r.d(t, { Z: () => u });
            var a = r(88800),
                s = r(53548),
                i = r(50987),
                o = r(17392),
                n = r(24767),
                l = r(32721),
                c = r(12876),
                d = r(7628);
            let u = (e) => {
                let { textVariant: t, vibeTextVariant: r, ...u } = e,
                    m = (0, s.useId)(),
                    { formatMessage: _ } = (0, i.A)(),
                    h = (0, s.useMemo)(() => {
                        switch (r) {
                            case l.I.ALBUM:
                                return _({ id: 'onboarding.authorize-to-listen-vibe-by-album' }, { br: '\n', nbsp: ' ' });
                            case l.I.ARTIST:
                                return _({ id: 'onboarding.authorize-to-listen-vibe-by-artist' }, { br: '\n', nbsp: ' ' });
                            case l.I.PLAYLIST:
                                return _({ id: 'onboarding.authorize-to-listen-vibe-by-playlist' }, { br: '\n', nbsp: ' ' });
                            case l.I.TRACK:
                                return _({ id: 'onboarding.authorize-to-listen-vibe-by-track' }, { br: '\n', nbsp: ' ' });
                            case l.I.GENRE:
                            case l.I.MICRO_GENRE:
                                return _({ id: 'onboarding.authorize-to-listen-vibe-by-genre' }, { br: '\n', nbsp: ' ' });
                            case l.I.MOOD:
                                return _({ id: 'onboarding.authorize-to-listen-vibe-by-mood' }, { br: '\n', nbsp: ' ' });
                            case l.I.ACTIVITY:
                                return _({ id: 'onboarding.authorize-to-listen-vibe-by-activity' }, { br: '\n', nbsp: ' ' });
                            default:
                                return _({ id: 'onboarding.authorize-to-listen-vibe' }, { br: '\n', nbsp: ' ' });
                        }
                    }, [r, _]),
                    p = (0, s.useMemo)(() => {
                        switch (t) {
                            case 'fullTracks':
                                return _({ id: 'onboarding.authorize-to-listen-full' }, { br: '\n', nbsp: ' ' });
                            case 'changeQuality':
                                return _({ id: 'onboarding.authorize-to-change-quality' }, { br: '\n', nbsp: ' ' });
                            case 'addToCollection':
                                return _({ id: 'onboarding.authorize-to-add-to-collection' }, { br: '\n', nbsp: ' ' });
                            case 'openQueue':
                                return _({ id: 'onboarding.authorize-to-open-queue' }, { br: '\n', nbsp: ' ' });
                            case 'addToQueue':
                                return _({ id: 'onboarding.authorize-to-add-track-to-queue' }, { br: '\n', nbsp: ' ' });
                            case 'like':
                                return _({ id: 'onboarding.authorize-to-like' }, { br: '\n', nbsp: ' ' });
                            case 'dislike':
                                return _({ id: 'onboarding.authorize-to-dislike' }, { br: '\n', nbsp: ' ' });
                            case 'pin':
                                return _({ id: 'onboarding.authorize-to-pin' }, { br: '\n', nbsp: ' ' });
                            case 'sync-lyrics':
                                return _({ id: 'onboarding.authorize-to-view-sync-lyrics' }, { br: '\n', nbsp: ' ' });
                            case 'vibe':
                                return h;
                            default:
                                return '';
                        }
                    }, [_, t, h]);
                return (0, a.jsx)(c.z, {
                    contentElement: (0, a.jsx)(n.t, { variant: 'div', size: 'l', weight: 'bold', children: p }),
                    buttons: [(0, a.jsx)(d.H, { size: 'xxs' }, m)],
                    renderChildrenText: p,
                    contentDataTestId: o.S7.LOGIN_POPOVER,
                    ...u,
                });
            };
        },
        64916: (e) => {
            e.exports = {
                root: 'SearchBestResultsVibeBlock_root__KmJ3e',
                important: 'SearchBestResultsVibeBlock_important__Zez1s',
                coverClassName: 'SearchBestResultsVibeBlock_coverClassName__jv0_I',
            };
        },
        66564: (e, t, r) => {
            'use strict';
            r.d(t, { k: () => a });
            let a = 36;
        },
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function r(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function a(e) {
                var a = [];
                return (function e(s) {
                    if (null === s || 'object' != typeof s) return s;
                    if (-1 !== a.indexOf(s)) return '[Circular]';
                    if ((a.push(s), 'function' == typeof s.toJSON))
                        try {
                            var i = e(s.toJSON());
                            return (a.pop(), i);
                        } catch (e) {
                            return r(e);
                        }
                    if (Array.isArray(s)) {
                        var o = s.map(e);
                        return (a.pop(), o);
                    }
                    var n = Object.keys(s).reduce(function (a, i) {
                        return (
                            (a[i] = e(
                                (function (e, a) {
                                    if (t.call(e, a))
                                        try {
                                            return e[a];
                                        } catch (e) {
                                            return r(e);
                                        }
                                    return e[a];
                                })(s, i),
                            )),
                            a
                        );
                    }, {});
                    return (a.pop(), n);
                })(e);
            }
            ((e.exports = function (e, t, r) {
                return JSON.stringify(a(e), t, r);
            }),
                (e.exports.ensureProperties = a));
        },
        70662: (e) => {
            e.exports = { mixesTitle: 'MixesGrid_mixesTitle__QawnL', mixesGrid: 'MixesGrid_mixesGrid__uZQtt' };
        },
        71344: (e, t, r) => {
            'use strict';
            r.d(t, { G: () => p });
            var a = r(88800),
                s = r(80822),
                i = r(94394),
                o = r(39151),
                n = r(2111),
                l = r(46811),
                c = r(27639),
                d = r(4196),
                u = r(58378),
                m = r(91198),
                _ = r(67665),
                h = r(91087);
            let p = (e) => {
                let { renderVibeControls: t, item: r, index: p, pageId: x, sendSearchFeedback: b, blockPosition: v = 0, objectPosX: S, objectPosY: j } = e;
                switch (r.type) {
                    case o.n.PODCAST_EPISODE:
                        return (0, a.jsx)(
                            i.B,
                            {
                                objectType: s.DomainObjectType.PodcastEpisode,
                                objectId: r.data.id,
                                objectPosX: S,
                                objectPosY: j,
                                children: (0, a.jsx)(u.c, { pageId: x, track: r.data }),
                            },
                            r.data.id,
                        );
                    case o.n.UGC_TRACK:
                        return (0, a.jsx)(u.c, { pageId: x, track: r.data });
                    case o.n.TRACK:
                        return (0, a.jsx)(
                            i.B,
                            {
                                objectType: s.DomainObjectType.Track,
                                objectId: r.data.id,
                                objectPosX: S,
                                objectPosY: j,
                                children: (0, a.jsx)(h.N.Provider, {
                                    value: { sendSearchFeedback: b, id: r.data.entityId, type: n.o.TRACK, blockPosition: v, position: p },
                                    children: (0, a.jsx)(u.c, { pageId: x, track: r.data }),
                                }),
                            },
                            r.data.id,
                        );
                    case o.n.ARTIST:
                        return (0, a.jsx)(
                            i.B,
                            {
                                objectType: s.DomainObjectType.Artist,
                                objectId: r.data.id,
                                objectPosX: S,
                                objectPosY: j,
                                children: (0, a.jsx)(h.N.Provider, {
                                    value: { sendSearchFeedback: b, id: r.data.id, type: n.o.ARTIST, blockPosition: v, position: p },
                                    children: (0, a.jsx)(c.c, { pageId: x, artist: r.data }),
                                }),
                            },
                            r.data.id,
                        );
                    case o.n.PLAYLIST:
                        return (0, a.jsx)(
                            i.B,
                            {
                                objectType: s.DomainObjectType.Playlist,
                                objectId: r.data.id,
                                objectPosX: S,
                                objectPosY: j,
                                children: (0, a.jsx)(h.N.Provider, {
                                    value: { sendSearchFeedback: b, id: r.data.id, type: n.o.PLAYLIST, blockPosition: v, position: p },
                                    children: (0, a.jsx)(d.v, { pageId: x, playlist: r.data }),
                                }),
                            },
                            r.data.id,
                        );
                    case o.n.PODCAST:
                        return (0, a.jsx)(
                            i.B,
                            {
                                objectType: s.DomainObjectType.Podcast,
                                objectId: String(r.data.id),
                                objectPosX: S,
                                objectPosY: j,
                                children: (0, a.jsx)(
                                    h.N.Provider,
                                    {
                                        value: { sendSearchFeedback: b, id: r.data.id, type: n.o.PODCAST, blockPosition: v, position: p },
                                        children: (0, a.jsx)(l.M, { pageId: x, album: r.data }),
                                    },
                                    r.data.id,
                                ),
                            },
                            r.data.id,
                        );
                    case o.n.ALBUM:
                        return (0, a.jsx)(
                            i.B,
                            {
                                objectType: s.DomainObjectType.Album,
                                objectId: String(r.data.id),
                                objectPosX: S,
                                objectPosY: j,
                                children: (0, a.jsx)(
                                    h.N.Provider,
                                    {
                                        value: { sendSearchFeedback: b, id: r.data.id, type: n.o.ALBUM, blockPosition: v, position: p },
                                        children: (0, a.jsx)(l.M, { pageId: x, album: r.data }),
                                    },
                                    r.data.id,
                                ),
                            },
                            r.data.id,
                        );
                    case o.n.WAVE: {
                        let e = r.data;
                        return (0, a.jsx)(
                            i.B,
                            {
                                objectType: s.DomainObjectType.Wave,
                                objectId: e.stationId,
                                objectPosX: S,
                                objectPosY: j,
                                children: (0, a.jsx)(h.N.Provider, {
                                    value: { sendSearchFeedback: b, id: e.seedsId, type: n.o.WAVE, blockPosition: v, position: p },
                                    children: (0, a.jsx)(_.H, { vibe: e, controls: t(e), cover: e.cover, description: e.description, agentVariant: m.h.SMALL }),
                                }),
                            },
                            e.stationId,
                        );
                    }
                    default:
                        return null;
                }
            };
        },
        71506: (e) => {
            e.exports = { block: 'SearchBestResultsCommon_block__v11At', cover: 'SearchBestResultsCommon_cover__ZHlYo' };
        },
        72113: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => d });
            var a = r(12540),
                s = r(70767),
                i = r(5332),
                o = r(53548),
                n = r(88800),
                l = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                c = (e) => {
                    let { forwardRef: t, className: r, containerClassName: o, children: c, ...d } = e,
                        u = (0, s.y)(t, null),
                        m = (0, i.L)({ listenIsScrolling: !0, elementRef: u });
                    return (0, n.jsx)('div', {
                        className: (0, a.t)(l.root, { [l.root_scrolling]: m, [l.root_notScrolling]: !m }, r),
                        ref: u,
                        ...d,
                        children: (0, n.jsx)('div', { className: (0, a.t)(l.container, o), children: c }),
                    });
                },
                d = (0, o.forwardRef)((e, t) => (0, n.jsx)(c, { forwardRef: t, ...e }));
        },
        72936: (e) => {
            e.exports = { root: 'SearchBestResultsTrackBlock_root__Qsh_f', cover: 'SearchBestResultsTrackBlock_cover__aCixO' };
        },
        73436: (e) => {
            e.exports = { root: 'VirtualList_root__kEvf_' };
        },
        74481: (e) => {
            e.exports = { root: 'EntitiesListShimmer_root__Mq_tK' };
        },
        76245: (e) => {
            e.exports = {
                root: 'AnimatedSearchInputGradient_root__RCZ_L',
                'animated-search-input-gradient-soft-blur': 'AnimatedSearchInputGradient_animated-search-input-gradient-soft-blur__sl4Vj',
                'animated-search-input-gradient-mask-blur': 'AnimatedSearchInputGradient_animated-search-input-gradient-mask-blur__6VngZ',
                root_active: 'AnimatedSearchInputGradient_root_active__xjLMk',
                root_safari: 'AnimatedSearchInputGradient_root_safari__Ji6uj',
                root_size_xxs: 'AnimatedSearchInputGradient_root_size_xxs__umHrV',
                gradient: 'AnimatedSearchInputGradient_gradient__pMdqx',
                ringMask: 'AnimatedSearchInputGradient_ringMask__0hjLD',
                ringOuter: 'AnimatedSearchInputGradient_ringOuter__uNAfw',
                ringHole: 'AnimatedSearchInputGradient_ringHole__AXkf4',
                softGlow: 'AnimatedSearchInputGradient_softGlow__UDn1M',
                hardGlow: 'AnimatedSearchInputGradient_hardGlow__nLxz_',
                stroke: 'AnimatedSearchInputGradient_stroke__kujhk',
                revealMask: 'AnimatedSearchInputGradient_revealMask__PcVQv',
                revealBlur: 'AnimatedSearchInputGradient_revealBlur__k9fMh',
                'animated-search-input-gradient-mask-opacity': 'AnimatedSearchInputGradient_animated-search-input-gradient-mask-opacity__p6uRU',
                revealPass: 'AnimatedSearchInputGradient_revealPass__r6c29',
                'animated-search-input-gradient-mask-inline-motion': 'AnimatedSearchInputGradient_animated-search-input-gradient-mask-inline-motion__qC86w',
                'animated-search-input-gradient-mask-shape-motion': 'AnimatedSearchInputGradient_animated-search-input-gradient-mask-shape-motion__u8huB',
            };
        },
        76978: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { J: () => a }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(a || (a = {})));
        },
        79285: (e) => {
            e.exports = { root: 'SearchQueryToVibeResults_root__fsXQh' };
        },
        79418: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => x });
            var a = r(88800),
                s = r(65724),
                i = r(61013),
                o = r(53548);
            let n = (e) => {
                    let { style: t, forwardRef: r, context: s, ...i } = e,
                        o = (null == s ? void 0 : s.listAriaLabel) || void 0,
                        n = (null == s ? void 0 : s.listRole) || 'region';
                    return (0, a.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: n, 'aria-label': o, style: { ...t }, ref: r, ...i });
                },
                l = (0, o.forwardRef)((e, t) => (0, a.jsx)(n, { forwardRef: t, ...e }));
            var c = r(16434),
                d = r.n(c);
            let u = (e) => {
                    let { style: t, forwardRef: r, withFooter: i, withHeader: o, withForceScroll: n, ...l } = e;
                    return (0, a.jsx)('div', {
                        className: (0, s.$)(d().scroller, { [d().scroller_withFooter]: i, [d().scroller_withHeader]: o, [d().scroller_withForceScroll]: n }),
                        style: { ...t },
                        ref: r,
                        ...l,
                        tabIndex: -1,
                    });
                },
                m = (0, o.forwardRef)((e, t) => (0, a.jsx)(u, { forwardRef: t, ...e }));
            var _ = r(11689),
                h = r(75151);
            let p = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: r,
                            onRangeHandler: s,
                            debounceDurationInMs: i = 100,
                            totalCount: n = 0,
                            shouldTriggerRangeChangedOn: l = [],
                            endReached: c,
                            virtuosoRef: d,
                            ...u
                        } = e,
                        [m, p] = (0, o.useState)(null),
                        x = (0, o.useMemo)(
                            () =>
                                (0, _.A)((e) => {
                                    if ((null == s || s(e), l.length > 0 && p(e), t && r)) {
                                        let a = Math.floor(e.endIndex / t) + 1,
                                            s = Math.floor(e.startIndex / t);
                                        for (let e = s; e < a; e++) r(e);
                                    }
                                }, i),
                            [i, s, t, r, l],
                        );
                    (0, o.useEffect)(() => {
                        l.length > 0 && m && x(m);
                    }, l);
                    let b = (0, o.useMemo)(() => {
                        if (c)
                            return (0, _.A)((e) => {
                                c(e);
                            }, i);
                    }, [c, i]);
                    return (0, a.jsx)(h.sN, { ref: d, rangeChanged: x, totalCount: n, endReached: b, ...u });
                },
                x = (e) => {
                    let {
                            className: t,
                            customComponents: r,
                            onGetDataByPage: n,
                            onGetDataByRange: c,
                            itemClassName: u,
                            itemContentCallback: _,
                            listClassName: h,
                            overscan: x = 700,
                            pageSize: b = 20,
                            totalCount: v,
                            totalRequests: S,
                            debounceDurationInMs: j,
                            initialItemCount: C,
                            minInitialItemCount: A = 20,
                            handleRef: y,
                            alwaysShowScrollbar: g = !1,
                            testId: f,
                            isMobileLayout: T = !1,
                            shouldTriggerRangeChangedOn: I,
                            ...k
                        } = e,
                        [P, E] = (0, o.useState)(!1),
                        R = (0, o.useMemo)(
                            () =>
                                (0, i.A)((e) => {
                                    E(e);
                                }, 100),
                            [],
                        ),
                        N = (0, o.useMemo)(() => {
                            var e, t;
                            return T
                                ? {
                                      Scroller: m,
                                      List: null != (e = null == r ? void 0 : r.List) ? e : l,
                                      Item: null == r ? void 0 : r.Item,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: m,
                                      List: null != (t = null == r ? void 0 : r.List) ? t : l,
                                      Item: null == r ? void 0 : r.Item,
                                      Header: null == r ? void 0 : r.Header,
                                      Footer: null == r ? void 0 : r.Footer,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  };
                        }, [r, S, T]),
                        L = C ? Math.min(C, A) : void 0;
                    return (0, a.jsxs)('div', {
                        className: (0, s.$)(d().root, { [d().root_scrolling]: P || g, [d().root_notScrolling]: !P && !g }, t),
                        'data-test-id': f,
                        children: [
                            T && (null == r ? void 0 : r.Header) && r.Header(),
                            (0, a.jsx)(p, {
                                overscan: x,
                                components: N,
                                listClassName: h,
                                itemClassName: u,
                                isScrolling: R,
                                itemContent: _,
                                scrollerRef: y,
                                totalCount: v,
                                pageSize: b,
                                onPageHandler: n,
                                onRangeHandler: c,
                                debounceDurationInMs: j,
                                initialItemCount: L,
                                shouldTriggerRangeChangedOn: I,
                                ...k,
                            }),
                            T && (null == r ? void 0 : r.Footer) && r.Footer(),
                        ],
                    });
                };
        },
        80624: (e) => {
            e.exports = { root: 'SearchBestResultsBookChapterBlock_root__2JjcF', cover: 'SearchBestResultsBookChapterBlock_cover__I2CYO' };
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
            r.d(t, { a: () => _ });
            var a = r(12540),
                s = r(5298),
                i = r(31006),
                o = r(19696),
                n = r(97674),
                l = r(20329),
                c = r(53548),
                d = r(88800),
                u = r(87819),
                m = {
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
                _ = (e) => {
                    let {
                            initialOpen: t = !1,
                            open: r,
                            onOpenChange: _,
                            children: h,
                            className: p,
                            labelClose: x,
                            onClose: b,
                            placement: v = 'default',
                            size: S = 'default',
                            title: j,
                            header: C,
                            showHeader: A = !0,
                            headerClassName: y,
                            style: g,
                            contentClassName: f,
                            overlayClassName: T,
                            portalNode: I,
                            closeOnOutsidePress: k = !0,
                            withOverlay: P = !0,
                            withAnimation: E = !0,
                            closeButtonProps: R,
                            closeButtonDataTestId: N,
                            containerProps: L,
                            titleDataTestId: B,
                            escapeKey: O = !0,
                            lockScroll: w = !0,
                            overlayColor: D = 'transparent',
                            isMobile: M,
                            disableFocusTrap: z = !1,
                            disableGuards: V = !1,
                            restoreFocus: U = !0,
                            enableSwipe: H = !1,
                            swipableProps: W = {},
                            transitionDuration: G = 300,
                            customCloseButton: F,
                            ...Y
                        } = e,
                        [X, $] = (0, c.useState)(t),
                        q = (0, c.useRef)(null),
                        K = null != r ? r : X,
                        { context: Z, refs: Q } = (0, u.we)({ open: K, onOpenChange: null != _ ? _ : $ }),
                        { handlers: J } = (({ ref: e, swipeableProps: t = {}, onClose: r, disableSwipe: a, placement: s, threshold: i }) => {
                            let o = (0, c.useMemo)(() => {
                                switch (s) {
                                    case 'default':
                                    default:
                                        return l.t.BOTTOM;
                                    case 'right':
                                        return l.t.RIGHT;
                                }
                            }, [s]);
                            return (0, l.n)({ ref: e, swipeableProps: t, onClose: r, disableSwipe: a, placement: o, threshold: i });
                        })({ ref: Q.floating, onClose: b, placement: v, disableSwipe: !H || !M || 'center' === v, swipeableProps: { ...W, preventScrollOnSwipe: H } }),
                        ee = (0, u.SV)([Q.setFloating, null == J ? void 0 : J.ref]),
                        et = (0, u.It)(Z),
                        er = (0, u.s9)(Z, { outsidePressEvent: 'mousedown', outsidePress: k, escapeKey: O }),
                        ea = (0, u.kp)(Z),
                        { getFloatingProps: es } = (0, u.bv)([et, er, ea]),
                        { status: ei } = (0, u.$X)(Z),
                        [eo, en] = (() => {
                            switch (v) {
                                case 'default':
                                    return ['translate(-50%, 10%)', 'translate(-50%, 0)'];
                                case 'center':
                                    return ['translate(-50%, -40%)', 'translate(-50%, -50%)'];
                                case 'right':
                                    return 'u' > typeof document && 'rtl' === document.dir ? ['translateX(-5%)', 'translateX(0)'] : ['translateX(5%)', 'translateX(0)'];
                            }
                        })(),
                        { isMounted: el, styles: ec } = (0, u.DL)(Z, { initial: { opacity: 0, transform: eo }, open: { opacity: 1, transform: en }, duration: G }),
                        ed = (0, c.useMemo)(() => {
                            var e;
                            return {
                                ...g,
                                '--header-height': q.current ? ''.concat(null == (e = q.current) ? void 0 : e.clientHeight, 'px') : 0,
                                ...(E ? ec : {}),
                                ...(M && (K || 'close' === ei) && 'center' !== v ? { insetInline: 0, insetBlockEnd: 0, transform: 'none' } : {}),
                                onMouseDown: null == J ? void 0 : J.onMouseDown,
                            };
                        }, [g, E, ec, K, null == J ? void 0 : J.onMouseDown, M, ei, v]),
                        eu = (0, c.useCallback)((e) => {
                            e.stopPropagation();
                        }, []);
                    return el
                        ? (0, d.jsxs)(u.XF, {
                              root: null != I ? I : void 0,
                              children: [
                                  P && (0, d.jsx)(u.zR, { className: (0, a.t)(m.overlay, T, m['overlay_'.concat(D)]), onClick: eu }),
                                  (0, d.jsx)(u.s3, {
                                      context: Z,
                                      guards: !V,
                                      modal: !z,
                                      returnFocus: U,
                                      children: (0, d.jsx)(s.t, {
                                          enabled: w && K,
                                          children: (0, d.jsxs)('div', {
                                              ...Y,
                                              ref: ee,
                                              ...es(),
                                              'aria-modal': !z,
                                              style: ed,
                                              className: (0, a.t)(
                                                  m.root,
                                                  m['root_size_'.concat(S)],
                                                  m['root_placement_'.concat(v)],
                                                  { [m.root_withBlackShadow]: P && 'full' === D },
                                                  p,
                                              ),
                                              ...L,
                                              children: [
                                                  A &&
                                                      (0, d.jsxs)('header', {
                                                          className: (0, a.t)(m.header, y),
                                                          ref: q,
                                                          children: [
                                                              j && (0, d.jsx)(n.t, { className: m.title, variant: 'h3', 'data-test-id': B, children: j }),
                                                              C,
                                                              null != F
                                                                  ? F
                                                                  : (0, d.jsx)(i.t, {
                                                                        radius: 'round',
                                                                        size: 'xxs',
                                                                        icon: (0, d.jsx)(o.t, { variant: 'close', size: 'xxs' }),
                                                                        onClick: b,
                                                                        'aria-label': x,
                                                                        className: m.closeButton,
                                                                        'data-test-id': N,
                                                                        ...R,
                                                                        color: 'secondary',
                                                                    }),
                                                          ],
                                                      }),
                                                  (0, d.jsx)('div', { className: (0, a.t)(m.content, { [m.content_withHeader]: A }, f), children: h }),
                                              ],
                                          }),
                                      }),
                                  }),
                              ],
                          })
                        : null;
                };
        },
        87475: (e) => {
            e.exports = {
                root: 'VibeCard_root__9TDjP',
                playingAnimation: 'VibeCard_playingAnimation__iRgvh',
                cover: 'VibeCard_cover__LbX93',
                image: 'VibeCard_image__luolD',
                controls: 'VibeCard_controls__CcEVx',
                controls_isPlaying: 'VibeCard_controls_isPlaying__1_Ass',
                important: 'VibeCard_important__WPWqc',
                control: 'VibeCard_control__SM3H4',
                playControl: 'VibeCard_playControl__pZxq5',
                playButton: 'VibeCard_playButton__LWepP',
            };
        },
        88626: (e, t, r) => {
            'use strict';
            r.d(t, { j: () => a });
            var a = (function (e) {
                return ((e.ANDROID = 'Android'), (e.IOS = 'iOS'), (e.MACOS = 'MacOS'), (e.WINDOWS = 'Windows'), e);
            })({});
        },
        89592: (e) => {
            e.exports = { root: 'SearchBestResultsConcertBlock_root__JDy_y' };
        },
        89882: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { H: () => a }),
                (function (e) {
                    ((e.LIKED_WAVE = 'liked_wave_item'), (e.WAVE_ROOM = 'wave_room_item'));
                })(a || (a = {})));
        },
        91802: (e) => {
            e.exports = { root: 'SearchBestResultsArtistBlock_root__ZLcy4' };
        },
        93297: (e, t, r) => {
            'use strict';
            r.d(t, { SearchPage: () => aM });
            var a = r(88800),
                s = r(65724),
                i = r(84961),
                o = r(53548),
                n = r(50987),
                l = r(58390),
                c = r(80822),
                d = r(26732),
                u = r(31266),
                m = r(37848),
                _ = r(17392),
                h = r(15925),
                p = r(39151),
                x = r(23706),
                b = r(18755),
                v = r(65840),
                S = r(71899),
                j = r(85491),
                C = r(25005),
                A = r(23311),
                y = r(35948),
                g = r(72288);
            let f = (e) => {
                let t = 1200 + 1600 * e;
                return { phaseDelay: ''.concat(t / 1e3, 's'), gradientAnimationBegin: ''.concat((t + 160) / 1e3, 's') };
            };
            var T = r(76245),
                I = r.n(T);
            let k = [0, 1, 2, 3],
                P = (0, i.PA)((e) => {
                    var t;
                    let { isActive: r, size: i = 'xxxs' } = e,
                        { settings: n } = (0, g.g)(),
                        l = !!(null == (t = n.browserInfo) ? void 0 : t.isSafari),
                        c = (0, o.useId)(),
                        d = ''.concat(c, '-ring-mask'),
                        u = ''.concat(c, '-reveal-mask'),
                        m = ''.concat(c, '-glow-gradient'),
                        _ = ''.concat(c, '-stroke-gradient'),
                        h = ''.concat(c, '-reveal-gradient'),
                        p = ''.concat(c, '-soft-blur'),
                        x = ''.concat(c, '-hard-blur');
                    return (0, a.jsx)('div', {
                        className: (0, s.$)(I().root, { [I().root_active]: r, [I().root_safari]: l, [I().root_size_xxs]: 'xxs' === i }),
                        'aria-hidden': !0,
                        children: (0, a.jsxs)('svg', {
                            className: I().gradient,
                            focusable: 'false',
                            children: [
                                (0, a.jsxs)('defs', {
                                    children: [
                                        (0, a.jsxs)('linearGradient', {
                                            id: m,
                                            x1: '46.34%',
                                            y1: '115.24%',
                                            x2: '54.62%',
                                            y2: '-6.1%',
                                            children: [
                                                (0, a.jsx)('stop', { stopColor: 'var(--q2v-intro-glow-start-color)' }),
                                                (0, a.jsx)('stop', { offset: '1', stopColor: 'var(--q2v-intro-glow-end-color)' }),
                                            ],
                                        }),
                                        (0, a.jsxs)('linearGradient', {
                                            id: _,
                                            x1: '12.43%',
                                            y1: '117.71%',
                                            x2: '81.08%',
                                            y2: '-25%',
                                            children: [
                                                (0, a.jsx)('stop', { stopColor: 'var(--q2v-intro-stroke-start-color)' }),
                                                (0, a.jsx)('stop', { offset: '0.711542', stopColor: 'var(--q2v-intro-stroke-middle-color)' }),
                                                (0, a.jsx)('stop', { offset: '1', stopColor: 'var(--q2v-intro-stroke-end-color)', stopOpacity: '0' }),
                                            ],
                                        }),
                                        (0, a.jsxs)('radialGradient', {
                                            id: h,
                                            children: [
                                                (0, a.jsx)('stop', { offset: '0', stopColor: '#fff' }),
                                                (0, a.jsx)('stop', { offset: '0.45', stopColor: '#fff', stopOpacity: '0.9' }),
                                                (0, a.jsx)('stop', { offset: '1', stopColor: '#fff', stopOpacity: '0' }),
                                            ],
                                        }),
                                        (0, a.jsx)('filter', {
                                            id: p,
                                            x: '-100%',
                                            y: '-1000%',
                                            width: '300%',
                                            height: '2100%',
                                            children: (0, a.jsx)('feGaussianBlur', { stdDeviation: 'xxs' === i ? 22.25 : 18.54 }),
                                        }),
                                        (0, a.jsx)('filter', {
                                            id: x,
                                            x: '-100%',
                                            y: '-1000%',
                                            width: '300%',
                                            height: '2100%',
                                            children: (0, a.jsx)('feGaussianBlur', { stdDeviation: 'xxs' === i ? 5.5 : 4.58 }),
                                        }),
                                        (0, a.jsxs)('mask', {
                                            className: I().ringMask,
                                            id: d,
                                            x: '-100%',
                                            y: '-1000%',
                                            width: '300%',
                                            height: '2100%',
                                            maskUnits: 'userSpaceOnUse',
                                            children: [
                                                (0, a.jsx)('rect', { className: I().ringOuter, fill: '#fff' }),
                                                (0, a.jsx)('rect', { className: I().ringHole, fill: '#000', rx: 'xxs' === i ? 22 : 18.33 }),
                                            ],
                                        }),
                                        (0, a.jsx)('mask', {
                                            className: I().revealMask,
                                            id: u,
                                            x: '-100%',
                                            y: '-1000%',
                                            width: '300%',
                                            height: '2100%',
                                            maskUnits: 'userSpaceOnUse',
                                            maskContentUnits: 'userSpaceOnUse',
                                            children: k.map((e) => {
                                                let { phaseDelay: t } = f(e);
                                                return (0, a.jsx)(
                                                    'g',
                                                    {
                                                        className: I().revealBlur,
                                                        style: { '--animated-search-input-gradient-mask-phase-delay': t },
                                                        children: (0, a.jsx)('rect', { className: I().revealPass, fill: l ? 'url(#'.concat(h, ')') : '#fff' }),
                                                    },
                                                    t,
                                                );
                                            }),
                                        }),
                                    ],
                                }),
                                (0, a.jsxs)('g', {
                                    mask: 'url(#'.concat(u, ')'),
                                    children: [
                                        (0, a.jsx)('g', {
                                            className: I().softGlow,
                                            children: (0, a.jsx)('g', {
                                                filter: l ? 'url(#'.concat(p, ')') : void 0,
                                                children: (0, a.jsx)('rect', { className: I().ringOuter, fill: 'url(#'.concat(m, ')'), mask: 'url(#'.concat(d, ')') }),
                                            }),
                                        }),
                                        (0, a.jsx)('g', {
                                            className: I().hardGlow,
                                            children: (0, a.jsx)('g', {
                                                filter: l ? 'url(#'.concat(x, ')') : void 0,
                                                children: (0, a.jsx)('rect', { className: I().ringOuter, fill: 'url(#'.concat(m, ')'), mask: 'url(#'.concat(d, ')') }),
                                            }),
                                        }),
                                        (0, a.jsx)('rect', {
                                            className: I().stroke,
                                            fill: 'none',
                                            rx: 'xxs' === i ? 23.63 : 19.69,
                                            stroke: 'url(#'.concat(_, ')'),
                                            strokeWidth: 'xxs' === i ? 0.75 : 0.63,
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    });
                });
            var E = r(92520),
                R = Math.floor,
                N = Math.random;
            let L = function (e, t) {
                var r = -1,
                    a = e.length,
                    s = a - 1;
                for (t = void 0 === t ? a : t; ++r < t;) {
                    var i,
                        o = (i = r) + R(N() * (s - i + 1)),
                        n = e[o];
                    ((e[o] = e[r]), (e[r] = n));
                }
                return ((e.length = t), e);
            };
            var B = r(52611),
                O = r(14351);
            let w = function (e) {
                var t;
                return null == e
                    ? []
                    : ((t = (0, O.A)(e)),
                      (0, B.A)(t, function (t) {
                          return e[t];
                      }));
            };
            var D = r(88710),
                M = r(97155),
                z = r(88626),
                V = r(597),
                U = r.n(V);
            let H = 'animated-search-input-text',
                W = '[data-animation-target="'.concat(H, '"]'),
                G = [
                    { attributeName: 'x1', dur: '1.87s', from: '-416', to: '143' },
                    { attributeName: 'y1', dur: '1.87s', from: '-32', to: '29' },
                    { attributeName: 'x2', dur: '1.5s', from: '80', to: '507' },
                    { attributeName: 'y2', dur: '1.5s', from: '21', to: '-14' },
                ],
                F = (0, M.YK)({
                    cheerfulNotTooMuch: { id: 'search.q2v-input-placeholder-cheerful-not-too-much' },
                    favoriteArtist: { id: 'search.q2v-input-placeholder-favorite-artist' },
                    collectionTrack: { id: 'search.q2v-input-placeholder-collection-track' },
                    melodicAndDanceable: { id: 'search.q2v-input-placeholder-melodic-and-danceable' },
                }),
                Y = [F.cheerfulNotTooMuch, F.favoriteArtist, F.collectionTrack, F.melodicAndDanceable],
                X = (0, i.PA)((e) => {
                    var t, r;
                    let { isActive: i, onAnimationEnd: l } = e,
                        { settings: c } = (0, g.g)(),
                        d = !!((null == (t = c.browserInfo) ? void 0 : t.isSafari) || (null == (r = c.browserInfo) ? void 0 : r.OSFamily) === z.j.IOS),
                        { formatMessage: u } = (0, n.A)(),
                        m = (0, o.useId)(),
                        _ = (0, o.useRef)(null),
                        [h, p] = (0, o.useState)(Y),
                        x = (0, b.c)((e) => {
                            e.currentTarget === e.target && l();
                        });
                    return (
                        (0, o.useEffect)(() => {
                            var e;
                            i ||
                                null == (e = _.current) ||
                                e.querySelectorAll(W).forEach((e) => {
                                    e.pauseAnimations();
                                });
                        }, [i]),
                        (0, o.useEffect)(() => {
                            p(
                                (function (e) {
                                    return (
                                        (0, D.A)(e)
                                            ? function (e) {
                                                  return L((0, E.A)(e));
                                              }
                                            : function (e) {
                                                  return L(w(e));
                                              }
                                    )(e);
                                })(Y),
                            );
                        }, []),
                        (0, a.jsx)('div', {
                            className: (0, s.$)(U().root, { [U().root_active]: i, [U().root_safari]: d }),
                            ref: _,
                            'aria-hidden': !0,
                            children: (0, a.jsx)('div', {
                                className: U().viewport,
                                children: h.map((e, t) => {
                                    let r = t === h.length - 1,
                                        i = u(e),
                                        { phaseDelay: o, gradientAnimationBegin: n } = f(t);
                                    return (0, a.jsx)(
                                        'span',
                                        {
                                            className: (0, s.$)(U().phrase, { [U().phrase_last]: r }),
                                            onAnimationEnd: r ? x : void 0,
                                            style: { '--animated-search-input-text-phase-delay': o },
                                            children: (0, a.jsx)('div', {
                                                className: U().phraseContent,
                                                children: (0, a.jsxs)('svg', {
                                                    className: U().text,
                                                    'data-animation-target': H,
                                                    focusable: 'false',
                                                    children: [
                                                        (0, a.jsx)('defs', {
                                                            children: (0, a.jsxs)('linearGradient', {
                                                                id: ''.concat(m, '-text-gradient-').concat(t),
                                                                x1: '-416',
                                                                y1: '-32',
                                                                x2: '80',
                                                                y2: '21',
                                                                gradientUnits: 'userSpaceOnUse',
                                                                children: [
                                                                    (0, a.jsx)('stop', {
                                                                        className: (0, s.$)(U().gradientStop, U().gradientStop_start),
                                                                        stopColor: 'var(--q2v-accent-color)',
                                                                        stopOpacity: '0',
                                                                    }),
                                                                    (0, a.jsx)('stop', {
                                                                        className: (0, s.$)(U().gradientStop, U().gradientStop_middle),
                                                                        offset: '0.2',
                                                                        stopColor: 'var(--q2v-accent-color)',
                                                                    }),
                                                                    (0, a.jsx)('stop', {
                                                                        className: (0, s.$)(U().gradientStop, U().gradientStop_end),
                                                                        offset: '1',
                                                                        stopColor: 'var(--q2v-accent-color)',
                                                                        stopOpacity: '0',
                                                                    }),
                                                                    G.map((e) => {
                                                                        let { attributeName: t, dur: r, from: s, to: i } = e;
                                                                        return (0, a.jsx)(
                                                                            'animate',
                                                                            { attributeName: t, begin: n, dur: r, from: s, to: i, fill: 'freeze' },
                                                                            t,
                                                                        );
                                                                    }),
                                                                ],
                                                            }),
                                                        }),
                                                        (0, a.jsx)('text', { className: U().base, x: '0', y: '50%', children: i }),
                                                        (0, a.jsx)('text', {
                                                            className: U().gradient,
                                                            x: '0',
                                                            y: '50%',
                                                            fill: 'url(#'.concat(m, '-text-gradient-').concat(t, ')'),
                                                            children: i,
                                                        }),
                                                    ],
                                                }),
                                            }),
                                        },
                                        e.id,
                                    );
                                }),
                            }),
                        })
                    );
                });
            var $ = r(20445),
                q = r.n($);
            let K = (e) => {
                let { initialValue: t = '', correctedValue: r, className: i, autoFocus: n, onResetClick: l, innerInputProps: c, searchIconProps: d, ...u } = e,
                    m = 0 === t.length,
                    [_, h] = (0, o.useState)(t),
                    [p, x] = (0, o.useState)(0),
                    [j, g] = (0, o.useState)(!1),
                    { state: f, toggleFalse: T } = (0, C.e)(m),
                    I = (0, o.useRef)(null),
                    k = (0, o.useRef)(!!(n && m)),
                    E = (0, b.c)(() => {
                        null !== I.current && (window.clearTimeout(I.current), (I.current = null));
                    }),
                    R = (0, b.c)(() => {
                        (E(), g(!1));
                    }),
                    N = (0, b.c)((e) => {
                        var t;
                        let r = null != (t = e.selectionStart) ? t : e.value.length;
                        (h(e.value.slice(0, r)), x(e.scrollLeft));
                    }),
                    L = (0, b.c)((e) => {
                        var t;
                        let r = e.currentTarget;
                        (T(),
                            N(r),
                            E(),
                            0 === r.value.length
                                ? g(!1)
                                : (g(!0),
                                  (I.current = window.setTimeout(() => {
                                      (g(!1), (I.current = null));
                                  }, 1e3))),
                            null == c || null == (t = c.onInput) || t.call(c, e));
                    }),
                    B = (0, b.c)((e) => {
                        var t;
                        (k.current || T(), null == c || null == (t = c.onFocus) || t.call(c, e));
                    }),
                    O = (0, b.c)((e) => {
                        var t;
                        ((k.current = !1), null == c || null == (t = c.onBlur) || t.call(c, e));
                    }),
                    w = (0, b.c)((e) => {
                        var t;
                        (N(e.currentTarget), null == c || null == (t = c.onSelect) || t.call(c, e));
                    }),
                    D = (0, b.c)((e) => {
                        var t;
                        (x(e.currentTarget.scrollLeft), null == c || null == (t = c.onScroll) || t.call(c, e));
                    }),
                    M = (0, b.c)(() => {
                        (h(''), x(0), R(), null == l || l());
                    });
                ((0, o.useEffect)(() => {
                    r &&
                        (T(),
                        h(r),
                        x(0),
                        E(),
                        g(!0),
                        (I.current = window.setTimeout(() => {
                            (g(!1), (I.current = null));
                        }, 1e3)));
                }, [E, r, T]),
                    (0, o.useEffect)(() => E, [E]),
                    (0, o.useEffect)(() => {
                        m && (0, y.y)() && T();
                    }, [m, T]));
                let z = (0, v.L)(() => {
                        let { actionsClassName: e, icon: t, inputClassName: r, ...a } = null != c ? c : {},
                            i = {
                                ...a,
                                actionsClassName: (0, s.$)(q().searchInputContent, e),
                                inputClassName: (0, s.$)(q().searchInputContent, r),
                                onBlur: O,
                                onFocus: B,
                                onInput: L,
                                onSelect: w,
                                onScroll: D,
                            };
                        return void 0 === t
                            ? i
                            : null === t
                              ? { ...i, icon: t }
                              : { ...i, icon: (0, o.cloneElement)(t, { className: (0, s.$)(q().searchInputContent, t.props.className) }) };
                    }),
                    V = { ...d, className: (0, s.$)(q().searchInputContent, null == d ? void 0 : d.className) };
                return (0, a.jsxs)('div', {
                    className: (0, s.$)(q().root, i, { [q().root_introActive]: f }),
                    onPointerDownCapture: T,
                    style: { '--animated-search-input-scroll-offset': ''.concat(-p, 'px') },
                    children: [
                        (0, a.jsx)(S.D, {
                            ...u,
                            autoFocus: n,
                            className: q().searchInput,
                            initialValue: t,
                            correctedValue: r,
                            innerInputProps: z,
                            onResetClick: M,
                            searchIconProps: V,
                        }),
                        m && (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(P, { isActive: f, size: u.size }), (0, a.jsx)(X, { isActive: f, onAnimationEnd: T })] }),
                        (0, a.jsx)('div', {
                            className: q().mirrorViewport,
                            'aria-hidden': !0,
                            children: (0, a.jsxs)('div', {
                                className: q().mirrorContent,
                                children: [(0, a.jsx)('span', { children: _ }), (0, a.jsx)(A.e, { className: (0, s.$)(q().haze, { [q().haze_visible]: j }) })],
                            }),
                        }),
                    ],
                });
            };
            var Z = r(74648),
                Q = r(31006),
                J = r(24767),
                ee = r(61909),
                et = r.n(ee);
            let er = (e) => {
                let { onCorrectText: t, searchCorrectedText: r } = e,
                    s = (0, o.useMemo)(
                        () => ({
                            text: (0, a.jsx)(Q.t, {
                                'aria-label': r,
                                variant: 'text',
                                radius: 'xs',
                                onClick: t,
                                'data-test-id': _.e8.search.SEARCH_CORRECTED_TEXT_BUTTON,
                                children: (0, a.jsx)(J.t, {
                                    className: et().link,
                                    variant: 'span',
                                    size: 'm',
                                    type: 'text',
                                    'data-test-id': _.e8.search.SEARCH_CORRECTED_TEXT_BUTTON_TEXT,
                                    children: r,
                                }),
                            }),
                        }),
                        [r, t],
                    );
                return (0, a.jsx)('div', {
                    className: et().root,
                    'data-test-id': _.e8.search.SEARCH_CORRECTED_TEXT,
                    children: (0, a.jsx)(J.t, {
                        className: et().text,
                        variant: 'span',
                        size: 'm',
                        type: 'text',
                        'data-test-id': _.e8.search.SEARCH_CORRECTED_TEXT_TEXT,
                        children: (0, a.jsx)(Z.A, { id: 'search.corrected-text', values: s }),
                    }),
                });
            };
            var ea = r(19696),
                es = r(72113),
                ei = r(97674),
                eo = r(98904),
                en = r(60266),
                el = r(98969),
                ec = r.n(el);
            let ed = (e) => {
                    let { forwardRef: t, className: r, searchCorrectedText: i } = e,
                        { formatMessage: o } = (0, n.A)();
                    return (0, a.jsxs)(es.N, {
                        className: (0, s.$)(ec().root, r),
                        containerClassName: ec().container,
                        ref: t,
                        children: [
                            (0, a.jsxs)('div', {
                                className: ec().content,
                                'data-test-id': _.e8.search.SEARCH_EMPTY_CONTAINER,
                                children: [
                                    i && (0, a.jsx)('div', { className: ec().correctedTextBlock, children: i }),
                                    (0, a.jsx)(ea.t, { className: ec().icon, variant: 'search', size: 'xxl', 'data-test-id': _.e8.search.SEARCH_EMPTY_ICON }),
                                    (0, a.jsx)(ei.t, {
                                        className: ec().title,
                                        size: 's',
                                        weight: 'bold',
                                        variant: 'h3',
                                        'data-test-id': _.e8.search.SEARCH_EMPTY_HEADER,
                                        children: o({ id: 'search-results.not-found-title' }),
                                    }),
                                    (0, a.jsx)(J.t, {
                                        className: ec().subtitle,
                                        variant: 'div',
                                        type: 'text',
                                        size: 'l',
                                        weight: 'normal',
                                        'data-test-id': _.e8.search.SEARCH_EMPTY_DESCRIPTION,
                                        children: o({ id: 'search-results.not-found-description' }),
                                    }),
                                ],
                            }),
                            (0, a.jsx)(en.A, { children: (0, a.jsx)(eo.w, { className: ec().footer }) }),
                        ],
                    });
                },
                eu = (0, o.forwardRef)((e, t) => (0, a.jsx)(ed, { forwardRef: t, ...e }));
            var em = r(33580),
                e_ = r(94394),
                eh = r(18593),
                ep = r(59758),
                ex = r(2111),
                eb = r(10079),
                ev = r(46811),
                eS = r(21256),
                ej = r(69323),
                eC = r(43861),
                eA = r(58378),
                ey = r(84200),
                eg = r(21576),
                ef = r(88542),
                eT = r(10270),
                eI = r(61956),
                ek = r.n(eI);
            let eP = (e) => {
                let { item: t, scrollMargin: r, resizeObserver: s, renderItemByIndex: i } = e,
                    [n, l] = (0, ef.d)();
                (0, o.useEffect)(
                    () => (
                        n && s && s.observe(n),
                        () => {
                            n && s && s.unobserve(n);
                        }
                    ),
                    [n, s],
                );
                let c = { transform: 'translate3d(0, '.concat(t.start - r, 'px, 0)') };
                return (0, a.jsx)('div', { 'data-index': t.index, className: ek().root, ref: l, style: c, children: i(t.index) }, t.key);
            };
            var eE = r(73436),
                eR = r.n(eE);
            let eN = (e) => {
                let { count: t, getEstimateRowSize: r, renderItemByIndex: s, onChangeRange: i } = e,
                    [n, l] = (0, ef.d)(),
                    { virtualizer: c, resizeObserver: d } = (0, eT.r)({ count: t, getEstimateSize: r, containerRef: n, overscan: 3, useVirtualizerMeasurement: !1 });
                (0, o.useEffect)(() => {
                    !c.isScrolling && c.range && i && i(c.range);
                }, [i, c.isScrolling, c.range]);
                let u = c.getTotalSize(),
                    m = c.getVirtualItems(),
                    _ = c.options.scrollMargin;
                return (0, a.jsx)('div', {
                    className: eR().root,
                    style: { height: ''.concat(u, 'px') },
                    ref: l,
                    children: m.map((e) => (0, a.jsx)(eP, { item: e, scrollMargin: _, resizeObserver: d, renderItemByIndex: s }, e.key)),
                });
            };
            var eL = r(28119);
            r(30282);
            var eB = r(21646),
                eO = r(52104),
                ew = r(71142),
                eD = r(15757),
                eM = r(5407),
                ez = r(55693),
                eV = r(47964),
                eU = r(52726),
                eH = r(81877),
                eW = r(63955),
                eG = r(16704),
                eF = r(34945),
                eY = r(87475),
                eX = r.n(eY);
            let e$ = (0, i.PA)((e) => {
                let { vibe: t, children: r, className: i } = e,
                    { screen: n } = (0, eB.j)(),
                    l = null == n ? void 0 : n.pageIdForFrom,
                    [c, d] = (0, o.useState)(!1),
                    { block: u } = (0, eB.j)(),
                    m = null == u ? void 0 : u.blockIdForFrom,
                    {
                        settings: { isMobile: _ },
                        user: h,
                        freeAccess: p,
                    } = (0, g.g)(),
                    { sendPlaySearchFeedback: x } = (0, ez.z)(),
                    v = (0, eO.g)(),
                    { isPlaying: S, isPaused: j, togglePlay: C } = (0, eV.B)({ seeds: t.seeds, pageIdForFrom: l, blockIdForFrom: m }),
                    A = (0, eM.P)(),
                    y = S || j,
                    f = (0, o.useCallback)(() => {
                        _ && (c || S || (d(!0), null == x || x()), C());
                    }, [_, S, c, x, C]),
                    T = (0, b.c)(() => {
                        A() || (!p.isVibeStartRestricted && (c || S || (d(!0), null == x || x()), C(), S || v()));
                    }),
                    I = (0, o.useCallback)(
                        () =>
                            (0, a.jsx)(
                                eG.D,
                                {
                                    isPlaying: S,
                                    onClick: T,
                                    className: (0, s.$)(eX().playButton, eX().control),
                                    buttonVariant: 'default',
                                    withHover: !1,
                                    iconSize: 'xl',
                                    variant: 'filled',
                                },
                                t.getKey('PlayButton'),
                            ),
                        [S, T, t],
                    ),
                    k = (0, o.useMemo)(() => {
                        let e = !h.hasPlus && p.isFreePlaybackDisabled;
                        return h.isAuthorized
                            ? (0, a.jsx)(
                                  eU.S,
                                  {
                                      isEnabled: e && p.isVibeStartRestricted,
                                      placement: 'bottom',
                                      textVariant: 'vibe',
                                      vibeTextVariant: t.stationType,
                                      renderChildren: I,
                                  },
                                  t.getKey('BuyPlusPopover'),
                              )
                            : (0, a.jsx)(eW.Z, { isEnabled: e, placement: 'bottom', textVariant: 'vibe', vibeTextVariant: t.stationType, renderChildren: I });
                    }, [h.hasPlus, h.isAuthorized, t, I, p.isVibeStartRestricted, p.isFreePlaybackDisabled]),
                    P = (0, o.useMemo)(
                        () =>
                            (0, a.jsxs)(eD.t, {
                                className: eX().cover,
                                radius: 'round',
                                withShadow: !0,
                                onClick: f,
                                children: [
                                    (0, a.jsx)(eH.B, {
                                        size: 200,
                                        fit: 'cover',
                                        className: eX().image,
                                        style: { backgroundColor: t.backgroundColor },
                                        src: t.imageUrl,
                                        alt: t.title,
                                        withAvatarReplace: !0,
                                    }),
                                    y && (0, a.jsx)(eF.P, { stopAnimation: j, className: eX().playingAnimation }),
                                    (0, a.jsx)(ew.h, {
                                        className: (0, s.$)(eX().controls, { [eX().controls_isPlaying]: y }, eX().important),
                                        bottomContainerClassName: eX().playControl,
                                        radius: 'round',
                                        playControl: k,
                                    }),
                                ],
                            }),
                        [f, t.backgroundColor, t.imageUrl, t.title, y, j, k],
                    );
                return (0, a.jsx)(ew.M, {
                    className: (0, s.$)(eX().root, i),
                    textPosition: 'center',
                    title: (0, a.jsx)(J.t, { variant: 'div', type: 'entity', size: 's', weight: 'medium', lineClamp: 2, children: t.title }, t.getKey('Description')),
                    description: (0, a.jsx)(
                        J.t,
                        { variant: 'div', type: 'entity', size: 's', weight: 'medium', lineClamp: 1, children: t.description },
                        t.getKey('Description'),
                    ),
                    view: P,
                    children: r,
                });
            });
            var eq = r(98427),
                eK = r(84384),
                eZ = r(91087),
                eQ = r(6668),
                eJ = r(97956),
                e0 = r(98644),
                e1 = r(68594),
                e8 = r(37770),
                e2 = r(93015),
                e5 = r(66564);
            let e3 = {
                    entity: { rowGap: 16, columnGap: 16, estimateRowSize: 275, minColumnWidth: 170, maxColumnWidth: 270, minColumnCount: 2, maxColumnCount: 7 },
                    clip: { rowGap: 16, columnGap: 16, estimateRowSize: 235, minColumnWidth: 200, maxColumnWidth: 400, minColumnCount: 1, maxColumnCount: 6 },
                    concert: { rowGap: 16, columnGap: 16, estimateRowSize: 371, minColumnWidth: 170, maxColumnWidth: 227, minColumnCount: 1, maxColumnCount: 2 },
                },
                e6 = (e, t) => {
                    let [r, a] = (0, o.useState)(t || e.length > 0),
                        [s, i] = (0, o.useState)(e.at(0)),
                        n = (0, o.useRef)(void 0),
                        l = (0, o.useRef)(t),
                        c = (0, o.useRef)(t ? Date.now() : void 0),
                        d = (0, b.c)((e) => {
                            let t = Math.max(0, 2e3 - (void 0 !== c.current ? Date.now() - c.current : 2e3));
                            0 === t ? e() : (n.current = setTimeout(e, t));
                        });
                    return (
                        (0, o.useEffect)(() => {
                            let r = t && !l.current,
                                s = !t && l.current;
                            return (
                                (l.current = t),
                                r && (clearTimeout(n.current), (c.current = Date.now()), a(!0), i(void 0)),
                                s && (clearTimeout(n.current), e.length > 0 ? d(() => i(e[0])) : d(() => a(!1))),
                                () => clearTimeout(n.current)
                            );
                        }, [t, e, d]),
                        { isVisible: r, vibe: s }
                    );
                };
            var e7 = r(39361),
                e9 = r(52018),
                e4 = r(95960),
                te = r.n(e4);
            let tt = (0, i.PA)((e) => {
                let { id: t, concert: r } = e;
                return (0, a.jsxs)('div', {
                    className: te().root,
                    id: t,
                    children: [
                        (0, a.jsx)(J.t, { variant: 'div', size: 'm', weight: 'medium', className: te().city, lineClamp: 1, children: null == r ? void 0 : r.title }),
                        (0, a.jsx)(J.t, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: null == r ? void 0 : r.city }),
                        (0, a.jsx)(J.t, { variant: 'span', size: 'm', weight: 'medium', children: null == r ? void 0 : r.contentRating }),
                    ],
                });
            });
            var tr = r(63865),
                ta = r.n(tr);
            let ts = (0, i.PA)((e) => {
                let { concert: t } = e,
                    r = t.isIdentityExperimentEnabled ? e9.M : tt;
                return (0, a.jsx)(e7.V, { concert: t, radius: 's', className: ta().root, meta: (0, a.jsx)(r, { concert: t }), shouldShowMask: !0 });
            });
            var ti = r(8655),
                to = r(23192),
                tn = r(44378);
            let tl = {
                    [to.vU]: {
                        [ti.S.Dark]: 'https://music-custom-wave-media.music.yandex.net/dark_q2v_search_v2.lottie',
                        [ti.S.Light]: 'https://music-custom-wave-media.music.yandex.net/light_q2v_search_v2.lottie',
                    },
                    [to.fR]: {
                        [ti.S.Dark]: 'https://music-custom-wave-media.music.yandex.net/q2v_without_lumen_search.lottie',
                        [ti.S.Light]: 'https://music-custom-wave-media.music.yandex.net/q2v_without_lumen_search.lottie',
                    },
                },
                tc = {
                    loading: { loop: !0, markerId: 'loading' },
                    idle: { markerId: 'success' },
                    playing: { markerId: 'playing' },
                    paused: { markerId: 'playing', mode: 'reverse' },
                },
                td = (e) => (0, a.jsx)(tn.D, { animationByLumenAndTheme: tl, animationConfig: tc, ...e });
            var tu = r(79285),
                tm = r.n(tu);
            let t_ = (0, i.PA)((e) => {
                var t;
                let { className: r, requestAwakeLumenModal: i, sendSearchFeedback: o, vibe: n } = e,
                    l = (0, v.L)(() => (n ? { sendSearchFeedback: o, id: n.seedsId, type: ex.o.WAVE, blockPosition: 0, position: 0 } : null));
                return (0, a.jsx)('div', {
                    className: (0, s.$)(tm().root, r),
                    children: (0, a.jsx)(u.F, {
                        blockId: c.EntityTypes.Q2vWave,
                        blockType: c.EntityTypes.Q2vWave,
                        blockPosX: 1,
                        blockPosY: 1,
                        objectsCount: 1,
                        children: (0, a.jsx)(e_.B, {
                            objectPosX: 1,
                            objectPosY: 1,
                            objectType: c.DomainObjectType.Wave,
                            objectId: null != (t = null == n ? void 0 : n.stationId) ? t : '',
                            children: (0, a.jsx)(eZ.N.Provider, { value: l, children: (0, a.jsx)(td, { requestAwakeLumenModal: i, vibe: n }) }),
                        }),
                    }),
                });
            });
            var th = r(22549),
                tp = r.n(th);
            let tx = (0, i.PA)((e) => {
                    let {
                            forwardRef: t,
                            className: r,
                            results: i,
                            filter: n,
                            variant: l = 'grid',
                            sendSearchFeedback: d,
                            searchCorrectedText: u,
                            isShimmerVisible: m,
                            getDataByRange: _,
                            requestsCount: h,
                            q2vResults: x,
                            isShimmerActive: S,
                            requestAwakeLumenModal: j,
                            ...C
                        } = e,
                        { experiments: A } = (0, g.g)(),
                        y = (0, eL.f)(),
                        { isVisible: f, vibe: T } = e6(x, S),
                        I = y && f && n === p.n.WAVE,
                        k = ((e) => (e === p.n.CLIP ? e3.clip : e === p.n.CONCERT ? e3.concert : e3.entity))(n),
                        P = (0, b.c)(() => 56),
                        E = (0, b.c)(() => k.estimateRowSize),
                        R = (0, eQ.w)(),
                        N = (() => {
                            let e = (0, o.useRef)(new Map());
                            return (
                                (0, o.useLayoutEffect)(
                                    () => (
                                        e.current.size > 0 && e.current.clear(),
                                        () => {
                                            e.current.clear();
                                        }
                                    ),
                                    [],
                                ),
                                (0, b.c)((t, r) => (e.current.has(t) ? e.current.get(t) : (e.current.set(t, r), r)))
                            );
                        })(),
                        { from: L } = (0, eK.f)({ pageId: eq.b.SEARCH }),
                        B = (0, o.useCallback)(
                            function (e) {
                                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e,
                                    r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
                                    s = i[e];
                                if (!s)
                                    return 'list' === l
                                        ? (0, a.jsx)(e2.D, { variant: e0.X.PLAYLIST, isActive: !0 })
                                        : n === p.n.CONCERT
                                          ? (0, a.jsx)(e1.W, { isShimmerActive: !0, className: tp().concertShimmer })
                                          : n === p.n.ARTIST
                                            ? (0, a.jsx)(e8.V, { linesCount: 2, round: !0, centered: !0, isActive: !0 })
                                            : n === p.n.WAVE
                                              ? A.checkExperiment(eJ.z.WebNextWaveAgentExperiment, 'on')
                                                  ? (0, a.jsx)(e8.V, { linesCount: 3, centered: !0, isActive: !0 })
                                                  : (0, a.jsx)(e8.V, { linesCount: 2, round: !0, centered: !0, isActive: !0 })
                                              : n === p.n.PLAYLIST
                                                ? (0, a.jsx)(e8.V, { linesCount: 2, isActive: !0 })
                                                : n === p.n.CLIP
                                                  ? (0, a.jsx)(e8.V, { linesCount: 2, shimmerClassName: tp().video, isActive: !0 })
                                                  : (0, a.jsx)(e8.V, { className: tp().entityCardShimmer, isActive: !0, shimmerClassName: n === p.n.CLIP && tp().video });
                                switch (s.type) {
                                    case p.n.ALBUM:
                                        return (0, a.jsx)(
                                            eZ.N.Provider,
                                            {
                                                value: N(s.data.id, { sendSearchFeedback: d, id: s.data.id, type: ex.o.ALBUM, blockPosition: 0, position: e }),
                                                children: (0, a.jsx)(e_.B, {
                                                    objectType: s.data.mainObjectType,
                                                    objectId: String(s.data.id),
                                                    objectPosX: r + 1,
                                                    objectPosY: t + 1,
                                                    children: (0, a.jsx)(eb.a, { playbackBlockId: '', album: s.data }),
                                                }),
                                            },
                                            s.data.id,
                                        );
                                    case p.n.PLAYLIST:
                                        return (0, a.jsx)(
                                            eZ.N.Provider,
                                            {
                                                value: N(s.data.id, { sendSearchFeedback: d, id: s.data.id, type: ex.o.PLAYLIST, blockPosition: 0, position: e }),
                                                children: (0, a.jsx)(e_.B, {
                                                    objectType: c.DomainObjectType.Playlist,
                                                    objectId: s.data.id,
                                                    objectPosX: r + 1,
                                                    objectPosY: t + 1,
                                                    children: (0, a.jsx)(eC.B, { playbackBlockId: '', playlist: s.data }),
                                                }),
                                            },
                                            s.data.id,
                                        );
                                    case p.n.ARTIST:
                                        return (0, a.jsx)(
                                            eZ.N.Provider,
                                            {
                                                value: N(s.data.id, { sendSearchFeedback: d, id: s.data.id, type: ex.o.ARTIST, blockPosition: 0, position: e }),
                                                children: (0, a.jsx)(e_.B, {
                                                    objectType: c.DomainObjectType.Artist,
                                                    objectId: s.data.id,
                                                    objectPosX: r + 1,
                                                    objectPosY: t + 1,
                                                    children: (0, a.jsx)(eS.a, { playbackBlockId: '', artist: s.data }),
                                                }),
                                            },
                                            s.data.id,
                                        );
                                    case p.n.PODCAST:
                                        return (0, a.jsx)(
                                            e_.B,
                                            {
                                                objectType: c.DomainObjectType.Podcast,
                                                objectId: String(s.data.id),
                                                objectPosX: e + 1,
                                                objectPosY: 1,
                                                children: (0, a.jsx)(eZ.N.Provider, {
                                                    value: N(s.data.id, { sendSearchFeedback: d, id: s.data.id, type: ex.o.PODCAST, blockPosition: 0, position: e }),
                                                    children: (0, a.jsx)(ev.M, { album: s.data }),
                                                }),
                                            },
                                            s.data.id,
                                        );
                                    case p.n.CLIP:
                                        return (0, a.jsx)(
                                            eZ.N.Provider,
                                            {
                                                value: N(s.data.clipId, { sendSearchFeedback: d, id: s.data.clipId, type: ex.o.CLIP, blockPosition: 0, position: e }),
                                                children: (0, a.jsx)(ej.F, { clip: s.data }),
                                            },
                                            s.data.clipId,
                                        );
                                    case p.n.WAVE:
                                        if (!A.checkExperiment(eJ.z.WebNextWaveAgentExperiment, 'on'))
                                            return (0, a.jsx)(
                                                e_.B,
                                                {
                                                    objectType: c.DomainObjectType.Wave,
                                                    objectId: s.data.seedsId,
                                                    objectPosX: e + 1,
                                                    objectPosY: 1,
                                                    children: (0, a.jsx)(eZ.N.Provider, {
                                                        value: N(s.data.stationId, {
                                                            sendSearchFeedback: d,
                                                            id: s.data.stationId,
                                                            type: ex.o.WAVE,
                                                            blockPosition: 0,
                                                            position: e,
                                                        }),
                                                        children: (0, a.jsx)(e$, { vibe: s.data }),
                                                    }),
                                                },
                                                s.data.stationId,
                                            );
                                        return (0, a.jsx)(
                                            eZ.N.Provider,
                                            {
                                                value: N(s.data.stationId, {
                                                    sendSearchFeedback: d,
                                                    id: s.data.stationId,
                                                    type: ex.o.WAVE,
                                                    blockPosition: 0,
                                                    position: e,
                                                }),
                                                children: (0, a.jsx)(e_.B, {
                                                    objectType: c.DomainObjectType.Wave,
                                                    objectId: s.data.seedsId,
                                                    objectPosX: e + 1,
                                                    objectPosY: 1,
                                                    children: (0, a.jsx)(ey.y, { vibe: s.data }),
                                                }),
                                            },
                                            s.data.stationId,
                                        );
                                    case p.n.CONCERT:
                                        return (0, a.jsx)(
                                            e_.B,
                                            {
                                                objectType: c.DomainObjectType.Concert,
                                                objectId: s.data.id,
                                                objectPosX: e + 1,
                                                objectPosY: 1,
                                                children: (0, a.jsx)(ts, { concert: s.data }),
                                            },
                                            s.data.id,
                                        );
                                    case p.n.TRACK:
                                    case p.n.UGC_TRACK:
                                        return (0, a.jsx)(
                                            e_.B,
                                            {
                                                objectType: c.DomainObjectType.Track,
                                                objectId: s.data.id,
                                                objectPosX: 1,
                                                objectPosY: e + 1,
                                                children: (0, a.jsx)(eZ.N.Provider, {
                                                    value: N(s.data.entityId, {
                                                        sendSearchFeedback: d,
                                                        id: s.data.entityId,
                                                        type: ex.o.TRACK,
                                                        blockPosition: 0,
                                                        position: e,
                                                    }),
                                                    children: (0, a.jsx)(eA.c, {
                                                        track: s.data,
                                                        playContextParams: R(s.data.entityId, {
                                                            contextData: { type: eh.K.Various, meta: { id: s.data.entityId }, from: L, overrideContextType: ep.b.Search },
                                                            queueParams: { index: e, entityId: s.data.id },
                                                            loadContextMeta: !0,
                                                        }),
                                                    }),
                                                }),
                                            },
                                            s.data.id,
                                        );
                                    case p.n.PODCAST_EPISODE:
                                        return (0, a.jsx)(
                                            e_.B,
                                            {
                                                objectType: c.DomainObjectType.PodcastEpisode,
                                                objectId: s.data.id,
                                                objectPosX: e + 1,
                                                objectPosY: 1,
                                                children: (0, a.jsx)(eA.c, {
                                                    track: s.data,
                                                    playContextParams: R(s.data.entityId, {
                                                        contextData: { type: eh.K.Various, meta: { id: s.data.entityId }, from: L, overrideContextType: ep.b.Search },
                                                        queueParams: { index: e, entityId: s.data.id },
                                                        loadContextMeta: !0,
                                                    }),
                                                }),
                                            },
                                            s.data.id,
                                        );
                                }
                            },
                            [i, l, n, A, N, d, R, L, h],
                        ),
                        O = (0, v.L)(() => (m ? i.length + e5.k : i.length)),
                        w = (0, v.L)(() =>
                            'list' === l
                                ? (0, a.jsx)(eN, { count: O, getEstimateRowSize: P, renderItemByIndex: B, onChangeRange: _ })
                                : (0, a.jsx)(eg.Q, {
                                      count: O,
                                      rowGap: k.rowGap,
                                      columnGap: k.columnGap,
                                      getEstimateRowSize: E,
                                      minColumnCount: k.minColumnCount,
                                      minColumnWidth: k.minColumnWidth,
                                      maxColumnWidth: k.maxColumnWidth,
                                      maxColumnCount: k.maxColumnCount,
                                      renderItemByIndex: B,
                                      onChangeRange: _,
                                  }),
                        );
                    return (0, a.jsxs)(es.N, {
                        className: (0, s.$)(tp().root, r),
                        containerClassName: tp().container,
                        ref: t,
                        ...(0, em.OZ)(C),
                        children: [
                            (0, a.jsxs)('div', {
                                children: [
                                    u && (0, a.jsx)('div', { className: tp().correctedTextBlock, children: u }),
                                    I && (0, a.jsx)(t_, { className: tp().queryToVibe, requestAwakeLumenModal: j, sendSearchFeedback: d, vibe: T }),
                                    w,
                                ],
                            }),
                            (0, a.jsx)(en.A, { children: (0, a.jsx)(eo.w, { className: tp().footer }) }),
                        ],
                    });
                }),
                tb = (0, o.forwardRef)((e, t) => (0, a.jsx)(tx, { forwardRef: t, ...e }));
            var tv = r(9629),
                tS = r(39631),
                tj = r(38501),
                tC = r(86535),
                tA = r(48483);
            let ty = (e) => e.filter((e) => e.type !== p.n.PODCAST_EPISODE);
            var tg = r(71344),
                tf = r(11558),
                tT = r(58205),
                tI = r(18486),
                tk = r(31764),
                tP = r(1952),
                tE = r(58373),
                tR = r.n(tE);
            let tN = (e) => {
                let { className: t, ariaLabel: r, isShimmerActive: i } = e;
                return (0, a.jsxs)('div', {
                    tabIndex: 0,
                    'aria-label': r,
                    'aria-live': 'polite',
                    'aria-busy': !0,
                    className: (0, s.$)(tR().root, t),
                    children: [
                        (0, a.jsxs)('div', {
                            className: tR().infoContainer,
                            children: [
                                (0, a.jsx)(tP.W, { className: tR().cover, radius: 's', isActive: i }),
                                (0, a.jsxs)('div', {
                                    className: tR().textContainer,
                                    children: [
                                        (0, a.jsx)(tP.W, { className: tR().title, radius: 's', isActive: i }),
                                        (0, a.jsx)(tP.W, { className: tR().description, radius: 's', isActive: i }),
                                    ],
                                }),
                            ],
                        }),
                        (0, a.jsx)(tP.W, { className: tR().action, radius: 's', isActive: i }),
                    ],
                });
            };
            var tL = r(74481),
                tB = r.n(tL);
            let tO = (e) => {
                let { shimmersCount: t = 3, isShimmerActive: r = !0 } = e,
                    { formatMessage: s } = (0, n.A)();
                return Array.from({ length: t }, (e, t) =>
                    (0, a.jsx)(
                        tN,
                        {
                            className: tB().root,
                            ariaLabel: s({ id: 'loading-messages.entity-is-loading' }, { entityName: s({ id: 'search.history' }) }),
                            isShimmerActive: r,
                        },
                        t,
                    ),
                );
            };
            var tw = r(5885),
                tD = r.n(tw);
            let tM = (e) => {
                    let {
                            forwardRef: t,
                            title: r,
                            description: i,
                            viewAllAction: n,
                            coverUrl: l,
                            children: c,
                            className: d,
                            maxColumns: u = 2,
                            itemsPerColumn: m = 3,
                            containerClassName: h,
                            headerClassName: p,
                            titleSize: x,
                            showControls: b,
                            isShimmerVisible: v,
                            isShimmerActive: S,
                        } = e,
                        j = (0, o.useRef)(null),
                        C = (0, o.useId)(),
                        { items: A, columnLength: y } = (0, o.useMemo)(() => {
                            if (v)
                                return {
                                    columnLength: u,
                                    items: Array.from({ length: u }, (e, t) =>
                                        (0, a.jsx)('div', { className: tD().column, children: (0, a.jsx)(tO, { shimmersCount: 3, isShimmerActive: S }) }, t),
                                    ),
                                };
                            let e = (0, tf.A)(c, m).slice(0, (null == c ? void 0 : c.length) ? Math.ceil(c.length / m) : u);
                            return { items: e.map((e, t) => (0, a.jsx)('div', { className: tD().column, children: e }, t)), columnLength: e.length };
                        }, [c, S, v, m, u]);
                    return (0, a.jsxs)('section', {
                        ref: t,
                        className: (0, s.$)(d, tD().root),
                        'data-test-id': _.e8.search.MIXED_ENTITIES_BLOCK,
                        children: [
                            (0, a.jsx)(tI.T, {
                                className: p,
                                labeledForId: C,
                                title: r,
                                description: i,
                                coverUrl: l,
                                viewAllActionLink: n,
                                titleSize: x,
                                controls: b && (0, a.jsx)(tk.X, { className: tD().controls, carouselRef: j }),
                                withDescription: !!i,
                            }),
                            (0, a.jsx)(tT.F, {
                                className: h,
                                ref: j,
                                itemClassName: (0, s.$)(tD().item, { [tD().item_withMultipleColumns]: y > 1 }),
                                'aria-labelledby': C,
                                role: 'group',
                                children: A,
                            }),
                        ],
                    });
                },
                tz = (0, o.forwardRef)((e, t) => (0, a.jsx)(tM, { forwardRef: t, ...e }));
            var tV = r(64310),
                tU = r(48937),
                tH = r.n(tU);
            let tW = (e) => {
                let { isShimmerActive: t } = e;
                return (0, a.jsxs)('div', {
                    className: tH().root,
                    children: [
                        (0, a.jsxs)('div', {
                            className: tH().container,
                            children: [
                                (0, a.jsx)(e8.V, {
                                    className: (0, s.$)(tH().entity, tH().important),
                                    shimmerClassName: (0, s.$)(tH().cover, tH().important),
                                    round: !0,
                                    withInfo: !1,
                                    isActive: t,
                                }),
                                (0, a.jsxs)('div', {
                                    className: tH().meta,
                                    children: [
                                        (0, a.jsx)(tV.n, { textClassName: (0, s.$)(tH().title, tH().important), isActive: t }),
                                        (0, a.jsx)(tV.n, { textClassName: (0, s.$)(tH().subtitle, tH().important), isActive: t }),
                                    ],
                                }),
                            ],
                        }),
                        (0, a.jsxs)('div', {
                            className: tH().container,
                            children: [
                                (0, a.jsx)(e8.V, {
                                    className: (0, s.$)(tH().entity, tH().important),
                                    shimmerClassName: (0, s.$)(tH().cover, tH().important),
                                    withInfo: !1,
                                    isActive: t,
                                    radius: 'xs',
                                }),
                                (0, a.jsxs)('div', {
                                    className: tH().meta,
                                    children: [
                                        (0, a.jsx)(tV.n, { textClassName: (0, s.$)(tH().title, tH().important), isActive: t }),
                                        (0, a.jsx)(tV.n, { textClassName: (0, s.$)(tH().subtitle, tH().important), isActive: t }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                });
            };
            var tG = r(28777),
                tF = r.n(tG),
                tY = r(71506),
                tX = r.n(tY),
                t$ = r(12360),
                tq = r.n(t$);
            let tK = (0, i.PA)((e) => {
                let { album: t } = e;
                return (0, a.jsx)(ev.M, {
                    album: t,
                    className: (0, s.$)(tX().block, tq().root),
                    coverClassName: tX().cover,
                    playButtonIconSize: 'l',
                    likeIconSize: 'xs',
                });
            });
            var tZ = r(27639),
                tQ = r(91802),
                tJ = r.n(tQ);
            let t0 = (0, i.PA)((e) => {
                let { artist: t } = e;
                return (0, a.jsx)(tZ.c, {
                    artist: t,
                    className: (0, s.$)(tX().block, tJ().root),
                    coverClassName: tX().cover,
                    playButtonIconSize: 'l',
                    likeIconSize: 'xs',
                    pageId: eq.b.SEARCH,
                });
            });
            var t1 = r(85463),
                t8 = r(73805),
                t2 = r(56712),
                t5 = r(13946),
                t3 = r(34232),
                t6 = r(39079),
                t7 = r(85587),
                t9 = r(62270),
                t4 = r.n(t9),
                re = r(76816),
                rt = r(91292),
                rr = r(39267),
                ra = r(80624),
                rs = r.n(ra);
            let ri = (0, i.PA)((e) => {
                var t;
                let { track: r } = e,
                    { from: i } = (0, eK.f)(),
                    { formatMessage: l } = (0, n.A)(),
                    c = {
                        contextData: { type: eh.K.Various, meta: { id: r.entityId }, from: i, overrideContextType: ep.b.Search },
                        queueParams: { index: 0, entityId: r.id },
                        loadContextMeta: !0,
                    },
                    d = (0, t6.D)({ playContextParams: c, entityId: r.entityId }),
                    u = (0, o.useCallback)(
                        (e) =>
                            (0, a.jsx)(rr.q, {
                                hasContentRestrictionModalAccess: r.isAvailable && r.isRestrictedByContentSettings,
                                isAvailable: r.isAvailableForInteraction,
                                isDisliked: r.isDisliked,
                                coverUri: r.coverUri,
                                title: r.title,
                                className: (0, s.$)(tX().cover, rs().cover),
                                alt: l({ id: 'entity-names.track-name-by-type' }, { type: (0, t3.y)(r.type), name: r.title }),
                                radius: 'xs',
                                ...e,
                            }),
                        [l, r.coverUri, r.isAvailable, r.isRestrictedByContentSettings, r.isAvailableForInteraction, r.isDisliked, r.title, r.type],
                    ),
                    m = (0, t1.O)({ track: r, entityType: t7.n.AUDIOBOOK }),
                    _ = (0, v.L)(() =>
                        r.url && r.isAvailableForInteraction
                            ? (0, a.jsx)(rt.N, { className: (0, s.$)(t4().text, t4().titleLink), href: r.url, onClick: m, children: r.title })
                            : (0, a.jsx)(J.t, { className: (0, s.$)(t4().text, t4().titleText), size: 'm', variant: 'div', type: 'text', children: r.title }),
                    ),
                    h = (0, o.useCallback)(
                        (e, t) => {
                            var s;
                            return (null == (s = r.artists) ? void 0 : s.length)
                                ? (0, a.jsx)(t5.i, { linkClassName: e, captionClassName: t, artists: r.artists, lineClamp: 1, withLink: r.isAvailableForInteraction })
                                : null;
                        },
                        [r.artists, r.isAvailableForInteraction],
                    );
                return (0, a.jsx)(t2.C, {
                    className: (0, s.$)(tX().block, rs().root, t4().root, { [t4().root_disabled]: !r.isAvailableForInteraction }),
                    track: r,
                    meta: (0, a.jsx)(re.r, {
                        isDisabled: !r.isAvailableForInteraction,
                        version: r.version,
                        title: _,
                        artistsComponent: h,
                        getDescriptionTexts: r.getDescriptionTexts,
                        explicitMarkVariant: r.explicitDisclaimer,
                        releaseYear: (null == (t = r.mainAlbum) ? void 0 : t.isNonMusic) ? r.mainAlbum.year : void 0,
                    }),
                    playButtonCellRender: u,
                    playButtonIconSize: 'l',
                    controls: (0, a.jsx)(t8.Q, { track: r, utmLink: c.contextData.utmLink, likeIconSize: 'xs' }),
                    ...d,
                });
            });
            var ro = r(91289),
                rn = r(6424),
                rl = r.n(rn);
            let rc = (0, i.PA)((e) => {
                    let { clip: t } = e;
                    return (0, tj.d)()
                        ? (0, a.jsx)(ro.N, {
                              clip: t,
                              className: tX().block,
                              coverClassName: rl().cover,
                              playButtonIconSize: 'l',
                              likeIconSize: 'xs',
                              shouldShowTimecode: !0,
                          })
                        : null;
                }),
                rd = (0, i.PA)((e) => {
                    let { id: t, concert: r } = e,
                        s = [],
                        i = (0, a.jsx)(J.t, { variant: 'span', size: 'm', weight: 'medium', 'aria-hidden': !0, children: '•' });
                    return (
                        (null == r ? void 0 : r.city) && s.push((0, a.jsx)(J.t, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: r.city })),
                        (null == r ? void 0 : r.contentRating) && s.push(i, (0, a.jsx)(J.t, { variant: 'span', size: 'm', weight: 'medium', children: r.contentRating })),
                        (0, a.jsxs)('div', {
                            className: te().root,
                            id: t,
                            children: [
                                (0, a.jsx)(J.t, {
                                    variant: 'div',
                                    size: 'm',
                                    weight: 'medium',
                                    className: te().city,
                                    lineClamp: 1,
                                    children: null == r ? void 0 : r.title,
                                }),
                                (0, a.jsx)('div', { className: te().info, children: s.map((e, t) => (0, o.cloneElement)(e, { key: t })) }),
                            ],
                        })
                    );
                });
            var ru = r(89592),
                rm = r.n(ru);
            let r_ = (0, i.PA)((e) => {
                let { concert: t } = e,
                    r = t.isIdentityExperimentEnabled ? e9.M : rd;
                return (0, a.jsx)(e7.V, { concert: t, radius: 's', className: rm().root, meta: (0, a.jsx)(r, { concert: t }), shouldShowMask: !0 });
            });
            var rh = r(50392),
                rp = r.n(rh);
            let rx = (0, i.PA)((e) => {
                let { album: t } = e;
                return (0, a.jsx)(ev.M, {
                    album: t,
                    className: (0, s.$)(tX().block, rp().root),
                    coverClassName: tX().cover,
                    playButtonIconSize: 'l',
                    likeIconSize: 'xs',
                    shouldShowReleaseYear: !0,
                });
            });
            var rb = r(32506),
                rv = r(94698),
                rS = r.n(rv);
            let rj = (0, i.PA)((e) => {
                let { data: t } = e,
                    { formatMessage: r } = (0, n.A)();
                return (0, a.jsx)('div', {
                    className: rS().root,
                    children: (0, a.jsx)(rb.F, { textButton: r({ id: 'interface-actions.further' }), meta: t, buttonClassName: (0, s.$)(rS().button, rS().important) }),
                });
            });
            var rC = r(4196),
                rA = r(3448),
                ry = r.n(rA);
            let rg = (0, i.PA)((e) => {
                let { playlist: t } = e;
                return (0, a.jsx)(rC.v, {
                    playlist: t,
                    className: (0, s.$)(tX().block, ry().root),
                    coverClassName: tX().cover,
                    playButtonIconSize: 'l',
                    likeIconSize: 'xs',
                });
            });
            var rf = r(48215),
                rT = r(35786),
                rI = r.n(rT);
            let rk = (0, i.PA)((e) => {
                let { track: t } = e,
                    { from: r } = (0, eK.f)(),
                    { formatMessage: i } = (0, n.A)(),
                    {
                        settings: { isMobile: l },
                    } = (0, g.g)(),
                    c = {
                        contextData: { type: eh.K.Various, meta: { id: t.entityId }, from: r, overrideContextType: ep.b.Search },
                        queueParams: { index: 0, entityId: t.id },
                        loadContextMeta: !0,
                    },
                    d = (0, t6.D)({ playContextParams: c, entityId: t.entityId }),
                    u = (0, o.useCallback)(
                        (e) =>
                            (0, a.jsx)(rr.q, {
                                hasContentRestrictionModalAccess: t.isAvailable && t.isRestrictedByContentSettings,
                                isAvailable: t.isAvailableForInteraction,
                                isDisliked: t.isDisliked,
                                coverUri: t.coverUri,
                                title: t.title,
                                className: (0, s.$)(tX().cover, rI().cover),
                                alt: i({ id: 'entity-names.track-name-by-type' }, { type: (0, t3.y)(t.type), name: t.title }),
                                radius: 'xs',
                                ...e,
                            }),
                        [i, t.coverUri, t.isAvailable, t.isRestrictedByContentSettings, t.isAvailableForInteraction, t.isDisliked, t.title, t.type],
                    );
                return (0, a.jsx)(t2.C, {
                    className: (0, s.$)(tX().block, rI().root),
                    track: t,
                    meta: (0, a.jsx)(rf.w, {
                        podcastMetaClassName: (0, s.$)(rI().podcastMeta, rI().important),
                        titleContainerClassName: (0, s.$)(rI().titleContainer, rI().important),
                        textClassName: (0, s.$)(rI().text, rI().important),
                        progressClassName: (0, s.$)(rI().progress, rI().important),
                        track: t,
                        playContextParams: c,
                        withListeningProgress: !0,
                        explicitSize: 'xxxs',
                        titleLineClamp: 2,
                        withAlbumTitleLink: !l,
                    }),
                    playButtonCellRender: u,
                    playButtonIconSize: 'l',
                    controls: (0, a.jsx)(t8.Q, { track: t, utmLink: c.contextData.utmLink, likeIconSize: 'xs' }),
                    ...d,
                    'data-test-id': _.Kq.track.TRACK_PODCAST,
                });
            });
            var rP = r(61084),
                rE = r.n(rP);
            let rR = (0, i.PA)((e) => {
                let { album: t } = e;
                return (0, a.jsx)(ev.M, {
                    album: t,
                    className: (0, s.$)(tX().block, rE().root),
                    coverClassName: tX().cover,
                    playButtonIconSize: 'l',
                    likeIconSize: 'xs',
                    description: (0, a.jsx)(Z.A, { id: 'entity-names.recently-release' }),
                });
            });
            var rN = r(15232),
                rL = r(72936),
                rB = r.n(rL);
            let rO = (0, i.PA)((e) => {
                let { track: t } = e,
                    { from: r } = (0, eK.f)(),
                    {
                        settings: { isMobile: i },
                    } = (0, g.g)(),
                    n = {
                        contextData: { type: eh.K.Various, meta: { id: t.entityId }, from: r, overrideContextType: ep.b.Search },
                        queueParams: { index: 0, entityId: t.id },
                        loadContextMeta: !0,
                    },
                    l = (0, t6.D)({ playContextParams: n, entityId: t.entityId }),
                    c = (0, o.useCallback)(
                        (e) =>
                            (0, a.jsx)(rr.q, {
                                hasContentRestrictionModalAccess: t.isAvailable && t.isRestrictedByContentSettings,
                                isAvailable: t.isAvailableForInteraction,
                                isDisliked: t.isDisliked,
                                coverUri: t.coverUri,
                                title: t.title,
                                className: (0, s.$)(tX().cover, rB().cover),
                                radius: 'xs',
                                ...e,
                            }),
                        [t.coverUri, t.isAvailable, t.isRestrictedByContentSettings, t.isAvailableForInteraction, t.isDisliked, t.title],
                    );
                return (0, a.jsx)(t2.C, {
                    className: (0, s.$)(tX().block, rB().root),
                    track: t,
                    meta: (0, a.jsx)(rN.j, { withArtistLink: !i, track: t }),
                    playButtonCellRender: c,
                    playButtonIconSize: 'l',
                    controls: (0, a.jsx)(t8.Q, { track: t, utmLink: n.contextData.utmLink, likeIconSize: 'xs' }),
                    ...l,
                    'data-test-id': _.Kq.track.SEARCH_TRACK_CARD,
                });
            });
            var rw = r(84807),
                rD = r(25596),
                rM = r(32414),
                rz = r(8990),
                rV = r(49738),
                rU = r(64546),
                rH = r(48864),
                rW = r.n(rH);
            let rG = (0, i.PA)((e) => {
                let { upcomingAlbum: t } = e,
                    r = (0, rw.D)(),
                    { user: i } = (0, g.g)(),
                    { formatMessage: l, formatDate: c } = (0, n.A)(),
                    d = (0, rD.P)(t),
                    u = (0, v.L)(() => {
                        let e = l({ id: 'entity-names.upcoming-album-name' }, { upcomingAlbumName: t.title }),
                            r = t.isPresave ? l({ id: 'entity-names.has-your-like' }) : '';
                        return ''.concat(e, ' ').concat(r);
                    }),
                    m = (0, o.useCallback)(
                        (e, r) => {
                            var s;
                            return (null == (s = t.artists) ? void 0 : s.length)
                                ? (0, a.jsx)(t5.i, { linkClassName: e, captionClassName: r, artists: t.artists, lineClamp: 1 })
                                : null;
                        },
                        [t.artists],
                    );
                return (0, a.jsxs)(rz.C, {
                    ref: r,
                    className: (0, s.$)(tX().block, t4().root, rW().root, rW().important),
                    'aria-label': u,
                    children: [
                        (0, a.jsxs)(eD.t, {
                            className: rW().cover,
                            radius: 'xs',
                            children: [
                                (0, a.jsx)(eH.B, {
                                    className: rW().coverImage,
                                    src: t.coverUri,
                                    size: 100,
                                    alt: l({ id: 'entity-names.upcoming-album-name' }, { upcomingAlbumName: t.title }),
                                    fit: 'cover',
                                    withAvatarReplace: !0,
                                    fallbackIconSize: 'm',
                                    fallbackIconVariant: 'lock',
                                }),
                                t.coverUri && (0, a.jsx)(ea.t, { className: rW().lockIcon, variant: 'lock', size: 'xs' }),
                            ],
                        }),
                        (0, a.jsx)(re.r, {
                            title: (0, a.jsx)(J.t, { className: (0, s.$)(t4().text, t4().titleText), size: 'l', variant: 'div', type: 'text', children: t.title }),
                            description: (0, a.jsx)(J.t, {
                                className: rW().releaseDate,
                                variant: 'div',
                                type: 'entity',
                                size: 'm',
                                weight: 'medium',
                                lineClamp: 1,
                                children: (0, a.jsx)(Z.A, { id: 'entity-names.upcoming-album-date', values: { releaseDate: c(t.releaseDate, (0, rM.s)()) } }),
                            }),
                            artistsComponent: m,
                            getDescriptionTexts: t.getDescriptionTexts,
                            explicitMarkVariant: t.explicitDisclaimer,
                        }),
                        (0, a.jsx)(rU.WithOffline, {
                            fallback: (0, a.jsx)(rV.c, {
                                size: 'xs',
                                iconSize: 'xs',
                                className: rW().likeButton,
                                isLiked: t.isPresave,
                                onClick: d,
                                disabled: !i.isAuthorized,
                            }),
                        }),
                    ],
                });
            });
            var rF = r(40753),
                rY = r(91198),
                rX = r(67665),
                r$ = r(64916),
                rq = r.n(r$);
            let rK = (0, i.PA)((e) => {
                    var t;
                    let { vibe: r } = e,
                        i = (0, tS._)();
                    return (0, a.jsx)(rX.H, {
                        className: (0, s.$)(rq().root, rq().important),
                        coverClassName: (0, s.$)(rq().coverClassName, rq().important),
                        playButtonIconSize: 'l',
                        vibe: r,
                        controls: i(r),
                        cover: (0, rF.wg)({ uri: r.backgroundImageUrl, color: null == (t = r.colors) ? void 0 : t.average }),
                        description: r.description,
                        agentVariant: rY.h.LARGE,
                    });
                }),
                rZ = (0, i.PA)((e) => {
                    let { results: t, isShimmerVisible: r, isShimmerActive: i, blockPosition: l, sendSearchFeedback: d } = e,
                        { formatMessage: m } = (0, n.A)(),
                        h = (0, o.useCallback)(
                            (e, t) => {
                                switch (e.type) {
                                    case tv.r.ALBUM:
                                        return (0, a.jsx)(
                                            e_.B,
                                            {
                                                objectType: c.DomainObjectType.Album,
                                                objectId: String(e.data.id),
                                                objectPosX: t + 1,
                                                objectPosY: 1,
                                                children: (0, a.jsx)(eZ.N.Provider, {
                                                    value: { sendSearchFeedback: d, id: e.data.id, type: ex.o.ALBUM, blockPosition: l, position: t },
                                                    children: (0, a.jsx)(tK, { album: e.data }),
                                                }),
                                            },
                                            e.data.id,
                                        );
                                    case tv.r.PLAYLIST:
                                        return (0, a.jsx)(
                                            e_.B,
                                            {
                                                objectType: c.DomainObjectType.Playlist,
                                                objectId: e.data.id,
                                                objectPosX: t + 1,
                                                objectPosY: 1,
                                                children: (0, a.jsx)(eZ.N.Provider, {
                                                    value: { sendSearchFeedback: d, id: e.data.id, type: ex.o.PLAYLIST, blockPosition: l, position: t },
                                                    children: (0, a.jsx)(rg, { playlist: e.data }),
                                                }),
                                            },
                                            e.data.id,
                                        );
                                    case tv.r.RECENT_RELEASE:
                                        return (0, a.jsx)(
                                            e_.B,
                                            {
                                                objectType: c.DomainObjectType.Album,
                                                objectId: String(e.data.id),
                                                objectPosX: t + 1,
                                                objectPosY: 1,
                                                children: (0, a.jsx)(eZ.N.Provider, {
                                                    value: { sendSearchFeedback: d, id: e.data.id, type: ex.o.ALBUM, blockPosition: l, position: t },
                                                    children: (0, a.jsx)(rR, { album: e.data }),
                                                }),
                                            },
                                            e.data.id,
                                        );
                                    case tv.r.WAVE:
                                        return (0, a.jsx)(
                                            e_.B,
                                            {
                                                objectType: c.DomainObjectType.Wave,
                                                objectId: e.data.stationId,
                                                objectPosX: t + 1,
                                                objectPosY: 1,
                                                children: (0, a.jsx)(eZ.N.Provider, {
                                                    value: { sendSearchFeedback: d, id: e.data.seedsId, type: ex.o.WAVE, blockPosition: l, position: t },
                                                    children: (0, a.jsx)(rK, { vibe: e.data }),
                                                }),
                                            },
                                            e.data.stationId,
                                        );
                                    case tv.r.ARTIST:
                                        return (0, a.jsx)(
                                            e_.B,
                                            {
                                                objectType: c.DomainObjectType.Artist,
                                                objectId: e.data.id,
                                                objectPosX: t + 1,
                                                objectPosY: 1,
                                                children: (0, a.jsx)(eZ.N.Provider, {
                                                    value: { sendSearchFeedback: d, id: e.data.id, type: ex.o.ARTIST, blockPosition: l, position: t },
                                                    children: (0, a.jsx)(t0, { artist: e.data }),
                                                }),
                                            },
                                            e.data.id,
                                        );
                                    case tv.r.UPCOMING:
                                        return (0, a.jsx)(
                                            e_.B,
                                            {
                                                objectType: c.DomainObjectType.UpcomingAlbum,
                                                objectId: String(e.data.id),
                                                objectPosX: t + 1,
                                                objectPosY: 1,
                                                children: (0, a.jsx)(rG, { upcomingAlbum: e.data }),
                                            },
                                            e.data.id,
                                        );
                                    case tv.r.CONCERT:
                                        return (0, a.jsx)(
                                            e_.B,
                                            {
                                                objectType: c.DomainObjectType.Concert,
                                                objectId: e.data.id,
                                                objectPosX: t + 1,
                                                objectPosY: 1,
                                                children: (0, a.jsx)(r_, { concert: e.data }),
                                            },
                                            e.data.id,
                                        );
                                    case tv.r.PODCAST:
                                        return (0, a.jsx)(
                                            e_.B,
                                            {
                                                objectType: c.DomainObjectType.Podcast,
                                                objectId: String(e.data.id),
                                                objectPosX: t + 1,
                                                objectPosY: 1,
                                                children: (0, a.jsx)(eZ.N.Provider, {
                                                    value: { sendSearchFeedback: d, id: e.data.id, type: ex.o.ALBUM, blockPosition: l, position: t },
                                                    children: (0, a.jsx)(rx, { album: e.data }),
                                                }),
                                            },
                                            e.data.id,
                                        );
                                    case tv.r.NON_MUSIC:
                                        return (0, a.jsx)(
                                            e_.B,
                                            {
                                                objectType: c.DomainObjectType.Audiobook,
                                                objectId: String(e.data.id),
                                                objectPosX: t + 1,
                                                objectPosY: 1,
                                                children: (0, a.jsx)(rx, { album: e.data }),
                                            },
                                            e.data.id,
                                        );
                                    case tv.r.PODCAST_EPISODE:
                                        return (0, a.jsx)(
                                            e_.B,
                                            {
                                                objectType: c.DomainObjectType.PodcastEpisode,
                                                objectId: e.data.id,
                                                objectPosX: t + 1,
                                                objectPosY: 1,
                                                children: (0, a.jsx)(rk, { track: e.data }),
                                            },
                                            e.data.id,
                                        );
                                    case tv.r.OVERVIEW:
                                        return (0, a.jsx)(rj, { data: e.data }, e.type);
                                    case tv.r.TRACK:
                                        return (0, a.jsx)(
                                            e_.B,
                                            {
                                                objectType: c.DomainObjectType.Track,
                                                objectId: e.data.id,
                                                objectPosX: t + 1,
                                                objectPosY: 1,
                                                children: (0, a.jsx)(eZ.N.Provider, {
                                                    value: { sendSearchFeedback: d, id: e.data.entityId, type: ex.o.TRACK, blockPosition: l, position: t },
                                                    children: (0, a.jsx)(rO, { track: e.data }),
                                                }),
                                            },
                                            e.data.id,
                                        );
                                    case tv.r.CLIP:
                                        return (0, a.jsx)(
                                            e_.B,
                                            {
                                                objectType: c.DomainObjectType.Video,
                                                objectId: String(e.data.clipId),
                                                objectPosX: t + 1,
                                                objectPosY: 1,
                                                children: (0, a.jsx)(eZ.N.Provider, {
                                                    value: { sendSearchFeedback: d, id: e.data.clipId, type: ex.o.CLIP, blockPosition: l, position: t },
                                                    children: (0, a.jsx)(rc, { clip: e.data }),
                                                }),
                                            },
                                            e.data.clipId,
                                        );
                                    case tv.r.BOOK_CHAPTER:
                                        return (0, a.jsx)(
                                            e_.B,
                                            {
                                                objectType: c.DomainObjectType.AudiobookChapter,
                                                objectId: String(e.data.id),
                                                objectPosX: t + 1,
                                                objectPosY: 1,
                                                children: (0, a.jsx)(ri, { track: e.data }),
                                            },
                                            e.data.id,
                                        );
                                    default:
                                        return null;
                                }
                            },
                            [l, d],
                        ),
                        p = (0, o.useMemo)(() => t.map((e, t) => h(e, t)).filter((e) => (0, o.isValidElement)(e)), [h, t, t.length]);
                    return r
                        ? (0, a.jsx)(tW, { isShimmerActive: i })
                        : p.length
                          ? (0, a.jsx)(u.F, {
                                blockId: tC.h.SEARCH_BEST_RESULTS,
                                blockType: tC.h.SEARCH_BEST_RESULTS,
                                blockPosX: 1,
                                blockPosY: 1,
                                objectsCount: p.length,
                                children: (0, a.jsx)('div', {
                                    className: (0, s.$)(tF().root, { [tF().root_withSingleResult]: 1 === p.length }),
                                    role: 'group',
                                    'aria-label': m({ id: 'search-results.best' }),
                                    'data-test-id': _.e8.search.SEARCH_BEST_RESULTS,
                                    children: p,
                                }),
                            })
                          : null;
                });
            var rQ = r(63766),
                rJ = r(47934);
            let r0 = (0, i.PA)((e) => {
                    let {
                            forwardRef: t,
                            items: r = [],
                            title: s,
                            sendSearchFeedback: i,
                            blockPosition: o = 0,
                            containerClassName: n,
                            headerClassName: l,
                            className: d,
                            itemClassName: u,
                            isShimmerVisible: m,
                            isShimmerActive: _,
                            isClipBlock: h,
                            ...x
                        } = e,
                        b = (0, tS._)(),
                        { search: v } = (0, g.g)(),
                        S = (0, tj.d)(),
                        j = ty(r);
                    return (v.isResolved && 0 === j.length) || (h && !S)
                        ? null
                        : (0, a.jsx)(rJ.O, {
                              isShimmerVisible: m,
                              isShimmerActive: _,
                              className: d,
                              containerClassName: n,
                              headerClassName: l,
                              showHeaderShimmer: !0,
                              title: s,
                              ref: t,
                              ...(0, em.OZ)(x),
                              itemClassName: u,
                              children: j.map((e, t) => {
                                  switch (e.type) {
                                      case p.n.ALBUM:
                                          return (0, a.jsx)(
                                              eZ.N.Provider,
                                              {
                                                  value: { sendSearchFeedback: i, id: e.data.id, type: ex.o.ALBUM, blockPosition: o, position: t },
                                                  children: (0, a.jsx)(e_.B, {
                                                      objectType: e.data.mainObjectType,
                                                      objectId: String(e.data.id),
                                                      objectPosX: t + 1,
                                                      objectPosY: 1,
                                                      children: (0, a.jsx)(eb.a, { playbackBlockId: '', album: e.data, contentLinesCount: 3 }),
                                                  }),
                                              },
                                              e.data.id,
                                          );
                                      case p.n.ARTIST:
                                          return (0, a.jsx)(
                                              eZ.N.Provider,
                                              {
                                                  value: { sendSearchFeedback: i, id: e.data.id, type: ex.o.ARTIST, blockPosition: o, position: t },
                                                  children: (0, a.jsx)(e_.B, {
                                                      objectType: c.DomainObjectType.Artist,
                                                      objectId: e.data.id,
                                                      objectPosX: t + 1,
                                                      objectPosY: 1,
                                                      children: (0, a.jsx)(eS.a, { playbackBlockId: '', artist: e.data, contentLinesCount: 3 }),
                                                  }),
                                              },
                                              e.data.id,
                                          );
                                      case p.n.PLAYLIST:
                                          return (0, a.jsx)(
                                              eZ.N.Provider,
                                              {
                                                  value: { sendSearchFeedback: i, id: e.data.id, type: ex.o.PLAYLIST, blockPosition: o, position: t },
                                                  children: (0, a.jsx)(e_.B, {
                                                      objectType: c.DomainObjectType.Playlist,
                                                      objectId: e.data.id,
                                                      objectPosX: t + 1,
                                                      objectPosY: 1,
                                                      children: (0, a.jsx)(eC.B, { playbackBlockId: '', playlist: e.data, contentLinesCount: 3 }),
                                                  }),
                                              },
                                              e.data.key,
                                          );
                                      case p.n.UGC_TRACK:
                                      case p.n.TRACK:
                                          return (0, a.jsx)(
                                              eZ.N.Provider,
                                              {
                                                  value: {
                                                      sendSearchFeedback: i,
                                                      id: e.data.albumId ? ''.concat(e.data.id, ':').concat(e.data.albumId) : e.data.id,
                                                      type: ex.o.TRACK,
                                                      blockPosition: o,
                                                      position: t,
                                                  },
                                                  children: (0, a.jsx)(rQ.w, { track: e.data, overrideContextType: ep.b.Search }),
                                              },
                                              e.data.id,
                                          );
                                      case p.n.CLIP:
                                          return (0, a.jsx)(
                                              eZ.N.Provider,
                                              {
                                                  value: { sendSearchFeedback: i, id: e.data.clipId, type: ex.o.WAVE, blockPosition: o, position: t },
                                                  children: (0, a.jsx)(ej.F, { clip: e.data }),
                                              },
                                              e.data.clipId,
                                          );
                                      case p.n.PODCAST:
                                          return (0, a.jsx)(
                                              eZ.N.Provider,
                                              {
                                                  value: { sendSearchFeedback: i, id: e.data.id, type: ex.o.PODCAST, blockPosition: o, position: t },
                                                  children: (0, a.jsx)(e_.B, {
                                                      objectType: e.data.mainObjectType,
                                                      objectId: String(e.data.id),
                                                      objectPosX: t + 1,
                                                      objectPosY: 1,
                                                      children: (0, a.jsx)(eb.a, {
                                                          playbackBlockId: '',
                                                          album: e.data,
                                                          contentLinesCount: 3,
                                                          withLikesCount: !0,
                                                          withAddition: !1,
                                                      }),
                                                  }),
                                              },
                                              e.data.id,
                                          );
                                      case p.n.WAVE:
                                          return (0, a.jsx)(
                                              e_.B,
                                              {
                                                  objectType: c.DomainObjectType.Wave,
                                                  objectId: e.data.seedsId,
                                                  objectPosX: t + 1,
                                                  objectPosY: 1,
                                                  children: (0, a.jsx)(eZ.N.Provider, {
                                                      value: { sendSearchFeedback: i, id: e.data.stationId, type: ex.o.WAVE, blockPosition: 0, position: t },
                                                      children: (0, a.jsx)(rX.H, {
                                                          vibe: e.data,
                                                          controls: b(e.data),
                                                          cover: e.data.cover,
                                                          description: e.data.description,
                                                          agentVariant: rY.h.SMALL,
                                                      }),
                                                  }),
                                              },
                                              e.data.stationId,
                                          );
                                  }
                              }),
                          });
                }),
                r1 = (0, o.forwardRef)((e, t) => (0, a.jsx)(r0, { forwardRef: t, ...e }));
            var r8 = r(97893),
                r2 = r.n(r8);
            let r5 = {
                    [p.n.ALBUM]: c.EntityTypes.Albums,
                    [p.n.ARTIST]: c.EntityTypes.Artists,
                    [p.n.PLAYLIST]: c.EntityTypes.Playlists,
                    [p.n.PODCAST]: c.EntityTypes.Podcasts,
                },
                r3 = (0, i.PA)((e) => {
                    let {
                            forwardRef: t,
                            className: r,
                            results: i,
                            bestResults: l,
                            sendSearchFeedback: c,
                            searchCorrectedText: m,
                            isShimmerVisible: x,
                            isShimmerActive: b,
                            q2vResults: S,
                            requestAwakeLumenModal: j,
                            ...C
                        } = e,
                        A = (0, tS._)(),
                        { search: y } = (0, g.g)(),
                        f = (0, tj.d)(),
                        { formatMessage: T } = (0, n.A)(),
                        I = (0, eL.f)(),
                        { isVisible: k, vibe: P } = e6(S, b),
                        E = I && k,
                        R = (0, v.L)(() => {
                            let e = {
                                [p.n.ALL]: { message: T({ id: 'search-results.best' }), type: p.n.ALL, items: [] },
                                [p.n.ARTIST]: { message: T({ id: 'search-results.artist' }), type: p.n.ARTIST, items: [] },
                                [p.n.PODCAST]: { message: T({ id: 'search-results.podcasts-and-books' }), type: p.n.PODCAST, items: [] },
                                [p.n.ALBUM]: { message: T({ id: 'search-results.album' }), type: p.n.ALBUM, items: [] },
                                [p.n.PLAYLIST]: { message: T({ id: 'search-results.playlist' }), type: p.n.PLAYLIST, items: [] },
                                [p.n.CLIP]: { message: T({ id: 'search-results.clip' }), type: p.n.CLIP, items: [] },
                            };
                            i.filter((e) => !!e).forEach((t) => {
                                if (t) {
                                    var r, a;
                                    (null == (r = e[t.type]) || r.items.push(t), null == (a = e[p.n.ALL]) || a.items.push(t));
                                }
                            });
                            let t = {
                                    [p.n.ARTIST]: _.e8.search.SEARCH_MIXED_ARTIST,
                                    [p.n.PODCAST]: _.e8.search.SEARCH_MIXED_PODCAST,
                                    [p.n.ALBUM]: _.e8.search.SEARCH_MIXED_ALBUM,
                                    [p.n.PLAYLIST]: _.e8.search.SEARCH_MIXED_PLAYLIST,
                                    [p.n.CLIP]: _.e8.search.SEARCH_MIXED_CLIP,
                                    [tv.r.PODCAST]: _.e8.search.SEARCH_MIXED_BEST_PODCAST,
                                    [tv.r.OVERVIEW]: _.e8.search.SEARCH_MIXED_BEST_OVERVIEW,
                                    [tv.r.PODCAST_EPISODE]: _.e8.search.SEARCH_MIXED_BEST_PODCAST_EPISODE,
                                    [tv.r.NON_MUSIC]: _.e8.search.SEARCH_MIXED_BEST_NON_MUSIC,
                                },
                                r = Number(E) + Number(x || l.length > 0),
                                s = 0;
                            return Object.values(e).map((e, i) => {
                                let n = e.type === p.n.CLIP;
                                if (e.type === p.n.ALL) {
                                    s += 1;
                                    let t = e.items
                                        .map((t, r) => {
                                            let {
                                                objectPosX: a,
                                                objectPosY: s,
                                                objectsCount: o,
                                            } = (0, tA.$)({ index: r, count: e.items.length, itemsCountPerColumn: 3, showedItemsCountInBlock: 6 });
                                            return (0, tg.G)({
                                                renderVibeControls: A,
                                                item: t,
                                                index: r,
                                                sendSearchFeedback: c,
                                                blockPosition: i,
                                                objectPosX: a,
                                                objectPosY: s,
                                                objectsCount: o,
                                            });
                                        })
                                        .filter((e) => (0, o.isValidElement)(e));
                                    return (0, a.jsxs)(
                                        o.Fragment,
                                        {
                                            children: [
                                                (0, a.jsx)(rZ, { results: l, isShimmerVisible: x, isShimmerActive: b, blockPosition: i, sendSearchFeedback: c }),
                                                (0, a.jsx)(u.F, {
                                                    blockId: tC.h.SEARCH_OPEN_BEST_RESULTS,
                                                    blockType: tC.h.SEARCH_OPEN_BEST_RESULTS,
                                                    blockPosX: 1,
                                                    blockPosY: 1,
                                                    objectsCount: t.length,
                                                    children: (0, a.jsx)(tz, {
                                                        containerClassName: r2().blockMixed,
                                                        className: r2().block,
                                                        maxColumns: 2,
                                                        itemsPerColumn: 3,
                                                        showControls: !0,
                                                        'aria-label': T({ id: 'search-results.other-results' }),
                                                        isShimmerVisible: x,
                                                        isShimmerActive: b,
                                                        children: t,
                                                    }),
                                                }),
                                            ],
                                        },
                                        i,
                                    );
                                }
                                let d = ty(e.items).length,
                                    m = r;
                                (!n || f) && (!y.isResolved || d > 0) && ((s += 1), (m += s));
                                let _ = t[e.type],
                                    h = (0, a.jsx)(
                                        r1,
                                        {
                                            className: r2().block,
                                            headerClassName: r2().blockHeader,
                                            containerClassName: r2().blockCarousel,
                                            blockPosition: i,
                                            items: e.items,
                                            title: e.message,
                                            sendSearchFeedback: c,
                                            isShimmerVisible: x,
                                            isShimmerActive: b,
                                            isClipBlock: n,
                                            ...(_ ? { 'data-test-id': _ } : {}),
                                        },
                                        i,
                                    ),
                                    v = r5[e.type];
                                return v ? (0, a.jsx)(u.F, { blockId: v, blockType: v, blockPosX: 1, blockPosY: m, objectsCount: d, children: h }, i) : h;
                            });
                        });
                    return (0, a.jsxs)(es.N, {
                        className: (0, s.$)(r2().root, r),
                        containerClassName: r2().container,
                        ref: t,
                        ...(0, em.OZ)(C),
                        children: [
                            (0, a.jsxs)('div', {
                                className: r2().content,
                                children: [
                                    m && (0, a.jsx)('div', { className: r2().correctedTextBlock, children: m }),
                                    (0, a.jsxs)(d.h, {
                                        tabId: h.$.TOP,
                                        tabPos: 1,
                                        isTabSelectedByDefault: !0,
                                        children: [
                                            E && (0, a.jsx)(t_, { requestAwakeLumenModal: j, sendSearchFeedback: c, vibe: P }),
                                            (0, a.jsx)('div', { className: r2().items, children: R }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, a.jsx)(en.A, { children: (0, a.jsx)(eo.w, { className: r2().footer }) }),
                        ],
                    });
                }),
                r6 = (0, o.forwardRef)((e, t) => (0, a.jsx)(r3, { forwardRef: t, ...e }));
            var r7 = r(20129),
                r9 = r(13187),
                r4 = r(90233),
                ae = r(37383),
                at = r(64284),
                ar = r(44230),
                aa = r(37670),
                as = r(4370),
                ai = r(60628),
                ao = r(74773),
                an = r(34303),
                al = r(14912),
                ac = r(53132),
                ad = r(87366),
                au = r(76099);
            let am = Math.floor(e5.k / 3);
            var a_ = r(96966),
                ah = r.n(a_),
                ap = r(25772),
                ax = r(84273),
                ab = r(35962),
                av = r(62586),
                aS = r.n(av);
            let aj = (0, i.PA)((e) => {
                let { isShimmerVisible: t, isShimmerActive: r, mixes: s } = e,
                    { formatMessage: i } = (0, n.A)(),
                    l = (0, o.useMemo)(
                        () =>
                            t
                                ? (0, ab.k)({ isActive: r, withInfo: !1 })
                                : s.map((e) =>
                                      (0, a.jsx)(
                                          ax.N,
                                          { title: e.title, weblink: e.weblink, covers: e.covers, coverSize: 80, imagesLayoutType: e.imagesLayoutType },
                                          e.id,
                                      ),
                                  ),
                        [r, t, s],
                    );
                return (0, a.jsxs)(a.Fragment, {
                    children: [
                        (0, a.jsx)(tI.T, { className: aS().carouselHeader, title: i({ id: 'entity-names.mixes' }), titleSize: 'xs', viewAllActionLink: as.Z.mixes.href }),
                        (0, a.jsx)(tT.F, { className: aS().carouselBlock, itemClassName: aS().mixItem, children: l }),
                    ],
                });
            });
            var aC = r(48704);
            let aA = (0, i.PA)((e) => {
                let { className: t } = e,
                    {
                        settings: { isMobile: r },
                        search: s,
                    } = (0, g.g)();
                return (s.mixes.loadingState === ao.G.IDLE && (0, o.use)(s.mixes.getMixes(!1)), r)
                    ? (0, a.jsx)(aj, { isShimmerVisible: s.mixes.isLoading || s.mixes.isRejected, isShimmerActive: s.mixes.isLoading, mixes: s.mixes.items })
                    : (0, a.jsx)(aC.n, {
                          isShimmerVisible: s.mixes.isLoading || s.mixes.isRejected,
                          isShimmerActive: s.mixes.isLoading,
                          mixes: s.mixes.items,
                          className: t,
                          withTitle: !0,
                      });
            });
            var ay = r(62297),
                ag = r.n(ay);
            let af = (0, i.PA)(() => {
                let e = (0, tS._)(),
                    { search: t, user: r } = (0, g.g)(),
                    { formatMessage: s } = (0, n.A)(),
                    i = t.historyPage.items;
                if (
                    ((0, o.useEffect)(
                        () => () => {
                            var e;
                            (null == (e = location) ? void 0 : e.pathname) !== as.Z.searchHistory.href && t.resetHistoryStateRequest();
                        },
                        [t],
                    ),
                    t.isHistoryReady && r.account.data.uid && (0, o.use)(t.getHistory({ userId: r.account.data.uid })),
                    0 === i.length)
                )
                    return null;
                let l = i.reduce((t, r, a) => {
                    let { objectPosX: s, objectPosY: n } = (0, tA.$)({ index: t.length, count: i.length, itemsCountPerColumn: 4 }),
                        l = (0, tg.G)({ item: r, index: a, pageId: eq.b.SEARCH, objectPosX: s, objectPosY: n, renderVibeControls: e });
                    return ((0, o.isValidElement)(l) && t.push(l), t);
                }, []);
                return (0, a.jsx)('section', {
                    className: ag().root,
                    children: (0, a.jsx)(tz, {
                        headerClassName: ag().header,
                        containerClassName: ag().content,
                        isShimmerVisible: t.isHistoryShimmerVisible,
                        isShimmerActive: t.isHistoryLoading,
                        title: s({ id: 'search.history' }),
                        viewAllAction: as.Z.searchHistory.href,
                        maxColumns: 2,
                        itemsPerColumn: 4,
                        showControls: !0,
                        children: l,
                    }),
                });
            });
            var aT = r(37717),
                aI = r(33301),
                ak = r.n(aI);
            let aP = (0, i.PA)(() => {
                    let e = (0, tS._)(),
                        { search: t, user: r } = (0, g.g)(),
                        { formatMessage: s } = (0, n.A)(),
                        i = (0, aT.t)(t.resetHistoryItems),
                        l = t.historyPage.items;
                    if (
                        ((0, o.useEffect)(
                            () => () => {
                                var e;
                                (null == (e = location) ? void 0 : e.pathname) !== as.Z.searchHistory.href && t.resetHistoryStateRequest();
                            },
                            [t],
                        ),
                        t.isHistoryReady && r.account.data.uid && (0, o.use)(t.getHistory({ userId: r.account.data.uid })),
                        0 === l.length)
                    )
                        return null;
                    let c = l.reduce((t, r, a) => {
                        let { objectPosX: s, objectPosY: i } = (0, tA.$)({ index: t.length, count: l.length, itemsCountPerColumn: 3 }),
                            n = (0, tg.G)({ item: r, index: a, pageId: eq.b.SEARCH, objectPosX: s, objectPosY: i, renderVibeControls: e });
                        return ((0, o.isValidElement)(n) && t.push(n), t);
                    }, []);
                    return (0, a.jsxs)('div', {
                        children: [
                            (0, a.jsx)(tz, {
                                headerClassName: ak().header,
                                containerClassName: ak().mixedEntitiesBlock,
                                isShimmerVisible: t.isHistoryShimmerVisible,
                                isShimmerActive: t.isHistoryLoading,
                                title: s({ id: 'search.history' }),
                                viewAllAction: as.Z.searchHistory.href,
                                titleSize: 'xs',
                                itemsPerColumn: 3,
                                children: c,
                            }),
                            (0, a.jsx)('div', {
                                className: ak().buttonContainer,
                                children: (0, a.jsx)(Q.t, {
                                    className: ak().button,
                                    'aria-label': s({ id: 'search.clear-history' }),
                                    disabled: !l.length,
                                    size: 'default',
                                    radius: 'xxxl',
                                    onClick: i,
                                    children: (0, a.jsx)(J.t, { variant: 'span', size: 'm', type: 'text', children: (0, a.jsx)(Z.A, { id: 'search.clear-history' }) }),
                                }),
                            }),
                        ],
                    });
                }),
                aE = (0, i.PA)(() => {
                    let {
                        settings: { isMobile: e },
                    } = (0, g.g)();
                    return e ? (0, a.jsx)(aP, {}) : (0, a.jsx)(af, {});
                });
            var aR = r(14847),
                aN = r(69630),
                aL = r(48827),
                aB = r(76168);
            let aO = [an.K.BEST_PLAY, an.K.SEEDS];
            var aw = r(93317);
            let aD = (0, i.PA)((e) => {
                    let { autoPlaySearchText: t, searchResults: r, setContentScrollRef: i, contentScrollRef: n, hasSearchText: d } = e,
                        {
                            lumen: m,
                            user: h,
                            search: p,
                            settings: { isMobile: x },
                        } = (0, g.g)(),
                        [b, v] = (0, ef.d)(),
                        S = (0, o.useRef)(t),
                        j = t !== S.current,
                        C = m.isTriedToLoadData && !m.isAwakened;
                    ((e) => {
                        let { isEnabled: t, shouldCancel: r } = e,
                            { sonataState: a, vibe: s } = (0, g.g)(),
                            { screen: i } = (0, eB.j)(),
                            n = null == i ? void 0 : i.pageIdForFrom,
                            d = (0, l.useSearchParams)(),
                            u = (0, aB.z)(),
                            m = (0, aL.X)({
                                entityId: c.EntityTypes.Deeplink,
                                entityType: c.EntityTypes.Deeplink,
                                objectId: c.DomainObjectType.NonApplicable,
                                objectType: c.DomainObjectType.NonApplicable,
                                playbackActionId: '',
                            }),
                            _ = (0, o.useRef)(!1),
                            h = d.get(an.K.BEST_PLAY),
                            p = d.get(an.K.SEEDS),
                            x = 'true' === h && p,
                            b = (null !== h || null !== p) && !x,
                            v = (0, o.useRef)(x ? x.split(',') : []).current,
                            S = v.length > 0,
                            { isPlaying: j, togglePlay: C } = (0, eV.B)({ blockIdForFrom: c.EntityTypes.Q2vWave, pageIdForFrom: n, seeds: v });
                        ((0, o.useEffect)(() => {
                            b && u(aO);
                        }, [b, u]),
                            (0, o.useEffect)(() => {
                                let e = !r && !t;
                                !_.current && S && !e && ((_.current = !0), r || j || s.isApplying || (a.setShouldApplyYnisonState(!1), C(), u(aO), m()));
                            }, [S, t, j, u, m, r, a, C, s.isApplying]));
                    })({ isEnabled: m.isAwakened, shouldCancel: j || C });
                    let A = p.landing.hasUpperBlocks,
                        y = x || A,
                        f = !x && A;
                    return d
                        ? r
                        : h.isAuthorized
                          ? (0, a.jsx)(aN.h, {
                                scrollElement: f ? null : n,
                                headerElement: b,
                                children: (0, a.jsxs)(es.N, {
                                    className: (0, s.$)(ah().scrollableContent, { [ah().scrollableContent_withUpperBlocks]: A }),
                                    containerClassName: ah().main,
                                    ref: i,
                                    'data-test-id': _.Xk.search.SEARCH_PAGE_CONTENT,
                                    children: [
                                        (0, a.jsx)(ap.E, {
                                            containerClassName: (0, s.$)(ah().skeletonContainer, { [ah().skeletonContainer_withUpperBlocks]: A }),
                                            headerClassName: f ? (0, s.$)(ah().skeletonHeaderWithUpperBlocks, ah().important) : void 0,
                                            stickyHeaderClassName: f
                                                ? (0, s.$)(ah().skeletonStickyHeaderWithUpperBlocks, ah().important)
                                                : (0, s.$)(ah().skeletonStickyHeader, ah().important),
                                            stickyHeaderTabIndex: y ? null : 0,
                                            headerConcealerComponent: (0, a.jsx)('div', { ref: v }),
                                            landing: p.landing,
                                            errorComponent: (0, a.jsx)(aR.SomethingWentWrong, { className: ah().error, withBackwardControl: !1 }),
                                            headerVariant: y ? aw.V.COMPOSITE : aw.V.STICKY,
                                        }),
                                        (0, a.jsx)(en.A, { children: (0, a.jsx)(eo.w, { className: ah().footer }) }),
                                    ],
                                }),
                            })
                          : (0, a.jsxs)(es.N, {
                                className: ah().scrollableContent,
                                containerClassName: ah().main,
                                ref: i,
                                children: [
                                    (0, a.jsx)(o.Suspense, {
                                        children: (0, a.jsx)(u.F, {
                                            blockId: tC.h.SEARCH_HISTORY,
                                            blockType: tC.h.SEARCH_HISTORY,
                                            blockPosX: 1,
                                            blockPosY: 1,
                                            blockIdForFrom: tC.h.SEARCH_HISTORY,
                                            objectsCount: p.historyPage.items.length,
                                            children: (0, a.jsx)(aE, {}),
                                        }),
                                    }),
                                    (0, a.jsx)(o.Suspense, { children: (0, a.jsx)(aA, { className: ah().mixes }) }),
                                    (0, a.jsx)(en.A, { children: (0, a.jsx)(eo.w, { className: ah().footer }) }),
                                ],
                            });
                }),
                aM = (0, i.PA)(() => {
                    var e;
                    let t = (0, ae.s)(),
                        r = (0, eL.f)(),
                        { awakeLumenModal: i, requestAwakeLumenModal: C } = (0, r4.z)(),
                        A = (0, j.zb)(0),
                        [y, f] = (0, o.useState)(h.$.TOP),
                        [T, I] = (0, o.useState)(!1),
                        [k, P] = (0, o.useState)(null),
                        { formatMessage: E } = (0, n.A)(),
                        { search: R, experiments: N, location: L, lumen: B, user: O, settings: w } = (0, g.g)(),
                        { isMobile: D } = w,
                        M = N.checkExperiment(eJ.z.WebNextQueryToVibeInputAnimation, 'on'),
                        { contentScrollRef: z, setContentScrollRef: V } = (0, ar.g)(),
                        U = ((e) => {
                            let { formatMessage: t } = (0, n.A)(),
                                r = (0, tj.d)(),
                                { experiments: a } = (0, g.g)(),
                                s = !a.checkExperiment(eJ.z.WebNextProductWithoutRecommendation, 'on'),
                                i = a.checkExperiment(eJ.z.WebNextSearchConcerts, 'on');
                            return e
                                ? [{ id: h.$.TOP, displayName: t({ id: 'search-filters.top' }) }, ...e].filter((e) => {
                                      if ((e.id !== h.$.CLIP || r) && (e.id !== h.$.CONCERT || i) && (e.id !== h.$.WAVES || s)) return e;
                                  })
                                : [{ id: h.$.TOP, displayName: t({ id: 'search-filters.top' }) }];
                        })(R.filters),
                        H = (0, al.X)(),
                        [W, G] = (0, o.useState)(() => {
                            var e;
                            return decodeURIComponent(null != (e = new URLSearchParams(L.searchParams).get(an.K.TEXT)) ? e : '');
                        }),
                        F = (0, o.useRef)(W),
                        Y = W.length > 0,
                        X = T && null != (e = R.searchCorrectedText) ? e : W;
                    (N.checkExperiment(eJ.z.WebNextDisableSearch, 'on') && (0, l.redirect)(as.Z.main.href),
                        (0, aa.J)(R.landing.loadingState === ao.G.RESOLVE),
                        (0, o.useEffect)(
                            () => () => {
                                (R.reset(), O.isAuthorized && R.landing.reset());
                            },
                            [O.isAuthorized, N, R],
                        ),
                        (0, o.useEffect)(() => {
                            B.isEnabled && B.getData();
                        }, [B]));
                    let $ = (0, b.c)((e, t) => {
                            (R.resetResults(), 0 !== e.length && R.getSearchResults({ text: decodeURIComponent(e), filter: t }));
                        }),
                        q = (0, b.c)(() => {
                            I(!0);
                        }),
                        Z = (0, b.c)((e) => {
                            e.trim() && P(e);
                        }),
                        Q = (0, b.c)((e) => {
                            var t, r;
                            if (!A.onTabChange || e === A.value) return;
                            A.onTabChange(e);
                            let a = null != (r = null == (t = U[e]) ? void 0 : t.id) ? r : h.$.TOP;
                            (Object.values(h.$).includes(a) && (f(a), $(F.current, a)), z && (z.scrollTop = 0));
                        }),
                        J = (0, b.c)((e) => {
                            let t = e.trim(),
                                r = encodeURIComponent(t);
                            (G(r),
                                (F.current = r),
                                0 !== A.value && Q(0),
                                $(r, h.$.TOP),
                                R.history.setShouldUpdateHistory(!0),
                                R.resetSearchCorrectedText(),
                                I(!1),
                                P(null));
                            let a = new URL(window.location.href);
                            (a.searchParams.set(an.K.TEXT, t), H(String(a)));
                        }),
                        ee = (0, b.c)((e) => {
                            var t, r;
                            let { id: a, type: s, blockPosition: i, position: o, feedbackType: n } = e;
                            R.sendFeedback({
                                blockType: s,
                                entityId: ''.concat(s, ':').concat(a),
                                timestamp: new Date().toISOString(),
                                searchRequestId: R.searchRequestId,
                                query: F.current,
                                clickType: n,
                                blockPosition: i,
                                position: o,
                                page: null != (r = null == (t = R.pagesLoader.pager) ? void 0 : t.page) ? r : 0,
                            });
                        }),
                        et = ((e) => {
                            let { search: t, searchText: r, searchFilter: a } = e;
                            return (0, o.useCallback)(
                                function (e) {
                                    var s, i;
                                    let o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
                                        n = t.pagesLoader.pager;
                                    if (!n) return;
                                    let l = null != (i = null == (s = t.pagesLoader.items) ? void 0 : s.length) ? i : 0,
                                        c = e.endIndex * o;
                                    if (l > 0 && c >= l - am) {
                                        if (!t.pagesLoader.hasMorePages) return;
                                        let e = Math.ceil(l / n.perPage);
                                        t.pagesLoader.isPageNeedToLoad(e) && t.getSearchResults({ text: decodeURIComponent(r), filter: a, page: e });
                                    }
                                },
                                [t, r, a],
                            );
                        })({ search: R, searchText: F.current, searchFilter: y }),
                        ea = (0, o.useMemo)(
                            () => (R.searchCorrectedText ? (0, a.jsx)(er, { searchCorrectedText: R.searchCorrectedText, onCorrectText: q }) : null),
                            [q, R.searchCorrectedText],
                        ),
                        es = (0, v.L)(() => {
                            var e, t;
                            if (R.isEmpty) return (0, a.jsx)(eu, { searchCorrectedText: ea });
                            let r = null != (e = R.pagesLoader.items) ? e : [],
                                s = {
                                    className: ah().searchResults,
                                    isShimmerVisible: R.isShimmerVisible,
                                    isShimmerActive: R.isLoading,
                                    results: null != (t = R.pagesLoader.items) ? t : [],
                                    requestsCount: R.pagesLoader.requestsCount,
                                    bestResults: R.bestResults,
                                    q2vResults: R.q2vResults,
                                    sendSearchFeedback: ee,
                                    searchCorrectedText: ea,
                                    getDataByRange: et,
                                    ref: V,
                                    requestAwakeLumenModal: C,
                                };
                            switch (y) {
                                case h.$.TOP:
                                    return (0, a.jsx)(d.h, {
                                        tabId: y,
                                        tabPos: R.filterPosition(y),
                                        isTabSelectedByDefault: !1,
                                        children: (0, a.jsx)(r6, { ...s, 'data-test-id': _.Xk.search.SEARCH_PAGE_RESULTS_TOP }),
                                    });
                                case h.$.TRACK:
                                    return (0, a.jsx)(d.h, {
                                        tabId: y,
                                        tabPos: R.filterPosition(y),
                                        isTabSelectedByDefault: !1,
                                        children: (0, a.jsx)(u.F, {
                                            blockId: at.U.SEARCH,
                                            blockType: c.EntityTypes.Tracks,
                                            blockPosX: 1,
                                            blockPosY: 1,
                                            objectsCount: r.length,
                                            children: (0, a.jsx)(tb, { ...s, filter: y, variant: 'list', 'data-test-id': _.Xk.search.SEARCH_PAGE_RESULTS_TRACK }),
                                        }),
                                    });
                                case h.$.ALBUM:
                                    return (0, a.jsx)(u.F, {
                                        blockId: c.EntityTypes.Albums,
                                        blockType: c.EntityTypes.Albums,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: r.length,
                                        children: (0, a.jsx)(tb, { ...s, filter: p.n.ALBUM, 'data-test-id': _.Xk.search.SEARCH_PAGE_RESULTS_ALBUM }),
                                    });
                                case h.$.PLAYLIST:
                                    return (0, a.jsx)(u.F, {
                                        blockId: c.EntityTypes.Playlists,
                                        blockType: c.EntityTypes.Playlists,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: r.length,
                                        children: (0, a.jsx)(tb, { ...s, filter: p.n.PLAYLIST, 'data-test-id': _.Xk.search.SEARCH_PAGE_RESULTS_PLAYLIST }),
                                    });
                                case h.$.ARTIST:
                                    return (0, a.jsx)(u.F, {
                                        blockId: c.EntityTypes.Artists,
                                        blockType: c.EntityTypes.Artists,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: r.length,
                                        children: (0, a.jsx)(tb, { ...s, filter: p.n.ARTIST, 'data-test-id': _.Xk.search.SEARCH_PAGE_RESULTS_ARTIST }),
                                    });
                                case h.$.PODCAST:
                                    return (0, a.jsx)(d.h, {
                                        tabId: y,
                                        tabPos: R.filterPosition(y),
                                        isTabSelectedByDefault: !1,
                                        children: (0, a.jsx)(u.F, {
                                            blockId: at.U.SEARCH,
                                            blockType: c.EntityTypes.Podcasts,
                                            blockPosX: 1,
                                            blockPosY: 1,
                                            objectsCount: r.length,
                                            children: (0, a.jsx)(tb, {
                                                ...s,
                                                filter: p.n.PODCAST,
                                                variant: 'list',
                                                'data-test-id': _.Xk.search.SEARCH_PAGE_RESULTS_PODCAST,
                                            }),
                                        }),
                                    });
                                case h.$.BOOK:
                                    return (0, a.jsx)(d.h, {
                                        tabId: y,
                                        tabPos: R.filterPosition(y),
                                        isTabSelectedByDefault: !1,
                                        children: (0, a.jsx)(u.F, {
                                            blockId: at.U.SEARCH,
                                            blockType: c.EntityTypes.Podcasts,
                                            blockPosX: 1,
                                            blockPosY: 1,
                                            objectsCount: r.length,
                                            children: (0, a.jsx)(tb, { ...s, filter: p.n.BOOK, variant: 'list', 'data-test-id': _.Xk.search.SEARCH_PAGE_RESULTS_BOOK }),
                                        }),
                                    });
                                case h.$.CLIP:
                                    return (0, a.jsx)(tb, { ...s, filter: p.n.CLIP, 'data-test-id': _.Xk.search.SEARCH_PAGE_RESULTS_CLIP });
                                case h.$.WAVES:
                                    return (0, a.jsx)(d.h, {
                                        tabId: y,
                                        tabPos: R.filterPosition(y),
                                        isTabSelectedByDefault: !1,
                                        children: (0, a.jsx)(u.F, {
                                            blockId: at.U.SEARCH,
                                            blockType: p.n.WAVE,
                                            blockPosX: 1,
                                            blockPosY: 1,
                                            objectsCount: r.length,
                                            children: (0, a.jsx)(tb, { ...s, filter: p.n.WAVE, 'data-test-id': _.Xk.search.SEARCH_PAGE_RESULTS_WAVES }),
                                        }),
                                    });
                                case h.$.CONCERT:
                                    return (0, a.jsx)(d.h, {
                                        tabId: y,
                                        tabPos: R.filterPosition(y),
                                        isTabSelectedByDefault: !1,
                                        children: (0, a.jsx)(u.F, {
                                            blockId: at.U.SEARCH,
                                            blockType: c.EntityTypes.Concerts,
                                            blockPosX: 1,
                                            blockPosY: 1,
                                            objectsCount: r.length,
                                            children: (0, a.jsx)(tb, { ...s, filter: p.n.CONCERT, 'data-test-id': _.Xk.search.SEARCH_PAGE_RESULTS_CONCERT }),
                                        }),
                                    });
                                default:
                                    return ea;
                            }
                        }),
                        ei = (0, o.useMemo)(() => {
                            if (Y)
                                return (0, a.jsx)(ac.F, {
                                    className: ah().carousel,
                                    carouselElement: (0, a.jsx)(au.wI, {
                                        className: ah().tabs,
                                        ...A,
                                        onTabChange: Q,
                                        children: U.map((e, t) =>
                                            (0, a.jsx)(
                                                ad.o,
                                                { className: (0, s.$)(ah().tab, { [ah().tab_selected]: t === A.value }), title: e.displayName, value: t },
                                                t,
                                            ),
                                        ),
                                    }),
                                });
                        }, [U, Q, A, Y]),
                        eo = (0, v.L)(() => {
                            let e = r ? E({ id: 'search.input-placeholder-q2v' }) : E({ id: 'search.input-placeholder' }),
                                t = {
                                    className: ah().input,
                                    autoFocus: !0,
                                    initialValue: F.current,
                                    placeholder: e,
                                    onChange: J,
                                    resetButtonAriaLabel: E({ id: 'interface-actions.reset-search-input' }),
                                    correctedValue: null != k ? k : T ? R.searchCorrectedText : null,
                                    innerInputProps: { 'data-test-id': _.Xk.search.SEARCH_PAGE_SEARCH_INPUT },
                                    resetButtonProps: { 'data-test-id': _.Xk.search.SEARCH_PAGE_SEARCH_INPUT_RESET_BUTTON },
                                    searchIconProps: { 'data-test-id': _.Xk.search.SEARCH_PAGE_SEARCH_INPUT_ICON },
                                };
                            return M ? (0, a.jsx)(K, { ...t }) : (0, a.jsx)(S.D, { ...t });
                        }),
                        en = (0, b.c)(() => {
                            if (R.landing.isLoaded) return R.landing.getSkeleton({ id: x.p.SEARCH }, { preloadBlocksCount: 2, withWizardRefresh: !0 });
                        });
                    return (
                        R.isNeededToLoad && Y && (0, o.use)(R.getSearchResults({ text: decodeURIComponent(W), filter: y })),
                        O.isAuthorized &&
                            R.landing.isNeededToLoad &&
                            !Y &&
                            (0, o.use)(R.landing.getSkeleton({ id: x.p.SEARCH }, { preloadBlocksCount: 2, withWizardRefresh: !0 })),
                        (0, a.jsxs)(m.a, {
                            shouldTrackIncomingDeeplink: !0,
                            pageId: c.AppScreen.SearchScreen,
                            pageIdForFrom: eq.b.SEARCH,
                            skeletonId: x.p.SEARCH,
                            displayReasonId: R.searchRequestId,
                            children: [
                                i,
                                (0, a.jsx)(ai.m.Provider, {
                                    value: Z,
                                    children: (0, a.jsxs)('div', {
                                        className: (0, s.$)(ah().root, { [ah().root_showFilters]: Y, [ah().root_mobile]: D }),
                                        style: t,
                                        'data-test-id': _.Xk.search.SEARCH_PAGE,
                                        children: [
                                            (0, a.jsxs)('div', { className: ah().header, 'data-test-id': _.Xk.search.SEARCH_PAGE_HEADER_CONTAINER, children: [eo, ei] }),
                                            (0, a.jsx)('div', {
                                                className: ah().content,
                                                children: (0, a.jsx)(aD, {
                                                    autoPlaySearchText: X,
                                                    hasSearchText: Y,
                                                    contentScrollRef: z,
                                                    setContentScrollRef: V,
                                                    searchResults: es,
                                                }),
                                            }),
                                        ],
                                    }),
                                }),
                                (0, a.jsx)(r9.D, {}),
                                (0, a.jsx)(r7.p, { onFinishSuccess: en }),
                            ],
                        })
                    );
                });
        },
        94698: (e) => {
            e.exports = {
                root: 'SearchBestResultsOverviewBlock_root__m1nKx',
                button: 'SearchBestResultsOverviewBlock_button__F2FaR',
                important: 'SearchBestResultsOverviewBlock_important__oLQCU',
            };
        },
        95958: (e, t, r) => {
            'use strict';
            r.d(t, { J9: () => n, NU: () => i, R8: () => d, U_: () => s, VT: () => o, Vj: () => u, n4: () => c, uU: () => a, z9: () => l });
            var a = 'http.method',
                s = 'http.url',
                i = 'http.url.query',
                o = 'http.request.headers',
                n = 'http.response.headers',
                l = 'http.status_code',
                c = 'http.response.duration',
                d = 'exception.message',
                u = 'exception.code';
        },
        96966: (e) => {
            e.exports = {
                header: 'SearchPage_header__T2OUM',
                root: 'SearchPage_root__TtwTi',
                root_showFilters: 'SearchPage_root_showFilters__pb2o1',
                input: 'SearchPage_input__7L7wS',
                root_mobile: 'SearchPage_root_mobile__caKC9',
                content: 'SearchPage_content__Ax9D6',
                scrollableContent: 'SearchPage_scrollableContent__qdrWa',
                scrollableContent_withUpperBlocks: 'SearchPage_scrollableContent_withUpperBlocks___Tx_d',
                main: 'SearchPage_main__FDQGD',
                carousel: 'SearchPage_carousel__7jwGp',
                tabs: 'SearchPage_tabs__tlwgh',
                tab: 'SearchPage_tab__2yIDQ',
                tab_selected: 'SearchPage_tab_selected__Z7lYv',
                compilations: 'SearchPage_compilations__ZHEUr',
                footer: 'SearchPage_footer__uQN_X',
                error: 'SearchPage_error__WSxpu',
                skeletonStickyHeader: 'SearchPage_skeletonStickyHeader__SQqeV',
                important: 'SearchPage_important__z3aCa',
                skeletonHeaderWithUpperBlocks: 'SearchPage_skeletonHeaderWithUpperBlocks__LArR6',
                skeletonStickyHeaderWithUpperBlocks: 'SearchPage_skeletonStickyHeaderWithUpperBlocks__I1NoV',
                skeletonContainer: 'SearchPage_skeletonContainer__phbvK',
                skeletonContainer_withUpperBlocks: 'SearchPage_skeletonContainer_withUpperBlocks__J4934',
                mixes: 'SearchPage_mixes__yusZB',
            };
        },
        97155: (e, t, r) => {
            'use strict';
            r.d(t, { YK: () => u });
            var a,
                s,
                i = r(88092),
                o = r(53548),
                n = r(50987);
            (!(function (e) {
                ((e.formatDate = 'FormattedDate'),
                    (e.formatTime = 'FormattedTime'),
                    (e.formatNumber = 'FormattedNumber'),
                    (e.formatList = 'FormattedList'),
                    (e.formatDisplayName = 'FormattedDisplayName'));
            })(a || (a = {})),
                (function (e) {
                    ((e.formatDate = 'FormattedDateParts'),
                        (e.formatTime = 'FormattedTimeParts'),
                        (e.formatNumber = 'FormattedNumberParts'),
                        (e.formatList = 'FormattedListParts'));
                })(s || (s = {})));
            var l = function (e) {
                var t = (0, n.A)(),
                    r = e.value,
                    a = e.children,
                    s = (0, i.__rest)(e, ['value', 'children']);
                return a(t.formatNumberToParts(r, s));
            };
            function c(e) {
                var t = function (t) {
                    var r = (0, n.A)(),
                        a = t.value,
                        s = t.children,
                        o = (0, i.__rest)(t, ['value', 'children']),
                        l = 'string' == typeof a ? new Date(a || 0) : a;
                    return s('formatDate' === e ? r.formatDateToParts(l, o) : r.formatTimeToParts(l, o));
                };
                return ((t.displayName = s[e]), t);
            }
            function d(e) {
                var t = function (t) {
                    var r = (0, n.A)(),
                        a = t.value,
                        s = t.children,
                        l = (0, i.__rest)(t, ['value', 'children']),
                        c = r[e](a, l);
                    if ('function' == typeof s) return s(c);
                    var d = r.textComponent || o.Fragment;
                    return o.createElement(d, null, c);
                };
                return ((t.displayName = a[e]), t);
            }
            function u(e) {
                return e;
            }
            ((l.displayName = 'FormattedNumberParts'),
                (l.displayName = 'FormattedNumberParts'),
                d('formatDate'),
                d('formatTime'),
                d('formatNumber'),
                d('formatList'),
                d('formatDisplayName'),
                c('formatDate'),
                c('formatTime'));
        },
        97893: (e) => {
            e.exports = {
                root: 'SearchMixed_root__RR4QT',
                container: 'SearchMixed_container__KIfE1',
                correctedTextBlock: 'SearchMixed_correctedTextBlock___1rfE',
                block: 'SearchMixed_block__SasiH',
                blockCarousel: 'SearchMixed_blockCarousel__IQjJA',
                blockHeader: 'SearchMixed_blockHeader__L0FSh',
                blockMixed: 'SearchMixed_blockMixed__udOYV',
                footer: 'SearchMixed_footer__INQFP',
                item: 'SearchMixed_item__aTIrG',
                important: 'SearchMixed_important__1ncD8',
            };
        },
        98331: (e, t, r) => {
            'use strict';
            function a({ component: e, status: t, method: r, path: a, host: s }) {
                let i = s ? `${s} ` : '';
                return `[${e}] Request ${t} ${r} ${i}${a}`;
            }
            r.d(t, { n: () => a });
        },
        98939: (e, t, r) => {
            'use strict';
            r.d(t, { dZ: () => p, Nh: () => x, xW: () => d });
            var a = r(9519),
                s = r(98331),
                i = r(95958),
                o = r(33580),
                n = r(16992),
                l = r(69629);
            function c(e, t, r) {
                let a = (function (e) {
                    try {
                        switch (typeof e) {
                            case 'string':
                            case 'number':
                            case 'boolean':
                                return e;
                            case 'object':
                                if (null === e) return;
                                if (Array.isArray(e))
                                    return e.flatMap((e) => {
                                        switch (typeof e) {
                                            case 'string':
                                            case 'number':
                                            case 'boolean':
                                                return [String(e)];
                                            case 'object':
                                                return [null === e ? 'null' : l(e)];
                                            default:
                                                return [];
                                        }
                                    });
                                return l(e);
                            default:
                                return;
                        }
                    } catch (e) {
                        return;
                    }
                })(r);
                void 0 !== a && (e[t] = a);
            }
            let d = [
                'request.headers.cookie',
                'request.headers.x-ya-service-ticket',
                'request.headers.x-ya-user-ticket',
                'request.headers.authorization',
                'request.headers.x-authorization',
                'request.headers.x-yandex-music-crowdtest-token',
                'request.headers.content-security-policy',
                'request.headers.x-ya-balancer-service-ticket',
                'request.headers.x-balancer-tvm-service-ticket',
                'response.headers.cookie',
                'response.headers.set-cookie',
                'response.headers.x-ya-service-ticket',
                'response.headers.x-ya-user-ticket',
                'response.headers.x-ya-balancer-service-ticket',
                'response.headers.x-balancer-tvm-service-ticket',
                'response.headers.x-authorization',
                'response.headers.content-security-policy',
            ];
            function u(e, t) {
                let r = {},
                    a = e instanceof Headers ? e.entries() : Object.entries((0, o.u4)(e) ? e : {}),
                    s = 'request' === t ? i.VT : i.J9;
                for (let [e, t] of a) {
                    let a = e.toLowerCase(),
                        i = d.includes('request.headers.'.concat(a)) || d.includes('response.headers.'.concat(a)) ? 'SECRET' : t;
                    c(r, ''.concat(s, '.').concat(a), i);
                }
                return r;
            }
            function m(e) {
                return (0, o.u4)(e) ? e : {};
            }
            function _(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function h(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class p {
                logError(e, t, r, a) {
                    var s, i, o;
                    let n = m(r.cause),
                        l = m(n.request),
                        c = m(n.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (s = l.method) ? s : c.method,
                            url: _(l.url) || _(l.requestUrl) || _(c.url),
                            headers: null != (i = l.headers) ? i : c.headers,
                            body: 'function' == typeof l.json ? void 0 : null != (o = l.json) ? o : c.json,
                        },
                        response: void 0 === n.response ? void 0 : m(n.response),
                        error: r,
                        retryCount: a,
                    });
                }
                log(e) {
                    var t, r;
                    let { level: a, status: o, request: l, error: d } = e,
                        p = _(l.url),
                        x = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(p),
                        b = (function (e, t, r) {
                            let { request: a, response: s, retryCount: o } = e,
                                n = {};
                            if (
                                (c(n, i.uU, a.method),
                                c(n, i.U_, t),
                                c(n, i.NU, (null == r ? void 0 : r.search) ? r.search.slice(1) : void 0),
                                c(n, 'http.request.body', a.body),
                                c(n, 'http.request.retries', o),
                                Object.assign(n, u(a.headers, 'request')),
                                s)
                            ) {
                                let e = m(s.timings);
                                (c(n, i.z9, h(s)), c(n, i.n4, m(e.phases).total), Object.assign(n, u(s.headers, 'response')));
                            }
                            return n;
                        })(e, p, x),
                        v = 'string' == typeof l.method && l.method ? l.method : 'unknown',
                        S = (0, s.n)({
                            component: 'Resource',
                            status: o,
                            method: v,
                            host: null != (t = null == x ? void 0 : x.origin) ? t : 'unknown',
                            path: null != (r = null == x ? void 0 : x.pathname) ? r : 'unknown',
                        });
                    if (!d) return void this.logger[a](S, b);
                    let [j, C] = (0, n.$)(S, d),
                        A = { ...b, ...C };
                    (c(A, 'exception.data', d.data), this.logger[a](j, A));
                }
                constructor(e) {
                    ((0, a._)(this, 'logger', void 0),
                        (0, a._)(this, 'beforeRequestHook', (e) => {
                            this.log({ level: 'info', status: 'start', request: { method: e.method, url: e.url || e.requestUrl, headers: e.headers, body: e.json } });
                        }),
                        (0, a._)(this, 'beforeRetryHook', (e, t) => {
                            this.logError('retry', 'warn', e, t);
                        }),
                        (0, a._)(this, 'afterResponseHook', (e) => {
                            let t = m(e),
                                r = h(t);
                            if (void 0 !== r && r >= 200 && r <= 299) {
                                let r = m(t.request);
                                this.log({ level: 'info', status: 'end', request: { method: r.method, url: e.url, headers: r.headers, body: r.body }, response: t });
                            }
                            return e;
                        }),
                        (0, a._)(this, 'beforeErrorHook', (e) => (this.logError('fail', 'error', e), e)),
                        (this.logger = e));
                }
            }
            let x = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
        98969: (e) => {
            e.exports = {
                root: 'SearchEmpty_root__Yz53B',
                container: 'SearchEmpty_container__6WP_o',
                content: 'SearchEmpty_content__OdVMa',
                correctedTextBlock: 'SearchEmpty_correctedTextBlock__wR4Hh',
                icon: 'SearchEmpty_icon__NYKMM',
                title: 'SearchEmpty_title__C77x5',
                subtitle: 'SearchEmpty_subtitle__2TlGa',
                footer: 'SearchEmpty_footer__WP03G',
            };
        },
        99150: (e, t, r) => {
            'use strict';
            var a;
            (r.d(t, { R: () => a }),
                (function (e) {
                    ((e.RADIAL = 'RADIAL'), (e.STACK = 'STACK'));
                })(a || (a = {})));
        },
        99890: (e, t, r) => {
            'use strict';
            r.d(t, { C8: () => i, UC: () => o, dM: () => n, uV: () => l });
            var a = r(89916),
                s = r(98939);
            let i = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                o = (e) => (e.uid ? 'authorized' : 'no-uid'),
                n = (e) => {
                    if (!(e instanceof a.m5) || !(0, s.Nh)(e.cause)) return 'unexpected';
                    let t = ((e) => {
                        if (!(0, s.Nh)(e.cause)) return;
                        let t = e.cause.response;
                        if ('object' == typeof t && null !== t) {
                            if ('statusCode' in t && 'number' == typeof t.statusCode) return t.statusCode;
                            if ('status' in t && 'number' == typeof t.status) return t.status;
                        }
                    })(e);
                    return void 0 === t ? 'transport' : 401 === t ? '401' : t >= 400 && t < 500 ? '4xx' : t >= 500 && t < 600 ? '5xx' : 'unexpected';
                },
                l = (e) => {
                    try {
                        var t;
                        null == (t = window.musicDesktop) || t.authorization.reportDiagnostic(e);
                    } catch (e) {}
                };
        },
    },
    (e) => {
        (e.O(
            0,
            [
                6925, 692, 9608, 3089, 4262, 3418, 1191, 3776, 5926, 7859, 9609, 3377, 4119, 5395, 5767, 7627, 5389, 3130, 2205, 3076, 1639, 4316, 7074, 2211, 4604, 1138,
                893, 6252, 727, 6706, 4771, 4487, 4454, 3075, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 3098, 1924, 9638, 577, 1223, 3881, 7026, 5200, 1424,
                3317, 5847, 2591, 3291, 79, 467, 3563, 9110, 6820, 6542, 6939, 1401, 5772, 763, 2670, 7358,
            ],
            () => e((e.s = 48637)),
        ),
            (_N_E = e.O()));
    },
]);

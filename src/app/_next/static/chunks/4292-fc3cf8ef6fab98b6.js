(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4292],
    {
        554: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => a });
            let a = (e) => {
                let { uid: t, kind: i } = e;
                return ''.concat(t, ':').concat(i);
            };
        },
        989: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => n });
            let a = new Set(Object.values(i(27673).y)),
                n = (e) => {
                    let t = null == e ? void 0 : e.toLowerCase();
                    return ((e) => 'string' == typeof e && a.has(e))(t) ? t : void 0;
                };
        },
        1606: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { n: () => a }),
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
        6215: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => n });
            var a = i(88572);
            let n = (e) => ''.concat(a._.ARTIST_ITEM).concat(e);
        },
        6858: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => n });
            var a = i(18593);
            function n(e) {
                return (null == e ? void 0 : e.data.type) === a.K.Album;
            }
        },
        7147: (e) => {
            e.exports = {
                artists: 'VibePlayerbarMeta_artists__2laQI',
                artists_hidden: 'VibePlayerbarMeta_artists_hidden__cvI_7',
                generativeTitle: 'VibePlayerbarMeta_generativeTitle__ksCD6',
                slider: 'VibePlayerbarMeta_slider__pyonb',
                artists_visibleOnCompact: 'VibePlayerbarMeta_artists_visibleOnCompact__KXJ2j',
                generativeIcon: 'VibePlayerbarMeta_generativeIcon__Taac7',
            };
        },
        7227: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => s });
            var a = i(40753),
                n = i(989),
                r = i(93512);
            let s = (e, t) => (0, a.wg)({ title: e.name, seeds: e.seeds, description: e.description, type: (0, n.a)(e.type), agent: (0, r.K)(t) });
        },
        8413: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => n });
            var a = i(64485);
            let n = (e) => e === a._.PODCAST || e === a._.AUDIOBOOK || e === a._.FAIRY_TALE;
        },
        11558: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => c });
            var a = i(27403),
                n = i(21891),
                r = i(9330),
                s = 1 / 0;
            let o = function (e) {
                var t,
                    i = (t = e) ? ((t = (0, r.A)(t)) === s || t === -s ? (t < 0 ? -1 : 1) * 17976931348623157e292 : t == t ? t : 0) : 0 === t ? t : 0,
                    a = i % 1;
                return i == i ? (a ? i - a : i) : 0;
            };
            var l = Math.ceil,
                d = Math.max;
            let c = function (e, t, i) {
                t = (i ? (0, n.A)(e, t, i) : void 0 === t) ? 1 : d(o(t), 0);
                var r = null == e ? 0 : e.length;
                if (!r || t < 1) return [];
                for (var s = 0, c = 0, u = Array(l(r / t)); s < r;) u[c++] = (0, a.A)(e, s, (s += t));
                return u;
            };
        },
        12799: (e) => {
            e.exports = {
                root: 'WordsCardPopoverDesktop_root__vm3hv',
                item: 'WordsCardPopoverDesktop_item__eZPj9',
                actionItem: 'WordsCardPopoverDesktop_actionItem__l25qD',
                actionItem_active: 'WordsCardPopoverDesktop_actionItem_active__BORi3',
                divider: 'WordsCardPopoverDesktop_divider__Vy2GN',
                sourceItem: 'WordsCardPopoverDesktop_sourceItem__fUPoo',
                sourceItem_withoutIcon: 'WordsCardPopoverDesktop_sourceItem_withoutIcon__earG1',
                sourceIcon: 'WordsCardPopoverDesktop_sourceIcon__QSr8h',
            };
        },
        13187: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => s });
            var a = i(84961),
                n = i(53548),
                r = i(72288);
            let s = (0, a.PA)(() => {
                let { wizard: e } = (0, r.g)(),
                    { recordToPersist: t } = e.refresh;
                return (
                    (0, n.useEffect)(() => {
                        e.refresh.persistResponse();
                    }, [t, e]),
                    null
                );
            });
        },
        14088: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { E: () => a }),
                (function (e) {
                    ((e.SHOW_AND_LOAD = 'SHOW_AND_LOAD'), (e.LOAD_AND_SHOW = 'LOAD_AND_SHOW'));
                })(a || (a = {})));
        },
        15461: (e) => {
            e.exports = {
                root: 'VibeResetButton_root__ju8pE',
                root_visible: 'VibeResetButton_root_visible__OHA1w',
                'fade-in': 'VibeResetButton_fade-in__4Dgxq',
                root_q2v: 'VibeResetButton_root_q2v__K9GdD',
                root_withEntryPointButton: 'VibeResetButton_root_withEntryPointButton__kqOH1',
                container: 'VibeResetButton_container__JO2j1',
                icon: 'VibeResetButton_icon__2FkgG',
                button: 'VibeResetButton_button__i8Cvy',
                button_q2v: 'VibeResetButton_button_q2v__NX6iG',
                context: 'VibeResetButton_context__hsTlv',
                context_q2v: 'VibeResetButton_context_q2v__OVhK6',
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
        17114: (e) => {
            e.exports = { root: 'WordsBigCardPanelTextShimmer_root__2ZH7z', item: 'WordsBigCardPanelTextShimmer_item__rrFNo' };
        },
        18243: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => n });
            var a = i(88572);
            let n = (e) => {
                let { uid: t, kind: i } = e;
                return ''.concat(a._.PLAYLIST_ITEM).concat(t, '_').concat(i);
            };
        },
        20129: (e, t, i) => {
            'use strict';
            i.d(t, { p: () => K });
            var a = i(88800),
                n = i(65724),
                r = i(84961),
                s = i(53548),
                o = i(50987),
                l = i(74648),
                d = i(17392),
                c = i(88542),
                u = i(31006),
                _ = i(85873),
                m = i(85491),
                p = i(97674),
                v = i(24767),
                b = i(32353),
                h = i(29595),
                x = i(74965),
                g = i(51318),
                A = i(17071),
                C = i(38860),
                y = i(72288),
                f = i(27506),
                j = i(97956),
                N = i(74773),
                T = i(66943),
                k = i(53132),
                w = i(37770),
                P = i(87366),
                I = i(76099),
                E = i(79418),
                S = i(84807),
                B = i(71142),
                M = i(19696),
                R = i(15757),
                O = i(81877),
                L = i(60978),
                W = i(5818),
                V = i.n(W);
            let D = (0, r.PA)((e) => {
                let { className: t, artist: i } = e,
                    r = (0, S.D)(),
                    {
                        wizard: { toggleArtistLike: o, isArtistLiked: l },
                    } = (0, y.g)(),
                    { id: c, name: _, coverUri: m } = i,
                    p = (0, s.useCallback)(() => {
                        o(c);
                    }, [o, c]),
                    b = l(c),
                    h = (0, s.useMemo)(
                        () =>
                            (0, a.jsx)(R.t, {
                                className: V().cover,
                                radius: 'round',
                                'data-test-id': d.e8.wizard.ARTIST_CARD,
                                children: (0, a.jsxs)(u.t, {
                                    radius: 'round',
                                    className: V().coverBlock,
                                    variant: 'default',
                                    onClick: p,
                                    withRipple: !1,
                                    withHover: !1,
                                    'aria-pressed': b,
                                    'aria-label': _,
                                    'data-test-id': d.e8.wizard.ARTIST_CARD_BUTTON,
                                    children: [
                                        (0, a.jsx)(O.B, { className: V().image, src: m || L.A.src, fit: 'cover', alt: _, withAvatarReplace: !!m, 'aria-hidden': !0 }),
                                        (0, a.jsx)('div', {
                                            className: (0, n.$)(V().like),
                                            children: (0, a.jsx)(M.t, { variant: 'likedVariant', size: 's', className: V().icon }),
                                        }),
                                    ],
                                }),
                            }),
                        [b, m, _, p],
                    );
                return (0, a.jsx)(B.M, {
                    ref: r,
                    className: (0, n.$)(V().root, { [V().root_selected]: b }, t),
                    textPosition: 'center',
                    title: (0, a.jsx)(v.t, {
                        'aria-hidden': !0,
                        className: V().name,
                        variant: 'div',
                        type: 'entity',
                        size: 'l',
                        weight: 'medium',
                        lineClamp: 2,
                        'data-test-id': d.e8.wizard.ARTIST_CARD_NAME,
                        children: _,
                    }),
                    view: h,
                    'data-test-id': d.Kq.artist.ARTIST_ITEM,
                });
            });
            var F = i(63442),
                z = i.n(F);
            let U = { [b.u.Desktop]: { start: 40, end: 40 }, [b.u.Mobile]: { start: 40, end: 40 } },
                K = (0, r.PA)((e) => {
                    let { onFinishSuccess: t } = e,
                        { formatMessage: i } = (0, o.A)(),
                        {
                            wizard: r,
                            settings: { isMobile: b, isWindowsApplication: S, isLinuxApplication: B },
                            experiments: M,
                        } = (0, y.g)(),
                        { notify: R } = (0, x.l)(),
                        O = (0, C.z)(),
                        [L, W] = (0, c.d)(),
                        V = (0, s.useRef)(!1),
                        F = M.checkExperiment(j.z.WebNextWizard3, 'on'),
                        K = (0, m.zb)(0),
                        H = (0, s.useMemo)(
                            () => (e) => {
                                var t;
                                if (!K.onTabChange || e === K.value) return;
                                K.onTabChange(e);
                                let i = null == (t = r.genres[e]) ? void 0 : t.id;
                                (r.setFilter(i), null == L || L.scrollTo({ top: 0 }));
                            },
                            [r, K, L],
                        ),
                        X = (0, s.useMemo)(() => {
                            switch (r.remainingLikesToFinish) {
                                case 0:
                                    return i({ id: 'wizard.button-done' });
                                case 1:
                                    return i({ id: 'wizard.button-one-more' });
                                default:
                                    return 0 === r.selectedArtistsQuantity ? i({ id: 'wizard.button-tune' }) : i({ id: 'wizard.button-little-more' });
                            }
                        }, [r.remainingLikesToFinish, r.selectedArtistsQuantity, i]),
                        $ = (0, s.useMemo)(
                            () =>
                                (0, a.jsx)(I.wI, {
                                    className: z().tabCarousel,
                                    ...K,
                                    onTabChange: H,
                                    isShimmerVisible: r.loadingState === N.G.PENDING,
                                    shimmer: (0, a.jsx)(I.zr, { isActive: !0, className: z().tabCarousel, count: b ? 2 : 3 }),
                                    children: r.genres.map((e, t) =>
                                        (0, a.jsx)(
                                            P.o,
                                            {
                                                className: (0, n.$)(z().filter, { [z().filter_selected]: t === K.value }),
                                                titleClassName: z().tabTitle,
                                                title: e.title,
                                                value: t,
                                            },
                                            t,
                                        ),
                                    ),
                                }),
                            [r.genres, K, H, r.loadingState, b],
                        ),
                        q = (0, s.useCallback)(() => {
                            r.loadArtists(60);
                        }, [r]);
                    (0, s.useEffect)(() => {
                        r.filter && q();
                    }, [r.filter, q]);
                    let Y = (0, s.useCallback)(async () => {
                        (await r.loadGenres(), q());
                    }, [r, q]);
                    ((0, s.useEffect)(() => {
                        r.modal.isOpened && Y();
                    }, [r, r.modal.isOpened, Y]),
                        (0, s.useEffect)(() => {
                            r.loadingState === N.G.REJECT &&
                                (r.closeSession(), R((0, a.jsx)(T.h, { error: i({ id: 'error-messages.error-load-wizard' }) }), { containerId: h.u.ERROR }));
                        }, [r, r.loadGenres, r.loadingState, i, R]));
                    let G = (0, s.useMemo)(
                            () =>
                                (0, a.jsx)(p.t, {
                                    className: z().title,
                                    weight: 'bold',
                                    variant: 'h1',
                                    size: 'l',
                                    'data-test-id': d.e8.wizard.WIZARD_MODAL_TITLE,
                                    children: (0, a.jsx)(l.A, { id: 'wizard.modal-title' }),
                                }),
                            [],
                        ),
                        Q = (0, s.useCallback)(async () => {
                            if (!V.current) {
                                V.current = !0;
                                try {
                                    ((await r.finish()) === f.F.OK && (await (null == t ? void 0 : t())), r.closeSession());
                                } finally {
                                    V.current = !1;
                                }
                            }
                        }, [t, r]);
                    return (
                        (0, s.useEffect)(
                            () => (
                                null == O ||
                                    O.addShortcutsListener(A.M.MAIN, g.l.CLOSE, () => {
                                        r.modal.isOpened && Q();
                                    }),
                                () => {
                                    null == O || O.removeShortcutsListener(A.M.MAIN, g.l.CLOSE);
                                }
                            ),
                            [Q, r.modal.isOpened, O],
                        ),
                        (0, a.jsxs)(_.a, {
                            className: (0, n.$)(z().root, { [z().root_withCustomControls]: S || B }),
                            headerClassName: z().modalHeader,
                            contentClassName: z().modalContent,
                            open: r.modal.isOpened,
                            onOpenChange: r.modal.onOpenChange,
                            onClose: Q,
                            size: 'fullscreen',
                            placement: 'center',
                            labelClose: i({ id: 'interface-actions.close' }),
                            closeButtonDataTestId: d.e8.wizard.WIZARD_MODAL_CLOSE_BUTTON,
                            'data-test-id': d.e8.wizard.WIZARD_MODAL,
                            header: b ? G : void 0,
                            escapeKey: !1,
                            children: [
                                (0, a.jsxs)('div', {
                                    className: z().wrapper,
                                    children: [
                                        !b && G,
                                        (0, a.jsx)(v.t, {
                                            className: z().text,
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'normal',
                                            'data-test-id': d.e8.wizard.WIZARD_MODAL_TEXT,
                                            children: (0, a.jsx)(l.A, { id: 'wizard.modal-text' }),
                                        }),
                                        F &&
                                            (0, a.jsx)('div', {
                                                className: z().progress,
                                                children: (0, a.jsx)(v.t, {
                                                    variant: 'div',
                                                    size: 'm',
                                                    weight: 'normal',
                                                    lineClamp: 2,
                                                    'data-test-id': d.e8.wizard.WIZARD_MODAL_PROGRESS_TEXT,
                                                    children: r.progressText,
                                                }),
                                            }),
                                        (0, a.jsx)(u.t, {
                                            className: (0, n.$)(z().button, { [z().button_withProgress]: F }),
                                            size: b ? 'm' : 'l',
                                            iconPosition: 'right',
                                            radius: 'xxxl',
                                            color: 'primary',
                                            onClick: Q,
                                            disabled: !r.canFinish,
                                            'data-test-id': d.e8.wizard.WIZARD_MODAL_BUTTON,
                                            children: (0, a.jsx)(v.t, { variant: 'div', size: 'm', weight: 'medium', children: X }),
                                        }),
                                    ],
                                }),
                                (0, a.jsxs)('div', {
                                    className: z().mainContainer,
                                    children: [
                                        (0, a.jsx)(k.F, { className: z().carousel, carouselElement: $, scrollPadding: U }),
                                        (0, a.jsx)(E.$, {
                                            withFooter: !1,
                                            className: (0, n.$)(z().scrollContainer, z().important),
                                            itemContentCallback: (e) => {
                                                let t = r.artistsByGenre[e];
                                                if (!t) {
                                                    let e = i({ id: 'loading-messages.entity-is-loading' }, { entityName: i({ id: 'entity-names.artist' }) });
                                                    return (0, a.jsx)(w.V, { 'aria-label': e, round: !0, centered: !0 });
                                                }
                                                return (0, a.jsx)(D, { artist: t }, t.id);
                                            },
                                            data: r.artistsByGenre,
                                            endReached: q,
                                            listClassName: z().content,
                                            itemClassName: z().item,
                                            pageSize: 60,
                                            handleRef: W,
                                            'data-test-id': d.e8.wizard.WIZARD_MODAL_ARTISTS_GRID,
                                        }),
                                    ],
                                }),
                            ],
                        })
                    );
                });
        },
        22136: (e) => {
            e.exports = { root: 'WordsBigCardPanelLumen_root__xuEFd', image: 'WordsBigCardPanelLumen_image__j1sDJ' };
        },
        22696: (e) => {
            e.exports = { timecode: 'VibePlayerbarTimecodeWithTooltip_timecode__GbXTA', timecode_visible: 'VibePlayerbarTimecodeWithTooltip_timecode_visible__5dcu_' };
        },
        24190: (e) => {
            e.exports = { root: 'LoadingPhrase_root__0ML0A', 'gradient-sweep': 'LoadingPhrase_gradient-sweep__SncsP', text: 'LoadingPhrase_text__Ne1FD' };
        },
        24337: (e) => {
            e.exports = {
                root: 'VibeSettings_root__ufZlV',
                popover: 'VibeSettings_popover__VKqUc',
                overlay: 'VibeSettings_overlay__pusb4',
                toggleSettingsButton: 'VibeSettings_toggleSettingsButton__j6fIU',
                header: 'VibeSettings_header__OAWe2',
                actions: 'VibeSettings_actions__ckbMt',
                swipeableArea: 'VibeSettings_swipeableArea__Xx0nx',
                ripple: 'VibeSettings_ripple__kmFX6',
            };
        },
        25871: (e) => {
            e.exports = { root: 'WordsCardPopoverDisclaimer_root__yyXMs', description: 'WordsCardPopoverDisclaimer_description__0RhrR' };
        },
        27403: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => a });
            let a = function (e, t, i) {
                var a = -1,
                    n = e.length;
                (t < 0 && (t = -t > n ? 0 : n + t), (i = i > n ? n : i) < 0 && (i += n), (n = t > i ? 0 : (i - t) >>> 0), (t >>>= 0));
                for (var r = Array(n); ++a < n;) r[a] = e[a + t];
                return r;
            };
        },
        27673: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { y: () => a }),
                (function (e) {
                    ((e.DEFAULT = 'default'), (e.MIX = 'mix'), (e.Q2V = 'q2v'), (e.MULTIVIBE = 'multivibe'));
                })(a || (a = {})));
        },
        29359: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => o });
            var a = i(6858),
                n = i(18593),
                r = i(99344),
                s = i(49602);
            function o(e) {
                if (!e) return { title: void 0, type: void 0, sourceContextType: void 0 };
                let t = e.data.sourceContextType;
                if ((0, a.F)(e)) {
                    let i = e.data.meta.title;
                    if (i) return { title: i, type: n.K.Album, sourceContextType: t };
                }
                if ((0, r.K)(e)) {
                    let i = e.data.meta.title;
                    if (i) return { title: i, type: n.K.Playlist, sourceContextType: t };
                }
                if ((0, s.T)(e)) {
                    var i;
                    let a = null == (i = e.data.meta.artist) ? void 0 : i.name;
                    if (a) return { title: a, type: n.K.Artist, sourceContextType: t };
                }
                return { title: void 0, type: void 0, sourceContextType: t };
            }
        },
        34375: (e) => {
            e.exports = {
                root: 'VibePage_root__dGvPX',
                root_reshuffle: 'VibePage_root_reshuffle__gz97v',
                root_withoutPlus: 'VibePage_root_withoutPlus__xZ8r4',
                artistCover: 'VibePage_artistCover__RQee1',
                textContainer_withCover: 'VibePage_textContainer_withCover__U2z1l',
                freemiumBlock: 'VibePage_freemiumBlock__uhLoT',
                bigCardPanel: 'VibePage_bigCardPanel__RwmQ5',
                meta: 'VibePage_meta__kWwRE',
                meta_withRedesignedContext: 'VibePage_meta_withRedesignedContext__TfQf6',
                context: 'VibePage_context__CoYut',
                meta_noPlus: 'VibePage_meta_noPlus__YtQX1',
                bigCardPanelBackground: 'VibePage_bigCardPanelBackground__fr_gE',
                bigCardPanelBackground_visible: 'VibePage_bigCardPanelBackground_visible__QbEy5',
                entityMeta: 'VibePage_entityMeta__dhDch',
                entityMeta_swipeable: 'VibePage_entityMeta_swipeable__k__pw',
                entityMetaBody: 'VibePage_entityMetaBody__EITDL',
                'meta-fade-in': 'VibePage_meta-fade-in__H0xeT',
                entityMetaBody_swiping: 'VibePage_entityMetaBody_swiping__oI521',
                entityMetaBody_withoutAnimation: 'VibePage_entityMetaBody_withoutAnimation__0xKQb',
                entityMetaBody_mobile: 'VibePage_entityMetaBody_mobile__xT3M1',
                entityMetaBody_hidden: 'VibePage_entityMetaBody_hidden__4_ZfY',
                vibeAnimation: 'VibePage_vibeAnimation__qQ6ci',
                bigCardPanel_opened: 'VibePage_bigCardPanel_opened__zs_Tl',
                textContainer: 'VibePage_textContainer__odK0M',
                textContainer_bottomAligned: 'VibePage_textContainer_bottomAligned__MZViD',
                dynamicArtists: 'VibePage_dynamicArtists__q3jgR',
                textContainer_withStandalonePlay: 'VibePage_textContainer_withStandalonePlay__V7Nx1',
                context_mobile: 'VibePage_context_mobile__w0tfB',
                context_hidden: 'VibePage_context_hidden__8NtHL',
                text: 'VibePage_text__sPFhf',
                important: 'VibePage_important__qFvbL',
                button: 'VibePage_button__ZWQxy',
                player_withoutAnimation: 'VibePage_player_withoutAnimation__sM09V',
                player_swiping: 'VibePage_player_swiping__WgvNR',
                player_hidden: 'VibePage_player_hidden__pPWGJ',
                player: 'VibePage_player__i4MeM',
                playerBlock: 'VibePage_playerBlock__b6ZRu',
                playerBlock_withFreemium: 'VibePage_playerBlock_withFreemium__8Avmc',
                playerBlock_shifted: 'VibePage_playerBlock_shifted__afwnY',
                albumCover: 'VibePage_albumCover__dHtVi',
                albumCover_hidden: 'VibePage_albumCover_hidden__qcSqu',
                words: 'VibePage_words__39Mii',
                words_mobile: 'VibePage_words_mobile__fxtu0',
                words_hidden: 'VibePage_words_hidden__4_uEt',
                wheel: 'VibePage_wheel__E_p8_',
                wheel_hidden: 'VibePage_wheel_hidden__Yd8xW',
                meta_touchCover: 'VibePage_meta_touchCover__QOp2O',
                meta_touchCoverPaused: 'VibePage_meta_touchCoverPaused__7pxnI',
                textContainer_playing: 'VibePage_textContainer_playing__xJphv',
            };
        },
        35948: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => a, y: () => n });
            let a = '(prefers-reduced-motion: reduce)',
                n = () => window.matchMedia(a).matches;
        },
        37880: (e) => {
            e.exports = {
                root: 'WordsBigCardPanelContent_root__X1SOG',
                lumen: 'WordsBigCardPanelContent_lumen__BjuEA',
                lumen_mobile: 'WordsBigCardPanelContent_lumen_mobile__AUxXt',
                contentStack: 'WordsBigCardPanelContent_contentStack__ntqdP',
                contentStack_mobile: 'WordsBigCardPanelContent_contentStack_mobile__UYLbo',
                contentLayer: 'WordsBigCardPanelContent_contentLayer__cdB9J',
                contentLayer_visible: 'WordsBigCardPanelContent_contentLayer_visible__yppQy',
                content: 'WordsBigCardPanelContent_content__GIIoE',
                textContainer: 'WordsBigCardPanelContent_textContainer__R5onX',
                textContainer_hidden: 'WordsBigCardPanelContent_textContainer_hidden__Bz79u',
                contentMotion: 'WordsBigCardPanelContent_contentMotion__ltpFF',
                action: 'WordsBigCardPanelContent_action__qwVs5',
                feedbackButtons: 'WordsBigCardPanelContent_feedbackButtons__kzT5Y',
                feedback: 'WordsBigCardPanelContent_feedback__bAIGa',
                feedbackMessage: 'WordsBigCardPanelContent_feedbackMessage__s2APT',
                controlsMotion: 'WordsBigCardPanelContent_controlsMotion__t1B1D',
                closeIcon: 'WordsBigCardPanelContent_closeIcon__u7C2z',
                closeIcon_mobile: 'WordsBigCardPanelContent_closeIcon_mobile__DcdRR',
                closeButton: 'WordsBigCardPanelContent_closeButton__qgbyc',
                closeButton_mobile: 'WordsBigCardPanelContent_closeButton_mobile__kI2FS',
                sources: 'WordsBigCardPanelContent_sources__rrt5c',
                sources_hidden: 'WordsBigCardPanelContent_sources_hidden__cFbrG',
                contentArea: 'WordsBigCardPanelContent_contentArea__nzOu_',
                contentArea_mobile: 'WordsBigCardPanelContent_contentArea_mobile__hFChP',
                contentArea_feedback: 'WordsBigCardPanelContent_contentArea_feedback__QBVpK',
                cardContent: 'WordsBigCardPanelContent_cardContent__1R3U_',
                shimmer: 'WordsBigCardPanelContent_shimmer__jPakx',
                disclaimer: 'WordsBigCardPanelContent_disclaimer__bWpjy',
                disclaimer_mobile: 'WordsBigCardPanelContent_disclaimer_mobile__zIUTh',
            };
        },
        38035: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => f });
            var a = i(88800),
                n = i(65724),
                r = i(84961),
                s = i(19388),
                o = i(18755),
                l = i(65840),
                d = i(25555),
                c = i(87762),
                u = i(72288),
                _ = i(97956),
                m = i(98953),
                p = i(18130),
                v = i(93091),
                b = i(27817),
                h = i(74064),
                x = i(44988),
                g = i(88943),
                A = i(8413),
                C = i(96295),
                y = i(25883);
            let f = (0, r.PA)((e) => {
                let { album: t, className: i, iconClassName: r, likeActiveClassName: f, shareMenuClassName: j, artistName: N, artistId: T } = e,
                    {
                        experiments: k,
                        user: w,
                        library: P,
                        pinsCollection: I,
                        paywall: E,
                        settings: { isMobile: S },
                        albumCPA: { isPlusCPAEnabled: B },
                    } = (0, u.g)(),
                    M = k.checkExperiment(_.z.WebNextWaveLikesAndShares, 'on'),
                    { pageAlbumId: R } = (0, c.T)(),
                    O = (0, A.a)(t.type),
                    { shareLink: L, pathname: W } = (0, p.b)('/album/:albumId', { params: { albumId: t.id } }),
                    V = B({ pageAlbumId: R, albumId: t.id, isNonMusic: O }),
                    D = P.isAlbumLiked(t.id),
                    F = (0, d.I)({
                        action: async () => (await P.toggleAlbumLike({ entityId: t.id, userId: w.account.data.uid })) === s.f.OK,
                        notification: (0, a.jsx)(C.T, { album: { ...t, url: W, isLiked: !D } }),
                    }),
                    z = (0, o.c)(() => (V ? void E.openModal() : F())),
                    U = (0, g.i)(t.id),
                    K = I.isPinned(U),
                    H = (0, d.I)({
                        action: async () => !!(await I.toggleAlbumPin({ id: t.id }, U)),
                        notification: (0, a.jsx)(y.l, { album: { ...t, url: W, isPinned: !K } }),
                    }),
                    X = (0, l.L)(() =>
                        O
                            ? (0, a.jsx)(x.U, { className: (0, n.$)(i, D && f), iconClassName: r, onClick: z, isLiked: D, albumType: t.type })
                            : (0, a.jsx)(v.T, { className: (0, n.$)(i, D && f), iconClassName: r, onClick: z, isLiked: D, disabled: !V && !w.isAuthorized }),
                    );
                return (0, a.jsxs)(a.Fragment, {
                    children: [
                        !S && (0, a.jsx)(b.L, { className: i, iconClassName: r, onClick: H, isPinned: K }),
                        M &&
                            (0, a.jsxs)(a.Fragment, {
                                children: [
                                    X,
                                    (0, a.jsx)(h.H, {
                                        withNotification: !S,
                                        withSubmenu: !S,
                                        className: i,
                                        iconClassName: r,
                                        shareLink: L,
                                        menuClassName: j,
                                        entityMeta: { variant: m.Y.ALBUM, albumArtistName: N, albumArtistId: T, id: t.id, title: t.title, path: W },
                                    }),
                                ],
                            }),
                    ],
                });
            });
        },
        41881: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => o });
            var a = i(88800),
                n = i(53548),
                r = i(58779),
                s = i(32395);
            let o = (0, r.B)(
                { kind: 'provider', requiredProps: ['filterKey', 'filterValue', 'filterPos'], scope: 'filter' },
                ({ children: e, filterKey: t, filterPos: i, filterValue: r }) => {
                    let o = (0, n.useMemo)(() => ({ filterKey: t, filterPos: i, filterValue: r }), [t, i, r]);
                    return (0, a.jsx)(s.S, { value: o, children: e });
                },
            );
        },
        42205: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => a });
            let a = (e, t) => {
                let i = Number(t);
                return !Number.isNaN(i) && i > 0 && i < e.length ? i : 0;
            };
        },
        44757: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { A: () => a }),
                (function (e) {
                    ((e.ALL = 'ALL_WAVES_TAB'), (e.LIKED = 'LIKED_WAVES_TAB'), (e.ROOMS = 'WAVE_ROOMS_TAB'));
                })(a || (a = {})));
        },
        48360: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => o });
            var a = i(88800),
                n = i(84961),
                r = i(74402),
                s = i(55750);
            let o = (0, n.PA)((e) => {
                let { variant: t = 'cover', ...i } = e,
                    { uri: n, fallback: o } = (0, s.x)()[t];
                return (0, a.jsx)(r._, { ...i, src: n, fallbackSrc: o, draggable: !1, withAvatarReplace: !0, withFallback: !1, withLoadingIndicator: !1 });
            });
        },
        49407: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { z: () => a }),
                (function (e) {
                    ((e.NONE = 'none'), (e.DEFAULT = 'default'), (e.CUSTOM = 'custom'));
                })(a || (a = {})));
        },
        49602: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => n });
            var a = i(18593);
            function n(e) {
                return (null == e ? void 0 : e.data.type) === a.K.Artist;
            }
        },
        50681: (e) => {
            e.exports = {
                scrollingTrackName: 'VibePlayerbarTrackName_scrollingTrackName__CU2P_',
                trackNameText_multiline: 'VibePlayerbarTrackName_trackNameText_multiline__6zrzu',
                trackNameText: 'VibePlayerbarTrackName_trackNameText__lWQBn',
            };
        },
        50735: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { L: () => a }),
                (function (e) {
                    ((e.VIEW = 'VIEW'), (e.CLICK = 'CLICK'));
                })(a || (a = {})));
        },
        50747: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => n });
            var a = i(44349);
            function n(e) {
                return (null == e ? void 0 : e.data.type) === a.R.VibeTrack;
            }
        },
        51147: (e) => {
            e.exports = { divider: 'VibeContextMenu_divider__45urL', item_active: 'VibeContextMenu_item_active__DnFoW' };
        },
        51363: (e) => {
            e.exports = {
                root: 'VibeContext_root__dbiNv',
                context: 'VibeContext_context__Z_82k',
                pinButton: 'VibeContext_pinButton__b6SNF',
                resetButton: 'VibeContext_resetButton__9KK4S',
            };
        },
        51724: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => a });
            let a = (e) => {
                var t, i, a, n, r, s;
                let o = null == (t = e.available) || t,
                    l = null != (i = e.disclaimers) ? i : [];
                return (
                    e.contentRestrictions &&
                        ((o = null == (r = null == (a = e.contentRestrictions) ? void 0 : a.available) || r),
                        (l = null != (s = null == (n = e.contentRestrictions) ? void 0 : n.disclaimers) ? s : [])),
                    { available: o, disclaimers: l }
                );
            };
        },
        53301: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => n });
            var a = i(42205);
            let n = (e, t) => {
                if (!e) return { clipIds: [], activeClipIndex: 0 };
                let i = e
                        .split(',')
                        .map(Number)
                        .filter((e) => e >= 0),
                    n = (0, a.z)(i, t);
                return { clipIds: i, activeClipIndex: n };
            };
        },
        53399: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => n });
            var a = i(81592);
            let n = (e) => {
                if (!e) return;
                let t = [];
                return (
                    e.forEach((i, n) => {
                        let r = e[n + 1];
                        'string' == typeof i && 'object' == typeof r && t.push({ ...(0, a.v)(r), separator: i });
                    }),
                    t.length > 0 ? t : void 0
                );
            };
        },
        53845: (e) => {
            e.exports = {
                root: 'VibeContextButton_root__v5s9n',
                staticContext: 'VibeContextButton_staticContext__0CMKs',
                triggerContainer: 'VibeContextButton_triggerContainer__WpSRT',
                triggerContainer_hidden: 'VibeContextButton_triggerContainer_hidden___Ul2b',
                trigger: 'VibeContextButton_trigger___2s5g',
                trigger_redesigned: 'VibeContextButton_trigger_redesigned__SRarK',
                label: 'VibeContextButton_label__4XZl3',
                labelTitle: 'VibeContextButton_labelTitle__LH2pu',
                arrow: 'VibeContextButton_arrow__p7g4L',
                arrow_open: 'VibeContextButton_arrow_open__hatJQ',
                resetButton: 'VibeContextButton_resetButton___AVuW',
                menu: 'VibeContextButton_menu__LBKK7',
                shareMenu: 'VibeContextButton_shareMenu__cSmec',
                menuItem: 'VibeContextButton_menuItem__ZdYMs',
                menuItem_active: 'VibeContextButton_menuItem_active__eVy8T',
                menu_redesigned: 'VibeContextButton_menu_redesigned__D21o7',
                menuItemIcon: 'VibeContextButton_menuItemIcon__6KW3o',
                menu_touch: 'VibeContextButton_menu_touch__Z_sBE',
                label_redesigned: 'VibeContextButton_label_redesigned__8O_Bh',
                labelTitle_redesigned: 'VibeContextButton_labelTitle_redesigned___COoV',
                labelHeading: 'VibeContextButton_labelHeading__YwqF_',
                contextSubtitle: 'VibeContextButton_contextSubtitle__Y7SpI',
                menuList: 'VibeContextButton_menuList__5BM2n',
                menuHeader: 'VibeContextButton_menuHeader__fqNgv',
                menuHeaderTitle: 'VibeContextButton_menuHeaderTitle__YH11L',
                menuHeaderDescription: 'VibeContextButton_menuHeaderDescription__8F6AW',
                menuHeaderDivider: 'VibeContextButton_menuHeaderDivider__7J66a',
                resetMenuItemIcon: 'VibeContextButton_resetMenuItemIcon__USR_5',
                resetMenuItemLabel: 'VibeContextButton_resetMenuItemLabel__PyOtb',
                resetMenuItemContext: 'VibeContextButton_resetMenuItemContext__l39DP',
                resetMenuItemTitle: 'VibeContextButton_resetMenuItemTitle__tznts',
            };
        },
        53961: (e) => {
            e.exports = {
                root: 'PlayButton_root__nYKdN',
                root_isLoading: 'PlayButton_root_isLoading__925Sa',
                'applying-setting': 'PlayButton_applying-setting__3nbT9',
                icon: 'PlayButton_icon__t_THQ',
            };
        },
        54152: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => a });
            let a = function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ', ';
                return e
                    .map((e) =>
                        e.decomposed
                            ? e.name +
                              e.decomposed
                                  .map((e) => {
                                      var t;
                                      return ''.concat(null != (t = e.separator) ? t : '').concat(e.name);
                                  })
                                  .join('')
                            : e.name,
                    )
                    .join(t);
            };
        },
        55842: (e) => {
            e.exports = { timecode: 'VibePlayerbarTimecodeWithOverlay_timecode__0bGkz', timecode_visible: 'VibePlayerbarTimecodeWithOverlay_timecode_visible__oVrkw' };
        },
        56014: (e) => {
            e.exports = {
                viewport: 'VibeTrackSwipe_viewport__CdwRN',
                track: 'VibeTrackSwipe_track__5qqlp',
                card: 'VibeTrackSwipe_card__OLLEP',
                artist: 'VibeTrackSwipe_artist__KrS8x',
                player: 'VibeTrackSwipe_player__Iu5yh',
            };
        },
        56194: (e) => {
            e.exports = {
                root: 'WordsBigCardPanel_root__sOTFq',
                root_mobile: 'WordsBigCardPanel_root_mobile__G4xsF',
                enter: 'WordsBigCardPanel_enter__etXny',
                enter_active: 'WordsBigCardPanel_enter_active__03VXN',
                exit: 'WordsBigCardPanel_exit__UGMAh',
                exit_active: 'WordsBigCardPanel_exit_active__3eAPR',
            };
        },
        58495: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => a });
            let a = (e, t) => ''.concat(e, ':').concat(t);
        },
        59064: (e) => {
            e.exports = {
                root: 'WizardIntroModal_root__P1uIH',
                root_mobile: 'WizardIntroModal_root_mobile__Ax8HO',
                header: 'WizardIntroModal_header__qtpcO',
                content: 'WizardIntroModal_content__0A1Ox',
                image: 'WizardIntroModal_image__SOJa7',
                text: 'WizardIntroModal_text___yvOo',
                title: 'WizardIntroModal_title__NWQaj',
                description: 'WizardIntroModal_description__rDfHs',
                button: 'WizardIntroModal_button__b9jJT',
            };
        },
        60492: (e) => {
            e.exports = {
                root: 'VibePlayerBar_root__G3MOe',
                progress: 'VibePlayerBar_progress__Cri6E',
                progress_visible: 'VibePlayerBar_progress_visible__EfP1V',
                button: 'VibePlayerBar_button__GLhJ_',
                important: 'VibePlayerBar_important__XGV7k',
                ripple: 'VibePlayerBar_ripple__8YHn7',
                likeButton_mobilePaused: 'VibePlayerBar_likeButton_mobilePaused__ufI2D',
                button_play: 'VibePlayerBar_button_play__vx8Ni',
                button_standalone: 'VibePlayerBar_button_standalone__xaTBg',
                standalonePlayButtonIcon: 'VibePlayerBar_standalonePlayButtonIcon__kvJ9z',
                playButtonIcon: 'VibePlayerBar_playButtonIcon__ShYm1',
                playButton: 'VibePlayerBar_playButton__rzsIr',
                changeVolume: 'VibePlayerBar_changeVolume__x7FHC',
                verticalSlider: 'VibePlayerBar_verticalSlider__JPDlB',
                previewButton: 'VibePlayerBar_previewButton___ssN6',
                previewPlayButtonIcon: 'VibePlayerBar_previewPlayButtonIcon__4Clzr',
                previewImage: 'VibePlayerBar_previewImage__ukI32',
                previewTitle: 'VibePlayerBar_previewTitle__JQZ6X',
                previewMobile: 'VibePlayerBar_previewMobile__XqpPF',
                previewDesktop: 'VibePlayerBar_previewDesktop__T2TRm',
                previewSkipButton: 'VibePlayerBar_previewSkipButton__ArMcm',
            };
        },
        61180: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => r, q: () => n });
            let a = new Set(),
                n = (e) => (
                    a.add(e),
                    () => {
                        a.delete(e);
                    }
                ),
                r = () => {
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
        66499: (e) => {
            e.exports = { artists: 'VibeSwipeArtists_artists__2ysmC' };
        },
        66522: (e) => {
            e.exports = {
                content: 'MainPage_content__kskSM',
                root: 'MainPage_root__STXqc',
                container: 'MainPage_container__CB86l',
                vibe: 'MainPage_vibe__XEBbh',
                landing: 'MainPage_landing___FGNm',
                actionsBar: 'MainPage_actionsBar__agoxp',
                actionsBar_desktop: 'MainPage_actionsBar_desktop__zctj6',
                actionsBar_hidden: 'MainPage_actionsBar_hidden__6ik4S',
                userProfile: 'MainPage_userProfile__8JzS3',
                vibeWidgetContainer: 'MainPage_vibeWidgetContainer__i5T4X',
                beta: 'MainPage_beta__y32vb',
                beta_withReleaseNotes: 'MainPage_beta_withReleaseNotes__WOjUk',
                betaSlot: 'MainPage_betaSlot__JwbmM',
                betaSlot_newVibe: 'MainPage_betaSlot_newVibe__DGtXm',
                specialHeaderContainer: 'MainPage_specialHeaderContainer__L3C6E',
                specialHeader: 'MainPage_specialHeader__aqdvj',
                specialHeaderImage: 'MainPage_specialHeaderImage__4GlXq',
                footer: 'MainPage_footer__2rGy2',
                error: 'MainPage_error__u_UCm',
            };
        },
        67758: (e) => {
            e.exports = {
                root: 'WordsCardFullscreen_root__CiG4W',
                modalContent: 'WordsCardFullscreen_modalContent__1SYUO',
                closeButtonWrapper: 'WordsCardFullscreen_closeButtonWrapper__iH_IT',
                layout: 'WordsCardFullscreen_layout__KJMiD',
                contentArea: 'WordsCardFullscreen_contentArea__CKea4',
                contentArea_withMessageScroll: 'WordsCardFullscreen_contentArea_withMessageScroll__td5cI',
                content: 'WordsCardFullscreen_content__JA2fN',
                messageScroll: 'WordsCardFullscreen_messageScroll__uUYjh',
                message: 'WordsCardFullscreen_message__UmEx9',
                messageScroll_scrollable: 'WordsCardFullscreen_messageScroll_scrollable__CfU_t',
                primaryAction: 'WordsCardFullscreen_primaryAction__HxPI9',
                actions: 'WordsCardFullscreen_actions__cT5Cp',
                sourceItem: 'WordsCardFullscreen_sourceItem__WL48h',
                sourceItem_withoutIcon: 'WordsCardFullscreen_sourceItem_withoutIcon__os6rv',
                sourceIcon: 'WordsCardFullscreen_sourceIcon__IDX9f',
                actionText: 'WordsCardFullscreen_actionText__09dJk',
                feedback: 'WordsCardFullscreen_feedback__E7bsR',
                feedbackButton: 'WordsCardFullscreen_feedbackButton__HwM10',
                feedbackButton_active: 'WordsCardFullscreen_feedbackButton_active__fE5dO',
                feedbackDivider: 'WordsCardFullscreen_feedbackDivider__xBnSf',
                disclaimer: 'WordsCardFullscreen_disclaimer__NTfeR',
            };
        },
        67858: (e, t, i) => {
            'use strict';
            i.d(t, { y: () => r });
            var a = i(53548);
            i(30282);
            var n = i(61180);
            let r = (e) => {
                (0, a.useEffect)(() => (0, n.q)(e), [e]);
            };
        },
        69477: (e, t, i) => {
            'use strict';
            Object.defineProperty(t, '__esModule', { value: !0 });
            var a = i(53548),
                n = (function (e) {
                    return e && 'object' == typeof e && 'default' in e ? e : { default: e };
                })(a);
            (!(function (e) {
                if (!e || 'undefined' == typeof window) return;
                let t = document.createElement('style');
                (t.setAttribute('type', 'text/css'), (t.innerHTML = e), document.head.appendChild(t));
            })(
                '.rfm-marquee-container {\n  overflow-x: hidden;\n  display: flex;\n  flex-direction: row;\n  position: relative;\n  width: var(--width);\n  transform: var(--transform);\n}\n.rfm-marquee-container:hover div {\n  animation-play-state: var(--pause-on-hover);\n}\n.rfm-marquee-container:active div {\n  animation-play-state: var(--pause-on-click);\n}\n\n.rfm-overlay {\n  position: absolute;\n  width: 100%;\n  height: 100%;\n}\n.rfm-overlay::before, .rfm-overlay::after {\n  background: linear-gradient(to right, var(--gradient-color), rgba(255, 255, 255, 0));\n  content: "";\n  height: 100%;\n  position: absolute;\n  width: var(--gradient-width);\n  z-index: 2;\n  pointer-events: none;\n  touch-action: none;\n}\n.rfm-overlay::after {\n  right: 0;\n  top: 0;\n  transform: rotateZ(180deg);\n}\n.rfm-overlay::before {\n  left: 0;\n  top: 0;\n}\n\n.rfm-marquee {\n  flex: 0 0 auto;\n  min-width: var(--min-width);\n  z-index: 1;\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  animation: scroll var(--duration) linear var(--delay) var(--iteration-count);\n  animation-play-state: var(--play);\n  animation-delay: var(--delay);\n  animation-direction: var(--direction);\n}\n@keyframes scroll {\n  0% {\n    transform: translateX(0%);\n  }\n  100% {\n    transform: translateX(-100%);\n  }\n}\n\n.rfm-initial-child-container {\n  flex: 0 0 auto;\n  display: flex;\n  min-width: auto;\n  flex-direction: row;\n  align-items: center;\n}\n\n.rfm-child {\n  transform: var(--transform);\n}',
            ),
                (t.default = a.forwardRef(function (e, t) {
                    let {
                            style: i = {},
                            className: r = '',
                            autoFill: s = !1,
                            play: o = !0,
                            pauseOnHover: l = !1,
                            pauseOnClick: d = !1,
                            direction: c = 'left',
                            speed: u = 50,
                            delay: _ = 0,
                            loop: m = 0,
                            gradient: p = !1,
                            gradientColor: v = 'white',
                            gradientWidth: b = 200,
                            onFinish: h,
                            onCycleComplete: x,
                            onMount: g,
                            children: A,
                        } = e,
                        [C, y] = a.useState(0),
                        [f, j] = a.useState(0),
                        [N, T] = a.useState(1),
                        [k, w] = a.useState(!1),
                        P = a.useRef(null),
                        I = t || P,
                        E = a.useRef(null),
                        S = a.useCallback(() => {
                            if (E.current && I.current) {
                                let e = I.current.getBoundingClientRect(),
                                    t = E.current.getBoundingClientRect(),
                                    i = e.width,
                                    a = t.width;
                                (('up' === c || 'down' === c) && ((i = e.height), (a = t.height)), s && i && a ? T(a < i ? Math.ceil(i / a) : 1) : T(1), y(i), j(a));
                            }
                        }, [s, I, c]);
                    (a.useEffect(() => {
                        if (k && (S(), E.current && I.current)) {
                            let e = new ResizeObserver(() => S());
                            return (
                                e.observe(I.current),
                                e.observe(E.current),
                                () => {
                                    e && e.disconnect();
                                }
                            );
                        }
                    }, [S, I, k]),
                        a.useEffect(() => {
                            S();
                        }, [S, A]),
                        a.useEffect(() => {
                            w(!0);
                        }, []),
                        a.useEffect(() => {
                            'function' == typeof g && g();
                        }, []));
                    let B = a.useMemo(() => (s ? (f * N) / u : f < C ? C / u : f / u), [s, C, f, N, u]),
                        M = a.useMemo(
                            () =>
                                Object.assign(Object.assign({}, i), {
                                    '--pause-on-hover': !o || l ? 'paused' : 'running',
                                    '--pause-on-click': !o || (l && !d) || d ? 'paused' : 'running',
                                    '--width': 'up' === c || 'down' === c ? '100vh' : '100%',
                                    '--transform': 'up' === c ? 'rotate(-90deg)' : 'down' === c ? 'rotate(90deg)' : 'none',
                                }),
                            [i, o, l, d, c],
                        ),
                        R = a.useMemo(() => ({ '--gradient-color': v, '--gradient-width': 'number' == typeof b ? ''.concat(b, 'px') : b }), [v, b]),
                        O = a.useMemo(
                            () => ({
                                '--play': o ? 'running' : 'paused',
                                '--direction': 'left' === c ? 'normal' : 'reverse',
                                '--duration': ''.concat(B, 's'),
                                '--delay': ''.concat(_, 's'),
                                '--iteration-count': m ? ''.concat(m) : 'infinite',
                                '--min-width': s ? 'auto' : '100%',
                            }),
                            [o, c, B, _, m, s],
                        ),
                        L = a.useMemo(() => ({ '--transform': 'up' === c ? 'rotate(90deg)' : 'down' === c ? 'rotate(-90deg)' : 'none' }), [c]),
                        W = a.useCallback(
                            (e) =>
                                [...Array(Number.isFinite(e) && e >= 0 ? e : 0)].map((e, t) =>
                                    n.default.createElement(
                                        a.Fragment,
                                        { key: t },
                                        a.Children.map(A, (e) => n.default.createElement('div', { style: L, className: 'rfm-child' }, e)),
                                    ),
                                ),
                            [L, A],
                        );
                    return k
                        ? n.default.createElement(
                              'div',
                              { ref: I, style: M, className: 'rfm-marquee-container ' + r },
                              p && n.default.createElement('div', { style: R, className: 'rfm-overlay' }),
                              n.default.createElement(
                                  'div',
                                  { className: 'rfm-marquee', style: O, onAnimationIteration: x, onAnimationEnd: h },
                                  n.default.createElement(
                                      'div',
                                      { className: 'rfm-initial-child-container', ref: E },
                                      a.Children.map(A, (e) => n.default.createElement('div', { style: L, className: 'rfm-child' }, e)),
                                  ),
                                  W(N - 1),
                              ),
                              n.default.createElement('div', { className: 'rfm-marquee', style: O }, W(N)),
                          )
                        : null;
                })));
        },
        69515: (e) => {
            e.exports = {
                root: 'WordsBigCardPanelText_root__TU85D',
                root_withTopFade: 'WordsBigCardPanelText_root_withTopFade__2ngjw',
                root_withBottomFade: 'WordsBigCardPanelText_root_withBottomFade__OFuZ7',
            };
        },
        69850: (e) => {
            e.exports = {
                root: 'AiBadge_root__EfKG1',
                root_dimmed: 'AiBadge_root_dimmed__XLGvP',
                glow: 'AiBadge_glow__R6cQa',
                icon: 'AiBadge_icon__dhZpE',
                icon_okniks: 'AiBadge_icon_okniks__HM5CC',
                icon_sparkles: 'AiBadge_icon_sparkles__cS_kL',
                sparkles: 'AiBadge_sparkles__Yua7j',
                sparkle: 'AiBadge_sparkle__5EMmQ',
                'sparkle-carousel': 'AiBadge_sparkle-carousel__fMVfW',
            };
        },
        71066: (e) => {
            e.exports = {
                root: 'WordsBigCardPanelSourceButtons_root__RmVWO',
                icon: 'WordsBigCardPanelSourceButtons_icon__kUrTX',
                title: 'WordsBigCardPanelSourceButtons_title__OAZar',
            };
        },
        72113: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => c });
            var a = i(12540),
                n = i(70767),
                r = i(5332),
                s = i(53548),
                o = i(88800),
                l = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                d = (e) => {
                    let { forwardRef: t, className: i, containerClassName: s, children: d, ...c } = e,
                        u = (0, n.y)(t, null),
                        _ = (0, r.L)({ listenIsScrolling: !0, elementRef: u });
                    return (0, o.jsx)('div', {
                        className: (0, a.t)(l.root, { [l.root_scrolling]: _, [l.root_notScrolling]: !_ }, i),
                        ref: u,
                        ...c,
                        children: (0, o.jsx)('div', { className: (0, a.t)(l.container, s), children: d }),
                    });
                },
                c = (0, s.forwardRef)((e, t) => (0, o.jsx)(d, { forwardRef: t, ...e }));
        },
        74567: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => s });
            var a = i(9519),
                n = i(93609),
                r = i(81969);
            class s {
                async openDatabase() {
                    return this.openIdb({ onBlocked: () => this.onBlockedHandler(), onTerminated: () => this.onTerminatedHandler() }).then((e) => {
                        this.idb = Promise.resolve(e);
                    });
                }
                isAvailable() {
                    return this.idbIsAvailable;
                }
                async deleteDatabase() {
                    let { dbName: e } = this.config;
                    return window.indexedDB
                        .databases()
                        .then((t) => (t.find((t) => e === t.name) ? new r.h(e).deleteDB({ onBlocked: n.A }) : Promise.resolve()))
                        .catch(n.A);
                }
                async executeTransaction(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                    return this.idbIsAvailable && this.idb
                        ? this.idb.then((i) => (i ? e(i) : Promise.resolve(null == t ? void 0 : t.defaultValue)))
                        : Promise.resolve(null == t ? void 0 : t.defaultValue);
                }
                onBlockedHandler() {
                    this.closeConnection(this.idb).then(() => {
                        this.idb = this.openIdb({
                            onBlocked: () => {
                                this.closeConnection(this.idb);
                            },
                            onTerminated: () => this.onTerminatedHandler(),
                        });
                    });
                }
                onTerminatedHandler() {
                    ((this.idbIsAvailable = !1),
                        (this.idb = this.openIdb({
                            onBlocked: () => this.onBlockedHandler(),
                            onTerminated: () => {
                                this.idbIsAvailable = !1;
                            },
                        })));
                }
                async openIdb(e) {
                    let { dbName: t, dbVersion: i, onUpgrade: a } = this.config;
                    try {
                        let n = await new r.h(t).openDB(i, {
                            onBlocked: (t, i, a) => {
                                var n;
                                null == e || null == (n = e.onBlocked) || n.call(e, t, i, a);
                            },
                            onTerminated: () => {
                                var t;
                                null == e || null == (t = e.onTerminated) || t.call(e);
                            },
                            onUpgrade: (e) => {
                                a(e);
                            },
                        });
                        return ((this.idbIsAvailable = !0), n);
                    } catch (e) {
                        this.idbIsAvailable = !1;
                    }
                }
                async closeConnection(e) {
                    return ((this.idbIsAvailable = !1), (this.idb = void 0), e)
                        ? e
                              .then((e) => {
                                  e && e.close();
                              })
                              .catch(n.A)
                        : Promise.resolve();
                }
                constructor(e) {
                    ((0, a._)(this, 'config', void 0),
                        (0, a._)(this, 'idb', void 0),
                        (0, a._)(this, 'idbIsAvailable', void 0),
                        (this.config = e),
                        (this.idbIsAvailable = !1));
                }
            }
        },
        75042: (e) => {
            e.exports = {
                root: 'WordsCard_root__6r3u2',
                root_disabled: 'WordsCard_root_disabled__Kgxb_',
                badge: 'WordsCard_badge__Y5HRe',
                badge_centered: 'WordsCard_badge_centered__7GMKP',
                badge_centeredSparkles: 'WordsCard_badge_centeredSparkles__sebgi',
                badge_loading: 'WordsCard_badge_loading__pDoTb',
                pulse: 'WordsCard_pulse__sKXAl',
                content: 'WordsCard_content__AUDsR',
                content_hidden: 'WordsCard_content_hidden__WhUsT',
                text: 'WordsCard_text__ZquMQ',
                appear: 'WordsCard_appear__AISMP',
                lumenAvatar: 'WordsCard_lumenAvatar__ifelA',
                lumenImage: 'WordsCard_lumenImage__4HiE3',
                action: 'WordsCard_action__v4Jp1',
                popoverContent: 'WordsCard_popoverContent__NHYuc',
            };
        },
        76533: (e) => {
            e.exports = { root: 'VibeDynamicArtists_root__Wbigy' };
        },
        76666: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { a: () => a }),
                (function (e) {
                    ((e.LIKE = 'like'), (e.DISLIKE = 'dislike'), (e.NEUTRAL = 'neutral'));
                })(a || (a = {})));
        },
        76978: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { J: () => a }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(a || (a = {})));
        },
        78429: (e) => {
            e.exports = {
                vibeAnimation: 'VibeBlock_vibeAnimation__XVEE6',
                controls: 'VibeBlock_controls__BpDFL',
                root: 'VibeBlock_root__z7LtR',
                root_freemium: 'VibeBlock_root_freemium__4i2rV',
                playButton: 'VibeBlock_playButton__6xU55',
                settingsButton: 'VibeBlock_settingsButton__GeMtO',
                subscriptionText: 'VibeBlock_subscriptionText__ODUZN',
                button: 'VibeBlock_button__fWXM_',
            };
        },
        78991: (e) => {
            e.exports = {
                root: 'MainPageEntryPointButton_root__3tLWr',
                caption: 'MainPageEntryPointButton_caption__luOma',
                imageContainer: 'MainPageEntryPointButton_imageContainer__uaNh8',
                imageContent: 'MainPageEntryPointButton_imageContent__Ykq8G',
                image: 'MainPageEntryPointButton_image__0xGtQ',
                animation: 'MainPageEntryPointButton_animation__QDzPe',
            };
        },
        79396: (e) => {
            e.exports = {
                root: 'VibePlayerbarTimecodeContent_root__arFLi',
                trackName: 'VibePlayerbarTimecodeContent_trackName__xElzm',
                'fade-in': 'VibePlayerbarTimecodeContent_fade-in__dpWz8',
                center: 'VibePlayerbarTimecodeContent_center__bHoKj',
                center_active: 'VibePlayerbarTimecodeContent_center_active__66xB0',
                center_withTimecode: 'VibePlayerbarTimecodeContent_center_withTimecode__4cl9j',
                center_withExplicitMark: 'VibePlayerbarTimecodeContent_center_withExplicitMark__6igrT',
                center_withoutExplicitMark: 'VibePlayerbarTimecodeContent_center_withoutExplicitMark__fepYG',
                center_spacious: 'VibePlayerbarTimecodeContent_center_spacious__Gax_U',
                center_playing: 'VibePlayerbarTimecodeContent_center_playing__dwPJn',
                explicitMarkContainer: 'VibePlayerbarTimecodeContent_explicitMarkContainer__4WIrr',
                explicitMark: 'VibePlayerbarTimecodeContent_explicitMark__Jcwcx',
            };
        },
        79418: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => b });
            var a = i(88800),
                n = i(65724),
                r = i(61013),
                s = i(53548);
            let o = (e) => {
                    let { style: t, forwardRef: i, context: n, ...r } = e,
                        s = (null == n ? void 0 : n.listAriaLabel) || void 0,
                        o = (null == n ? void 0 : n.listRole) || 'region';
                    return (0, a.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: o, 'aria-label': s, style: { ...t }, ref: i, ...r });
                },
                l = (0, s.forwardRef)((e, t) => (0, a.jsx)(o, { forwardRef: t, ...e }));
            var d = i(16434),
                c = i.n(d);
            let u = (e) => {
                    let { style: t, forwardRef: i, withFooter: r, withHeader: s, withForceScroll: o, ...l } = e;
                    return (0, a.jsx)('div', {
                        className: (0, n.$)(c().scroller, { [c().scroller_withFooter]: r, [c().scroller_withHeader]: s, [c().scroller_withForceScroll]: o }),
                        style: { ...t },
                        ref: i,
                        ...l,
                        tabIndex: -1,
                    });
                },
                _ = (0, s.forwardRef)((e, t) => (0, a.jsx)(u, { forwardRef: t, ...e }));
            var m = i(11689),
                p = i(75151);
            let v = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: i,
                            onRangeHandler: n,
                            debounceDurationInMs: r = 100,
                            totalCount: o = 0,
                            shouldTriggerRangeChangedOn: l = [],
                            endReached: d,
                            virtuosoRef: c,
                            ...u
                        } = e,
                        [_, v] = (0, s.useState)(null),
                        b = (0, s.useMemo)(
                            () =>
                                (0, m.A)((e) => {
                                    if ((null == n || n(e), l.length > 0 && v(e), t && i)) {
                                        let a = Math.floor(e.endIndex / t) + 1,
                                            n = Math.floor(e.startIndex / t);
                                        for (let e = n; e < a; e++) i(e);
                                    }
                                }, r),
                            [r, n, t, i, l],
                        );
                    (0, s.useEffect)(() => {
                        l.length > 0 && _ && b(_);
                    }, l);
                    let h = (0, s.useMemo)(() => {
                        if (d)
                            return (0, m.A)((e) => {
                                d(e);
                            }, r);
                    }, [d, r]);
                    return (0, a.jsx)(p.sN, { ref: c, rangeChanged: b, totalCount: o, endReached: h, ...u });
                },
                b = (e) => {
                    let {
                            className: t,
                            customComponents: i,
                            onGetDataByPage: o,
                            onGetDataByRange: d,
                            itemClassName: u,
                            itemContentCallback: m,
                            listClassName: p,
                            overscan: b = 700,
                            pageSize: h = 20,
                            totalCount: x,
                            totalRequests: g,
                            debounceDurationInMs: A,
                            initialItemCount: C,
                            minInitialItemCount: y = 20,
                            handleRef: f,
                            alwaysShowScrollbar: j = !1,
                            testId: N,
                            isMobileLayout: T = !1,
                            shouldTriggerRangeChangedOn: k,
                            ...w
                        } = e,
                        [P, I] = (0, s.useState)(!1),
                        E = (0, s.useMemo)(
                            () =>
                                (0, r.A)((e) => {
                                    I(e);
                                }, 100),
                            [],
                        ),
                        S = (0, s.useMemo)(() => {
                            var e, t;
                            return T
                                ? {
                                      Scroller: _,
                                      List: null != (e = null == i ? void 0 : i.List) ? e : l,
                                      Item: null == i ? void 0 : i.Item,
                                      ScrollSeekPlaceholder: null == i ? void 0 : i.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: _,
                                      List: null != (t = null == i ? void 0 : i.List) ? t : l,
                                      Item: null == i ? void 0 : i.Item,
                                      Header: null == i ? void 0 : i.Header,
                                      Footer: null == i ? void 0 : i.Footer,
                                      ScrollSeekPlaceholder: null == i ? void 0 : i.ScrollSeekPlaceholder,
                                  };
                        }, [i, g, T]),
                        B = C ? Math.min(C, y) : void 0;
                    return (0, a.jsxs)('div', {
                        className: (0, n.$)(c().root, { [c().root_scrolling]: P || j, [c().root_notScrolling]: !P && !j }, t),
                        'data-test-id': N,
                        children: [
                            T && (null == i ? void 0 : i.Header) && i.Header(),
                            (0, a.jsx)(v, {
                                overscan: b,
                                components: S,
                                listClassName: p,
                                itemClassName: u,
                                isScrolling: E,
                                itemContent: m,
                                scrollerRef: f,
                                totalCount: x,
                                pageSize: h,
                                onPageHandler: o,
                                onRangeHandler: d,
                                debounceDurationInMs: A,
                                initialItemCount: B,
                                shouldTriggerRangeChangedOn: k,
                                ...w,
                            }),
                            T && (null == i ? void 0 : i.Footer) && i.Footer(),
                        ],
                    });
                };
        },
        81592: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => a });
            let a = (e) => {
                var t, i;
                return {
                    id: String(e.id),
                    name: e.name,
                    various: e.various,
                    isComposer: e.composer,
                    isAvailable: null == (i = e.available) || i,
                    disclaimers: e.disclaimers,
                    // for PulseSync: BEGIN retain artist cover fallbacks for addon metadata
                    coverUri: (null == (t = e.cover) ? void 0 : t.uri) ?? e.coverUri ?? e.ogImage,
                    // for PulseSync: END retain artist cover fallbacks for addon metadata
                };
            };
        },
        81933: (e) => {
            e.exports = {
                root: 'WordsCardFullscreenShimmer_root__QYKVQ',
                topGroup: 'WordsCardFullscreenShimmer_topGroup__wA7gB',
                line: 'WordsCardFullscreenShimmer_line__5pJmz',
                topLinePrimary: 'WordsCardFullscreenShimmer_topLinePrimary__EZtz5',
                topLineSecondary: 'WordsCardFullscreenShimmer_topLineSecondary___ov_Y',
                main: 'WordsCardFullscreenShimmer_main__QGRY4',
                mainLine: 'WordsCardFullscreenShimmer_mainLine__alNOP',
                bottom: 'WordsCardFullscreenShimmer_bottom__1YoRA',
                bottomLine: 'WordsCardFullscreenShimmer_bottomLine__jTQt4',
            };
        },
        82194: (e) => {
            e.exports = { root: 'ArtistsMenu_root__j5U2g', menuList: 'ArtistsMenu_menuList__4v6Uo', menuItem: 'ArtistsMenu_menuItem__lievm' };
        },
        83210: (e, t, i) => {
            'use strict';
            function a() {
                var e;
                return null == (e = window.musicDesktop) ? void 0 : e.runtime.version;
            }
            i.d(t, { B: () => a });
        },
        83464: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { l: () => a }),
                (function (e) {
                    ((e.PLAYLIST_LIKED_TAB = 'liked_playlist_tab'), (e.PLAYLIST_CREATED_TAB = 'created_playlist_tab'));
                })(a || (a = {})));
        },
        88943: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => n });
            var a = i(88572);
            let n = (e) => ''.concat(a._.ALBUM_ITEM).concat(e);
        },
        89882: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { H: () => a }),
                (function (e) {
                    ((e.LIKED_WAVE = 'liked_wave_item'), (e.WAVE_ROOM = 'wave_room_item'));
                })(a || (a = {})));
        },
        90437: (e) => {
            e.exports = {
                root: 'WordsCardPopoverMobile_root__iHBbJ',
                container: 'WordsCardPopoverMobile_container___Eq_i',
                text: 'WordsCardPopoverMobile_text__j52Bl',
                sources: 'WordsCardPopoverMobile_sources__fKNrx',
                sourceItem: 'WordsCardPopoverMobile_sourceItem__XBH1a',
                sourceItem_withoutIcon: 'WordsCardPopoverMobile_sourceItem_withoutIcon__QM7Ht',
                action: 'WordsCardPopoverMobile_action__c_FPQ',
                sourceIcon: 'WordsCardPopoverMobile_sourceIcon__aWdrm',
                feedbackSection: 'WordsCardPopoverMobile_feedbackSection__25RsC',
                feedbackQuestion: 'WordsCardPopoverMobile_feedbackQuestion__NKSto',
                feedbackButtons: 'WordsCardPopoverMobile_feedbackButtons__Cd9Yf',
                feedbackButton: 'WordsCardPopoverMobile_feedbackButton__tejta',
                feedbackButton_active: 'WordsCardPopoverMobile_feedbackButton_active__XJl7S',
            };
        },
        92633: (e) => {
            e.exports = {
                root: 'AlbumCover_root__hkDPz',
                coverContainer: 'AlbumCover_coverContainer__NOd_o',
                link: 'AlbumCover_link__5qqFN',
                cover: 'AlbumCover_cover__bif8b',
                'fade-in': 'AlbumCover_fade-in__5kJy7',
                cover_generative: 'AlbumCover_cover_generative__5siVB',
                cover_hiddenOnCompactPause: 'AlbumCover_cover_hiddenOnCompactPause__2BQxY',
                button: 'AlbumCover_button__mX59n',
                ripple: 'AlbumCover_ripple__q41JO',
                playButtonContainer: 'AlbumCover_playButtonContainer__rC_Wa',
                root_hideTouchArrows: 'AlbumCover_root_hideTouchArrows__U_FFC',
            };
        },
        93609: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => a });
            let a = function () {};
        },
        94345: (e) => {
            e.exports = {
                root: 'VibePageFreemiumBlock_root__HCPuh',
                button: 'VibePageFreemiumBlock_button__ULD2Z',
                description: 'VibePageFreemiumBlock_description__AaZUt',
            };
        },
        95147: (e) => {
            e.exports = {
                root: 'VibePlayerControls_root__qr97B',
                skipButton: 'VibePlayerControls_skipButton__z57B_',
                root_hideTouchArrows: 'VibePlayerControls_root_hideTouchArrows__pBPsu',
                playButtonIcon: 'VibePlayerControls_playButtonIcon__OXCWN',
                playButton: 'VibePlayerControls_playButton__vnoer',
                // for PulseSync: BEGIN yellow wave play button CSS class binding
                playButton_withYellowPlayButton: 'VibePlayerControls_withYellowPlayButton__vnoer',
                // for PulseSync: END yellow wave play button CSS class binding
                playButton_playing: 'VibePlayerControls_playButton_playing__qPeBv',
            };
        },
        96046: (e) => {
            e.exports = { root: 'SpeedMenuItem_root__7j8VN', icon: 'SpeedMenuItem_icon__EyXPA' };
        },
        98017: (e) => {
            e.exports = { root: 'VibeArtistCover_root__LSPPQ', cover: 'VibeArtistCover_cover__AEtTV' };
        },
        99007: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => a });
            var a = (function (e) {
                return ((e[(e.LIKE = 3)] = 'LIKE'), (e[(e.CHART = 1076)] = 'CHART'), e);
            })({});
        },
        99150: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { R: () => a }),
                (function (e) {
                    ((e.RADIAL = 'RADIAL'), (e.STACK = 'STACK'));
                })(a || (a = {})));
        },
        99344: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => n });
            var a = i(18593);
            function n(e) {
                return (null == e ? void 0 : e.data.type) === a.K.Playlist;
            }
        },
        99931: (e, t, i) => {
            'use strict';
            // for PulseSync: BEGIN share listening room text with remote-control indicators
            const pulseSyncControlStatus = i(9958930);
            // for PulseSync: END share listening room text with remote-control indicators
            i.d(t, { MainPage: () => rB });
            var a,
                n,
                r,
                s,
                o,
                l,
                d,
                c,
                u,
                _ = i(88800),
                m = i(65724),
                p = i(84961),
                v = i(53548),
                b = i(50987),
                h = i(30282),
                x = i(58390),
                g = i(80822),
                A = i(37848),
                C = i(31266),
                y = i(17392),
                f = i(23706),
                j = i(18755),
                N = i(88542),
                T = i(65840),
                k = i(31006),
                w = i(74402),
                P = i(72113),
                I = i(24792),
                E = i(24767),
                S = i(25772),
                B = i(14847),
                M = i(74648),
                R = i(21646),
                O = i(662),
                L = i(6087);
            let W = (0, v.lazy)(async () =>
                    Promise.all([i.e(385), i.e(9171)])
                        .then(i.bind(i, 89171))
                        .then((e) => ({ default: e.VibeFallbackAnimation })),
                ),
                V = (0, v.lazy)(async () =>
                    Promise.all([i.e(385), i.e(4449), i.e(7404)])
                        .then(i.bind(i, 47404))
                        .then((e) => ({ default: e.VibeAnimation })),
                ),
                D = L.default.default(
                    () =>
                        Promise.all([i.e(385), i.e(9562)])
                            .then(i.bind(i, 69562))
                            .then((e) => ({ default: e.VibeWidgetFallbackAnimation })),
                    { ssr: !1 },
                ),
                F = L.default.default(
                    () =>
                        Promise.all([i.e(385), i.e(4449), i.e(2179)])
                            .then(i.bind(i, 2179))
                            .then((e) => ({ default: e.VibeWidgetAnimation })),
                    { ssr: !1 },
                );
            var z = i(86462),
                U = i(4086),
                K = i(41928),
                H = i(47964),
                X = i(72288),
                $ = i(97956),
                q = i(74773),
                Y = i(91051),
                G = i(7628),
                Q = i(19696),
                J = i(60208),
                Z = i(46422),
                ee = i(53961),
                et = i.n(ee);
            let ei = !0,
                ea = (0, p.PA)((e) => {
                    let { isPlaying: t, onClick: i, ariaDisabled: a, className: n } = e,
                        { vibe: r } = (0, X.g)(),
                        { formatMessage: s } = (0, b.A)(),
                        o = (0, Z.W)(),
                        l = (0, J.D)(),
                        d = t ? 'pauseVibe' : 'playVibe',
                        c = t ? y.e8.vibe.MY_VIBE_PAUSE_BUTTON : y.e8.vibe.MY_VIBE_PLAY_BUTTON,
                        u = (0, v.useMemo)(() => (t ? s({ id: 'vibe-actions.aria-label-pause' }) : s({ id: 'vibe-actions.aria-label-play' })), [s, t]),
                        p = (0, v.useCallback)(
                            (e) => {
                                (r.isApplying || null == i || i(), e.stopPropagation(), e.preventDefault());
                            },
                            [i, r.isApplying],
                        );
                    return (
                        (0, v.useEffect)(() => {
                            if ('production' === l && 1 === o.length && ei) {
                                var e, t;
                                let i = Math.round(performance.now());
                                (null == (t = window.Ya) || null == (e = t.Rum) || e.sendTimeMark('my-vibe-button-loading-time', i), (ei = !1));
                            }
                        }, []),
                        (0, _.jsx)(k.t, {
                            className: (0, m.$)(et().root, { [et().root_isVibeLoading]: r.isApplying }, n),
                            withRipple: !1,
                            withHover: !1,
                            onClick: p,
                            variant: 'text',
                            'aria-disabled': r.isApplying || a,
                            'aria-label': u,
                            icon: (0, _.jsx)(Q.t, { size: 's', className: et().icon, variant: d }),
                            'data-test-id': c,
                            children: (0, _.jsx)(M.A, { id: 'entity-names.my-vibe' }),
                        })
                    );
                });
            ea.displayName = 'PlayButton';
            var en = i(78429),
                er = i.n(en),
                es = i(57804),
                eo = i(25005),
                el = i(70471),
                ed = i(23299),
                ec = i(97674),
                eu = i(44230),
                e_ = i(90420);
            let em = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
                    [t, i] = (0, v.useState)(e),
                    { contentRef: a } = (0, eu.g)();
                return (
                    (0, v.useEffect)(() => {
                        let e = new ResizeObserver((e) => {
                            let [a] = e || [];
                            a && a.contentRect.height !== t && i(a.contentRect.height);
                        });
                        return (
                            a && e.observe(a),
                            () => {
                                e.disconnect();
                            }
                        );
                    }, [t, a]),
                    { contentHeight: t }
                );
            };
            var ep = i(16462),
                ev = i(24337),
                eb = i.n(ev);
            let eh = (0, p.PA)(() => {
                var e, t, i, a;
                let { formatMessage: n } = (0, b.A)(),
                    {
                        vibe: r,
                        settings: { isMobile: s },
                        vibeSettings: o,
                    } = (0, X.g)(),
                    { screen: l, block: d } = (0, R.j)(),
                    c = null == l ? void 0 : l.pageIdForFrom,
                    { blockIdForFrom: u } = null != d ? d : {},
                    m = (0, v.useRef)(null),
                    p = (0, v.useRef)(null),
                    h = (0, v.useRef)(null),
                    { resetContext: x } = (0, H.B)({ seeds: null != (a = null == (e = r.meta) ? void 0 : e.seeds) ? a : [], pageIdForFrom: c, blockIdForFrom: u }),
                    { contentRef: g } = (0, eu.g)(),
                    { contentHeight: A } = em(0),
                    { state: C, setState: f, toggleFalse: N } = (0, eo.e)(!1);
                (0, v.useEffect)(
                    () => () => {
                        o.reset();
                    },
                    [o],
                );
                let T = (0, v.useMemo)(
                        () => (s ? { height: '88vh', transitionProperty: 'opacity' } : g ? { insetInlineEnd: 7, insetBlockStart: g.offsetTop + 7, height: A - 16 } : {}),
                        [A, g, s],
                    ),
                    w = !!(r.isApplying || r.isMyVibe),
                    P = (0, j.c)((e) => {
                        if (!r.isApplying) {
                            var t;
                            (m.current && (0, el.P)(e, eb().ripple, m.current), x(), null == (t = p.current) || t.focus());
                        }
                    }),
                    S = (0, v.useMemo)(() => {
                        var e, t;
                        if (
                            ((e) =>
                                !!e &&
                                e.some((e) => {
                                    let [t] = (null == e ? void 0 : e.split(':')) || [];
                                    return e === e_.M1 || (t && e_.UM.includes(t));
                                }))(null == (e = r.meta) ? void 0 : e.seeds)
                        )
                            return (null == (t = r.meta) ? void 0 : t.context)
                                ? (0, _.jsx)(k.t, {
                                      className: eb().toggleSettingsButton,
                                      size: 'm',
                                      radius: 'round',
                                      icon: (0, _.jsx)(Q.t, { variant: 'filter', size: 'xs' }),
                                      'aria-label': n({ id: 'vibe-actions.aria-label-settings' }),
                                      'data-test-id': y.Kq.vibeSettings.VIBE_SETTINGS_BUTTON,
                                  })
                                : (0, _.jsx)(k.t, {
                                      className: eb().toggleSettingsButton,
                                      size: 'default',
                                      radius: 'xxxl',
                                      icon: (0, _.jsx)(Q.t, { variant: 'filter', size: 'xxs' }),
                                      'aria-label': n({ id: 'vibe-actions.aria-label-settings' }),
                                      'data-test-id': y.Kq.vibeSettings.VIBE_SETTINGS_BUTTON,
                                      children: (0, _.jsx)(E.t, {
                                          variant: 'span',
                                          type: 'controls',
                                          size: 'm',
                                          weight: 'medium',
                                          children: (0, _.jsx)(M.A, { id: 'interface-actions.configure-my-vibe' }),
                                      }),
                                  });
                    }, [n, null == (t = r.meta) ? void 0 : t.context, null == (i = r.meta) ? void 0 : i.seeds]),
                    { handlers: B } = (0, es.x)({ ref: h, onClose: N, placement: 'bottom', disableSwipe: !s, swipeableProps: { preventScrollOnSwipe: !0 } });
                return (0, _.jsxs)(ed.n, {
                    placement: s ? 'bottom' : 'right',
                    isMobile: s,
                    strategy: 'fixed',
                    transform: !1,
                    portalNode: g,
                    positionElement: g,
                    disableFloatingStyles: !s,
                    open: C,
                    onOpenChange: f,
                    style: T,
                    overlayClassName: eb().overlay,
                    popoverContentRef: h,
                    children: [
                        S,
                        (0, _.jsx)(ed.t, {
                            className: eb().popover,
                            ref: h,
                            'data-test-id': y.Kq.vibeSettings.VIBE_SETTINGS_BLOCK,
                            children: (0, _.jsxs)('div', {
                                className: eb().root,
                                children: [
                                    s && (0, _.jsx)('div', { ref: B.ref, onMouseDown: B.onMouseDown, className: eb().swipeableArea }),
                                    (0, _.jsxs)('div', {
                                        className: eb().header,
                                        children: [
                                            (0, _.jsx)(ec.t, {
                                                variant: 'h3',
                                                size: 's',
                                                weight: 'bold',
                                                'data-test-id': y.Kq.vibeSettings.VIBE_SETTINGS_TITLE,
                                                children: (0, _.jsx)(M.A, { id: 'interface-actions.my-vibe-settings' }),
                                            }),
                                            (0, _.jsxs)('div', {
                                                className: eb().actions,
                                                children: [
                                                    (0, _.jsx)(I.m, {
                                                        offsetOptions: 4,
                                                        placement: 'left',
                                                        text: n({ id: 'interface-actions.reset-my-vibe-settings' }),
                                                        children: (0, _.jsx)(k.t, {
                                                            variant: 'outline',
                                                            radius: 'round',
                                                            size: 'xxxs',
                                                            icon: (0, _.jsx)(Q.t, { variant: 'reset', size: 'xxxs' }),
                                                            onClick: P,
                                                            disabled: !!r.isMyVibe,
                                                            'aria-hidden': !!r.isMyVibe,
                                                            'aria-disabled': w,
                                                            'aria-label': n({ id: 'interface-actions.reset-my-vibe-settings' }),
                                                            ref: m,
                                                            'data-test-id': y.Kq.vibeSettings.VIBE_SETTINGS_RESET_BUTTON,
                                                        }),
                                                    }),
                                                    (0, _.jsx)(k.t, {
                                                        radius: 'round',
                                                        color: 'secondary',
                                                        size: 'xxs',
                                                        icon: (0, _.jsx)(Q.t, { variant: 'close', size: 'xxs' }),
                                                        onClick: N,
                                                        'aria-label': n({ id: 'interface-actions.close-my-vibe-settings' }),
                                                        ref: p,
                                                        'data-test-id': y.Kq.vibeSettings.VIBE_SETTINGS_CLOSE_BUTTON,
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, _.jsx)(ep.C, {}),
                                ],
                            }),
                        }),
                    ],
                });
            });
            var ex = i(16112),
                eg = i(56862),
                eA = i(51363),
                eC = i.n(eA);
            let ey = (0, p.PA)((e) => {
                    var t;
                    let { context: i, onResetClick: a, className: n } = e,
                        {
                            vibe: r,
                            settings: { isMobile: s },
                            experiments: o,
                        } = (0, X.g)(),
                        { formatMessage: l } = (0, b.A)(),
                        d = (0, ex.A)(r.meta),
                        c = i && !s,
                        u = (0, T.L)(() => {
                            var e;
                            return o.checkExperiment($.z.WebNextVibeDescription, 'on') && (null == (e = r.meta) ? void 0 : e.isMix)
                                ? l({ id: 'vibe-actions.vibe-context' }, { type: r.meta.type, name: i })
                                : i;
                        });
                    return (0, _.jsxs)('div', {
                        className: (0, m.$)(eC().root, n),
                        children: [
                            c &&
                                (0, _.jsx)(eg.O, {
                                    size: 'm',
                                    iconSize: 'xs',
                                    withScaleAnimation: !1,
                                    isPinned: null == (t = r.meta) ? void 0 : t.isPinned,
                                    onClick: d,
                                    className: eC().pinButton,
                                }),
                            (0, _.jsx)(eh, {}),
                            i &&
                                (0, _.jsxs)('div', {
                                    className: (0, m.$)(eC().context),
                                    'data-test-id': y.e8.vibe.VIBE_CONTEXT,
                                    children: [
                                        (0, _.jsx)(E.t, { variant: 'span', type: 'controls', size: 'm', weight: 'medium', lineClamp: 1, children: u }),
                                        (0, _.jsx)(k.t, {
                                            className: eC().resetButton,
                                            variant: 'text',
                                            radius: 'round',
                                            withRipple: !1,
                                            icon: (0, _.jsx)(Q.t, { variant: 'close', size: 'xxs' }),
                                            onClick: a,
                                            'aria-label': ''.concat(l({ id: 'vibe-actions.reset-settings' }), ' ').concat(u),
                                            'data-test-id': y.e8.vibe.RESET_VIBE_CONTEXT_BUTTON,
                                        }),
                                    ],
                                }),
                        ],
                    });
                }),
                ef = 'vibe-block',
                ej = 'vibe-block-controls',
                eN = (0, p.PA)((e) => {
                    var t, i, a, n;
                    let { className: r } = e,
                        s = (0, x.useRouter)(),
                        // for PulseSync: BEGIN guard native Wave playback during advertisements
                        { vibe: o, experiments: l, user: d, freeAccess: c, advert: pulseSyncAdvert } = (0, X.g)(),
                        // for PulseSync: END guard native Wave playback during advertisements
                        u = (0, v.useRef)(null),
                        [p, b] = (0, N.d)(),
                        { screen: h, block: g } = (0, R.j)(),
                        A = null == h ? void 0 : h.pageIdForFrom,
                        { blockIdForFrom: C } = null != g ? g : {},
                        {
                            openPaymentWidgetModal: f,
                            isShimmerActive: j,
                            isShimmerVisible: T,
                            mainText: k,
                            mainTextA11y: w,
                            additionText: P,
                        } = (0, z.D)({ storeName: 'music', isEnabled: c.isVibeStartRestricted, offerElement: { element: p, intersectionPropertyId: ej } }),
                        { isIntersecting: I } = null != (a = (0, O.BL)([u], { preflightCheck: !1 }, !u.current)[ef]) ? a : {},
                        S = (0, K.N)().get(U.QG),
                        {
                            isVibeContext: B,
                            isPlaying: L,
                            togglePlay: D,
                            resetContext: F,
                            // for PulseSync: BEGIN access native wave playback by seed
                            playSeeds: pulseSyncPlaySeeds,
                            // for PulseSync: END access native wave playback by seed
                        } = (0, H.B)({ seeds: null != (n = null == (t = o.meta) ? void 0 : t.seeds) ? n : [], pageIdForFrom: A, blockIdForFrom: C }),
                        Q = l.checkExperiment($.z.WebNextDisableVibeSettings, 'on') || c.isVibeStartRestricted || !d.isAuthorized,
                        J = (0, v.useCallback)(() => {
                            B ? F() : o.vibeResetLoadingState !== q.G.PENDING && o.vibeReset();
                        }, [B, o, F]),
                        Z = (0, v.useCallback)(() => {
                            if (!d.isAuthorized) {
                                if (!S.authorizationUrl) return;
                                s.push(S.authorizationUrl);
                                return;
                            }
                            c.isVibeStartRestricted && f();
                        }, [d.isAuthorized, S.authorizationUrl, s, c.isVibeStartRestricted, f]),
                        ee = (0, v.useCallback)(
                            (e) => {
                                (e.stopPropagation(), e.preventDefault(), Z());
                            },
                            [Z],
                        ),
                        et = (0, v.useCallback)(() => {
                            if (c.isVibeStartRestricted || !d.isAuthorized) return void Z();
                            D();
                        }, [c.isVibeStartRestricted, d.isAuthorized, D, Z]),
                        ei = (0, v.useMemo)(
                            () =>
                                l.checkExperiment($.z.WebNextShaderFallbackEnabled, 'on')
                                    ? (0, _.jsx)(W, { className: er().vibeAnimation })
                                    : (0, _.jsx)(V, { isIntersecting: I, className: er().vibeAnimation }),
                            [l, I],
                        ),
                        en = (0, v.useMemo)(() => (0, _.jsx)(G.H, { size: 'l', className: er().button }), []);
                    // for PulseSync: BEGIN mount the native playback API on the landing page
                    usePulseSyncVibeNative(pulseSyncPlaySeeds, et, c.isVibeStartRestricted || !d.isAuthorized, Z, pulseSyncAdvert.isAdvertShown);
                    // for PulseSync: END mount the native playback API on the landing page
                    return (
                        (0, v.useEffect)(
                            () => () => {
                                o.reset();
                            },
                            [o],
                        ),
                        d.isAuthorized && o.isNeededToLoad && (0, v.use)(o.getLastVibe()),
                        (0, _.jsxs)('div', {
                            className: (0, m.$)(er().root, { [er().root_freemium]: c.isVibeStartRestricted || !d.isAuthorized }, r),
                            ref: u,
                            'data-intersection-property-id': ef,
                            'data-test-id': y.e8.vibe.VIBE_BLOCK,
                            children: [
                                ei,
                                (0, _.jsxs)('div', {
                                    className: er().controls,
                                    onClick: ee,
                                    ref: b,
                                    'data-intersection-property-id': ej,
                                    children: [
                                        (0, _.jsx)(ea, {
                                            className: er().playButton,
                                            isPlaying: L,
                                            ariaDisabled: c.isVibeStartRestricted || !d.isAuthorized,
                                            onClick: et,
                                        }),
                                        !Q && (0, _.jsx)(ey, { className: er().settingsButton, context: null == (i = o.meta) ? void 0 : i.context, onResetClick: J }),
                                        (c.isVibeStartRestricted || !d.isAuthorized) &&
                                            (0, _.jsx)(E.t, {
                                                className: er().subscriptionText,
                                                variant: 'div',
                                                size: 'l',
                                                'data-test-id': y.e8.vibe.MY_VIBE_SUBSCRIPTION_TEXT,
                                                children: (0, _.jsx)(M.A, { id: 'vibe-freemium.available-in-plus', values: { br: (0, _.jsx)('br', {}) } }),
                                            }),
                                        !d.isAuthorized && en,
                                        d.isAuthorized &&
                                            c.isVibeStartRestricted &&
                                            (0, _.jsx)(Y.b, {
                                                isShimmerActive: j,
                                                isShimmerVisible: T,
                                                onClick: f,
                                                mainText: k,
                                                ariaLabel: w,
                                                additionText: P,
                                                className: er().button,
                                                'data-test-id': y.e8.vibe.MY_VIBE_SUBSCRIPTION_BUTTON,
                                            }),
                                    ],
                                }),
                            ],
                        })
                    );
                });
            eN.displayName = 'VibeBlock';
            // for PulseSync: BEGIN expose native wave playback by seed to the addon API
            function usePulseSyncVibeNative(playSeeds, play, blocked, onBlocked, isAdvertShown) {
                (0, v.useEffect)(() => {
                    let api;
                    const playVibeNative = (params = {}) => {
                        const seeds = Array.isArray(params?.seeds) ? params.seeds : [params?.seed];
                        const validSeeds = seeds.filter((seed) => typeof seed === 'string' && seed.length > 0);
                        if (isAdvertShown) return;
                        if (blocked) return onBlocked();
                        return validSeeds.length ? playSeeds(validSeeds) : play();
                    };
                    const release = () => {
                        if (api?.playVibeNative === playVibeNative) delete api.playVibeNative;
                    };
                    const register = () => {
                        if (api !== window.pulsesyncApi) release();
                        api = window.pulsesyncApi;
                        if (api) api.playVibeNative = playVibeNative;
                    };
                    document.addEventListener('pulsesync:runtime-ready', register);
                    register();
                    return () => {
                        document.removeEventListener('pulsesync:runtime-ready', register);
                        release();
                    };
                }, [playSeeds, play, blocked, onBlocked, isAdvertShown]);
            }
            // for PulseSync: END expose native wave playback by seed to the addon API
            var eT = i(20129),
                ek = i(13187),
                ew = i(53301),
                eP = i(67858),
                eI = i(69630),
                eE = i(44318),
                eS = i(38501),
                eB = i(22383),
                eM = i(44450),
                eR = i(26e3),
                eO = i(40210),
                eL = i(64284),
                eW = i(86535),
                eV = i(98427),
                eD = i(37670),
                eF = i(83210),
                ez = i(78940),
                eU = i(8655),
                eK = i(69704),
                eH = i(34303),
                eX = i(43522),
                e$ = i(98904),
                eq = i(60266),
                eY = i(66522),
                eG = i.n(eY),
                eQ = i(94394),
                eJ = i(7600),
                eZ = i(84807),
                e0 = i(87819),
                e1 = i(59583);
            !(function (e) {
                ((e.EVERY_SHOW = 'every_show'), (e.ONCE_PER_SESSION = 'once_per_session'));
            })(a || (a = {}));
            var e2 = i(35948),
                e8 = i(98154);
            !(function (e) {
                ((e.ONCE = 'once'), (e.LOOP = 'loop'));
            })(n || (n = {}));
            var e5 = i(35402);
            let e4 = (e) => {
                let { animation: t, className: i, onStart: a } = e,
                    [r, s] = (0, v.useState)(null),
                    [o, l] = (0, v.useState)(!1),
                    [d, c] = (0, v.useState)(!1);
                return ((0, v.useEffect)(() => {
                    if (!r) return;
                    let e = !1,
                        i = !1,
                        s = () => {
                            e || ((e = !0), r.play());
                        },
                        o = () => {
                            e && !i && ((i = !0), a());
                        },
                        d = () => l(!0),
                        u = () => {
                            t.repeatMode !== n.LOOP && c(!0);
                        };
                    return (
                        r.addEventListener('load', s),
                        r.addEventListener('render', o),
                        r.addEventListener('complete', u),
                        r.addEventListener('loadError', d),
                        r.addEventListener('renderError', d),
                        r.isLoaded && s(),
                        () => {
                            (r.removeEventListener('load', s),
                                r.removeEventListener('render', o),
                                r.removeEventListener('complete', u),
                                r.removeEventListener('loadError', d),
                                r.removeEventListener('renderError', d));
                        }
                    );
                }, [t.repeatMode, r, a]),
                o || d)
                    ? null
                    : (0, _.jsx)(e5.j, { src: t.url, loop: t.repeatMode === n.LOOP, autoplay: !1, dotLottieRefCallback: s, className: i });
            };
            var e9 = i(78991),
                e6 = i.n(e9);
            let e7 = (e) => {
                    var t, i;
                    let { content: n, isVisible: r } = e,
                        { formatMessage: s } = (0, b.A)(),
                        o = (0, eJ.S)(),
                        l = n.action.weblink,
                        d = n.cover.animation,
                        c = null == (t = n.label) ? void 0 : t.text,
                        u = null == (i = n.label) ? void 0 : i.color,
                        m = (0, ez.Z)(l),
                        {
                            buttonRef: p,
                            isAnimationActive: h,
                            handleAnimationStart: x,
                        } = ((e, t) => {
                            let { entryPoint: i } = (0, X.g)().main,
                                n = (0, v.useRef)(null),
                                [r, s] = (0, v.useState)(!1),
                                [o, l] = (0, v.useState)(!1),
                                [d, c] = (0, v.useState)(null),
                                u = (0, e8.U)(e2.x),
                                _ = null == e ? void 0 : e.url,
                                m = (null == e ? void 0 : e.launchPolicy) === a.ONCE_PER_SESSION;
                            ((0, v.useEffect)(() => {
                                let e = n.current;
                                if (!e) return;
                                if ('undefined' == typeof IntersectionObserver) return void s(!0);
                                let t = new IntersectionObserver((e) => {
                                    let [t] = e;
                                    return s(!!(null == t ? void 0 : t.isIntersecting));
                                });
                                return (t.observe(e), () => t.disconnect());
                            }, []),
                                (0, v.useEffect)(() => {
                                    let e = () => l(!document.hidden);
                                    return (e(), document.addEventListener('visibilitychange', e), () => document.removeEventListener('visibilitychange', e));
                                }, []));
                            let p = !!(_ && t && r && o && !u);
                            (0, v.useEffect)(() => {
                                if (!p || !_) return void c(null);
                                c(m && i.checkIsAnimationPlayed(_) ? null : _);
                            }, [_, p, i, m]);
                            let b = (0, j.c)(() => {
                                _ && m && i.markAnimationPlayed(_);
                            });
                            return { buttonRef: n, isAnimationActive: !!(e && d === _), handleAnimationStart: b };
                        })(d, r),
                        A = (0, eZ.D)({ enabled: r }),
                        C = (0, e0.SV)([p, A]),
                        f = d && h,
                        N = (0, j.c)((e) => {
                            (o({ to: g.AppScreen.SlidesScreen }), 0 !== e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.preventDefault(), m(e)));
                        });
                    return (0, _.jsxs)(e1.N, {
                        ref: C,
                        href: l,
                        onClick: N,
                        className: e6().root,
                        'aria-label': c || s({ id: 'interface-actions.more-details' }),
                        'data-test-id': y.Kq.mainPageEntryPoint.MAIN_PAGE_ENTRY_POINT_BUTTON,
                        children: [
                            c &&
                                (0, _.jsx)(E.t, {
                                    className: e6().caption,
                                    lineClamp: 3,
                                    size: 'm',
                                    variant: 'span',
                                    weight: 'bold',
                                    style: u ? { color: u } : void 0,
                                    children: c,
                                }),
                            (0, _.jsxs)('div', {
                                className: e6().imageContainer,
                                children: [
                                    (0, _.jsx)('div', {
                                        className: e6().imageContent,
                                        children: (0, _.jsx)(w._, { className: e6().image, fit: 'cover', src: n.cover.image.url, withAvatarReplace: !0 }),
                                    }),
                                    f && (0, _.jsx)(e4, { animation: d, className: e6().animation, onStart: x }, d.url),
                                ],
                            }),
                        ],
                    });
                },
                e3 = (0, p.PA)(() => {
                    var e, t;
                    let { main: i, words: a } = (0, X.g)(),
                        { content: n, withEntryPointContent: r } = i.entryPoint,
                        s = r ? n : null;
                    if (!s) return null;
                    let o = null != (t = null == (e = s.label) ? void 0 : e.text) ? t : '';
                    return (0, _.jsx)(C.F, {
                        blockId: o,
                        blockType: g.EntityTypes.WaveScreenEntryPoint,
                        blockPosX: 1,
                        blockPosY: 1,
                        objectsCount: 0,
                        children: (0, _.jsx)(eQ.B, {
                            objectType: g.DomainObjectType.Link,
                            objectId: '',
                            objectPosX: 1,
                            objectPosY: 1,
                            children: (0, _.jsx)(e7, { content: s, isVisible: !a.bigCardPanel.isOpened }),
                        }),
                    });
                });
            var te = i(78126),
                tt = i(52104),
                ti = i(46640),
                ta = i(59717),
                tn = i(86200),
                tr = i(8641),
                ts = i(37173),
                to = i(5407),
                tl = i(91467),
                td = i(51318),
                tc = i(17071),
                tu = i(38860),
                t_ = i(9630),
                tm = i(52726),
                tp = i(35262),
                tv = i(49738),
                tb = i(63955),
                th = i(16704),
                tx = i(5915),
                tg = i(24437),
                tA = i(29008),
                tC = i(91292),
                ty = i(23985),
                tf = i(92633),
                tj = i.n(tf);
            // for PulseSync: BEGIN prefer UGC track artwork on the Wave page
            const getPulseSyncWaveCover = (track, albumCover) => {
                const preferTrack = !albumCover || track.trackSource === iX.J.UGC || track.trackSource === iX.J.OWN_REPLACED_TO_UGC;
                return (preferTrack && track.coverUri) || albumCover || ty.AQ;
            };
            // for PulseSync: END prefer UGC track artwork on the Wave page
            let tN = (0, p.PA)((e) => {
                let { album: t, className: i, playButton: a } = e,
                    {
                        sonataState: n,
                        fullscreenPlayer: r,
                        settings: { isMobile: s },
                    } = (0, X.g)(),
                    { formatMessage: o } = (0, b.A)(),
                    l = (0, t_.e)(),
                    d = (0, ti.D)(),
                    c = (0, eJ.S)(),
                    u = (0, tA.r)(null == t ? void 0 : t.type),
                    p = (null == t ? void 0 : t.title) ? ''.concat(u, ' ').concat(t.title) : u,
                    v = n.entityMeta,
                    x = (0, j.c)((e) => {
                        (e.stopPropagation(),
                            (0, el.P)(e, tj().ripple),
                            null == l || l.moveForward(),
                            d({ actionType: g.ActionType.Skip, userInteractionType: g.UserInteractionType.Tap }));
                    }),
                    A = (0, j.c)((e) => {
                        (e.stopPropagation(),
                            (0, el.P)(e, tj().ripple),
                            null == l || l.moveBackward(),
                            d({ actionType: g.ActionType.Backskip, userInteractionType: g.UserInteractionType.Tap }));
                    }),
                    C = (0, j.c)(() => {
                        n.isGenerativeContext || (r.showFullscreenPlayerModal(), c({ to: g.AppScreen.PlayerScreen }));
                    }),
                    f = (0, T.L)(() => {
                        // for PulseSync: BEGIN use the current UGC track cover
                        if (v) return n.isGenerativeContext ? v.coverUri || ty.AQ : getPulseSyncWaveCover(v, t?.coverUri);
                        // for PulseSync: END use the current UGC track cover
                    }),
                    N = (0, j.c)(() => {
                        c({ to: g.AppScreen.AlbumScreen });
                    }),
                    P = (0, T.L)(() => {
                        var e, i, r, o;
                        return f
                            ? !s && (null == t ? void 0 : t.url)
                                ? (0, _.jsx)(tC.N, {
                                      className: tj().link,
                                      href: t.url,
                                      'aria-label': p,
                                      onClick: N,
                                      children: (0, _.jsx)(
                                          w._,
                                          {
                                              src: f,
                                              className: (0, m.$)(tj().cover, { [tj().cover_hiddenOnCompactPause]: !!a, [tj().cover_generative]: n.isGenerativeContext }),
                                              fit: 'cover',
                                              size: 400,
                                              withAvatarReplace: !0,
                                              alt: p,
                                              'aria-hidden': !0,
                                          },
                                          null != (o = null == (e = n.entityMeta) ? void 0 : e.idWithContext) ? o : 'default',
                                      ),
                                  })
                                : (0, _.jsx)(
                                      w._,
                                      {
                                          src: f,
                                          className: (0, m.$)(tj().cover, { [tj().cover_hiddenOnCompactPause]: !!a, [tj().cover_generative]: n.isGenerativeContext }),
                                          onClick: C,
                                          fit: 'cover',
                                          size: 400,
                                          withAvatarReplace: !0,
                                          alt: p,
                                          'aria-hidden': !0,
                                      },
                                      null != (r = null == (i = n.entityMeta) ? void 0 : i.idWithContext) ? r : 'default',
                                  )
                            : null;
                    });
                return (0, _.jsxs)('div', {
                    className: (0, m.$)(tj().root, { [tj().root_hideTouchArrows]: h.$3 }, i),
                    'aria-label': n.isGenerativeContext ? void 0 : p,
                    children: [
                        !n.isGenerativeContext &&
                            s &&
                            (0, _.jsx)(k.t, {
                                className: (0, m.$)(tj().button, tj().button_backward),
                                variant: 'text',
                                radius: 'round',
                                disabled: !n.canMoveBackward,
                                focusableWhenDisabled: !0,
                                withRipple: !1,
                                'aria-label': o({ id: 'player-actions.previous-track' }),
                                icon: (0, _.jsx)(Q.t, { variant: 'previous', size: 'xs' }),
                                onClick: A,
                                'data-test-id': y.Kq.sonata.PREVIOUS_TRACK_BUTTON,
                            }),
                        (0, _.jsxs)('div', {
                            className: tj().coverContainer,
                            'data-test-id': y.e8.player.VIBE_ALBUM_COVER,
                            children: [P, a && (0, _.jsx)('div', { className: tj().playButtonContainer, children: a })],
                        }),
                        !n.isGenerativeContext &&
                            s &&
                            (0, _.jsx)(k.t, {
                                className: (0, m.$)(tj().button, tj().button_forward),
                                variant: 'text',
                                radius: 'round',
                                disabled: !n.canMoveForward,
                                focusableWhenDisabled: !0,
                                withRipple: !1,
                                'aria-label': o({ id: 'player-actions.next-track' }),
                                icon: (0, _.jsx)(Q.t, { variant: 'next', size: 'xs' }),
                                onClick: x,
                                'data-test-id': y.Kq.sonata.NEXT_TRACK_BUTTON,
                            }),
                    ],
                });
            });
            var tT = i(28692),
                tk = i(42551),
                tw = i(66346),
                tP = i(7023),
                tI = i(27397),
                tE = i(36361),
                tS = i(33139),
                tB = i(33145),
                tM = i(9618),
                tR = i(98953),
                tO = i(32721),
                tL = i(18130),
                tW = i(34979);
            let tV = (0, p.PA)((e) => {
                let { className: t, trackId: i, albumId: a } = e,
                    { track: n } = (0, X.g)(),
                    r = (0, j.c)(() => {
                        n.open({ trackId: i, albumId: a });
                    });
                return (0, _.jsx)(tk.Dr, {
                    className: t,
                    onClick: r,
                    icon: (0, _.jsx)(Q.t, { variant: 'note', size: 'xxs' }),
                    'data-test-id': y.Kq.track.TRACK_CONTEXT_MENU_NAVIGATE_TO_TRACK,
                    children: (0, _.jsx)(M.A, { id: 'interface-actions.navigate-to-track' }),
                });
            });
            var tD = i(74064),
                tF = i(81066),
                tz = i(39185),
                tU = i(96046),
                tK = i.n(tU);
            let tH = (0, p.PA)((e) => {
                var t, i, a;
                let { className: n } = e,
                    r = (0, t_.e)(),
                    { formatMessage: s } = (0, b.A)(),
                    o = null != (t = null == r ? void 0 : r.state.playerState.speed.value) ? t : 1,
                    l = null != (i = tz.f_[o]) ? i : 0,
                    [d, c] = (0, v.useState)(l),
                    u = null != (a = tz.pp[d]) ? a : 1,
                    p = (0, j.c)(() => {
                        var e;
                        let t = (d + 1) % tz.pp.length;
                        (c(t), null == r || r.setSpeed(Number(null != (e = tz.pp[t]) ? e : 1)));
                    });
                return (
                    (0, v.useEffect)(() => {
                        let e =
                            null == r
                                ? void 0
                                : r.state.playerState.speed.onChange(() => {
                                      var e;
                                      let t = r.state.playerState.speed.value;
                                      c(null != (e = tz.f_[t]) ? e : 0);
                                  });
                        return () => {
                            null == e || e();
                        };
                    }, [r]),
                    (0, _.jsxs)(tk.Dr, {
                        className: (0, m.$)(tK().root, n),
                        onClick: p,
                        'aria-label': s({ id: 'interface-actions.speed' }, { speed: u }),
                        isSubMenu: !0,
                        'data-test-id': y.S7.CONTEXT_MENU_SPEED_BUTTON,
                        children: [
                            (0, _.jsx)(M.A, { id: 'player-actions.video-speed' }),
                            (0, _.jsx)(Q.t, { variant: (0, tz.CU)(u, !1), size: 'l', className: tK().icon }),
                        ],
                    })
                );
            });
            var tX = i(60492),
                t$ = i.n(tX);
            let tq = (0, p.PA)((e) => {
                let { onCloseMenu: t } = e,
                    { user: i, sonataState: a, fullscreenPlayer: n } = (0, X.g)(),
                    { formatMessage: r } = (0, b.A)(),
                    s = (0, eJ.S)(),
                    o = null !== a.entityMeta,
                    l = !i.isAuthorized,
                    d = (0, j.c)(() => {
                        (n.showPlayQueue(), s({ to: g.AppScreen.PlayerScreen }), t());
                    }),
                    c = (0, v.useCallback)(
                        (e) => {
                            let { isPopoverEnabled: t } = e;
                            return (0, _.jsx)(tk.Dr, {
                                'aria-label': r({ id: 'interface-actions.open-play-queue' }),
                                onClick: d,
                                disabled: !o || t,
                                icon: (0, _.jsx)(Q.t, { variant: 'playQueue', size: 'xxs' }),
                                'data-test-id': y.e8.player.VIBE_CONTEXT_MENU_PLAY_QUEUE_ITEM,
                                children: (0, _.jsx)(M.A, { id: 'interface-actions.open-play-queue' }),
                            });
                        },
                        [r, o, d],
                    );
                return (0, _.jsx)(tb.Z, { isNested: !0, isEnabled: l, placement: 'right', textVariant: 'openQueue', renderChildren: c });
            });
            var tY = i(51147),
                tG = i.n(tY);
            let tQ = (0, p.PA)((e) => {
                var t, i, a, n, r, s, o, l;
                let { buttonClassName: d } = e,
                    { sonataState: c, advert: u, fullscreenPlayer: p, quality: v, vibe: h, user: x, experiments: A } = (0, X.g)(),
                    { formatMessage: C } = (0, b.A)(),
                    f = (0, tE.e)(),
                    N = (0, tI.A)(),
                    w = (0, ex.A)(h.meta),
                    { state: P, setState: I, toggleFalse: E } = (0, eo.e)(!1),
                    S = (0, eJ.S)(),
                    B = (0, ti.D)(),
                    R = c.entityMeta,
                    O = (0, j.c)((e) => {
                        I(e);
                    }),
                    L = (0, j.c)(() => {
                        (v.modal.open(), E());
                    }),
                    W = (0, j.c)(() => {
                        (p.showSyncLyrics(), S({ to: g.AppScreen.PlayerScreen }), E());
                    }),
                    V = (0, j.c)(() => {
                        (f(c), B({ actionType: g.ActionType.ChangeShuffle, userInteractionType: g.UserInteractionType.Tap }));
                    }),
                    D = (0, j.c)(() => {
                        (N(c), B({ actionType: g.ActionType.ChangeRepeatSettings, userInteractionType: g.UserInteractionType.Tap }));
                    }),
                    F = (0, j.c)(() => {
                        (w(), E());
                    }),
                    z = (0, j.c)((e) => {
                        ((0, el.P)(e, t$().ripple), L());
                    }),
                    U = (0, to.P)(),
                    { shouldShowBuySubscriptionModal: K, showBuySubscriptionModal: q } = (0, tM.q)(),
                    { isPlaying: Y, togglePlay: G } = (0, H.B)({
                        seeds: null != (s = null == R ? void 0 : R.seeds) ? s : [],
                        pageIdForFrom: eV.b.RADIO,
                        blockIdForFrom: ''.concat(eL.U.TRACK, '-').concat(null == R ? void 0 : R.id),
                        parentContextId: (null == R || null == (t = R.mainAlbum) ? void 0 : t.id)
                            ? ''.concat(null == R ? void 0 : R.mainAlbum.id, ':').concat(null == R ? void 0 : R.id)
                            : null == R
                              ? void 0
                              : R.entityId,
                    }),
                    J = (0, j.c)(() => {
                        if (K && x.isAuthorized) return void q();
                        !U() && (Y || G());
                    }),
                    Z = (0, tw.y)(c),
                    ee = c.repeatMode !== tT.pM.NONE,
                    et = c.shuffle,
                    ei = p.isSyncLyricsMode,
                    ea = !!(null == (i = h.meta) ? void 0 : i.isPinned),
                    en = A.checkExperiment($.z.WebNextWaveLikesAndShares, 'on') && (null == (a = h.meta) ? void 0 : a.isLikeEnabled),
                    er = !!(h.isMyVibe || h.isShuffleVibe || en),
                    es = A.checkExperiment($.z.WebNextProductWithoutRecommendation, 'on'),
                    ed = !es && !!h.meta && c.isVibeContext && !er,
                    ec = c.canSpeed && ((null == R ? void 0 : R.supportsSpeedControl) || (null == R || null == (n = R.mainAlbum) ? void 0 : n.isNonMusic)),
                    eu = !es && (null == R ? void 0 : R.isNonUserGenerated) && !(null == (r = R.mainAlbum) ? void 0 : r.isNonMusic),
                    e_ = (null == R ? void 0 : R.albumId) ? '/album/:albumId/track/:trackId' : '/track/:trackId',
                    { shareLink: em, pathname: ep } = (0, tL.b)(e_, {
                        params: { albumId: null != (o = null == R ? void 0 : R.albumId) ? o : '', trackId: null != (l = null == R ? void 0 : R.id) ? l : '' },
                    }),
                    ev = (0, T.L)(() => {
                        var e, t;
                        if (R)
                            return {
                                variant: tR.Y.TRACK,
                                id: R.id,
                                title: R.title,
                                path: ep,
                                trackArtistName: null == (e = R.mainArtist) ? void 0 : e.name,
                                trackArtistId: null == (t = R.mainArtist) ? void 0 : t.id,
                                trackAlbumId: R.albumId,
                            };
                    }),
                    // for PulseSync: BEGIN track download filename and desktop download action
                    pulseSyncTrackDownloadName = (0, T.L)(() => {
                        const artists = (R?.artists || []).map((artist) => artist.name).filter(Boolean).join(', ');
                        return [artists, R?.title].filter(Boolean).join(' — ');
                    }),
                    pulseSyncDownloadTrackToFile = (0, j.c)(() => {
                        if (R?.id) window.musicDesktop?.pulsesync?.downloads?.track?.(R.id, pulseSyncTrackDownloadName);
                        E();
                    }),
                    // for PulseSync: END track download filename and desktop download action
                    eb = ''.concat(C({ id: 'interface-actions.open-sync-lyrics' }), ' ').concat(C({ id: 'warning-messages.can-break-accessibility' })),
                    eh = (0, T.L)(() => {
                        let e = [];
                        return (ec && e.push((0, _.jsx)(tH, {}, 'speed')), e.length > 0 && e.push((0, _.jsx)('div', { className: tG().divider }, 'speed-divider')), e);
                    }),
                    eg = (0, T.L)(() => {
                        let e = [];
                        return (
                            ed &&
                                e.push(
                                    (0, _.jsx)(
                                        tk.Dr,
                                        {
                                            onClick: F,
                                            icon: (0, _.jsx)(Q.t, { variant: ea ? 'pin_filled' : 'pin', size: 'xxs' }),
                                            'data-test-id': y.e8.player.VIBE_CONTEXT_MENU_PIN_ITEM,
                                            children: ea
                                                ? (0, _.jsx)(M.A, { id: 'interface-actions.unpin-my-vibe' })
                                                : (0, _.jsx)(M.A, { id: 'interface-actions.pin-my-vibe' }),
                                        },
                                        'pin',
                                    ),
                                ),
                            eu && e.push((0, _.jsx)(tF.C, { variant: tO.I.TRACK, onClick: J, disabled: !x.isAuthorized, onOpenMenuChange: O }, 'vibe')),
                            e.length > 0 && e.push((0, _.jsx)('div', { className: tG().divider }, 'top-divider')),
                            e
                        );
                    }),
                    eA = (0, T.L)(() => {
                        let e = [];
                        if (R) {
                            var t, i, a, n, r;
                            // for PulseSync: BEGIN download-to-file action in the wave track menu
                            e.push(
                                (0, _.jsx)(
                                    tk.Dr,
                                    {
                                        onClick: pulseSyncDownloadTrackToFile,
                                        disabled: !R.id,
                                        icon: (0, _.jsx)(Q.t, { variant: 'download', size: 'xxs' }),
                                        children: 'Скачать в файл',
                                    },
                                    'download-to-file',
                                ),
                            );
                            // for PulseSync: END download-to-file action in the wave track menu
                            (e.push((0, _.jsx)(tB.$, { track: R }, 'add-to-playlist')),
                                ev && R.isNonUserGenerated && e.push((0, _.jsx)(tD.H, { shareLink: em, entityMeta: ev }, 'share')),
                                R.isNonUserGenerated &&
                                    R.isTrackMusic &&
                                    (null == (t = R.mainAlbum) ? void 0 : t.id) &&
                                    e.push((0, _.jsx)(tV, { trackId: R.id, albumId: R.mainAlbum.id }, 'navigate-to-track')),
                                R.isNonUserGenerated &&
                                    (R.albums.length || R.mainAlbum) &&
                                    (null == (i = R.mainAlbum) ? void 0 : i.url) &&
                                    e.push((0, _.jsx)(tW.f, { albumUrl: R.mainAlbum.url, albumType: R.mainAlbum.type, trackType: R.type }, 'navigate-to-album')),
                                R.isNonUserGenerated &&
                                    (null == (a = R.artists) ? void 0 : a.length) &&
                                    ((null == (n = R.mainAlbum) ? void 0 : n.isAudiobook) ||
                                        (null == (r = R.mainAlbum) ? void 0 : r.isAlbum) ||
                                        R.isTrackAudiobook ||
                                        R.isTrackMusic) &&
                                    e.push((0, _.jsx)(tS.o, { artists: R.artists }, 'navigate-to-artist')));
                        }
                        return (e.length > 0 && e.unshift((0, _.jsx)('div', { className: tG().divider }, 'bottom-divider')), e);
                    });
                return c.isGenerativeContext
                    ? (0, _.jsx)(k.t, {
                          className: d,
                          radius: 'round',
                          size: 'xxxs',
                          variant: 'text',
                          withRipple: !1,
                          onClick: z,
                          'aria-label': C({ id: 'player-actions.audio-quality' }),
                          icon: (0, _.jsx)(Q.t, { variant: 'settings', size: 'xs' }),
                      })
                    : (0, _.jsxs)(tk.W1, {
                          placement: 'top',
                          offsetOptions: 10,
                          open: P,
                          onOpenChange: O,
                          variant: 'text',
                          icon: (0, _.jsx)(Q.t, { variant: 'more', size: 'xs' }),
                          radius: 'xxxl',
                          className: d,
                          ariaLabel: C({ id: 'interface-actions.context-menu' }),
                          containerDataTestId: y.e8.player.VIBE_CONTEXT_MENU,
                          'data-test-id': y.e8.player.VIBE_CONTEXT_MENU_BUTTON,
                          children: [
                              eg,
                              eh,
                              c.canShuffle &&
                                  (0, _.jsx)(tk.Dr, {
                                      'aria-label': C({ id: 'player-actions.shuffle' }),
                                      onClick: V,
                                      icon: (0, _.jsx)(Q.t, { variant: 'shuffle', size: 'xxs' }),
                                      className: (0, m.$)({ [tG().item_active]: et }),
                                      isSubMenu: !0,
                                      'data-test-id': y.e8.player.VIBE_CONTEXT_MENU_SHUFFLE_ITEM,
                                      children: (0, _.jsx)(M.A, { id: 'player-actions.mix' }),
                                  }),
                              c.canChangeRepeatMode &&
                                  (0, _.jsx)(tk.Dr, {
                                      'aria-label': (0, tP.z)(c.repeatMode, C),
                                      onClick: D,
                                      icon: (0, _.jsx)(Q.t, { variant: Z, size: 'xxs' }),
                                      className: (0, m.$)({ [tG().item_active]: ee }),
                                      isSubMenu: !0,
                                      'data-test-id': y.e8.player.VIBE_CONTEXT_MENU_REPEAT_ITEM,
                                      children: (0, _.jsx)(M.A, { id: 'player-actions.repeat-action' }),
                                  }),
                              !c.isGenerativeContext &&
                                  !u.isAdvertShown &&
                                  // for PulseSync: BEGIN include fallback results in wave synchronized lyrics availability
                                  (R?.isSyncLyricsAvailable || R?.isSyncLyricsAvailableWithOfflineFeature || R?.hasSyncLyrics ||
                                      (R?.id && p.syncLyrics.hasLyricsForTrack(R.id))) &&
                                  // for PulseSync: END include fallback results in wave synchronized lyrics availability
                                  (0, _.jsx)(tk.Dr, {
                                      'aria-label': eb,
                                      onClick: W,
                                      icon: (0, _.jsx)(Q.t, { variant: 'syncLyrics', size: 'xxs' }),
                                      className: (0, m.$)({ [tG().item_active]: ei }),
                                      'data-test-id': y.e8.player.VIBE_CONTEXT_MENU_SYNC_LYRICS_ITEM,
                                      children: (0, _.jsx)(M.A, { id: 'interface-actions.open-lyrics' }),
                                  }),
                              !c.isGenerativeContext && !u.isAdvertShown && (0, _.jsx)(tq, { onCloseMenu: E }),
                              (0, _.jsx)(tk.Dr, {
                                  onClick: L,
                                  icon: (0, _.jsx)(Q.t, { variant: 'settings', size: 'xxs' }),
                                  'data-test-id': y.e8.player.VIBE_CONTEXT_MENU_AUDIO_QUALITY_ITEM,
                                  children: (0, _.jsx)(M.A, { id: 'player-actions.audio-quality' }),
                              }),
                              eA,
                          ],
                      });
            });
            var tJ = i(11689),
                tZ = i(41994),
                t0 = i(54152),
                t1 = i(97361),
                t2 = i(7147),
                t8 = i.n(t2),
                t5 = i(54965),
                t4 = i(90224),
                t9 = (e) => {
                    ((e.style.wordBreak = 'keep-all'),
                        (e.style.overflowWrap = 'normal'),
                        (e.style.maxHeight = 'none'),
                        (e.style.height = 'auto'),
                        (e.style.overflow = 'visible'),
                        Array.from(e.children).forEach((e) => {
                            e instanceof HTMLElement && t9(e);
                        }));
                },
                t6 = (e, t, i, a, n, r) => {
                    (e.style.setProperty('--dynamic-font-size', `${a}px`), e.style.setProperty('--dynamic-line-height', String(n)));
                    let s = 'number' == typeof r ? e.scrollHeight <= Math.min(r * a * n, i) + 1 : e.scrollHeight <= i + 1,
                        o = e.scrollWidth <= t + 1;
                    return s && o;
                },
                t7 = (e) => {
                    let { container: t, containerWidth: i, containerHeight: a, minFontSize: n, maxFontSize: r, lineHeight: s, maxLines: o, styleVariants: l } = e,
                        d = ((e, t, i) => {
                            let a = e.cloneNode(!0);
                            return (
                                (a.style.cssText = `
        position: absolute !important;
        visibility: hidden !important;
        pointer-events: none !important;
        width: ${t}px !important;
    `),
                                t9(a),
                                a.style.setProperty('--dynamic-line-height', String(i)),
                                document.body.appendChild(a),
                                a
                            );
                        })(t, i, s);
                    try {
                        if (l?.length) {
                            let e = [...l].sort((e, t) => t.fontSize - e.fontSize),
                                t = e[e.length - 1] ?? { fontSize: n, lineHeight: s };
                            for (let t of e) if (t6(d, i, a, t.fontSize, t.lineHeight, o)) return { ...t, fits: !0 };
                            return { ...t, fits: !1 };
                        }
                        let e = n,
                            t = r,
                            c = null;
                        for (; e <= t;) {
                            let n = Math.floor((e + t) / 2);
                            t6(d, i, a, n, s, o) ? ((c = n), (e = n + 1)) : (t = n - 1);
                        }
                        return null === c ? { fontSize: n, lineHeight: s, fits: !1 } : { fontSize: Math.max(n, c - 1), lineHeight: s, fits: !0 };
                    } finally {
                        d.remove();
                    }
                },
                t3 = (e, t, i) => {
                    let { minFontSize: a, maxFontSize: n, lineHeight: r, maxLines: s, fallbackMaxLines: o, styleVariants: l } = t;
                    (0, v.useLayoutEffect)(() => {
                        if (null === e) return;
                        e.style.setProperty('--dynamic-line-height', String(r));
                        let t = () => {
                                let t = e.clientWidth,
                                    d = e.clientHeight,
                                    c = e.childNodes.length > 0;
                                if (0 === t || 0 === d || !c) return;
                                let {
                                    maxLines: u,
                                    fontSize: _,
                                    lineHeight: m,
                                } = ((e) => {
                                    let { fallbackMaxLines: t, maxLines: i } = e,
                                        a = t7({ ...e, maxLines: i });
                                    if (void 0 === t || a.fits) return { maxLines: i, fontSize: a.fontSize, lineHeight: a.lineHeight };
                                    let n = t7({ ...e, maxLines: t });
                                    return { maxLines: t, fontSize: n.fontSize, lineHeight: n.lineHeight };
                                })({
                                    container: e,
                                    containerWidth: t,
                                    containerHeight: d,
                                    minFontSize: a,
                                    maxFontSize: n,
                                    lineHeight: r,
                                    maxLines: s,
                                    fallbackMaxLines: o,
                                    styleVariants: l,
                                });
                                (i?.(u), e.style.setProperty('--dynamic-font-size', `${_}px`), e.style.setProperty('--dynamic-line-height', String(m)));
                            },
                            d = new ResizeObserver(t),
                            c = new MutationObserver(t);
                        return (
                            d.observe(e),
                            c.observe(e, { childList: !0, characterData: !0, subtree: !0 }),
                            document.fonts.ready.then(t),
                            t(),
                            () => {
                                (d.disconnect(), c.disconnect());
                            }
                        );
                    }, [e, i, o, r, n, s, a, l]);
                },
                ie = i(12540),
                it = i(69477),
                ii = {
                    root: '_root_1tb09_1',
                    marquee: '_marquee_1tb09_7',
                    content: '_content_1tb09_11',
                    content_static: '_content_static_1tb09_16',
                    measure: '_measure_1tb09_22',
                },
                ia = null != (r = it.default) ? r : it,
                ir = (e) => {
                    let {
                            children: t,
                            className: i,
                            contentClassName: a,
                            scrollingClassName: n,
                            speed: r = 50,
                            delay: s = 0,
                            pauseOnHover: o = !0,
                            pauseOnClick: l = !1,
                            loop: d = 0,
                            direction: c = 'left',
                            autoFill: u = !1,
                            gradient: m = !1,
                            gradientColor: p,
                            gradientWidth: b,
                            gap: h = 12,
                            ...x
                        } = e,
                        g = (0, v.useRef)(null),
                        A = (0, v.useRef)(null),
                        [C, y] = (0, v.useState)(!1),
                        [f, j] = (0, v.useState)(!1);
                    ((0, v.useEffect)(() => {
                        let e = window.matchMedia('(prefers-reduced-motion: reduce)'),
                            t = () => {
                                j(e.matches);
                            };
                        return (
                            t(),
                            e.addEventListener('change', t),
                            () => {
                                e.removeEventListener('change', t);
                            }
                        );
                    }, []),
                        (0, v.useEffect)(() => {
                            let e = g.current,
                                t = A.current;
                            if (null === e || null === t) return;
                            let i = () => {
                                let i = e.clientWidth,
                                    a = t.scrollWidth;
                                y(0 !== i && 0 !== a && a > i);
                            };
                            if ((i(), typeof ResizeObserver > 'u')) return;
                            let a = new ResizeObserver(i);
                            return (
                                a.observe(e),
                                a.observe(t),
                                () => {
                                    a.disconnect();
                                }
                            );
                        }, []));
                    let N = C && !f,
                        k = N && void 0 !== h ? { marginInlineEnd: ''.concat(h, 'px') } : void 0,
                        w = (0, T.L)(() =>
                            N
                                ? (0, _.jsx)(ia, {
                                      className: ii.marquee,
                                      play: N,
                                      speed: r,
                                      delay: s / 1e3,
                                      loop: d,
                                      direction: c,
                                      autoFill: u,
                                      pauseOnHover: o,
                                      pauseOnClick: l,
                                      gradient: m,
                                      gradientColor: p,
                                      gradientWidth: b,
                                      children: (0, _.jsx)('div', { className: (0, ie.t)(ii.content, a), style: k, children: t }),
                                  })
                                : (0, _.jsx)('div', { className: (0, ie.t)(ii.content, ii.content_static, a), style: k, children: t }),
                        );
                    return (0, _.jsxs)('div', {
                        ref: g,
                        className: (0, ie.t)(ii.root, i, N && n),
                        ...x,
                        children: [(0, _.jsx)('div', { ref: A, className: (0, ie.t)(ii.measure, ii.content, a), 'aria-hidden': !0, children: t }), w],
                    });
                },
                is = i(50681),
                io = i.n(is);
            let il = (0, p.PA)((e) => {
                let { children: t, className: i } = e,
                    { experiments: a } = (0, X.g)(),
                    [n, r] = (0, N.d)(),
                    s = a.checkExperiment($.z.WebNextMainPlayerTitle, 'on');
                return (t3(n, ty.$l), s)
                    ? (0, _.jsx)('div', {
                          ref: r,
                          className: i,
                          'data-test-id': y.e8.player.VIBE_PLAYERBAR_TRACK_NAME,
                          children: (0, _.jsx)(E.t, {
                              variant: 'span',
                              className: (0, m.$)(io().trackNameText, io().trackNameText_multiline),
                              lineClamp: 3,
                              children: t,
                          }),
                      })
                    : (0, _.jsx)(ir, {
                          className: i,
                          scrollingClassName: io().scrollingTrackName,
                          contentClassName: io().trackNameText,
                          pauseOnHover: !1,
                          speed: 35,
                          gap: 32,
                          'data-test-id': y.e8.player.VIBE_PLAYERBAR_TRACK_NAME,
                          children: t,
                      });
            });
            var id = i(79396),
                ic = i.n(id);
            let iu = (0, p.PA)((e) => {
                var t, i;
                let {
                        progress: a,
                        isChangingTimecode: n,
                        shouldShowArtists: r,
                        shouldKeepMobileSpacingOnPause: s,
                        onMouseEnter: o,
                        onMouseLeave: l,
                        children: d,
                        slider: c,
                        overlay: u,
                        tooltip: p,
                        isOverlayVisible: v = !1,
                        ref: b,
                        centerDataTestId: h,
                        'data-test-id': x,
                    } = e,
                    { experiments: g, sonataState: A } = (0, X.g)(),
                    C = A.entityMeta,
                    y = {
                        '--track-progress': ''.concat(a, '%'),
                        '--progress-transition-duration': n
                            ? '0s'
                            : ((e) => {
                                  if ('default' !== e && void 0 !== e) return 'on1' === e ? '150ms' : '0ms';
                              })(null == (t = g.getExperiment($.z.WebNextMainPlayerAnimation)) ? void 0 : t.group),
                        '--progress-transition': n ? 'none' : void 0,
                    };
                return (0, _.jsxs)('div', {
                    ref: b,
                    className: ic().root,
                    style: y,
                    'data-test-id': x,
                    children: [
                        (0, _.jsxs)('div', {
                            className: (0, m.$)(ic().center, {
                                [ic().center_withExplicitMark]: null == C ? void 0 : C.explicitDisclaimer,
                                [ic().center_withoutExplicitMark]: !(null == C ? void 0 : C.explicitDisclaimer),
                                [ic().center_spacious]: !s,
                                [ic().center_playing]: A.isPlaying,
                                [ic().center_withTimecode]: v,
                                [ic().center_active]: !A.isGenerativeContext,
                            }),
                            onMouseEnter: o,
                            onMouseLeave: l,
                            'data-test-id': h,
                            children: [
                                (0, _.jsx)(
                                    il,
                                    { className: ic().trackName, children: d },
                                    ''.concat(null != (i = null == C ? void 0 : C.idWithContext) ? i : 'default', '-').concat(r),
                                ),
                                (null == C ? void 0 : C.explicitDisclaimer) &&
                                    (0, _.jsx)(t4.N, {
                                        containerClassName: ic().explicitMarkContainer,
                                        getDescriptionTexts: C.getDescriptionTexts,
                                        size: 'xxxs',
                                        variant: C.explicitDisclaimer,
                                        className: ic().explicitMark,
                                        trackId: C.id,
                                    }),
                                u,
                                !A.isGenerativeContext && c,
                            ],
                        }),
                        p,
                    ],
                });
            });
            var i_ = i(55842),
                im = i.n(i_);
            let ip = (0, p.PA)((e) => {
                let { position: t, duration: i, isVisible: a, children: n, ...r } = e,
                    { sonataState: s } = (0, X.g)(),
                    o = !!i && !s.isGenerativeContext && a,
                    l = (0, t5.E)(Math.round(t), Math.round(i)),
                    d = (0, t5.E)(Math.round(i), Math.round(i)),
                    c = (0, T.L)(() =>
                        s.isGenerativeContext
                            ? null
                            : (0, _.jsx)('span', {
                                  className: (0, m.$)(im().timecode, { [im().timecode_visible]: o }),
                                  'aria-hidden': !0,
                                  'data-test-id': y.e8.player.VIBE_PLAYERBAR_TIMECODE,
                                  children: ''.concat(l, ' / ').concat(d),
                              }),
                    );
                return (0, _.jsx)(iu, { ...r, isOverlayVisible: o, centerDataTestId: y.e8.player.VIBE_PLAYERBAR_TIMECODE_SLIDER, overlay: c, children: n });
            });
            var iv = i(27723),
                ib = i(761),
                ih = i(22696),
                ix = i.n(ih);
            let ig = (0, p.PA)((e) => {
                    let { position: t, duration: i, progress: a, isVisible: n, children: r, ...s } = e,
                        { sonataState: o } = (0, X.g)(),
                        { ref: l, width: d } = (0, ib.i)(),
                        c = !!(o.entityMeta && i) && !o.isGenerativeContext,
                        u = (0, T.L)(() =>
                            c
                                ? (0, _.jsx)(iv.u, {
                                      progress: a,
                                      position: t,
                                      duration: i,
                                      progressElementWidth: d,
                                      className: (0, m.$)(ix().timecode, { [ix().timecode_visible]: n }),
                                      'data-test-id': y.e8.player.VIBE_PLAYERBAR_TIMECODE,
                                  })
                                : null,
                        );
                    return (0, _.jsx)(iu, { ...s, ref: l, progress: a, tooltip: u, 'data-test-id': y.e8.player.VIBE_PLAYERBAR_TIMECODE_SLIDER, children: r });
                }),
                iA = (0, p.PA)((e) => {
                    var t, i;
                    let { shouldShowArtists: a, shouldShowArtistsWithTrackTitle: n, shouldKeepMobileSpacingOnPause: r } = e,
                        {
                            experiments: s,
                            sonataState: o,
                            advert: l,
                            settings: { isMobile: d },
                        } = (0, X.g)(),
                        { formatMessage: c } = (0, b.A)(),
                        u = (0, t_.e)(),
                        p = o.entityMeta,
                        h = null != (t = o.position) ? t : 0,
                        x = null != (i = o.duration) ? i : 0,
                        [g, A] = (0, v.useState)(null),
                        C = (0, v.useRef)(!1),
                        { state: f, toggleTrue: N, toggleFalse: k } = (0, eo.e)(!1),
                        w = C.current && null != g ? g : h,
                        P = x > 0 ? (Math.min(w, x) / x) * 100 : 0,
                        I = (0, t1.P)(w),
                        E = (0, t1.P)(x),
                        S = (0, v.useMemo)(
                            () =>
                                (0, tJ.A)(() => {
                                    k();
                                }, 1e3),
                            [k],
                        ),
                        B = (0, j.c)((e, t) => {
                            l.isAdvertShown || ((C.current = !t), d && (N(), S.cancel(), S()), t ? null == u || u.setProgress(e) : A(e));
                        }),
                        M = (0, T.L)(() => {
                            if (o.isGenerativeContext)
                                return (null == p ? void 0 : p.title)
                                    ? (0, _.jsxs)(_.Fragment, {
                                          children: [
                                              (0, _.jsx)('span', {
                                                  className: t8().generativeIcon,
                                                  children: (0, _.jsx)(Q.t, {
                                                      size: 'xs',
                                                      variant: 'infinity',
                                                      'data-test-id': y.e8.player.VIBE_PLAYERBAR_NEUROMUSIC_ICON,
                                                  }),
                                              }),
                                              (0, _.jsx)('span', { className: t8().generativeTitle, children: p.title }),
                                          ],
                                      })
                                    : (0, _.jsx)(Q.t, { size: 'xs', variant: 'infinity', 'data-test-id': y.e8.player.VIBE_PLAYERBAR_NEUROMUSIC_ICON });
                            let e = [],
                                t = [];
                            return (
                                p && (e.push((0, t0.X)(p.artists)), e.push('—')),
                                (null == p ? void 0 : p.title) && t.push(p.title),
                                !(null == p ? void 0 : p.isRemoved) && (null == p ? void 0 : p.version) && t.push('('.concat(p.version, ')')),
                                (0, _.jsxs)(_.Fragment, {
                                    children: [
                                        e.length > 0 &&
                                            (a || n) &&
                                            (0, _.jsx)('span', {
                                                className: (0, m.$)(t8().artists, { [t8().artists_hidden]: !a, [t8().artists_visibleOnCompact]: n }),
                                                children: e.join(' '),
                                            }),
                                        t.join(' '),
                                    ],
                                })
                            );
                        }),
                        R = (0, _.jsx)(tZ.A, {
                            className: t8().slider,
                            'aria-label': c({ id: 'player-actions.timecode-control' }),
                            'aria-valuetext': ''.concat(I, ' / ').concat(E),
                            disabled: !p || l.isAdvertShown,
                            onChange: B,
                            onFocus: N,
                            onBlur: k,
                            maxValue: Math.round(x),
                            mode: 'deferred',
                            value: Math.round(w),
                            showThumbVariant: 'never',
                            trackSize: 's',
                            thumbSize: 's',
                        }),
                        O = s.checkExperiment($.z.WebNextPlayerTimecodeTooltip, 'on') ? ig : ip;
                    return (0, _.jsx)(O, {
                        position: w,
                        duration: x,
                        progress: P,
                        isVisible: f,
                        isChangingTimecode: C.current,
                        shouldShowArtists: a,
                        shouldKeepMobileSpacingOnPause: r,
                        onMouseEnter: N,
                        onMouseLeave: k,
                        slider: R,
                        children: M,
                    });
                });
            var iC = i(19376),
                iy = i(12670),
                ij = i(95147),
                iN = i.n(ij);
            // for PulseSync: BEGIN Yandex Station device picker and live wave-setting subscription
            const pulseSyncNormalizeStationText = (e) =>
                    String(e ?? '')
                        .trim()
                        .toLowerCase()
                        .replace(/\s+/g, ' '),
                pulseSyncStationNamesMatch = (e, t) => {
                    const a = pulseSyncNormalizeStationText(e),
                        i = pulseSyncNormalizeStationText(t);
                    return !!a && !!i && (a.includes(i) || i.includes(a));
                },
                pulseSyncFindLocalStation = (e, t, a) => {
                    const i = pulseSyncNormalizeStationText(e?.configuration?.glagolDeviceId);
                    if (i) {
                        const e = t.find((e) => !a.has(e) && pulseSyncNormalizeStationText(e?.deviceId) === i);
                        if (e) return e;
                    }
                    const n = pulseSyncNormalizeStationText(e?.configuration?.platform);
                    return n
                        ? (t.find((t) => !a.has(t) && pulseSyncNormalizeStationText(t?.platform) === n && pulseSyncStationNamesMatch(e?.name, t?.name ?? t?.instanceName)) ??
                              null)
                        : null;
                },
                pulseSyncBuildCastDeviceRows = (e = [], t = []) => {
                    const a = new Set();
                    return e.map((e) => {
                        const i = pulseSyncFindLocalStation(e, t, a);
                        return (
                            i && a.add(i),
                            {
                                accountSpeaker: e,
                                localSpeaker: i ?? void 0,
                                canUseLocal: !!i,
                            }
                        );
                    });
                },
                pulseSyncGetCastDevicePlatform = (e) =>
                    pulseSyncNormalizeStationText(
                        e?.accountSpeaker?.configuration?.platform ??
                            e?.accountSpeaker?.configuration?.quasarInfo?.platform ??
                            e?.localSpeaker?.platform ??
                            e?.localSpeaker?.txt?.platform,
                    ),
                pulseSyncGetCastDeviceIconKind = (e) => {
                    if (e?.isThisDevice) return 'computer';
                    const t = pulseSyncGetCastDevicePlatform(e);
                    const a = {
                        yandexstation: 'station',
                        yandexstation_2: 'station',
                        yandexmidi: 'station2',
                        yandexmini: 'mini',
                        yandexmini_2: 'mini',
                        yandexmicro: 'mini',
                        yandexmodule: 'module',
                        yandexmodule_2: 'module',
                        yandex_tv: 'tv',
                        saturn: 'chiron',
                        cucumber: 'cucumber',
                        bergamot: 'mini',
                        plum: 'mini',
                        orion: 'station',
                        monet: 'tv',
                        magritte: 'tv',
                        goya: 'tv',
                    };
                    if (a[t]) return a[t];
                    if (/computer|desktop|windows|win32|darwin|mac|linux|electron/.test(t)) return 'computer';
                    if (/chiron/.test(t)) return 'chiron';
                    if (/cucumber/.test(t)) return 'cucumber';
                    if (/mini/.test(t)) return 'mini';
                    if (/station[_-]?2|station2|yandexstation[_-]?2|yandex_station[_-]?2/.test(t)) return 'station2';
                    return 'station';
                },
                pulseSyncCastDeviceIconPath = {
                    computer:
                        'm14.6,5c1.1024,0 2.01,-0.0016 2.7373,0.0772 0.7461,0.0808 1.4215,0.2556 2.0147,0.6865 0.3394,0.2466 0.6381,0.5453 0.8847,0.8848 0.431,0.5931 0.6057,1.2686 0.6866,2.0146 0.0787,0.7273 0.0771,1.6349 0.0771,2.7373v0.1992c0,1.1024 0.0016,2.01 -0.0771,2.7373 -0.0809,0.7461 -0.2556,1.4215 -0.6866,2.0147 -0.1727,0.2377 -0.3718,0.4545 -0.5918,0.6484h3.3555v2h-22v-2h3.3555c-0.2199,-0.1939 -0.419,-0.4107 -0.5918,-0.6484 -0.4309,-0.5932 -0.6057,-1.2686 -0.6865,-2.0147 -0.0787,-0.7273 -0.0772,-1.6349 -0.0772,-2.7373v-0.1992c0,-1.1024 -0.0016,-2.01 0.0772,-2.7373 0.0808,-0.7461 0.2556,-1.4215 0.6865,-2.0146 0.2466,-0.3394 0.5453,-0.6381 0.8848,-0.8848 0.5932,-0.4309 1.2686,-0.6057 2.0146,-0.6865 0.7273,-0.0787 1.6349,-0.0772 2.7373,-0.0772h5.1992zM9.4008,7c-1.1472,0 -1.9278,0.001 -2.5225,0.0654 -0.5758,0.0624 -0.8583,0.1744 -1.0537,0.3164 -0.1697,0.1233 -0.3191,0.2727 -0.4424,0.4424 -0.142,0.1954 -0.254,0.4779 -0.3164,1.0537 -0.0644,0.5946 -0.0654,1.3754 -0.0654,2.5225v0.1992c0,1.1471 0.001,1.9278 0.0654,2.5225 0.0624,0.5758 0.1744,0.8583 0.3164,1.0537 0.1233,0.1697 0.2727,0.3191 0.4424,0.4424 0.1954,0.1419 0.4779,0.254 1.0537,0.3164 0.5947,0.0644 1.3753,0.0654 2.5225,0.0654h5.1992c1.1472,0 1.9278,-0.001 2.5225,-0.0654 0.5758,-0.0624 0.8583,-0.1745 1.0537,-0.3164 0.1697,-0.1234 0.3191,-0.2727 0.4424,-0.4424 0.1419,-0.1954 0.254,-0.4779 0.3164,-1.0537 0.0644,-0.5947 0.0654,-1.3754 0.0654,-2.5225v-0.1992c0,-1.1471 -0.001,-1.9278 -0.0654,-2.5225 -0.0624,-0.5758 -0.1745,-0.8583 -0.3164,-1.0537 -0.1233,-0.1697 -0.2727,-0.3191 -0.4424,-0.4424 -0.1954,-0.142 -0.4779,-0.254 -1.0537,-0.3164 -0.5947,-0.0644 -1.3753,-0.0654 -2.5225,-0.0654h-5.1992z',
                    module: 'M15.16 3.75L1 11.3l7.84 4.25L23 8l-7.84-4.25zM1 12.95v3.3l7.84 4.25L23 12.95v-3.3L8.84 17.2l-2.6-1.41V17L3.44 15.5v-1.22L1 12.95z',
                    tv: 'M19.6 6.4v7.2H4.4V6.4h15.2zM2 4h2.4h15.2H22v2.4v7.2V16h-2.4H4.4H2v-2.4v-7.2V4zm5 16.2h10v-2.4H7v2.4z',
                    hub: 'M12 5.13l6.6 4.4v9.07h-4.35v-6.1h-4.5v6.1H5.4V9.53l6.6-4.4zM9.75 21H5.4H3v-2.4V8.25l9-6l9 6V18.6V21h-2.4h-4.35h-4.5z',
                    station:
                        'm16.454,3.4996c0,1.23 -1.9942,2.2271 -4.4542,2.2271 -2.46,0 -4.4542,-0.9971 -4.4542,-2.2271s1.9942,-2.2271 4.4542,-2.2271c2.46,0 4.4542,0.9971 4.4542,2.2271zM18.7659,18.3616c0.2514,-0.4236 0.2331,-1.0072 0.2331,-2.236v-10.066c0,-0.1388 -0.0361,-0.2752 -0.1048,-0.3958s-0.1675,-0.2213 -0.2868,-0.2921c-0.1194,-0.0708 -0.2551,-0.1094 -0.3939,-0.112 -0.1387,-0.0025 -0.2758,0.0311 -0.3976,0.0975l-0.0704,0.0384c-3.0073,1.6403 -4.3768,2.4605 -5.7462,2.4605 -1.3695,0 -2.739,-0.8202 -5.7463,-2.4605l-0.0704,-0.0384c-0.1218,-0.0665 -0.2589,-0.1001 -0.3976,-0.0975 -0.1388,0.0025 -0.2745,0.0411 -0.3938,0.112 -0.1193,0.0708 -0.2182,0.1715 -0.2869,0.2921 -0.0687,0.1206 -0.1048,0.257 -0.1048,0.3958v10.066c0,1.229 -0.0183,1.8126 0.2331,2.2361 0.2514,0.4235 0.7725,0.6869 1.8514,1.2754 2.5725,1.4032 3.7439,2.1048 4.9153,2.1047 1.1712,0 2.3425,-0.7015 4.9142,-2.1043 1.0795,-0.5888 1.6008,-0.8523 1.8523,-1.2759z',
                    station2:
                        'm8.4897,3.8078c-0.4164,0.1864 -0.7401,0.3313 -0.9898,0.4862 -0.5817,0.3609 -0.0566,0.6464 0.2313,0.7626 3.6409,1.4686 5.111,2.0123 6.4594,1.7962 0.7603,-0.1218 1.4819,-0.4853 2.5322,-1.0608 0.6573,-0.3602 0.9884,-0.5985 0.1269,-1.0421 -0.312,-0.1607 -0.7566,-0.3262 -1.3895,-0.5574 -4.3376,-1.5844 -4.807,-1.3701 -6.4444,-0.6224 -0.1744,0.0796 -0.3623,0.1644 -0.5261,0.2377h-0zM16.7201,20.8098c1.8489,-0.8276 2.2799,-1.0205 2.2799,-3.2928v-10.022c0,-0.1382 -0.0473,-0.274 -0.1373,-0.3941s-0.2195,-0.2203 -0.3759,-0.2908c-0.1564,-0.0705 -0.3343,-0.1089 -0.5161,-0.1115 -0.1819,-0.0025 -0.3614,0.031 -0.5211,0.0971l-0.0923,0.0382c-1.502,0.842 -2.3794,1.3667 -3.3171,1.5181 -1.4591,0.2356 -3.0642,-0.433 -7.3956,-2.2173l-0.0923,-0.0382c-0.1597,-0.0662 -0.3392,-0.0996 -0.5211,-0.0971 -0.1819,0.0025 -0.3597,0.0409 -0.5161,0.1115 -0.1564,0.0705 -0.2859,0.1708 -0.3759,0.2909 -0.09,0.1201 -0.1373,0.2559 -0.1373,0.3941v10.022c0,0.1362 -0.0005,0.2648 -0.001,0.3863 -0.0085,2.0629 -0.0087,2.1084 2.7328,3.1098 5.5921,2.0427 6.1973,1.7663 8.3082,0.8024 0.0732,-0.0334 0.1483,-0.0677 0.2254,-0.1027 0.1597,-0.0725 0.3105,-0.14 0.4529,-0.2038z',
                    chiron: 'm8.4,3h-0.0557c-1.0775,-0 -1.9665,-0 -2.6817,0.0774 -0.7461,0.0808 -1.4206,0.2555 -2.0138,0.6865 -0.3396,0.2467 -0.6382,0.5454 -0.8849,0.8849 -0.431,0.5932 -0.6057,1.2677 -0.6865,2.0138 -0.0775,0.7151 -0.0775,1.6041 -0.0774,2.6817v1.3114c-0,1.0775 -0,1.9665 0.0774,2.6817 0.0808,0.7461 0.2555,1.4206 0.6865,2.0137 0.2467,0.3396 0.5454,0.6383 0.8849,0.885 0.4135,0.3004 0.8665,0.4763 1.3557,0.5826 0.0183,1.4667 0.1098,2.3134 0.5684,2.9447 0.185,0.2546 0.409,0.4786 0.6637,0.6637 0.7886,0.5729 1.9135,0.5729 4.1634,0.5729h3.2c2.2498,0 3.3748,0 4.1634,-0.5729 0.2546,-0.1851 0.4786,-0.4091 0.6637,-0.6637 0.4586,-0.6313 0.5501,-1.478 0.5683,-2.9447 0.4893,-0.1063 0.9423,-0.2822 1.3557,-0.5826 0.3396,-0.2467 0.6383,-0.5454 0.885,-0.885 0.4309,-0.5931 0.6056,-1.2676 0.6865,-2.0137 0.0774,-0.7152 0.0774,-1.6042 0.0774,-2.6817v-1.3114c0,-1.0775 0,-1.9665 -0.0774,-2.6817 -0.0809,-0.7461 -0.2556,-1.4206 -0.6865,-2.0138 -0.2467,-0.3396 -0.5454,-0.6382 -0.885,-0.8849 -0.5931,-0.431 -1.2676,-0.6057 -2.0137,-0.6865 -0.7152,-0.0775 -1.6042,-0.0775 -2.6817,-0.0774h-7.2557zM15.665,15c1.1118,-0.0001 1.8736,-0.0026 2.4569,-0.0658 0.576,-0.0624 0.8583,-0.1742 1.0537,-0.3162 0.1698,-0.1233 0.3191,-0.2726 0.4424,-0.4424 0.142,-0.1954 0.2538,-0.4777 0.3162,-1.0537 0.0644,-0.5946 0.0658,-1.3747 0.0658,-2.5219v-1.2c0,-1.1472 -0.0014,-1.9273 -0.0658,-2.5219 -0.0624,-0.576 -0.1742,-0.8582 -0.3162,-1.0536 -0.1233,-0.1698 -0.2726,-0.3191 -0.4424,-0.4425 -0.1954,-0.142 -0.4777,-0.2538 -1.0537,-0.3162 -0.5946,-0.0644 -1.3747,-0.0658 -2.5219,-0.0658h-7.2c-1.1472,0 -1.9273,0.0014 -2.5219,0.0658 -0.576,0.0624 -0.8582,0.1742 -1.0536,0.3162 -0.1698,0.1234 -0.3191,0.2727 -0.4425,0.4425 -0.142,0.1954 -0.2538,0.4777 -0.3162,1.0536 -0.0644,0.5947 -0.0658,1.3747 -0.0658,2.5219v1.2c0,1.1472 0.0014,1.9273 0.0658,2.5219 0.0624,0.576 0.1742,0.8583 0.3162,1.0537 0.1234,0.1698 0.2727,0.3191 0.4425,0.4424 0.1954,0.142 0.4777,0.2538 1.0536,0.3162 0.5834,0.0632 1.3452,0.0657 2.457,0.0658h7.33z',
                    cucumber:
                        'm8.2522,6.6265 l2.4062,1.2031c0.8445,0.4223 1.8387,0.4223 2.6832,0l2.4062,-1.2031c0.5159,-0.258 0.5159,-0.9942 0,-1.2522l-2.4062,-1.2031c-0.8445,-0.4223 -1.8387,-0.4223 -2.6832,0l-2.4062,1.2031c-0.5159,0.258 -0.5159,0.9942 0,1.2522zM12,10.2496c-1.4143,0 -3.3087,-0.7801 -5.6832,-2.3403 -0.1386,-0.0911 -0.3009,-0.1396 -0.4668,-0.1396 -0.4694,0 -0.85,0.3806 -0.85,0.85v6.6321c0,0.8018 0.3845,1.5549 1.0339,2.025 2.5073,1.8153 4.4961,2.7229 5.9661,2.7229s3.4587,-0.9076 5.9661,-2.7229c0.6494,-0.4701 1.0339,-1.2232 1.0339,-2.025v-6.632c0,-0.1659 -0.0485,-0.3282 -0.1396,-0.4668 -0.2578,-0.3923 -0.7849,-0.5014 -1.1772,-0.2436 -2.3745,1.5602 -4.2689,2.3403 -5.6832,2.3403z',
                    mini: 'm17.939,8.0749c0,1.64 -2.659,2.9695 -5.939,2.9695 -3.2799,0 -5.9389,-1.3295 -5.9389,-2.9695s2.6589,-2.9695 5.9389,-2.9695c3.28,0 5.939,1.3295 5.939,2.9695zM19.8807,11.0635c0.0781,0.1264 0.1194,0.272 0.1194,0.4206v4.3451c0,2.2093 -3.5817,4 -7.9999,4 -4.4183,0 -8.0001,-1.7908 -8.0001,-4v-4.3451c-0.0002,-0.1486 0.0411,-0.2944 0.1191,-0.4208 0.0781,-0.1265 0.1898,-0.2287 0.3227,-0.2952s0.2817,-0.0946 0.4298,-0.0813c0.148,0.0134 0.2894,0.0678 0.4082,0.1571 2.005,1.2692 4.3492,1.8975 6.7203,1.8011 2.371,0.0964 4.7151,-0.5319 6.7201,-1.8011 0.1189,-0.0891 0.2602,-0.1433 0.4081,-0.1566 0.148,-0.0133 0.2967,0.0148 0.4296,0.0813 0.1329,0.0664 0.2446,0.1686 0.3227,0.2949z',
                },
                pulseSyncRenderCastDeviceIcon = (e, t = '') =>
                    (0, _.jsx)('span', {
                        className: 'PulseSync_castPopoverItemIcon'.concat(t ? ' '.concat(t) : ''),
                        'aria-hidden': !0,
                        children: (0, _.jsx)('svg', {
                            width: '32',
                            height: '32',
                            viewBox: '0 0 24 24',
                            fill: 'none',
                            xmlns: 'http://www.w3.org/2000/svg',
                            children: (0, _.jsx)('path', {
                                d: pulseSyncCastDeviceIconPath[pulseSyncGetCastDeviceIconKind(e)] ?? pulseSyncCastDeviceIconPath.station,
                                fill: 'currentColor',
                                fillRule: 'evenodd',
                                clipRule: 'evenodd',
                            }),
                        }),
                    }),
                pulseSyncGetActiveCastDeviceRow = (e, t) => (t ? e.find((e) => !e.isThisDevice && e.accountSpeaker?.id === t) : null),
                pulseSyncSelectYandexStationSpeaker = (e) =>
                    window.pulseSyncYandexStationCast?.activate
                        ? window.pulseSyncYandexStationCast.activate(e)
                        : window.musicDesktop?.pulsesync?.station?.selectSpeaker?.(e),
                pulseSyncIsYandexStationCastEnabled = () => {
                    try {
                        return window.__pulseSyncYandexStationCastEnabled ?? window.ENABLE_YANDEX_STATION_CAST?.() ?? !0;
                    } catch (e) {
                        return !0;
                    }
                },
                pulseSyncApplyYandexStationState = (e, t) => {
                    const a = Array.isArray(e?.accountSpeakers) ? e.accountSpeakers : [],
                        i = Array.isArray(e?.localSpeakers) ? e.localSpeakers : [];
                    t.setActiveSpeakerId(e?.activeSpeaker?.accountSpeaker?.id ?? window.pulseSyncYandexStationCast?.activeSpeakerId ?? null);
                    t.setDeviceRows([
                        {
                            isThisDevice: !0,
                        },
                        ...pulseSyncBuildCastDeviceRows(a, i),
                    ]);
                    t.setDevicesLoaded(Boolean(e?.firstFlowCompleted));
                    t.setDevicesLoading(Boolean(e?.refreshing));
                },
                pulseSyncGetCastPopoverShift = (e) => {
                    const t = e?.getBoundingClientRect?.();
                    if (!t) return 0;
                    const a = 320,
                        i = 12,
                        n = window.innerWidth || document.documentElement?.clientWidth || a,
                        r = t.left + t.width / 2,
                        l = r - a / 2,
                        s = r + a / 2;
                    if (l < i) return i - l;
                    if (s > n - i) return n - i - s;
                    return 0;
                },
                pulseSyncWaveCastControl = (0, p.PA)((e) => {
                    let { buttonClassName: castButtonClassName } = e,
                        { formatMessage: castFormatMessage } = (0, b.A)(),
                        [castPopoverOpen, setCastPopoverOpen] = (0, v.useState)(!1),
                        [castPopoverMounted, setCastPopoverMounted] = (0, v.useState)(!1),
                        [castPopoverShift, setCastPopoverShift] = (0, v.useState)(0),
                        [castDeviceRows, setCastDeviceRows] = (0, v.useState)([]),
                        [castActiveSpeakerId, setCastActiveSpeakerId] = (0, v.useState)(window.pulseSyncYandexStationCast?.activeSpeakerId ?? null),
                        [castConnectingSpeakerId, setCastConnectingSpeakerId] = (0, v.useState)(null),
                        [castConnectionErrorSpeakerId, setCastConnectionErrorSpeakerId] = (0, v.useState)(null),
                        [castDevicesLoading, setCastDevicesLoading] = (0, v.useState)(!1),
                        [castDevicesLoaded, setCastDevicesLoaded] = (0, v.useState)(!1),
                        [castHoveredDeviceKey, setCastHoveredDeviceKey] = (0, v.useState)(null),
                        castSelectionRef = (0, v.useRef)(0),
                        castRootRef = (0, v.useRef)(null),
                        castCloseTimerRef = (0, v.useRef)(null),
                        castFrameRef = (0, v.useRef)(null),
                        closeCastPopover = (0, v.useCallback)(() => {
                            cancelAnimationFrame(castFrameRef.current);
                            setCastPopoverOpen(!1);
                            clearTimeout(castCloseTimerRef.current);
                            castCloseTimerRef.current = setTimeout(() => {
                                setCastPopoverMounted(!1);
                                setCastHoveredDeviceKey(null);
                            }, 160);
                        }, []),
                        recalcCastPopoverShift = (0, v.useCallback)(() => {
                            setCastPopoverShift(pulseSyncGetCastPopoverShift(castRootRef.current));
                        }, []),
                        openCastPopover = (0, v.useCallback)(() => {
                            clearTimeout(castCloseTimerRef.current);
                            setCastPopoverMounted(!0);
                            cancelAnimationFrame(castFrameRef.current);
                            castFrameRef.current = requestAnimationFrame(() => {
                                if (!castRootRef.current || !pulseSyncIsYandexStationCastEnabled()) return;
                                recalcCastPopoverShift();
                                setCastPopoverOpen(!0);
                            });
                        }, [recalcCastPopoverShift]),
                        toggleCastPopover = (0, v.useCallback)(() => {
                            castPopoverOpen ? closeCastPopover() : openCastPopover();
                        }, [castPopoverOpen, closeCastPopover, openCastPopover]);
                    (0, v.useEffect)(() => {
                        const station = window.musicDesktop?.pulsesync?.station;
                        let current = true, receivedState = false, activeSpeakerId;
                        const applyState = (state) => {
                            if (!current || !pulseSyncIsYandexStationCastEnabled()) return;
                            receivedState = true;
                            pulseSyncApplyYandexStationState(state, {
                                setActiveSpeakerId: setCastActiveSpeakerId,
                                setDeviceRows: setCastDeviceRows,
                                setDevicesLoaded: setCastDevicesLoaded,
                                setDevicesLoading: setCastDevicesLoading,
                            });
                        };
                        const onConnectionChange = (event) => {
                            if (!current || !pulseSyncIsYandexStationCastEnabled()) return;
                            activeSpeakerId = event.detail?.activeSpeakerId ?? null;
                            setCastActiveSpeakerId(activeSpeakerId);
                        };
                        window.addEventListener('pulse-sync-yandex-station-cast-change', onConnectionChange);
                        const unsubscribe = station?.onState?.(applyState);
                        const loadDevices = async () => {
                            try {
                                const state = await station?.getState?.();
                                if (!current || receivedState || !pulseSyncIsYandexStationCastEnabled()) return;
                                applyState(state);
                                if (activeSpeakerId !== undefined) setCastActiveSpeakerId(activeSpeakerId);
                                if (!state) setCastDevicesLoaded(true);
                            } catch (error) {
                                if (!current || receivedState || !pulseSyncIsYandexStationCastEnabled()) return;
                                console.warn('Failed to load Yandex Station cast devices', error);
                                setCastDevicesLoaded(true);
                                setCastDevicesLoading(false);
                            }
                        };
                        void loadDevices();
                        return () => {
                            current = false;
                            castSelectionRef.current += 1;
                            window.removeEventListener('pulse-sync-yandex-station-cast-change', onConnectionChange);
                            unsubscribe?.();
                        };
                    }, []);
                    (0, v.useEffect)(() => () => {
                        clearTimeout(castCloseTimerRef.current);
                        cancelAnimationFrame(castFrameRef.current);
                    }, []);
                    (0, v.useEffect)(() => {
                        if (!castPopoverMounted) return;
                        const outsidePointerHandler = (event) => {
                            castRootRef.current?.contains?.(event.target) || closeCastPopover();
                        };
                        document.addEventListener('pointerdown', outsidePointerHandler, !0);
                        return () => {
                            document.removeEventListener('pointerdown', outsidePointerHandler, !0);
                        };
                    }, [castPopoverMounted, closeCastPopover]);
                    (0, v.useEffect)(() => {
                        if (!castPopoverMounted) return;
                        const resizeCastHandler = () => recalcCastPopoverShift();
                        recalcCastPopoverShift();
                        window.addEventListener('resize', resizeCastHandler);
                        return () => {
                            window.removeEventListener('resize', resizeCastHandler);
                        };
                    }, [castPopoverMounted, recalcCastPopoverShift]);
                    return (0, _.jsxs)('div', {
                          ref: castRootRef,
                          style: {
                              position: 'relative',
                              display: 'flex',
                              alignItems: 'center',
                          },
                          children: [
                              (0, _.jsx)(k.t, {
                                  className: castButtonClassName,
                                  radius: 'round',
                                  size: 'xxxs',
                                  variant: 'text',
                                  withRipple: !1,
                                  'aria-label': castFormatMessage({
                                      id: 'player-actions.cast',
                                  }),
                                  icon: castActiveSpeakerId
                                      ? pulseSyncRenderCastDeviceIcon(
                                            pulseSyncGetActiveCastDeviceRow(castDeviceRows, castActiveSpeakerId),
                                            'PulseSync_castPlayerButtonIcon',
                                        )
                                      : (0, _.jsx)(Q.t, {
                                            variant: 'cast',
                                            size: 'xs',
                                        }),
                                  onClick: toggleCastPopover,
                                  style: castActiveSpeakerId
                                      ? {
                                            color: 'var(--ym-controls-color-primary-text-hovered)',
                                        }
                                      : void 0,
                              }),
                              castPopoverMounted &&
                                  (0, _.jsx)('div', {
                                      className: 'PulseSync_castPopover',
                                      style: {
                                          opacity: castPopoverOpen ? 1 : 0,
                                          transform: 'translateX('.concat(castPopoverShift, 'px) ').concat(castPopoverOpen ? 'translateY(0)' : 'translateY(10px)'),
                                          pointerEvents: castPopoverOpen ? 'auto' : 'none',
                                      },
                                      children: !castDevicesLoaded
                                          ? (0, _.jsx)('div', {
                                                className: 'PulseSync_castPopoverStatus PulseSync_castPopoverStatus_shimmer',
                                                children: 'Поиск устройств...',
                                            })
                                          : (0, _.jsxs)('div', {
                                                className: 'PulseSync_castPopoverContent',
                                                children: [
                                                    (0, _.jsx)(
                                                        'div',
                                                        {
                                                            className: 'PulseSync_castPopoverStatus PulseSync_castPopoverStatus_refreshing'.concat(
                                                                castDevicesLoading ? ' PulseSync_castPopoverStatus_visible' : '',
                                                            ),
                                                            children: 'Обновляем список устройств...',
                                                        },
                                                        'cast-refreshing',
                                                    ),
                                                    castDeviceRows.length
                                                        ? castDeviceRows.map((castRow) => {
                                                              const isUnavailable = !castRow.isThisDevice && !castRow.canUseLocal,
                                                                  castRoomName = castRow.isThisDevice
                                                                      ? void 0
                                                                      : (castRow.accountSpeaker?.roomName ?? castRow.accountSpeaker?.householdName),
                                                                  castSpeakerId = castRow.accountSpeaker?.id,
                                                                  selectionTarget = castRow.isThisDevice ? 'pulse-sync-this-device' : castSpeakerId,
                                                                  isConnecting =
                                                                      castConnectingSpeakerId === selectionTarget &&
                                                                      (castRow.isThisDevice || castActiveSpeakerId !== castSpeakerId),
                                                                  hasConnectionError =
                                                                      castConnectionErrorSpeakerId === selectionTarget &&
                                                                      (castRow.isThisDevice
                                                                          ? !!castActiveSpeakerId
                                                                          : castActiveSpeakerId !== castSpeakerId),
                                                                  isDisabled = isUnavailable || !!castConnectingSpeakerId,
                                                                  isConnected =
                                                                      (castRow.isThisDevice && !castActiveSpeakerId) ||
                                                                      (!castRow.isThisDevice && castActiveSpeakerId === castSpeakerId),
                                                                  castStatusText = castRow.isThisDevice
                                                                      ? isConnecting
                                                                          ? 'Отключение...'
                                                                          : hasConnectionError
                                                                            ? 'Не удалось отключить колонку'
                                                                            : castActiveSpeakerId
                                                                              ? 'Отключить колонку'
                                                                              : 'Сейчас выбрано'
                                                                      : isConnecting
                                                                        ? 'Подключение...'
                                                                        : hasConnectionError
                                                                          ? 'Ошибка подключения'
                                                                          : castActiveSpeakerId === castSpeakerId
                                                                            ? 'Подключено'
                                                                            : castRow.canUseLocal
                                                                              ? 'В сети'
                                                                              : 'Вне локальной сети',
                                                                  castRowKey = castRow.isThisDevice
                                                                      ? 'pulse-sync-this-device'
                                                                      : (castRow.accountSpeaker?.id ?? castRow.accountSpeaker?.name ?? castRow.localSpeaker?.deviceId);
                                                              return (0, _.jsxs)(
                                                                  'button',
                                                                  {
                                                                      type: 'button',
                                                                      className: 'PulseSync_castPopoverItem'.concat(
                                                                          isConnected || (!isDisabled && castHoveredDeviceKey === castRowKey)
                                                                              ? ' PulseSync_castPopoverItem_active'
                                                                              : '',
                                                                      ),
                                                                      disabled: isDisabled,
                                                                      onClick: isDisabled
                                                                          ? void 0
                                                                          : async () => {
                                                                                if (!selectionTarget || !pulseSyncIsYandexStationCastEnabled()) return;
                                                                                const selectionId = ++castSelectionRef.current;
                                                                                setCastConnectingSpeakerId(selectionTarget);
                                                                                setCastConnectionErrorSpeakerId(null);
                                                                                try {
                                                                                    const result = castRow.isThisDevice
                                                                                        ? await (window.pulseSyncYandexStationCast?.clear
                                                                                              ? window.pulseSyncYandexStationCast.clear()
                                                                                              : window.musicDesktop?.pulsesync?.station?.clearSpeaker?.())
                                                                                        : await pulseSyncSelectYandexStationSpeaker(selectionTarget);
                                                                                    if (
                                                                                        selectionId !== castSelectionRef.current ||
                                                                                        !pulseSyncIsYandexStationCastEnabled() ||
                                                                                        result?.code === 'STATION_SELECTION_SUPERSEDED'
                                                                                    )
                                                                                        return;
                                                                                    if (!result?.ok) {
                                                                                        setCastConnectionErrorSpeakerId(selectionTarget);
                                                                                        console.warn('Failed to select Yandex Station cast output', result);
                                                                                        return;
                                                                                    }
                                                                                    setCastActiveSpeakerId(castRow.isThisDevice ? null : selectionTarget);
                                                                                    closeCastPopover();
                                                                                } catch (error) {
                                                                                    if (selectionId !== castSelectionRef.current || !pulseSyncIsYandexStationCastEnabled()) return;
                                                                                    setCastConnectionErrorSpeakerId(selectionTarget);
                                                                                    console.warn('Failed to select Yandex Station cast output', error);
                                                                                } finally {
                                                                                    if (selectionId === castSelectionRef.current) setCastConnectingSpeakerId(null);
                                                                                }
                                                                            },
                                                                      onMouseEnter: isDisabled ? void 0 : () => setCastHoveredDeviceKey(castRowKey),
                                                                      onMouseLeave: isDisabled ? void 0 : () => setCastHoveredDeviceKey(null),
                                                                      children: [
                                                                          pulseSyncRenderCastDeviceIcon(castRow),
                                                                          (0, _.jsx)('div', {
                                                                              style: {
                                                                                  display: 'flex',
                                                                                  alignItems: 'flex-start',
                                                                                  flexDirection: 'column',
                                                                                  minWidth: 0,
                                                                                  flex: '1 1 auto',
                                                                              },
                                                                              children: [
                                                                                  (0, _.jsx)('span', {
                                                                                      style: {
                                                                                          display: 'flex',
                                                                                          gap: '5px',
                                                                                          alignItems: 'baseline',
                                                                                          minWidth: 0,
                                                                                          maxWidth: '100%',
                                                                                      },
                                                                                      children: [
                                                                                          (0, _.jsx)('span', {
                                                                                              className: 'PulseSync_castPopoverItemTitle',
                                                                                              children: castRow.isThisDevice
                                                                                                  ? 'Это устройство'
                                                                                                  : (castRow.accountSpeaker?.name ??
                                                                                                    castRow.accountSpeaker?.id ??
                                                                                                    'Yandex Station'),
                                                                                          }),
                                                                                          castRoomName &&
                                                                                              (0, _.jsx)('span', {
                                                                                                  className:
                                                                                                      'PulseSync_castPopoverItemMeta PulseSync_castPopoverItemRoom',
                                                                                                  children: (0, _.jsx)('span', {
                                                                                                      className: 'PulseSync_castPopoverItemRoomText',
                                                                                                      children: castRoomName,
                                                                                                  }),
                                                                                              }),
                                                                                      ],
                                                                                  }),
                                                                                  (0, _.jsx)('span', {
                                                                                      className: 'PulseSync_castPopoverItemMeta'
                                                                                          .concat(isConnecting ? ' PulseSync_castPopoverItemMeta_shimmer' : '')
                                                                                          .concat(hasConnectionError ? ' PulseSync_castPopoverItemMeta_error' : ''),
                                                                                      children: castStatusText,
                                                                                  }),
                                                                              ],
                                                                          }),
                                                                          isConnected &&
                                                                              (0, _.jsx)('span', {
                                                                                  children: '✓',
                                                                              }),
                                                                      ],
                                                                  },
                                                                  castRowKey,
                                                              );
                                                          })
                                                        : (0, _.jsx)('div', {
                                                              className: 'PulseSync_castPopoverStatus',
                                                              children: 'Устройства не найдены',
                                                          }),
                                                ],
                                            }),
                                  }),
                          ],
                      });
                });
            // for PulseSync: BEGIN keep native Wave controls outside local callback scope
            const pulseSyncWaveButton = k.t,
                pulseSyncWaveIcon = Q.t;
            // for PulseSync: END keep native Wave controls outside local callback scope
            function usePulseSyncWaveSetting(key, defaultValue) {
                const [value, setValue] = (0, v.useState)(() => {
                    try {
                        return (
                            (key === 'modSettings.vibeAnimationEnhancement.improvedWaveLayout' ? window.IMPROVED_WAVE_LAYOUT?.() : undefined) ??
                            window.nativeSettings?.get?.(key) ??
                            defaultValue
                        );
                    } catch {
                        return defaultValue;
                    }
                });
                (0, v.useEffect)(() => {
                    const unsubscribe = window.musicDesktop?.pulsesync?.settings?.onChange?.((settingKey, settingValue) => {
                        if (settingKey === key) setValue(defaultValue ? settingValue !== false : !!settingValue);
                    });
                    return () => {
                        if (typeof unsubscribe === 'function') unsubscribe();
                    };
                }, [key, defaultValue]);
                return value;
            }
            // for PulseSync: END Yandex Station device picker and live wave-setting subscription
            let iT = (0, p.PA)(() => {
                    var e, t;
                    // for PulseSync: BEGIN access experiments for the yellow wave play button preference
                    let { vibe: i, sonataState: a, advert: n, freePlayerAccess: r, freeAccess: s, experiments: pulseSyncExperiments } = (0, X.g)(),
                    // for PulseSync: END access experiments for the yellow wave play button preference
                        { formatMessage: o } = (0, b.A)(),
                        l = (0, t_.e)(),
                        d = (0, to.P)(),
                        c = (0, tt.g)(),
                        u = (0, tl.r)(),
                        p = (0, ti.D)(),
                        { screen: x } = (0, R.j)(),
                        A = null == x ? void 0 : x.pageIdForFrom;
                    // for PulseSync: BEGIN repeat and shuffle hooks plus the improved wave layout preference
                    const shuffleSetter = (0, tE.e)(),
                        repeatSetter = (0, tI.A)(),
                        pulseSyncImprovedWaveLayoutEnabled = usePulseSyncWaveSetting('modSettings.vibeAnimationEnhancement.improvedWaveLayout', true);
                    // for PulseSync: END repeat and shuffle hooks plus the improved wave layout preference
                    (0, iC.e)();
                    let { togglePlay: C } = (0, H.B)({
                            seeds: null != (t = null == (e = i.meta) ? void 0 : e.seeds) ? t : [],
                            pageIdForFrom: A,
                            blockIdForFrom: ''.concat(g.EntityTypes.MyWave, '-').concat(eL.U.RADIO),
                            onPlayInterrupted: () => r.showRestrictionModal(ts.W.Interrupted),
                        }),
                        f = a.entityMeta,
                        // for PulseSync: BEGIN wave shuffle and repeat actions with player telemetry
                        pulseSyncShuffleClick = (0, j.c)((event) => {
                            event.stopPropagation();
                            shuffleSetter(a);
                            p({ actionType: g.ActionType.ChangeShuffle, userInteractionType: g.UserInteractionType.Tap });
                        }),
                        pulseSyncRepeatClick = (0, j.c)((event) => {
                            event.stopPropagation();
                            repeatSetter(a);
                            p({ actionType: g.ActionType.ChangeRepeatSettings, userInteractionType: g.UserInteractionType.Tap });
                        }),
                        // for PulseSync: END wave shuffle and repeat actions with player telemetry
                        N = (0, j.c)((e) => {
                            (e.stopPropagation(), null == l || l.moveForward(), p({ actionType: g.ActionType.Skip, userInteractionType: g.UserInteractionType.Tap }));
                        }),
                        w = (0, j.c)((e) => {
                            (e.stopPropagation(),
                                null == l || l.moveBackward(),
                                p({ actionType: g.ActionType.Backskip, userInteractionType: g.UserInteractionType.Tap }));
                        }),
                        P = (0, j.c)(() => {
                            if (n.isAdvertShown) {
                                var e;
                                null == u || null == (e = u.audioAdvertPlayback) || e.togglePause();
                                return;
                            }
                            if (f)
                                (null == l || l.togglePause(),
                                    p({ actionType: a.isPlaying ? g.ActionType.Pause : g.ActionType.Play, userInteractionType: g.UserInteractionType.Tap }));
                            else {
                                if (s.isVibeStartRestricted) return void r.showRestrictionModal(ts.W.Interrupted);
                                (C(), a.isPlaying || c());
                            }
                        }),
                        I = (0, j.c)(() => {
                            d() || P();
                        }),
                        E = (0, j.c)((e) => {
                            e || r.hideRestrictionModal();
                        }),
                        // for PulseSync: BEGIN read the yellow wave play button experiment override
                        pulseSyncYellowButtonEnabled = pulseSyncExperiments.checkExperiment($.z.WebNextPlayerBarYellowButton, 'on'),
                        // for PulseSync: END read the yellow wave play button experiment override
                        S = (0, v.useCallback)(
                            () =>
                                (0, _.jsx)(th.D, {
                                    // for PulseSync: BEGIN apply the yellow wave play button class
                                    className: (0, m.$)(iN().playButton, {
                                        [iN().playButton_playing]: a.isPlaying,
                                        [iN().playButton_withYellowPlayButton]: pulseSyncYellowButtonEnabled,
                                    }),
                                    // for PulseSync: END apply the yellow wave play button class
                                    isPlaying: a.isPlaying,
                                    iconClassName: iN().playButtonIcon,
                                    color: 'secondary',
                                    onClick: I,
                                }),
                            // for PulseSync: BEGIN refresh the wave play button when its color preference changes
                            [I, a.isPlaying, pulseSyncYellowButtonEnabled],
                            // for PulseSync: END refresh the wave play button when its color preference changes
                        ),
                        B = (0, T.L)(() => {
                            let e = f ? 'fullTracks' : 'vibe';
                            return r.shownRestrictionModal === iy.h.PlayerAuthorization
                                ? (0, _.jsx)(tb.Z, { isOpened: !0, placement: 'top', textVariant: e, transform: !1, onOpenChange: E, renderChildren: S })
                                : r.shownRestrictionModal === iy.h.PlayerSubscription
                                  ? (0, _.jsx)(tm.S, { isOpened: !0, placement: 'top', textVariant: e, transform: !1, onOpenChange: E, renderChildren: S })
                                  : S();
                        });
                    return (0, _.jsxs)('div', {
                        className: (0, m.$)(iN().root, { [iN().root_hideTouchArrows]: h.$3 }),
                        children: [
                            // for PulseSync: BEGIN shuffle button in the improved wave layout
                            pulseSyncImprovedWaveLayoutEnabled &&
                                !a.isGenerativeContext &&
                                (a.canShuffle || a.canChangeRepeatMode) &&
                                (0, _.jsx)(k.t, {
                                    className: iN().skipButton,
                                    variant: 'text',
                                    radius: 'round',
                                    disabled: !a.canShuffle,
                                    'aria-hidden': !a.canShuffle,
                                    withRipple: false,
                                    'aria-label': o({ id: 'player-actions.shuffle' }),
                                    icon: (0, _.jsx)(Q.t, { variant: 'shuffle', size: 'xs' }),
                                    onClick: pulseSyncShuffleClick,
                                    style: a.shuffle ? { color: 'var(--ym-controls-color-primary-text-hovered)' } : undefined,
                                }),
                            // for PulseSync: END shuffle button in the improved wave layout
                            !a.isGenerativeContext &&
                                (0, _.jsx)(k.t, {
                                    className: iN().skipButton,
                                    variant: 'text',
                                    radius: 'round',
                                    disabled: !a.canMoveBackward,
                                    focusableWhenDisabled: !0,
                                    withRipple: !1,
                                    'aria-label': o({ id: 'player-actions.previous-track' }),
                                    icon: (0, _.jsx)(Q.t, { variant: 'previous', size: 'xs' }),
                                    onClick: w,
                                    'data-test-id': y.Kq.sonata.PREVIOUS_TRACK_BUTTON,
                                }),
                            B,
                            !a.isGenerativeContext &&
                                (0, _.jsx)(k.t, {
                                    className: iN().skipButton,
                                    variant: 'text',
                                    radius: 'round',
                                    disabled: !a.canMoveForward,
                                    focusableWhenDisabled: !0,
                                    withRipple: !1,
                                    'aria-label': o({ id: 'player-actions.next-track' }),
                                    icon: (0, _.jsx)(Q.t, { variant: 'next', size: 'xs' }),
                                    onClick: N,
                                    'data-test-id': y.Kq.sonata.NEXT_TRACK_BUTTON,
                                }),
                            // for PulseSync: BEGIN repeat button in the improved wave layout
                            pulseSyncImprovedWaveLayoutEnabled &&
                                !a.isGenerativeContext &&
                                (a.canShuffle || a.canChangeRepeatMode) &&
                                (0, _.jsx)(k.t, {
                                    className: iN().skipButton,
                                    variant: 'text',
                                    radius: 'round',
                                    disabled: !a.canChangeRepeatMode,
                                    'aria-hidden': !a.canChangeRepeatMode,
                                    withRipple: false,
                                    'aria-label': (0, tP.z)(a.repeatMode, o),
                                    icon: (0, _.jsx)(Q.t, { variant: a.repeatMode === tT.pM.ONE ? 'repeat_one' : 'repeat', size: 'xs' }),
                                    onClick: pulseSyncRepeatClick,
                                    style: a.repeatMode !== tT.pM.NONE ? { color: 'var(--ym-controls-color-primary-text-hovered)' } : undefined,
                                }),
                            // for PulseSync: END repeat button in the improved wave layout
                        ],
                    });
                }),
                ik = (0, p.PA)((e) => {
                    var t, i;
                    // for PulseSync: BEGIN refresh Wave Cast controls when the setting changes
                    const [pulseSyncCastEnabled, setPulseSyncCastEnabled] = (0, v.useState)(pulseSyncIsYandexStationCastEnabled);
                    (0, v.useEffect)(() => {
                        const onSettingChange = (event) => setPulseSyncCastEnabled(event?.detail?.enabled ?? pulseSyncIsYandexStationCastEnabled());
                        window.addEventListener('pulse-sync-yandex-station-cast-setting-change', onSettingChange);
                        onSettingChange();
                        return () => window.removeEventListener('pulse-sync-yandex-station-cast-setting-change', onSettingChange);
                    }, []);
                    // for PulseSync: END refresh Wave Cast controls when the setting changes
                    let { albumCoverClassName: a, className: n, presentation: r, ref: s } = e,
                        {
                            vibe: o,
                            sonataState: l,
                            advert: d,
                            fullscreenPlayer: c,
                            settings: { isMobile: u },
                            freePlayerAccess: p,
                            freeAccess: h,
                            user: x,
                        } = (0, X.g)(),
                        { formatMessage: A } = (0, b.A)(),
                        C = (0, tu.z)(),
                        f = (0, tr.d)(),
                        { isLiked: N, handleLike: k, isDisliked: w, handleDislike: P } = (0, tx.f)({ withSuccessNotification: !u }),
                        I = (0, t_.e)(),
                        E = (0, to.P)(),
                        // for PulseSync: BEGIN read the improved wave layout preference
                        pulseSyncImprovedWaveLayoutEnabled = usePulseSyncWaveSetting('modSettings.vibeAnimationEnhancement.improvedWaveLayout', true),
                        // for PulseSync: END read the improved wave layout preference
                        S = (0, tt.g)(),
                        B = (0, tl.r)(),
                        M = (0, ti.D)(),
                        { screen: O } = (0, R.j)(),
                        L = null == O ? void 0 : O.pageIdForFrom,
                        // for PulseSync: BEGIN access native wave playback on the new Wave page
                        { togglePlay: W, playSeeds: pulseSyncPlaySeeds } = (0, H.B)({
                        // for PulseSync: END access native wave playback on the new Wave page
                            seeds: null != (i = null == (t = o.meta) ? void 0 : t.seeds) ? i : [],
                            pageIdForFrom: L,
                            blockIdForFrom: ''.concat(g.EntityTypes.MyWave, '-').concat(eL.U.RADIO),
                            onPlayInterrupted: () => p.showRestrictionModal(ts.W.Interrupted),
                        }),
                        V = l.entityMeta,
                        D = null == V ? void 0 : V.mainAlbum,
                        { playButtonVariant: F, shouldKeepMobileSpacingOnPause: z } = r,
                        U = 'inline' !== F,
                        K = !l.isPlaying && !V,
                        $ = (0, j.c)(() => {
                            if (l.entityMeta) {
                                if (c.isOpened) return void c.close();
                                c.open();
                            }
                        });
                    // for PulseSync: BEGIN open and restore fallback synchronized lyrics from wave controls
                    const screenNavigation = (0, eJ.S)(),
                        syncLyrics = c.syncLyrics,
                        trackId = V?.id,
                        nativeLyricsAvailable = !!(V?.isSyncLyricsAvailable || V?.isSyncLyricsAvailableWithOfflineFeature || V?.hasSyncLyrics),
                        cachedLyricsAvailable = !!trackId && syncLyrics.hasLyricsForTrack(trackId),
                        pulseSyncWaveSyncLyricsAvailable = nativeLyricsAvailable || cachedLyricsAvailable,
                        isCurrentLyricsTrack = !!trackId && String(syncLyrics.currentTrackId) === String(trackId),
                        hasDisplayedLyrics = isCurrentLyricsTrack && syncLyrics.isResolved && !!syncLyrics.lines?.length,
                        pulseSyncOpenWaveSyncLyrics = (0, j.c)(() => {
                            c.showSyncLyrics();
                            screenNavigation({ to: g.AppScreen.PlayerScreen });
                        }),
                        pulseSyncWaveSyncLyricsLabel = ''.concat(A({ id: 'interface-actions.open-sync-lyrics' }), ' ').concat(A({ id: 'warning-messages.can-break-accessibility' }));
                    (0, v.useEffect)(() => {
                        if (!trackId || V?.isNonMusic) return;
                        let lrclibEnabled = true;
                        try {
                            lrclibEnabled = window.nativeSettings?.get('modSettings.lrclib.useText') !== false;
                        } catch {}
                        if (!isCurrentLyricsTrack && (pulseSyncWaveSyncLyricsAvailable || lrclibEnabled || V.trackSource === 'UGC')) {
                            void syncLyrics.getData(trackId);
                        } else if (cachedLyricsAvailable && !hasDisplayedLyrics && !syncLyrics.isLoadingForTrack(trackId)) {
                            void syncLyrics.getData(trackId);
                        }
                    }, [trackId, V?.isNonMusic, V?.trackSource, isCurrentLyricsTrack, pulseSyncWaveSyncLyricsAvailable, cachedLyricsAvailable, hasDisplayedLyrics, syncLyrics]);
                    (0, v.useEffect)(() => {
                        void syncLyrics.prefetchNextTrack(I);
                    }, [trackId, syncLyrics, I]);
                    (0, v.useEffect)(() => {
                        if (!isCurrentLyricsTrack || syncLyrics.isLoadingForTrack(trackId)) return;
                        if (syncLyrics.isRejected || syncLyrics.hasInvalidLyrics) {
                            c.autoHideSyncLyrics(trackId);
                        } else if (hasDisplayedLyrics) {
                            c.restoreSyncLyricsForTrack(trackId);
                        }
                    }, [trackId, isCurrentLyricsTrack, syncLyrics.isLoading, syncLyrics.isRejected, syncLyrics.hasInvalidLyrics, hasDisplayedLyrics, syncLyrics, c]);
                    // for PulseSync: END open and restore fallback synchronized lyrics from wave controls
                    (0, v.useEffect)(() => {
                        if (!l.isGenerativeContext)
                            return (
                                null == C || C.addShortcutsListener(tc.M.MAIN, td.l.TOGGLE_FULLSCREEN_PLAYER, $),
                                null == C || C.addShortcutsListener(tc.M.MAIN, td.l.LIKE, k),
                                null == C || C.addShortcutsListener(tc.M.MAIN, td.l.DISLIKE, P),
                                () => {
                                    (null == C || C.removeShortcutsListener(tc.M.MAIN, td.l.TOGGLE_FULLSCREEN_PLAYER),
                                        null == C || C.removeShortcutsListener(tc.M.MAIN, td.l.LIKE),
                                        null == C || C.removeShortcutsListener(tc.M.MAIN, td.l.DISLIKE));
                                }
                            );
                    }, [P, k, C, l.isGenerativeContext, l.entityMeta, $]);
                    let q = (0, j.c)(async (e, t) => {
                            (t && (0, el.P)(t, t$().ripple), await f(l, e));
                        }),
                        Y = (0, j.c)((e) => {
                            ((0, el.P)(e, t$().ripple), P());
                        }),
                        G = (0, j.c)((e) => {
                            (e && !u && (0, el.P)(e, t$().ripple), k());
                        }),
                        Q = (0, j.c)(() => {
                            if (d.isAdvertShown) {
                                var e;
                                null == B || null == (e = B.audioAdvertPlayback) || e.togglePause();
                                return;
                            }
                            if (V)
                                (null == I || I.togglePause(),
                                    M({ actionType: l.isPlaying ? g.ActionType.Pause : g.ActionType.Play, userInteractionType: g.UserInteractionType.Tap }));
                            else {
                                if (h.isVibeStartRestricted) return;
                                (W(), l.isPlaying || S());
                            }
                        }),
                        J = (0, j.c)((e) => {
                            ('cover' !== F && (0, el.P)(e, t$().ripple), E() || Q());
                        });
                    // for PulseSync: BEGIN mount the native playback API on the new Wave page
                    const pulseSyncShowRestriction = (0, j.c)(() => p.showRestrictionModal(ts.W.Interrupted));
                    usePulseSyncVibeNative(pulseSyncPlaySeeds, W, h.isVibeStartRestricted || !x.isAuthorized, pulseSyncShowRestriction, d.isAdvertShown);
                    // for PulseSync: END mount the native playback API on the new Wave page
                    (0, v.useEffect)(
                        () => (
                            null == C || C.addShortcutsListener(tc.M.MAIN, td.l.TOGGLE_PLAY, Q),
                            () => {
                                null == C || C.removeShortcutsListener(tc.M.MAIN, td.l.TOGGLE_PLAY);
                            }
                        ),
                        [Q, C],
                    );
                    let Z = (0, v.useCallback)(
                            () =>
                                (0, _.jsx)(th.D, {
                                    className: (0, m.$)({
                                        [t$().button]: 'cover' !== F,
                                        [t$().button_play]: 'cover' !== F && !l.isPlaying,
                                        [t$().button_standalone]: 'standalone' === F,
                                        [t$().playButton]: 'cover' === F,
                                    }),
                                    isPlaying: l.isPlaying,
                                    iconSize: !U && z ? 'xs' : void 0,
                                    iconClassName: (0, m.$)({ [t$().standalonePlayButtonIcon]: U, [t$().playButtonIcon]: 'cover' === F }),
                                    color: 'secondary',
                                    onClick: J,
                                }),
                            [J, l.isPlaying, F, U, z],
                        ),
                        ee = (0, T.L)(() => {
                            let e = !V && !x.hasPlus && h.isFreePlaybackDisabled;
                            return e
                                ? x.isAuthorized
                                    ? (0, _.jsx)(tm.S, { isEnabled: h.isVibeStartRestricted, placement: 'top', textVariant: 'vibe', renderChildren: Z })
                                    : (0, _.jsx)(tb.Z, { isEnabled: e, placement: 'top', textVariant: 'vibe', renderChildren: Z })
                                : Z();
                        }),
                        et = (0, T.L)(() =>
                            u
                                ? null
                                : (0, _.jsx)(tn.r, {
                                      className: t$().changeVolume,
                                      buttonClassName: t$().button,
                                      verticalSliderClassName: t$().verticalSlider,
                                      variant: ta.q.VERTICAL,
                                      sonataVolume: l.volume,
                                      onVolumeClick: q,
                                  }),
                        );
                    return (0, _.jsxs)('section', {
                        ref: s,
                        role: 'region',
                        'aria-label': A({ id: 'a11y-regions.player' }),
                        className: (0, m.$)(t$().root, n),
                        'data-test-id': y.e8.player.VIBE_PLAYERBAR,
                        children: [
                            (0, _.jsx)(tN, { album: D, className: a, playButton: U ? ee : void 0 }),
                            (0, _.jsxs)('div', {
                                // for PulseSync: BEGIN apply the custom wave grid only when layout improvements are enabled
                                className: (0, m.$)(t$().progress, {
                                    [t$().progress_visible]: !K,
                                    PulseSync_waveProgress_improved: pulseSyncImprovedWaveLayoutEnabled,
                                }),
                                // for PulseSync: END apply the custom wave grid only when layout improvements are enabled
                                children: [
                                    // for PulseSync: BEGIN left control group and fullscreen button beside centered wave progress
                                    (0, _.jsxs)('div', {
                                        className: 'PulseSync_waveSideControls PulseSync_waveSideControls_left',
                                        children: [
                                            pulseSyncImprovedWaveLayoutEnabled &&
                                                (0, _.jsx)(pulseSyncWaveButton, {
                                                    className: t$().button,
                                                    radius: 'round',
                                                    size: 'xxxs',
                                                    variant: 'text',
                                                    disabled: !V || l.isGenerativeContext || d.isAdvertShown,
                                                    withRipple: !1,
                                                    'aria-label': A({ id: 'player-actions.fullscreen-button' }),
                                                    icon: (0, _.jsx)(pulseSyncWaveIcon, { variant: 'fullscreen', size: 'xs' }),
                                                    onClick: $,
                                                }),
                                            et,
                                            u && !U && ee,
                                            !u &&
                                                (0, _.jsx)(tp._, {
                                                    className: t$().button,
                                                    disabled: !V || d.isAdvertShown,
                                                    isDisliked: w,
                                                    onClick: Y,
                                                    iconSize: 'xs',
                                                }),
                                        ],
                                    }),
                                    // for PulseSync: END left control group and fullscreen button beside centered wave progress
                                    r.shouldShowTrackInfo &&
                                        (0, _.jsx)(iA, {
                                            shouldShowArtists: r.shouldShowArtists,
                                            shouldShowArtistsWithTrackTitle: r.shouldShowArtistsWithTrackTitle,
                                            shouldKeepMobileSpacingOnPause: z,
                                        }),
                                    // for PulseSync: BEGIN right control group beside centered wave progress
                                    (0, _.jsxs)('div', {
                                        className: 'PulseSync_waveSideControls PulseSync_waveSideControls_right',
                                        children: [
                                            r.shouldShowTrackInfo &&
                                                (0, _.jsx)(tv.c, {
                                                    className: (0, m.$)(t$().button, { [t$().likeButton_mobilePaused]: 'cover' === F }),
                                                    disabled: !V || d.isAdvertShown,
                                                    isLiked: N,
                                                    onClick: G,
                                                    iconSize: 'xs',
                                                }),
                                            // for PulseSync: BEGIN Yandex Station cast and synchronized lyrics buttons in wave controls
                                            pulseSyncCastEnabled && !d.isAdvertShown && (0, _.jsx)(pulseSyncWaveCastControl, { buttonClassName: t$().button }),
                                            pulseSyncImprovedWaveLayoutEnabled &&
                                                !pulseSyncCastEnabled &&
                                                !V?.isNonMusic &&
                                                !d.isAdvertShown &&
                                                (0, _.jsx)(pulseSyncWaveButton, {
                                                    className: t$().button,
                                                    radius: 'round',
                                                    size: 'xxxs',
                                                    variant: 'text',
                                                    disabled: !pulseSyncWaveSyncLyricsAvailable || l.isGenerativeContext,
                                                    'aria-hidden': !pulseSyncWaveSyncLyricsAvailable,
                                                    withRipple: !1,
                                                    'aria-label': pulseSyncWaveSyncLyricsLabel,
                                                    icon: (0, _.jsx)(pulseSyncWaveIcon, { variant: 'syncLyrics', size: 'xs' }),
                                                    onClick: pulseSyncOpenWaveSyncLyrics,
                                                }),
                                            // for PulseSync: END Yandex Station cast and synchronized lyrics buttons in wave controls
                                            // for PulseSync: BEGIN place the wave context menu in the right control group
                                            !u &&
                                                (0, _.jsx)(tQ, {
                                                    buttonClassName: (0, m.$)(t$().button, t$().important),
                                                    'data-test-id': y.e8.player.VIBE_CONTEXT_MENU_BUTTON,
                                                }),
                                            // for PulseSync: END place the wave context menu in the right control group
                                        ],
                                    }),
                                    // for PulseSync: END right control group beside centered wave progress
                                    (0, _.jsx)(tg.e, {}),
                                ],
                            }),
                            !u && (0, _.jsx)(iT, {}),
                        ],
                    });
                });
            var iw = i(62837),
                iP = i(80629),
                iI = i(64485),
                iE = i(81592),
                iS = i(53399);
            let iB = (e) => {
                    var t, i;
                    let a = (0, t0.X)((null != (i = e.artists) ? i : []).map((e) => ({ ...(0, iE.v)(e), decomposed: (0, iS.m)(e.decomposed) }))),
                        n = null == (t = e.albums) ? void 0 : t[0];
                    return {
                        artists: a,
                        artistTitle:
                            (e.type === iP.S.PODCAST || e.type === iP.S.AUDIOBOOK || e.type === iP.S.FAIRY_TALE || (null == n ? void 0 : n.type) === iI._.PODCAST) && n
                                ? n.title
                                : a,
                    };
                },
                iM = (e) => {
                    var t, i, a;
                    let { track: n, presentation: r, isPlaying: s, isMultiline: o = !1, volume: l = 1, progress: d = 0, isLiked: c = !1, isDisliked: u = !1 } = e,
                        p = (0, v.useRef)(null),
                        { artists: b } = iB(n),
                        h = (0, iw.DQ)(null != (a = n.disclaimers) ? a : []),
                        x = h === iw.JU.E ? 'explicit' : h === iw.JU.EXCLAMATION ? 'exclamation' : 'adult',
                        g = ''.concat(n.title).concat(n.version ? ' ('.concat(n.version, ')') : ''),
                        // for PulseSync: BEGIN use UGC track covers in Wave swipe previews
                        A = getPulseSyncWaveCover(n, null == (i = n.albums) || null == (t = i[0]) ? void 0 : t.coverUri),
                        // for PulseSync: END use UGC track covers in Wave swipe previews
                        C = 'inline' !== r.playButtonVariant,
                        y = (0, _.jsx)(Q.t, {
                            variant: s ? 'pause' : 'play',
                            size: !C && r.shouldKeepMobileSpacingOnPause ? 'xs' : void 0,
                            className: (0, m.$)({
                                [t$().previewPlayButtonIcon]: !C && !r.shouldKeepMobileSpacingOnPause,
                                [t$().standalonePlayButtonIcon]: C,
                                [t$().playButtonIcon]: 'cover' === r.playButtonVariant,
                            }),
                        });
                    return (
                        (0, v.useLayoutEffect)(() => {
                            var e;
                            let t = p.current;
                            if (!o || !(null == t ? void 0 : t.clientWidth) || !t.clientHeight) return;
                            let i = t7({ container: t, containerWidth: t.clientWidth, containerHeight: t.clientHeight, ...ty.$l }).fontSize,
                                a = ty.$l.styleVariants.find((e) => e.fontSize === i);
                            (t.style.setProperty('--dynamic-font-size', ''.concat(i, 'px')),
                                t.style.setProperty('--dynamic-line-height', String(null != (e = null == a ? void 0 : a.lineHeight) ? e : ty.$l.lineHeight)));
                        }, [o, g, b, r.shouldShowArtists, r.shouldShowArtistsWithTrackTitle]),
                        (0, _.jsxs)('div', {
                            className: t$().root,
                            'aria-hidden': !0,
                            inert: !0,
                            children: [
                                (0, _.jsxs)('div', {
                                    className: (0, m.$)(tj().root, tj().root_hideTouchArrows),
                                    children: [
                                        (0, _.jsx)('span', {
                                            className: (0, m.$)(tj().button, t$().previewButton, t$().previewMobile),
                                            children: (0, _.jsx)(Q.t, { variant: 'previous', size: 'xs' }),
                                        }),
                                        (0, _.jsxs)('div', {
                                            className: tj().coverContainer,
                                            children: [
                                                (0, _.jsx)(w._, {
                                                    className: (0, m.$)(tj().cover, t$().previewImage, { [tj().cover_hiddenOnCompactPause]: C }),
                                                    src: A,
                                                    fit: 'cover',
                                                    size: 400,
                                                    withAvatarReplace: !0,
                                                    alt: '',
                                                }),
                                                C &&
                                                    (0, _.jsx)('div', {
                                                        className: tj().playButtonContainer,
                                                        children: (0, _.jsx)('span', {
                                                            className: (0, m.$)(t$().previewButton, {
                                                                [t$().playButton]: 'cover' === r.playButtonVariant,
                                                                [t$().button]: 'standalone' === r.playButtonVariant,
                                                                [t$().button_standalone]: 'standalone' === r.playButtonVariant,
                                                            }),
                                                            children: y,
                                                        }),
                                                    }),
                                            ],
                                        }),
                                        (0, _.jsx)('span', {
                                            className: (0, m.$)(tj().button, t$().previewButton, t$().previewMobile),
                                            children: (0, _.jsx)(Q.t, { variant: 'next', size: 'xs' }),
                                        }),
                                    ],
                                }),
                                (0, _.jsxs)('div', {
                                    className: (0, m.$)(t$().progress, t$().progress_visible),
                                    children: [
                                        (0, _.jsx)('span', {
                                            className: (0, m.$)(t$().button, t$().previewButton, t$().previewDesktop),
                                            children: (0, _.jsx)(Q.t, { variant: 0 === Math.round(100 * l) ? 'volumeOff' : 'volume', size: 'xs' }),
                                        }),
                                        !C &&
                                            (0, _.jsx)('span', {
                                                className: (0, m.$)(t$().button, t$().previewButton, t$().previewMobile, { [t$().button_play]: !s }),
                                                children: y,
                                            }),
                                        (0, _.jsx)('span', {
                                            className: (0, m.$)(t$().button, t$().previewButton, t$().previewDesktop),
                                            children: (0, _.jsx)(Q.t, { variant: u ? 'disliked' : 'dislike', size: 'xs' }),
                                        }),
                                        r.shouldShowTrackInfo &&
                                            (0, _.jsxs)(_.Fragment, {
                                                children: [
                                                    (0, _.jsx)('div', {
                                                        className: ic().root,
                                                        style: { '--track-progress': ''.concat(d, '%') },
                                                        children: (0, _.jsxs)('div', {
                                                            className: (0, m.$)(ic().center, {
                                                                [ic().center_withExplicitMark]: !!h,
                                                                [ic().center_withoutExplicitMark]: !h,
                                                                [ic().center_spacious]: !r.shouldKeepMobileSpacingOnPause,
                                                                [ic().center_playing]: s,
                                                            }),
                                                            children: [
                                                                (0, _.jsx)('div', {
                                                                    ref: p,
                                                                    className: (0, m.$)(ic().trackName, t$().previewTitle),
                                                                    children: (0, _.jsxs)(E.t, {
                                                                        variant: 'span',
                                                                        className: (0, m.$)(io().trackNameText, { [io().trackNameText_multiline]: o }),
                                                                        lineClamp: o ? 3 : 1,
                                                                        children: [
                                                                            (r.shouldShowArtists || r.shouldShowArtistsWithTrackTitle) &&
                                                                                (0, _.jsxs)('span', {
                                                                                    className: (0, m.$)(t8().artists, {
                                                                                        [t8().artists_hidden]: !r.shouldShowArtists,
                                                                                        [t8().artists_visibleOnCompact]: r.shouldShowArtistsWithTrackTitle,
                                                                                    }),
                                                                                    children: [b, ' —'],
                                                                                }),
                                                                            g,
                                                                        ],
                                                                    }),
                                                                }),
                                                                h &&
                                                                    (0, _.jsx)('span', {
                                                                        className: ic().explicitMarkContainer,
                                                                        children: (0, _.jsx)(Q.t, { className: ic().explicitMark, variant: x, size: 'xxxs' }),
                                                                    }),
                                                            ],
                                                        }),
                                                    }),
                                                    (0, _.jsx)('span', {
                                                        className: (0, m.$)(t$().button, t$().previewButton, {
                                                            [t$().likeButton_mobilePaused]: 'cover' === r.playButtonVariant,
                                                        }),
                                                        children: (0, _.jsx)(Q.t, { variant: c ? 'liked' : 'like', size: 'xs' }),
                                                    }),
                                                ],
                                            }),
                                        (0, _.jsx)('span', {
                                            className: (0, m.$)(t$().button, t$().previewButton, t$().previewDesktop),
                                            children: (0, _.jsx)(Q.t, { variant: 'more', size: 'xs' }),
                                        }),
                                    ],
                                }),
                                (0, _.jsxs)('div', {
                                    className: (0, m.$)(iN().root, iN().root_hideTouchArrows),
                                    children: [
                                        (0, _.jsx)('span', {
                                            className: (0, m.$)(iN().skipButton, t$().previewButton, t$().previewSkipButton),
                                            children: (0, _.jsx)(Q.t, { variant: 'previous', size: 'xs' }),
                                        }),
                                        (0, _.jsx)('span', {
                                            className: (0, m.$)(iN().playButton, t$().previewButton, { [iN().playButton_playing]: s }),
                                            children: (0, _.jsx)(Q.t, { className: iN().playButtonIcon, variant: s ? 'pause' : 'play' }),
                                        }),
                                        (0, _.jsx)('span', {
                                            className: (0, m.$)(iN().skipButton, t$().previewButton, t$().previewSkipButton),
                                            children: (0, _.jsx)(Q.t, { variant: 'next', size: 'xs' }),
                                        }),
                                    ],
                                }),
                            ],
                        })
                    );
                },
                iR = { minFontSize: 24, maxFontSize: 64, maxLines: 2, lineHeight: 0.9 },
                iO = { minFontSize: 48, maxFontSize: 104, maxLines: 4, lineHeight: 0.9 },
                iL = { minFontSize: 48, maxFontSize: 104, maxLines: void 0, lineHeight: 1.1 },
                iW = {
                    minFontSize: 14,
                    maxFontSize: 20,
                    lineHeight: 1,
                    styleVariants: [
                        { fontSize: 20, lineHeight: 1 },
                        { fontSize: 16, lineHeight: 1 },
                        { fontSize: 14, lineHeight: 16 / 14 },
                    ],
                };
            var iV = i(98017),
                iD = i.n(iV);
            let iF = (0, p.PA)((e) => {
                var t;
                let { artist: i, withLink: a, onClick: n, featCoverUri: r } = e,
                    { formatMessage: s } = (0, b.A)(),
                    o = (0, eJ.S)(),
                    l = null != r ? r : null == (t = i.cutoutCover) ? void 0 : t.uri,
                    d = s({ id: 'entity-names.artist-name' }, { artistName: i.name }),
                    c = (0, j.c)(() => {
                        o({ to: g.AppScreen.ArtistScreen });
                    }),
                    u = (0, _.jsx)(w._, {
                        className: iD().cover,
                        fit: 'contain',
                        src: l,
                        size: 'orig',
                        withAvatarReplace: !0,
                        alt: d,
                        'aria-hidden': !0,
                        withLoadingIndicator: !1,
                    });
                return a
                    ? (0, _.jsx)(tC.N, { className: iD().root, href: i.url, onClick: c, 'aria-hidden': !0, 'data-test-id': y.e8.vibe.VIBE_ARTIST_COVER, children: u })
                    : (0, _.jsx)('div', { className: iD().root, onClick: n, 'aria-hidden': !0, 'data-test-id': y.e8.vibe.VIBE_ARTIST_COVER, children: u });
            });
            var iz = i(18896),
                iU = i(58495),
                iK = i(20584),
                iH = i(18593),
                iX = i(5836),
                i$ = i(51724),
                iq = i(29359),
                iY = i(15461),
                iG = i.n(iY),
                iQ = i(53845),
                iJ = i.n(iQ),
                iZ = i(14902);
            let i0 = (e) => {
                    let { context: t, subtitle: i, isRedesignedMenu: a, open: n } = e,
                        { formatMessage: r } = (0, b.A)(),
                        s = (0, T.L)(() =>
                            a
                                ? (0, _.jsx)(ec.t, { variant: 'span', size: 'xs', className: iJ().labelHeading, children: r({ id: 'entity-names.my-vibe' }) })
                                : (0, _.jsx)(E.t, { variant: 'span', className: iG().context, lineClamp: 2, children: t }),
                        );
                    return (0, _.jsxs)('span', {
                        className: (0, m.$)(iJ().label, { [iJ().label_redesigned]: a }),
                        children: [
                            (0, _.jsxs)('span', {
                                className: (0, m.$)(iJ().labelTitle, { [iJ().labelTitle_redesigned]: a }),
                                children: [
                                    s,
                                    (0, _.jsx)(Q.t, { variant: 'arrowDown', size: 'xxs', className: (0, m.$)(iJ().arrow, { [iJ().arrow_open]: n }), 'aria-hidden': !0 }),
                                ],
                            }),
                            i && (0, _.jsx)(E.t, { variant: 'span', size: 'l', weight: 'medium', className: iJ().contextSubtitle, lineClamp: 2, children: i }),
                        ],
                    });
                },
                i1 = (e) => {
                    let { title: t, description: i } = e;
                    return (0, _.jsxs)(_.Fragment, {
                        children: [
                            (0, _.jsxs)('div', {
                                className: iJ().menuHeader,
                                children: [
                                    (0, _.jsx)(E.t, { variant: 'span', size: 'l', weight: 'medium', lineClamp: 2, className: iJ().menuHeaderTitle, children: t }),
                                    (0, _.jsx)(E.t, { variant: 'span', size: 'xs', weight: 'medium', lineClamp: 1, className: iJ().menuHeaderDescription, children: i }),
                                ],
                            }),
                            (0, _.jsx)(iZ.t, { className: iJ().menuHeaderDivider }),
                        ],
                    });
                },
                i2 = (e) => {
                    let { context: t, onReset: i, onKeyboardReset: a } = e,
                        { formatMessage: n } = (0, b.A)(),
                        r = (0, j.c)((e) => {
                            (0 === e.detail && (null == a || a()), i());
                        });
                    return (0, _.jsx)(tk.Dr, {
                        isBlock: !0,
                        className: iJ().menuItem,
                        icon: (0, _.jsx)(Q.t, {
                            variant: 'close_outlined',
                            size: 'xs',
                            className: (0, m.$)(iJ().menuItemIcon, iJ().resetMenuItemIcon),
                            'aria-hidden': !0,
                        }),
                        onClick: r,
                        'data-test-id': y.e8.vibe.RESET_VIBE_CONTEXT_BUTTON,
                        children: (0, _.jsxs)('span', {
                            className: iJ().resetMenuItemLabel,
                            children: [
                                (0, _.jsx)(E.t, {
                                    variant: 'span',
                                    size: 'l',
                                    weight: 'medium',
                                    className: iJ().resetMenuItemTitle,
                                    children: n({ id: 'interface-actions.reset-my-vibe-settings' }),
                                }),
                                t && (0, _.jsx)(E.t, { variant: 'span', size: 'xs', weight: 'medium', lineClamp: 1, className: iJ().resetMenuItemContext, children: t }),
                            ],
                        }),
                    });
                },
                i8 = (0, p.PA)((e) => {
                    let {
                            context: t,
                            contextLabel: i,
                            header: a,
                            isRedesignedMenu: n,
                            isResetAvailable: r,
                            hasContextControl: s,
                            open: o,
                            tabIndex: l,
                            onOpenChange: d,
                            onReset: c,
                            onKeyboardReset: u,
                            children: p,
                        } = e,
                        { formatMessage: v } = (0, b.A)(),
                        {
                            settings: { isMobile: h },
                            sonataState: { isGenerativeContext: x },
                            experiments: g,
                        } = (0, X.g)(),
                        A = (n && i) || t,
                        C = n && r ? A : void 0,
                        f = !x && g.checkExperiment($.z.WebNextWaveLikesAndShares, 'on');
                    return (0, _.jsxs)(tk.W1, {
                        label: (0, _.jsx)(i0, { context: t, subtitle: C, isRedesignedMenu: n, open: o }),
                        className: (0, m.$)(iJ().trigger, { [iJ().trigger_redesigned]: n }),
                        wrapperClassName: (0, m.$)(iJ().triggerContainer, { [iJ().triggerContainer_hidden]: s }),
                        menuClassName: (0, m.$)(iJ().menu, { [iJ().menu_touch]: h, [iJ().menu_redesigned]: n }),
                        listClassName: n ? iJ().menuList : void 0,
                        radius: 'xxxl',
                        variant: n ? 'text' : void 0,
                        icon: null,
                        open: o,
                        onOpenChange: d,
                        isMobile: !1,
                        returnFocus: !s,
                        offsetOptions: 4,
                        ariaLabel: ''.concat(A, ': ').concat(v({ id: 'interface-actions.context-menu' })),
                        tabIndex: l,
                        containerDataTestId: y.e8.vibe.VIBE_PAGE_CONTEXT_MENU,
                        'data-test-id': y.e8.vibe.VIBE_PAGE_CONTEXT_MENU_BUTTON,
                        children: [
                            n && a && (0, _.jsx)(i1, { title: a.title || t, description: a.description }),
                            !s && p,
                            C && (0, _.jsx)(i2, { context: f ? C : void 0, onReset: c, onKeyboardReset: u }),
                        ],
                    });
                }),
                i5 = (0, p.PA)((e) => {
                    let {
                            context: t,
                            contextLabel: i,
                            isResetAvailable: a,
                            isHidden: n,
                            onReset: r,
                            onKeyboardReset: s,
                            children: o,
                            menuHeader: l,
                            contextControl: d,
                            onOpenChange: c,
                            className: u,
                        } = e,
                        { vibe: p, sonataState: h, main: x } = (0, X.g)(),
                        { formatMessage: g } = (0, b.A)(),
                        A = (0, tu.z)(),
                        [C, f] = (0, v.useState)(!1),
                        [w, P] = (0, N.d)(),
                        I = !!t && !n,
                        S = !d && (!!o || (h.isGenerativeContext && a)),
                        B = C && I && S,
                        M = B || !!d,
                        R = (p.isMyVibe || p.isShuffleVibe) && h.isVibeContext;
                    (t3(d || S ? null : w, iW),
                        (0, v.useEffect)(() => {
                            I || f(!1);
                        }, [I]),
                        (0, v.useEffect)(() => {
                            if (M) return (null == A || A.disable(), () => (null == A ? void 0 : A.enable()));
                        }, [M, A]));
                    let O = (0, j.c)(() => {
                            (f(!1), r());
                        }),
                        L = (0, j.c)((e) => {
                            (f(e), null == c || c(e));
                        }),
                        W = (0, T.L)(() =>
                            t
                                ? o || S
                                    ? (0, _.jsx)(i8, {
                                          context: t,
                                          contextLabel: i,
                                          header: l,
                                          isRedesignedMenu: S,
                                          isResetAvailable: a,
                                          hasContextControl: !!d,
                                          open: B,
                                          tabIndex: n ? -1 : void 0,
                                          onOpenChange: L,
                                          onReset: O,
                                          onKeyboardReset: s,
                                          children: o,
                                      })
                                    : (0, _.jsx)('div', {
                                          className: R ? iG().container : iJ().staticContext,
                                          children: (0, _.jsx)(E.t, {
                                              variant: 'span',
                                              className: iG().context,
                                              lineClamp: 2,
                                              'data-test-id': y.e8.vibe.RESET_VIBE_CONTEXT_STATIC_TEXT,
                                              children: t,
                                          }),
                                      })
                                : null,
                        );
                    return (0, _.jsxs)('div', {
                        ref: P,
                        className: (0, m.$)(iG().root, iJ().root, u, { [iG().root_visible]: I, [iG().root_withEntryPointButton]: x.withEntryPointButton }),
                        'aria-hidden': !I,
                        inert: !I,
                        'data-test-id': y.e8.vibe.VIBE_PAGE_CONTEXT_BLOCK,
                        children: [
                            t && d && (0, _.jsx)('div', { className: (0, m.$)(iJ().staticContext, iG().context), children: d }),
                            W,
                            t &&
                                a &&
                                !S &&
                                (0, _.jsx)(k.t, {
                                    className: (0, m.$)(iG().button, iJ().resetButton),
                                    radius: 'round',
                                    onClick: O,
                                    'aria-label': g({ id: 'interface-actions.reset-context' }, { context: t }),
                                    tabIndex: n ? -1 : void 0,
                                    'data-test-id': y.e8.vibe.RESET_VIBE_CONTEXT_BUTTON,
                                    children: (0, _.jsx)(Q.t, {
                                        variant: 'close',
                                        size: 'xs',
                                        'aria-hidden': !0,
                                        'data-test-id': y.e8.vibe.RESET_VIBE_CONTEXT_BUTTON_ICON,
                                    }),
                                }),
                        ],
                    });
                });
            var i4 = i(70134),
                i9 = i(38035),
                i6 = i(19388),
                i7 = i(25555),
                i3 = i(93091),
                ae = i(27817),
                at = i(64546),
                ai = i(6215),
                aa = i(54243),
                an = i(64247);
            let ar = (0, p.PA)((e) => {
                let { artist: t, className: i, iconClassName: a, likeActiveClassName: n } = e,
                    {
                        experiments: r,
                        user: s,
                        library: o,
                        pinsCollection: l,
                        settings: { isMobile: d },
                    } = (0, X.g)(),
                    c = r.checkExperiment($.z.WebNextWaveLikesAndShares, 'on'),
                    { shareLink: u, pathname: p } = (0, tL.b)('/artist/:artistId', { params: { artistId: t.id } }),
                    v = o.isArtistLiked(t.id),
                    b = (0, i7.I)({
                        action: async () => (await o.toggleArtistLike({ entityId: t.id, userId: s.account.data.uid })) === i6.f.OK,
                        notification: (0, _.jsx)(aa.T, { artist: { ...t, url: p, isLiked: !v } }),
                    }),
                    h = (0, ai.E)(t.id),
                    x = l.isPinned(h),
                    g = (0, i7.I)({
                        action: async () => !!(await l.toggleArtistPin({ id: t.id }, h)),
                        notification: (0, _.jsx)(an.l, { artist: { ...t, url: p, isPinned: !x } }),
                    });
                return (0, _.jsxs)(_.Fragment, {
                    children: [
                        !d && (0, _.jsx)(at.WithOffline, { fallback: (0, _.jsx)(ae.L, { className: i, iconClassName: a, onClick: g, isPinned: x }) }),
                        c &&
                            (0, _.jsxs)(_.Fragment, {
                                children: [
                                    (0, _.jsx)(at.WithOffline, {
                                        fallback: (0, _.jsx)(i3.T, {
                                            className: (0, m.$)(i, v && n),
                                            iconClassName: a,
                                            onClick: b,
                                            isLiked: v,
                                            disabled: !s.isAuthorized || !t.isAvailable,
                                        }),
                                    }),
                                    (0, _.jsx)(tD.H, {
                                        withNotification: !d,
                                        className: i,
                                        iconClassName: a,
                                        shareLink: u,
                                        entityMeta: { variant: tR.Y.ARTIST, id: t.id, title: t.name, path: p },
                                        withSubmenu: !1,
                                    }),
                                ],
                            }),
                    ],
                });
            });
            var as = i(91927),
                ao = i(67174),
                al = i(554),
                ad = i(18243),
                ac = i(99007),
                au = i(30832),
                a_ = i(6322);
            let am = (0, p.PA)((e) => {
                var t;
                let { playlist: i, className: a, iconClassName: n, likeActiveClassName: r, shareMenuClassName: s, ownerName: o } = e,
                    {
                        experiments: l,
                        user: d,
                        library: c,
                        pinsCollection: u,
                        settings: { isMobile: p },
                    } = (0, X.g)(),
                    v = l.checkExperiment($.z.WebNextWaveLikesAndShares, 'on'),
                    b = i.uuid ? '/playlists/:playlistUuid' : '/users/:userId/playlists/:kind',
                    h = { playlistUuid: null != (t = i.uuid) ? t : '', userId: i.uid, kind: i.kind },
                    { shareLink: x, pathname: g } = (0, tL.b)(b, { params: h }),
                    { href: A } = (0, ao.u)(b, { params: h }),
                    C = i.kind === ac.j.LIKE,
                    y = d.isAuthorized && i.uid === d.account.data.uid,
                    f = (i.visibility === as.L.PUBLIC || C) && i.isAvailable,
                    j = c.isPlaylistLiked((0, al.m)(i)),
                    N = (0, i7.I)({
                        action: async () =>
                            (await c.togglePlaylistLike({ entityId: (0, al.m)(i), userId: d.account.data.uid, ownerId: i.uid, kindId: i.kind })) === i6.f.OK,
                        notification: (0, _.jsx)(au.T, { playlist: { ...i, url: A, isLiked: !j } }),
                    }),
                    T = (0, ad.f)(i),
                    k = u.isPinned(T),
                    w = (0, i7.I)({
                        action: async () => !!(await u.togglePlaylistPin({ uid: i.uid, kind: i.kind }, T)),
                        notification: (0, _.jsx)(a_.l, { playlist: { ...i, url: A, isPinned: !k } }),
                    });
                return (0, _.jsxs)(_.Fragment, {
                    children: [
                        !p && (0, _.jsx)(ae.L, { className: a, iconClassName: n, onClick: w, isPinned: k }),
                        v && !y && !C && (0, _.jsx)(i3.T, { className: (0, m.$)(a, j && r), iconClassName: n, onClick: N, isLiked: j, disabled: !d.isAuthorized }),
                        v &&
                            (0, _.jsx)(tD.H, {
                                withNotification: !p,
                                withSubmenu: !p,
                                className: a,
                                iconClassName: n,
                                shareLink: x,
                                menuClassName: s,
                                disabled: !f,
                                entityMeta: { variant: tR.Y.PLAYLIST, playlistOwnerName: o, playlistOwnerUid: i.uid, id: i.kind, title: i.title, path: g },
                            }),
                    ],
                });
            });
            var ap = i(65654);
            let av = (0, p.PA)((e) => {
                var t;
                let { track: i, className: a, iconClassName: n, likeActiveClassName: r, shareMenuClassName: s, artistName: o, artistId: l } = e,
                    {
                        experiments: d,
                        user: c,
                        library: u,
                        settings: { isMobile: p },
                    } = (0, X.g)(),
                    v = d.checkExperiment($.z.WebNextWaveLikesAndShares, 'on'),
                    b = i.albumId ? '/album/:albumId/track/:trackId' : '/track/:trackId',
                    { shareLink: h, pathname: x } = (0, tL.b)(b, { params: { albumId: null != (t = i.albumId) ? t : '', trackId: i.id } }),
                    g = u.isTrackLiked(i.id),
                    A = (0, i7.I)({
                        action: async () => (await u.toggleTrackLike({ entityId: i.id, userId: c.account.data.uid, albumId: i.albumId })) === i6.f.OK,
                        notification: (0, _.jsx)(ap.T, { track: { ...i, isLiked: !g } }),
                    });
                return v
                    ? (0, _.jsxs)(_.Fragment, {
                          children: [
                              (0, _.jsx)(at.WithOffline, {
                                  fallback: (0, _.jsx)(i3.T, { className: (0, m.$)(a, g && r), iconClassName: n, onClick: A, isLiked: g, disabled: !c.isAuthorized }),
                              }),
                              i.isNonUserGenerated &&
                                  (0, _.jsx)(tD.H, {
                                      withNotification: !p,
                                      withSubmenu: !p,
                                      className: a,
                                      iconClassName: n,
                                      shareLink: h,
                                      menuClassName: s,
                                      entityMeta: {
                                          variant: tR.Y.TRACK,
                                          trackArtistName: o,
                                          trackArtistId: l,
                                          id: i.id,
                                          title: i.title,
                                          path: x,
                                          trackAlbumId: i.albumId,
                                      },
                                  }),
                          ],
                      })
                    : null;
            });
            var ab = i(2147),
                ah = i(21869);
            let ax = (0, p.PA)((e) => {
                    let { target: t, vibe: i } = e,
                        { experiments: a } = (0, X.g)(),
                        n = a.checkExperiment($.z.WebNextWaveLikesAndShares, 'on'),
                        r = (0, ab.K)(i);
                    if (i)
                        return (0, _.jsxs)(_.Fragment, {
                            children: [
                                (0, _.jsx)(ah.S, { vibe: i, onLikeClick: r, className: iJ().menuItem, iconClassName: iJ().menuItemIcon }),
                                n && (0, _.jsx)(i4.u, { vibe: i, className: iJ().menuItem, iconClassName: iJ().menuItemIcon }),
                            ],
                        });
                    switch (t.type) {
                        case iH.K.Album:
                            return (0, _.jsx)(i9.z, {
                                className: iJ().menuItem,
                                likeActiveClassName: iJ().menuItem_active,
                                iconClassName: iJ().menuItemIcon,
                                shareMenuClassName: iJ().shareMenu,
                                album: t.data,
                                artistName: t.data.artistName,
                                artistId: t.data.artistId,
                            });
                        case iH.K.Artist:
                            return (0, _.jsx)(ar, {
                                className: iJ().menuItem,
                                likeActiveClassName: iJ().menuItem_active,
                                iconClassName: iJ().menuItemIcon,
                                artist: t.data,
                            });
                        case iH.K.Playlist:
                            return (0, _.jsx)(am, {
                                className: iJ().menuItem,
                                likeActiveClassName: iJ().menuItem_active,
                                iconClassName: iJ().menuItemIcon,
                                shareMenuClassName: iJ().shareMenu,
                                playlist: t.data,
                                ownerName: t.data.ownerName,
                            });
                        case iH.K.Various:
                            return (0, _.jsx)(av, {
                                className: iJ().menuItem,
                                likeActiveClassName: iJ().menuItem_active,
                                iconClassName: iJ().menuItemIcon,
                                shareMenuClassName: iJ().shareMenu,
                                track: t.data,
                                artistName: t.data.artistName,
                                artistId: t.data.artistId,
                            });
                    }
                }),
                ag = (0, p.PA)((e) => {
                    var t, i, a, n;
                    let { onClick: r, onKeyboardReset: s, ...o } = e,
                        l = (0, t_.e)(),
                        {
                            vibe: d,
                            sonataState: { contextType: c, contextId: u, entityMeta: m, isVibeContext: p },
                        } = (0, X.g)(),
                        h = (0, iU.D)(c, u),
                        x = c ? (null == l ? void 0 : l.state.currentContext.value) : void 0,
                        A = m
                            ? null == l || null == (i = l.state.queueState.currentEntity.value) || null == (t = i.sourceContext)
                                ? void 0
                                : t.data.sourceContextType
                            : void 0,
                        y = ((e, t) => {
                            var i, a, n, r, s, o, l, d, c, u, _, m, p, v, b, h, x, g, A, C, y;
                            switch (null != t ? t : null == e ? void 0 : e.sourceContextType) {
                                case iK.h.SEARCH:
                                case iK.h.MUSIC_HISTORY:
                                case iK.h.MUSIC_HISTORY_SEARCH:
                                case iK.h.DOWNLOADED_TRACKS:
                                case iK.h.USER_TRACKS:
                                case iK.h.ARTIST_FAMILIAR_FROM_WAVE:
                                case iK.h.ARTIST_MY_COLLECTION:
                                    return;
                            }
                            switch (null == e ? void 0 : e.type) {
                                case iH.K.Album: {
                                    let { meta: t } = e;
                                    return {
                                        type: e.type,
                                        data: {
                                            id: Number(t.id),
                                            title: null != (r = t.title) ? r : '',
                                            type: t.type,
                                            coverUri: t.coverUri,
                                            artistName: null == (a = t.artists) || null == (i = a[0]) ? void 0 : i.name,
                                            artistId: (null == (n = t.artists) ? void 0 : n[0]) ? String(t.artists[0].id) : void 0,
                                        },
                                    };
                                }
                                case iH.K.Artist: {
                                    let { meta: t } = e;
                                    return {
                                        type: e.type,
                                        data: {
                                            id: String(t.id),
                                            name: null == (s = t.artist) ? void 0 : s.name,
                                            coverUri: null == (l = t.artist) || null == (o = l.cover) ? void 0 : o.uri,
                                            isAvailable: !t.artist || (0, i$.f)(t.artist).available,
                                        },
                                    };
                                }
                                case iH.K.Various: {
                                    let { meta: t } = e;
                                    return {
                                        type: e.type,
                                        data: {
                                            id: String(t.id),
                                            albumId: null == (c = t.albums) || null == (d = c[0]) ? void 0 : d.id,
                                            title: null != (p = t.title) ? p : '',
                                            type: t.type,
                                            coverUri: t.coverUri,
                                            isNonUserGenerated: t.trackSource !== iX.J.UGC && t.trackSource !== iX.J.OWN_REPLACED_TO_UGC,
                                            artistName: null == (_ = t.artists) || null == (u = _[0]) ? void 0 : u.name,
                                            artistId: (null == (m = t.artists) ? void 0 : m[0]) ? String(t.artists[0].id) : void 0,
                                        },
                                    };
                                }
                                case iH.K.Playlist: {
                                    let { meta: t } = e,
                                        [i, a] = String(t.id).split(':'),
                                        n = null != (g = t.uid) ? g : Number(i),
                                        r = null != (A = t.kind) ? A : Number(a);
                                    if (!Number.isFinite(n) || !Number.isFinite(r)) return;
                                    return {
                                        type: e.type,
                                        data: {
                                            uid: n,
                                            kind: r,
                                            uuid: null != (C = t.playlistUuid) ? C : t.uuid,
                                            title: t.title,
                                            coverUri: (null == (v = t.cover) ? void 0 : v.uri) || (null == (h = t.cover) || null == (b = h.itemsUri) ? void 0 : b[0]),
                                            visibility: t.visibility,
                                            isAvailable: null == (y = t.available) || y,
                                            ownerName: null == (x = t.owner) ? void 0 : x.name,
                                        },
                                    };
                                }
                                default:
                                    return;
                            }
                        })(null == x ? void 0 : x.data, A),
                        { menuHeader: f, contextLabel: j } = ((e) => {
                            let { currentContext: t, context: i, target: a, isNonMusic: n, vibe: r } = e,
                                { formatMessage: s } = (0, b.A)(),
                                o = (null == a ? void 0 : a.type) === iH.K.Album && n,
                                l = (0, T.L)(() => {
                                    if (r)
                                        return r.stationType === e_.q7
                                            ? { description: s({ id: 'page.vibe-rooms' }) }
                                            : { title: r.title, description: r.getDescription() || s({ id: 'entity-names.my-vibe' }) };
                                    if (!a) return;
                                    let e = a.type === iH.K.Various ? a.data.title : (0, iq.T)(t).title,
                                        n = {
                                            [iH.K.Album]: s({ id: 'entity-names.album' }),
                                            [iH.K.Artist]: s({ id: 'entity-names.artist' }),
                                            [iH.K.Playlist]: s({ id: 'entity-names.playlist' }),
                                            [iH.K.Various]: s({ id: 'entity-names.track' }),
                                        };
                                    return { title: e, description: (o && i) || n[a.type] };
                                }),
                                d = a && !o && (null == l ? void 0 : l.title) ? ''.concat(l.description, ' • ').concat(l.title) : void 0;
                            return { menuHeader: l, contextLabel: d };
                        })({ currentContext: x, context: o.context, target: y, isNonMusic: null == m ? void 0 : m.isNonMusic, vibe: p ? d.meta : void 0 }),
                        N = (0, v.useCallback)((e) => (0, _.jsx)(i5, { ...o, ...e, onReset: r, onKeyboardReset: s, menuHeader: f }), [r, s, f, o]);
                    return p && (null == (a = d.meta) ? void 0 : a.stationType) === e_.q7
                        ? (0, _.jsx)(iz.w, { vibe: d.meta, context: o.context, className: iJ().menuItem, renderContextButton: N }, h)
                        : p && (null == (n = d.meta) ? void 0 : n.isLikeEnabled)
                          ? (0, _.jsx)(C.F, {
                                blockId: eL.U.VIBE_CONTEXT_MENU,
                                blockType: eL.U.VIBE_CONTEXT_MENU,
                                blockPosX: 1,
                                blockPosY: 1,
                                objectsCount: 1,
                                children: (0, _.jsx)(eQ.B, {
                                    objectType: g.DomainObjectType.Wave,
                                    objectId: d.meta.seedsId,
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    children: (0, v.createElement)(i5, { ...o, key: h, onReset: r, onKeyboardReset: s, menuHeader: f }, (0, _.jsx)(ax, { vibe: d.meta })),
                                }),
                            })
                          : (0, v.createElement)(
                                i5,
                                { ...o, key: h, onReset: r, onKeyboardReset: s, menuHeader: f, contextLabel: j },
                                y && (0, _.jsx)(ax, { target: y }),
                            );
                }),
                aA = (e) => {
                    var t;
                    return null != (t = e.fallbackMaxLines) ? t : e.maxLines;
                },
                aC = (e) => {
                    let [t, i] = (0, N.d)(),
                        [a, n] = (0, v.useState)(() => aA(e));
                    return (
                        (0, v.useEffect)(() => {
                            n(aA(e));
                        }, [e.fallbackMaxLines, e.maxLines]),
                        t3(t, e, n),
                        { setContainerRef: i, lineClamp: a }
                    );
                };
            var ay = i(76533),
                af = i.n(ay);
            let aj = (e) => {
                    let { className: t, textOptions: i, children: a } = e,
                        { setContainerRef: n, lineClamp: r } = aC(i);
                    return (0, _.jsx)('div', {
                        ref: n,
                        className: (0, m.$)(af().root, t),
                        'data-test-id': y.e8.vibe.VIBE_DYNAMIC_ARTISTS,
                        children: (0, v.cloneElement)(a, { lineClamp: r }),
                    });
                },
                aN = {
                    src: '/_next/static/media/q2v-glow-w120.545b57a2.webp',
                    height: 256,
                    width: 400,
                    blurDataURL:
                        'data:image/webp;base64,UklGRqIAAABXRUJQVlA4WAoAAAAQAAAABwAABAAAQUxQSCkAAAAAAAAAAAQGAwAACmZwcmMoBABY//zwxFEJAApmcHJjKAQAAAAABAYDAABWUDggUgAAANABAJ0BKggABQACQDglsAJ0AQKecygAAM40/H9kzfY+Z+sM7pacNzVoQYW7Td74a/OM4Fe8x38TaAkmYorJ8f/ljj7YoWf7Rs1KGyI+2UMYAAA=',
                    blurWidth: 8,
                    blurHeight: 5,
                },
                aT = {
                    src: '/_next/static/media/q2v-glow-w160.8298c76a.webp',
                    height: 256,
                    width: 480,
                    blurDataURL:
                        'data:image/webp;base64,UklGRpAAAABXRUJQVlA4WAoAAAAQAAAABwAAAwAAQUxQSCEAAAAAAAAABAoQCQEAXr66tKdXCwBevrq0p1cLAAAABAoQCQEAVlA4IEgAAABwAgCdASoIAAQAAkA4JagCdLoB+ADMAANw4e+AAPA/iwzdT4pvL/P0HDd2F+aSj/xLuL2EvZpjq49//Lk0QjxNYNZyPnGAAAA=',
                    blurWidth: 8,
                    blurHeight: 4,
                },
                ak = {
                    src: '/_next/static/media/q2v-glow-w200.083f9f6a.webp',
                    height: 256,
                    width: 560,
                    blurDataURL:
                        'data:image/webp;base64,UklGRowAAABXRUJQVlA4WAoAAAAQAAAABwAAAwAAQUxQSCEAAAAAAAACBw0SCwFovry4sqdcC2i+vLiyp1wLAAACBw0SCwEAVlA4IEQAAAAwAgCdASoIAAQAAkA4JagCdLoB+AAC0mp6wAD7tj89ezW31lQfL9Ep2xx5XXv3/yVEa5jeg64b/5zEpS8TYG9Xn0MAAA==',
                    blurWidth: 8,
                    blurHeight: 4,
                },
                aw = {
                    src: '/_next/static/media/q2v-glow-w240.f6d54ccc.webp',
                    height: 256,
                    width: 640,
                    blurDataURL:
                        'data:image/webp;base64,UklGRowAAABXRUJQVlA4WAoAAAAQAAAABwAAAgAAQUxQSBkAAAAAAAoVGyEnIQUA5PTo3NCbGAAKFRshJyEFAFZQOCBMAAAAEAIAnQEqCAADAAJAOCWwAnS6AAK6atPWAAD+5Fd+F7F7ZnOb/jizIDYf4H0mCwPjlN93vdgnAblF4rd/7/aahdCa/oh3KLor16AAAA==',
                    blurWidth: 8,
                    blurHeight: 3,
                },
                aP = {
                    src: '/_next/static/media/q2v-glow-w280.7c2ad614.webp',
                    height: 256,
                    width: 720,
                    blurDataURL:
                        'data:image/webp;base64,UklGRowAAABXRUJQVlA4WAoAAAAQAAAABwAAAgAAQUxQSBkAAAAAAA0VGyEnJQYN9vPo3dGsIAANFRshJyUGAFZQOCBMAAAA8AEAnQEqCAADAAJAOCWwAnS6AAK6anrAAP7p70/9qHMdtBL8ehO5QB7YgrSJTLVEsj/ladxbCW5ReK3mM/+DXVU8R/+wlvY1lfPAAA==',
                    blurWidth: 8,
                    blurHeight: 3,
                },
                aI = {
                    src: '/_next/static/media/q2v-glow-w320.1575fa84.webp',
                    height: 256,
                    width: 800,
                    blurDataURL:
                        'data:image/webp;base64,UklGRnwAAABXRUJQVlA4WAoAAAAQAAAABwAAAgAAQUxQSBkAAAAAKzU2NjY1KwmUs7Ozs7OUICs1NjY2NSsJAFZQOCA8AAAA8AEAnQEqCAADAAJAOCWoAnS6AAKzGhYAAPyiEQHNqxN0ejlvXz/4kFSd41MZX/y5HBD/ibPTCM/OMAAA',
                    blurWidth: 8,
                    blurHeight: 3,
                },
                aE = {
                    src: '/_next/static/media/q2v-glow-w360.f8103541.webp',
                    height: 256,
                    width: 880,
                    blurDataURL:
                        'data:image/webp;base64,UklGRmwAAABXRUJQVlA4WAoAAAAQAAAABwAAAQAAQUxQSBEAAAAAGFlfX19fWRgYWV9fX19ZGABWUDggNAAAAJABAJ0BKggAAgACQDglqAJ0ugADmAD+2Zo2qMc7X/xIKxB4Tb+X/ybb5/+QZ8C2F+7AAAA=',
                    blurWidth: 8,
                    blurHeight: 2,
                },
                aS = {
                    src: '/_next/static/media/q2v-glow-w400.551a3a87.webp',
                    height: 256,
                    width: 960,
                    blurDataURL:
                        'data:image/webp;base64,UklGRmwAAABXRUJQVlA4WAoAAAAQAAAABwAAAQAAQUxQSBEAAAAAHFtfX19fWxwcW19fX19bHABWUDggNAAAALABAJ0BKggAAgACQDglqAJ0ugAEZoAA/tmaNqjHO1/8SCpO8amMr/5Nt8//IM+BbC/dgAA=',
                    blurWidth: 8,
                    blurHeight: 2,
                },
                aB = (e, t) => ({ '--q2v-glow-image': 'url('.concat(e.src, ')'), '--q2v-glow-aspect-ratio': t }),
                aM = (0, p.PA)((e) => {
                    var t;
                    let { context: i, isResetAvailable: a, isHidden: n, onClick: r, className: s } = e,
                        { vibe: o, sonataState: l, main: d } = (0, X.g)(),
                        { formatMessage: c } = (0, b.A)(),
                        [u, p] = (0, N.d)(),
                        [h, x] = (0, N.d)();
                    t3(u, iW);
                    let g = (0, tt.g)(),
                        A = c({ id: 'interface-actions.reset-context' }, { context: i }),
                        C = (0, j.c)(() => {
                            (r(), g());
                        }),
                        f = !!(null == (t = o.meta) ? void 0 : t.isQ2V) && l.isVibeContext,
                        w = ((e, t, i) => {
                            let [a, n] = (0, v.useState)(null);
                            return (
                                (0, v.useLayoutEffect)(() => {
                                    if (!t || null === e) return void n(null);
                                    let i = () => {
                                        let { width: t } = e.getBoundingClientRect();
                                        t > 0 && n(t);
                                    };
                                    i();
                                    let a = new ResizeObserver(i);
                                    return (a.observe(e), () => a.disconnect());
                                }, [e, i, t]),
                                null === a
                                    ? void 0
                                    : ((e) =>
                                          e < 120
                                              ? aB(aN, '200 / 128')
                                              : e < 160
                                                ? aB(aT, '240 / 128')
                                                : e < 200
                                                  ? aB(ak, '280 / 128')
                                                  : e < 240
                                                    ? aB(aw, '320 / 128')
                                                    : e < 280
                                                      ? aB(aP, '360 / 128')
                                                      : e < 320
                                                        ? aB(aI, '400 / 128')
                                                        : e < 360
                                                          ? aB(aE, '440 / 128')
                                                          : aB(aS, '480 / 128'))(a)
                            );
                        })(h, f && a, i),
                        P = (0, T.L)(() =>
                            i
                                ? a
                                    ? (0, _.jsxs)(k.t, {
                                          ref: x,
                                          className: (0, m.$)(iG().button, { [iG().button_q2v]: f }),
                                          radius: 'xxxl',
                                          withHover: !0,
                                          withRipple: !f,
                                          onClick: C,
                                          'aria-label': A,
                                          'data-test-id': y.e8.vibe.RESET_VIBE_CONTEXT_BUTTON,
                                          children: [
                                              (0, _.jsx)(E.t, {
                                                  variant: 'span',
                                                  className: (0, m.$)(iG().context, { [iG().context_q2v]: f }),
                                                  lineClamp: 2,
                                                  children: i,
                                              }),
                                              (0, _.jsx)(Q.t, {
                                                  variant: 'close_filled',
                                                  size: 'xs',
                                                  className: iG().icon,
                                                  'data-test-id': y.e8.vibe.RESET_VIBE_CONTEXT_BUTTON_ICON,
                                              }),
                                          ],
                                      })
                                    : (0, _.jsx)('div', {
                                          className: iG().container,
                                          children: (0, _.jsx)(E.t, {
                                              variant: 'span',
                                              className: iG().context,
                                              lineClamp: 2,
                                              'data-test-id': y.e8.vibe.RESET_VIBE_CONTEXT_STATIC_TEXT,
                                              children: i,
                                          }),
                                      })
                                : null,
                        );
                    return (0, _.jsx)('div', {
                        className: (0, m.$)(iG().root, s, {
                            [iG().root_visible]: !n,
                            [iG().root_q2v]: f && !!w,
                            [iG().root_withEntryPointButton]: d.withEntryPointButton,
                        }),
                        style: w,
                        ref: p,
                        'aria-hidden': !!n,
                        inert: !!n,
                        children: P,
                    });
                });
            var aR = i(66499),
                aO = i.n(aR);
            let aL = (e) => {
                    let { title: t, hasCover: i, shouldLimitArtistText: a, className: n } = e,
                        r = i ? iR : iO,
                        { setContainerRef: s, lineClamp: o } = aC(a ? { ...r, maxFontSize: Math.min(r.maxFontSize, 72), fallbackMaxLines: 2 } : r);
                    return (0, _.jsx)('div', {
                        ref: s,
                        className: aO().artists,
                        children: (0, _.jsx)(E.t, { variant: 'span', className: n, lineClamp: o, children: t }),
                    });
                },
                aW = (e) => {
                    var t, i, a, n;
                    let { track: r, shouldLimitArtistText: s, classNames: o } = e,
                        l = null == (t = r.artists) ? void 0 : t[0],
                        // for PulseSync: BEGIN hide the artist cover in swipe previews
                        d = e.hideArtistCover ? void 0 : null != (n = null == (i = r.cutoutCover) ? void 0 : i.uri) ? n : null == l || null == (a = l.cutoutCover) ? void 0 : a.uri,
                        // for PulseSync: END hide the artist cover in swipe previews
                        c = iB(r).artistTitle;
                    return (0, _.jsxs)(_.Fragment, {
                        children: [
                            (0, _.jsx)('div', {
                                className: (0, m.$)(o.textContainer, { [o.textContainerWithCover]: !!d }),
                                children: (0, _.jsx)(aL, { title: c, hasCover: !!d, shouldLimitArtistText: s, className: o.artists }),
                            }),
                            l &&
                                d &&
                                (0, _.jsx)('div', {
                                    className: o.artistCover,
                                    children: (0, _.jsx)('div', {
                                        className: iD().root,
                                        children: (0, _.jsx)(w._, {
                                            className: iD().cover,
                                            src: d,
                                            fit: 'contain',
                                            size: 'orig',
                                            withAvatarReplace: !0,
                                            alt: '',
                                            withLoadingIndicator: !1,
                                        }),
                                    }),
                                }),
                        ],
                    });
                };
            var aV = i(11438);
            let aD = L.default.default(() =>
                    Promise.all([i.e(8522), i.e(8872), i.e(9622), i.e(8054)])
                        .then(i.bind(i, 43272))
                        .then((e) => ({ default: e.Wheel })),
                ),
                aF = L.default.default(() =>
                    Promise.all([i.e(8522), i.e(8872), i.e(9622), i.e(8054), i.e(7995)])
                        .then(i.bind(i, 57995))
                        .then((e) => ({ default: e.WheelWithBlades })),
                ),
                az = (0, p.PA)((e) => {
                    let {
                            experiments: t,
                            settings: { isMobile: i },
                        } = (0, X.g)(),
                        a = i && t.checkExperiment($.z.WebNextWavePauseState, 'on') ? aF : aD;
                    return (0, _.jsx)(a, { ...e });
                }),
                aU = (0, p.PA)((e) => {
                    let { withWizardRefresh: t } = e,
                        { experiments: i, wizard: a } = (0, X.g)(),
                        n = !!t && i.checkExperiment($.z.WebNextNewWaveWizard, 'on');
                    return (
                        (0, v.useEffect)(() => {
                            n && a.initializeRefresh();
                        }, [n, a]),
                        (0, v.useEffect)(() => {
                            a.canOpenMyVibeIntro && a.openMyVibeIntro();
                        }, [a.canOpenMyVibeIntro, a]),
                        null
                    );
                });
            var aK = i(85873),
                aH = i(6900),
                aX = i(59064),
                a$ = i.n(aX);
            let aq = (0, p.PA)(() => {
                let {
                        wizard: e,
                        settings: { isMobile: t },
                    } = (0, X.g)(),
                    { formatMessage: i } = (0, b.A)(),
                    a = (0, j.c)((t) => {
                        t || e.declineInvitation();
                    });
                return (0, _.jsxs)(aK.a, {
                    className: (0, m.$)((0, aH.J)(eU.S.Dark), a$().root, { [a$().root_mobile]: t }),
                    headerClassName: a$().header,
                    contentClassName: a$().content,
                    size: 'fitContent',
                    placement: t ? 'default' : 'center',
                    enableSwipe: !1,
                    closeOnOutsidePress: !1,
                    overlayColor: 'full',
                    restoreFocus: !1,
                    labelClose: i({ id: 'interface-actions.close' }),
                    open: e.introModal.isOpened,
                    onOpenChange: a,
                    onClose: e.declineInvitation,
                    closeButtonDataTestId: y.e8.wizard.WIZARD_INTRO_CLOSE_BUTTON,
                    'data-test-id': y.e8.wizard.WIZARD_INTRO_MODAL,
                    children: [
                        (0, _.jsx)(w._, {
                            src: 'avatars.mds.yandex.net/get-music-misc/70850/img.6a15a60535ffcf283a9da9e0/%%',
                            srcSet: ''.concat('avatars.mds.yandex.net/get-music-misc/70683/img.6a15a60f5d36c3160a7fb52a/%%', ' 2x'),
                            className: a$().image,
                            size: 375,
                            withAvatarReplace: !0,
                            withAspectRatio: !0,
                            fit: 'contain',
                            alt: '',
                            'aria-hidden': !0,
                        }),
                        (0, _.jsxs)('div', {
                            className: a$().text,
                            children: [
                                (0, _.jsx)(ec.t, { variant: 'h2', size: 'xl', className: a$().title, children: i({ id: 'wizard.title' }) }),
                                (0, _.jsx)(E.t, { variant: 'span', size: 'm', className: a$().description, children: i({ id: 'wizard.description' }) }),
                            ],
                        }),
                        (0, _.jsx)(k.t, {
                            className: a$().button,
                            color: 'primary',
                            size: 'm',
                            radius: 'xxxl',
                            onClick: e.acceptInvitation,
                            'data-test-id': y.e8.wizard.WIZARD_INTRO_CONFIRM_BUTTON,
                            children: i({ id: 'wizard.buttonText' }),
                        }),
                    ],
                });
            });
            var aY = i(17055),
                aG = i(50747);
            let aQ = (e) => {
                let t = (0, v.useCallback)(
                        (t) => {
                            var i;
                            return null != (i = null == e ? void 0 : e.onChange(t)) ? i : () => void 0;
                        },
                        [e],
                    ),
                    i = (0, v.useSyncExternalStore)(
                        t,
                        () => (null == e ? void 0 : e.value),
                        () => void 0,
                    );
                if (i && ((0, aY.b)(i.entity) || (0, aG.$)(i.entity))) return { pair: i, track: i.entity.data.meta };
            };
            var aJ = i(56014),
                aZ = i.n(aJ);
            let a0 = (e) => {
                    let {
                        layerRef: t,
                        trackRef: i,
                        view: a,
                    } = ((e) => {
                        let {
                                artistRef: t,
                                playerRef: i,
                                current: a,
                                previous: n,
                                next: r,
                                disabled: s,
                                canMoveForward: o,
                                canMoveBackward: l,
                                onNavigate: d,
                                onActiveChange: c,
                                renderArtist: u,
                                renderPlayer: _,
                            } = e,
                            m = (0, v.useRef)(null),
                            p = (0, v.useRef)(null),
                            b = (0, v.useRef)(null),
                            h = (0, v.useRef)(null),
                            x = (0, v.useRef)(!1),
                            g = (0, v.useRef)(!1),
                            [A, C] = (0, v.useState)(null),
                            y = null == a ? void 0 : a.pair,
                            f = (0, j.c)((e) => {
                                p.current && (p.current.style.transform = 'translate3d('.concat(e, 'px, 0, 0)'));
                            });
                        (0, v.useLayoutEffect)(() => {
                            f(A ? (A.settling ? A.offset : A.gesture.offset) : 0);
                        }, [f, A]);
                        let N = (0, j.c)(() => {
                                var e;
                                let i = b.current,
                                    a = h.current;
                                ((b.current = null),
                                    (h.current = null),
                                    i && (clearTimeout(i.timer), clearTimeout(i.deadline), void 0 !== i.frame && cancelAnimationFrame(i.frame)),
                                    a && (null == (e = t.current) ? void 0 : e.hasPointerCapture(a.pointerId)) && t.current.releasePointerCapture(a.pointerId),
                                    C(null),
                                    i && c(!1));
                            }),
                            T = (0, j.c)((e) => {
                                !e.rollingBack &&
                                    b.current === e &&
                                    e.animationDone &&
                                    (e.commandDone || e.changed) &&
                                    (!e.committed || e.changed || e.reducedMotion
                                        ? N()
                                        : ((e.rollingBack = !0), C({ gesture: e, offset: 0, settling: !0 }), (e.timer = setTimeout(N, e.duration))));
                            }),
                            k = (0, j.c)(function (e) {
                                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 'next',
                                    i = b.current;
                                if (!i) return void N();
                                if ('settle' === i.phase) return;
                                (void 0 !== i.frame && (cancelAnimationFrame(i.frame), (i.frame = void 0)), (i.phase = 'settle'), (i.committed = e));
                                let a = 'next' === t ? i.next : i.previous,
                                    n = e && a && !i.reducedMotion ? ('next' === t ? -i.width : i.width) : 0;
                                (C({ gesture: i, offset: n, settling: !0 }),
                                    (i.timer = setTimeout(() => {
                                        ((i.animationDone = !0), T(i));
                                    }, i.duration)),
                                    e
                                        ? ((x.current = !0),
                                          (i.deadline = setTimeout(() => {
                                              ((i.commandDone = !0), T(i));
                                          }, 5e3)),
                                          Promise.resolve()
                                              .then(() => d(t, i.current, a))
                                              .catch(() => void 0)
                                              .finally(() => {
                                                  ((x.current = !1), (i.commandDone = !0), T(i));
                                              }))
                                        : (i.commandDone = !0));
                            }),
                            w = (0, j.c)((e) => {
                                if ('touch' !== e.pointerType) {
                                    e.isPrimary && ((g.current = !1), k(!1));
                                    return;
                                }
                                if (!e.isPrimary) return void k(!1);
                                h.current ||
                                    x.current ||
                                    s ||
                                    !a ||
                                    ((g.current = !1), (h.current = { pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, startTime: e.timeStamp }));
                            }),
                            P = (0, j.c)((e) => {
                                var o;
                                if (s || !a || !t.current || !i.current) return null;
                                let l = t.current.getBoundingClientRect(),
                                    d = i.current.getBoundingClientRect(),
                                    c = null == (o = m.current) ? void 0 : o.getBoundingClientRect();
                                if (!(null == c ? void 0 : c.width) || !l.width) return null;
                                let p = (e) => ({ left: e.left - c.left, top: e.top - c.top, width: e.width, height: e.height }),
                                    v = [],
                                    b = (e, t) => {
                                        e && v.push({ position: t, artist: u(e), player: _(e) });
                                    };
                                (b(n, -1), b(a, 0), b(r, 1));
                                let h = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                                return {
                                    ...e,
                                    x: 0,
                                    offset: 0,
                                    width: c.width,
                                    artistWidth: l.width,
                                    phase: 'drag',
                                    current: a,
                                    previous: n,
                                    next: r,
                                    artist: p(l),
                                    player: p(d),
                                    cards: v,
                                    reducedMotion: h,
                                    duration: 280 * !h,
                                    animationDone: !1,
                                    commandDone: !1,
                                    changed: !1,
                                    committed: !1,
                                    rollingBack: !1,
                                };
                            }),
                            I = (0, j.c)((e) => {
                                var i, a;
                                let n = h.current;
                                if (!n || n.pointerId !== e.pointerId || (null == (i = b.current) ? void 0 : i.phase) === 'settle') return;
                                let r = e.clientX - n.startX,
                                    s = e.clientY - n.startY,
                                    d = b.current;
                                if (!d) {
                                    let i = ((e, t) =>
                                        10 > Math.max(Math.abs(e), Math.abs(t)) ? 'pending' : Math.abs(e) <= 1.2 * Math.abs(t) ? 'vertical' : 'horizontal')(r, s);
                                    if ('pending' === i) return;
                                    if ('vertical' === i || !(d = P(n))) return void N();
                                    ((b.current = d),
                                        (g.current = !0),
                                        null == (a = t.current) || a.setPointerCapture(e.pointerId),
                                        c(!0),
                                        C({ gesture: d, offset: 0, settling: !1 }));
                                }
                                d.x = r;
                                let u = r < 0 ? o : l,
                                    _ = r < 0 ? !!d.next : !!d.previous;
                                ((d.offset = ((e) => {
                                    let { dx: t, width: i, artistWidth: a, available: n, hasPreview: r, reducedMotion: s } = e;
                                    if (s) return 0;
                                    let o = n && r,
                                        l = o ? i : 0.15 * a;
                                    return Math.max(-l, Math.min(l, o ? t : t / 4));
                                })({ dx: r, width: d.width, artistWidth: d.artistWidth, available: u, hasPreview: _, reducedMotion: d.reducedMotion })),
                                    d.reducedMotion ||
                                        void 0 !== d.frame ||
                                        (d.frame = requestAnimationFrame(() => {
                                            ((d.frame = void 0), b.current === d && 'drag' === d.phase && f(d.offset));
                                        })));
                            }),
                            E = (0, j.c)((e) => {
                                var t;
                                let i = b.current;
                                if ((null == (t = h.current) ? void 0 : t.pointerId) !== e.pointerId || (null == i ? void 0 : i.phase) === 'settle') return;
                                if (!i) return void N();
                                i.x = e.clientX - i.startX;
                                let a = i.x < 0 ? 'next' : 'previous';
                                k(
                                    ((e) => {
                                        let { dx: t, elapsed: i, artistWidth: a, available: n } = e,
                                            r = Math.abs(t),
                                            s = r / Math.max(1, i);
                                        return n && (r >= Math.min(0.25 * a, 100) || (r >= 40 && s > 0.5));
                                    })({ dx: i.x, elapsed: e.timeStamp - i.startTime, artistWidth: i.artistWidth, available: 'next' === a ? o : l }),
                                    a,
                                );
                            }),
                            S = (0, j.c)((e) => {
                                var t, i;
                                (null == (t = h.current) ? void 0 : t.pointerId) === e.pointerId && (null == (i = b.current) ? void 0 : i.phase) !== 'settle' && k(!1);
                            });
                        return (
                            (0, v.useEffect)(() => {
                                let e = t.current;
                                if (!e) return;
                                let i = (e) => {
                                        'touch' !== e.pointerType || e.isPrimary || k(!1);
                                    },
                                    a = (e) => {
                                        g.current && 0 !== e.detail && ((g.current = !1), e.preventDefault(), e.stopPropagation());
                                    },
                                    n = (t) => {
                                        t.target === e && S(t);
                                    };
                                return (
                                    e.addEventListener('pointerdown', w),
                                    e.addEventListener('lostpointercapture', n),
                                    e.addEventListener('click', a, !0),
                                    window.addEventListener('pointermove', I),
                                    window.addEventListener('pointerup', E),
                                    window.addEventListener('pointerdown', i),
                                    window.addEventListener('resize', N),
                                    window.addEventListener('blur', N),
                                    window.addEventListener('pointercancel', S),
                                    () => {
                                        (e.removeEventListener('pointerdown', w),
                                            e.removeEventListener('lostpointercapture', n),
                                            e.removeEventListener('click', a, !0),
                                            window.removeEventListener('pointermove', I),
                                            window.removeEventListener('pointerup', E),
                                            window.removeEventListener('pointerdown', i),
                                            window.removeEventListener('resize', N),
                                            window.removeEventListener('blur', N),
                                            window.removeEventListener('pointercancel', S),
                                            N());
                                    }
                                );
                            }, [t, S, w, I, E, N, k]),
                            (0, v.useEffect)(() => {
                                if (s) return void N();
                                let e = b.current;
                                if (e) {
                                    if (y !== e.current.pair) {
                                        let t = e.x < 0 ? e.next : e.previous;
                                        'settle' === e.phase && e.committed && y && (!t || y === t.pair) ? ((e.changed = !0), T(e)) : N();
                                    }
                                } else N();
                            }, [y, s, T, N]),
                            { layerRef: m, trackRef: p, view: A }
                        );
                    })(e);
                    return (0, _.jsx)('div', {
                        ref: t,
                        className: aZ().viewport,
                        'aria-hidden': !0,
                        inert: !0,
                        'data-test-id': y.Xk.vibe.VIBE_SWIPE_PREVIEW,
                        children: (0, _.jsx)('div', {
                            ref: i,
                            className: aZ().track,
                            style: { transitionDuration: (null == a ? void 0 : a.settling) ? ''.concat(a.gesture.duration, 'ms') : '0s' },
                            children:
                                a &&
                                a.gesture.cards
                                    .filter((e) => !a.gesture.reducedMotion || 0 === e.position)
                                    .map((e) =>
                                        (0, _.jsxs)(
                                            'div',
                                            {
                                                className: aZ().card,
                                                style: { transform: 'translate3d('.concat(e.position * a.gesture.width, 'px, 0, 0)') },
                                                children: [
                                                    (0, _.jsx)('div', { className: aZ().artist, style: a.gesture.artist, children: e.artist }),
                                                    (0, _.jsx)('div', { className: aZ().player, style: a.gesture.player, children: e.player }),
                                                ],
                                            },
                                            e.position,
                                        ),
                                    ),
                        }),
                    });
                },
                a1 = (0, p.PA)((e) => {
                    var t;
                    let { artistRef: i, playerRef: a, disabled: n, onActiveChange: r, renderArtist: s, renderPlayer: o } = e,
                        { sonataState: l, advert: d } = (0, X.g)(),
                        c = (() => {
                            let e = (0, t_.e)(),
                                { sonataState: t, advert: i } = (0, X.g)(),
                                a = null == e ? void 0 : e.state.queueState,
                                n = aQ(null == a ? void 0 : a.currentEntity),
                                r = aQ(null == a ? void 0 : a.prevEntity);
                            return {
                                current: n,
                                previous: r,
                                next: aQ(null == a ? void 0 : a.nextEntity),
                                navigate: (0, j.c)(async (n, r, s) => {
                                    if (!e || !a || a.currentEntity.value !== r.pair || i.isAdvertShown || t.isGenerativeContext || t.isPaused) return !1;
                                    if ('previous' === n)
                                        if (!t.canMoveBackward || (s && s.pair !== a.prevEntity.value)) return !1;
                                        else await e.moveBackward(void 0, { restartCurrentTrack: !1 });
                                    else {
                                        if (!t.canMoveForward || (s && s.pair !== a.nextEntity.value)) return !1;
                                        await e.moveForward();
                                    }
                                    let o = a.currentEntity.value;
                                    return !!(o && o !== r.pair && (!s || o === s.pair));
                                }),
                            };
                        })(),
                        u = (0, ti.D)(),
                        m = (0, j.c)(async (e, t, i) => {
                            (await c.navigate(e, t, i)) &&
                                u({ actionType: 'next' === e ? g.ActionType.Skip : g.ActionType.Backskip, userInteractionType: g.UserInteractionType.Swipe });
                        }),
                        p = (0, v.useCallback)((e) => s(e.track), [s]),
                        b = (0, v.useCallback)(
                            (e) => {
                                var t, i;
                                return o(
                                    e.track,
                                    e.pair === (null == (t = c.current) ? void 0 : t.pair) && l.duration ? ((null != (i = l.position) ? i : 0) / l.duration) * 100 : 0,
                                );
                            },
                            [o, null == (t = c.current) ? void 0 : t.pair, l],
                        );
                    return (0, _.jsx)(a0, {
                        artistRef: i,
                        playerRef: a,
                        current: c.current,
                        previous: c.previous,
                        next: c.next,
                        disabled: !0,
                        canMoveForward: l.canMoveForward,
                        canMoveBackward: l.canMoveBackward,
                        onNavigate: m,
                        onActiveChange: r,
                        renderArtist: p,
                        renderPlayer: b,
                    });
                });
            var a2 = i(49176),
                a8 = i(27277);
            let a5 = (e) => {
                    let { queueState: t, direction: i, batchSize: a } = e,
                        { trackIds: n, currentIndex: r } = t,
                        s = [],
                        o = 0,
                        l = 0;
                    'forward' === i ? ((o = r + 1), (l = Math.min(n.length - 1, o + a - 1))) : (o = Math.max(0, (l = r - 1) - a + 1));
                    for (let e = o; e <= l; e++) {
                        let t = n[e];
                        t && s.push(t);
                    }
                    return s;
                },
                a4 = (e) => {
                    let { queueState: t, backwardSize: i, forwardSize: a } = e,
                        n = Math.max(0, t.currentIndex - i),
                        r = Math.min(t.trackIds.length - 1, t.currentIndex + a),
                        s = [];
                    for (let e = n; e <= r; e++) {
                        let i = t.trackIds[e];
                        i && s.push(i);
                    }
                    return s;
                },
                a9 = (e) => {
                    let { queueState: t, direction: i, isRequested: a } = e,
                        n = 'forward' === i ? 1 : -1,
                        r = 0;
                    for (let e = t.currentIndex + n; e >= 0 && e < t.trackIds.length; e += n) {
                        let i = t.trackIds[e];
                        if (i && a(i)) r++;
                        else break;
                    }
                    return r <= 3;
                };
            var a6 = i(9519),
                a7 = i(93609),
                a3 = i(74567);
            let ne = 'viewedCards',
                nt = 'viewedBigCards';
            class ni extends a3.F {
                async addViewedIds(e) {
                    return this.executeTransaction((t) => {
                        let i = t.transaction([ne], 'readwrite').objectStore(ne);
                        return Promise.all(e.map((e) => i.put({ uid: this.uid, cardId: e }))).then(() => i.index('uid').count(this.uid));
                    })
                        .then((e) => ('number' == typeof e && e > 30 ? this.evictViewedCardsOverLimit() : Promise.resolve()))
                        .catch(a7.A);
                }
                async addViewedBigCards(e) {
                    return this.executeTransaction((t) => {
                        let i = t.transaction([nt], 'readwrite').objectStore(nt);
                        return Promise.all(e.flatMap((e) => e.bigCardIds.map((t) => ({ uid: this.uid, cardId: e.cardId, bigCardId: t }))).map((e) => i.put(e))).then(() =>
                            i.index('uid').count(this.uid),
                        );
                    })
                        .then((e) => ('number' == typeof e && e > 30 ? this.evictViewedBigCardsOverLimit() : Promise.resolve()))
                        .catch(a7.A);
                }
                async getViewedIds() {
                    return this.executeTransaction((e) => e.getAllFromIndex(ne, 'uid', this.uid).then((e) => e.map((e) => e.cardId)), { defaultValue: [] }).catch(
                        () => [],
                    );
                }
                async getViewedBigCards() {
                    return this.executeTransaction(
                        (e) =>
                            e.getAllFromIndex(nt, 'uid', this.uid).then((e) => {
                                let t = new Map();
                                return (
                                    e.forEach((e) => {
                                        var i;
                                        let a = null != (i = t.get(e.cardId)) ? i : [];
                                        (a.push(e.bigCardId), t.set(e.cardId, a));
                                    }),
                                    Array.from(t.entries()).map((e) => {
                                        let [t, i] = e;
                                        return { cardId: t, bigCardIds: i };
                                    })
                                );
                            }),
                        { defaultValue: [] },
                    ).catch(() => []);
                }
                async clearSentIds(e) {
                    return this.executeTransaction((t) => {
                        let i = t.transaction([ne], 'readwrite').objectStore(ne);
                        return Promise.all(e.map((e) => i.delete([this.uid, e]))).then(a7.A);
                    }).catch(a7.A);
                }
                async clearSentBigCards(e) {
                    return this.executeTransaction((t) => {
                        let i = t.transaction([nt], 'readwrite').objectStore(nt);
                        return Promise.all(e.flatMap((e) => e.bigCardIds.map((t) => [this.uid, e.cardId, t])).map((e) => i.delete(e))).then(a7.A);
                    }).catch(a7.A);
                }
                async evictViewedCardsOverLimit() {
                    return this.executeTransaction((e) => {
                        let t = e.transaction([ne], 'readwrite').objectStore(ne).index('uid');
                        return t.count(this.uid).then((e) => {
                            if (e <= 30) return Promise.resolve();
                            let i = e - 30,
                                a = 0,
                                n = (e) =>
                                    !e || a >= i
                                        ? Promise.resolve()
                                        : (a++,
                                          e
                                              .delete()
                                              .then(() => e.continue())
                                              .then(n));
                            return t.openCursor(this.uid).then(n);
                        });
                    }).catch(a7.A);
                }
                async evictViewedBigCardsOverLimit() {
                    return this.executeTransaction((e) => {
                        let t = e.transaction([nt], 'readwrite').objectStore(nt).index('uid');
                        return t.count(this.uid).then((e) => {
                            if (e <= 30) return Promise.resolve();
                            let i = e - 30,
                                a = 0,
                                n = (e) =>
                                    !e || a >= i
                                        ? Promise.resolve()
                                        : (a++,
                                          e
                                              .delete()
                                              .then(() => e.continue())
                                              .then(n));
                            return t.openCursor(this.uid).then(n);
                        });
                    }).catch(a7.A);
                }
                constructor(e) {
                    (super({
                        dbName: 'music_words',
                        dbVersion: 2,
                        onUpgrade: (e) => {
                            (e.objectStoreNames.contains(ne) || e.createObjectStore(ne, { keyPath: ['uid', 'cardId'] }).createIndex('uid', 'uid', { unique: !1 }),
                                e.objectStoreNames.contains(nt) ||
                                    e.createObjectStore(nt, { keyPath: ['uid', 'cardId', 'bigCardId'] }).createIndex('uid', 'uid', { unique: !1 }));
                        },
                    }),
                        (0, a6._)(this, 'uid', void 0),
                        (this.uid = e));
                }
            }
            var na = i(76666),
                nn = i(29595),
                nr = i(74965),
                ns = i(66943);
            let no = (e) => {
                let { card: t, onClose: i } = e,
                    { notify: a } = (0, nr.l)(),
                    [n, r] = (0, v.useState)(null),
                    { formatMessage: s } = (0, b.A)(),
                    o = (0, j.c)((e) => {
                        (r(e), setTimeout(() => r(null), 3e3));
                    }),
                    l = (0, j.c)(async (e, n) => {
                        if (t && !t.isFeedbackPending)
                            try {
                                (await t.sendFeedback(e), i(), n && o(n));
                            } catch (e) {
                                a((0, _.jsx)(ns.h, { error: s({ id: 'error-messages.error-during-action' }) }), { containerId: nn.u.ERROR });
                            }
                    });
                return {
                    handleLike: (0, j.c)(async () => {
                        (null == t ? void 0 : t.isLiked) ? await l(na.a.NEUTRAL) : await l(na.a.LIKE, s({ id: 'words.like-feedback' }));
                    }),
                    handleDislike: (0, j.c)(async () => {
                        await l(na.a.DISLIKE, s({ id: 'words.dislike-feedback' }));
                    }),
                    feedbackMessage: n,
                };
            };
            var nl = i(69850),
                nd = i.n(nl);
            function nc() {
                return (nc = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var i = arguments[t];
                              for (var a in i) ({}).hasOwnProperty.call(i, a) && (e[a] = i[a]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let nu = function (e) {
                return v.createElement(
                    'svg',
                    nc({ viewBox: '0 0 20 20', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' }, e),
                    s ||
                        (s = v.createElement('path', {
                            d: 'M10.0002 0.3125C7.25741 0.3125 4.69896 2.90254 2.43499 6.67723C0.171015 10.4519 -0.760012 14.016 0.707594 16.2922C2.17517 18.5683 5.69374 19.6874 9.99984 19.6875L10.0002 19.6875C14.3063 19.6874 17.8248 18.5683 19.2924 16.2922C20.76 14.016 19.829 10.4519 17.565 6.67723C15.3011 2.90269 12.7429 0.3125 10.0002 0.3125Z',
                            fill: 'currentColor',
                        })),
                );
            };
            function n_() {
                return (n_ = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var i = arguments[t];
                              for (var a in i) ({}).hasOwnProperty.call(i, a) && (e[a] = i[a]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let nm = function (e) {
                return v.createElement(
                    'svg',
                    n_({ width: 28, height: 28, viewBox: '0 0 28 28', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' }, e),
                    o ||
                        (o = v.createElement('path', {
                            fillRule: 'evenodd',
                            clipRule: 'evenodd',
                            d: 'M9.42032 25.4019C9.14037 21.0934 5.66809 17.6882 1.42578 17.6882V16.5741C5.8511 16.5741 9.43853 12.8687 9.43853 8.29785H10.5171C10.5171 12.8687 14.1045 16.5741 18.5299 16.5741V17.6882C14.2876 17.6882 10.8153 21.0934 10.5353 25.4019H9.42032Z',
                            fill: 'currentColor',
                        })),
                    l ||
                        (l = v.createElement('path', {
                            d: 'M19.8267 3.83H21.4167L23.9567 11H22.7067L22.0467 9.12H19.0267L18.3667 11H17.2967L19.8267 3.83ZM21.6767 8.08L20.5367 4.85L19.3967 8.08H21.6767ZM27.0991 3.83V11H25.8891V3.83H27.0991Z',
                            fill: 'currentColor',
                        })),
                );
            };
            function np() {
                return (np = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var i = arguments[t];
                              for (var a in i) ({}).hasOwnProperty.call(i, a) && (e[a] = i[a]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let nv = function (e) {
                return v.createElement(
                    'svg',
                    np({ viewBox: '0 0 12 12', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' }, e),
                    d || (d = v.createElement('path', { d: 'M6 0C6 3.31 3.31 6 0 6C3.31 6 6 8.69 6 12C6 8.69 8.69 6 12 6C8.69 6 6 3.31 6 0Z', fill: 'currentColor' })),
                );
            };
            function nb() {
                return (nb = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var i = arguments[t];
                              for (var a in i) ({}).hasOwnProperty.call(i, a) && (e[a] = i[a]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let nh = function (e) {
                    return v.createElement(
                        'svg',
                        nb({ width: 28, height: 28, viewBox: '0 0 28 28', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' }, e),
                        c ||
                            (c = v.createElement('path', {
                                fillRule: 'evenodd',
                                clipRule: 'evenodd',
                                d: 'M9.42032 25.4029C9.14037 21.0944 5.66809 17.6891 1.42578 17.6891V16.5751C5.8511 16.5751 9.43853 12.8697 9.43853 8.29883H10.5171C10.5171 12.8697 14.1045 16.5751 18.5299 16.5751V17.6891C14.2876 17.6891 10.8153 21.0944 10.5353 25.4029H9.42032Z',
                                fill: 'currentColor',
                            })),
                        u ||
                            (u = v.createElement('path', {
                                fillRule: 'evenodd',
                                clipRule: 'evenodd',
                                d: 'M22.4961 12.0999C22.3406 9.70631 20.4115 7.81449 18.0547 7.81449V7.19557C20.5132 7.19557 22.5062 5.13701 22.5062 2.59766H23.1054C23.1054 5.13701 25.0984 7.19557 27.5569 7.19557V7.81449C25.2001 7.81449 23.2711 9.70631 23.1155 12.0999H22.4961Z',
                                fill: 'currentColor',
                            })),
                    );
                },
                nx = (0, p.PA)((e) => {
                    let { className: t, dimmed: i, isFact: a } = e,
                        { experiments: n } = (0, X.g)(),
                        r = n.checkExperiment($.z.WebNextWaveScreenWordsInWave, 'on_with_onyx'),
                        s = n.checkExperiment($.z.WebNextWaveScreenWordsInWave, 'on'),
                        o = r && i,
                        l = (0, T.L)(() =>
                            r
                                ? (0, _.jsx)(nu, { className: (0, m.$)(nd().icon, nd().icon_okniks) })
                                : s
                                  ? a && !i
                                      ? (0, _.jsx)(nm, { className: (0, m.$)(nd().icon, nd().icon_sparkles) })
                                      : (0, _.jsx)(nh, { className: (0, m.$)(nd().icon, nd().icon_sparkles) })
                                  : void 0,
                        );
                    return (0, _.jsxs)('div', {
                        className: (0, m.$)(nd().root, { [nd().root_dimmed]: i }, t),
                        'aria-hidden': !0,
                        'data-test-id': y.Kq.words.WORDS_AI_BADGE,
                        children: [
                            (0, _.jsx)(w._, {
                                src: 'avatars.mds.yandex.net/get-music-misc/2413828/img.69c13075ab25d7410604f669/%%',
                                size: 200,
                                withAvatarReplace: !0,
                                withLoadingIndicator: !1,
                                className: nd().glow,
                            }),
                            l,
                            o &&
                                (0, _.jsxs)('div', {
                                    className: nd().sparkles,
                                    children: [
                                        (0, _.jsx)(nv, { className: nd().sparkle }),
                                        (0, _.jsx)(nv, { className: nd().sparkle }),
                                        (0, _.jsx)(nv, { className: nd().sparkle }),
                                        (0, _.jsx)(nv, { className: nd().sparkle }),
                                    ],
                                }),
                        ],
                    });
                });
            var ng = i(24190),
                nA = i.n(ng);
            let nC = (e) => {
                let { children: t } = e;
                return (0, _.jsx)('div', {
                    className: nA().root,
                    children: (0, _.jsx)(E.t, { variant: 'span', type: 'text', size: 'l', weight: 'medium', className: nA().text, children: t }),
                });
            };
            var ny = i(67758),
                nf = i.n(ny);
            let nj = (e) => {
                    let { url: t, title: i, className: a, ref: n } = e,
                        r = (0, eJ.S)(),
                        s = (0, j.c)((e) => {
                            (e.stopPropagation(), r({ to: g.AppScreen.Link, deepLink: t }));
                        }),
                        o = (0, j.c)((e) => {
                            e.stopPropagation();
                        });
                    return (0, _.jsx)(tC.N, {
                        ref: n,
                        href: t,
                        className: a,
                        onClick: s,
                        onKeyDown: o,
                        'data-test-id': y.Kq.words.WORDS_CARD_ACTION,
                        children: (0, _.jsx)(E.t, { variant: 'span', type: 'text', size: 'l', weight: 'medium', children: i }),
                    });
                },
                nN = (e) => {
                    let { url: t, title: i, className: a, analyticObjectId: n } = e,
                        r = (0, eZ.D)(),
                        { object: s } = (0, R.j)(),
                        o = (0, _.jsx)(nj, { ref: r, url: t, title: i, className: a });
                    return s ? (0, _.jsx)(eQ.B, { ...s, objectId: null != n ? n : s.objectId, objectPosY: 1, children: o }) : o;
                },
                nT = (e) => {
                    let { actionType: t, onClick: i, children: a, ...n } = e,
                        r = (0, ti.D)(),
                        s = (0, j.c)((e) => {
                            (r({ actionType: t, userInteractionType: g.UserInteractionType.Tap }), null == i || i(e));
                        });
                    return (0, _.jsx)(k.t, { onClick: s, ...n, children: a });
                },
                nk = (e) => {
                    let { url: t, className: i, children: a } = e,
                        n = (0, eJ.S)(),
                        r = (0, j.c)(() => {
                            n({ to: g.AppScreen.Link, deepLink: t });
                        });
                    return (0, _.jsx)(tC.N, { href: t, className: i, onClick: r, 'data-test-id': y.Kq.words.WORDS_CARD_LINK, children: a });
                };
            var nw = i(25871),
                nP = i.n(nw);
            let nI = (e) => {
                let { className: t } = e;
                return (0, _.jsx)('div', {
                    className: (0, m.$)(nP().root, t),
                    'data-test-id': y.Kq.words.WORDS_CARD_POPOVER_DISCLAIMER,
                    children: (0, _.jsx)(E.t, {
                        variant: 'div',
                        type: 'text',
                        size: 's',
                        weight: 'medium',
                        className: nP().description,
                        'data-test-id': y.Kq.words.WORDS_CARD_POPOVER_DISCLAIMER_AI_TEXT,
                        children: (0, _.jsx)(M.A, { id: 'words.ai-description' }),
                    }),
                });
            };
            var nE = i(64310),
                nS = i(81933),
                nB = i.n(nS);
            let nM = (e) => {
                    let { isActive: t } = e;
                    return (0, _.jsxs)('div', {
                        className: nB().root,
                        'aria-busy': t,
                        'aria-live': t ? 'polite' : 'off',
                        children: [
                            (0, _.jsxs)('div', {
                                className: nB().topGroup,
                                children: [
                                    (0, _.jsx)(nE.n, { isActive: t, className: nB().line, textClassName: nB().topLinePrimary }),
                                    (0, _.jsx)(nE.n, { isActive: t, className: nB().line, textClassName: nB().topLineSecondary }),
                                ],
                            }),
                            (0, _.jsx)(nE.n, { isActive: t, className: nB().main, textClassName: nB().mainLine }),
                            (0, _.jsx)(nE.n, { isActive: t, className: nB().bottom, textClassName: nB().bottomLine }),
                        ],
                    });
                },
                nR = (e) => {
                    let { text: t, forwardRef: i } = e,
                        a = (0, eZ.D)(),
                        n = (0, e0.SV)([a, i]);
                    return (0, _.jsx)(E.t, { ref: n, variant: 'div', className: nf().message, 'data-test-id': y.Kq.words.WORDS_CARD_FULLSCREEN_MESSAGE, children: t });
                },
                nO = (0, v.forwardRef)((e, t) => (0, _.jsx)(nR, { forwardRef: t, ...e })),
                nL = (0, p.PA)((e) => {
                    var t, i;
                    let { card: a, feedbackMessage: n, onLike: r, onDislike: s, onClose: o, onScreenClosed: l } = e,
                        { words: d } = (0, X.g)(),
                        { formatMessage: c } = (0, b.A)(),
                        u = null != n ? n : null == (t = d.activeBigCard) ? void 0 : t.text,
                        p = null != (i = d.activeBigCardId) ? i : '',
                        h = (0, v.useRef)(null),
                        x = (0, v.useRef)(null),
                        [A, f] = (0, v.useState)(!1);
                    (0, te.u)();
                    let N = (0, T.L)(() => {
                        var e, t, i;
                        return (null == (t = d.activeBigCard) || null == (e = t.actions) ? void 0 : e.length)
                            ? d.activeBigCard.actions
                            : null != (i = null == a ? void 0 : a.actions)
                              ? i
                              : [];
                    });
                    (0, v.useEffect)(() => () => l(), [l]);
                    let P = (0, j.c)(() => {
                            o();
                        }),
                        I = (0, j.c)((e) => {
                            e.stopPropagation();
                        }),
                        S = (0, j.c)(() => {
                            let e = h.current;
                            if (!e) return void f(!1);
                            f(e.scrollHeight > e.clientHeight);
                        }),
                        B = (0, j.c)((e) => {
                            var t;
                            if (((h.current = e), null == (t = x.current) || t.disconnect(), (x.current = null), !e)) return void f(!1);
                            S();
                            let i = new ResizeObserver(S);
                            (i.observe(e), (x.current = i));
                        }),
                        R = (0, T.L)(() =>
                            d.isShimmerVisible
                                ? (0, _.jsx)('div', { className: nf().content, onClick: I, children: (0, _.jsx)(nM, { isActive: d.isShimmerActive }) })
                                : (0, _.jsxs)('div', {
                                      className: nf().content,
                                      onClick: I,
                                      children: [
                                          (0, _.jsx)('div', {
                                              className: (0, m.$)(nf().messageScroll, { [nf().messageScroll_scrollable]: A }),
                                              children: (0, _.jsx)(eQ.B, {
                                                  objectType: g.DomainObjectType.BigFact,
                                                  objectId: p,
                                                  objectPosX: 1,
                                                  objectPosY: 1,
                                                  children: (0, _.jsx)(nO, { ref: B, text: u }),
                                              }),
                                          }),
                                          (0, _.jsxs)('div', {
                                              className: nf().actions,
                                              children: [
                                                  (null == a ? void 0 : a.action) &&
                                                      a.action.url &&
                                                      (0, _.jsx)(eQ.B, {
                                                          objectType: g.DomainObjectType.BigFact,
                                                          objectId: p,
                                                          objectPosX: 1,
                                                          objectPosY: 1,
                                                          children: (0, _.jsx)(nN, { url: a.action.url, title: a.action.title, className: nf().primaryAction }),
                                                      }),
                                                  N.length > 0 &&
                                                      (0, _.jsx)(C.F, {
                                                          blockId: g.EntityTypes.WordsInWave,
                                                          blockType: g.EntityTypes.WordsInWave,
                                                          blockPosX: 1,
                                                          blockPosY: 1,
                                                          objectsCount: N.length,
                                                          children: N.map((e, t) =>
                                                              (0, _.jsx)(
                                                                  eQ.B,
                                                                  {
                                                                      objectType: g.DomainObjectType.Link,
                                                                      objectId: p,
                                                                      objectPosX: t + 1,
                                                                      objectPosY: 1,
                                                                      children: (0, _.jsxs)(nk, {
                                                                          url: e.url,
                                                                          className: (0, m.$)(nf().sourceItem, { [nf().sourceItem_withoutIcon]: !e.faviconUrl }),
                                                                          children: [
                                                                              e.faviconUrl &&
                                                                                  (0, _.jsx)(w._, {
                                                                                      src: e.faviconUrl,
                                                                                      fit: 'cover',
                                                                                      'aria-hidden': !0,
                                                                                      className: nf().sourceIcon,
                                                                                      'data-test-id': y.Kq.words.WORDS_CARD_LINK_SOURCE_ICON,
                                                                                  }),
                                                                              (0, _.jsx)(E.t, {
                                                                                  variant: 'span',
                                                                                  type: 'text',
                                                                                  size: 'l',
                                                                                  weight: 'medium',
                                                                                  lineClamp: 1,
                                                                                  className: nf().actionText,
                                                                                  'data-test-id': y.Kq.words.WORDS_CARD_LINK_SOURCE_TEXT,
                                                                                  children: e.title,
                                                                              }),
                                                                          ],
                                                                      }),
                                                                  },
                                                                  e.url,
                                                              ),
                                                          ),
                                                      }),
                                              ],
                                          }),
                                          a &&
                                              (0, _.jsx)(C.F, {
                                                  blockId: g.EntityTypes.WordsInWave,
                                                  blockType: g.EntityTypes.WordsInWave,
                                                  blockPosX: 1,
                                                  blockPosY: 1,
                                                  objectsCount: 2,
                                                  children: (0, _.jsx)(eQ.B, {
                                                      objectType: g.DomainObjectType.BigFact,
                                                      objectId: p,
                                                      objectPosX: 1,
                                                      objectPosY: 1,
                                                      children: (0, _.jsxs)('div', {
                                                          className: nf().feedback,
                                                          children: [
                                                              (0, _.jsxs)(nT, {
                                                                  actionType: a.isLiked ? g.ActionType.Unlike : g.ActionType.Like,
                                                                  'aria-pressed': a.isLiked,
                                                                  variant: 'text',
                                                                  withRipple: !1,
                                                                  className: (0, m.$)(nf().feedbackButton, { [nf().feedbackButton_active]: a.isLiked }),
                                                                  onClick: r,
                                                                  'data-test-id': y.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_UP,
                                                                  children: [
                                                                      (0, _.jsx)(Q.t, {
                                                                          variant: 'thumbUp',
                                                                          size: 'xxs',
                                                                          'data-test-id': y.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_UP_ICON,
                                                                      }),
                                                                      (0, _.jsx)(E.t, {
                                                                          variant: 'span',
                                                                          type: 'text',
                                                                          size: 'l',
                                                                          weight: 'medium',
                                                                          'data-test-id': y.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_UP_TEXT,
                                                                          children: (0, _.jsx)(M.A, { id: 'words.like' }),
                                                                      }),
                                                                  ],
                                                              }),
                                                              (0, _.jsx)('div', { className: nf().feedbackDivider }),
                                                              (0, _.jsxs)(nT, {
                                                                  actionType: g.ActionType.Dislike,
                                                                  'aria-pressed': a.isDisliked,
                                                                  variant: 'text',
                                                                  withRipple: !1,
                                                                  className: (0, m.$)(nf().feedbackButton, { [nf().feedbackButton_active]: a.isDisliked }),
                                                                  onClick: s,
                                                                  'data-test-id': y.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_DOWN,
                                                                  children: [
                                                                      (0, _.jsx)(Q.t, {
                                                                          variant: 'thumbDown',
                                                                          size: 'xxs',
                                                                          'data-test-id': y.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_DOWN_ICON,
                                                                      }),
                                                                      (0, _.jsx)(E.t, {
                                                                          variant: 'span',
                                                                          type: 'text',
                                                                          size: 'l',
                                                                          weight: 'medium',
                                                                          'data-test-id': y.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_DOWN_TEXT,
                                                                          children: (0, _.jsx)(M.A, { id: 'words.dislike' }),
                                                                      }),
                                                                  ],
                                                              }),
                                                          ],
                                                      }),
                                                  }),
                                              }),
                                      ],
                                  }),
                        );
                    return (
                        (0, v.useEffect)(() => {
                            S();
                        }, [u, S]),
                        (0, _.jsxs)(_.Fragment, {
                            children: [
                                (0, _.jsx)('div', {
                                    className: nf().closeButtonWrapper,
                                    children: (0, _.jsx)(k.t, {
                                        radius: 'round',
                                        color: 'secondary',
                                        size: 'm',
                                        icon: (0, _.jsx)(Q.t, { variant: 'close', size: 'xs' }),
                                        onClick: o,
                                        'aria-label': c({ id: 'interface-actions.close' }),
                                        'data-test-id': y.Kq.words.WORDS_CARD_FULLSCREEN_CLOSE_BUTTON,
                                    }),
                                }),
                                (0, _.jsxs)('div', {
                                    className: nf().layout,
                                    children: [
                                        (0, _.jsx)('div', {
                                            className: (0, m.$)(nf().contentArea, { [nf().contentArea_withMessageScroll]: A }),
                                            onClick: P,
                                            children: R,
                                        }),
                                        (null == a ? void 0 : a.isFact) && (0, _.jsx)(nI, { className: nf().disclaimer }),
                                    ],
                                }),
                            ],
                        })
                    );
                }),
                nW = (0, p.PA)((e) => {
                    let { card: t, feedbackMessage: i, onLike: a, onDislike: n, onClose: r, onScreenClosed: s } = e,
                        {
                            words: o,
                            settings: { isMobile: l },
                        } = (0, X.g)(),
                        d = (0, j.c)((e) => {
                            (o.bigCardFullscreen.onOpenChange(e), e || r());
                        });
                    return (0, _.jsx)(aK.a, {
                        className: nf().root,
                        open: o.bigCardFullscreen.isOpened,
                        onOpenChange: d,
                        onClose: r,
                        size: 'fullscreen',
                        placement: 'center',
                        showHeader: !1,
                        isMobile: l,
                        contentClassName: nf().modalContent,
                        'data-test-id': y.Kq.words.WORDS_CARD_FULLSCREEN_MODAL,
                        children: (0, _.jsx)(C.F, {
                            blockId: g.EntityTypes.WordsInWave,
                            blockType: g.EntityTypes.WordsInWave,
                            blockPosX: 1,
                            blockPosY: 1,
                            objectsCount: 1,
                            children: (0, _.jsx)(nL, { card: t, feedbackMessage: i, onLike: a, onDislike: n, onClose: r, onScreenClosed: s }),
                        }),
                    });
                });
            var nV = i(12799),
                nD = i.n(nV);
            let nF = (0, p.PA)((e) => {
                let { card: t, onLike: i, onDislike: a } = e,
                    n = t.actions;
                return (
                    (0, te.u)(),
                    (0, _.jsxs)('div', {
                        className: nD().root,
                        'data-test-id': y.Kq.words.WORDS_CARD_POPOVER_DESKTOP,
                        children: [
                            n &&
                                n.length > 0 &&
                                (0, _.jsxs)(_.Fragment, {
                                    children: [
                                        n.map((e, t) =>
                                            (0, _.jsx)(
                                                C.F,
                                                {
                                                    blockId: g.EntityTypes.WordsInWave,
                                                    blockType: g.EntityTypes.WordsInWave,
                                                    blockPosX: 1,
                                                    blockPosY: 1,
                                                    objectsCount: n.length,
                                                    children: (0, _.jsx)(eQ.B, {
                                                        objectType: g.DomainObjectType.Link,
                                                        objectId: e.url,
                                                        objectPosX: t + 1,
                                                        objectPosY: 1,
                                                        children: (0, _.jsxs)(nk, {
                                                            url: e.url,
                                                            className: (0, m.$)(nD().item, nD().actionItem, nD().sourceItem, {
                                                                [nD().sourceItem_withoutIcon]: !e.faviconUrl,
                                                            }),
                                                            children: [
                                                                e.faviconUrl &&
                                                                    (0, _.jsx)(w._, {
                                                                        src: e.faviconUrl,
                                                                        fit: 'cover',
                                                                        'aria-hidden': !0,
                                                                        className: nD().sourceIcon,
                                                                        'data-test-id': y.Kq.words.WORDS_CARD_LINK_SOURCE_ICON,
                                                                    }),
                                                                (0, _.jsx)(E.t, {
                                                                    variant: 'span',
                                                                    type: 'text',
                                                                    size: 'l',
                                                                    weight: 'medium',
                                                                    lineClamp: 1,
                                                                    'data-test-id': y.Kq.words.WORDS_CARD_LINK_SOURCE_TEXT,
                                                                    children: e.title,
                                                                }),
                                                            ],
                                                        }),
                                                    }),
                                                },
                                                e.url,
                                            ),
                                        ),
                                        (0, _.jsx)('div', { className: nD().divider }),
                                    ],
                                }),
                            (0, _.jsxs)(C.F, {
                                blockId: g.EntityTypes.WordsInWave,
                                blockType: g.EntityTypes.WordsInWave,
                                blockPosX: 1,
                                blockPosY: 2,
                                objectsCount: 2,
                                children: [
                                    (0, _.jsx)(eQ.B, {
                                        objectType: g.DomainObjectType.Fact,
                                        objectId: t.id,
                                        objectPosX: 1,
                                        objectPosY: 1,
                                        children: (0, _.jsxs)(nT, {
                                            actionType: t.isLiked ? g.ActionType.Unlike : g.ActionType.Like,
                                            'aria-pressed': t.isLiked,
                                            variant: 'text',
                                            withHover: !1,
                                            className: (0, m.$)(nD().item, nD().actionItem, { [nD().actionItem_active]: t.isLiked }),
                                            onClick: i,
                                            'data-test-id': y.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_UP,
                                            children: [
                                                (0, _.jsx)(Q.t, { variant: 'thumbUp', size: 'xs', 'data-test-id': y.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_UP_ICON }),
                                                (0, _.jsx)(E.t, {
                                                    variant: 'span',
                                                    type: 'text',
                                                    size: 'l',
                                                    weight: 'medium',
                                                    'data-test-id': y.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_UP_TEXT,
                                                    children: (0, _.jsx)(M.A, { id: 'words.like' }),
                                                }),
                                            ],
                                        }),
                                    }),
                                    (0, _.jsx)(eQ.B, {
                                        objectType: g.DomainObjectType.Fact,
                                        objectId: t.id,
                                        objectPosX: 1,
                                        objectPosY: 2,
                                        children: (0, _.jsxs)(nT, {
                                            actionType: g.ActionType.Dislike,
                                            'aria-pressed': t.isDisliked,
                                            variant: 'text',
                                            withHover: !1,
                                            className: (0, m.$)(nD().item, nD().actionItem, { [nD().actionItem_active]: t.isDisliked }),
                                            onClick: a,
                                            'data-test-id': y.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_DOWN,
                                            children: [
                                                (0, _.jsx)(Q.t, {
                                                    variant: 'thumbDown',
                                                    size: 'xs',
                                                    'data-test-id': y.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_DOWN_ICON,
                                                }),
                                                (0, _.jsx)(E.t, {
                                                    variant: 'span',
                                                    type: 'text',
                                                    size: 'l',
                                                    weight: 'medium',
                                                    'data-test-id': y.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_DOWN_TEXT,
                                                    children: (0, _.jsx)(M.A, { id: 'words.dislike' }),
                                                }),
                                            ],
                                        }),
                                    }),
                                ],
                            }),
                            t.isFact && (0, _.jsxs)(_.Fragment, { children: [(0, _.jsx)('div', { className: nD().divider }), (0, _.jsx)(nI, {})] }),
                        ],
                    })
                );
            });
            var nz = i(90437),
                nU = i.n(nz);
            let nK = (0, p.PA)((e) => {
                let { card: t, onLike: i, onDislike: a } = e,
                    { formatMessage: n } = (0, b.A)(),
                    r = t.actions;
                (0, te.u)();
                let s = n({ id: 'words.like' }),
                    o = n({ id: 'words.dislike' });
                return (0, _.jsxs)('div', {
                    className: nU().root,
                    'data-test-id': y.Kq.words.WORDS_CARD_POPOVER_MOBILE,
                    children: [
                        (0, _.jsxs)('div', {
                            className: nU().container,
                            children: [
                                (0, _.jsx)(ec.t, { variant: 'div', size: 'xs', weight: 'bold', lineClamp: 5, className: nU().text, children: t.text }),
                                t.action &&
                                    t.action.url &&
                                    (0, _.jsx)(C.F, {
                                        blockId: g.EntityTypes.WordsInWave,
                                        blockType: g.EntityTypes.WordsInWave,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, _.jsx)(eQ.B, {
                                            objectType: g.DomainObjectType.Link,
                                            objectId: t.action.url,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, _.jsx)(nk, {
                                                url: t.action.url,
                                                className: nU().action,
                                                children: (0, _.jsx)(E.t, {
                                                    variant: 'span',
                                                    type: 'text',
                                                    size: 'l',
                                                    weight: 'medium',
                                                    lineClamp: 2,
                                                    children: t.action.title,
                                                }),
                                            }),
                                        }),
                                    }),
                                r &&
                                    r.length > 0 &&
                                    (0, _.jsx)('div', {
                                        className: nU().sources,
                                        children: r.map((e, t) =>
                                            (0, _.jsx)(
                                                C.F,
                                                {
                                                    blockId: g.EntityTypes.WordsInWave,
                                                    blockType: g.EntityTypes.WordsInWave,
                                                    blockPosX: 1,
                                                    blockPosY: 2,
                                                    objectsCount: r.length,
                                                    children: (0, _.jsx)(eQ.B, {
                                                        objectType: g.DomainObjectType.Link,
                                                        objectId: e.url,
                                                        objectPosX: t + 1,
                                                        objectPosY: 1,
                                                        children: (0, _.jsxs)(nk, {
                                                            url: e.url,
                                                            className: (0, m.$)(nU().sourceItem, { [nU().sourceItem_withoutIcon]: !e.faviconUrl }),
                                                            children: [
                                                                e.faviconUrl &&
                                                                    (0, _.jsx)(w._, {
                                                                        src: e.faviconUrl,
                                                                        fit: 'cover',
                                                                        'aria-hidden': !0,
                                                                        className: nU().sourceIcon,
                                                                        'data-test-id': y.Kq.words.WORDS_CARD_LINK_SOURCE_ICON,
                                                                    }),
                                                                (0, _.jsx)(E.t, {
                                                                    variant: 'span',
                                                                    type: 'text',
                                                                    size: 'm',
                                                                    weight: 'medium',
                                                                    lineClamp: 1,
                                                                    'data-test-id': y.Kq.words.WORDS_CARD_LINK_SOURCE_TEXT,
                                                                    children: e.title,
                                                                }),
                                                            ],
                                                        }),
                                                    }),
                                                },
                                                e.url,
                                            ),
                                        ),
                                    }),
                            ],
                        }),
                        (0, _.jsxs)('div', {
                            children: [
                                (0, _.jsxs)('div', {
                                    className: nU().feedbackSection,
                                    children: [
                                        (0, _.jsx)(E.t, {
                                            variant: 'div',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            className: nU().feedbackQuestion,
                                            children: (0, _.jsx)(M.A, { id: 'words.show-more' }),
                                        }),
                                        (0, _.jsx)('div', {
                                            className: nU().feedbackButtons,
                                            children: (0, _.jsxs)(C.F, {
                                                blockId: g.EntityTypes.WordsInWave,
                                                blockType: g.EntityTypes.WordsInWave,
                                                blockPosX: 1,
                                                blockPosY: 3,
                                                objectsCount: 2,
                                                children: [
                                                    (0, _.jsx)(eQ.B, {
                                                        objectType: g.DomainObjectType.Fact,
                                                        objectId: t.id,
                                                        objectPosX: 1,
                                                        objectPosY: 1,
                                                        children: (0, _.jsx)(nT, {
                                                            actionType: t.isLiked ? g.ActionType.Unlike : g.ActionType.Like,
                                                            variant: 'text',
                                                            color: 'secondary',
                                                            size: 'l',
                                                            radius: 'round',
                                                            withRipple: !1,
                                                            className: (0, m.$)(nU().feedbackButton, { [nU().feedbackButton_active]: t.isLiked }),
                                                            'aria-label': s,
                                                            'aria-pressed': t.isLiked,
                                                            onClick: i,
                                                            'data-test-id': y.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_UP,
                                                            children: (0, _.jsx)(Q.t, {
                                                                variant: 'thumbUp',
                                                                size: 'xs',
                                                                'data-test-id': y.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_UP_ICON,
                                                            }),
                                                        }),
                                                    }),
                                                    (0, _.jsx)(eQ.B, {
                                                        objectType: g.DomainObjectType.Fact,
                                                        objectId: t.id,
                                                        objectPosX: 1,
                                                        objectPosY: 2,
                                                        children: (0, _.jsx)(nT, {
                                                            actionType: g.ActionType.Dislike,
                                                            variant: 'text',
                                                            size: 'l',
                                                            radius: 'round',
                                                            withRipple: !1,
                                                            className: (0, m.$)(nU().feedbackButton, { [nU().feedbackButton_active]: t.isDisliked }),
                                                            'aria-label': o,
                                                            'aria-pressed': t.isDisliked,
                                                            onClick: a,
                                                            'data-test-id': y.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_DOWN,
                                                            children: (0, _.jsx)(Q.t, {
                                                                variant: 'thumbDown',
                                                                size: 'xs',
                                                                'data-test-id': y.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_DOWN_ICON,
                                                            }),
                                                        }),
                                                    }),
                                                ],
                                            }),
                                        }),
                                    ],
                                }),
                                t.isFact && (0, _.jsx)(nI, {}),
                            ],
                        }),
                    ],
                });
            });
            var nH = i(75042),
                nX = i.n(nH),
                n$ = i(48360);
            let nq = (e) => {
                    let { text: t, withLumenAvatar: i, className: a } = e,
                        n = (0, eZ.D)();
                    return (0, _.jsxs)(E.t, {
                        ref: n,
                        variant: 'span',
                        type: 'text',
                        size: 'l',
                        weight: 'medium',
                        lineClamp: 3,
                        className: a,
                        'data-test-id': y.Kq.words.WORDS_CARD_TEXT,
                        children: [
                            i &&
                                (0, _.jsx)('span', {
                                    className: nX().lumenAvatar,
                                    'aria-hidden': !0,
                                    children: (0, _.jsx)(n$.$, { variant: 'faceCover', size: 'orig', fit: 'contain', className: nX().lumenImage }),
                                }),
                            t,
                        ],
                    });
                },
                nY = (0, p.PA)((e) => {
                    var t, i, a, n, r;
                    let { card: s, trackId: o, isLoading: l, className: d } = e,
                        {
                            words: c,
                            settings: { isMobile: u },
                        } = (0, X.g)(),
                        p = (() => {
                            var e;
                            let { words: t } = (0, X.g)(),
                                i = (0, eJ.S)(),
                                [a, n] = (0, v.useState)(),
                                [r, s] = (0, v.useState)(),
                                o = null == (e = t.activeBigCard) ? void 0 : e.id,
                                l = (0, j.c)(() => {
                                    t.bigCardFullscreen.close();
                                }),
                                d = (0, j.c)(() => {
                                    t.bigCardFullscreen.isOpened || (n(void 0), s(void 0));
                                }),
                                c = (0, j.c)((e, a) => {
                                    var r;
                                    let o = Array.from(null != (r = e.bigCardIds) ? r : [])[0];
                                    o && (s(o), n(e), i({ to: g.AppScreen.FactScreen }), t.bigCardFullscreen.open(), t.loadBigCard(o, a, e.id));
                                });
                            ((0, v.useEffect)(() => {
                                t.bigCardFullscreen.isOpened && t.bigCardLoadingState.isRejected && l();
                            }, [l, t.bigCardLoadingState.isRejected, t.bigCardFullscreen.isOpened]),
                                (0, v.useEffect)(() => {
                                    t.bigCardFullscreen.isOpened && t.bigCardLoadingState.isResolved && a && r && o === r && t.markBigCardViewed(a.id, r);
                                }, [o, r, a, t, t.bigCardLoadingState.isResolved, t.bigCardFullscreen.isOpened]));
                            let u = no({ card: a, onClose: l });
                            return { openedCard: a, open: c, close: l, onScreenClosed: d, feedback: u };
                        })(),
                        h = (0, eJ.S)(),
                        x = (0, eZ.D)(),
                        [C, f] = (0, v.useState)(!1),
                        [N, k] = (0, v.useState)(void 0),
                        w = (0, v.useRef)(null),
                        P = ((e) => {
                            let { formatMessage: t } = (0, b.A)(),
                                i = (0, v.useMemo)(
                                    () => [
                                        t({ id: 'words.loading-phrase-collecting-interesting' }),
                                        t({ id: 'words.loading-phrase-tuning' }),
                                        t({ id: 'words.loading-phrase-catching' }),
                                        t({ id: 'words.loading-phrase-reading' }),
                                        t({ id: 'words.loading-phrase-studying' }),
                                    ],
                                    [t],
                                ),
                                a = (0, v.useRef)(0),
                                [n, r] = (0, v.useState)(() => {
                                    var t;
                                    if (!e) return null;
                                    let n = Math.floor(Math.random() * i.length);
                                    return ((a.current = n), null != (t = i[n]) ? t : null);
                                }),
                                s = (0, v.useRef)(e),
                                o = (0, v.useRef)(null),
                                l = (0, v.useRef)(e);
                            if (((s.current = e), e && !l.current)) {
                                var d;
                                let e = Math.floor(Math.random() * i.length);
                                ((a.current = e), r(null != (d = i[e]) ? d : null));
                            }
                            return (
                                (l.current = e),
                                (0, v.useEffect)(() => {
                                    if (null !== n && !o.current)
                                        return (
                                            (o.current = setTimeout(() => {
                                                if (((o.current = null), s.current)) {
                                                    var e;
                                                    ((a.current = (a.current + 1) % i.length), r(null != (e = i[a.current]) ? e : i[0]));
                                                    return;
                                                }
                                                r(null);
                                            }, 2500)),
                                            () => {
                                                o.current && (clearTimeout(o.current), (o.current = null));
                                            }
                                        );
                                }, [i, n]),
                                n
                            );
                        })(!!l),
                        I = null !== P,
                        S = !!((null == s ? void 0 : s.isBigCardFullscreenEnabled) || (null == (t = p.openedCard) ? void 0 : t.isBigCardFullscreenEnabled)),
                        B =
                            (null == s ? void 0 : s.withBigCardPanel) ||
                            (null == s ? void 0 : s.isBigCardFullscreenEnabled) ||
                            (null == s ? void 0 : s.withDirectLinkNavigation),
                        {
                            handleLike: M,
                            handleDislike: R,
                            feedbackMessage: O,
                        } = no({
                            card: s,
                            onClose: (0, j.c)(() => {
                                f(!1);
                            }),
                        }),
                        { feedbackMessage: L } = p.feedback,
                        W = !!(O || L),
                        V = !(s && (!(null == s ? void 0 : s.isDisliked) || W)) && !I,
                        D = !s || (null == s ? void 0 : s.isDisliked) || W || I,
                        F = !l && !I && (!s || s.isDisliked),
                        z = c.isBigCardPanelEnabled ? F : !(null == s ? void 0 : s.withBigCardPanel),
                        U = I ? 'loading' : 'content-'.concat(null == s ? void 0 : s.id),
                        K = (null == s ? void 0 : s.isPersonal) ? g.DomainObjectType.PersonalFact : g.DomainObjectType.Fact,
                        H = (0, j.c)((e) => {
                            (!e || !D) &&
                                ((e && null != s && s.withDirectLinkNavigation) ||
                                    (e && u && w.current && k(window.innerHeight - w.current.getBoundingClientRect().top + 12),
                                    e && h({ to: g.AppScreen.FactScreen }),
                                    f(e)));
                        }),
                        $ = (0, ez.Z)(null != (a = null == s || null == (i = s.action) ? void 0 : i.url) ? a : ''),
                        q = (0, j.c)(() => {
                            var e;
                            (null == s || null == (e = s.action) ? void 0 : e.url) && (h({ to: g.AppScreen.Link, deepLink: s.action.url }), $());
                        }),
                        Y = (0, j.c)(() => {
                            if (!D && s) {
                                if (s.isInformer && !s.withBigCardPanel) return void q();
                                !c.bigCardPanel.card &&
                                    !c.bigCardFullscreen.isOpened &&
                                    (s.withBigCardPanel
                                        ? (c.bigCardPanel.open(o), c.bigCardPanel.isOpened && c.bigCardPanel.trackId === o && h({ to: g.AppScreen.LumenFactScreen }))
                                        : (null == s ? void 0 : s.isBigCardFullscreenEnabled) && p.open(s, o));
                            }
                        }),
                        G = (0, j.c)((e) => {
                            e.target === e.currentTarget && (e.code === a2.v.SPACE || e.code === a2.v.ENTER) && (e.preventDefault(), Y());
                        }),
                        Q = (0, T.L)(() => {
                            var e, t, i, a;
                            return I
                                ? (0, _.jsx)(nC, { children: P })
                                : W
                                  ? (0, _.jsx)(E.t, {
                                        variant: 'span',
                                        type: 'text',
                                        size: 'l',
                                        weight: 'medium',
                                        lineClamp: 3,
                                        className: nX().text,
                                        'data-test-id': y.Kq.words.WORDS_CARD_FEEDBACK_MESSAGE,
                                        children: O || L,
                                    })
                                  : null != s && s.isDisliked
                                    ? void 0
                                    : (0, _.jsxs)(_.Fragment, {
                                          children: [
                                              (null == s ? void 0 : s.text) &&
                                                  (0, _.jsx)(
                                                      eQ.B,
                                                      {
                                                          objectType: null != (e = s.domainObjectType) ? e : K,
                                                          objectId: null != (t = null == s ? void 0 : s.analyticObjectId) ? t : '',
                                                          objectPosX: 1,
                                                          objectPosY: 1,
                                                          children: (0, _.jsx)(
                                                              nq,
                                                              { text: s.text, withLumenAvatar: s.isLumenFaceAvatarEnabled, className: nX().text },
                                                              U,
                                                          ),
                                                      },
                                                      null == s ? void 0 : s.id,
                                                  ),
                                              (null == s ? void 0 : s.action) &&
                                                  s.action.url &&
                                                  (0, _.jsx)(
                                                      eQ.B,
                                                      {
                                                          objectType: null != (i = null == s ? void 0 : s.domainObjectType) ? i : g.DomainObjectType.Link,
                                                          objectId: s.action.url,
                                                          objectPosX: 1,
                                                          objectPosY: 2,
                                                          children: (0, _.jsx)(
                                                              nN,
                                                              {
                                                                  url: s.action.url,
                                                                  title: s.action.title,
                                                                  className: nX().action,
                                                                  analyticObjectId: null != (a = s.analyticObjectId) ? a : '',
                                                              },
                                                              ''.concat(U, '-action'),
                                                          ),
                                                      },
                                                      s.action.url,
                                                  ),
                                          ],
                                      });
                        }),
                        J = (0, T.L)(() => {
                            if (u && N) return { '--words-popover-height': ''.concat(N, 'px') };
                        }),
                        Z = u ? nK : nF,
                        ee = (0, _.jsxs)('div', {
                            ref: c.isBigCardPanelEnabled || s || l ? void 0 : x,
                            className: (0, m.$)(nX().root, { [nX().root_disabled]: D }, d),
                            role: 'button',
                            tabIndex: 0,
                            onClick: B ? Y : void 0,
                            onKeyDown: B ? G : void 0,
                            'data-test-id': y.Kq.words.WORDS_CARD,
                            children: [
                                z &&
                                    (0, _.jsx)(nx, {
                                        className: (0, m.$)(nX().badge, {
                                            [nX().badge_centered]: V,
                                            [nX().badge_centeredSparkles]: V && c.withSparkles,
                                            [nX().badge_loading]: I,
                                        }),
                                        dimmed: V,
                                        isFact: (null == s ? void 0 : s.isFact) && !D,
                                    }),
                                (0, _.jsx)('div', { className: (0, m.$)(nX().content, { [nX().content_hidden]: V }), ref: w, children: Q }),
                            ],
                        });
                    return S
                        ? (0, _.jsxs)(_.Fragment, {
                              children: [
                                  ee,
                                  (0, _.jsx)(
                                      A.a,
                                      {
                                          shouldTrackIncomingDeeplink: !1,
                                          pageId: g.AppScreen.FactScreen,
                                          pageIdForFrom: eV.b.FACT_SCREEN,
                                          mainObjectId: null == (n = p.openedCard) ? void 0 : n.id,
                                          mainObjectType: g.DomainObjectType.Fact,
                                          pageStyle: g.PageStyles.Fullscreen,
                                          pagePlacement: g.PagePlacements.Fullscreen,
                                          children: (0, _.jsx)(nW, {
                                              card: p.openedCard,
                                              feedbackMessage: L,
                                              onLike: p.feedback.handleLike,
                                              onDislike: p.feedback.handleDislike,
                                              onClose: p.close,
                                              onScreenClosed: p.onScreenClosed,
                                          }),
                                      },
                                      null == (r = p.openedCard) ? void 0 : r.id,
                                  ),
                              ],
                          })
                        : (null == s ? void 0 : s.withBigCardPanel)
                          ? ee
                          : (0, _.jsxs)(ed.n, {
                                isMobile: u,
                                placement: u ? 'bottom' : 'top',
                                open: C,
                                onOpenChange: H,
                                positionElement: u ? void 0 : w.current,
                                offsetOptions: u ? void 0 : 12,
                                style: J,
                                children: [
                                    ee,
                                    (0, _.jsx)(ed.t, {
                                        className: nX().popoverContent,
                                        children: (0, _.jsx)(A.a, {
                                            shouldTrackIncomingDeeplink: !1,
                                            pageId: g.AppScreen.FactScreen,
                                            pageIdForFrom: eV.b.FACT_SCREEN,
                                            mainObjectId: null == s ? void 0 : s.id,
                                            mainObjectType: g.DomainObjectType.Fact,
                                            pageStyle: u ? g.PageStyles.Sheet : g.PageStyles.Popup,
                                            pagePlacement: u ? g.PagePlacements.Bottom : g.PagePlacements.Floating,
                                            children: s && (0, _.jsx)(Z, { card: s, onLike: M, onDislike: R }),
                                        }),
                                    }),
                                ],
                            });
                }),
                nG = (0, p.PA)((e) => {
                    var t, i, a, n;
                    let { className: r, trackId: s } = e,
                        { words: o } = (0, X.g)(),
                        l = (() => {
                            let e = (0, K.N)();
                            return (0, v.useMemo)(() => {
                                let t = e.get(U.WA),
                                    i = null == t ? void 0 : t.getPassportUid();
                                if (!i) return;
                                let a = new ni(String(i));
                                return (a.openDatabase(), a);
                            }, [e]);
                        })();
                    (() => {
                        let e = (0, t_.e)(),
                            { words: t, sonataState: i } = (0, X.g)();
                        (0, v.useEffect)(() => {
                            if (!e) return;
                            let a = e.state.queueState,
                                n = () => {
                                    let e = a.entityList.value,
                                        t = a.order.value,
                                        i = a.index.value;
                                    return e && null != i
                                        ? ((e, t, i) => ({
                                              trackIds: Array.from({ length: t.length > 0 ? t.length : e.length }, (i, a) => {
                                                  var n, r, s, o, l;
                                                  let d =
                                                      null == (o = e[t.length > 0 && null != (l = t[a]) ? l : a]) ||
                                                      null == (s = o.entity) ||
                                                      null == (r = s.data) ||
                                                      null == (n = r.meta)
                                                          ? void 0
                                                          : n.id;
                                                  return void 0 !== d ? String(d) : void 0;
                                              }),
                                              currentIndex: i,
                                          }))(e, t || [], i)
                                        : null;
                                },
                                r = a.currentEntity.onChange((e) => {
                                    ((e) => {
                                        if (i.isGenerativeContext) return;
                                        let a = n();
                                        if (!a) return;
                                        let r = a4({ queueState: a, backwardSize: 3, forwardSize: 17 });
                                        t.evict(new Set(r));
                                        let s =
                                                e === a8.So.MOVE_FORWARD ||
                                                e === a8.So.DISLIKE_MOVE_FORWARD ||
                                                e === a8.So.AUTO_MOVE_FORWARD ||
                                                e === a8.So.ERROR_MOVE_FORWARD,
                                            o = e === a8.So.MOVE_BACKWARD,
                                            l = [];
                                        (s && a9({ queueState: a, direction: 'forward', isRequested: t.isTrackRequested })
                                            ? (l = a5({ queueState: a, direction: 'forward', batchSize: 17 }))
                                            : o && a9({ queueState: a, direction: 'backward', isRequested: t.isTrackRequested })
                                              ? (l = a5({ queueState: a, direction: 'backward', batchSize: 3 }))
                                              : s || o || (l = r),
                                            l.length > 0 && t.loadCards(l));
                                    })(null == e ? void 0 : e.lastChangeMethod);
                                }),
                                s = a.entityList.onChange(() => {
                                    (() => {
                                        if (i.isGenerativeContext) return;
                                        let e = n();
                                        if (!e) return;
                                        let a = a4({ queueState: e, backwardSize: 3, forwardSize: 17 });
                                        a.length > 0 && t.loadCards(a);
                                    })();
                                });
                            return () => {
                                (null == r || r(), null == s || s());
                            };
                        }, [e, i, t]);
                    })();
                    let d = o.getCardForTrack(s);
                    if (
                        ((0, v.useEffect)(() => {
                            o.setWordsViewedStore(l);
                        }, [o, l]),
                        (0, v.useEffect)(() => {
                            d && o.markCardViewed(d.id);
                        }, [d, o]),
                        !s)
                    )
                        return null;
                    let c = String(s),
                        u = !d && o.isLoading(c),
                        m = o.isBigCardPanelEnabled ? void 0 : g.DomainObjectType.SleepingAlice,
                        p = (null == d ? void 0 : d.isPersonal) ? g.DomainObjectType.PersonalFact : void 0,
                        b = null != (t = null != p ? p : m) ? t : g.DomainObjectType.Fact,
                        h = null != (i = null == d ? void 0 : d.domainObjectType) ? i : b,
                        x = null != (n = null != (a = null == d ? void 0 : d.analyticObjectId) ? a : m) ? n : '';
                    return (0, _.jsx)(C.F, {
                        blockId: g.EntityTypes.WordsInWave,
                        blockType: g.EntityTypes.WordsInWave,
                        blockPosX: 1,
                        blockPosY: 2,
                        objectsCount: (null == d ? void 0 : d.action) ? 2 : 1,
                        children: (0, _.jsx)(eQ.B, {
                            objectType: h,
                            objectId: x,
                            objectPosX: 1,
                            objectPosY: (null == d ? void 0 : d.action) && d.action.url ? 2 : 1,
                            children: (0, _.jsx)(nY, { card: d, trackId: c, isLoading: u, className: r }),
                        }),
                    });
                });
            var nQ = i(16967),
                nJ = i(56194),
                nZ = i.n(nJ),
                n0 = i(12737),
                n1 = i(40753),
                n2 = i(99954),
                n8 = i.n(n2);
            let n5 = (0, p.PA)((e) => {
                let { className: t } = e,
                    {
                        words: { bigCardPanel: i },
                    } = (0, X.g)(),
                    { formatMessage: a } = (0, b.A)(),
                    { handleLike: n, handleDislike: r } = (() => {
                        let {
                                words: { bigCardPanel: e },
                            } = (0, X.g)(),
                            { notify: t } = (0, nr.l)(),
                            { formatMessage: i } = (0, b.A)(),
                            a = (0, j.c)(async (a) => {
                                let n = e.card;
                                if (!(!n || !e.isOpened || e.isFeedbackMessageVisible || n.isFeedbackPending))
                                    try {
                                        (a !== na.a.NEUTRAL && e.showFeedbackMessage(a), await n.sendFeedback(a, !0));
                                    } catch (a) {
                                        if (!(0, n1._n)(e) || !e.isOpened || e.card !== n) return;
                                        (e.hideFeedbackMessage(),
                                            t((0, _.jsx)(ns.h, { error: i({ id: 'error-messages.error-during-action' }) }), { containerId: nn.u.ERROR }));
                                    }
                            });
                        return {
                            handleLike: (0, j.c)(() => {
                                var t;
                                return a((null == (t = e.card) ? void 0 : t.isLiked) ? na.a.NEUTRAL : na.a.LIKE);
                            }),
                            handleDislike: (0, j.c)(() => a(na.a.DISLIKE)),
                        };
                    })(),
                    { card: s, isFeedbackDisabled: o } = i;
                return (0, _.jsxs)('div', {
                    className: (0, m.$)(n8().root, t),
                    children: [
                        (0, _.jsx)(nT, {
                            actionType: (null == s ? void 0 : s.isLiked) ? g.ActionType.Unlike : g.ActionType.Like,
                            variant: 'text',
                            size: 'm',
                            withRipple: !1,
                            disabled: o,
                            'aria-label': a({ id: 'words.like' }),
                            'aria-pressed': null == s ? void 0 : s.isLiked,
                            className: (0, m.$)(n8().button, { [n8().button_active]: null == s ? void 0 : s.isLiked }),
                            onClick: n,
                            'data-test-id': y.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_UP,
                            children: (0, _.jsx)(Q.t, { variant: 'thumbUp', size: 'xxs' }),
                        }),
                        (0, _.jsx)('div', { className: n8().divider, 'aria-hidden': !0 }),
                        (0, _.jsx)(nT, {
                            actionType: g.ActionType.Dislike,
                            variant: 'text',
                            size: 'm',
                            withRipple: !1,
                            disabled: o,
                            'aria-label': a({ id: 'words.dislike' }),
                            'aria-pressed': null == s ? void 0 : s.isDisliked,
                            className: (0, m.$)(n8().button, { [n8().button_active]: null == s ? void 0 : s.isDisliked }),
                            onClick: r,
                            'data-test-id': y.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_DOWN,
                            children: (0, _.jsx)(Q.t, { variant: 'thumbDown', size: 'xxs' }),
                        }),
                    ],
                });
            });
            var n4 = i(22136),
                n9 = i.n(n4);
            let n6 = (e) => {
                let { className: t } = e;
                return (0, _.jsx)('div', {
                    className: (0, m.$)(n9().root, t),
                    'aria-hidden': !0,
                    children: (0, _.jsx)(n$.$, { variant: 'fullCover', fit: 'contain', size: 'orig', className: n9().image }),
                });
            };
            var n7 = i(71066),
                n3 = i.n(n7);
            let re = (0, p.PA)((e) => {
                let { className: t, objectPosY: i } = e,
                    { words: a } = (0, X.g)(),
                    { sourceItems: n, bigCard: r } = a.bigCardPanel;
                return (0, _.jsx)(C.F, {
                    blockId: g.EntityTypes.WordsInWave,
                    blockType: g.EntityTypes.WordsInWave,
                    blockPosX: 1,
                    blockPosY: 1,
                    objectsCount: n.length,
                    children: n.map((e, a) => {
                        var n;
                        return (0, _.jsx)(
                            eQ.B,
                            {
                                objectType: g.DomainObjectType.Link,
                                objectId: null != (n = null == r ? void 0 : r.id) ? n : '',
                                objectPosX: a + 1,
                                objectPosY: i,
                                children: (0, _.jsxs)(nk, {
                                    url: e.url,
                                    className: (0, m.$)(n3().root, t),
                                    children: [
                                        e.faviconUrl && (0, _.jsx)(w._, { src: e.faviconUrl, fit: 'cover', className: n3().icon, 'aria-hidden': !0 }),
                                        (0, _.jsx)(E.t, {
                                            variant: 'span',
                                            type: 'text',
                                            size: 'm',
                                            weight: 'medium',
                                            lineClamp: 1,
                                            className: n3().title,
                                            children: e.title,
                                        }),
                                    ],
                                }),
                            },
                            e.url,
                        );
                    }),
                });
            });
            var rt = i(69515),
                ri = i.n(rt);
            let ra = (e) => {
                let { text: t, className: i, isContentVisible: a } = e,
                    {
                        textRef: n,
                        withTopFade: r,
                        withBottomFade: s,
                        updateScrollEdges: o,
                    } = ((e) => {
                        let { text: t, isContentVisible: i } = e,
                            a = (0, v.useRef)(null),
                            [n, r] = (0, v.useState)(!1),
                            [s, o] = (0, v.useState)(!1),
                            l = (0, j.c)(() => {
                                let e = a.current;
                                if (!e) return;
                                let { scrollTop: t, scrollHeight: i, clientHeight: n } = e,
                                    s = n > 0 && i > n + 1;
                                (r(s && t > 1), o(s && t + n < i - 1));
                            });
                        return (
                            (0, v.useLayoutEffect)(() => {
                                l();
                            }, [i, t, l]),
                            (0, v.useEffect)(() => {
                                let e = a.current;
                                if (!e) return;
                                let t = new ResizeObserver(l);
                                return (
                                    t.observe(e),
                                    document.fonts.addEventListener('loadingdone', l),
                                    () => {
                                        (t.disconnect(), document.fonts.removeEventListener('loadingdone', l));
                                    }
                                );
                            }, [l]),
                            { textRef: a, withTopFade: n, withBottomFade: s, updateScrollEdges: l }
                        );
                    })({ text: t, isContentVisible: a }),
                    l = (0, eZ.D)({ enabled: a }),
                    d = (0, e0.SV)([n, l]);
                return (0, _.jsx)(E.t, {
                    ref: d,
                    variant: 'div',
                    size: 'l',
                    weight: 'bold',
                    className: (0, m.$)(ri().root, i, { [ri().root_withTopFade]: r, [ri().root_withBottomFade]: s }),
                    tabIndex: 0,
                    onScroll: o,
                    children: t,
                });
            };
            var rn = i(1952),
                rr = i(17114),
                rs = i.n(rr);
            let ro = (e) => {
                let { className: t, isActive: i, motionClassName: a } = e;
                return (0, _.jsx)('div', {
                    className: t,
                    'aria-hidden': !0,
                    children: (0, _.jsxs)('div', {
                        className: (0, m.$)(rs().root, a),
                        children: [
                            (0, _.jsx)(rn.W, { className: rs().item, radius: 'l', isActive: i }),
                            (0, _.jsx)(rn.W, { className: rs().item, radius: 'l', isActive: i }),
                            (0, _.jsx)(rn.W, { className: rs().item, radius: 'l', isActive: i }),
                            (0, _.jsx)(rn.W, { className: rs().item, radius: 'l', isActive: i }),
                        ],
                    }),
                });
            };
            var rl = i(37880),
                rd = i.n(rl);
            let rc = (0, p.PA)(() => {
                    var e, t, i, a, n, r, s;
                    let {
                            words: o,
                            settings: { isMobile: l },
                        } = (0, X.g)(),
                        { formatMessage: d } = (0, b.A)(),
                        c = (() => {
                            let {
                                    words: { bigCardPanel: e },
                                } = (0, X.g)(),
                                { card: t, isOpened: i, submittedFeedback: a, isFeedbackMessageVisible: n } = e;
                            return (
                                (0, v.useEffect)(() => {
                                    if (!i || !n) return;
                                    let r = setTimeout(() => {
                                        e.isOpened && e.isFeedbackMessageVisible && e.card === t && (a === na.a.DISLIKE ? e.close() : e.hideFeedbackMessage());
                                    }, 3e3);
                                    return () => clearTimeout(r);
                                }, [e, t, n, i, a]),
                                (0, T.L)(() => (a === na.a.DISLIKE ? (0, _.jsx)(M.A, { id: 'words.dislike-feedback' }) : (0, _.jsx)(M.A, { id: 'words.like-feedback' })))
                            );
                        })(),
                        { card: u, bigCard: p, objectType: h, mainObjectType: x, isContentReady: A, isFeedbackMessageVisible: C, isOpened: y, text: f } = o.bigCardPanel,
                        [j, N] = (0, v.useState)(() => A),
                        w = !j && (o.isShimmerVisible || A),
                        P = j && A && void 0 !== u,
                        I = j && !C,
                        S = P && y && void 0 !== p && o.bigCardLoadingState.isResolved,
                        {
                            contentAreaRef: B,
                            lumenRef: R,
                            cardContentRef: O,
                            isFeedbackLayout: L,
                        } = ((e) => {
                            let { isFeedbackMessageVisible: t, isPanelOpened: i } = e,
                                a = (0, v.useRef)(null),
                                n = (0, v.useRef)(null),
                                r = (0, v.useRef)(null),
                                s = (0, v.useRef)(null),
                                o = (0, v.useRef)(null),
                                [l, d] = (0, v.useState)(t),
                                c = (0, e8.U)('(prefers-reduced-motion: reduce)');
                            return (
                                (0, v.useLayoutEffect)(() => {
                                    var e, u;
                                    let _ = a.current,
                                        m = n.current;
                                    if (!_ || !m) return;
                                    if (l !== t) {
                                        let e = r.current;
                                        if (!e || !i) return;
                                        o.current = m.getBoundingClientRect().top;
                                        let a = m.offsetHeight;
                                        if (t) {
                                            let t = e.offsetTop,
                                                i = e.offsetHeight;
                                            (_.style.setProperty('--card-content-top', ''.concat(t, 'px')),
                                                _.style.setProperty('--card-content-height', ''.concat(i, 'px')));
                                        }
                                        (_.style.setProperty('--lumen-height', ''.concat(a, 'px')), d(t));
                                        return;
                                    }
                                    let p = o.current;
                                    if (((o.current = null), c)) {
                                        null == (u = s.current) || u.cancel();
                                        return;
                                    }
                                    if (null === p) return;
                                    null == (e = s.current) || e.cancel();
                                    let v = _.getBoundingClientRect().height / _.offsetHeight,
                                        b = (p - m.getBoundingClientRect().top) / v;
                                    if (!Number.isFinite(b) || !b) return;
                                    let h = Number.parseFloat(getComputedStyle(_).getPropertyValue('--words-big-card-panel-motion-duration'));
                                    s.current = m.animate([{ transform: 'translateY('.concat(b, 'px)') }, { transform: 'translateY(0)' }], {
                                        duration: h,
                                        easing: 'ease-out',
                                    });
                                }, [l, t, i, c]),
                                (0, v.useEffect)(
                                    () => () => {
                                        var e;
                                        return null == (e = s.current) ? void 0 : e.cancel();
                                    },
                                    [],
                                ),
                                { contentAreaRef: a, lumenRef: n, cardContentRef: r, isFeedbackLayout: l }
                            );
                        })({ isFeedbackMessageVisible: C, isPanelOpened: y });
                    return (
                        (0, te.u)(),
                        (0, v.useEffect)(() => {
                            y && A && N(!0);
                        }, [A, y]),
                        (0, v.useEffect)(() => {
                            S && o.markBigCardViewed(u.id, p.id);
                        }, [p, u, S, o]),
                        (0, _.jsxs)('div', {
                            className: rd().root,
                            'data-words-panel-dismiss': !0,
                            children: [
                                (0, _.jsx)(n0.t, { children: (0, _.jsx)('div', { role: 'status', 'aria-atomic': 'true', children: C && c }) }),
                                (0, _.jsxs)('div', {
                                    ref: B,
                                    className: (0, m.$)(rd().contentArea, { [rd().contentArea_mobile]: l, [rd().contentArea_feedback]: L }),
                                    'data-words-panel-dismiss': !0,
                                    children: [
                                        (0, _.jsx)('div', {
                                            ref: R,
                                            className: (0, m.$)(rd().lumen, { [rd().lumen_mobile]: l }),
                                            'aria-hidden': !0,
                                            children: (0, _.jsx)(n6, { className: rd().contentMotion }),
                                        }),
                                        (0, _.jsxs)('div', {
                                            className: (0, m.$)(rd().contentStack, { [rd().contentStack_mobile]: l }),
                                            'aria-busy': w,
                                            'data-words-panel-dismiss': !0,
                                            children: [
                                                (0, _.jsx)(ro, {
                                                    className: (0, m.$)(rd().contentLayer, rd().shimmer, { [rd().contentLayer_visible]: w }),
                                                    motionClassName: rd().contentMotion,
                                                    isActive: w,
                                                }),
                                                (0, _.jsxs)('div', {
                                                    ref: O,
                                                    className: (0, m.$)(rd().contentLayer, rd().content, rd().cardContent, { [rd().contentLayer_visible]: j }),
                                                    'aria-hidden': !I,
                                                    inert: !I,
                                                    'data-words-panel-dismiss': !0,
                                                    children: [
                                                        (0, _.jsxs)('div', {
                                                            className: (0, m.$)(rd().textContainer, rd().contentMotion, { [rd().textContainer_hidden]: !I }),
                                                            'data-words-panel-dismiss': !0,
                                                            children: [
                                                                P &&
                                                                    f &&
                                                                    (0, _.jsx)(eQ.B, {
                                                                        objectType: h,
                                                                        objectId: null != (i = null != (t = null == p ? void 0 : p.id) ? t : u.analyticObjectId) ? i : '',
                                                                        objectPosX: 1,
                                                                        objectPosY: 1,
                                                                        children: (0, _.jsx)(
                                                                            ra,
                                                                            { text: f, isContentVisible: y && I },
                                                                            null != (a = null == p ? void 0 : p.id) ? a : u.id,
                                                                        ),
                                                                    }),
                                                                P &&
                                                                    (null == (e = u.action) ? void 0 : e.url) &&
                                                                    (0, _.jsx)(eQ.B, {
                                                                        objectType: null != (n = u.domainObjectType) ? n : g.DomainObjectType.Link,
                                                                        objectId: u.action.url,
                                                                        objectPosX: 1,
                                                                        objectPosY: 2,
                                                                        children: (0, _.jsx)(nN, {
                                                                            url: u.action.url,
                                                                            title: u.action.title,
                                                                            className: rd().action,
                                                                            analyticObjectId: null != (r = u.analyticObjectId) ? r : '',
                                                                        }),
                                                                    }),
                                                            ],
                                                        }),
                                                        (0, _.jsx)('div', {
                                                            className: (0, m.$)(rd().feedbackButtons, rd().contentLayer, { [rd().contentLayer_visible]: I }),
                                                            'data-words-panel-dismiss': !0,
                                                            children:
                                                                P &&
                                                                (0, _.jsx)(eQ.B, {
                                                                    objectType: p ? h : x,
                                                                    objectId: null != (s = null == p ? void 0 : p.id) ? s : u.id,
                                                                    objectPosX: 1,
                                                                    objectPosY: 3,
                                                                    children: (0, _.jsx)(n5, { className: rd().contentMotion }),
                                                                }),
                                                        }),
                                                    ],
                                                }),
                                                (0, _.jsx)('div', {
                                                    className: (0, m.$)(rd().contentLayer, rd().content, rd().feedback, { [rd().contentLayer_visible]: C }),
                                                    'aria-hidden': !0,
                                                    'data-words-panel-dismiss': !0,
                                                    children: (0, _.jsx)(ec.t, {
                                                        variant: 'div',
                                                        size: 'm',
                                                        weight: 'bold',
                                                        className: (0, m.$)(rd().feedbackMessage, rd().contentMotion),
                                                        children: c,
                                                    }),
                                                }),
                                            ],
                                        }),
                                        (0, _.jsx)('div', {
                                            className: (0, m.$)(rd().contentLayer, rd().sources, { [rd().contentLayer_visible]: j, [rd().sources_hidden]: !I }),
                                            'aria-hidden': !I,
                                            inert: !I,
                                            'data-words-panel-dismiss': !0,
                                            children: P && (0, _.jsx)(re, { objectPosY: 4 }),
                                        }),
                                    ],
                                }),
                                (0, _.jsx)(k.t, {
                                    radius: 'round',
                                    color: 'secondary',
                                    variant: l ? 'text' : 'default',
                                    size: 'm',
                                    icon: (0, _.jsx)(Q.t, { variant: 'arrowDown', size: 'xs', className: (0, m.$)(rd().closeIcon, { [rd().closeIcon_mobile]: l }) }),
                                    onClick: o.bigCardPanel.close,
                                    disabled: !y,
                                    'aria-label': d({ id: 'interface-actions.close' }),
                                    className: (0, m.$)(rd().closeButton, rd().controlsMotion, { [rd().closeButton_mobile]: l }),
                                }),
                                (null == u ? void 0 : u.isLumen) &&
                                    (0, _.jsx)(E.t, {
                                        variant: 'div',
                                        type: 'text',
                                        size: 's',
                                        weight: 'medium',
                                        role: 'note',
                                        tabIndex: 0,
                                        className: (0, m.$)(rd().disclaimer, rd().controlsMotion, { [rd().disclaimer_mobile]: l }),
                                        children: (0, _.jsx)(M.A, { id: 'words.lumen-description' }),
                                    }),
                            ],
                        })
                    );
                }),
                ru = { appear: 500, enter: 500, exit: 300 },
                r_ = {
                    appear: nZ().enter,
                    appearActive: nZ().enter_active,
                    enter: nZ().enter,
                    enterActive: nZ().enter_active,
                    exit: nZ().exit,
                    exitActive: nZ().exit_active,
                },
                rm = (0, p.PA)((e) => {
                    let { onRestoreFocus: t } = e,
                        {
                            words: { bigCardPanel: i },
                            settings: { isMobile: a },
                        } = (0, X.g)(),
                        { formatMessage: n } = (0, b.A)(),
                        {
                            ref: r,
                            focusPanel: s,
                            restoreFocus: o,
                            handleFocusCapture: l,
                        } = ((e) => {
                            let { onRestoreFocus: t } = e,
                                {
                                    words: { bigCardPanel: i },
                                } = (0, X.g)(),
                                a = (0, v.useRef)(null),
                                n = (0, v.useRef)(null),
                                { isOpened: r, isFeedbackMessageVisible: s, isFeedbackDisabled: o } = i,
                                l = (0, j.c)(() => {
                                    var e;
                                    null == (e = a.current) || e.focus({ preventScroll: !0 });
                                }),
                                d = (0, j.c)((e) => {
                                    n.current = e.target;
                                }),
                                c = (0, j.c)(() => {
                                    var e;
                                    (document.activeElement === document.body || (null == (e = a.current) ? void 0 : e.contains(document.activeElement))) && t();
                                });
                            return (
                                (0, v.useEffect)(() => {
                                    let e = n.current;
                                    r &&
                                        (s || o) &&
                                        (null == e ? void 0 : e.closest('[inert], :disabled')) &&
                                        (document.activeElement === document.body || document.activeElement === e) &&
                                        l();
                                }, [l, o, s, r]),
                                { ref: a, focusPanel: l, restoreFocus: c, handleFocusCapture: d }
                            );
                        })({ onRestoreFocus: t }),
                        d = (0, e8.U)('(prefers-reduced-motion: reduce)'),
                        c = (0, j.c)(() => {
                            !i.isOpened && i.trackId && (o(), i.reset());
                        });
                    return (
                        (0, v.useEffect)(() => () => i.reset(), [i]),
                        (0, _.jsx)(nQ.A, {
                            in: i.isOpened,
                            nodeRef: r,
                            timeout: d ? 0 : ru,
                            mountOnEnter: !0,
                            unmountOnExit: !0,
                            appear: !0,
                            classNames: r_,
                            onEnter: s,
                            onExited: c,
                            children: (0, _.jsx)('div', {
                                ref: r,
                                className: (0, m.$)(nZ().root, { [nZ().root_mobile]: a }),
                                role: 'region',
                                'aria-label': n({ id: 'a11y-regions.words' }),
                                tabIndex: -1,
                                inert: !i.isOpened,
                                onFocusCapture: l,
                                'data-words-panel-dismiss': !0,
                                children: (0, _.jsx)(A.a, {
                                    shouldTrackIncomingDeeplink: !1,
                                    pageId: g.AppScreen.LumenFactScreen,
                                    pageIdForFrom: eV.b.LUMEN_FACT_SCREEN,
                                    mainObjectType: i.mainObjectType,
                                    mainObjectId: i.cardId,
                                    pageStyle: a ? g.PageStyles.Fullscreen : g.PageStyles.Sheet,
                                    pagePlacement: a ? g.PagePlacements.Fullscreen : g.PagePlacements.Right,
                                    children: (0, _.jsx)(C.F, {
                                        blockId: g.EntityTypes.WordsInWave,
                                        blockType: g.EntityTypes.WordsInWave,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, _.jsx)(rc, {}),
                                    }),
                                }),
                            }),
                        })
                    );
                });
            var rp = i(59927),
                rv = i(40634),
                rb = i(82194),
                rh = i.n(rb);
            let rx = (0, p.PA)((e) => {
                let { artists: t, open: i, positionElement: a, onOpenChange: n } = e,
                    { formatMessage: r } = (0, b.A)(),
                    {
                        settings: { isMobile: s },
                    } = (0, X.g)();
                return (0, _.jsxs)(ed.n, {
                    isMobile: s,
                    placement: s ? 'bottom' : 'top',
                    open: i,
                    onOpenChange: n,
                    positionElement: s ? void 0 : a,
                    transform: s,
                    customRoleProps: { role: 'menu' },
                    children: [
                        null,
                        (0, _.jsx)(ed.t, {
                            className: rh().root,
                            'aria-label': r({ id: 'interface-actions.context-menu-artists' }),
                            'data-test-id': y.OA.artists.ARTISTS_MENU,
                            children: (0, _.jsx)('div', {
                                className: rh().menuList,
                                children: t.map((e) => (0, _.jsx)(rv.V, { artist: e, className: rh().menuItem }, e.id)),
                            }),
                        }),
                    ],
                });
            });
            var rg = i(55750),
                rA = i(7227),
                rC = i(82141),
                ry = i(4370);
            let rf = { currentContext: void 0, isQueueEmpty: !0, isPlaying: !1 };
            var rj = i(34375),
                rN = i.n(rj),
                rT = i(13946);
            let rk = (0, p.PA)((e) => {
                let {
                        lineClamp: t,
                        shouldShowMyVibeTitle: i,
                        isNonMusic: a,
                        isGenerative: n,
                        withLink: r,
                        hasMultipleArtists: s,
                        mainAlbum: o,
                        entityTitle: l,
                        artists: d,
                        artistsRef: c,
                        isArtistsMenuOpen: u,
                        onArtistsMenuClick: p,
                    } = e,
                    { formatMessage: v } = (0, b.A)();
                if (i)
                    return (0, _.jsx)(E.t, {
                        variant: 'span',
                        className: (0, m.$)(rN().text, rN().important),
                        lineClamp: 1,
                        'data-test-id': y.Xk.vibe.VIBE_DYNAMIC_TITLE_VIBE,
                        children: v({ id: 'entity-names.my-vibe' }),
                    });
                if (a && o)
                    return (0, _.jsx)(tC.N, {
                        href: o.url,
                        className: (0, m.$)(rN().text, rN().important),
                        'data-test-id': y.Xk.vibe.VIBE_DYNAMIC_TITLE_NON_MUSIC_ENTITY_TITLE,
                        children: (0, _.jsx)(E.t, { variant: 'span', className: (0, m.$)(rN().text, rN().important), lineClamp: t, children: o.title }),
                    });
                if (n && l)
                    return (0, _.jsx)(E.t, {
                        variant: 'span',
                        className: (0, m.$)(rN().text, rN().important),
                        lineClamp: t,
                        'data-test-id': y.Xk.vibe.VIBE_DYNAMIC_TITLE_GENERATIVE,
                        children: l,
                    });
                if (d) {
                    let e = (0, _.jsx)(rT.i, {
                        artists: d,
                        captionClassName: (0, m.$)(rN().text, rN().important),
                        linkClassName: (0, m.$)(rN().text, rN().important),
                        className: (0, m.$)(rN().text, rN().important),
                        lineClamp: t,
                        withLink: r,
                        withCustomTooltip: !1,
                        variant: 'breakWord',
                    });
                    return s
                        ? (0, _.jsx)(k.t, {
                              className: rN().button,
                              variant: 'text',
                              'aria-label': v({ id: 'interface-actions.context-menu-artists' }),
                              'aria-haspopup': 'menu',
                              'aria-expanded': u,
                              withRipple: !1,
                              onClick: p,
                              ref: c,
                              'data-test-id': y.Xk.vibe.VIBE_DYNAMIC_TITLE_MULTIPLE_ARTISTS_BUTTON,
                              children: e,
                          })
                        : e;
                }
                return null;
            });
            var rw = i(94345),
                rP = i.n(rw);
            let rI = 'vibe-freemium-block',
                rE = (0, p.PA)((e) => {
                    let { className: t } = e,
                        { user: i } = (0, X.g)(),
                        [a, n] = (0, N.d)(),
                        {
                            openPaymentWidgetModal: r,
                            isShimmerActive: s,
                            isShimmerVisible: o,
                            mainText: l,
                            mainTextA11y: d,
                            additionText: c,
                        } = (0, z.D)({ storeName: 'music', isEnabled: i.isAuthorized && !i.hasPlus, offerElement: { element: a, intersectionPropertyId: rI } }),
                        u = (0, T.L)(() =>
                            i.isAuthorized
                                ? (0, _.jsx)(Y.b, {
                                      ref: n,
                                      'data-intersection-property-id': rI,
                                      mainText: l,
                                      ariaLabel: d,
                                      additionText: c,
                                      isShimmerActive: s,
                                      isShimmerVisible: o,
                                      onClick: r,
                                      className: rP().button,
                                      mainTextClassName: rP().buttonMainText,
                                      additionTextClassName: rP().buttonAdditionText,
                                      'data-test-id': y.Xk.vibe.VIBE_FREEMIUM_BUTTON,
                                  })
                                : (0, _.jsx)(G.H, {
                                      size: 'l',
                                      variant: 'default',
                                      buttonText: (0, _.jsx)(E.t, {
                                          variant: 'span',
                                          size: 'l',
                                          children: (0, _.jsx)(M.A, { id: 'authorization.enter-and-listen-button' }),
                                      }),
                                      className: rP().button,
                                  }),
                        );
                    return (0, _.jsxs)('div', {
                        className: (0, m.$)(rP().root, t),
                        'data-test-id': y.Xk.vibe.VIBE_FREEMIUM_BLOCK,
                        children: [
                            u,
                            (0, _.jsx)(E.t, {
                                variant: 'span',
                                size: 'l',
                                className: rP().description,
                                'data-test-id': y.Xk.vibe.VIBE_FREEMIUM_BLOCK_DESCRIPTION,
                                children: (0, _.jsx)(M.A, { id: 'buy-subscription.new-vibe-description', values: { nbsp: ' ' } }),
                            }),
                        ],
                    });
                }),
                rS = (0, p.PA)((e) => {
                    var t, i, a, n, r, s, o, l, d, c, u, p, x, A, f, N, k;
                    let { withWizardInvitations: w } = e,
                        { formatMessage: P } = (0, b.A)(),
                        I = (() => {
                            let {
                                    words: { bigCardPanel: e },
                                } = (0, X.g)(),
                                t = (0, v.useRef)(null),
                                i = (0, v.useRef)(!1),
                                a = (0, v.useRef)(null),
                                { isOpened: n } = e,
                                r = (0, j.c)((t) => {
                                    t || ((i.current = !0), e.close());
                                }),
                                { context: s, refs: o } = (0, e0.we)({ open: n, onOpenChange: r }),
                                l = (0, e0.s9)(s, { escapeKey: !1, outsidePressEvent: 'click' }),
                                { getFloatingProps: d } = (0, e0.bv)([l]),
                                c = (0, j.c)((e) => {
                                    a.current = e.target;
                                }),
                                u = (0, j.c)((t) => {
                                    var i;
                                    let n = a.current;
                                    ((a.current = null),
                                        e.isOpened &&
                                            !t.defaultPrevented &&
                                            0 !== t.detail &&
                                            t.target === n &&
                                            t.target instanceof HTMLElement &&
                                            t.currentTarget.contains(t.target) &&
                                            t.target.hasAttribute('data-words-panel-dismiss') &&
                                            (null == (i = window.getSelection()) ? void 0 : i.isCollapsed) !== !1 &&
                                            e.close());
                                }),
                                _ = (0, j.c)((t) => {
                                    t.code === a2.v.ESCAPE &&
                                        !t.defaultPrevented &&
                                        e.isOpened &&
                                        t.currentTarget.contains(document.activeElement) &&
                                        (t.preventDefault(), t.stopPropagation(), e.close());
                                }),
                                m = (0, j.c)((i) => {
                                    e.isOpened || (t.current = i.target);
                                }),
                                p = (0, j.c)(() => {
                                    var e;
                                    if (i.current) return;
                                    let a = t.current;
                                    (null == a ||
                                        !a.isConnected ||
                                        a.closest('[inert], [aria-hidden="true"]') ||
                                        (a.focus({ preventScroll: !0 }), document.activeElement !== a)) &&
                                        (null == (e = o.floating.current) || e.focus({ preventScroll: !0 }));
                                });
                            return (
                                (0, v.useEffect)(() => {
                                    n && (i.current = !1);
                                }, [n]),
                                {
                                    regionRef: o.setFloating,
                                    regionProps: d({ onKeyDown: _, onPointerDownCapture: c, onClick: u }),
                                    handleFocusCapture: m,
                                    restoreFocus: p,
                                }
                            );
                        })(),
                        E = (0, v.useRef)(null),
                        S = (0, e0.SV)([I.regionRef, E]),
                        B = (0, v.useRef)(null),
                        M = (0, v.useRef)(null),
                        [O, L] = (0, v.useState)(!1),
                        [W, V] = (0, v.useState)(),
                        {
                            sonataState: z,
                            experiments: q,
                            words: Y,
                            lumen: G,
                            settings: { isMobile: Q },
                            user: J,
                            library: Z,
                            paywall: { modal: ee },
                            vibe: et,
                        } = (0, X.g)(),
                        // for PulseSync: BEGIN read wave animation ordering and artist cover visibility preferences
                        swapVibeAnimationAndWheel = usePulseSyncWaveSetting('modSettings.vibeAnimationEnhancement.swapVibeAnimationAndWheel', false),
                        hideArtistCoverOnNewWave = usePulseSyncWaveSetting('modSettings.vibeAnimationEnhancement.hideArtistCoverOnNewWave', false),
                        // for PulseSync: END read wave animation ordering and artist cover visibility preferences
                        ei = (0, j.c)((e) => {
                            if ((L(e), !e)) {
                                var t;
                                V(null == (t = z.entityMeta) ? void 0 : t.idWithContext);
                            }
                        }),
                        { screen: ea } = (0, R.j)(),
                        en = null == ea ? void 0 : ea.pageIdForFrom;
                    (0, te.u)();
                    let { resetContext: er } = (0, H.B)({ seeds: [e_.M1], pageIdForFrom: en, blockIdForFrom: ''.concat(g.EntityTypes.MyWave, '-').concat(eL.U.RADIO) }),
                        es = et.isShuffleVibe && z.isVibeContext,
                        eo = !es && (q.checkExperiment($.z.WebNextWavePauseState, 'on') || q.checkExperiment($.z.WebNextWaveLikesAndShares, 'on')),
                        el = (0, aV.w)(),
                        {
                            context: ed,
                            isContextResetAvailable: ec,
                            shouldShowMyVibeTitle: eu,
                            shouldHideResetButton: em,
                            player: ep,
                            isTrackColors: ev,
                            fallbackAppearance: eb,
                        } = ((e) => {
                            let {
                                    sonataState: t,
                                    user: i,
                                    vibe: a,
                                    settings: { isMobile: n },
                                } = (0, X.g)(),
                                { formatMessage: r } = (0, b.A)(),
                                {
                                    isPauseStateEnabled: s,
                                    isMyVibeContext: o,
                                    isQueueEmpty: l,
                                    hasPlaybackStarted: d,
                                } = (() => {
                                    let e = (0, t_.e)(),
                                        { experiments: t, wheel: i } = (0, X.g)(),
                                        a = t.checkExperiment($.z.WebNextWavePauseState, 'on'),
                                        n = (0, v.useMemo)(
                                            () =>
                                                new rC.rm(() => ({
                                                    currentContext: null == e ? void 0 : e.state.currentContext.value,
                                                    isQueueEmpty: !a || !(null == e ? void 0 : e.state.queueState.entityList.value.length),
                                                    isPlaying: a && (null == e ? void 0 : e.state.playerState.status.value) === a8.MT.PLAYING,
                                                })),
                                            [a, e],
                                        ),
                                        r = (0, v.useCallback)(
                                            (e) =>
                                                n.onChange(() => {
                                                    (n.value.isPlaying &&
                                                        !i.hasVibePagePlaybackStartedInSession &&
                                                        window.location.pathname === ry.Z.main.href &&
                                                        i.markVibePagePlaybackStarted(),
                                                        e());
                                                }),
                                            [n, i],
                                        ),
                                        {
                                            currentContext: s,
                                            isQueueEmpty: o,
                                            isPlaying: l,
                                        } = (0, v.useSyncExternalStore)(
                                            r,
                                            () => n.value,
                                            () => rf,
                                        ),
                                        d = (0, T.L)(() => {
                                            var e, t, i;
                                            if ((null == s ? void 0 : s.data.type) === iH.K.Vibe)
                                                return null != (i = null == (t = s.data.meta.session) || null == (e = t.wave) ? void 0 : e.seeds) ? i : s.data.seeds;
                                        }),
                                        c = (null == d ? void 0 : d.length) === 1 ? d[0] : void 0;
                                    return {
                                        isPauseStateEnabled: a,
                                        isMyVibeContext: c === e_.M1 || !!(null == c ? void 0 : c.includes(e_.yx)),
                                        isQueueEmpty: o,
                                        hasPlaybackStarted: a && (i.hasVibePagePlaybackStartedInSession || l),
                                    };
                                })(),
                                c = (() => {
                                    var e, t, i, a, n, r;
                                    let { sonataState: s } = (0, X.g)(),
                                        o = (0, t_.e)(),
                                        { formatMessage: l } = (0, b.A)(),
                                        d = null == o ? void 0 : o.state.currentContext.value,
                                        c = null == o ? void 0 : o.state.queueState.currentEntity.value,
                                        u = null == c ? void 0 : c.sourceContext;
                                    if (!(null == d ? void 0 : d.data.type)) return;
                                    let _ = (function (e, t) {
                                        switch (t) {
                                            case iK.h.SEARCH:
                                                return e({ id: 'entity-names.search' });
                                            case iK.h.MUSIC_HISTORY:
                                            case iK.h.MUSIC_HISTORY_SEARCH:
                                                return e({ id: 'entity-names.music-history' });
                                            case iK.h.DOWNLOADED_TRACKS:
                                            case iK.h.USER_TRACKS:
                                                return e({ id: 'entity-names.collection' });
                                            case iK.h.ARTIST_FAMILIAR_FROM_WAVE:
                                                return e({ id: 'page.familiar-vibe' });
                                            case iK.h.ARTIST_MY_COLLECTION:
                                                return e({ id: 'page.familiar-collection' });
                                            default:
                                                return;
                                        }
                                    })(l, null == u ? void 0 : u.data.sourceContextType);
                                    if (_) return _;
                                    switch (d.data.type) {
                                        case iH.K.Album:
                                            if (null == (e = s.entityMeta) ? void 0 : e.isPodcast) return l({ id: 'entity-names.podcast' });
                                            if (null == (t = s.entityMeta) ? void 0 : t.isAudiobook) return l({ id: 'entity-names.book' });
                                            if (null == (i = s.entityMeta) ? void 0 : i.isFairyTale) return l({ id: 'entity-names.fairytale' });
                                            return d.data.meta.title;
                                        case iH.K.Playlist:
                                            return d.data.meta.title;
                                        case iH.K.Vibe: {
                                            let e = null == (a = d.data.meta.session) ? void 0 : a.wave;
                                            if (!e) return;
                                            let t = (0, rA.l)(e);
                                            if (1 === t.seeds.length && t.seeds[0] === e_.M1) return l({ id: 'entity-names.my-vibe' });
                                            return l({ id: 'vibe-actions.vibe-context' }, { type: t.type, name: t.title });
                                        }
                                        case iH.K.Artist:
                                            return l({ id: 'entity-names.artist-popular-tracks' });
                                        case iH.K.Various:
                                            return null == (r = s.entityMeta) || null == (n = r.mainAlbum) ? void 0 : n.title;
                                        case iH.K.Generative:
                                            return l({ id: 'entity-names.generative' });
                                        default:
                                            return;
                                    }
                                })(),
                                { isPlaying: u, isVibeContext: _, entityMeta: m } = t,
                                p = !!(a.isShuffleVibe && _),
                                h = !o,
                                x = r({ id: 'entity-names.my-vibe' }),
                                g = l || !d,
                                A = {
                                    context: o ? x : c,
                                    isContextResetAvailable: h,
                                    shouldShowMyVibeTitle: g,
                                    shouldHideResetButton: l || (g && !n && !h),
                                    player: {
                                        playButtonVariant: n && !m ? 'standalone' : 'inline',
                                        shouldShowTrackInfo: !l && (!n || !!m),
                                        shouldShowArtists: g,
                                        shouldShowArtistsWithTrackTitle: !0,
                                        shouldKeepMobileSpacingOnPause: !0,
                                    },
                                    isTrackColors: i.isAuthorized,
                                    fallbackAppearance: { image: i.isAuthorized && p ? 'reshuffle' : 'default', color: i.isAuthorized && !p ? e : void 0 },
                                };
                            return s
                                ? A
                                : {
                                      context: c && p ? x : c,
                                      isContextResetAvailable: h,
                                      shouldShowMyVibeTitle: !u && (_ || !m),
                                      shouldHideResetButton: !u && !h,
                                      player: {
                                          playButtonVariant: n && !u ? 'cover' : 'inline',
                                          shouldShowTrackInfo: !0,
                                          shouldShowArtists: !u && _,
                                          shouldShowArtistsWithTrackTitle: !1,
                                          shouldKeepMobileSpacingOnPause: !1,
                                      },
                                      isTrackColors: u || p,
                                      fallbackAppearance: { image: p ? 'reshuffle' : 'default', blendMode: u && !p ? 'luminosity' : void 0 },
                                  };
                        })(el.primary),
                        eh = eu && q.checkExperiment($.z.WebNextWavePauseState, 'on'),
                        ex = !!z.entityMeta,
                        eg = Q && !ex,
                        eA = null == (t = z.entityMeta) ? void 0 : t.idWithContext,
                        eC = O || (!!W && W === eA);
                    (0, v.useEffect)(() => {
                        void 0 !== W && W !== eA && V(void 0);
                    }, [eA, W]);
                    let ey = null == (i = z.entityMeta) ? void 0 : i.mainArtist,
                        ef = null == (a = z.entityMeta) ? void 0 : a.mainAlbum,
                        ej = null == (n = z.entityMeta) ? void 0 : n.artists,
                        eN = !!(null == (r = z.entityMeta) ? void 0 : r.isNonUserGenerated),
                        eT = !!(null == (s = z.entityMeta) ? void 0 : s.isNonMusic),
                        ek = z.isGenerativeContext,
                        ew = null == (l = z.entityMeta) || null == (o = l.cutoutCover) ? void 0 : o.uri,
                        // for PulseSync: BEGIN report text when the Wave artist cover is hidden
                        eP = hideArtistCoverOnNewWave ? 'text' : ((e) => {
                        // for PulseSync: END report text when the Wave artist cover is hidden
                            let { artistCutoutCoverUri: t, hasMainArtist: i, releaseCutoutCoverUri: a } = e;
                            return i && (null != a ? a : t) ? (void 0 === a ? 'cutout_artist' : 'cutout_release') : 'text';
                        })({ artistCutoutCoverUri: null == ey || null == (d = ey.cutoutCover) ? void 0 : d.uri, hasMainArtist: !!ey, releaseCutoutCoverUri: ew }),
                        // for PulseSync: BEGIN hide the wave artist cover when requested
                        eI = !hideArtistCoverOnNewWave && !!(null != ew ? ew : null == ey || null == (c = ey.cutoutCover) ? void 0 : c.uri) && !eu,
                        // for PulseSync: END hide the wave artist cover when requested
                        eE = eI && ey,
                        eS = (0, rp.A)(null != ej ? ej : []) > 1,
                        eB = eN && !eS,
                        eW = (0, v.useRef)(null),
                        {
                            isArtistsMenuOpen: eV,
                            artistsMenuPosition: eD,
                            handleArtistsMenuClick: eF,
                            handleArtistsMenuOpenChange: ez,
                        } = ((e) => {
                            let { ref: t } = e,
                                [i, a] = (0, v.useState)(!1),
                                [n, r] = (0, v.useState)(null);
                            return {
                                isArtistsMenuOpen: i,
                                artistsMenuPosition: n,
                                handleArtistsMenuClick: (0, j.c)((e) => {
                                    if (e.detail > 0) {
                                        let { clientX: t, clientY: i } = e;
                                        r({ getBoundingClientRect: () => new DOMRect(t, i, 0, 0) });
                                    } else r(t.current);
                                    a(!0);
                                }),
                                handleArtistsMenuOpenChange: (0, j.c)((e) => {
                                    (a(e), e || r(null));
                                }),
                            };
                        })({ ref: eW });
                    ((e) => {
                        let { albumId: t, displayType: i, trackId: a } = e,
                            n = (0, K.N)(),
                            r = n.get(U.Zf),
                            s = n.get(U.UB),
                            o = (0, v.useRef)(void 0);
                        (0, v.useEffect)(() => {
                            if (!a) {
                                o.current = void 0;
                                return;
                            }
                            let e = ''.concat(a, ':').concat(i);
                            s &&
                                o.current !== e &&
                                ((o.current = e),
                                s
                                    .send(
                                        { name: 'TECH_EVENT_CUTOUT_PHOTO_SHOWN', data: { ...(void 0 === t ? {} : { albumId: String(t) }), displayType: i, trackId: a } },
                                        { topLevelParameter: 'tech-metrics' },
                                    )
                                    .catch((e) => {
                                        r.error(e instanceof Error ? e : String(e));
                                    }));
                        }, [t, i, r, a, s]);
                    })({ albumId: null == (u = z.entityMeta) ? void 0 : u.albumId, displayType: eP, trackId: null == (p = z.entityMeta) ? void 0 : p.id });
                    let eU = !J.hasPlus || !J.isAuthorized,
                        eK = (0, v.useCallback)(
                            (e) =>
                                (0, _.jsx)(aW, {
                                    track: e,
                                    shouldLimitArtistText: eU,
                                    // for PulseSync: BEGIN apply artist cover visibility to swipe previews
                                    hideArtistCover: hideArtistCoverOnNewWave,
                                    // for PulseSync: END apply artist cover visibility to swipe previews
                                    classNames: {
                                        textContainer: (0, m.$)(rN().textContainer, rN().textContainer_playing),
                                        textContainerWithCover: rN().textContainer_withCover,
                                        artistCover: rN().artistCover,
                                        artists: (0, m.$)(rN().text, rN().important),
                                    },
                                }),
                            // for PulseSync: BEGIN refresh swipe previews when the artist cover preference changes
                            [eU, hideArtistCoverOnNewWave],
                            // for PulseSync: END refresh swipe previews when the artist cover preference changes
                        ),
                        eH = (0, v.useCallback)(
                            (e, t) =>
                                (0, _.jsx)(iM, {
                                    track: e,
                                    isLiked: Z.isTrackLiked(String(e.id)),
                                    isDisliked: Z.isTrackDisliked(String(e.id)),
                                    presentation: ep,
                                    isMultiline: q.checkExperiment($.z.WebNextMainPlayerTitle, 'on'),
                                    isPlaying: z.isPlaying,
                                    volume: z.volume,
                                    progress: t,
                                }),
                            [q, Z, ep, z],
                        ),
                        eX = (0, T.L)(() => (eu ? iL : eI ? iR : iO)),
                        e$ = (0, T.L)(() => (eU ? { ...eX, maxFontSize: Math.min(eX.maxFontSize, 72), fallbackMaxLines: 2 } : eX)),
                        eq =
                            J.hasPlus &&
                            (q.checkExperiment($.z.WebNextWaveScreenWordsInWave, 'on') || q.checkExperiment($.z.WebNextWaveScreenWordsInWave, 'on_with_onyx')),
                        eY = Y.isBigCardPanelEnabled && G.isNeededToLoad,
                        eG = Y.bigCardPanel.isOpened,
                        eJ = eG && Q,
                        { solidColor: eZ } = (0, rg.x)(),
                        e1 = { '--track-color': el.primary, '--lumen-color': null != eZ ? eZ : 'transparent' };
                    ((0, v.useEffect)(() => {
                        eY && G.getData();
                    }, [G, eY]),
                        (0, v.useEffect)(() => {
                            eS || ez(!1);
                        }, [ez, eS]));
                    let e2 = (0, T.L)(() =>
                            q.checkExperiment($.z.WebNextShaderFallbackEnabled, 'on')
                                ? (0, _.jsx)(D, { className: rN().vibeAnimation, appearance: eb })
                                : (0, _.jsx)(F, { className: rN().vibeAnimation, averageColor: el.primary, isTrackColors: ev, fallbackAppearance: eb }),
                        ),
                        e8 = (0, j.c)(() => {
                            (J.hasPlus || h.$3, er());
                        }),
                        e5 = (0, j.c)(() => {
                            var e;
                            null == (e = E.current) || e.focus({ preventScroll: !0 });
                        }),
                        e4 = (0, T.L)(() => {
                            let e = z.entityMeta,
                                t = (0, _.jsx)('div', {
                                    className: (0, m.$)(rN().textContainer, {
                                        [rN().textContainer_withCover]: eI && e,
                                        [rN().textContainer_playing]: !eu,
                                        [rN().textContainer_bottomAligned]: eh,
                                        [rN().textContainer_withStandalonePlay]: eh && eg,
                                    }),
                                    children: (0, _.jsx)(aj, {
                                        className: rN().dynamicArtists,
                                        textOptions: e$,
                                        children: (0, _.jsx)(rk, {
                                            shouldShowMyVibeTitle: eu,
                                            isNonMusic: eT,
                                            isGenerative: ek,
                                            withLink: eB,
                                            hasMultipleArtists: eS,
                                            mainAlbum: ef,
                                            entityTitle: null == e ? void 0 : e.title,
                                            artists: ej,
                                            artistsRef: eW,
                                            isArtistsMenuOpen: eV,
                                            onArtistsMenuClick: eF,
                                        }),
                                    }),
                                });
                            return e
                                ? (0, _.jsx)(C.F, {
                                      blockId: g.EntityTypes.MyWave,
                                      blockType: g.EntityTypes.MyWave,
                                      blockPosX: 1,
                                      blockPosY: 1,
                                      objectsCount: 1,
                                      children: (0, _.jsxs)(eQ.B, {
                                          objectType: g.DomainObjectType.Artist,
                                          objectId: e.id,
                                          objectPosX: 1,
                                          objectPosY: 1,
                                          children: [
                                              t,
                                              eE &&
                                                  (0, _.jsx)('div', {
                                                      className: rN().artistCover,
                                                      children: (0, _.jsx)(iF, { artist: ey, withLink: eB, onClick: eF, featCoverUri: ew }),
                                                  }),
                                              ej && eS && (0, _.jsx)(rx, { artists: ej, open: eV, onOpenChange: ez, positionElement: eD }),
                                          ],
                                      }),
                                  })
                                : t;
                        });
                    return (0, _.jsxs)(eM.r, {
                        page: eR.l.HOME_SCREEN,
                        places: [eO.R.MY_WAVE],
                        children: [
                            w && (0, _.jsx)(aU, { withWizardRefresh: !0 }),
                            w && (0, _.jsx)(aq, {}),
                            (0, _.jsxs)('div', {
                                className: (0, m.$)(rN().root, rN().bigCardPanel, {
                                    [rN().root_reshuffle]: es,
                                    [rN().root_withoutPlus]: !J.hasPlus,
                                    [rN().bigCardPanel_opened]: eG,
                                }),
                                onFocusCapture: I.handleFocusCapture,
                                // for PulseSync: BEGIN reverse the wave animation and wheel order when requested
                                style: { flexDirection: swapVibeAnimationAndWheel ? 'row-reverse' : 'row' },
                                // for PulseSync: END reverse the wave animation and wheel order when requested
                                children: [
                                    (0, _.jsx)(az, { inert: eJ, className: (0, m.$)(rN().wheel, { [rN().wheel_hidden]: eJ }) }),
                                    (0, _.jsxs)('div', {
                                        ...I.regionProps,
                                        ref: S,
                                        className: (0, m.$)(rN().meta, {
                                            [rN().meta_noPlus]: !J.hasPlus,
                                            [rN().meta_withRedesignedContext]: eo,
                                            [rN().meta_touchCover]: ex,
                                            [rN().meta_touchCoverPaused]: ex && !z.isPlaying,
                                        }),
                                        tabIndex: -1,
                                        role: 'region',
                                        'aria-label': P({ id: 'entity-names.my-vibe' }),
                                        'data-test-id': y.Xk.vibe.VIBE_META,
                                        'data-words-panel-dismiss': !0,
                                        children: [
                                            (0, _.jsx)('div', {
                                                className: (0, m.$)(rN().bigCardPanelBackground, { [rN().bigCardPanelBackground_visible]: eG }),
                                                style: e1,
                                                'aria-hidden': !0,
                                            }),
                                            (0, _.jsx)(C.F, {
                                                blockId: g.EntityTypes.Toolbar,
                                                blockType: g.EntityTypes.Toolbar,
                                                blockPosX: 1,
                                                blockPosY: 1,
                                                objectsCount: 1,
                                                children: (0, _.jsx)(eQ.B, {
                                                    objectType: g.DomainObjectType.Wave,
                                                    objectId: e_.M1,
                                                    objectPosX: 1,
                                                    objectPosY: 1,
                                                    children: (0, _.jsx)(eo ? ag : aM, {
                                                        className: (0, m.$)(rN().context, { [rN().context_hidden]: eG, [rN().context_mobile]: Q }),
                                                        context: ed,
                                                        isResetAvailable: ec,
                                                        isHidden: em || eG,
                                                        onClick: e8,
                                                        onKeyboardReset: e5,
                                                    }),
                                                }),
                                            }),
                                            (0, _.jsxs)('div', {
                                                ref: B,
                                                className: (0, m.$)(rN().entityMeta, { [rN().entityMeta_swipeable]: !1 }),
                                                'aria-hidden': eG,
                                                inert: eG,
                                                children: [
                                                    e2,
                                                    (0, _.jsx)(
                                                        'div',
                                                        {
                                                            className: (0, m.$)(rN().entityMetaBody, {
                                                                [rN().entityMetaBody_hidden]: eG,
                                                                [rN().entityMetaBody_mobile]: Q,
                                                                [rN().entityMetaBody_swiping]: O,
                                                                [rN().entityMetaBody_withoutAnimation]: eC,
                                                            }),
                                                            children: e4,
                                                        },
                                                        ''.concat(null != (N = null == (x = z.entityMeta) ? void 0 : x.idWithContext) ? N : 'default', '-').concat(eu),
                                                    ),
                                                ],
                                            }),
                                            (0, _.jsxs)('div', {
                                                className: (0, m.$)(rN().playerBlock, {
                                                    [rN().playerBlock_withFreemium]: !J.hasPlus,
                                                    [rN().playerBlock_shifted]: eG && !Q,
                                                }),
                                                inert: eJ,
                                                'data-words-panel-dismiss': !0,
                                                children: [
                                                    (0, _.jsx)(C.F, {
                                                        blockId: g.EntityTypes.MyWave,
                                                        blockType: g.EntityTypes.MyWave,
                                                        blockPosX: 1,
                                                        blockPosY: 1,
                                                        objectsCount: 1,
                                                        children: (0, _.jsxs)(eQ.B, {
                                                            objectType: g.DomainObjectType.Track,
                                                            objectId: null != (k = null == (A = z.entityMeta) ? void 0 : A.id) ? k : '',
                                                            objectPosX: 1,
                                                            objectPosY: 1,
                                                            children: [
                                                                (0, _.jsx)(ik, {
                                                                    ref: M,
                                                                    presentation: ep,
                                                                    className: (0, m.$)(rN().player, {
                                                                        [rN().player_hidden]: eJ,
                                                                        [rN().player_swiping]: O,
                                                                        [rN().player_withoutAnimation]: eC,
                                                                    }),
                                                                    albumCoverClassName: (0, m.$)(rN().albumCover, { [rN().albumCover_hidden]: eG || (eh && !eg) }),
                                                                }),
                                                                (0, _.jsx)(a1, {
                                                                    artistRef: B,
                                                                    playerRef: M,
                                                                    disabled: eG || eu || eV,
                                                                    onActiveChange: ei,
                                                                    renderArtist: eK,
                                                                    renderPlayer: eH,
                                                                }),
                                                            ],
                                                        }),
                                                    }),
                                                    eq &&
                                                        (0, _.jsx)('div', {
                                                            className: (0, m.$)(rN().words, { [rN().words_hidden]: eG, [rN().words_mobile]: Q }),
                                                            'aria-hidden': eG,
                                                            inert: eG,
                                                            children: (0, _.jsx)(nG, { trackId: null == (f = z.entityMeta) ? void 0 : f.id }),
                                                        }),
                                                    !J.hasPlus && (0, _.jsx)(rE, { className: rN().freemiumBlock }),
                                                ],
                                            }),
                                            (0, _.jsx)(rm, { onRestoreFocus: I.restoreFocus }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    });
                }),
                // for PulseSync: BEGIN measure the wave quality label
                pulseSyncObserveWaveQualityLabel = (label) => {
                    if (!label) return;
                    const viewport = label.parentElement;
                    const observer = new ResizeObserver(([{ contentRect }]) => {
                        if (contentRect.width > 0) viewport.style.width = `${contentRect.width}px`;
                    });
                    observer.observe(label);
                    return () => observer.disconnect();
                },
                // for PulseSync: END measure the wave quality label
                // for PulseSync: BEGIN slide wave badges in and out
                PulseSyncWaveSlidingBadge = ({ visible, children }) =>
                    (0, _.jsx)('div', {
                        className: 'PulseSync_waveSlidingBadge',
                        'data-visible': visible,
                        inert: !visible,
                        children: (0, _.jsx)('div', { className: 'PulseSync_waveSlidingBadgeMotion', children }),
                    }),
                // for PulseSync: END slide wave badges in and out
                // for PulseSync: BEGIN select the WASAPI output device from the wave badge
                PulseSyncWaveWasapiDeviceBadge = ({ deviceName }) => {
                    const { notify } = (0, nr.l)();
                    const [lastDeviceName, setLastDeviceName] = (0, v.useState)(deviceName);
                    const [menuOpen, setMenuOpen] = (0, v.useState)(false);
                    const [menuData, setMenuData] = (0, v.useState)(null);
                    const [selecting, setSelecting] = (0, v.useState)(false);
                    const visible = Boolean(deviceName);
                    const open = visible && menuOpen;
                    const label = deviceName || lastDeviceName;
                    (0, v.useLayoutEffect)(() => {
                        if (deviceName) setLastDeviceName(deviceName);
                        else setMenuOpen(false);
                    }, [deviceName]);
                    (0, v.useEffect)(() => {
                        if (!open) return;
                        let current = true;
                        const output = window.nativeAudioOutput;
                        if (!output?.listWasapiExclusiveDevices || !output?.getSelectedWasapiExclusiveDeviceId) {
                            setMenuData({ error: true });
                            return;
                        }
                        Promise.all([output.listWasapiExclusiveDevices({ includeFormats: false }), output.getSelectedWasapiExclusiveDeviceId()])
                            .then(([devices, selectedDeviceId]) => {
                                if (current) {
                                    setMenuData({
                                        devices: devices.filter((device) => device.state === 'active'),
                                        selectedDeviceId: selectedDeviceId ?? null,
                                    });
                                }
                            })
                            .catch(() => {
                                if (current) setMenuData({ error: true });
                            });
                        return () => {
                            current = false;
                        };
                    }, [open]);
                    const onOpenChange = (nextOpen) => {
                        if (nextOpen) setMenuData(null);
                        setMenuOpen(nextOpen);
                    };
                    const selectDevice = async (id) => {
                        if (selecting || !menuData || id === menuData.selectedDeviceId) return;
                        setSelecting(true);
                        try {
                            await window.nativeAudioOutput.selectWasapiExclusiveDevice(id);
                        } catch {
                            notify((0, _.jsx)(ns.h, { error: 'Не удалось выбрать устройство вывода WASAPI Exclusive' }), { containerId: nn.u.ERROR });
                        } finally {
                            setSelecting(false);
                        }
                    };
                    return (0, _.jsx)(PulseSyncWaveSlidingBadge, {
                        visible,
                        children:
                            label &&
                            (0, _.jsx)(tk.W1, {
                                className: `${eG().beta} PulseSync_waveWasapiButton PulseSync_waveWasapiDeviceButton`,
                                placement: 'top-start',
                                offsetOptions: ({ elements, placement }) => {
                                    const labelElement = elements.reference.querySelector('.PulseSync_waveWasapiDeviceLabel');
                                    if (!labelElement || !/^(top|bottom)-start$/.test(placement)) return 10;
                                    return {
                                        mainAxis: 10,
                                        crossAxis: labelElement.getBoundingClientRect().left - elements.reference.getBoundingClientRect().left,
                                    };
                                },
                                shiftPadding: 8,
                                radius: 'xl',
                                size: 'default',
                                withHover: false,
                                open,
                                onOpenChange,
                                disabled: selecting,
                                ariaLabel: `Устройство вывода WASAPI Exclusive: ${label}`,
                                title: label,
                                label: (0, _.jsx)(E.t, {
                                    className: 'PulseSync_waveWasapiDeviceLabel',
                                    variant: 'span',
                                    type: 'text',
                                    size: 's',
                                    weight: 'medium',
                                    children: label,
                                }),
                                children:
                                    !menuData || menuData.error
                                        ? (0, _.jsx)(tk.Dr, {
                                              disabled: true,
                                              label: menuData ? 'Не удалось загрузить устройства' : 'Загружаем устройства…',
                                          })
                                        : [{ id: null, name: 'По умолчанию' }, ...menuData.devices].map(({ id, name }) =>
                                              (0, _.jsx)(
                                                  tk.Dr,
                                                  {
                                                      role: 'menuitemradio',
                                                      'aria-checked': id === menuData.selectedDeviceId,
                                                      label: name,
                                                      icon: id === menuData.selectedDeviceId ? (0, _.jsx)(Q.t, { variant: 'check', size: 'xxs' }) : null,
                                                      onClick: () => void selectDevice(id),
                                                  },
                                                  id ?? 'default',
                                              ),
                                          ),
                            }),
                    });
                },
                // for PulseSync: END select the WASAPI output device from the wave badge
                rB = (0, p.PA)((e) => {
                    var t, i;
                    let { withVideoModal: a, withWizardInvitations: n } = e,
                        {
                            main: r,
                            user: s,
                            words: o,
                            experiments: l,
                            releaseNotes: d,
                            // for PulseSync: BEGIN access track quality in the wave header
                            quality: pulseSyncQuality,
                            // for PulseSync: END access track quality in the wave header
                            fullscreenVideoPlayer: c,
                            sonataState: { entityMeta: u },
                            settings: { isMobile: p },
                        } = (0, X.g)(),
                        { formatMessage: M } = (0, b.A)(),
                        R = (0, eF.B)(),
                        { contentScrollRef: O, setContentScrollRef: L } = (0, eu.g)(),
                        [W, V] = (0, N.d)(),
                        D = (0, eS.d)(),
                        F = (0, eE.C)(),
                        { theme: z } = (0, eK.W)(),
                        // for PulseSync: BEGIN enable the new wave page variant without server experiment gating
                        pulseSyncPathname = (0, x.usePathname)(),
                        U = pulseSyncPathname === ry.Z.main.href || pulseSyncPathname === ry.Z.video.href,
                        // for PulseSync: END enable the new wave page variant without server experiment gating
                        K = (0, ez.Z)(null != (i = null == (t = r.specialHeader) ? void 0 : t.url) ? i : '');
                    // for PulseSync: BEGIN wave badges for remote playback, WASAPI output and track quality
                    // for PulseSync: BEGIN use the existing remote-device bubble for listening rooms
                    const pulseSyncRoomLabel = pulseSyncControlStatus.L();
                    // for PulseSync: END use the existing remote-device bubble for listening rooms
                    const pulseSyncQualityPlayer = (0, t_.e)(),
                        pulseSyncShowAudioQualityOnNewWave = usePulseSyncWaveSetting('modSettings.vibeAnimationEnhancement.showAudioQualityOnNewWave', true),
                        [isRemoteDeviceConnected, setIsRemoteDeviceConnected] = (0, v.useState)(window.isRemoteDeviceConnected ?? !1),
                        [remoteDevice, setRemoteDevice] = (0, v.useState)(window.remoteDevice ?? null),
                        [pulseSyncTrackQualityBadge, setPulseSyncTrackQualityBadge] = (0, v.useState)({ label: '', visible: false }),
                        [pulseSyncWasapiBadge, setPulseSyncWasapiBadge] = (0, v.useState)({ active: false, deviceName: null, issue: null });
                    (0, v.useEffect)(() => {
                        const updateLabel = (0, tJ.A)((label) => {
                            setPulseSyncTrackQualityBadge((previous) => (label ? { label, visible: true } : { label: previous.label, visible: false }));
                        }, 500);
                        let latestLabel;
                        // for PulseSync: BEGIN preserve bitrate through partial updates for the same track and format
                        let lastBitrate;
                        const onTrackQuality = (info, trackId) => {
                            const { quality, codec, bitsPerSample, sampleRate, bitrateKbits } = info ?? {};
                            if (lastBitrate && (lastBitrate.trackId !== trackId || (info && (lastBitrate.quality !== quality || lastBitrate.codec !== codec)))) {
                                lastBitrate = void 0;
                            }
                            if (trackId != null && bitrateKbits != null) lastBitrate = { trackId, quality, codec, value: bitrateKbits };
                            const format = [quality, codec].filter(Boolean).join(': ');
                            const resolution = bitsPerSample && sampleRate ? `${bitsPerSample}/${Math.round(sampleRate / 100) / 10}` : null;
                            const displayedBitrate = info ? (bitrateKbits ?? lastBitrate?.value) : null;
                            const bitrate = displayedBitrate != null ? `${displayedBitrate} kbits/s` : null;
                            const label = [format, resolution, bitrate].filter(Boolean).join(' ');
                            if (label === latestLabel) return;
                            latestLabel = label;
                            updateLabel(label);
                        };
                        // for PulseSync: END preserve bitrate through partial updates for the same track and format
                        let qualityApi, unsubscribe;
                        const subscribe = () => {
                            if (!pulseSyncQualityPlayer || !window.PulseSyncTrackQuality || qualityApi === window.PulseSyncTrackQuality) return;
                            unsubscribe?.();
                            updateLabel.cancel();
                            latestLabel = undefined;
                            lastBitrate = undefined;
                            qualityApi = window.PulseSyncTrackQuality;
                            unsubscribe = qualityApi?.subscribeToCurrentTrack(pulseSyncQualityPlayer, onTrackQuality);
                        };
                        document.addEventListener('pulsesync:runtime-ready', subscribe);
                        subscribe();
                        return () => {
                            document.removeEventListener('pulsesync:runtime-ready', subscribe);
                            unsubscribe?.();
                            updateLabel.cancel();
                        };
                    }, [pulseSyncQualityPlayer]);
                    (0, v.useEffect)(() => {
                        let current = true;
                        let stateEventReceived = false;
                        let inactiveTimer = null;
                        let lastActiveBadge = null;
                        const clearInactiveTimer = () => {
                            if (inactiveTimer !== null) clearTimeout(inactiveTimer);
                            inactiveTimer = null;
                        };
                        const updatePulseSyncWasapiExclusiveOutputState = (state) => {
                            if (!current) return;
                            const enabled = state?.enabled === true;
                            const session = state?.session;
                            const issue = enabled ? state.outputIssue || (state.lastError ? 'playback-error' : null) : null;
                            const active = enabled && !issue && (state.active === true || session?.state === 'running');
                            if (active) {
                                clearInactiveTimer();
                                lastActiveBadge = {
                                    active: true,
                                    deviceName: session?.rendererState?.deviceName ?? session?.lastRendererServiceState?.deviceName ?? lastActiveBadge?.deviceName,
                                    issue: null,
                                };
                                setPulseSyncWasapiBadge(lastActiveBadge);
                            } else if (enabled && !issue && lastActiveBadge) {
                                if (inactiveTimer === null) {
                                    inactiveTimer = setTimeout(() => {
                                        inactiveTimer = null;
                                        lastActiveBadge = null;
                                        if (current) setPulseSyncWasapiBadge({ active: false, deviceName: null, issue: null });
                                    }, 3000);
                                }
                            } else {
                                clearInactiveTimer();
                                lastActiveBadge = null;
                                setPulseSyncWasapiBadge({ active: false, deviceName: null, issue });
                            }
                        };
                        window?.nativeAudioOutput
                            ?.getWasapiExclusiveStatus?.()
                            ?.then?.((status) => {
                                if (!stateEventReceived) updatePulseSyncWasapiExclusiveOutputState(status?.outputState ?? null);
                            })
                            ?.catch?.(() => {});
                        const unsubscribe = window.musicDesktop?.pulsesync?.audio?.onWasapiStateChanged?.((state) => {
                            stateEventReceived = true;
                            updatePulseSyncWasapiExclusiveOutputState(state);
                        });
                        return () => {
                            current = false;
                            clearInactiveTimer();
                            if (typeof unsubscribe === 'function') unsubscribe();
                        };
                    }, []);
                    (0, v.useEffect)(() => {
                        const onConnected = (device_info) => {
                                setIsRemoteDeviceConnected(true);
                                setRemoteDevice(device_info);
                            },
                            onDisconnected = () => {
                                setIsRemoteDeviceConnected(false);
                                setRemoteDevice(null);
                            };
                        return (
                            (window.onRemoteDeviceConnected ??= []).push(onConnected),
                            (window.onRemoteDeviceDisconnected ??= []).push(onDisconnected),
                            () => {
                                window.onRemoteDeviceConnected = window.onRemoteDeviceConnected.filter((listener) => listener !== onConnected);
                                window.onRemoteDeviceDisconnected = window.onRemoteDeviceDisconnected.filter((listener) => listener !== onDisconnected);
                            }
                        );
                    }, []);
                    const deviceTypeMap = {
                            UNSPECIFIED: 'Неизвестного устройства',
                            WEB: 'Сайта',
                            ANDROID: 'Android приложения',
                            IOS: 'IOS приложения',
                            SMART_SPEAKER: 'Умной колонки',
                            WEB_TV: 'ТВ',
                            ANDROID_TV: 'Android ТВ',
                            APPLE_TV: 'Apple ТВ',
                            ANDROID_WEAR: 'Android часов',
                            WEB_DESKTOP: 'ПК приложения',
                        },
                        pulseSyncWasapiIsActive = pulseSyncWasapiBadge.active,
                        pulseSyncWasapiDeviceName = pulseSyncWasapiBadge.deviceName,
                        pulseSyncWasapiLabel =
                            pulseSyncWasapiBadge.issue === 'unsupported-mp3'
                                ? 'WASAPI Exclusive: MP3 не поддерживается'
                                : pulseSyncWasapiBadge.issue
                                  ? 'WASAPI Exclusive: ошибка воспроизведения'
                                  : 'WASAPI Exclusive',
                        pulseSyncWasapiDescription = pulseSyncWasapiBadge.issue ? `${pulseSyncWasapiLabel}. Настройки звука` : 'WASAPI Exclusive активен. Настройки звука',
                        // for PulseSync: BEGIN refresh the existing bubble on listening role changes
                        pulseSyncYnisonBubble = (0, v.useMemo)(() => {
                            // for PulseSync: BEGIN show room text through the remote-device bubble
                            if (!isRemoteDeviceConnected && !pulseSyncRoomLabel) return null;
                            const remoteControlText = pulseSyncRoomLabel ?? `Управление с ${deviceTypeMap?.[remoteDevice?.info?.type] ?? ''}: ${remoteDevice?.info?.title ?? ''}`;
                            // for PulseSync: END show room text through the remote-device bubble
                            return (0, _.jsx)(k.t, {
                                color: 'secondary',
                                radius: 'xl',
                                'aria-label': remoteControlText,
                                // for PulseSync: BEGIN open listening room from the wave badge
                                'aria-haspopup': pulseSyncRoomLabel ? 'dialog' : undefined,
                                onClick: pulseSyncRoomLabel ? (event) => window.dispatchEvent(new CustomEvent('pulsesync:listening-room', { detail: { anchor: event.currentTarget } })) : undefined,
                                // for PulseSync: END open listening room from the wave badge
                                className: eG().beta,
                                style: {
                                    marginInlineEnd: 'var(--ym-spacer-size-xs)',
                                    color: 'white',
                                    cursor: pulseSyncRoomLabel ? 'pointer' : undefined,
                                },
                                // for PulseSync: BEGIN highlight the clickable listening room badge
                                withHover: Boolean(pulseSyncRoomLabel),
                                // for PulseSync: END highlight the clickable listening room badge
                                children: (0, _.jsx)(E.t, {
                                    variant: 'div',
                                    type: 'text',
                                    size: 's',
                                    weight: 'medium',
                                    children: remoteControlText,
                                }),
                            });
                        }, [isRemoteDeviceConnected, remoteDevice?.info?.type, remoteDevice?.info?.title, pulseSyncRoomLabel]),
                        // for PulseSync: END refresh the existing bubble on listening role changes
                        pulseSyncAudioQualityBubble = (0, v.useMemo)(() => {
                            const { label, visible } = pulseSyncTrackQualityBadge;
                            return (0, _.jsx)(PulseSyncWaveSlidingBadge, {
                                visible: visible && (pulseSyncShowAudioQualityOnNewWave || pulseSyncWasapiIsActive),
                                children:
                                    label &&
                                    (0, _.jsx)(k.t, {
                                        color: 'secondary',
                                        radius: 'xl',
                                        type: 'button',
                                        'aria-label': 'Качество трека: '.concat(label),
                                        'aria-haspopup': 'dialog',
                                        title: M({
                                            id: 'player-actions.audio-quality',
                                        }),
                                        onClick: pulseSyncQuality.modal.open,
                                        className: eG().beta,
                                        style: {
                                            marginInlineEnd: 'var(--ym-spacer-size-xs)',
                                            color: 'white',
                                            cursor: 'pointer',
                                        },
                                        withHover: !1,
                                        // for PulseSync: BEGIN animate updates to the wave quality label
                                        children: (0, _.jsx)(E.t, {
                                            variant: 'span',
                                            type: 'text',
                                            size: 's',
                                            weight: 'medium',
                                            className: 'PulseSync_waveQualityLabel',
                                            children: (0, _.jsx)('span', { ref: pulseSyncObserveWaveQualityLabel, children: label }),
                                        }),
                                        // for PulseSync: END animate updates to the wave quality label
                                    }),
                            });
                        }, [pulseSyncTrackQualityBadge, pulseSyncShowAudioQualityOnNewWave, pulseSyncWasapiIsActive, pulseSyncQuality.modal.open, M]),
                        pulseSyncWasapiStateBubble = (0, _.jsx)(PulseSyncWaveSlidingBadge, {
                            visible: pulseSyncWasapiIsActive || Boolean(pulseSyncWasapiBadge.issue),
                            children: (0, _.jsx)(k.t, {
                                color: 'secondary',
                                radius: 'xl',
                                'aria-label': pulseSyncWasapiDescription,
                                'aria-haspopup': 'dialog',
                                title: pulseSyncWasapiDescription,
                                onClick: pulseSyncQuality.modal.open,
                                className: `${eG().beta} PulseSync_waveWasapiButton`,
                                withHover: !1,
                                children: (0, _.jsx)(E.t, {
                                    variant: 'span',
                                    type: 'text',
                                    size: 's',
                                    weight: 'medium',
                                    children: pulseSyncWasapiLabel,
                                }),
                            }),
                        }),
                        pulseSyncWasapiDeviceBubble = (0, _.jsx)(PulseSyncWaveWasapiDeviceBadge, {
                            deviceName: pulseSyncWasapiIsActive ? pulseSyncWasapiDeviceName : null,
                        });
                    // for PulseSync: END wave badges for remote playback, WASAPI output and track quality
                    ((0, v.useEffect)(() => {
                        var e, t;
                        if (!a || !D) return;
                        let i = (0, eX.j)(),
                            n = null != (e = null == i ? void 0 : i.get(eH.K.IDS)) ? e : null,
                            r = null != (t = null == i ? void 0 : i.get(eH.K.ACTIVE_INDEX)) ? t : null,
                            { clipIds: s, activeClipIndex: o } = (0, ew.V)(n, r);
                        (F(s, o), c.setOpenedFromMain());
                    }, [a, D, c, F]),
                        (0, v.useEffect)(
                            () => () => {
                                (r.reset(), U || r.landing.reset());
                            },
                            [r, r.landing, U],
                        ),
                        (0, eD.J)(r.landing.isResolved),
                        (() => {
                            // for PulseSync: BEGIN load the Wave entry point on the active page variant
                            const { entryPoint: t } = r,
                                a = t.isEnabled,
                                n = t.isNeededToLoad;
                            (0, v.useEffect)(() => {
                                U && a && n && t.getData();
                            }, [t, a, n, U]);
                            // for PulseSync: END load the Wave entry point on the active page variant
                        })());
                    let H = l.checkExperiment($.z.WebNextDisableVibe, 'on'),
                        q = (0, j.c)(() => {
                            d.isReady && d.modal.open();
                        }),
                        Y = (0, v.useMemo)(() => (H ? { 'margin-block-start': '1vh' } : {}), [H]),
                        G = (0, v.useMemo)(() => {
                            if (l.checkExperiment($.z.WebNextBetaLabel, 'off')) return null;
                            {
                                let e = l.checkExperiment($.z.WebNextBetaLabel, 'version'),
                                    t = M({ id: 'desktop.app-version' }, { version: R }),
                                    i = e ? R : 'Beta';
                                return (0, _.jsxs)(I.m, {
                                    placement: 'left',
                                    offsetOptions: 4,
                                    children: [
                                        (0, _.jsx)(k.t, {
                                            color: 'secondary',
                                            radius: 'xl',
                                            'aria-label': e ? t : 'Beta '.concat(t),
                                            className: (0, m.$)(eG().beta, { [eG().beta_withReleaseNotes]: d.isReady }),
                                            onClick: q,
                                            'data-test-id': y.Xk.main.RELEASE_NOTES_BUTTON,
                                            children: (0, _.jsx)(E.t, { variant: 'div', type: 'text', size: 's', weight: 'medium', children: i }),
                                        }),
                                        (0, _.jsx)(I.Z, { children: R }),
                                    ],
                                });
                            }
                        }, [l, M, q, d.isReady, R]),
                        Q = (0, m.$)(eG().betaSlot, { [eG().betaSlot_newVibe]: U }),
                        J = (0, v.useMemo)(() => {
                            if (!r.specialHeader) return {};
                            let e = z === eU.S.Light ? r.specialHeader.lightTheme : r.specialHeader.darkTheme;
                            return { '--special-button-background': e.backgroundColor, '--special-button-color': e.textColor };
                        }, [r.specialHeader, z]),
                        Z = (0, T.L)(() => {
                            let e = l.checkExperiment($.z.WebNextRewind2024, 'on');
                            return r.specialHeader
                                ? (0, _.jsxs)('div', {
                                      className: eG().specialHeaderContainer,
                                      children: [
                                          e &&
                                              (0, _.jsx)(w._, {
                                                  src: 'avatars.mds.yandex.net/get-music-misc/70683/img.6b0436a44b3103177395f4e2/orig',
                                                  withAvatarReplace: !0,
                                                  className: eG().specialHeaderImage,
                                                  fit: 'contain',
                                              }),
                                          (0, _.jsx)(k.t, {
                                              color: 'secondary',
                                              size: 'default',
                                              radius: 'xxxl',
                                              role: 'link',
                                              className: eG().specialHeader,
                                              withHover: !1,
                                              style: J,
                                              onClick: K,
                                              children: r.specialHeader.title,
                                          }),
                                      ],
                                  })
                                : null;
                        }),
                        ee = (0, T.L)(() =>
                            U
                                ? null
                                : l.checkExperiment($.z.WebNextFooterDisclaimer, 'on')
                                  ? (0, _.jsx)(e$.w, { className: eG().footer })
                                  : (0, _.jsx)(eq.A, { children: (0, _.jsx)(e$.w, { className: eG().footer }) }),
                        ),
                        et = (0, j.c)(() => {
                            if (!r.landing.isLoaded) return;
                            let e = s.isAuthorized ? f.p.MAIN : f.p.MAIN_NOLOGIN;
                            return r.landing.getSkeleton({ id: e }, { preloadBlocksCount: 2, withWizardRefresh: n });
                        }),
                        ei = (0, j.c)(() => {
                            if (r.landing.isLoaded) return r.landing.getSkeleton({ id: f.p.WEB_MAIN }, { preloadBlocksCount: 2, withWizardRefresh: n });
                        });
                    if (((0, eP.y)(ei), r.landing.isNeededToLoad && !U)) {
                        let e = r.getSpecialHeader(),
                            t = s.isAuthorized ? f.p.MAIN : f.p.MAIN_NOLOGIN;
                        (0, v.use)(Promise.allSettled([r.landing.getSkeleton({ id: t }, { preloadBlocksCount: 2, withWizardRefresh: n }), e]));
                    }
                    a && !D && (0, x.notFound)();
                    let ea = (0, T.L)(() => {
                        if (U) {
                            var e;
                            return (0, _.jsx)(A.a, {
                                shouldTrackIncomingDeeplink: !a,
                                pageId: g.AppScreen.WaveLandingScreen,
                                pageIdForFrom: eV.b.WAVE_LANDING_SCREEN,
                                mainObjectId: null != (e = null == u ? void 0 : u.id) ? e : '',
                                mainObjectType: u ? g.DomainObjectType.Track : g.DomainObjectType.NonApplicable,
                                children: (0, _.jsxs)('div', {
                                    className: eG().vibeWidgetContainer,
                                    'data-test-id': y.Xk.main.MAIN_PAGE,
                                    children: [
                                        (0, _.jsxs)('div', {
                                            className: (0, m.$)(eG().actionsBar, { [eG().actionsBar_desktop]: h.NN, [eG().actionsBar_hidden]: o.bigCardPanel.isOpened }),
                                            'aria-hidden': o.bigCardPanel.isOpened,
                                            children: [
                                                p && (0, _.jsx)(eB.F, { withMeta: !1, variant: 'mobile', className: eG().userProfile }),
                                                r.withEntryPointButton && (0, _.jsx)(e3, {}),
                                            ],
                                        }),
                                        (0, _.jsx)(rS, { withWizardInvitations: n }),
                                        // for PulseSync: BEGIN render remote playback, WASAPI and track quality wave badges
                                        (0, _.jsxs)('div', {
                                            className: Q,
                                            children: [pulseSyncYnisonBubble, pulseSyncWasapiStateBubble, pulseSyncWasapiDeviceBubble, pulseSyncAudioQualityBubble, G],
                                        }),
                                        // for PulseSync: END render remote playback, WASAPI and track quality wave badges
                                    ],
                                }),
                            });
                        }
                        return (0, _.jsx)(A.a, {
                            shouldTrackIncomingDeeplink: !a,
                            pageId: g.AppScreen.MainScreen,
                            pageIdForFrom: eV.b.HOME,
                            children: (0, _.jsx)(eI.h, {
                                scrollElement: O,
                                headerElement: W,
                                children: (0, _.jsxs)(P.N, {
                                    className: eG().root,
                                    containerClassName: eG().content,
                                    ref: L,
                                    'data-test-id': y.Xk.main.MAIN_PAGE,
                                    children: [
                                        Z,
                                        // for PulseSync: BEGIN render WASAPI and track quality wave badges
                                        (0, _.jsxs)('div', {
                                            className: Q,
                                            children: [pulseSyncWasapiStateBubble, pulseSyncWasapiDeviceBubble, pulseSyncAudioQualityBubble, G],
                                        }),
                                        // for PulseSync: END render WASAPI and track quality wave badges
                                        !H &&
                                            (0, _.jsx)(C.F, {
                                                blockIdForFrom: eW.h.RUP_MAIN_RADIO,
                                                blockId: eL.U.RUP,
                                                blockType: eL.U.RUP,
                                                blockPosX: 1,
                                                blockPosY: 1,
                                                objectsCount: 0,
                                                children: (0, _.jsx)(eN, { className: eG().vibe }),
                                            }),
                                        (0, _.jsx)(S.E, {
                                            landing: r.landing,
                                            headerConcealerComponent: (0, _.jsx)('div', { ref: V }),
                                            errorComponent: (0, _.jsx)(B.SomethingWentWrong, { className: eG().error, withBackwardControl: !1 }),
                                            containerClassName: eG().landing,
                                            containerStyle: Y,
                                            tabWithHeadingTitle: !0,
                                            tabWithCovers: !0,
                                            tabWithSubtitle: !0,
                                        }),
                                        ee,
                                    ],
                                }),
                            }),
                        });
                    });
                    return (0, _.jsxs)(eM.r, {
                        page: eR.l.HOME_SCREEN,
                        places: [eO.R.MY_WAVE],
                        children: [ea, n && !U && (0, _.jsx)(ek.D, {}), (0, _.jsx)(eT.p, { onFinishSuccess: et })],
                    });
                });
        },
        99954: (e) => {
            e.exports = {
                root: 'WordsBigCardPanelFeedbackButtons_root__cwi4d',
                button: 'WordsBigCardPanelFeedbackButtons_button___NrVf',
                button_active: 'WordsBigCardPanelFeedbackButtons_button_active__F5x_N',
                divider: 'WordsBigCardPanelFeedbackButtons_divider__qFjeT',
            };
        },
    },
]);

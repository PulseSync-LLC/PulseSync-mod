(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5772],
    {
        777: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => A });
            var a = i(88800),
                s = i(84961),
                r = i(50987),
                l = i(74648),
                o = i(17392),
                n = i(29993),
                c = i(52300),
                d = i(19934),
                m = i(38769),
                _ = i(4370),
                u = i(95210),
                p = i(72288),
                h = i(98953),
                v = i(18130),
                x = i(93091),
                C = i(74064);
            let A = (0, s.PA)((e) => {
                let { onOpenChange: t, open: i, placement: s, isFullscreenMobile: A = !1, icon: b, size: j, clip: T, ...N } = e,
                    { currentClipInfo: I, settings: f, user: L } = (0, p.g)(),
                    { formatMessage: S } = (0, r.A)(),
                    { shareLink: g, pathname: y } = (0, v.b)(_.Z.video.href, { query: { ids: String(T.clipId) } }),
                    k = A || f.isMobile;
                (0, u.N)(i);
                let E = (0, m.K)(T),
                    R = (0, n.c)(() => {
                        (I.setClipId(T.clipId), I.modal.open());
                    }),
                    w = { variant: h.Y.CLIP, id: T.clipId, title: T.title, path: y };
                return (0, a.jsxs)(d.W1, {
                    isMobile: k,
                    placement: s,
                    offsetOptions: -10,
                    open: i,
                    onOpenChange: t,
                    icon: b,
                    size: j,
                    containerDataTestId: o.Kq.clip.CLIP_CONTEXT_MENU,
                    ariaLabel: S({ id: 'interface-actions.context-menu' }),
                    variant: 'text',
                    ...N,
                    children: [
                        (0, a.jsx)(x.T, { onClick: E, isLiked: T.isLiked, disabled: !L.isAuthorized }),
                        (0, a.jsx)(C.H, { shareLink: g, entityMeta: w }),
                        (0, a.jsx)(d.Dr, {
                            onClick: R,
                            icon: (0, a.jsx)(c.I, { variant: 'info', size: 'xxs' }),
                            'data-test-id': o.Kq.clip.CLIP_CONTEXT_MENU_ABOUT_TRACK_BUTTON,
                            children: (0, a.jsx)(l.A, { id: 'track-modal.clip-title' }),
                        }),
                    ],
                });
            });
        },
        1173: (e) => {
            e.exports = {
                titleShimmer: 'WizardTextShimmer_titleShimmer__g__ye',
                titleTextShimmer: 'WizardTextShimmer_titleTextShimmer__ThHNk',
                textShimmer: 'WizardTextShimmer_textShimmer__QokKt',
                descriptionShimmer: 'WizardTextShimmer_descriptionShimmer__Z9daY',
            };
        },
        1249: (e) => {
            e.exports = {
                root: 'CollectionArtistsAndTopWithItems_root__tR4BR',
                controls: 'CollectionArtistsAndTopWithItems_controls__Z_VQb',
                itemContainer: 'CollectionArtistsAndTopWithItems_itemContainer__xF00m',
                actionItem: 'CollectionArtistsAndTopWithItems_actionItem__7xPUf',
                important: 'CollectionArtistsAndTopWithItems_important__TEa6m',
                item: 'CollectionArtistsAndTopWithItems_item__fPqL0',
            };
        },
        1698: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => r });
            var a = i(88800),
                s = i(37770);
            let r = (e) => {
                let {
                    isActive: t,
                    itemClassName: i,
                    round: r,
                    centered: l,
                    withInfo: o,
                    count: n = 10,
                    shimmerClassName: c,
                    linesCount: d,
                    'aria-label': m,
                    withSubcover: _,
                } = e;
                return Array.from(Array(n).keys()).map((e) =>
                    (0, a.jsx)(
                        s.V,
                        { isActive: t, linesCount: d, className: i, round: r, centered: l, withInfo: o, withSubcover: _, 'aria-label': m, shimmerClassName: c },
                        e,
                    ),
                );
            };
        },
        2520: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => l });
            var a = i(53548),
                s = i(18593),
                r = i(93039);
            let l = (e) => {
                let { playlistId: t, filter: i } = e;
                return (0, a.useMemo)(() => (t ? (0, r.t)({ contextType: s.K.Playlist, contextId: t, filter: i }) : null), [t, i]);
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
        4063: (e) => {
            e.exports = {
                root: 'Wizard_root__aW2c2',
                title: 'Wizard_title__L8ktt',
                description: 'Wizard_description__RFf2U',
                button: 'Wizard_button__lr8pa',
                buttonIcon: 'Wizard_buttonIcon__eOX3P',
                imagesWrapper: 'Wizard_imagesWrapper__tyqWr',
                images: 'Wizard_images__5rxec',
                paper: 'Wizard_paper__ijUgq',
                image: 'Wizard_image__k9AXl',
            };
        },
        4501: (e) => {
            e.exports = { station: 'MetroStation_station__mCvqj', stationColors: 'MetroStation_stationColors__MgJFV', colorSpan: 'MetroStation_colorSpan__cFHsy' };
        },
        4683: (e) => {
            e.exports = {
                playButtonCell: 'TrackChart_playButtonCell__cvY7u',
                controlsBarCell: 'TrackChart_controlsBarCell__Xd5pn',
                chartCell: 'TrackChart_chartCell__33_al',
            };
        },
        6269: (e) => {
            e.exports = { filters: 'PlaylistWithTracksAndFilters_filters__koC2A', shimmer: 'PlaylistWithTracksAndFilters_shimmer__vrNPe' };
        },
        6900: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => r, o: () => s });
            var a = i(8655);
            let s = { [a.S.Dark]: 'ym-dark-theme', [a.S.Light]: 'ym-light-theme' },
                r = (e) => {
                    switch (e) {
                        case a.S.Light:
                        case a.S.Dark:
                            return s[e];
                        default:
                            return '';
                    }
                };
        },
        7019: (e) => {
            e.exports = {
                iconContainer: 'QueryToVibeBase_iconContainer__AM7_Y',
                root_withControls: 'QueryToVibeBase_root_withControls__h9kvG',
                comet: 'QueryToVibeBase_comet__TR7wA',
                root: 'QueryToVibeBase_root__YPyW_',
                root_loading: 'QueryToVibeBase_root_loading__ATBRE',
                caption: 'QueryToVibeBase_caption__QUrL9',
                'caption-pulse': 'QueryToVibeBase_caption-pulse__OYj1G',
                iconPulse: 'QueryToVibeBase_iconPulse__113Fc',
                icon: 'QueryToVibeBase_icon__GNNz8',
                meta: 'QueryToVibeBase_meta__hQX1A',
                controls: 'QueryToVibeBase_controls__MZ7Wo',
            };
        },
        7857: (e) => {
            e.exports = { root: 'ClipsCarousel_root__r1mGp', controls: 'ClipsCarousel_controls__nZB6r' };
        },
        8299: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => s });
            var a = i(58217);
            let s = (e) => {
                let { clip: t, callback: i, disclaimerRejectHandler: s } = e;
                return (0, a.l)({ entity: t, callback: i, onReject: s, modalBehavior: { closeOnOutside: !1, closeOnEscape: !1 }, preventDefaultWhenSafe: !0 });
            };
        },
        9319: (e) => {
            e.exports = {
                root: 'EditorialVibesAgent_root__DWv1O',
                controls: 'EditorialVibesAgent_controls__8zmg0',
                item: 'EditorialVibesAgent_item__D8lQA',
                important: 'EditorialVibesAgent_important__xnrnN',
            };
        },
        9492: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => p });
            var a = i(88800),
                s = i(65724),
                r = i(53548),
                l = i(50987),
                o = i(74648),
                n = i(96817),
                c = i(52300),
                d = i(29504),
                m = i(59304),
                _ = i(4044),
                u = i.n(_);
            let p = (e) => {
                let { reloadBlocks: t, closeToast: i } = e,
                    _ = (0, r.useRef)(null),
                    { formatMessage: p } = (0, l.A)();
                (0, r.useEffect)(() => {
                    var e;
                    null == (e = _.current) || e.focus();
                }, []);
                let h = (0, r.useMemo)(
                    () =>
                        (0, a.jsxs)('div', {
                            className: u().message,
                            children: [
                                (0, a.jsx)(d.HL, {
                                    className: u().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    children: (0, a.jsx)(o.A, { id: 'error-messages.error-load-part-page' }),
                                }),
                                (0, a.jsx)(n.$, {
                                    ref: _,
                                    className: u().button,
                                    onClick: t,
                                    variant: 'text',
                                    'aria-label': p({ id: 'interface-actions.reload-part-page' }),
                                    icon: (0, a.jsx)(c.I, { variant: 'reset', size: 'xxs', className: u().icon }),
                                }),
                            ],
                        }),
                    [p, t],
                );
                return (0, a.jsx)(m.$, { className: (0, s.$)(u().root, u().important), message: h, closeToast: i });
            };
        },
        9523: (e) => {
            e.exports = { cover: 'FamiliarYou_cover__nY4e8', shimmerCover: 'FamiliarYou_shimmerCover__HFgkx' };
        },
        9955: (e) => {
            e.exports = {
                root: 'ArtistPopularTracksAndReleases_root__rN5Wk',
                container: 'ArtistPopularTracksAndReleases_container__EQIVk',
                popularTracks: 'ArtistPopularTracksAndReleases_popularTracks__HEZ73',
                popularTracks_withReleaseBlock: 'ArtistPopularTracksAndReleases_popularTracks_withReleaseBlock__WwiJr',
                release: 'ArtistPopularTracksAndReleases_release__9NDdR',
                releaseCard: 'ArtistPopularTracksAndReleases_releaseCard__uHtao',
            };
        },
        10465: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => a });
            let a = () => ({ timeStyle: 'short' });
        },
        10732: (e) => {
            e.exports = {
                container: 'SkeletonBlock_container__9IxUi',
                important: 'SkeletonBlock_important__faY0E',
                container_withContentVisibility: 'SkeletonBlock_container_withContentVisibility__QzL5d',
                headerContainer: 'SkeletonBlock_headerContainer__fl8EX',
                tracksContainer: 'SkeletonBlock_tracksContainer__uF8Tg',
            };
        },
        10829: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => C });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                l = i(53548),
                o = i(17392),
                n = i(34126),
                c = i(39079),
                d = i(72288),
                m = i(39267),
                _ = i(13619),
                u = i(73805),
                p = i(15232),
                h = i(56712),
                v = i(26243),
                x = i.n(v);
            let C = (0, r.PA)((e) => {
                var t;
                let {
                        track: i,
                        playContextParams: r,
                        className: v,
                        withDNDBlock: C,
                        isDragging: A,
                        draggingClassName: b,
                        ignoreDislikedStyles: j,
                        withSecondaryColor: T,
                        handleRemove: N,
                        withDislike: I,
                        withTrailer: f = !0,
                        beforeTitle: L,
                        removeButtonAriaLabel: S,
                        hideControls: g,
                    } = e,
                    y = (0, c.D)({ playContextParams: r, entityId: i.entityId }),
                    {
                        settings: { isMobile: k },
                    } = (0, d.g)(),
                    E = (0, n.X)(i.trackSource, { isMobile: k }),
                    R = (0, l.useCallback)(
                        (e) =>
                            (0, a.jsx)(m.q, {
                                isAvailable: i.isAvailable,
                                isDisliked: i.isDisliked,
                                coverUri: i.coverUri,
                                title: i.title,
                                className: x().playButtonCell,
                                ignoreDislikedStyles: j,
                                radius: 'xs',
                                ...e,
                            }),
                        [j, i.coverUri, i.isAvailable, i.isDisliked, i.title],
                    );
                return (0, a.jsx)(h.C, {
                    className: (0, s.$)(v, { [x().trackWithDots]: C, [x().important]: C }),
                    track: i,
                    beforeBlock: C ? (0, a.jsx)(_.O, { className: (0, s.$)(x().dots, b), isDragging: A }) : void 0,
                    meta: (0, a.jsx)(p.j, { withArtistLink: E, beforeTitle: L, track: i, ignoreDislikedStyles: j, withSecondaryColor: T }),
                    playButtonCellRender: R,
                    controls: (0, a.jsx)(u.Q, {
                        track: i,
                        className: x().controlsBarCell,
                        ignoreDislikedStyles: j,
                        utmLink: null == (t = r.contextData) ? void 0 : t.utmLink,
                        withSecondaryColor: T,
                        handleRemove: N,
                        withDislike: I,
                        withTrailer: f,
                        removeButtonAriaLabel: S,
                        hideControls: g,
                    }),
                    ...y,
                    'data-test-id': o.Kq.track.TRACK_PLAYLIST,
                });
            });
        },
        11510: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => n });
            var a = i(53548),
                s = i(96820),
                r = i(29993),
                l = i(71978);
            let o = [s.DT.IDLE, s.DT.DOWNLOADED],
                n = (e) => {
                    var t;
                    let i = (0, l.j)(),
                        n = (0, r.c)((t) => {
                            let { state: i } = t;
                            o.includes(i.loadingState) && e();
                        });
                    (0, a.useEffect)(() => {
                        var t, a;
                        return (
                            null == (t = i.store) || t.tracks.events.on(s.je.STATE_CHANGED, e),
                            null == (a = i.store) || a.tracks.events.on(s.je.ENTITY_CHANGED, n),
                            () => {
                                var t, a;
                                (null == (t = i.store) || t.tracks.events.off(s.je.STATE_CHANGED, e),
                                    null == (a = i.store) || a.tracks.events.off(s.je.ENTITY_CHANGED, n));
                            }
                        );
                    }, [e, n, null == (t = i.store) ? void 0 : t.tracks.events]);
                };
        },
        11987: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => O });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                l = i(53548),
                o = i(79070),
                n = i(32353),
                c = i(44230),
                d = i(72288),
                m = i(94058),
                _ = i(76099),
                u = i(87539),
                p = i(92009),
                h = i(6890),
                v = i(90796),
                x = i(62939),
                C = i(19025),
                A = i(58096),
                b = i(84429);
            let j = (0, p.n)({ event: 'Tab.Loaded', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, l.useContext)(v.I),
                    { hash: t } = (0, C.g)(),
                    { screen: i, tab: a } = (0, A.j)(),
                    s = (0, l.useContext)(x.k)?.session;
                return (0, b.c)(({ tabId: r = a?.tabId ?? h.w, tabPos: l = a?.tabPos ?? h.Vn, isTabSelectedByDefault: o = a?.isTabSelectedByDefault ?? h.p6 } = {}) => {
                    e &&
                        i?.pageId &&
                        s &&
                        void 0 !== t &&
                        s.loadTab(r, () =>
                            (0, u.hc)(e, {
                                hash: t,
                                pageId: i.pageId,
                                skeletonId: i.skeletonId,
                                mainObjectId: i.mainObjectId,
                                mainObjectType: i.mainObjectType,
                                tabId: r,
                                tabPos: l,
                                isTabSelectedByDefault: o,
                            }),
                        );
                });
            });
            var T = i(37862),
                N = i(87366),
                I = i(29343),
                f = i.n(I);
            let L = (e) => {
                let { filter: t, tabsState: i, value: r, isSticky: o, ...n } = e,
                    c = j();
                return (
                    (0, l.useEffect)(() => {
                        c({ tabId: t.id, tabPos: r + 1, isTabSelectedByDefault: t.id === T.Q.ALL });
                    }, [t.id, r, c]),
                    (0, a.jsx)(N.o, { tabIndex: o ? -1 : 0, className: (0, s.$)(f().root, { [f().root_selected]: r === i.value }), title: t.name, value: r, ...n })
                );
            };
            var S = i(46911),
                g = i.n(S);
            let y = (0, r.PA)((e) => {
                let { className: t, isActive: i = !0, shimmerClassName: r } = e;
                return (0, a.jsx)(_.wI, {
                    className: (0, s.$)(g().root, t),
                    isShimmerVisible: !0,
                    value: 0,
                    shimmer: (0, a.jsx)(_.zr, { className: (0, s.$)(g().root, r), shimmerClassName: g().shimmer, count: 3, isActive: i }),
                });
            });
            var k = i(89021),
                E = i.n(k);
            let R = { [n.u.Desktop]: { start: 40, end: 20 }, [n.u.Mobile]: { start: 40, end: 40 } },
                w = { [n.u.Desktop]: { start: 40, end: 20 }, [n.u.Mobile]: { start: 20, end: 50 } },
                P = (0, r.PA)((e) => {
                    let {
                            tabsState: t,
                            handleFilterClick: i,
                            className: r,
                            forwardRef: n,
                            carouselClassName: u,
                            shimmerClassName: p,
                            isSticky: h,
                            items: v,
                            isShimmerVisible: x,
                            isShimmerActive: C,
                            skipSearchCheck: A = !1,
                        } = e,
                        {
                            playlist: b,
                            settings: { isMobile: j },
                        } = (0, d.g)(),
                        { playlistStickyFiltersRef: T, playlistStaticFiltersRef: N, contentScrollRef: I } = (0, c.g)(),
                        f = null != v ? v : b.filters.items,
                        S = (0, o.L)(() =>
                            (0, a.jsx)(_.wI, {
                                ref: n,
                                className: (0, s.$)(E().carousel, u),
                                ...t,
                                onTabChange: i,
                                children: null == f ? void 0 : f.map((e, i) => (0, a.jsx)(L, { filter: e, tabsState: t, value: i, isSticky: h }, e.id)),
                            }),
                        ),
                        g = (0, l.useCallback)(() => {
                            N && T && (N.scrollLeft = T.scrollLeft);
                        }, [N, T]),
                        k = (0, l.useCallback)(() => {
                            N && T && (T.classList.add(E().carousel_noSmooth), (T.scrollLeft = N.scrollLeft), T.classList.remove(E().carousel_noSmooth));
                        }, [N, T]),
                        [P, O] = (0, l.useState)(!1);
                    (0, l.useEffect)(() => {
                        P && k();
                    }, [P, k]);
                    let D = (0, l.useCallback)(() => {
                        O((null == T ? void 0 : T.checkVisibility({ checkOpacity: !0 })) || !1);
                    }, [T]);
                    return (
                        (0, l.useEffect)(() => {
                            let e = new AbortController(),
                                t = { signal: e.signal };
                            return (
                                h
                                    ? (null == T || T.addEventListener('scroll', g, t), null == T || T.addEventListener('resize', g, t))
                                    : j
                                      ? (window.addEventListener('scroll', D, t), window.addEventListener('resize', D, t))
                                      : (null == I || I.addEventListener('scroll', D, t), null == I || I.addEventListener('resize', D, t)),
                                () => {
                                    e.abort();
                                }
                            );
                        }, [h, I, T, D, g, j]),
                        (null != x ? x : b.filters.isShimmerVisible)
                            ? (0, a.jsx)(y, { isActive: null == C || C, shimmerClassName: p })
                            : f && 0 !== f.length && (A || b.search.isNeededToLoad)
                              ? (0, a.jsx)(m.F, { className: r, carouselElement: S, ref: n, scrollPadding: h ? w : R })
                              : void 0
                    );
                }),
                O = (0, l.forwardRef)((e, t) => (0, a.jsx)(P, { forwardRef: t, ...e }));
        },
        12533: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => a });
            let a = (e, t) => {
                let [i, a] = e.split('?'),
                    s = new URLSearchParams(a || '');
                for (let [e, i] of new URLSearchParams(t).entries()) s.set(e, i);
                let r = s.toString();
                return ''.concat(i).concat(r ? '?'.concat(r) : '');
            };
        },
        12739: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => r });
            var a = i(82212);
            let s = [a.t.ARTIST_POPULAR_TRACKS_AND_RELEASES, a.t.FAMILIAR_YOU_AND_ARTIST_PICK],
                r = (e) => s.includes(e.type);
        },
        12946: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { l: () => a }),
                (function (e) {
                    ((e.PLAYLIST_LIKED_TAB = 'liked_playlist_tab'), (e.PLAYLIST_CREATED_TAB = 'created_playlist_tab'));
                })(a || (a = {})));
        },
        13060: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => d });
            var a = i(88800),
                s = i(65724),
                r = i(17392),
                l = i(52300),
                o = i(29504),
                n = i(19872),
                c = i.n(n);
            let d = (e) => {
                let { title: t, className: i, titleClassName: n, valuePercent: d } = e;
                return (0, a.jsxs)('div', {
                    className: (0, s.$)(c().root, i),
                    children: [
                        (0, a.jsx)(l.I, { 'aria-hidden': !0, className: c().icon, variant: 'plus' }),
                        (0, a.jsx)(o.HL, {
                            variant: 'span',
                            type: 'text',
                            size: 'm',
                            weight: 'medium',
                            lineClamp: 1,
                            className: (0, s.$)(c().title, n),
                            'data-test-id': r.OA.concert.CONCERT_CARD_CASHBACK,
                            children: d ? ''.concat(d, '%') : t,
                        }),
                    ],
                });
            };
        },
        13317: (e) => {
            e.exports = { root: 'CollectionClipsEmpty_root__LwgZS', text: 'CollectionClipsEmpty_text__cZfLW' };
        },
        14229: (e) => {
            e.exports = {
                root: 'Concert_root__INQJc',
                cover: 'Concert_cover__POyDO',
                index: 'Concert_index__cPRuN',
                meta: 'Concert_meta__s_lsH',
                textContainer: 'Concert_textContainer__50dZP',
                date: 'Concert_date__3xwWB',
                info: 'Concert_info__viObm',
                concertTitle: 'Concert_concertTitle__kngHo',
                description: 'Concert_description__JTZtZ',
                descriptionContainer: 'Concert_descriptionContainer__cPF3d',
                cashback: 'Concert_cashback__b7feO',
                title: 'Concert_title__tX2Mj',
            };
        },
        14814: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => b });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                l = i(53548),
                o = i(19548),
                n = i(19996),
                c = i(29993),
                d = i(79070),
                m = i(86535),
                _ = i(72288),
                u = i(97956),
                p = i(12739),
                h = i(17342),
                v = i(10732),
                x = i.n(v),
                C = i(44558);
            let A = (0, r.PA)((e) => {
                    let { landing: t, block: i, isIntersecting: r, forwardRef: n, onLoad: m, className: v, containerClassName: A, ...b } = e,
                        {
                            isNeededToLoad: j,
                            isLoading: T,
                            isLoaded: N,
                            isRejected: I,
                            isShimmerVisible: f,
                            isShimmerActive: L,
                            isVisible: S,
                            id: g,
                            type: y,
                            meta: k,
                            data: E,
                            setOutdated: R,
                            setIsNeededToLoad: w,
                        } = i;
                    if ((0, p.Q)(i)) return null;
                    let P = C.D[i.type];
                    (0, o.W)({ enabled: N && t.isResolved });
                    let { settings: O, experiments: D } = (0, _.g)(),
                        M = !D.checkExperiment(u.z.WebNextVirtualSkeleton, 'on') && O.browserInfo && !O.browserInfo.isSafari;
                    (0, l.useEffect)(() => {
                        (r || !S) && j && (0, h.v)(k) && t.getBlock(i);
                    }, [i, r, j, S, t, k]);
                    let B = (0, c.c)(() => {
                        t.getBlock(i);
                    });
                    (0, l.useEffect)(() => {
                        (N || I) && (null == m || m());
                    }, [N, I, m]);
                    let V = (0, d.L)(() => {
                        if (((e) => !!(e && 'object' == typeof e && 'current' in e))(n)) {
                            var e;
                            return null == (e = n.current) ? void 0 : e.clientHeight;
                        }
                        return 0;
                    });
                    return S
                        ? (0, a.jsx)(
                              P,
                              {
                                  setIsNeededToLoad: w,
                                  setOutdated: R,
                                  isLoaded: N,
                                  isLoading: T,
                                  isShimmerVisible: f,
                                  isShimmerActive: L,
                                  isRejected: I,
                                  tracksContainerClassName: x().tracksContainer,
                                  containerClassName: (0, s.$)(x().container, x().important, A),
                                  className: (0, s.$)({ [x().container_withContentVisibility]: M && V }, v),
                                  headerClassName: x().headerContainer,
                                  meta: k,
                                  data: E,
                                  type: y,
                                  ref: n,
                                  headingVariant: 'h2',
                                  'data-intersection-property-id': i.id,
                                  'data-test-id': i.type,
                                  ...b,
                                  onRefetch: B,
                              },
                              g,
                          )
                        : null;
                }),
                b = (0, r.PA)((e) => {
                    let { ...t } = e;
                    return (0, a.jsx)(n.F, {
                        blockId: t.block.id,
                        blockType: t.block.type,
                        blockIdForFrom: ''.concat(m.h.DISCOVERY_BLOCK, '-').concat(t.block.id),
                        blockPosX: 1,
                        blockPosY: t.blockIndex + 1,
                        objectsCount: t.block.objectsCount,
                        children: (0, a.jsx)(A, { ...t }),
                    });
                });
        },
        14912: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => s });
            var a = i(53548);
            let s = () =>
                (0, a.useCallback)((e) => {
                    {
                        let t = window.history.state;
                        window.history.replaceState(t, '', e);
                    }
                }, []);
        },
        16559: (e) => {
            e.exports = {
                root: 'NewReleases_root__4ONiw',
                controls: 'NewReleases_controls__zlJZF',
                shimmerImage: 'NewReleases_shimmerImage__8IEd_',
                shimmerCard: 'NewReleases_shimmerCard__S1gfL',
                item: 'NewReleases_item__Gv0iR',
                important: 'NewReleases_important__qkt9x',
            };
        },
        16661: (e) => {
            e.exports = {
                root: 'ConcertCard_root__fcR9B',
                root_withConcertsRedesign: 'ConcertCard_root_withConcertsRedesign__0g8bs',
                ripple: 'ConcertCard_ripple__PW4xI',
                date: 'ConcertCard_date__ECoa3',
                dateWithMask: 'ConcertCard_dateWithMask__si35m',
                important: 'ConcertCard_important__dQYxN',
                dateColor: 'ConcertCard_dateColor__muPRD',
                button: 'ConcertCard_button__GQxNL',
            };
        },
        17342: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => a });
            let a = (e) => !!(e && 'object' == typeof e && 'source' in e);
        },
        17944: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => a });
            var a = (function (e) {
                return ((e.LIKED_ALBUMS = 'liked'), (e.UPCOMING_ALBUMS = 'upcoming'), e);
            })({});
        },
        18344: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { R: () => a }),
                (function (e) {
                    ((e.RADIAL = 'RADIAL'), (e.STACK = 'STACK'));
                })(a || (a = {})));
        },
        19872: (e) => {
            e.exports = { root: 'CashbackBadge_root__hStMF', icon: 'CashbackBadge_icon__RJ6qe', title: 'CashbackBadge_title__neGD7' };
        },
        19981: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => a });
            let a = (e, t) => {
                let i = e / 60;
                return i <= 45 ? t({ id: 'time.minutes-left' }, { minutes: Math.round(i) }) : t({ id: 'time.hours' }, { hours: Math.round((i / 60) * 2) / 2 });
            };
        },
        20585: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => a });
            var a = (function (e) {
                return ((e.TRAILER = 'TRAILER'), (e.ADVERT = 'ADVERT'), (e.CLIP = 'CLIP'), (e.PROMO_LANDING = 'PROMO_LANDING'), e);
            })({});
        },
        21971: (e) => {
            e.exports = { root: 'VirtualizedSkeletonBlock_root__njUFa' };
        },
        22989: (e) => {
            e.exports = { root: 'ConcertDate_root__xnVG1', month: 'ConcertDate_month__ti5Na', day: 'ConcertDate_day__YibpP', weekday: 'ConcertDate_weekday__fBZXo' };
        },
        23311: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => r });
            var a = i(88800),
                s = i(53548);
            let r = (e) => {
                let { className: t } = e,
                    i = (0, s.useId)(),
                    r = (0, s.useId)();
                return (0, a.jsxs)('svg', {
                    className: t,
                    viewBox: '0 0 139 72',
                    preserveAspectRatio: 'none',
                    focusable: 'false',
                    'aria-hidden': !0,
                    children: [
                        (0, a.jsx)('g', { filter: 'url(#'.concat(i, ')'), children: (0, a.jsx)('path', { d: 'M24 24L115 36L24 48V24Z', fill: 'url(#'.concat(r, ')') }) }),
                        (0, a.jsxs)('defs', {
                            children: [
                                (0, a.jsx)('filter', {
                                    id: i,
                                    x: '0',
                                    y: '0',
                                    width: '139',
                                    height: '72',
                                    filterUnits: 'userSpaceOnUse',
                                    colorInterpolationFilters: 'sRGB',
                                    children: (0, a.jsx)('feGaussianBlur', { stdDeviation: '12' }),
                                }),
                                (0, a.jsxs)('linearGradient', {
                                    id: r,
                                    x1: '24',
                                    y1: '36',
                                    x2: '115',
                                    y2: '36',
                                    gradientUnits: 'userSpaceOnUse',
                                    children: [
                                        (0, a.jsx)('stop', { stopColor: 'var(--q2v-accent-color)' }),
                                        (0, a.jsx)('stop', { offset: '1', stopColor: 'var(--q2v-accent-color)', stopOpacity: '0' }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                });
            };
        },
        23717: (e) => {
            e.exports = {
                root: 'DonationCarousel_root__Uejjw',
                controls: 'DonationCarousel_controls__anVvP',
                item: 'DonationCarousel_item__89_B6',
                important: 'DonationCarousel_important__Y52Es',
            };
        },
        24824: (e) => {
            e.exports = {
                root: 'TrackCard_root__kIpe1',
                srTitleLink: 'TrackCard_srTitleLink__ZVq_n',
                controls: 'TrackCard_controls__E7Y3L',
                cover: 'TrackCard_cover__tkVPB',
                coverBlock: 'TrackCard_coverBlock__WdvvQ',
                coverBlock_withTrackLink: 'TrackCard_coverBlock_withTrackLink__fDe6k',
                image: 'TrackCard_image__KsOFF',
                artists: 'TrackCard_artists__wH48n',
                artistLink: 'TrackCard_artistLink__aqLl7',
                titleContainer: 'TrackCard_titleContainer__YCcZk',
                titleContainer_withVersion: 'TrackCard_titleContainer_withVersion__fTRGu',
                title: 'TrackCard_title__BVLuv',
                titleLink: 'TrackCard_titleLink__NtPhm',
                version: 'TrackCard_version__7iPuj',
                playButton: 'TrackCard_playButton__ukJDd',
                likeButton: 'TrackCard_likeButton__Hejrk',
                menuButton: 'TrackCard_menuButton__XtYLf',
                trailerButton: 'TrackCard_trailerButton__nGqhD',
                control: 'TrackCard_control___huPc',
            };
        },
        25596: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => f });
            var a = i(88800),
                s = i(96706),
                r = i(53548),
                l = i(50987),
                o = i(97804),
                n = i(29595),
                c = i(74965),
                d = i(72288),
                m = i(66943),
                _ = i(65724),
                u = i(74648),
                p = i(17392),
                h = i(73170),
                v = i(29504),
                x = i(17944),
                C = i(81877),
                A = i(91292),
                b = i(59304),
                j = i(59357),
                T = i.n(j);
            let N = (e) => {
                    let { closeToast: t, albumTitle: i, coverUri: s, isPresave: o, entityTitle: n, className: c } = e,
                        { formatMessage: d } = (0, l.A)(),
                        m = (0, r.useMemo)(
                            () => (o ? (0, a.jsx)(u.A, { id: 'notifications-info.added-to' }) : (0, a.jsx)(u.A, { id: 'notifications-info.removed-from' })),
                            [o],
                        ),
                        j = (0, r.useMemo)(
                            () => (o ? (0, a.jsx)(u.A, { id: 'notifications-info.to-collection' }) : (0, a.jsx)(u.A, { id: 'notifications-info.from-collection' })),
                            [o],
                        ),
                        N = (0, r.useMemo)(
                            () =>
                                o
                                    ? d({ id: 'notifications-info.album-added-to-collection-aria-label' }, { entity: n })
                                    : d({ id: 'notifications-info.album-removed-from-collection-aria-label' }, { entity: n }),
                            [o, n, d],
                        ),
                        I = (0, r.useMemo)(
                            () =>
                                (0, a.jsxs)(v.HL, {
                                    className: T().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    'data-test-id': p.S7.BASE_NOTIFICATION_PRESAVE_TEXT,
                                    'aria-hidden': !0,
                                    children: [
                                        (0, a.jsx)(u.A, { id: 'entity-names.album' }),
                                        '\xa0',
                                        (0, a.jsxs)(v.HL, { className: T().title, variant: 'span', type: 'controls', size: 'm', lineClamp: 1, children: [n, '\xa0'] }),
                                        m,
                                        '\xa0',
                                        (0, a.jsx)(A.N, {
                                            className: T().link,
                                            href: '/collection/albums?tab='.concat(x.H.UPCOMING_ALBUMS),
                                            title: String(j),
                                            children: (0, a.jsx)(v.HL, { variant: 'span', type: 'controls', size: 'm', lineClamp: 1, children: j }),
                                        }),
                                    ],
                                }),
                            [n, m, j],
                        );
                    return (0, a.jsx)(b.$, {
                        className: (0, _.$)(T().root, c),
                        message: (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(h.q, { children: (0, a.jsx)('p', { role: 'alert', 'aria-label': N }) }), I] }),
                        cover: (0, a.jsx)(C.B, { className: T().image, src: s, size: 100, fit: 'cover', alt: i, withAvatarReplace: !0 }),
                        closeToast: t,
                        coverRadius: 's',
                    });
                },
                I = (e) => {
                    let { upcomingAlbum: t, closeToast: i } = e;
                    return (0, a.jsx)(N, { closeToast: i, albumTitle: t.title, coverUri: t.coverUri, entityTitle: t.title, isPresave: t.isPresave });
                },
                f = (e) => {
                    let { user: t } = (0, d.g)(),
                        { notify: i } = (0, c.l)(),
                        [_, u] = (0, r.useState)(!1),
                        { formatMessage: p } = (0, l.A)();
                    return (0, r.useCallback)(async () => {
                        if (!t.isAuthorized)
                            return void i((0, a.jsx)(m.h, { error: p({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: n.u.ERROR });
                        if (_) return;
                        let r = { ...(0, s.HO)(e), isPresave: !e.isPresave };
                        u(!0);
                        let l = await e.toggleLike();
                        (u(!1),
                            l === o.J.OK
                                ? i((0, a.jsx)(I, { upcomingAlbum: r }), { containerId: n.u.INFO })
                                : i((0, a.jsx)(m.h, { error: p({ id: 'error-messages.error-during-action' }) }), { containerId: n.u.ERROR }));
                    }, [t.isAuthorized, _, e, i, p]);
                };
        },
        25772: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => Z });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                l = i(53548),
                o = i(58390),
                n = i(97882),
                c = i(17392),
                d = i(29993),
                m = i(8840),
                _ = i(98225),
                u = i(44230),
                p = i(72288),
                h = i(97956),
                v = i(74773),
                x = i(34303),
                C = i(44440),
                A = i(14912),
                b = i(93317),
                j = i(63807),
                T = i(87366),
                N = i(76099),
                I = i(17342),
                f = i(12739),
                L = i(14814),
                S = i(19996),
                g = i(86535),
                y = i(52676);
            let k = (0, r.PA)((e) => {
                    let { block: t, forwardRef: i, onLoad: s, ...r } = e;
                    if (
                        ((0, l.useEffect)(() => {
                            null == s || s();
                        }, [t.isVisible, s]),
                        !(0, f.Q)(t) || !t.isVisible)
                    )
                        return null;
                    let o = y.Y[t.type];
                    return (0, a.jsx)(o, { data: t.data, ref: i, 'data-intersection-property-id': t.id, ...r });
                }),
                E = (0, r.PA)((e) => {
                    let { ...t } = e;
                    return (0, a.jsx)(S.F, {
                        blockId: t.block.id,
                        blockType: t.block.type,
                        blockIdForFrom: ''.concat(g.h.DISCOVERY_BLOCK, '-').concat(t.block.id),
                        blockPosX: 1,
                        blockPosY: t.blockIndex + 1,
                        objectsCount: t.block.objectsCount,
                        children: (0, a.jsx)(k, { ...t }),
                    });
                }),
                R = (0, r.PA)((e) => ((0, f.Q)(e.block) ? (0, a.jsx)(E, { ...e }) : (0, a.jsx)(L.Z, { ...e })));
            var w = i(53736),
                P = i.n(w),
                O = i(40753),
                D = i(29595),
                M = i(74965),
                B = i(9492);
            let V = (e) => {
                    let { landing: t, tab: i } = e,
                        { notify: s, dismiss: r } = (0, M.l)(),
                        o = (0, l.useRef)(void 0),
                        n = (0, d.c)(() => {
                            (i.blocks.forEach((e) => {
                                e.isRejected && (0, I.v)(e.meta) && t.getBlock(e);
                            }),
                                r({ notificationId: o.current }),
                                i.setShouldReloadNotification(!1));
                        });
                    ((0, l.useEffect)(() => {
                        i.hasErrorBlocks &&
                            !i.shouldReloadNotification &&
                            setTimeout(() => {
                                ((o.current = s((0, a.jsx)(B.L, { reloadBlocks: n }), { containerId: D.u.ERROR, autoClose: !1 })), i.setShouldReloadNotification(!0));
                            });
                    }, [s, n, i.hasErrorBlocks, i.shouldReloadNotification, i]),
                        (0, l.useEffect)(
                            () => () => {
                                (r(), (0, O._n)(i) && i.setShouldReloadNotification(!1));
                            },
                            [r, i],
                        ));
                },
                U = (0, r.PA)((e) => {
                    var t;
                    let { landing: i, tab: s, tabIndex: r } = e,
                        o = (0, l.useMemo)(() => s.blocks.map(() => (0, l.createRef)()), [s.blocks]),
                        c = (0, m.BL)(o, { freezeOnceVisible: !0 });
                    return (
                        V({ landing: i, tab: s }),
                        (0, a.jsx)(n.h, {
                            tabId: s.meta.id,
                            tabPos: r + 1,
                            isTabSelectedByDefault: (null == (t = i.meta) ? void 0 : t.selectedTabIndex) === r,
                            children: (0, a.jsx)('div', {
                                className: P().root,
                                children: s.blocks.map((e, t) => {
                                    let { isIntersecting: s } = c[e.id] || {};
                                    return (0, a.jsx)(R, { landing: i, block: e, blockIndex: t, isIntersecting: s, forwardRef: o[t] }, e.id);
                                }),
                            }),
                        })
                    );
                });
            var W = i(56846),
                z = i(50408),
                H = i(10270),
                K = i(76106),
                Y = i(21971),
                F = i.n(Y);
            let $ = (0, r.PA)((e) => {
                    var t;
                    let { virtualItem: i, measureElement: s, isScrolling: r, style: o, block: n, ...c } = e,
                        [d, _] = (0, z.d)(),
                        u = (0, l.useRef)(null),
                        { isIntersecting: p } =
                            null != (t = (0, m.BL)([{ current: d }], !d || (null == d ? void 0 : d.dataset.intersectionPropertyId) !== n.id)[n.id]) ? t : {};
                    return (
                        (0, l.useLayoutEffect)(() => (s(u.current), () => s(null)), [n.isShimmerVisible, n.isVisible, s, i.index]),
                        (0, a.jsx)('div', {
                            'data-index': i.index,
                            className: F().root,
                            ref: u,
                            style: o,
                            children: (0, a.jsx)(R, { ...c, block: n, forwardRef: _, isIntersecting: p && !r }),
                        })
                    );
                }),
                G = (0, r.PA)((e) => {
                    var t, i;
                    let { landing: s, tab: r, tabIndex: c } = e,
                        m = (0, o.useSearchParams)(),
                        {
                            settings: { isMobile: _ },
                        } = (0, p.g)(),
                        [u, h] = (0, z.d)(),
                        v = (0, l.useRef)(!0),
                        [C, A] = (0, l.useState)(() => Array.from({ length: r.blocks.length }, (e, t) => t)),
                        b = (0, d.c)(() => {
                            let e = [];
                            (r.blocks.forEach((t, i) => {
                                var a;
                                let s = (null == (a = t.meta) ? void 0 : a.showPolicy) === W.E.LOAD_AND_SHOW && t.isNeededToLoad;
                                (t.isVisible || s) && e.push(i);
                            }),
                                A((t) => (t.length !== e.length ? e : t.every((t, i) => t === e[i]) ? t : e)));
                        }),
                        j = (0, l.useCallback)(
                            (e) => {
                                var t, i;
                                let a = C[e];
                                return void 0 === a ? e : null != (i = null == (t = r.blocks[a]) ? void 0 : t.id) ? i : e;
                            },
                            [C, r.blocks],
                        ),
                        { virtualizer: T } = (0, H.r)({
                            count: null != (i = C.length) ? i : 0,
                            gap: _ ? 16 : 24,
                            getEstimateSize: (e) => {
                                let t = C[e];
                                if (void 0 === t) return 300;
                                let i = r.blocks[t];
                                return (null == i ? void 0 : i.isVisible) ? K.X[i.type] : 0;
                            },
                            getItemKey: j,
                            containerRef: u,
                            useVirtualizerMeasurement: !0,
                        });
                    (0, l.useEffect)(() => {
                        var e;
                        if (!v.current) return;
                        let t = m.get(x.K.BLOCK),
                            i = r.blocks.findIndex((e) => e.id === t);
                        if (!C.includes(i)) return;
                        let a = null == (e = T.getOffsetForIndex(i, 'center')) ? void 0 : e[0];
                        (T.scrollToIndex(i, { align: 'center', behavior: 'auto' }),
                            null !== T.scrollOffset && void 0 !== a && 100 > Math.abs(T.scrollOffset - a) && (v.current = !1));
                    }, [C, m, r.blocks, T]);
                    let N = T.getTotalSize(),
                        I = T.getVirtualItems();
                    return (
                        V({ landing: s, tab: r }),
                        (0, a.jsx)(n.h, {
                            tabId: r.meta.id,
                            tabPos: c + 1,
                            isTabSelectedByDefault: (null == (t = s.meta) ? void 0 : t.selectedTabIndex) === c,
                            children: (0, a.jsx)('div', {
                                className: P().root,
                                style: { height: ''.concat(N, 'px') },
                                ref: h,
                                children: I.map((e) => {
                                    let t = C[e.index],
                                        i = r.blocks[Number(t)];
                                    return i
                                        ? (0, a.jsx)(
                                              $,
                                              {
                                                  virtualItem: e,
                                                  measureElement: T.measureElement,
                                                  landing: s,
                                                  block: i,
                                                  blockIndex: Number(t),
                                                  isScrolling: T.isScrolling,
                                                  onLoad: b,
                                                  style: { transform: 'translate3d(0, '.concat(e.start - T.options.scrollMargin, 'px, 0)') },
                                              },
                                              e.key,
                                          )
                                        : null;
                                }),
                            }),
                        })
                    );
                }),
                X = (0, r.PA)((e) => {
                    var t, i, r;
                    let {
                            landing: o,
                            upperBlocks: n,
                            headerConcealerComponent: m,
                            tabsState: x,
                            containerClassName: C,
                            containerStyle: A,
                            headerClassName: I,
                            tabWithHeadingTitle: f,
                            tabWithCovers: L,
                            tabWithSubtitle: S,
                            stickyHeaderClassName: g,
                            staticHeaderClassName: y,
                            stickyHeaderTabIndex: k,
                            headerVariant: E = b.V.COMPOSITE,
                        } = e,
                        { tabs: R } = o,
                        w = (0, l.useId)(),
                        { isScrolling: O } = (0, l.useContext)(j.B),
                        { contentScrollRef: D } = (0, u.g)(),
                        {
                            experiments: M,
                            settings: { isMobile: B },
                        } = (0, p.g)(),
                        V = M.checkExperiment(h.z.WebNextVirtualSkeleton, 'on') ? G : U,
                        W = (0, d.c)((e) => {
                            var t;
                            (B ? window.scrollTo(0, 0) : D && (D.scrollTop = 0), null == (t = x.onTabChange) || t.call(x, e));
                        });
                    return (0, a.jsxs)(a.Fragment, {
                        children: [
                            n,
                            m,
                            (0, a.jsx)(b.Y, {
                                className: (0, s.$)(P().header, I),
                                variant: E,
                                stickyClassName: g,
                                staticClassName: y,
                                stickyChild: (0, a.jsx)(N.wI, {
                                    isShimmerVisible: R.isLoading || o.isLoading,
                                    className: P().stickyTabs,
                                    shimmer: (0, a.jsx)(N.zr, {}),
                                    elementId: w,
                                    'data-test-id': c.e8.landing.MAIN_TABS,
                                    value: x.value,
                                    onTabChange: W,
                                    children:
                                        null == (t = R.data)
                                            ? void 0
                                            : t.flatMap((e, t) => {
                                                  let { meta: i, blocks: s } = e;
                                                  return s.length
                                                      ? [
                                                            (0, a.jsx)(
                                                                T.o,
                                                                {
                                                                    className: P().tab,
                                                                    value: t,
                                                                    'aria-label': i.title,
                                                                    title: i.title,
                                                                    'aria-hidden': !O && E !== b.V.STICKY,
                                                                    tabIndex: null != k ? k : O ? 0 : -1,
                                                                },
                                                                i.id,
                                                            ),
                                                        ]
                                                      : [];
                                              }),
                                }),
                                children: (0, a.jsx)(N.wI, {
                                    className: (0, s.$)(P().tabCarousel, P().important),
                                    elementId: w,
                                    'data-test-id': c.e8.landing.MAIN_TABS,
                                    ...x,
                                    children:
                                        null == (i = R.data)
                                            ? void 0
                                            : i.flatMap((e, t) => {
                                                  let { meta: i, data: s, blocks: r } = e;
                                                  return r.length
                                                      ? [
                                                            (0, a.jsx)(
                                                                T.o,
                                                                {
                                                                    className: P().tab,
                                                                    value: t,
                                                                    'aria-label': i.title,
                                                                    title: i.title,
                                                                    subtitle: null == s ? void 0 : s.subtitle,
                                                                    covers: null == s ? void 0 : s.covers,
                                                                    'aria-hidden': O,
                                                                    tabIndex: O ? -1 : 0,
                                                                    withCovers: L,
                                                                    withSubtitle: S,
                                                                    withHeading: f,
                                                                    isShimmerVisible: R.loadingState === v.G.PENDING,
                                                                },
                                                                i.id,
                                                            ),
                                                        ]
                                                      : [];
                                              }),
                                }),
                            }),
                            (0, a.jsx)('div', {
                                className: C,
                                style: A,
                                children:
                                    null == (r = R.data)
                                        ? void 0
                                        : r.map((e, t) =>
                                              e.blocks.length
                                                  ? (0, a.jsx)(
                                                        _.Kp,
                                                        {
                                                            className: P().tabPanel,
                                                            name: t,
                                                            value: x.value,
                                                            elementId: w,
                                                            children: (0, a.jsx)(V, { landing: o, tab: e, tabIndex: t }),
                                                        },
                                                        e.meta.id,
                                                    )
                                                  : null,
                                          ),
                            }),
                        ],
                    });
                }),
                Z = (0, r.PA)((e) => {
                    var t, i, s, r, c, d, u, v;
                    let {
                            landing: b,
                            headerConcealerComponent: j,
                            errorComponent: T,
                            containerClassName: N,
                            headerClassName: f,
                            containerStyle: L,
                            tabWithHeadingTitle: S,
                            tabWithCovers: g,
                            tabWithSubtitle: y,
                            staticHeaderClassName: k,
                            stickyHeaderClassName: E,
                            stickyHeaderTabIndex: w,
                            headerVariant: O,
                        } = e,
                        D = (0, o.useSearchParams)(),
                        M = (0, A.X)(),
                        B = ((e) =>
                            (0, l.useCallback)(
                                (t) => {
                                    var i;
                                    let a = null == (i = e.tabs.data) ? void 0 : i[t];
                                    null == a ||
                                        a.blocks.forEach((t) => {
                                            t.isOutdated && (0, I.v)(t.meta) && (t.setHasSentAnalyticsOnLoaded(!1), e.getBlock(t));
                                        });
                                },
                                [e],
                            ))(b),
                        { experiments: V } = (0, p.g)(),
                        W = V.checkExperiment(h.z.WebNextVirtualSkeleton, 'on') ? G : U,
                        z = (0, l.useMemo)(() => {
                            var e;
                            if (!b.isLoaded) return null;
                            let t = D.get(x.K.TAB),
                                i = null == (e = b.tabs.data) ? void 0 : e.findIndex((e) => e.meta.id === t);
                            return 'number' == typeof i && i >= 0 ? i : null;
                        }, [b.isLoaded, b.tabs.data, D]),
                        H = (0, _.zb)(null != (u = null != z ? z : null == (t = b.meta) ? void 0 : t.selectedTabIndex) ? u : 0),
                        K = null != (v = null == (i = b.tabs.data) ? void 0 : i.findIndex((e) => e.blocks.length > 0)) ? v : -1,
                        Y = (null == (r = b.tabs.data) || null == (s = r[H.value]) ? void 0 : s.blocks.length) ? H.value : K,
                        F = (0, l.useCallback)(
                            (e) => {
                                var t, i, a;
                                let s = null == (i = b.tabs.data) || null == (t = i[e]) ? void 0 : t.meta.id;
                                if ((e !== Y && B(Y), null == (a = H.onTabChange) || a.call(H, e), s)) {
                                    let e = (0, C.b)(x.K.TAB, s);
                                    e && M(e);
                                }
                            },
                            [Y, M, b.tabs.data, B, H],
                        ),
                        $ = !!(b.tabs.data && b.tabs.data.filter((e) => e.blocks.length > 0).length > 1),
                        Z = null == (c = b.tabs.data) ? void 0 : c[K],
                        Q = (0, l.useMemo)(() => {
                            var e, t;
                            return null != (t = null == (e = b.upperBlocks) ? void 0 : e.map(() => (0, l.createRef)())) ? t : [];
                        }, [b.upperBlocks]),
                        q = (0, m.BL)(Q, { freezeOnceVisible: !0 }),
                        J = (0, l.useMemo)(() => {
                            var e;
                            if (null == (e = b.upperBlocks) ? void 0 : e.length)
                                return (0, a.jsx)(n.h, {
                                    tabId: '',
                                    tabPos: -1,
                                    isTabSelectedByDefault: !1,
                                    children: (0, a.jsx)('div', {
                                        className: P().upperBlocks,
                                        children: b.upperBlocks.map((e, t) => {
                                            let { isIntersecting: i } = q[e.id] || {};
                                            return (0, a.jsx)(R, { landing: b, block: e, blockIndex: t, isIntersecting: i, forwardRef: Q[t] }, e.id);
                                        }),
                                    }),
                                });
                        }, [null == (d = b.upperBlocks) ? void 0 : d.length, b, q, Q]);
                    return $
                        ? (0, a.jsx)(X, {
                              landing: b,
                              upperBlocks: J,
                              headerConcealerComponent: j,
                              tabsState: { value: Y, onTabChange: F },
                              containerClassName: N,
                              containerStyle: L,
                              headerClassName: f,
                              tabWithHeadingTitle: S,
                              tabWithCovers: g,
                              tabWithSubtitle: y,
                              staticHeaderClassName: k,
                              stickyHeaderClassName: E,
                              stickyHeaderTabIndex: w,
                              headerVariant: O,
                          })
                        : Z
                          ? (0, a.jsxs)('div', { className: N, style: L, children: [J, j, (0, a.jsx)(W, { landing: b, tab: Z, tabIndex: K })] })
                          : J
                            ? (0, a.jsxs)('div', { className: N, style: L, children: [J, j] })
                            : b.isLoadedAndEmpty || (b.isLoaded && K < 0)
                              ? (0, a.jsx)('div', { className: N, style: L, children: T })
                              : null;
                });
        },
        26243: (e) => {
            e.exports = {
                playButtonCell: 'TrackPlaylist_playButtonCell__Q6YT_',
                controlsBarCell: 'TrackPlaylist_controlsBarCell__6clda',
                dots: 'TrackPlaylist_dots__nLYej',
                trackWithDots: 'TrackPlaylist_trackWithDots__EU6LD',
                important: 'TrackPlaylist_important__n8Tjb',
            };
        },
        27021: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => _ });
            var a = i(88800),
                s = i(84961),
                r = i(53548),
                l = i(50987),
                o = i(29504),
                n = i(10465),
                c = i(13060),
                d = i(95960),
                m = i.n(d);
            let _ = (0, s.PA)((e) => {
                let { id: t, concert: i } = e,
                    { formatDate: s } = (0, l.A)(),
                    d = [],
                    _ = (0, a.jsx)(o.HL, { variant: 'span', size: 'm', weight: 'medium', 'aria-hidden': !0, children: '•' });
                return (
                    (null == i ? void 0 : i.place) && d.push((0, a.jsx)(o.HL, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: i.place })),
                    (null == i ? void 0 : i.datetime) &&
                        d.push(_, (0, a.jsx)(o.HL, { variant: 'span', size: 'm', weight: 'medium', className: m().time, children: s(i.datetime, (0, n.f)()) })),
                    (null == i ? void 0 : i.contentRating) && d.push(_, (0, a.jsx)(o.HL, { variant: 'span', size: 'm', weight: 'medium', children: i.contentRating })),
                    (0, a.jsxs)('div', {
                        className: m().root,
                        id: t,
                        children: [
                            (0, a.jsx)(o.HL, { variant: 'div', size: 'm', weight: 'medium', className: m().city, lineClamp: 1, children: null == i ? void 0 : i.city }),
                            (0, a.jsx)('div', { className: m().info, children: d.map((e, t) => (0, r.cloneElement)(e, { key: t })) }),
                            (null == i ? void 0 : i.isIdentityExperimentEnabled) &&
                                i.cashbackValuePercent &&
                                (0, a.jsx)(c.m, { className: m().cashback, valuePercent: i.cashbackValuePercent }),
                            !(null == i ? void 0 : i.isIdentityExperimentEnabled) &&
                                (null == i ? void 0 : i.isCashbackExperimentEnabled) &&
                                i.cashbackTitle &&
                                (0, a.jsx)(c.m, { className: m().cashback, title: i.cashbackTitle }),
                        ],
                    })
                );
            });
        },
        28119: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => r });
            var a = i(72288),
                s = i(97956);
            let r = () => {
                let {
                        experiments: e,
                        user: { hasPlus: t, isLumenAvailable: i },
                    } = (0, a.g)(),
                    r = e.checkExperiment(s.z.WebNextQueryToVibeLumenOptionCheck, 'on');
                return t && e.checkExperiment(s.z.WebNextQueryToVibe, 'on') && (!r || !!i);
            };
        },
        28198: (e) => {
            e.exports = {
                root: 'Q2vLumen_root__KMtjw',
                root_clickable: 'Q2vLumen_root_clickable__Yczhj',
                image: 'Q2vLumen_image__6dREJ',
                imageBlurred: 'Q2vLumen_imageBlurred__NyTmk',
                haze: 'Q2vLumen_haze__ZmnSW',
            };
        },
        28896: (e) => {
            e.exports = {
                root: 'ArtistActionItems_root__r3J3K',
                item: 'ArtistActionItems_item__8DYtg',
                ripple: 'ArtistActionItems_ripple__3t0gz',
                menuItem: 'ArtistActionItems_menuItem__qWymt',
                cover: 'ArtistActionItems_cover__4E3qx',
                text: 'ArtistActionItems_text__RcAY_',
            };
        },
        29126: (e) => {
            e.exports = {
                root: 'AwakeLumenModal_root__KutgH',
                header: 'AwakeLumenModal_header__uptVv',
                content: 'AwakeLumenModal_content__IGhwx',
                iframe: 'AwakeLumenModal_iframe__VUNuR',
                playButton: 'AwakeLumenModal_playButton__n3HTQ',
                playButtonVisible: 'AwakeLumenModal_playButtonVisible__wA_ri',
            };
        },
        29343: (e) => {
            e.exports = { root: 'PlaylistFilter_root__AnfqR', root_selected: 'PlaylistFilter_root_selected__DxSW9' };
        },
        29585: (e) => {
            e.exports = {
                root: 'VibesAgent_root__vZxtE',
                controls: 'VibesAgent_controls__6jNJF',
                header: 'VibesAgent_header__PrZP3',
                important: 'VibesAgent_important__5yfOt',
                tab: 'VibesAgent_tab__Wwcd_',
                tabShimmer: 'VibesAgent_tabShimmer__TnlQU',
                tabCarousel: 'VibesAgent_tabCarousel__q__hc',
                item: 'VibesAgent_item__UBIWG',
            };
        },
        31108: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => L });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                l = i(53548),
                o = i(50987),
                n = i(74648),
                c = i(45149),
                d = i(17392),
                m = i(79070),
                _ = i(96817),
                u = i(29832),
                p = i(52300),
                h = i(7555),
                v = i(29504),
                x = i(25596),
                C = i(13946),
                A = i(32414),
                b = i(72288),
                j = i(81877),
                T = i(90224),
                N = i(49738),
                I = i(43708),
                f = i.n(I);
            let L = (0, r.PA)((e) => {
                let { className: t, children: i, upcomingAlbum: r, contentLinesCount: I } = e,
                    { user: L } = (0, b.g)(),
                    S = (0, c.D)(),
                    { formatMessage: g, formatDate: y } = (0, o.A)(),
                    k = (0, x.P)(r),
                    E = r.getKey('PlayButton'),
                    R = r.getKey('LikeButton'),
                    w = (0, l.useMemo)(() => {
                        let e = g({ id: 'entity-names.upcoming-album-name' }, { upcomingAlbumName: r.title }),
                            t = r.isPresave ? g({ id: 'entity-names.has-your-like' }) : '';
                        return ''.concat(e, ' ').concat(t);
                    }, [g, r.title, r.isPresave]),
                    P = (0, m.L)(() =>
                        (0, a.jsxs)(h.t, {
                            className: f().cover,
                            radius: 's',
                            withShadow: !0,
                            children: [
                                (0, a.jsx)(j.B, { className: f().image, src: r.coverUri, size: 200, fit: 'cover', alt: w, withAvatarReplace: !0 }),
                                (0, a.jsx)(u.hg, {
                                    className: f().controls,
                                    playControl: (0, a.jsx)(
                                        _.$,
                                        {
                                            className: f().lockButton,
                                            disabled: !0,
                                            radius: 'xxxl',
                                            variant: 'default',
                                            size: 's',
                                            icon: (0, a.jsx)(p.I, { variant: 'lock', size: 'xxs', className: f().lockIcon }),
                                            'aria-label': g({ id: 'entity-names.upcoming-album-play-disabled' }),
                                            'data-test-id': d.Kq.album.UPCOMING_ALBUM_LOCK_BUTTON,
                                        },
                                        E,
                                    ),
                                    likeControl: (0, a.jsx)(
                                        N.c,
                                        {
                                            className: (0, s.$)(f().control, f().presaveButton),
                                            isLiked: r.isPresave,
                                            onClick: k,
                                            variant: 'default',
                                            size: 's',
                                            iconSize: 'xxs',
                                            disabled: !L.isAuthorized,
                                        },
                                        R,
                                    ),
                                }),
                            ],
                        }),
                    );
                return (0, a.jsxs)(u.MN, {
                    ref: S,
                    className: (0, s.$)(f().root, t),
                    'aria-label': w,
                    explicitMarkComponent: r.explicitDisclaimer && (0, a.jsx)(T.N, { getDescriptionTexts: r.getDescriptionTexts, variant: r.explicitDisclaimer }),
                    title: (0, a.jsx)(v.HL, {
                        variant: 'div',
                        type: 'entity',
                        size: 's',
                        weight: 'medium',
                        lineClamp: 2,
                        'data-test-id': d.Kq.album.UPCOMING_ALBUM_TITLE,
                        children: r.title,
                    }),
                    contentLinesCount: I,
                    view: P,
                    description: (0, a.jsx)(C.i, { className: f().artists, artists: r.artists, lineClamp: 1, linkClassName: f().artistLink, captionSize: 's' }),
                    'data-test-id': d.Kq.album.UPCOMING_ALBUM_CARD,
                    children: [
                        (0, a.jsx)(v.HL, {
                            className: f().releaseDate,
                            variant: 'div',
                            type: 'entity',
                            size: 's',
                            weight: 'medium',
                            lineClamp: 1,
                            'data-test-id': d.Kq.album.UPCOMING_ALBUM_RELEASE_DATE,
                            children: (0, a.jsx)(n.A, { id: 'entity-names.upcoming-album-date', values: { releaseDate: y(r.releaseDate, (0, A.s)()) } }),
                        }),
                        i,
                    ],
                });
            });
        },
        31423: (e) => {
            e.exports = { root: 'AfishaWidget_root__Fu9a6', content: 'AfishaWidget_content__YFmbs', widget: 'AfishaWidget_widget__ZdvqS' };
        },
        31893: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { z: () => a }),
                (function (e) {
                    ((e.NONE = 'none'), (e.DEFAULT = 'default'), (e.CUSTOM = 'custom'));
                })(a || (a = {})));
        },
        32094: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => p });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                l = i(53548),
                o = i(17392),
                n = i(90688),
                c = i(7555),
                d = i(29504),
                m = i(91292),
                _ = i(97754),
                u = i.n(_);
            let p = (0, r.PA)((e) => {
                var t;
                let { className: i, title: r, weblink: _, linkClassName: p, covers: h, coverSize: v = 100, captionVariant: x = 'div' } = e,
                    C = (0, l.useMemo)(() => {
                        var e;
                        if (null == h || null == (e = h[0]) ? void 0 : e.color) return { '--subcover-background-color': h[0].color };
                    }, [h]);
                return (0, a.jsx)(m.N, {
                    href: _,
                    className: (0, s.$)(u().link, p),
                    'data-test-id': o.OA.mix.MIX_CARD,
                    children: (0, a.jsxs)(c.t, {
                        radius: 'm',
                        style: C,
                        className: (0, s.$)(u().root, i),
                        children: [
                            (0, a.jsxs)('div', {
                                className: u().plate,
                                'data-test-id': o.OA.mix.MIX_CARD_PLATE,
                                children: [
                                    (0, a.jsx)('div', { className: u().subcover, 'data-test-id': o.OA.mix.MIX_CARD_SUBCOVER }),
                                    (0, a.jsx)(n._V, {
                                        src: null == h || null == (t = h[0]) ? void 0 : t.uri,
                                        withAvatarReplace: !0,
                                        fit: 'contain',
                                        className: u().cover,
                                        size: v,
                                        'data-test-id': o.OA.mix.MIX_CARD_COVER,
                                    }),
                                ],
                            }),
                            (0, a.jsx)('div', {
                                className: u().header,
                                children: (0, a.jsx)(d.HL, {
                                    variant: x,
                                    size: 'xs',
                                    weight: 'bold',
                                    className: u().title,
                                    lineClamp: 2,
                                    'data-test-id': o.OA.mix.MIX_CARD_HEADER,
                                    children: r,
                                }),
                            }),
                        ],
                    }),
                });
            });
        },
        32353: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => a, u: () => s });
            var a = (function (e) {
                    return ((e[(e.Mobile = 768)] = 'Mobile'), (e[(e.Desktop = 1440)] = 'Desktop'), e);
                })({}),
                s = (function (e) {
                    return ((e.Mobile = 'Mobile'), (e.Desktop = 'Desktop'), e);
                })({});
        },
        32506: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => A });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                l = i(53548),
                o = i(35412),
                n = i(17392),
                c = i(83961),
                d = i(96817),
                m = i(29504),
                _ = i(72288),
                u = i(83182),
                p = i.n(u),
                h = i(50987),
                v = i(11372),
                x = i(44230);
            let C = (0, r.PA)((e) => {
                    let { message: t, title: i, className: r, credits: l, messageClassName: c } = e,
                        {
                            modals: { overviewModal: d },
                            settings: { isMobile: u },
                        } = (0, _.g)(),
                        { formatMessage: C } = (0, h.A)(),
                        { contentRef: A } = (0, x.g)();
                    return (0, a.jsxs)(v.a, {
                        title: i,
                        titleDataTestId: n.Kq.overview.OVERVIEW_MODAL_TITLE,
                        className: (0, s.$)(p().modal, r),
                        contentClassName: p().modalContent,
                        overlayClassName: p().modalOverlay,
                        headerClassName: (0, s.$)(p().modalHeader, { [p().modalHeader_withTitle]: i }),
                        size: 'fitContent',
                        placement: u ? 'default' : 'right',
                        open: d.isOpened,
                        onOpenChange: d.onOpenChange,
                        onClose: d.close,
                        portalNode: u ? null : A,
                        isMobile: u,
                        labelClose: C({ id: 'interface-actions.close' }),
                        'data-test-id': n.Kq.overview.OVERVIEW_MODAL,
                        closeButtonDataTestId: n.Kq.overview.OVERVIEW_MODAL_CLOSE_BUTTON,
                        children: [
                            (0, a.jsx)(m.HL, {
                                className: (0, s.$)(p().message, c),
                                size: 'l',
                                variant: 'div',
                                dangerouslySetInnerHTML: { __html: (0, o.ky)(t) },
                                'data-test-id': n.Kq.overview.OVERVIEW_MODAL_MESSAGE,
                            }),
                            l,
                        ],
                    });
                }),
                A = (0, r.PA)((e) => {
                    let {
                            meta: t,
                            buttonClassName: i,
                            modalClassName: r,
                            creditsModal: u,
                            messageClassName: h,
                            messageModalClassName: v,
                            textButton: x,
                            withShowButton: A,
                        } = e,
                        b = (0, l.useRef)(null),
                        {
                            modals: { overviewModal: j },
                        } = (0, _.g)(),
                        { isTruncated: T } = (0, c.W)(b),
                        N = (T && t.isExpandable) || A;
                    return (0, a.jsxs)(a.Fragment, {
                        children: [
                            (0, a.jsx)(m.HL, {
                                ref: b,
                                className: (0, s.$)(p().message, h),
                                size: 'm',
                                variant: 'div',
                                lineClamp: t.visibleLinesCount,
                                dangerouslySetInnerHTML: { __html: (0, o.ky)(t.message || '') },
                                'data-test-id': n.Kq.overview.OVERVIEW_MESSAGE,
                            }),
                            N &&
                                t.message &&
                                (0, a.jsxs)(a.Fragment, {
                                    children: [
                                        (0, a.jsx)(d.$, {
                                            className: (0, s.$)(p().button, i),
                                            onClick: j.open,
                                            radius: 'xs',
                                            variant: 'text',
                                            color: 'secondary',
                                            withRipple: !1,
                                            'data-test-id': n.Kq.overview.OVERVIEW_FURTHER_BUTTON,
                                            children: (0, a.jsx)(m.HL, { size: 'm', variant: 'span', children: x }),
                                        }),
                                        (0, a.jsx)(C, { message: t.message, title: t.title, className: r, credits: u, messageClassName: v }),
                                    ],
                                }),
                        ],
                    });
                });
        },
        33075: (e) => {
            e.exports = { root: 'CashbackPercentBadge_root__rP2Rj', icon: 'CashbackPercentBadge_icon__dq7pE', text: 'CashbackPercentBadge_text__Uol3I' };
        },
        33586: (e, t, i) => {
            'use strict';
            i.d(t, { _: () => l });
            var a = i(88800),
                s = i(53548),
                r = i(12241);
            let l = (e) => {
                let { sourceContextData: t, children: i } = e,
                    l = (0, s.useMemo)(() => ({ sourceContextData: t }), [t]);
                return (0, a.jsx)(r.l.Provider, { value: l, children: i });
            };
        },
        34007: (e) => {
            e.exports = {
                root_withControls: 'CollectionPlaylists_root_withControls__YV7o_',
                controls: 'CollectionPlaylists_controls___7XSv',
                header: 'CollectionPlaylists_header__EDtBS',
                important: 'CollectionPlaylists_important__oumcA',
                tab: 'CollectionPlaylists_tab__PppbA',
                tabCarousel: 'CollectionPlaylists_tabCarousel__hWuL_',
                tabPanel: 'CollectionPlaylists_tabPanel__wSwRR',
                carouselEmpty: 'CollectionPlaylists_carouselEmpty__SVn6E',
                createPlaylistCard: 'CollectionPlaylists_createPlaylistCard__1cMca',
                item: 'CollectionPlaylists_item__YeviY',
            };
        },
        34105: (e) => {
            e.exports = {
                root: 'ShimmerMapBlock_root__TAa25',
                heading: 'ShimmerMapBlock_heading__rF7ts',
                mapImage: 'ShimmerMapBlock_mapImage__bQbYD',
                address: 'ShimmerMapBlock_address__GgNdC',
                metroStations: 'ShimmerMapBlock_metroStations__omTcd',
            };
        },
        34924: (e) => {
            e.exports = {
                root: 'PromotionShimmer_root__Nb8vU',
                cover: 'PromotionShimmer_cover__WYwD7',
                meta: 'PromotionShimmer_meta__9eRwi',
                heading: 'PromotionShimmer_heading__38lLU',
                title: 'PromotionShimmer_title__TLj1g',
                subtitle: 'PromotionShimmer_subtitle__LS5v_',
            };
        },
        35367: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { A: () => a }),
                (function (e) {
                    ((e.ALL = 'ALL_WAVES_TAB'), (e.LIKED = 'LIKED_WAVES_TAB'), (e.ROOMS = 'WAVE_ROOMS_TAB'));
                })(a || (a = {})));
        },
        36930: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => o });
            var a = i(88800),
                s = i(19994),
                r = i(78373),
                l = i.n(r);
            let o = (e) => {
                let { isActive: t, withMeta: i, withPriceButton: r } = e;
                return (0, a.jsxs)('div', {
                    className: l().root,
                    children: [
                        (0, a.jsx)(s.W, { radius: 'm', className: l().shimmerCover, isActive: t }),
                        (0, a.jsxs)('div', {
                            className: l().meta,
                            children: [
                                (0, a.jsx)(s.W, { isActive: t, radius: 'xxxl', className: l().shimmerTitle }),
                                i &&
                                    (0, a.jsxs)(a.Fragment, {
                                        children: [
                                            (0, a.jsx)(s.W, { isActive: t, radius: 'xxxl', className: l().shimmerInfo }),
                                            (0, a.jsx)(s.W, { isActive: t, radius: 'xxxl', className: l().shimmerCity }),
                                        ],
                                    }),
                            ],
                        }),
                        r && (0, a.jsx)(s.W, { isActive: t, radius: 'xxxl', className: l().shimmerButton }),
                    ],
                });
            };
        },
        37659: (e) => {
            e.exports = { root: 'CollectionVibeRooms_root__TCV_x' };
        },
        37862: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => a });
            var a = (function (e) {
                return ((e.ALL = 'all'), e);
            })({});
        },
        37894: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => m });
            var a = i(53548),
                s = i(87539),
                r = i(92009),
                l = i(6890),
                o = i(90796),
                n = i(19025),
                c = i(58096),
                d = i(84429);
            let m = (0, r.n)({ event: 'Tab.Opened', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, a.useContext)(o.I),
                    { hash: t } = (0, n.g)(),
                    { screen: i, tab: r } = (0, c.j)();
                return (0, d.c)(({ tabId: a = r?.tabId ?? l.w, tabPos: o = r?.tabPos ?? l.Vn, isTabSelectedByDefault: n = r?.isTabSelectedByDefault ?? l.p6 } = {}) => {
                    e &&
                        i?.pageId &&
                        void 0 !== t &&
                        (0, s.TV)(e, {
                            hash: t,
                            pageId: i.pageId,
                            skeletonId: i.skeletonId,
                            mainObjectId: i.mainObjectId,
                            mainObjectType: i.mainObjectType,
                            tabId: a,
                            tabPos: o,
                            isTabSelectedByDefault: n,
                        });
                });
            });
        },
        38371: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => w });
            var a = i(88800),
                s = i(84961),
                r = i(74648),
                l = i(7356),
                o = i(45149),
                n = i(67618),
                c = i(17392),
                d = i(29993),
                m = i(79070),
                _ = i(78275),
                u = i(96817),
                p = i(73170),
                h = i(29504),
                v = i(78940),
                x = i(72288),
                C = i(97956),
                A = i(49176),
                b = i(67174),
                j = i(76484),
                T = i(44167),
                N = i(13060);
            let I = ' • ',
                f = (e, t) => {
                    let i = [];
                    return (e.city && i.push(e.city), e.place && i.push(e.place), i.join(t));
                };
            var L = i(95960),
                S = i.n(L);
            let g = (0, s.PA)((e) => {
                let { concert: t, cashback: i } = e;
                return (0, a.jsxs)('div', {
                    className: S().meta,
                    children: [
                        (0, a.jsx)(h.HL, {
                            variant: 'span',
                            type: 'controls',
                            size: 'l',
                            weight: 'medium',
                            lineClamp: 1,
                            className: S().title,
                            'data-test-id': c.OA.concert.CONCERT_CARD_TITLE,
                            children: t.title,
                        }),
                        (0, a.jsxs)(h.HL, {
                            variant: 'span',
                            type: 'controls',
                            weight: 'medium',
                            className: S().info,
                            children: [
                                (0, a.jsx)(h.HL, {
                                    variant: 'span',
                                    type: 'controls',
                                    weight: 'medium',
                                    lineClamp: 1,
                                    className: S().location,
                                    'aria-label': f(t, ' '),
                                    'data-test-id': c.OA.concert.CONCERT_CARD_LOCATION,
                                    children: f(t, I),
                                }),
                                (0, a.jsx)(h.HL, { 'aria-hidden': !0, className: S().separator, variant: 'span', type: 'controls', weight: 'medium', children: I }),
                                (0, a.jsx)(h.HL, {
                                    variant: 'span',
                                    type: 'controls',
                                    weight: 'medium',
                                    className: S().rating,
                                    'data-test-id': c.OA.concert.CONCERT_CARD_CONTENT_RATING,
                                    children: t.contentRating,
                                }),
                            ],
                        }),
                        i,
                    ],
                });
            });
            var y = i(52018),
                k = i(53587),
                E = i(78373),
                R = i.n(E);
            let w = (0, s.PA)((e) => {
                var t, i, s;
                let { concert: I, withMask: f = !0, withPriceButton: L, withInlineMeta: S = !1 } = e,
                    { state: E, toggleTrue: w, toggleFalse: P } = (0, _.e)(!1),
                    O = (0, o.D)(),
                    { experiments: D } = (0, x.g)(),
                    M = D.checkExperiment(C.z.WebNextConcertPage, 'on'),
                    B = (0, n.S)(),
                    V = (0, j.Y)(),
                    { href: U } = (0, b.u)('/concert/:concertId', { params: { concertId: I.id } }),
                    W = (0, v.Z)(U),
                    z = V(I),
                    H = (0, d.c)((e) => {
                        (B({ to: l.AppScreen.ConcertPurchaseScreen }), w(), null == e || e.stopPropagation());
                    }),
                    K = (0, d.c)((e) => {
                        if (!M) return void H(e);
                        (B({ to: l.AppScreen.ConcertScreen }), W(e));
                    }),
                    Y = (0, d.c)((e) => {
                        (e.code === A.v.SPACE || e.code === A.v.ENTER) && (e.preventDefault(), K());
                    }),
                    F = (0, d.c)((e) => {
                        M && (H(e), e.preventDefault());
                    }),
                    $ = (0, m.L)(() => {
                        let e = I.isIdentityExperimentEnabled && I.cashbackValuePercent,
                            t = !I.isIdentityExperimentEnabled && I.isCashbackExperimentEnabled && I.cashbackTitle;
                        if (e || t)
                            return (0, a.jsx)(N.m, {
                                className: R().cashback,
                                titleClassName: R().cashbackTitle,
                                title: I.cashbackTitle,
                                valuePercent: I.cashbackValuePercent,
                            });
                    }),
                    G = (0, a.jsx)(y.M, { concert: I, withCashback: !1, withInlineMeta: S, titleSize: 'l' }),
                    X = (0, a.jsx)(g, { concert: I, cashback: $ });
                return (0, a.jsxs)(a.Fragment, {
                    children: [
                        (0, a.jsxs)('div', {
                            className: R().root,
                            role: 'button',
                            tabIndex: 0,
                            onClick: K,
                            onKeyDown: Y,
                            ref: O,
                            'data-test-id': c.OA.concert.CONCERT_CARD,
                            children: [
                                (0, a.jsx)(p.q, { children: (0, a.jsx)(h.HL, { variant: 'div', children: (0, a.jsx)(r.A, { id: 'entity-names.concert' }) }) }),
                                (0, a.jsx)('div', {
                                    className: R().cover,
                                    children: (0, a.jsx)(k.W, {
                                        datetime: I.datetime,
                                        coverColor: null == (t = I.cover) ? void 0 : t.color,
                                        uri: null == (i = I.cover) ? void 0 : i.uri,
                                        withMask: f,
                                        cashbackPercent: I.isIdentityExperimentEnabled ? I.cashbackValuePercent : void 0,
                                    }),
                                }),
                                I.isIdentityExperimentEnabled ? G : X,
                                !!(null == (s = I.price) ? void 0 : s.value) && (0, a.jsx)(p.q, { children: (0, a.jsx)(h.HL, { variant: 'div', children: z }) }),
                                L &&
                                    (0, a.jsx)(u.$, {
                                        'aria-hidden': !0,
                                        tabIndex: -1,
                                        radius: 'xxxl',
                                        className: R().button,
                                        size: 'default',
                                        variant: 'default',
                                        color: 'primary',
                                        onClick: F,
                                        'data-test-id': c.OA.concert.CONCERT_CARD_BUTTON,
                                        children: z,
                                    }),
                            ],
                        }),
                        (0, a.jsx)(T.h, { dataSessionId: I.dataSessionId, isOpened: E, onOpen: w, onClose: P }),
                    ],
                });
            });
        },
        38487: (e) => {
            e.exports = { root: 'ItemList_root__0fUbd', shimmer: 'ItemList_shimmer__hIZtA' };
        },
        38754: (e) => {
            e.exports = {
                root: 'ArtistWithItemsShimmer_root__0UQ8u',
                actionItems: 'ArtistWithItemsShimmer_actionItems__drxv9',
                actionItem: 'ArtistWithItemsShimmer_actionItem__NksfP',
                actionCover: 'ArtistWithItemsShimmer_actionCover__4LUi8',
                actionTextContainer: 'ArtistWithItemsShimmer_actionTextContainer__Qijsx',
                actionText: 'ArtistWithItemsShimmer_actionText__nUSLH',
                actionText_title: 'ArtistWithItemsShimmer_actionText_title__cXusB',
            };
        },
        38769: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => v });
            var a = i(88800),
                s = i(96706),
                r = i(53548),
                l = i(50987),
                o = i(79390),
                n = i(29595),
                c = i(74965),
                d = i(72288),
                m = i(66943),
                _ = i(4370),
                u = i(15077),
                p = i(42729);
            let h = (e) => {
                    let { clip: t, closeToast: i } = e;
                    return (0, a.jsx)(p.O, {
                        entityVariant: u.c.CLIP,
                        entityTitle: t.title,
                        collectionUrl: _.Z.collectionClips.href,
                        isLiked: t.isLiked,
                        closeToast: i,
                        coverUri: t.thumbnail,
                    });
                },
                v = (e) => {
                    let { user: t, fullscreenVideoPlayer: i, collection: _ } = (0, d.g)(),
                        { notify: u } = (0, c.l)(),
                        [p, v] = (0, r.useState)(!1),
                        { formatMessage: x } = (0, l.A)();
                    return (0, r.useCallback)(async () => {
                        if (!e) return;
                        let r = i.modal.isOpened ? n.u.FULLSCREEN_INFO : n.u.INFO,
                            l = i.modal.isOpened ? n.u.FULLSCREEN_ERROR : n.u.ERROR;
                        if (!t.isAuthorized) return void u((0, a.jsx)(m.h, { error: x({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l });
                        if (p) return;
                        let c = { ...(0, s.HO)(e), isLiked: !e.isLiked };
                        v(!0);
                        let d = await e.toggleLike();
                        (v(!1),
                            _.clips.reset(),
                            d === o.f.OK
                                ? u((0, a.jsx)(h, { clip: c }), { containerId: r })
                                : u((0, a.jsx)(m.h, { error: x({ id: 'error-messages.error-during-action' }) }), { containerId: l }));
                    }, [e, t.isAuthorized, p, x, u, i.modal.isOpened, _.clips]);
                };
        },
        39238: (e) => {
            e.exports = { root: 'CollectionArtistsEmpty_root__i2XSM', text: 'CollectionArtistsEmpty_text__E_gjT' };
        },
        39361: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => f });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                l = i(53548),
                o = i(7356),
                n = i(67618),
                c = i(45149),
                d = i(17392),
                m = i(29993),
                _ = i(78275),
                u = i(52073),
                p = i(96817),
                h = i(7555),
                v = i(78940),
                x = i(72288),
                C = i(97956),
                A = i(67174),
                b = i(76484),
                j = i(44167),
                T = i(74250),
                N = i(16661),
                I = i.n(N);
            let f = (0, r.PA)((e) => {
                let { concert: t, meta: i, radius: r = 'l', className: N, forceAfishaWidget: f, shouldShowMask: L, 'data-test-id': S } = e,
                    { state: g, toggleTrue: y, toggleFalse: k } = (0, _.e)(!1),
                    { experiments: E } = (0, x.g)(),
                    R = !f && E.checkExperiment(C.z.WebNextConcertPage, 'on'),
                    { href: w } = (0, A.u)('/concert/:concertId', { params: { concertId: t.id } }),
                    P = (0, v.Z)(w),
                    O = (0, n.S)(),
                    D = (0, c.D)(),
                    M = (0, l.useId)(),
                    B = (0, l.useId)(),
                    V = (0, b.Y)()(t),
                    U = (0, m.c)((e) => {
                        ((0, u.P)(e, I().ripple), R && (P(e), O({ to: o.AppScreen.ConcertScreen })));
                    }),
                    W = (0, m.c)((e) => {
                        (y(), O({ to: o.AppScreen.ConcertPurchaseScreen }), e.stopPropagation(), e.preventDefault());
                    });
                return (0, a.jsxs)(h.t, {
                    radius: r,
                    className: (0, s.$)(I().root, N, { [I().root_withConcertsRedesign]: t.isIdentityExperimentEnabled }),
                    ref: D,
                    onClick: U,
                    'data-test-id': S,
                    children: [
                        t.datetime &&
                            (0, a.jsx)(T.d, {
                                datetime: t.datetime,
                                id: M,
                                className: (0, s.$)(I().date, { [I().dateWithMask]: L, [I().important]: L }),
                                dayClassName: I().dateColor,
                                monthClassName: I().dateColor,
                            }),
                        (0, l.cloneElement)(i, { id: B, concert: t }),
                        t.dataSessionId &&
                            (0, a.jsxs)(a.Fragment, {
                                children: [
                                    (0, a.jsx)(p.$, {
                                        color: 'primary',
                                        radius: 'xxxl',
                                        className: I().button,
                                        'aria-describedby': ''.concat(M, ' ').concat(B),
                                        'aria-label': V,
                                        onClick: W,
                                        'data-test-id': d.OA.concert.CONCERT_CARD_BUTTON,
                                        children: V,
                                    }),
                                    (0, a.jsx)(j.h, { dataSessionId: t.dataSessionId, isOpened: g, onOpen: y, onClose: k }),
                                ],
                            }),
                    ],
                });
            });
        },
        39585: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => _ });
            var a = i(88800),
                s = i(65724),
                r = i(72288),
                l = i(8655),
                o = i(44378),
                n = i(82039),
                c = i.n(n);
            let d = {
                    [l.S.Dark]: 'https://music-custom-wave-media.music.yandex.net/dark_q2v_history.lottie',
                    [l.S.Light]: 'https://music-custom-wave-media.music.yandex.net/light_q2v_history.lottie',
                },
                m = {
                    loading: {},
                    idle: { frameRange: { start: 0, end: 0 } },
                    playing: { frameRange: { start: 0 } },
                    paused: { frameRange: { start: 0 }, mode: 'reverse' },
                },
                _ = (e) => {
                    let { className: t, controls: i, ...l } = e,
                        { lumen: n } = (0, r.g)();
                    return (0, a.jsx)(o.D, {
                        className: (0, s.$)(c().root, t),
                        lumenImages: n.getFallbackImage(l.vibe.seeds[0]),
                        animationByTheme: d,
                        animationConfig: m,
                        controls: i,
                        ...l,
                    });
                };
        },
        40989: (e) => {
            e.exports = {
                root: 'MixCard_root__9tPLV',
                header: 'MixCard_header__j7Zpo',
                title: 'MixCard_title__nhghp',
                cover: 'MixCard_cover__oSu73',
                covers: 'MixCard_covers__S61hz',
                covers_stack: 'MixCard_covers_stack__VeHDp',
                covers_radial: 'MixCard_covers_radial__orE40',
            };
        },
        41578: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => d });
            var a = i(53548),
                s = i(58390),
                r = i(8655),
                l = i(69704),
                o = i(12533),
                n = i(34303);
            let c = { [r.S.Light]: 'yandex_music', [r.S.Dark]: 'yandex_music_dark' },
                d = () => {
                    let e = (0, s.useSearchParams)(),
                        { theme: t } = (0, l.W)();
                    return (0, a.useCallback)(
                        (i) => {
                            if (!t) return i;
                            let a = new URLSearchParams(e);
                            a.set('wl', c[t]);
                            let s = e.get(n.K.UTM_CAMPAIGN);
                            return (s && a.set('meta', 'campaignid_'.concat(s)), (0, o.C)(i, a));
                        },
                        [t, e],
                    );
                };
        },
        41927: (e) => {
            e.exports = { item: 'MixesMusic_item__9QVmW', shimmer: 'MixesMusic_shimmer__rJ3xa' };
        },
        43708: (e) => {
            e.exports = {
                root: 'UpcomingAlbumCard_root__lSZ5l',
                controls: 'UpcomingAlbumCard_controls__fQ50f',
                cover: 'UpcomingAlbumCard_cover__qvU1m',
                image: 'UpcomingAlbumCard_image__WKtGR',
                releaseDate: 'UpcomingAlbumCard_releaseDate__EvDzB',
                artists: 'UpcomingAlbumCard_artists__Jp1OE',
                artistLink: 'UpcomingAlbumCard_artistLink__RSqXw',
                control: 'UpcomingAlbumCard_control__pSMdI',
                presaveButton: 'UpcomingAlbumCard_presaveButton__ixwy_',
                lockButton: 'UpcomingAlbumCard_lockButton__9_qyp',
                lockIcon: 'UpcomingAlbumCard_lockIcon__wtvkP',
            };
        },
        43947: (e) => {
            e.exports = {
                root: 'MapBlock_root__lcL__',
                heading: 'MapBlock_heading__20gje',
                linkContainer: 'MapBlock_linkContainer__iO0dw',
                mapImage: 'MapBlock_mapImage__Qch0h',
                addressContainer: 'MapBlock_addressContainer__gFnzq',
                address: 'MapBlock_address__UofT6',
                metroStations: 'MapBlock_metroStations__T3Zpc',
            };
        },
        44131: (e) => {
            e.exports = {
                root: 'InStyle_root__ZsdXE',
                controls: 'InStyle_controls__mGqhj',
                header: 'InStyle_header__C2AWP',
                important: 'InStyle_important__msPsl',
                tab: 'InStyle_tab__DeURY',
                tabCarousel: 'InStyle_tabCarousel__SXqBO',
                item: 'InStyle_item__e5_Qz',
            };
        },
        44167: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => A });
            var a = i(88800),
                s = i(53548),
                r = i(50987),
                l = i(30282),
                o = i(17392),
                n = i(96817),
                c = i(11372),
                d = i(73170),
                m = i(4086),
                _ = i(41928),
                u = i(12149),
                p = i(58390),
                h = i(12533),
                v = i(34303),
                x = i(31423),
                C = i.n(x);
            let A = (e) => {
                let { dataSessionId: t, isOpened: i, onOpen: x, onClose: A } = e,
                    b = (0, _.N)().get(m.V4),
                    { formatMessage: j } = (0, r.A)(),
                    T = (() => {
                        let e = (0, p.useSearchParams)();
                        return (0, s.useCallback)(
                            (t) => {
                                let i = e.get(v.K.UTM_CAMPAIGN);
                                if (!i) return t;
                                let a = new URLSearchParams();
                                return (a.set(v.K.UTM_SOURCE, 'campaignid_'.concat(i)), (0, h.C)(t, a));
                            },
                            [e],
                        );
                    })(),
                    N = (0, s.useCallback)(
                        (e) => {
                            e.origin === b.afisha.host && 'close' === e.data.type && A();
                        },
                        [A, b.afisha.host],
                    );
                (0, s.useEffect)(
                    () => (
                        window.addEventListener('message', N),
                        () => {
                            window.removeEventListener('message', N);
                        }
                    ),
                    [N],
                );
                let I = (0, s.useCallback)(
                        (e) => {
                            e ? x() : A();
                        },
                        [A, x],
                    ),
                    f = (0, l.tE)(b, (0, u.u)()),
                    L = T(''.concat(b.afisha.host, '/w/sessions/').concat(t, '?clientKey=').concat(f));
                return (0, a.jsxs)(c.a, {
                    size: 'fitContent',
                    placement: 'center',
                    open: i,
                    onOpenChange: I,
                    onClose: A,
                    showHeader: !1,
                    className: C().widget,
                    contentClassName: C().content,
                    overlayColor: 'full',
                    'data-test-id': o.OA.concert.AFISHA_MODAL,
                    children: [
                        (0, a.jsx)(d.q, { children: (0, a.jsx)(n.$, { 'aria-label': j({ id: 'interface-actions.close' }), onClick: A }) }),
                        (0, a.jsx)('iframe', {
                            src: L,
                            className: C().root,
                            referrerPolicy: 'no-referrer',
                            sandbox: 'allow-forms allow-modals allow-popups allow-scripts allow-same-origin',
                            allow: 'clipboard-read clipboard-write',
                        }),
                    ],
                });
            };
        },
        44378: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => B });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                l = i(53548),
                o = i(50987),
                n = i(58390),
                c = i(7356),
                d = i(58096),
                m = i(4638),
                _ = i(67618),
                u = i(19548),
                p = i(45149),
                h = i(17392),
                v = i(29993),
                x = i(90688),
                C = i(29504),
                A = i(81438),
                b = i(55693),
                j = i(47964),
                T = i(72288),
                N = i(8655),
                I = i(69704),
                f = i(49176),
                L = i(34303),
                S = i(76168),
                g = i(35402),
                y = i(62270),
                k = i.n(y),
                E = i(76816),
                R = i(34945);
            let w = async (e, t) => {
                let { loop: i = !1, markerId: a, frameRange: s, mode: r = 'forward' } = t,
                    l = null,
                    o = null;
                if (a) {
                    let t = e.markers().find((e) => e.name === a);
                    if (!t) return;
                    ((l = t.time), (o = t.time + t.duration));
                } else if (s) {
                    var n;
                    ((l = s.start), (o = null != (n = s.end) ? n : e.totalFrames));
                }
                null !== l &&
                    null !== o &&
                    (await Promise.all([e.setLoop(i), e.setMode(r), e.setSegment(l, o), e.setFrame('reverse' === r ? o : l)]), l !== o && (await e.play()));
            };
            var P = i(7019),
                O = i.n(P);
            let D = { align: [0, 0.5], fit: 'contain' },
                M = { autoResize: !0, freezeOnOffscreen: !1 },
                B = (0, r.PA)((e) => {
                    var t, i, r, y, P;
                    let { animationByTheme: B, animationConfig: V, className: U, controls: W, lumenImages: z, requestAwakeLumenModal: H, vibe: K } = e,
                        { formatMessage: Y } = (0, o.A)(),
                        F = (0, n.useSearchParams)(),
                        $ = (0, S.z)(),
                        { screen: G } = (0, d.j)(),
                        X = null == G ? void 0 : G.pageIdForFrom,
                        { block: Z } = (0, d.j)(),
                        Q = null == Z ? void 0 : Z.blockIdForFrom,
                        { sendPlaySearchFeedback: q } = (0, b.z)(),
                        J = (0, m.g)(),
                        ee = (0, _.S)();
                    (0, u.W)();
                    let et = (0, p.D)(),
                        ei = (0, I.W)(),
                        { lumen: ea } = (0, T.g)(),
                        { cover: es, fallbackImage: er } = (0, A.x)(),
                        el = 'true' === F.get(L.K.LUMEN_AWAKE_PARAM),
                        eo = ea.isEnabled && !ea.isTriedToLoadData,
                        en = ea.isEnabled && !ea.isAwakened,
                        ec = null != (t = ei.theme) ? t : N.S.Dark,
                        ed = (0, l.useRef)(!1),
                        em = (0, l.useRef)(V[K ? 'idle' : 'loading']),
                        e_ = (0, l.useRef)(void 0),
                        [eu, ep] = (0, l.useState)(null),
                        {
                            isPlaying: eh,
                            togglePlay: ev,
                            isCurrent: ex,
                        } = (0, j.B)({ blockIdForFrom: Q, pageIdForFrom: X, seeds: null != (i = null == K ? void 0 : K.seeds) ? i : [] });
                    ((0, l.useEffect)(() => {
                        if (!eu || ed.current) return;
                        let e = () => {
                            ((ed.current = !0), w(eu, em.current));
                        };
                        return (eu.addEventListener('load', e), () => eu.removeEventListener('load', e));
                    }, [eu]),
                        (0, l.useEffect)(() => {
                            let e = ((e, t, i, a) =>
                                i || e === (null == a ? void 0 : a.loading)
                                    ? t
                                        ? null == a
                                            ? void 0
                                            : a.playing
                                        : e === a.playing
                                          ? null == a
                                              ? void 0
                                              : a.paused
                                          : e === a.loading
                                            ? null == a
                                                ? void 0
                                                : a.idle
                                            : null
                                    : null == a
                                      ? void 0
                                      : a.loading)(em.current, eh, !!K, V);
                            e && e !== em.current && ((em.current = e), eu && ed.current && w(eu, e));
                        }, [V, eu, ex, eh, K]));
                    let eC = (0, v.c)(() => {
                        (e_.current === (null == K ? void 0 : K.seedsId) || eh || ((e_.current = null == K ? void 0 : K.seedsId), null == q || q()), ev(), eh || J());
                    });
                    (0, l.useEffect)(() => {
                        el && !eo && K && (en && (null == H || H(eC)), $([L.K.LUMEN_AWAKE_PARAM]));
                    }, [H, $, el, en, eo, eC, K]);
                    let eA = (0, v.c)(() => {
                            if (K) {
                                if (eh) return void ev();
                                if (en) {
                                    (ee({ to: c.AppScreen.LumenAwakeningScreen }), null == H || H(eC));
                                    return;
                                }
                                eC();
                            }
                        }),
                        eb = (0, v.c)((e) => {
                            (e.code === f.v.SPACE || e.code === f.v.ENTER) && (e.preventDefault(), eA());
                        }),
                        ej = null != (r = null == K ? void 0 : K.title) ? r : Y({ id: 'entity-names.query-to-vibe-loading-title' }),
                        eT = null != (y = null == K ? void 0 : K.description) ? y : Y({ id: 'entity-names.query-to-vibe-loading-description' }),
                        eN = !ea.isEnabled || ea.isTriedToLoadData,
                        eI = ea.isEnabled ? es : null != (P = null == z ? void 0 : z[ec]) ? P : er,
                        ef = K ? h.OA.vibe.QUERY_TO_VIBE_BLOCK : h.OA.vibe.QUERY_TO_VIBE_LOADING_BLOCK,
                        eL = K && (!ea.isEnabled || ea.isTriedToLoadData);
                    return (0, a.jsxs)('div', {
                        'aria-label': ej,
                        'aria-description': eT,
                        className: (0, s.$)(k().root, O().root, { [O().root_loading]: !K, [O().root_withControls]: W }, U),
                        tabIndex: 0,
                        onClick: eA,
                        onKeyDown: eb,
                        'data-test-id': ef,
                        children: [
                            (0, a.jsx)(g.j, { className: O().comet, layout: D, src: B[null != ec ? ec : N.S.Dark], renderConfig: M, dotLottieRefCallback: ep }),
                            (0, a.jsxs)('div', {
                                className: O().iconContainer,
                                children: [
                                    ex && (0, a.jsx)(R.P, { className: O().iconPulse, stopAnimation: !eh }),
                                    eN &&
                                        (0, a.jsx)(x._V, {
                                            className: O().icon,
                                            src: eI,
                                            fit: 'cover',
                                            withAvatarReplace: !0,
                                            withFallback: !1,
                                            withLoadingIndicator: !1,
                                        }),
                                ],
                            }),
                            (0, a.jsx)(E.r, {
                                className: O().meta,
                                title: (0, a.jsx)(C.HL, {
                                    className: (0, s.$)(k().text, k().titleText, O().caption),
                                    size: 'm',
                                    variant: 'div',
                                    type: 'text',
                                    children: ej,
                                }),
                                description: eT,
                                titleLineClamp: 2,
                            }),
                            W && (0, a.jsx)('div', { className: O().controls, children: W }),
                            eL && (0, a.jsx)('div', { ref: et }),
                        ],
                    });
                });
        },
        44440: (e, t, i) => {
            'use strict';
            i.d(t, { b: () => a });
            let a = (e, t) => {
                let i = new URL(window.location.href),
                    a = i.searchParams;
                return (a.set(e, t), (i.search = a.toString()), i.toString());
            };
        },
        44558: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => ln });
            var a,
                s = i(82212),
                r = i(88800),
                l = i(53548),
                o = i(7356),
                n = i(23248),
                c = i(65724),
                d = i(84961),
                m = i(50987),
                _ = i(74648),
                u = i(45149),
                p = i(67618),
                h = i(4638),
                v = i(17392),
                x = i(18593),
                C = i(27766),
                A = i(29993),
                b = i(7555),
                j = i(29504),
                T = i(60757),
                N = i(13946),
                I = i(5407),
                f = i(84384),
                L = i(1344),
                S = i(4795),
                g = i(78940),
                y = i(39079),
                k = i(72288),
                E = i(81877),
                R = i(90224),
                w = i(91292),
                P = i(16704),
                O = i(79064),
                D = i.n(O);
            let M = (0, d.PA)((e) => {
                let { promo: t } = e,
                    { formatMessage: i } = (0, m.A)(),
                    a = (0, u.D)(),
                    s = (0, p.S)(),
                    l = (0, g.Z)(t.albumUrl),
                    n = (0, T.c)({ album: t.album, callback: l }),
                    d = (0, h.g)(),
                    O = (0, I.P)(),
                    {
                        paywall: { modal: M },
                    } = (0, k.g)(),
                    B = (0, S.N)(),
                    { from: V } = (0, f.f)({ contextId: t.album.id, contextType: x.K.Album }),
                    { isPlaying: U, togglePlay: W } = (0, y.D)({
                        playContextParams: {
                            contextData: { type: x.K.Album, meta: { id: t.album.id }, from: V, utmLink: (0, L.Z)(t.reportingProperties) },
                            loadContextMeta: !0,
                        },
                    }),
                    z = (0, A.c)((e) => {
                        (t.setClicked(), s({ to: o.AppScreen.AlbumScreen }), n(e));
                    }),
                    H = (0, A.c)(() => {
                        (t.setClicked(), W(), U || d());
                    }),
                    K = (0, T.c)({ album: t.album, callback: H }),
                    Y = (0, A.c)(() => {
                        if (!O()) {
                            if (B) return void M.open();
                            K();
                        }
                    }),
                    F = i({ id: 'entity-names.album-name' }, { albumName: t.album.title }),
                    $ = t.coverContentMode === C.y.TOP;
                return (0, r.jsxs)('div', {
                    className: D().root,
                    ref: a,
                    'data-test-id': v.Kq.albumPromo.ALBUM_PROMO_CARD,
                    children: [
                        (0, r.jsxs)(b.t, {
                            className: D().artistCover,
                            radius: 'm',
                            withShadow: !0,
                            'data-test-id': v.Kq.albumPromo.ALBUM_PROMO_CARD_ARTIST_COVER,
                            children: [
                                (0, r.jsx)(w.N, {
                                    className: D().artistLink,
                                    href: t.albumUrl,
                                    onClick: z,
                                    'aria-label': F,
                                    children: (0, r.jsx)(E.B, {
                                        className: (0, c.$)(D().artistImage, { [D().artistImage_withTopPosition]: $ }),
                                        src: t.cover.uri,
                                        withAvatarReplace: !0,
                                        withAspectRatio: !0,
                                        size: 600,
                                        fit: 'cover',
                                        'aria-hidden': !0,
                                    }),
                                }),
                                (0, r.jsx)(b.t, {
                                    className: D().albumCover,
                                    radius: 'xs',
                                    'data-test-id': v.Kq.albumPromo.ALBUM_PROMO_CARD_ALBUM_COVER,
                                    children: (0, r.jsx)(w.N, {
                                        className: D().albumLink,
                                        href: t.albumUrl,
                                        onClick: z,
                                        'aria-label': F,
                                        children: (0, r.jsx)(E.B, {
                                            className: D().albumImage,
                                            src: t.album.coverUri,
                                            withAvatarReplace: !0,
                                            size: 300,
                                            fit: 'cover',
                                            'aria-hidden': !0,
                                        }),
                                    }),
                                }),
                                (0, r.jsx)(P.D, {
                                    className: D().button,
                                    withRipple: !1,
                                    withHover: !1,
                                    buttonVariant: 'default',
                                    radius: 'xxxl',
                                    size: 'default',
                                    color: 'secondary',
                                    iconSize: 'xxs',
                                    isPlaying: U,
                                    onClick: Y,
                                    iconClassName: D().buttonIcon,
                                    disabled: !t.album.isAvailable,
                                    children: (0, r.jsx)(j.HL, {
                                        className: D().buttonText,
                                        variant: 'span',
                                        type: 'controls',
                                        size: 'm',
                                        weight: 'medium',
                                        children: (0, r.jsx)(_.A, { id: 'player-actions.listen' }),
                                    }),
                                }),
                            ],
                        }),
                        (0, r.jsxs)('div', {
                            className: D().meta,
                            children: [
                                (0, r.jsxs)('div', {
                                    className: D().titleContainer,
                                    'data-test-id': v.Kq.albumPromo.ALBUM_PROMO_CARD_TITLE,
                                    children: [
                                        (0, r.jsx)(j.HL, {
                                            className: D().title,
                                            variant: 'div',
                                            lineClamp: 1,
                                            type: 'entity',
                                            size: 's',
                                            weight: 'medium',
                                            children: (0, r.jsx)(w.N, {
                                                className: D().titleLink,
                                                href: t.albumUrl,
                                                onClick: z,
                                                'data-test-id': v.Kq.albumPromo.ALBUM_PROMO_CARD_TITLE_LINK,
                                                children: t.album.title,
                                            }),
                                        }),
                                        t.album.explicitDisclaimer &&
                                            (0, r.jsx)(R.N, { getDescriptionTexts: t.album.getDescriptionTexts, variant: t.album.explicitDisclaimer, size: 'xxxs' }),
                                    ],
                                }),
                                (0, r.jsx)(N.i, { className: D().artists, linkClassName: D().artistsLink, artists: t.artists, lineClamp: 1, captionSize: 's' }),
                            ],
                        }),
                    ],
                });
            });
            var B = i(35412),
                V = i(53323),
                U = i(18486),
                W = i(31764),
                z = i(83295),
                H = i(62960),
                K = i(68282),
                Y = i.n(K);
            let F = (e) => {
                    let {
                            forwardRef: t,
                            isLoaded: i,
                            setOutdated: a,
                            headerClassName: s,
                            containerClassName: o,
                            data: n,
                            meta: d,
                            headingVariant: m,
                            className: _,
                            children: u,
                            ...p
                        } = e,
                        { intersectionPropertyId: h, ref: v } = ((e) => {
                            let { forwardedRef: t, isLoaded: i, data: a, setOutdated: s } = e,
                                { report: r, reporting: o } = null != a ? a : {},
                                n = (0, l.useMemo)(() => {
                                    var e, t, i;
                                    return [
                                        {
                                            threshold: 0,
                                            visibleTime: null != (e = null == o ? void 0 : o.blockRender.timeMs) ? e : 0,
                                            callback: () => {
                                                let e = null == o ? void 0 : o.blockRender.url;
                                                e && (null == r || r(e));
                                            },
                                        },
                                        {
                                            threshold: 0.5,
                                            visibleTime: null != (t = null == o ? void 0 : o.blockImpression.timeMs) ? t : 2100,
                                            callback: () => {
                                                let e = null == o ? void 0 : o.blockImpression.url;
                                                (e && (null == r || r(e)), s());
                                            },
                                        },
                                        {
                                            threshold: 0,
                                            visibleTime: null != (i = null == o ? void 0 : o.adImpressions.timeMs) ? i : 2100,
                                            callback: () => {
                                                let e = null == o ? void 0 : o.adImpressions.url;
                                                e && (null == r || r(e));
                                            },
                                        },
                                    ];
                                }, [
                                    r,
                                    null == o ? void 0 : o.adImpressions.timeMs,
                                    null == o ? void 0 : o.adImpressions.url,
                                    null == o ? void 0 : o.blockImpression.timeMs,
                                    null == o ? void 0 : o.blockImpression.url,
                                    null == o ? void 0 : o.blockRender.timeMs,
                                    null == o ? void 0 : o.blockRender.url,
                                    s,
                                ]),
                                { ref: c, intersectionPropertyId: d } = (0, H.h)({ isLoaded: i, params: n });
                            return { intersectionPropertyId: d, ref: (0, z.S)([c, t]) };
                        })({ forwardedRef: t, data: n, isLoaded: i, setOutdated: a }),
                        x = (0, l.useRef)(null);
                    return (0, r.jsxs)('section', {
                        className: (0, c.$)(Y().root, _),
                        ref: v,
                        'data-intersection-property-id': h,
                        ...(0, B.OZ)(p),
                        children: [
                            (0, r.jsx)(U.T, { className: s, title: d.title, controls: (0, r.jsx)(W.X, { className: Y().controls, carouselRef: x }), headingVariant: m }),
                            (0, r.jsx)(V.F, { className: o, ref: x, itemClassName: (0, c.$)(Y().item, Y().important), children: u }),
                        ],
                    });
                },
                $ = (0, l.forwardRef)((e, t) => (0, r.jsx)(F, { forwardRef: t, ...e })),
                G = (e) => {
                    let { forwardRef: t, data: i, ...a } = e;
                    return (0, r.jsx)($, {
                        ref: t,
                        data: i,
                        ...a,
                        children:
                            null == i
                                ? void 0
                                : i.items.map((e, t) =>
                                      (0, r.jsx)(
                                          n.B,
                                          {
                                              objectType: o.DomainObjectType.Album,
                                              objectId: String(e.album.id),
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, r.jsx)(M, { promo: e }),
                                          },
                                          e.album.getKey(t),
                                      ),
                                  ),
                    });
                },
                X = (0, l.forwardRef)((e, t) => (0, r.jsx)(G, { forwardRef: t, ...e }));
            var Z = i(52073),
                Q = i(80153),
                q = i.n(Q);
            let J = (0, d.PA)((e) => {
                    let {
                            className: t,
                            forwardRef: i,
                            album: a,
                            description: s,
                            trailerButton: n,
                            entityName: d,
                            onClick: _,
                            albumUrl: u,
                            from: C,
                            utmLink: N,
                            coverColor: f,
                            ...L
                        } = e,
                        O = (0, g.Z)(u),
                        D = (0, I.P)(),
                        M = (0, h.g)(),
                        {
                            paywall: { modal: V },
                        } = (0, k.g)(),
                        U = (0, S.N)(),
                        { formatMessage: W } = (0, m.A)(),
                        { isPlaying: z, togglePlay: H } = (0, y.D)({
                            playContextParams: { contextData: { type: x.K.Album, meta: { id: a.id }, from: C, utmLink: N }, loadContextMeta: !0 },
                        }),
                        K = (0, A.c)(() => {
                            (null == _ || _(), H());
                        }),
                        Y = (0, T.c)({ album: a, callback: O }),
                        F = (0, T.c)({ album: a, callback: K }),
                        $ = (0, p.S)(),
                        G = (0, A.c)((e) => {
                            ((0, Z.P)(e, q().ripple), e.stopPropagation(), null == _ || _(), $({ to: o.AppScreen.AlbumScreen }), Y(e));
                        }),
                        X = (0, A.c)(() => {
                            if (!D()) {
                                if (U) return void V.open();
                                (F(), z || M());
                            }
                        }),
                        Q = (0, l.useMemo)(() => {
                            let e;
                            if (f) {
                                let { h: t, s: i } = (0, B.g8)(f);
                                e = 'hsl('.concat(t, ', ').concat(i, '%, ', 20, '%)');
                            }
                            return { '--new-release-cover-color': e, '--new-release-color': null == a ? void 0 : a.averageColor };
                        }, [null == a ? void 0 : a.averageColor, f]),
                        J = d ? ''.concat(d, ' ').concat(a.title) : a.title;
                    return (0, r.jsxs)(b.t, {
                        radius: 'l',
                        className: (0, c.$)(q().root, t),
                        ref: i,
                        style: Q,
                        ...(0, B.OZ)(L),
                        children: [
                            (0, r.jsx)(w.N, { href: u, className: q().paperLink, onClick: G, 'aria-label': J }),
                            (0, r.jsx)(E.B, {
                                className: q().image,
                                src: a.coverUri,
                                alt: W({ id: 'entity-names.album-name' }, { albumName: a.title }),
                                size: 100,
                                fit: 'cover',
                                withAvatarReplace: !0,
                            }),
                            (0, r.jsxs)('div', {
                                className: q().info,
                                children: [
                                    (0, r.jsx)(j.HL, {
                                        className: q().title,
                                        variant: 'div',
                                        type: 'entity',
                                        size: 'm',
                                        weight: 'medium',
                                        lineClamp: 2,
                                        'aria-label': J,
                                        'data-test-id': v.Kq.newRelease.NEW_RELEASE_CARD_TITLE,
                                        children: a.title,
                                    }),
                                    s &&
                                        (0, r.jsx)(j.HL, {
                                            className: q().description,
                                            variant: 'div',
                                            type: 'entity',
                                            size: 's',
                                            weight: 'medium',
                                            lineClamp: 1,
                                            'data-test-id': v.Kq.newRelease.NEW_RELEASE_CARD_DESCRIPTION,
                                            children: s,
                                        }),
                                ],
                            }),
                            (0, r.jsxs)('div', {
                                className: q().container,
                                children: [
                                    a.explicitDisclaimer &&
                                        (0, r.jsx)(R.N, {
                                            className: q().explicitMark,
                                            containerClassName: q().explicitMarkContainer,
                                            getDescriptionTexts: a.getDescriptionTexts,
                                            variant: a.explicitDisclaimer,
                                        }),
                                    n,
                                    (0, r.jsx)(P.D, {
                                        buttonVariant: 'default',
                                        withHover: !1,
                                        className: q().button,
                                        iconClassName: q().buttonIcon,
                                        variant: 'filled',
                                        iconSize: 'm',
                                        isPlaying: z,
                                        onClick: X,
                                    }),
                                ],
                            }),
                        ],
                    });
                }),
                ee = (0, l.forwardRef)((e, t) => (0, r.jsx)(J, { forwardRef: t, ...e })),
                et = (0, d.PA)((e) => {
                    let { promo: t } = e,
                        i = (0, u.D)(),
                        { from: a } = (0, f.f)({ contextId: t.album.id, contextType: x.K.Album });
                    return (0, r.jsx)(ee, {
                        onClick: t.setClicked,
                        album: t.album,
                        albumUrl: t.albumUrl,
                        utmLink: (0, L.Z)(t.reportingProperties),
                        from: a,
                        ref: i,
                        description: t.album.artistNames,
                        'data-test-id': v.Kq.simpleAlbumPromo.SIMPLE_ALBUM_PROMO_CARD,
                    });
                }),
                ei = (e) => {
                    let { forwardRef: t, data: i, ...a } = e;
                    return (0, r.jsx)($, {
                        ref: t,
                        data: i,
                        ...a,
                        children:
                            null == i
                                ? void 0
                                : i.items.map((e, t) =>
                                      (0, r.jsx)(
                                          n.B,
                                          {
                                              objectType: o.DomainObjectType.Album,
                                              objectId: String(e.album.id),
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, r.jsx)(et, { promo: e }),
                                          },
                                          e.album.getKey(t),
                                      ),
                                  ),
                    });
                },
                ea = (0, l.forwardRef)((e, t) => (0, r.jsx)(ei, { forwardRef: t, ...e }));
            var es = i(39361),
                er = i(27021),
                el = i(52018),
                eo = i(35802),
                en = i(63793),
                ec = i(46033),
                ed = i.n(ec);
            let em = (e) => {
                    let {
                            forwardRef: t,
                            isLoading: i,
                            title: a,
                            viewAllActionLink: s,
                            onViewAllAction: o,
                            children: n,
                            className: d,
                            containerClassName: m,
                            headerClassName: _,
                            itemClassName: u,
                            headingVariant: p,
                            ...h
                        } = e,
                        v = (0, l.useId)(),
                        x = (0, l.useRef)(null),
                        C = (0, l.useMemo)(
                            () =>
                                (0, eo.A)(n, 2)
                                    .slice(0, 4)
                                    .map((e, t) => (0, r.jsx)('div', { className: ed().concertsColumn, children: e }, t)),
                            [n],
                        );
                    return (0, r.jsxs)('section', {
                        ref: t,
                        className: (0, c.$)(ed().root, d),
                        ...h,
                        children: [
                            (0, r.jsx)(U.T, {
                                className: _,
                                labeledForId: v,
                                title: a,
                                viewAllActionLink: s,
                                onViewAllAction: o,
                                controls: (0, r.jsx)(W.X, { className: ed().controls, carouselRef: x }),
                                headingVariant: p,
                                shouldSendAnalyticsOnLoaded: !i,
                            }),
                            (0, r.jsx)(V.F, {
                                itemClassName: (0, c.$)(ed().item, { [ed().item_singleColumn]: 2 >= l.Children.count(n) }, u),
                                className: (0, c.$)(m, { [ed().preventScroll]: i }),
                                ref: x,
                                'aria-labelledby': v,
                                children: i ? Array.from({ length: 2 }, (e, t) => (0, r.jsx)('div', { className: ed().concertsColumn, children: (0, en.T)(2) }, t)) : C,
                            }),
                        ],
                    });
                },
                e_ = (0, l.forwardRef)((e, t) => (0, r.jsx)(em, { forwardRef: t, ...e }));
            var eu = i(48483),
                ep = i(97956);
            let eh = (0, d.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: s,
                            headerClassName: l,
                            meta: c,
                            data: d,
                            headingVariant: m,
                            className: _,
                            ...u
                        } = e,
                        { experiments: h } = (0, k.g)(),
                        v = (0, p.S)(),
                        x = (0, A.c)(() => {
                            v({ to: o.AppScreen.ArtistConcertsScreen });
                        }),
                        C = h.checkExperiment(ep.z.WebNextConcertsIdentityEventType, 'on'),
                        b = C ? el.M : er.Z;
                    return (0, r.jsx)(e_, {
                        ref: t,
                        title: c.title,
                        viewAllActionLink: c.viewAllActionLink,
                        onViewAllAction: x,
                        isLoading: i || a,
                        headingVariant: m,
                        className: _,
                        headerClassName: l,
                        containerClassName: s,
                        ...(0, B.OZ)(u),
                        children:
                            null == d
                                ? void 0
                                : d.items.map((e, t) => {
                                      var i, a;
                                      let { objectPosX: s, objectPosY: l } = (0, eu.$)({
                                          index: t,
                                          count: null != (a = null == (i = d.items) ? void 0 : i.length) ? a : 0,
                                          itemsCountPerColumn: 2,
                                      });
                                      return (0, r.jsx)(
                                          n.B,
                                          {
                                              objectType: o.DomainObjectType.Concert,
                                              objectId: String(e.id),
                                              objectPosX: s,
                                              objectPosY: l,
                                              children: (0, r.jsx)(es.V, { concert: e, meta: (0, r.jsx)(b, { concert: e }), shouldShowMask: C }),
                                          },
                                          e.id,
                                      );
                                  }),
                    });
                }),
                ev = (0, d.PA)(
                    (0, l.forwardRef)(function (e, t) {
                        var i, a;
                        let { artist: s, concert: l } = (0, k.g)(),
                            c = null != (a = null != (i = s.id) ? i : l.leadArtistId) ? a : '';
                        return (0, r.jsx)(n.B, {
                            objectType: o.DomainObjectType.Shortcut,
                            objectId: String(c),
                            objectPosX: 1,
                            objectPosY: 1,
                            children: (0, r.jsx)(eh, { forwardRef: t, ...e }),
                        });
                    }),
                );
            var ex = i(73170),
                eC = i(99525),
                eA = i.n(eC);
            let eb = (0, d.PA)((e) => {
                    var t, i, a;
                    let { isShimmerVisible: s, isShimmerActive: l, headerClassName: o, data: n, headingVariant: c } = e,
                        d = (0, u.D)(),
                        { playlist: m, artists: p } = n || {},
                        { artist: h } = (0, k.g)(),
                        v = !!(null == (t = h.meta) ? void 0 : t.artist.isAvailable),
                        x = null == (i = h.meta) ? void 0 : i.artist.coverUri,
                        C = null == (a = h.meta) ? void 0 : a.artist.name;
                    return (0, r.jsx)(U.T, {
                        ref: d,
                        coverUrl: null == m ? void 0 : m.coverUri,
                        withCover: !0,
                        withDescription: !0,
                        viewAllActionLink: null == m ? void 0 : m.url,
                        title: null == m ? void 0 : m.title,
                        controls: !1,
                        coverContainerClassName: eA().cover,
                        shimmerCoverClassName: eA().shimmerCover,
                        titleLineClamp: 1,
                        withDescriptionWidthLimit: !1,
                        isShimmerVisible: s,
                        isShimmerActive: l,
                        headingVariant: c,
                        className: o,
                        subTitle: (0, r.jsxs)('div', {
                            className: eA().subTitle,
                            children: [
                                (0, r.jsx)(ex.q, {
                                    children: (0, r.jsx)(j.DZ, {
                                        variant: 'h4',
                                        children: (0, r.jsx)(_.A, { id: 'page.artist-pick-aria-label', values: { artistName: C } }),
                                    }),
                                }),
                                (0, r.jsx)(j.HL, {
                                    variant: 'span',
                                    size: 'l',
                                    weight: 'medium',
                                    className: eA().text,
                                    'aria-hidden': !0,
                                    children: (0, r.jsx)(_.A, { id: 'page.artist-pick-subtitle' }),
                                }),
                                (0, r.jsx)(b.t, {
                                    radius: 'round',
                                    className: eA().smallCoverContainer,
                                    children: (0, r.jsx)(E.B, {
                                        fit: 'cover',
                                        src: x,
                                        size: 50,
                                        className: eA().smallCover,
                                        withAvatarReplace: !0,
                                        isAvailable: v,
                                        'aria-hidden': !0,
                                    }),
                                }),
                                C &&
                                    (0, r.jsx)(j.HL, {
                                        variant: 'span',
                                        size: 'l',
                                        weight: 'medium',
                                        className: eA().text,
                                        lineClamp: 1,
                                        'aria-hidden': !0,
                                        children: C,
                                    }),
                            ],
                        }),
                        description: (0, r.jsx)(N.i, {
                            artists: p,
                            linkClassName: eA().artistLink,
                            spoilerClassName: eA().artistsSpoiler,
                            lineClamp: 1,
                            visibleArtistsCount: 3,
                            spoilerComponent: (0, r.jsx)(_.A, { id: 'entity-names.and-more-artists', values: { artists: '' } }),
                        }),
                    });
                }),
                ej = (0, d.PA)((e) => {
                    var t, i;
                    let { forwardRef: a, className: s, ...l } = e;
                    return (0, r.jsx)('section', {
                        ref: a,
                        className: s,
                        ...(0, B.OZ)(l),
                        children: (0, r.jsx)(n.B, {
                            objectType: o.DomainObjectType.Playlist,
                            objectPosX: 1,
                            objectPosY: 1,
                            objectId: null != (i = null == (t = l.data) ? void 0 : t.playlist.id) ? i : '',
                            children: (0, r.jsx)(eb, { ...l }),
                        }),
                    });
                }),
                eT = (0, l.forwardRef)((e, t) => (0, r.jsx)(ej, { forwardRef: t, ...e }));
            var eN = i(10829),
                eI = i(98644),
                ef = i(67984),
                eL = i(93015),
                eS = i(65403),
                eg = i.n(eS);
            let ey = (0, d.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            tracksContainerClassName: s,
                            meta: l,
                            data: d,
                            headerClassName: m,
                            headingVariant: _,
                            className: u,
                            ...p
                        } = e,
                        h = (function () {
                            var e;
                            let { artist: t, concert: i } = (0, k.g)();
                            return null != (e = t.id) ? e : i.leadArtistId;
                        })(),
                        { from: v, utmLink: C } = (0, f.f)({ contextType: x.K.Artist, contextId: h });
                    return null === h
                        ? null
                        : (0, r.jsx)(ef.$, {
                              className: u,
                              ref: t,
                              shimmer: (0, r.jsx)(eL.D, { variant: eI.X.PLAYLIST, isActive: a }),
                              maxColumnsCount: ef.D.ONE,
                              itemsCountPerColumn: 5,
                              isShimmerVisible: i,
                              isShimmerActive: a,
                              carouselClassName: s,
                              carouselItemClassName: (0, c.$)(eg().item, eg().important),
                              blockHeaderClassName: m,
                              blockHeaderTitle: l.title,
                              blockHeaderDescription: l.description,
                              blockHeaderHeadingVariant: _,
                              viewAllActionLink: l.viewAllActionLink,
                              ...p,
                              children:
                                  null == d
                                      ? void 0
                                      : d.items.map((e, t) => {
                                            var i;
                                            let { objectPosX: a, objectPosY: s } = (0, eu.$)({ index: t, count: d.items.length });
                                            return (0, r.jsx)(
                                                n.B,
                                                {
                                                    objectId: e.id,
                                                    objectType: o.DomainObjectType.Track,
                                                    objectPosX: a,
                                                    objectPosY: s,
                                                    children: (0, r.jsx)(eN.K, {
                                                        track: e,
                                                        playContextParams:
                                                            ((i = e.id),
                                                            d && h
                                                                ? {
                                                                      contextData: { type: x.K.Artist, meta: { id: h }, from: v, utmLink: C },
                                                                      queueParams: { index: t, entityId: i },
                                                                      loadContextMeta: !0,
                                                                  }
                                                                : { contextData: { type: x.K.Artist, meta: { id: '' }, from: v, utmLink: C } }),
                                                    }),
                                                },
                                                e.id,
                                            );
                                        }),
                          });
                }),
                ek = (0, l.forwardRef)((e, t) => (0, r.jsx)(ey, { forwardRef: t, ...e }));
            var eE = i(72714),
                eR = i(4465),
                ew = i(79070),
                eP = i(10079),
                eO = i(37770);
            let eD = (e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: s,
                            headerClassName: l,
                            meta: c,
                            data: d,
                            headingVariant: m,
                            className: _,
                            ...u
                        } = e,
                        p = (0, ew.L)(() =>
                            i || !d
                                ? (0, r.jsx)(eO.V, { className: s, isActive: a })
                                : (0, r.jsx)(n.B, {
                                      objectType: o.DomainObjectType.Album,
                                      objectId: String(d.album.id),
                                      objectPosX: 1,
                                      objectPosY: 1,
                                      children: (0, r.jsx)(eP.a, { className: s, album: d.album }),
                                  }),
                        );
                    return (0, r.jsxs)('section', {
                        className: _,
                        ref: t,
                        ...(0, B.OZ)(u),
                        children: [(0, r.jsx)(U.T, { className: l, title: c.title, headingVariant: m, titleLineClamp: 1 }), p],
                    });
                },
                eM = (0, l.forwardRef)((e, t) => (0, r.jsx)(eD, { forwardRef: t, ...e }));
            var eB = i(31108);
            let eV = (e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: s,
                            headerClassName: l,
                            meta: c,
                            data: d,
                            headingVariant: m,
                            className: _,
                            ...u
                        } = e,
                        p = (0, ew.L)(() =>
                            i || !d
                                ? (0, r.jsx)(eO.V, { className: s, isActive: a })
                                : (0, r.jsx)(n.B, {
                                      objectType: o.DomainObjectType.UpcomingAlbum,
                                      objectId: String(d.album.id),
                                      objectPosX: 1,
                                      objectPosY: 1,
                                      children: (0, r.jsx)(eB.M, { className: s, upcomingAlbum: d.album }),
                                  }),
                        );
                    return (0, r.jsxs)('section', {
                        className: _,
                        ref: t,
                        ...(0, B.OZ)(u),
                        children: [(0, r.jsx)(U.T, { className: l, title: c.title, headingVariant: m, titleLineClamp: 1 }), p],
                    });
                },
                eU = (0, l.forwardRef)((e, t) => (0, r.jsx)(eV, { forwardRef: t, ...e }));
            var eW = i(52309),
                ez = i(33586),
                eH = i(2520);
            let eK = (0, d.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            tracksContainerClassName: s,
                            meta: l,
                            data: c,
                            headerClassName: d,
                            headingVariant: m,
                            className: _,
                            ...u
                        } = e,
                        { from: p, utmLink: h } = (0, f.f)({ contextType: x.K.Playlist, contextId: null == c ? void 0 : c.playlist.id }),
                        v = (0, eH.i)({ playlistId: null == c ? void 0 : c.playlist.id });
                    return (0, r.jsx)(ez._, {
                        sourceContextData: v,
                        children: (0, r.jsx)(ef.$, {
                            className: _,
                            ref: t,
                            shimmer: (0, r.jsx)(eL.D, { variant: eI.X.PLAYLIST, isActive: a }),
                            maxColumnsCount: ef.D.TWO,
                            itemsCountPerColumn: 4,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            carouselClassName: s,
                            blockHeaderClassName: d,
                            blockHeaderTitle: l.title,
                            blockHeaderDescription: l.description,
                            blockHeaderHeadingVariant: m,
                            viewAllActionLink: l.viewAllActionLink,
                            ...u,
                            children:
                                null == c
                                    ? void 0
                                    : c.items.map((e, t) => {
                                          let { objectPosX: i, objectPosY: a } = (0, eu.$)({ index: t, count: c.items.length });
                                          return (0, r.jsx)(
                                              n.B,
                                              {
                                                  objectId: e.data.id,
                                                  objectType: o.DomainObjectType.Track,
                                                  objectPosX: i,
                                                  objectPosY: a,
                                                  children: (0, r.jsx)(eW.Q, {
                                                      track: e.data,
                                                      playContextParams: ((e) =>
                                                          c
                                                              ? {
                                                                    contextData: { type: x.K.Playlist, meta: { id: c.playlist.id }, from: p, utmLink: h },
                                                                    queueParams: { index: c.items.findIndex((t) => t.data.id === e), entityId: e },
                                                                    loadContextMeta: !0,
                                                                }
                                                              : { contextData: { type: x.K.Playlist, meta: { id: '' }, from: p, utmLink: h } })(e.data.id),
                                                  }),
                                              },
                                              e.data.id,
                                          );
                                      }),
                        }),
                    });
                }),
                eY = (0, l.forwardRef)((e, t) => (0, r.jsx)(eK, { forwardRef: t, ...e }));
            var eF = i(79939);
            let e$ = function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                    return e.map((e) => e.data);
                },
                eG = (e) => {
                    let { forwardRef: t, isShimmerVisible: i, isShimmerActive: a, data: s, meta: l, containerClassName: o, headerClassName: n, className: c, ...d } = e;
                    return (0, r.jsx)(eF.K, {
                        className: c,
                        ref: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        clips: e$(null == s ? void 0 : s.items),
                        title: l.title,
                        description: l.description,
                        viewAllActionLink: l.viewAllActionLink,
                        containerClassName: o,
                        headerClassName: n,
                        ...d,
                    });
                },
                eX = (0, l.forwardRef)((e, t) => (0, r.jsx)(eG, { forwardRef: t, ...e }));
            var eZ = i(47934),
                eQ = i(87504),
                eq = i.n(eQ);
            let eJ = (e) => {
                    let { title: t, description: i, viewAllActionLink: a, headerClassName: s, containerClassName: l, headingVariant: o } = e,
                        { formatMessage: n } = (0, m.A)();
                    return (0, r.jsxs)('div', {
                        className: eq().root,
                        children: [
                            (0, r.jsx)(U.T, {
                                className: s,
                                title: t,
                                description: i,
                                viewAllActionLink: a,
                                'aria-label': n({ id: 'error-messages.empty-collection-podcasts' }),
                                headingVariant: o,
                                withDescription: !!i,
                            }),
                            (0, r.jsx)('div', { className: (0, c.$)(eq().text, l), children: (0, r.jsx)(_.A, { id: 'error-messages.empty-collection-podcasts' }) }),
                        ],
                    });
                },
                e0 = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: s,
                        headerClassName: l,
                        meta: c,
                        data: d,
                        headingVariant: m,
                        className: _,
                        ...u
                    } = e;
                    return (null == d ? void 0 : d.isEmptyBlock)
                        ? (0, r.jsx)(eJ, {
                              title: c.title,
                              description: c.description,
                              viewAllActionLink: c.viewAllActionLink,
                              containerClassName: s,
                              headerClassName: l,
                              headingVariant: m,
                          })
                        : (0, r.jsx)(eZ.O, {
                              className: _,
                              ...u,
                              isShimmerVisible: i,
                              isShimmerActive: a,
                              headerClassName: l,
                              containerClassName: s,
                              title: c.title,
                              description: c.description,
                              viewAllActionLink: c.viewAllActionLink,
                              ref: t,
                              headingVariant: m,
                              children:
                                  null == d
                                      ? void 0
                                      : d.items.map((e, t) =>
                                            (0, r.jsx)(
                                                n.B,
                                                {
                                                    objectType: o.DomainObjectType.Album,
                                                    objectId: String(e.id),
                                                    objectPosX: t + 1,
                                                    objectPosY: 1,
                                                    children: (0, r.jsx)(eP.a, { album: e, contentLinesCount: 3 }),
                                                },
                                                e.id,
                                            ),
                                        ),
                          });
                },
                e1 = (0, l.forwardRef)((e, t) => (0, r.jsx)(e0, { forwardRef: t, ...e }));
            var e8 = i(42078),
                e2 = i(98225),
                e3 = i(35962),
                e9 = i(87366),
                e4 = i(76099),
                e5 = i(97639),
                e7 = i.n(e5),
                e6 = i(63500),
                te = i(55659),
                tt = i.n(te);
            let ti = (e) => {
                    let { tab: t, areBothTabsEmpty: i } = e,
                        a = (0, l.useMemo)(() => {
                            switch (t) {
                                case e6.n.ALBUM:
                                    return (0, r.jsx)(_.A, { id: 'error-messages.empty-collection-albums' });
                                case e6.n.PRESAVED_ALBUM:
                                    return (0, r.jsx)(_.A, { id: 'error-messages.empty-collection-upcoming-albums-title' });
                            }
                        }, [t]);
                    return (0, r.jsx)('div', { className: (0, c.$)(tt().root, { [tt().root_oneEmptyTab]: !i, [tt().root_twoEmptyTabs]: i }), children: a });
                },
                ta = (0, d.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: s,
                            headerClassName: d,
                            meta: m,
                            data: _,
                            headingVariant: u,
                            className: p,
                            ...h
                        } = e,
                        v = (0, l.useId)(),
                        x = (0, l.useRef)(null),
                        C = (0, l.useId)(),
                        A = ''.concat(v, ' ').concat(v, '-description'),
                        b = (0, e2.zb)((null == _ ? void 0 : _.activeIndexTab) || 0),
                        j = (0, l.useMemo)(() => {
                            var e;
                            return (null == _ || null == (e = _.tabs[b.value]) ? void 0 : e.items.length) === 0;
                        }, [null == _ ? void 0 : _.tabs, b.value]),
                        T = (0, l.useCallback)(
                            (e) =>
                                e.isEmptyTab
                                    ? (0, r.jsxs)(r.Fragment, {
                                          children: [
                                              !(null == _ ? void 0 : _.areBothTabsEmpty) &&
                                                  (0, r.jsx)(V.F, {
                                                      className: (0, c.$)(e7().carouselEmpty, s),
                                                      itemClassName: (0, c.$)(e7().item, e7().important),
                                                      tabIndex: -1,
                                                      children: (0, e3.k)({ isActive: !1, withInfo: !0, linesCount: 4 }),
                                                  }),
                                              (0, r.jsx)(ti, { tab: e.type, areBothTabsEmpty: null == _ ? void 0 : _.areBothTabsEmpty }),
                                          ],
                                      })
                                    : (0, r.jsx)(V.F, {
                                          ref: x,
                                          itemClassName: (0, c.$)(e7().item, e7().important),
                                          className: s,
                                          'aria-labelledby': A,
                                          children: e.items.map((e, t) => {
                                              switch (e.type) {
                                                  case e8._.ALBUM_ITEM:
                                                      return (0, r.jsx)(
                                                          n.B,
                                                          {
                                                              objectType: o.DomainObjectType.Album,
                                                              objectId: String(e.data.id),
                                                              objectPosX: t + 1,
                                                              objectPosY: 1,
                                                              children: (0, r.jsx)(eP.a, { contentLinesCount: 4, album: e.data }),
                                                          },
                                                          e.data.id,
                                                      );
                                                  case e8._.PRESAVED_ALBUM_ITEM:
                                                      return (0, r.jsx)(
                                                          n.B,
                                                          {
                                                              objectType: o.DomainObjectType.UpcomingAlbum,
                                                              objectId: String(e.data.id),
                                                              objectPosX: t + 1,
                                                              objectPosY: 1,
                                                              children: (0, r.jsx)(eB.M, { contentLinesCount: 4, upcomingAlbum: e.data }),
                                                          },
                                                          e.data.id,
                                                      );
                                              }
                                          }),
                                      }),
                            [A, s, null == _ ? void 0 : _.areBothTabsEmpty],
                        ),
                        N = (0, l.useMemo)(
                            () =>
                                i
                                    ? (0, r.jsx)(V.F, {
                                          ref: x,
                                          itemClassName: (0, c.$)(e7().item, e7().important),
                                          className: s,
                                          'aria-labelledby': A,
                                          children: (0, e3.k)({ isActive: a, withInfo: !0, linesCount: 4 }),
                                      })
                                    : null == _
                                      ? void 0
                                      : _.tabs.map((e, t) =>
                                            (0, r.jsx)(e2.Kp, { name: t, value: b.value, elementId: C, className: e7().tabPanel, children: T(e) }, e.id),
                                        ),
                            [i, null == _ ? void 0 : _.tabs, s, A, a, b.value, C, T],
                        );
                    return (0, r.jsxs)('section', {
                        className: (0, c.$)(e7().root, p, { [e7().root_withControls]: !j }),
                        ref: t,
                        ...(0, B.OZ)(h),
                        children: [
                            (0, r.jsx)(n.B, {
                                objectType: o.DomainObjectType.Shortcut,
                                objectId: String(m.viewAllActionLink),
                                objectPosX: 1,
                                objectPosY: 1,
                                children: (0, r.jsx)(U.T, {
                                    className: (0, c.$)(d, e7().header, e7().important),
                                    title: m.title,
                                    description: m.description,
                                    labeledForId: v,
                                    viewAllActionLink: m.viewAllActionLink,
                                    controls: (0, r.jsx)(W.X, { className: e7().controls, carouselRef: x }),
                                    headingVariant: u,
                                    withDescription: !!m.description,
                                }),
                            }),
                            (0, r.jsx)(e4.wI, {
                                className: (0, c.$)(s, e7().tabCarousel, e7().important),
                                isShimmerVisible: i,
                                elementId: C,
                                shimmer: (0, r.jsx)(e4.zr, { isActive: a, className: (0, c.$)(s, e7().tabCarousel, e7().important) }),
                                'aria-labelledby': v,
                                ...b,
                                children:
                                    null == _
                                        ? void 0
                                        : _.tabs.map((e, t) =>
                                              (0, r.jsx)(e9.o, { value: t, 'aria-label': e.title, title: e.title, className: (0, c.$)(e7().tab, e7().important) }, e.id),
                                          ),
                            }),
                            N,
                        ],
                    });
                }),
                ts = (0, l.forwardRef)((e, t) => (0, r.jsx)(ta, { forwardRef: t, ...e }));
            var tr = i(21256),
                tl = i(39238),
                to = i.n(tl);
            let tn = (e) => {
                    let { title: t, description: i, viewAllActionLink: a, headerClassName: s, containerClassName: l } = e,
                        { formatMessage: o } = (0, m.A)();
                    return (0, r.jsxs)('div', {
                        className: to().root,
                        children: [
                            (0, r.jsx)(U.T, {
                                className: s,
                                title: t,
                                description: i,
                                viewAllActionLink: a,
                                'aria-label': o({ id: 'error-messages.empty-collection-artists-title' }),
                                withDescription: !!i,
                            }),
                            (0, r.jsx)('div', { className: (0, c.$)(to().text, l), children: (0, r.jsx)(_.A, { id: 'error-messages.empty-collection-artists-title' }) }),
                        ],
                    });
                },
                tc = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: s,
                        headerClassName: l,
                        className: c,
                        meta: d,
                        data: m,
                        headingVariant: _,
                        ...u
                    } = e;
                    return (null == m ? void 0 : m.isEmptyBlock)
                        ? (0, r.jsx)(tn, {
                              title: d.title,
                              description: d.description,
                              viewAllActionLink: d.viewAllActionLink,
                              containerClassName: s,
                              headerClassName: l,
                          })
                        : (0, r.jsx)(eZ.O, {
                              ...u,
                              className: c,
                              isShimmerVisible: i,
                              isShimmerActive: a,
                              isShimmerCentered: !0,
                              isShimmerRounded: !0,
                              containerClassName: s,
                              headerClassName: l,
                              title: d.title,
                              description: d.description,
                              viewAllActionLink: d.viewAllActionLink,
                              ref: t,
                              headingVariant: _,
                              children:
                                  null == m
                                      ? void 0
                                      : m.items.map((e, t) =>
                                            (0, r.jsx)(
                                                n.B,
                                                {
                                                    objectType: o.DomainObjectType.Artist,
                                                    objectId: e.id,
                                                    objectPosX: t + 1,
                                                    objectPosY: 1,
                                                    children: (0, r.jsx)(tr.a, { artist: e, contentLinesCount: 3 }),
                                                },
                                                e.id,
                                            ),
                                        ),
                          });
                },
                td = (0, l.forwardRef)((e, t) => (0, r.jsx)(tc, { forwardRef: t, ...e }));
            var tm = i(78275),
                t_ = i(90688),
                tu = i(55211),
                tp = i(64284),
                th = i(98427),
                tv = i(47964),
                tx = i(52726),
                tC = i(8990),
                tA = i(39267),
                tb = i(28896),
                tj = i.n(tb);
            let tT = (e) => {
                    var t;
                    let { item: i } = e,
                        a = (0, A.c)((e) => {
                            (0, Z.P)(e, tj().ripple);
                        });
                    return (0, r.jsxs)(w.N, {
                        href: i.data.viewAllActionLink,
                        className: (0, c.$)(tj().item, tj().menuItem),
                        onClick: a,
                        children: [
                            (0, r.jsx)(t_._V, {
                                src: null == (t = i.data.cover) ? void 0 : t.uri,
                                className: tj().cover,
                                fit: 'cover',
                                withAvatarReplace: !0,
                                'aria-hidden': !0,
                            }),
                            (0, r.jsx)(j.HL, { className: tj().text, variant: 'div', type: 'entity', size: 'm', weight: 'medium', lineClamp: 2, children: i.data.title }),
                        ],
                    });
                },
                tN = (0, d.PA)((e) => {
                    let { item: t, artistId: i } = e,
                        [a, s] = (0, l.useState)(!1),
                        { state: o, setState: n } = (0, tm.e)(!1),
                        c = (0, I.P)(),
                        { freeAccess: d } = (0, k.g)(),
                        m = (0, h.g)(),
                        _ = ''.concat(tp.U.ARTIST, '-').concat(i),
                        {
                            isPlaying: u,
                            togglePlay: p,
                            isCurrent: v,
                        } = (0, tv.B)({ seeds: t.data.seeds, pageIdForFrom: th.b.RADIO, blockIdForFrom: _, parentContextId: i }),
                        x = (0, A.c)(async () => {
                            if (d.isVibeStartRestricted) return void n(!0);
                            let e = p();
                            return (u || m(), e);
                        }),
                        C = (0, A.c)(() => {
                            c() ||
                                (s(!0),
                                x().finally(() => {
                                    s(!1);
                                }));
                        }),
                        b = (0, A.c)((e) => {
                            ((0, Z.P)(e, tj().ripple), C());
                        }),
                        T = (0, ew.L)(() => {
                            var e;
                            return t.data.shouldShowAgent && t.data.agent
                                ? (0, r.jsx)(tu.n, { agent: t.data.agent, isCurrent: v, isPlaying: u, onPlayButtonClick: C, playButtonIconSize: 'm' })
                                : (0, r.jsx)(tA.q, {
                                      isCurrent: v,
                                      isPlaying: u,
                                      isAvailable: !0,
                                      isPlayButtonLoading: a,
                                      onPlayButtonClick: C,
                                      title: t.data.title,
                                      entityCoverStyle: { backgroundColor: null == (e = t.data.agent) ? void 0 : e.cover.color },
                                      coverUri: 'avatars.mds.yandex.net/get-music-misc/2419084/img.64426eadaa320f4f1b4b633a/%%',
                                      radius: 'round',
                                      withLoadingIndicator: !1,
                                      playButtonIconSize: 'm',
                                  });
                        }),
                        N = (0, l.useCallback)(
                            () =>
                                (0, r.jsxs)(tC.C, {
                                    className: tj().item,
                                    onClick: b,
                                    children: [
                                        T,
                                        (0, r.jsx)(j.HL, {
                                            className: tj().text,
                                            variant: 'div',
                                            type: 'entity',
                                            size: 'm',
                                            weight: 'medium',
                                            lineClamp: 2,
                                            children: t.data.title,
                                        }),
                                    ],
                                }),
                            [b, T, t.data.title],
                        );
                    return (0, r.jsx)(tx.S, {
                        isEnabled: d.isVibeStartRestricted,
                        isOpened: o,
                        onOpenChange: n,
                        placement: 'right',
                        textVariant: 'vibe',
                        vibeTextVariant: t.data.stationType,
                        renderChildren: N,
                    });
                }),
                tI = (e) => {
                    let { items: t, className: i, artistId: a } = e;
                    return (0, r.jsx)('div', {
                        className: (0, c.$)(tj().root, i),
                        children: t.map((e, t) => {
                            switch (e.type) {
                                case e8._.MENU_ITEM:
                                    return (0, r.jsx)(tT, { item: e }, e.key);
                                case e8._.WAVE_AGENT_ITEM:
                                    return (0, r.jsx)(tN, { item: e, artistId: a }, t);
                                default:
                                    return null;
                            }
                        }),
                    });
                };
            var tf = i(19994),
                tL = i(38754),
                tS = i.n(tL);
            let tg = (e) => {
                    let { isActive: t, itemClassName: i, actionItemClassName: a } = e;
                    return (0, r.jsxs)('div', {
                        className: tS().root,
                        children: [
                            (0, r.jsx)(eO.V, { isActive: t, className: i, round: !0, centered: !0 }),
                            (0, r.jsxs)('div', {
                                className: (0, c.$)(tS().actionItems, a),
                                children: [
                                    (0, r.jsxs)('div', {
                                        className: tS().actionItem,
                                        children: [
                                            (0, r.jsx)(tf.W, { isActive: t, className: tS().actionCover, radius: 's' }),
                                            (0, r.jsxs)('div', {
                                                className: tS().actionTextContainer,
                                                children: [
                                                    (0, r.jsx)(tf.W, { isActive: t, className: (0, c.$)(tS().actionText, tS().actionText_title), radius: 's' }),
                                                    (0, r.jsx)(tf.W, { isActive: t, className: tS().actionText, radius: 's' }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, r.jsxs)('div', {
                                        className: tS().actionItem,
                                        children: [
                                            (0, r.jsx)(tf.W, { isActive: t, className: tS().actionCover, radius: 'round' }),
                                            (0, r.jsxs)('div', {
                                                className: tS().actionTextContainer,
                                                children: [
                                                    (0, r.jsx)(tf.W, { isActive: t, className: (0, c.$)(tS().actionText, tS().actionText_title), radius: 's' }),
                                                    (0, r.jsx)(tf.W, { isActive: t, className: tS().actionText, radius: 's' }),
                                                ],
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    });
                },
                ty = function () {
                    var e;
                    let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    return Array.from({ length: null != (e = t.countWeb) ? e : 5 }, (e, i) => (0, r.jsx)(tg, { ...t }, i));
                };
            var tk = i(1249),
                tE = i.n(tk);
            let tR = (e) => {
                    var t;
                    let {
                            forwardRef: i,
                            isShimmerVisible: a,
                            isShimmerActive: s,
                            containerClassName: d,
                            headerClassName: _,
                            className: u,
                            meta: p,
                            data: h,
                            headingVariant: v,
                            ...x
                        } = e,
                        { formatMessage: C } = (0, m.A)(),
                        A = (0, l.useRef)(null);
                    return (0, r.jsxs)('section', {
                        ref: i,
                        className: (0, c.$)(tE().root, u),
                        ...(0, B.OZ)(x),
                        children: [
                            (0, r.jsx)(U.T, {
                                className: _,
                                title: p.title,
                                description: p.description,
                                viewAllActionLink: p.viewAllActionLink,
                                headingVariant: v,
                                controls: (0, r.jsx)(W.X, { className: tE().controls, carouselRef: A }),
                            }),
                            (0, r.jsx)(V.F, {
                                className: d,
                                ref: A,
                                children: a
                                    ? ty({
                                          isActive: s,
                                          itemClassName: (0, c.$)(tE().item, tE().important),
                                          actionItemClassName: (0, c.$)(tE().actionItem, tE().important),
                                          countWeb: null == (t = p.source) ? void 0 : t.countWeb,
                                      })
                                    : null == h
                                      ? void 0
                                      : h.artists.map((e, t) =>
                                            (0, r.jsx)(
                                                n.B,
                                                {
                                                    objectType: o.DomainObjectType.Artist,
                                                    objectId: e.artist.id,
                                                    objectPosX: t + 1,
                                                    objectPosY: 1,
                                                    children: (0, r.jsxs)('div', {
                                                        className: tE().itemContainer,
                                                        'aria-label': C({ id: 'entity-names.artist-name' }, { artistName: e.artist.name }),
                                                        children: [
                                                            (0, r.jsx)(tr.a, { className: (0, c.$)(tE().item, tE().important), artist: e.artist, contentLinesCount: 2 }),
                                                            (0, r.jsx)(tI, {
                                                                className: (0, c.$)(tE().actionItem, tE().important),
                                                                items: e.items,
                                                                artistId: e.artist.id,
                                                            }),
                                                        ],
                                                    }),
                                                },
                                                e.artist.id,
                                            ),
                                        ),
                            }),
                        ],
                    });
                },
                tw = (0, l.forwardRef)((e, t) => (0, r.jsx)(tR, { forwardRef: t, ...e }));
            var tP = i(13317),
                tO = i.n(tP);
            let tD = (e) => {
                    let { title: t, description: i, viewAllActionLink: a, headerClassName: s, containerClassName: l, headingVariant: o } = e,
                        { formatMessage: n } = (0, m.A)();
                    return (0, r.jsxs)('div', {
                        className: tO().root,
                        'data-test-id': v.e8.landing.COLLECTION_CLIPS,
                        children: [
                            (0, r.jsx)(U.T, {
                                className: s,
                                title: t,
                                description: i,
                                viewAllActionLink: a,
                                'aria-label': n({ id: 'error-messages.empty-collection-clips-title' }),
                                headingVariant: o,
                                withDescription: !!i,
                            }),
                            (0, r.jsx)(j.HL, {
                                className: (0, c.$)(tO().text, l),
                                variant: 'div',
                                size: 'l',
                                weight: 'normal',
                                'data-test-id': v.e8.landing.COLLECTION_CLIPS_BLOCK_LIKED_EMPTY_BLOCK_TITLE,
                                children: (0, r.jsx)(_.A, { id: 'error-messages.empty-collection-clips-title' }),
                            }),
                        ],
                    });
                },
                tM = (e) => {
                    let { forwardRef: t, containerClassName: i, headerClassName: a, meta: s, data: l, headingVariant: o, ...n } = e;
                    return (null == l ? void 0 : l.isEmptyBlock)
                        ? (0, r.jsx)(tD, {
                              title: s.title,
                              description: s.description,
                              viewAllActionLink: s.viewAllActionLink,
                              containerClassName: i,
                              headerClassName: a,
                              headingVariant: o,
                          })
                        : (0, r.jsx)(eX, { ref: t, meta: s, data: l, containerClassName: i, headerClassName: a, headingVariant: o, ...n });
                },
                tB = (0, l.forwardRef)((e, t) => (0, r.jsx)(tM, { forwardRef: t, ...e }));
            var tV = i(41911),
                tU = i(89643);
            let tW = (0, d.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: s,
                            headerClassName: c,
                            meta: d,
                            data: m,
                            headingVariant: _,
                            className: u,
                            ...p
                        } = e,
                        h = (0, l.useMemo)(() => {
                            let e =
                                null == m
                                    ? void 0
                                    : m.items.map((e, t) =>
                                          (0, r.jsx)(
                                              n.B,
                                              {
                                                  objectType: o.DomainObjectType.Playlist,
                                                  objectId: e.id,
                                                  objectPosX: t + 1,
                                                  objectPosY: 1,
                                                  children: (0, r.jsx)(tV.B, { playlist: e, contentLinesCount: 3 }),
                                              },
                                              e.key,
                                          ),
                                      );
                            return (null == e || e.unshift((0, r.jsx)(tU.B, {}, 'create-playlist-card')), e);
                        }, [null == m ? void 0 : m.items]);
                    return (0, r.jsx)(eZ.O, {
                        className: u,
                        ...p,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: s,
                        headerClassName: c,
                        title: d.title,
                        description: d.description,
                        viewAllActionLink: d.viewAllActionLink,
                        ref: t,
                        headingVariant: _,
                        children: h,
                    });
                }),
                tz = (0, l.forwardRef)((e, t) => (0, r.jsx)(tW, { forwardRef: t, ...e }));
            var tH = i(11510);
            let tK = (0, d.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            tracksContainerClassName: l,
                            headerClassName: c,
                            className: d,
                            meta: _,
                            data: u,
                            headingVariant: p,
                            onRefetch: h,
                            ...C
                        } = e,
                        { from: A } = (0, f.f)(),
                        { formatMessage: b } = (0, m.A)();
                    (0, tH.L)(h);
                    let j = Array.isArray(null == u ? void 0 : u.rawTracks)
                        ? b({ id: 'entity-names.number-of-tracks' }, { counter: null == u ? void 0 : u.rawTracks.length })
                        : _.description;
                    return (0, r.jsx)(ef.$, {
                        className: d,
                        shimmer: (0, r.jsx)(eL.D, { variant: eI.X.PLAYLIST, isActive: a }),
                        'data-test-id': v.e8.landing.COLLECTION_DOWNLOADED_TRACKS,
                        maxColumnsCount: ef.D.TWO,
                        itemsCountPerColumn: 4,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        blockHeaderClassName: c,
                        carouselClassName: l,
                        blockHeaderTitle: _.title,
                        viewAllActionLink: _.viewAllActionLink,
                        blockHeaderDescription: j,
                        ref: t,
                        blockHeaderHeadingVariant: p,
                        withBlockHeaderDescription: !0,
                        ...C,
                        children:
                            null == u
                                ? void 0
                                : u.items.map((e, t) => {
                                      let i,
                                          { objectPosX: a, objectPosY: l } = (0, eu.$)({ index: t, count: u.items.length });
                                      return (0, r.jsx)(
                                          n.B,
                                          {
                                              objectType: o.DomainObjectType.Track,
                                              objectId: e.id,
                                              objectPosX: a,
                                              objectPosY: l,
                                              children: (0, r.jsx)(eN.K, {
                                                  track: e,
                                                  playContextParams:
                                                      ((i = e.id),
                                                      {
                                                          contextData: { type: x.K.Various, meta: { id: s.t.COLLECTION_DOWNLOADED_TRACKS }, from: A },
                                                          entitiesData: null == u ? void 0 : u.entitiesData,
                                                          queueParams: { index: t, entityId: i },
                                                          loadContextMeta: !1,
                                                      }),
                                              }),
                                          },
                                          e.id,
                                      );
                                  }),
                    });
                }),
                tY = (0, l.forwardRef)((e, t) => (0, r.jsx)(tK, { forwardRef: t, ...e }));
            var tF = i(63766);
            let t$ = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: s,
                        headerClassName: l,
                        meta: c,
                        data: d,
                        headingVariant: m,
                        className: _,
                        ...u
                    } = e;
                    return (0, r.jsx)(eZ.O, {
                        className: _,
                        ...u,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: s,
                        headerClassName: l,
                        title: c.title,
                        description: c.description,
                        viewAllActionLink: c.viewAllActionLink,
                        ref: t,
                        headingVariant: m,
                        children:
                            null == d
                                ? void 0
                                : d.items.map((e, t) => {
                                      switch (e.type) {
                                          case e8._.TRACK_ITEM:
                                              return (0, r.jsx)(
                                                  n.B,
                                                  {
                                                      objectType: o.DomainObjectType.Track,
                                                      objectId: String(e.data.id),
                                                      objectPosX: t + 1,
                                                      objectPosY: 1,
                                                      children: (0, r.jsx)(tF.w, { track: e.data, contentLinesCount: 3 }, e.data.getKey('track')),
                                                  },
                                                  e.data.id,
                                              );
                                          case e8._.LIKED_PLAYLIST_ITEM:
                                              return (0, r.jsx)(
                                                  n.B,
                                                  {
                                                      objectType: o.DomainObjectType.Playlist,
                                                      objectId: e.data.id,
                                                      objectPosX: t + 1,
                                                      objectPosY: 1,
                                                      children: (0, r.jsx)(tV.B, { playlist: e.data, contentLinesCount: 3 }, e.data.getKey('playlist')),
                                                  },
                                                  e.data.key,
                                              );
                                          case e8._.NON_MUSIC_ALBUM_ITEM:
                                              return (0, r.jsx)(
                                                  n.B,
                                                  {
                                                      objectType: o.DomainObjectType.Album,
                                                      objectId: String(e.data.id),
                                                      objectPosX: t + 1,
                                                      objectPosY: 1,
                                                      children: (0, r.jsx)(eP.a, { album: e.data, contentLinesCount: 3 }, e.data.getKey('album')),
                                                  },
                                                  e.data.id,
                                              );
                                      }
                                  }),
                    });
                },
                tG = (0, l.forwardRef)((e, t) => (0, r.jsx)(t$, { forwardRef: t, ...e })),
                tX = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: s,
                        headerClassName: l,
                        meta: c,
                        data: d,
                        headingVariant: m,
                        className: _,
                        ...u
                    } = e;
                    return (0, r.jsx)(eZ.O, {
                        className: _,
                        ...u,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        headerClassName: l,
                        containerClassName: s,
                        title: c.title,
                        description: c.description,
                        viewAllActionLink: c.viewAllActionLink,
                        ref: t,
                        headingVariant: m,
                        children:
                            null == d
                                ? void 0
                                : d.items.map((e, t) =>
                                      (0, r.jsx)(
                                          n.B,
                                          {
                                              objectType: o.DomainObjectType.Playlist,
                                              objectId: e.id,
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, r.jsx)(tV.B, { playlist: e, contentLinesCount: 3 }),
                                          },
                                          e.key,
                                      ),
                                  ),
                    });
                },
                tZ = (0, l.forwardRef)((e, t) => (0, r.jsx)(tX, { forwardRef: t, ...e }));
            var tQ = i(12946),
                tq = i(34007),
                tJ = i.n(tq),
                t0 = i(86797),
                t1 = i.n(t0);
            let t8 = (e) => {
                    let { className: t } = e;
                    return (0, r.jsx)('div', {
                        className: (0, c.$)(t1().root, t),
                        'data-test-id': v.e8.landing.COLLECTION_PLAYLISTS_BLOCK_LIKED_EMPTY_BLOCK_TEXT,
                        children: (0, r.jsx)(_.A, { id: 'error-messages.empty-collection-liked-playlists' }),
                    });
                },
                t2 = (0, d.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: s,
                            headerClassName: d,
                            meta: m,
                            data: _,
                            headingVariant: u,
                            className: p,
                            ...h
                        } = e,
                        v = (0, l.useId)(),
                        x = (0, l.useRef)(null),
                        C = (0, l.useId)(),
                        A = ''.concat(v, ' ').concat(v, '-description'),
                        b = (0, e2.zb)((null == _ ? void 0 : _.activeIndexTab) || 0),
                        j = (0, l.useMemo)(() => {
                            var e, t;
                            return (
                                (null == _ || null == (e = _.tabs[b.value]) ? void 0 : e.type) !== tQ.l.PLAYLIST_CREATED_TAB &&
                                (null == _ || null == (t = _.tabs[b.value]) ? void 0 : t.items.length) === 0
                            );
                        }, [null == _ ? void 0 : _.tabs, b.value]),
                        T = (0, l.useCallback)(
                            (e) => {
                                if (e.isEmptyTab && e.type !== tQ.l.PLAYLIST_CREATED_TAB)
                                    return (0, r.jsxs)(r.Fragment, {
                                        children: [
                                            (0, r.jsx)(V.F, {
                                                className: (0, c.$)(tJ().carouselEmpty, s),
                                                itemClassName: (0, c.$)(tJ().item, tJ().important),
                                                tabIndex: -1,
                                                children: (0, e3.k)({ isActive: !1, withInfo: !0, linesCount: 4 }),
                                            }),
                                            (0, r.jsx)(t8, {}),
                                        ],
                                    });
                                let t = e.items.map((e, t) =>
                                    (0, r.jsx)(
                                        n.B,
                                        {
                                            objectType: o.DomainObjectType.Playlist,
                                            objectId: String(e.id),
                                            objectPosX: t + 1,
                                            objectPosY: 1,
                                            children: (0, r.jsx)(tV.B, { contentLinesCount: 4, playlist: e }),
                                        },
                                        e.id,
                                    ),
                                );
                                return (
                                    e.type === tQ.l.PLAYLIST_CREATED_TAB && t.unshift((0, r.jsx)(tU.B, { className: tJ().createPlaylistCard }, 'create-playlist-card')),
                                    (0, r.jsx)(V.F, { ref: x, itemClassName: (0, c.$)(tJ().item, tJ().important), className: s, 'aria-labelledby': A, children: t })
                                );
                            },
                            [A, s],
                        ),
                        N = (0, l.useMemo)(
                            () =>
                                i
                                    ? (0, r.jsx)(V.F, {
                                          ref: x,
                                          itemClassName: (0, c.$)(tJ().item, tJ().important),
                                          className: s,
                                          'aria-labelledby': A,
                                          children: (0, e3.k)({ isActive: a, withInfo: !0, linesCount: 4 }),
                                      })
                                    : null == _
                                      ? void 0
                                      : _.tabs.map((e, t) =>
                                            (0, r.jsx)(e2.Kp, { name: t, value: b.value, elementId: C, className: tJ().tabPanel, children: T(e) }, e.id),
                                        ),
                            [i, null == _ ? void 0 : _.tabs, s, A, a, b.value, C, T],
                        );
                    return (0, r.jsxs)('section', {
                        className: (0, c.$)(tJ().root, p, { [tJ().root_withControls]: !j }),
                        ref: t,
                        ...(0, B.OZ)(h),
                        children: [
                            (0, r.jsx)(n.B, {
                                objectType: o.DomainObjectType.Shortcut,
                                objectId: String(m.viewAllActionLink),
                                objectPosX: 1,
                                objectPosY: 1,
                                children: (0, r.jsx)(U.T, {
                                    className: (0, c.$)(d, tJ().header, tJ().important),
                                    title: m.title,
                                    description: m.description,
                                    labeledForId: v,
                                    viewAllActionLink: m.viewAllActionLink,
                                    controls: (0, r.jsx)(W.X, { className: tJ().controls, carouselRef: x }),
                                    headingVariant: u,
                                    withDescription: !!m.description,
                                }),
                            }),
                            (0, r.jsx)(e4.wI, {
                                isShimmerVisible: i,
                                className: (0, c.$)(s, tJ().tabCarousel, tJ().important),
                                elementId: C,
                                shimmer: (0, r.jsx)(e4.zr, { isActive: a, className: (0, c.$)(s, tJ().tabCarousel, tJ().important) }),
                                'aria-labelledby': v,
                                ...b,
                                children:
                                    null == _
                                        ? void 0
                                        : _.tabs.map((e, t) =>
                                              (0, r.jsx)(e9.o, { value: t, 'aria-label': e.title, title: e.title, className: (0, c.$)(tJ().tab, tJ().important) }, e.id),
                                          ),
                            }),
                            N,
                        ],
                    });
                }),
                t3 = (0, l.forwardRef)((e, t) => (0, r.jsx)(t2, { forwardRef: t, ...e }));
            var t9 = i(13607),
                t4 = i(52300),
                t5 = i(19981),
                t7 = i(81602),
                t6 = i.n(t7);
            let ie = { [t9._.UP]: 'chartUp', [t9._.DOWN]: 'chartDown', [t9._.SAME]: 'chartSame', [t9._.NEW]: 'chartNew' },
                it = (0, d.PA)((e) => {
                    let { artist: t, position: i, progress: a, listenTimeSeconds: s, className: l } = e,
                        { formatMessage: o } = (0, m.A)(),
                        n = (0, t5.U)(s, o),
                        d = a ? ie[a] : null,
                        _ = d
                            ? (0, r.jsx)(t4.I, { variant: d, size: 'xxs', className: (0, c.$)(t6().progressIcon, t6()['progressIcon_'.concat(a)]), 'aria-hidden': !0 })
                            : null,
                        u = (0, ew.L)(() =>
                            void 0 !== i
                                ? (0, r.jsxs)('div', {
                                      className: t6().positionIndicator,
                                      children: [
                                          (0, r.jsx)(j.HL, { variant: 'span', type: 'entity', size: 'm', weight: 'bold', children: i }),
                                          1 === i && (0, r.jsx)(t4.I, { variant: 'crown', size: 'xxs', className: t6().crownIcon, 'aria-hidden': 'true' }),
                                          1 !== i && _,
                                      ],
                                  })
                                : void 0,
                        ),
                        p = (0, ew.L)(() => (0, r.jsx)(j.HL, { variant: 'div', type: 'controls', size: 's', weight: 'medium', className: t6().listenTime, children: n }));
                    return (0, r.jsx)(tr.a, { artist: t, className: l, topTitleElement: u, bottomTitleElement: p, contentLinesCount: 3 });
                }),
                ii = (0, d.PA)((e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: s,
                        headerClassName: l,
                        className: c,
                        meta: d,
                        data: m,
                        headingVariant: _,
                        ...u
                    } = e;
                    return i || (null == m ? void 0 : m.items.length)
                        ? (0, r.jsx)(eZ.O, {
                              ...u,
                              className: c,
                              isShimmerVisible: i,
                              isShimmerActive: a,
                              isShimmerCentered: !0,
                              isShimmerRounded: !0,
                              containerClassName: s,
                              headerClassName: l,
                              title: d.title,
                              description: d.description,
                              viewAllActionLink: d.viewAllActionLink,
                              ref: t,
                              headingVariant: _,
                              children:
                                  null == m
                                      ? void 0
                                      : m.items.map((e, t) => {
                                            var i, a;
                                            return (0, r.jsx)(
                                                n.B,
                                                {
                                                    objectType: o.DomainObjectType.Artist,
                                                    objectId: e.artist.id,
                                                    objectPosX: t + 1,
                                                    objectPosY: 1,
                                                    children: (0, r.jsx)(it, {
                                                        artist: e.artist,
                                                        position: null == (i = e.top) ? void 0 : i.position,
                                                        progress: null == (a = e.top) ? void 0 : a.progress,
                                                        listenTimeSeconds: e.listenTimeSeconds,
                                                    }),
                                                },
                                                e.artist.id,
                                            );
                                        }),
                          })
                        : (0, r.jsx)(tn, {
                              title: d.title,
                              description: d.description,
                              viewAllActionLink: d.viewAllActionLink,
                              containerClassName: s,
                              headerClassName: l,
                          });
                }),
                ia = (0, l.forwardRef)((e, t) => (0, r.jsx)(ii, { forwardRef: t, ...e }));
            var is = i(58096),
                ir = i(84200),
                il = i(64555),
                io = i.n(il);
            let ic = (0, d.PA)((e) => {
                    var t;
                    let { containerClassName: i, meta: a, data: s, forwardRef: o, isShimmerVisible: n, isShimmerActive: d, headingVariant: m = 'h2', ...u } = e,
                        {
                            settings: { isMobile: p },
                            freeAccess: v,
                        } = (0, k.g)(),
                        { screen: x } = (0, is.j)(),
                        C = null == x ? void 0 : x.pageIdForFrom,
                        { block: A } = (0, is.j)(),
                        [b, T] = (0, l.useState)(!1),
                        { isPlaying: N, togglePlay: I } = (0, tv.B)({
                            seeds: null != (t = null == s ? void 0 : s.vibe.seeds) ? t : [],
                            pageIdForFrom: C,
                            blockIdForFrom: null == A ? void 0 : A.blockIdForFrom,
                        }),
                        f = (0, h.g)(),
                        L = (0, l.useCallback)(() => {
                            !v.isVibeStartRestricted && (I(), N || f());
                        }, [v.isVibeStartRestricted, I, N, f]),
                        S = (0, l.useCallback)(
                            () =>
                                (0, r.jsx)(P.D, {
                                    withRipple: !0,
                                    buttonVariant: 'default',
                                    radius: 'xxxl',
                                    size: 's',
                                    color: 'primary',
                                    iconSize: 'xxs',
                                    isPlaying: N,
                                    onClick: L,
                                    className: io().playButton,
                                    children: (0, r.jsx)(_.A, { id: 'player-actions.listen' }),
                                }),
                            [L, N],
                        ),
                        g = (0, ew.L)(() =>
                            (0, r.jsx)(tx.S, {
                                isEnabled: v.isVibeStartRestricted,
                                isOpened: b,
                                onOpenChange: T,
                                placement: 'top',
                                textVariant: 'vibe',
                                vibeTextVariant: null == s ? void 0 : s.vibe.stationType,
                                renderChildren: S,
                            }),
                        ),
                        y = (0, ew.L)(() =>
                            n || !s
                                ? (0, r.jsxs)('div', {
                                      className: io().root,
                                      children: [
                                          (0, r.jsxs)('div', {
                                              className: io().shimmerContainer,
                                              children: [
                                                  (0, r.jsx)(tf.W, { isActive: d, radius: 'xs', className: (0, c.$)(io().coverShimmer, io().item, io().important) }),
                                                  p && (0, r.jsx)(tf.W, { radius: 'l', isActive: d, width: 150, height: 24 }),
                                              ],
                                          }),
                                          !p &&
                                              (0, r.jsxs)('div', {
                                                  className: io().container,
                                                  children: [
                                                      (0, r.jsx)(tf.W, { radius: 'l', isActive: d, width: 300, height: 32 }),
                                                      (0, r.jsx)(tf.W, { radius: 'xxxl', isActive: d, width: 124, height: 48 }),
                                                  ],
                                              }),
                                      ],
                                  })
                                : (0, r.jsxs)('div', {
                                      className: io().root,
                                      children: [
                                          (0, r.jsx)(ir.y, {
                                              vibe: s.vibe,
                                              shouldShowPlayButton: !1,
                                              className: (0, c.$)(io().item, io().important),
                                              shouldShowAdditionals: p,
                                              additionalsLinesCount: 1,
                                          }),
                                          !p &&
                                              (0, r.jsxs)('div', {
                                                  className: io().container,
                                                  children: [
                                                      (0, r.jsx)(j.DZ, {
                                                          weight: 'bold',
                                                          size: 'm',
                                                          className: io().text,
                                                          lineClamp: 2,
                                                          variant: m,
                                                          children: null == s ? void 0 : s.vibe.description,
                                                      }),
                                                      g,
                                                  ],
                                              }),
                                      ],
                                  }),
                        );
                    return (0, r.jsx)('section', { ref: o, title: a.title, className: i, ...(0, B.OZ)(u), children: y });
                }),
                id = (0, l.forwardRef)((e, t) => {
                    var i, a;
                    return (0, r.jsx)(n.B, {
                        objectType: o.DomainObjectType.Wave,
                        objectId: null != (a = null == (i = e.data) ? void 0 : i.vibe.stationId) ? a : '',
                        objectPosX: 1,
                        objectPosY: 1,
                        children: (0, r.jsx)(ic, { forwardRef: t, ...e }),
                    });
                });
            var im = i(76830),
                i_ = i(4370),
                iu = i(43378),
                ip = i(88102);
            let ih = (0, d.PA)((e) => {
                let { room: t, onRoomSuccessExit: i } = e,
                    a = (0, A.c)(() => {
                        i(t.id);
                    });
                return (0, r.jsx)(ip.E, { room: t, contentLinesCount: 3, onRoomSuccessExit: a });
            });
            var iv = i(37659),
                ix = i.n(iv);
            let iC = (0, d.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: s,
                            headerClassName: c,
                            meta: d,
                            data: m,
                            headingVariant: _,
                            className: u,
                            ...p
                        } = e,
                        [h, x] = (0, l.useState)([]);
                    (0, l.useEffect)(() => {
                        var e;
                        x((null == m || null == (e = m.items) ? void 0 : e.length) ? (null == m ? void 0 : m.items) : []);
                    }, [null == m ? void 0 : m.items]);
                    let C = (0, A.c)((e) => {
                            x((t) => t.filter((t) => t.id !== e));
                        }),
                        b = (0, ew.L)(() => {
                            let e = h.map((e, t) => {
                                var i, a;
                                return (0, r.jsx)(
                                    n.B,
                                    {
                                        objectType: o.DomainObjectType.Wave,
                                        objectId: null != (a = null == (i = e.wave) ? void 0 : i.seedsId) ? a : '',
                                        objectPosX: t + 1,
                                        objectPosY: 1,
                                        children: (0, r.jsx)(ih, { room: e, onRoomSuccessExit: C }, e.id),
                                    },
                                    e.id,
                                );
                            });
                            return [
                                (0, r.jsx)(n.B, {
                                    objectType: o.DomainObjectType.Shortcut,
                                    objectId: '',
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    children: (0, r.jsx)(im.f, {}, 'create-vibe-room-button'),
                                }),
                                ...e,
                            ];
                        }),
                        j = (0, ew.L)(() => Array.from({ length: 9 }, (e, t) => (0, r.jsx)(iu.P, { isActive: a }, t)));
                    return (0, r.jsx)(eZ.O, {
                        className: u,
                        ...p,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        showShimmerInfo: !1,
                        containerClassName: s,
                        headerClassName: c,
                        title: d.title,
                        description: d.description,
                        viewAllActionLink: d.viewAllActionLink || i_.Z.collectionVibeRooms.href,
                        ref: t,
                        headingVariant: _,
                        customShimmer: j,
                        'data-test-id': v.e8.landing.COLLECTION_WAVE_ROOMS,
                        children: b,
                    });
                }),
                iA = (0, l.forwardRef)((e, t) => {
                    let {
                        collection: { vibeRooms: i },
                        user: a,
                    } = (0, k.g)();
                    return i.isEnabled && a.hasPlus ? (0, r.jsx)(iC, { forwardRef: t, ...e, containerClassName: ix().root }) : null;
                });
            var ib = i(37894),
                ij = i(97882),
                iT = i(35367),
                iN = i(67780),
                iI = i(60559),
                iL = i.n(iI);
            let iS = (0, d.PA)((e) => {
                    var t, i;
                    let {
                            forwardRef: a,
                            meta: s,
                            data: d,
                            isShimmerVisible: m,
                            isShimmerActive: u,
                            containerClassName: p,
                            headerClassName: h,
                            headingVariant: x,
                            className: C,
                            ...b
                        } = e,
                        { collection: T, user: N } = (0, k.g)(),
                        I = (0, ib.M)(),
                        f = (0, l.useId)(),
                        L = (0, l.useId)(),
                        S = (0, l.useRef)(null),
                        g = null != (t = null == d ? void 0 : d.tabs.filter((e) => T.vibeRooms.isEnabled || e.type === iT.A.LIKED)) ? t : [],
                        y = Math.max(
                            g.findIndex((e) => e.type === iT.A.ALL),
                            0,
                        ),
                        E = (0, e2.zb)(y),
                        R = T.vibeRooms.isEnabled && g[E.value] ? E.value : y,
                        w = g[R],
                        P = T.vibeRooms.isEnabled && N.hasPlus && ((null == d ? void 0 : d.isEmpty) || (null == w ? void 0 : w.type) === iT.A.ROOMS),
                        O = w && null != (i = null == d ? void 0 : d.getTabItems(w.id)) ? i : [],
                        D = (0, A.c)((e) => {
                            var t;
                            null == (t = E.onTabChange) || t.call(E, e);
                            let i = g[e];
                            i && e !== R && I({ tabId: i.id, tabPos: e + 1, isTabSelectedByDefault: e === y });
                        }),
                        M = (0, A.c)((e) => {
                            null == d || d.removeRoom(e);
                        }),
                        z = (0, ew.L)(() => {
                            if (m) return (0, e3.k)({ isActive: u, centered: !0, round: !0 });
                            let e = O.map((e, t) => {
                                let i = t + 1 + Number(P);
                                if (e.type === iN.H.WAVE_ROOM) {
                                    var a, s;
                                    return (0, r.jsx)(
                                        n.B,
                                        {
                                            objectType: o.DomainObjectType.Wave,
                                            objectId: null != (s = null == (a = e.room.wave) ? void 0 : a.seedsId) ? s : '',
                                            objectPosX: i,
                                            objectPosY: 1,
                                            children: (0, r.jsx)(ih, { room: e.room, onRoomSuccessExit: M }),
                                        },
                                        e.room.getKey(t),
                                    );
                                }
                                return (0, r.jsx)(
                                    n.B,
                                    {
                                        objectType: o.DomainObjectType.Wave,
                                        objectId: e.vibe.seedsId,
                                        objectPosX: i,
                                        objectPosY: 1,
                                        children: (0, r.jsx)(ir.y, { vibe: e.vibe }),
                                    },
                                    e.vibe.getKey(t),
                                );
                            });
                            return (
                                P &&
                                    e.unshift(
                                        (0, r.jsxs)(
                                            'div',
                                            {
                                                children: [
                                                    (0, r.jsx)(im.f, {}),
                                                    (null == d ? void 0 : d.isEmpty) &&
                                                        (0, r.jsx)(j.HL, {
                                                            className: iL().createDescription,
                                                            variant: 'div',
                                                            type: 'entity',
                                                            size: 'm',
                                                            weight: 'medium',
                                                            children: (0, r.jsx)(_.A, { id: 'page.vibe-rooms' }),
                                                        }),
                                                ],
                                            },
                                            'create-room',
                                        ),
                                    ),
                                e
                            );
                        }),
                        H = (0, ew.L)(() =>
                            T.vibeRooms.isEnabled
                                ? m
                                    ? (0, r.jsx)(e4.zr, { isActive: u, count: 3 })
                                    : (null == d ? void 0 : d.isEmpty) || !g.length
                                      ? null
                                      : (0, r.jsx)(e4.wI, {
                                            value: R,
                                            onTabChange: D,
                                            elementId: L,
                                            'aria-labelledby': f,
                                            children: g.map((e, t) => (0, r.jsx)(e9.o, { value: t, title: e.title, 'aria-label': e.title }, e.id)),
                                        })
                                : null,
                        ),
                        K = !m && !O.length && !P && !H,
                        Y = (0, r.jsx)(V.F, { ref: S, className: p, itemClassName: (0, c.$)(iL().item, iL().important), 'aria-labelledby': f, children: z }),
                        F = (0, ew.L)(() =>
                            P
                                ? Y
                                : (0, r.jsx)(j.HL, {
                                      className: (0, c.$)(iL().emptyText, p),
                                      variant: 'div',
                                      size: 'l',
                                      weight: 'normal',
                                      'data-test-id': v.e8.landing.COLLECTION_VIBES_EMPTY,
                                      children: (0, r.jsx)(_.A, { id: 'error-messages.empty-collection-vibes-title' }),
                                  }),
                        ),
                        $ = (0, ew.L)(() =>
                            m || O.length
                                ? Y
                                : K
                                  ? F
                                  : (0, r.jsxs)('div', {
                                        className: iL().emptyContainer,
                                        children: [
                                            (0, r.jsx)(V.F, {
                                                className: (0, c.$)(iL().carouselEmpty, p),
                                                itemClassName: (0, c.$)(iL().item, iL().important),
                                                tabIndex: -1,
                                                'aria-hidden': 'true',
                                                children: (0, e3.k)({ isActive: !1, centered: !0, round: !0 }),
                                            }),
                                            (0, r.jsx)('div', { className: iL().emptyContent, children: F }),
                                        ],
                                    }),
                        ),
                        G = (0, ew.L)(() =>
                            !T.vibeRooms.isEnabled || m || (null == d ? void 0 : d.isEmpty) || !w
                                ? $
                                : (0, r.jsx)(ij.h, {
                                      tabId: w.id,
                                      tabPos: R + 1,
                                      isTabSelectedByDefault: R === y,
                                      children: (0, r.jsx)(e2.Kp, { name: R, value: R, elementId: L, children: $ }),
                                  }),
                        );
                    return (0, r.jsxs)('section', {
                        ref: a,
                        className: (0, c.$)(iL().root, { [iL().root_compactEmpty]: K }, C),
                        ...(0, B.OZ)(b),
                        'data-test-id': v.e8.landing.COLLECTION_VIBES,
                        children: [
                            (0, r.jsx)(U.T, {
                                className: h,
                                labeledForId: f,
                                title: s.title,
                                viewAllActionLink: s.viewAllActionLink,
                                description: s.description,
                                withDescription: !!s.description,
                                headingVariant: x,
                                controls: !K && (0, r.jsx)(W.X, { className: (0, c.$)(iL().controls, { [iL().controls_hidden]: !z.length }), carouselRef: S }),
                            }),
                            !K && (0, r.jsx)('div', { className: (0, c.$)(iL().tabs, p), children: H }),
                            G,
                        ],
                    });
                }),
                ig = (0, l.forwardRef)((e, t) => (0, r.jsx)(iS, { ...e, forwardRef: t }));
            var iy = i(69704),
                ik = i(67174),
                iE = i(43947),
                iR = i.n(iE),
                iw = i(4501),
                iP = i.n(iw);
            let iO = (0, d.PA)((e) => {
                    let { title: t, colors: i } = e;
                    return (0, r.jsxs)(j.HL, {
                        size: 'm',
                        variant: 'span',
                        className: iP().station,
                        children: [
                            (0, r.jsx)('div', {
                                className: iP().stationColors,
                                children: i.map((e, t) => (0, r.jsx)('span', { className: iP().colorSpan, style: { '--metro-station-color-line': e } }, t)),
                            }),
                            t,
                        ],
                    });
                }),
                iD = (0, d.PA)((e) => {
                    var t, i, a;
                    let { data: s } = e,
                        { place: n, city: c, address: d, map: _ } = s,
                        h = (() => {
                            let { theme: e } = (0, iy.W)();
                            return (0, l.useCallback)(
                                (t) => {
                                    let i = (0, B.a6)(t.replace('%%', '1300,1000')),
                                        { href: a } = (0, ik.u)(i, { query: { theme: null != e ? e : '' } });
                                    return a;
                                },
                                [e],
                            );
                        })(),
                        { formatMessage: v } = (0, m.A)(),
                        { href: x, target: C } = ((e) => {
                            let { theme: t } = (0, iy.W)();
                            return (0, ik.u)(null != e ? e : '', { query: { theme: null != t ? t : '' }, options: { isExternalLink: !0 } });
                        })(null != (a = null == s || null == (t = s.map) ? void 0 : t.url) ? a : ''),
                        b = (0, p.S)(),
                        T = (0, u.D)(),
                        N = (0, A.c)(() => {
                            b({ to: o.AppScreen.Link, deepLink: x });
                        });
                    return (0, r.jsxs)('div', {
                        ref: T,
                        className: iR().root,
                        children: [
                            (0, r.jsx)(j.DZ, { size: 'm', variant: 'h3', className: iR().heading, children: n }),
                            (0, r.jsx)(w.N, {
                                onClick: N,
                                'aria-label': v({ id: 'entity-names.map-url' }),
                                href: x,
                                className: iR().linkContainer,
                                target: C,
                                children: (0, r.jsx)(t_._V, {
                                    createUrlReplacer: h,
                                    className: iR().mapImage,
                                    alt: n,
                                    fit: 'cover',
                                    size: 600,
                                    src: null == _ ? void 0 : _.imageUrl,
                                    withAvatarReplace: !0,
                                }),
                            }),
                            (0, r.jsxs)('div', {
                                className: iR().addressContainer,
                                children: [
                                    (0, r.jsx)(j.HL, { variant: 'span', size: 'm', weight: 'medium', className: iR().address, children: ''.concat(c, ', ').concat(d) }),
                                    (0, r.jsx)('div', {
                                        'aria-label': v({ id: 'entity-names.metro-stations' }),
                                        className: iR().metroStations,
                                        children:
                                            null == (i = s.groupedMetroStations) ? void 0 : i.map((e, t) => (0, r.jsx)(iO, { title: e.title, colors: e.colors }, t)),
                                    }),
                                ],
                            }),
                        ],
                    });
                });
            var iM = i(34105),
                iB = i.n(iM);
            let iV = (0, d.PA)((e) => {
                    let { isActive: t } = e;
                    return (0, r.jsxs)('div', {
                        className: iB().root,
                        children: [
                            (0, r.jsx)(tf.W, { className: iB().heading, radius: 's', isActive: t }),
                            (0, r.jsx)(tf.W, { className: iB().mapImage, radius: 's', isActive: t }),
                            (0, r.jsx)(tf.W, { className: iB().address, radius: 's', isActive: t }),
                            (0, r.jsx)(tf.W, { className: iB().metroStations, radius: 's', isActive: t }),
                        ],
                    });
                }),
                iU = (0, d.PA)((e) => {
                    var t, i;
                    let { forwardRef: a, containerClassName: s, isShimmerVisible: l, isShimmerActive: c, id: d, data: m, ..._ } = e,
                        { concert: u } = (0, k.g)(),
                        p = null != (i = null == (t = u.meta) ? void 0 : t.id) ? i : '',
                        h = (0, ew.L)(() => (l ? (0, r.jsx)(iV, { isActive: c }) : m ? (0, r.jsx)(iD, { data: m }) : void 0));
                    return (0, r.jsx)('section', {
                        ref: a,
                        className: s,
                        ...(0, B.OZ)(_),
                        children: (0, r.jsx)(n.B, { objectId: p, objectType: o.DomainObjectType.Concert, objectPosX: 1, objectPosY: 1, children: h }, d),
                    });
                }),
                iW = (0, l.forwardRef)((e, t) => (0, r.jsx)(iU, { forwardRef: t, ...e }));
            var iz = i(92009),
                iH = i(905);
            let iK = (0, iz.B)(
                { kind: 'provider', requiredProps: ['filterKey', 'filterValue', 'filterPos'], scope: 'filter' },
                ({ children: e, filterKey: t, filterPos: i, filterValue: a }) => {
                    let s = (0, l.useMemo)(() => ({ filterKey: t, filterPos: i, filterValue: a }), [t, i, a]);
                    return (0, r.jsx)(iH.S, { value: s, children: e });
                },
            );
            var iY = i(38371),
                iF = i(36930),
                i$ = i(44167),
                iG = i(13060),
                iX = i(74250),
                iZ = i(10465),
                iQ = i(49176),
                iq = i(14229),
                iJ = i.n(iq);
            let i0 = (e) => {
                let { concert: t } = e,
                    {
                        title: i,
                        datetime: a,
                        city: s,
                        place: n,
                        contentRating: d,
                        cover: _,
                        dataSessionId: h,
                        rank: v,
                        isCashbackExperimentEnabled: x,
                        isIdentityExperimentEnabled: C,
                        cashbackTitle: T,
                        cashbackValuePercent: N,
                    } = t,
                    { formatDate: I } = (0, m.A)(),
                    f = (0, u.D)(),
                    L = (0, p.S)(),
                    { state: S, toggleTrue: y, toggleFalse: E } = (0, tm.e)(!1),
                    { experiments: R } = (0, k.g)(),
                    { href: w } = (0, ik.u)('/concert/:concertId', { params: { concertId: t.id } }),
                    P = (0, g.Z)(w),
                    O = R.checkExperiment(ep.z.WebNextConcertPage, 'on'),
                    D = (0, l.useMemo)(() => {
                        let e = x && !!T;
                        if ((C && N) || e)
                            return (0, r.jsxs)(r.Fragment, {
                                children: [
                                    (0, r.jsx)(ex.q, { children: I(a, (0, iZ.f)()) }),
                                    (0, r.jsxs)(j.HL, {
                                        variant: 'span',
                                        type: 'text',
                                        size: 'm',
                                        weight: 'medium',
                                        className: iJ().descriptionContainer,
                                        children: [
                                            (0, r.jsx)(j.HL, {
                                                variant: 'span',
                                                type: 'text',
                                                size: 'm',
                                                weight: 'medium',
                                                lineClamp: 1,
                                                className: iJ().description,
                                                children: n,
                                            }),
                                            (0, r.jsx)(j.HL, {
                                                variant: 'span',
                                                type: 'text',
                                                size: 'm',
                                                weight: 'medium',
                                                className: iJ().description,
                                                'aria-hidden': !0,
                                                children: ' • ',
                                            }),
                                            d &&
                                                (0, r.jsx)(j.HL, {
                                                    variant: 'span',
                                                    type: 'text',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    className: iJ().description,
                                                    children: d,
                                                }),
                                        ],
                                    }),
                                    (0, r.jsx)(iG.m, { className: iJ().cashback, title: T, valuePercent: N }),
                                ],
                            });
                        let t = [];
                        return (
                            a && t.push(I(a, (0, iZ.f)())),
                            d && t.push(d),
                            (0, r.jsxs)(r.Fragment, {
                                children: [
                                    (0, r.jsx)(j.HL, {
                                        variant: 'span',
                                        type: 'text',
                                        size: 'm',
                                        weight: 'medium',
                                        lineClamp: 1,
                                        className: iJ().description,
                                        children: n,
                                    }),
                                    (0, r.jsxs)(ex.q, { children: [I(a, (0, iZ.f)()), ' ', d] }),
                                    (0, r.jsx)(j.HL, {
                                        variant: 'span',
                                        type: 'text',
                                        size: 'm',
                                        weight: 'medium',
                                        lineClamp: 1,
                                        className: iJ().description,
                                        'aria-hidden': !0,
                                        children: t.join(' • '),
                                    }),
                                ],
                            })
                        );
                    }, [T, N, d, a, I, x, C, n]),
                    M = (0, l.useCallback)(
                        (e) => {
                            (L({ to: o.AppScreen.ConcertPurchaseScreen }), y(), null == e || e.stopPropagation());
                        },
                        [y, L],
                    ),
                    V = (0, A.c)((e) => {
                        if (!O) {
                            (M(e), L({ to: o.AppScreen.ConcertScreen }));
                            return;
                        }
                        P(e);
                    }),
                    U = (0, l.useCallback)(
                        (e) => {
                            (e.code === iQ.v.SPACE || e.code === iQ.v.ENTER) && (e.preventDefault(), V());
                        },
                        [V],
                    );
                return (0, r.jsxs)(r.Fragment, {
                    children: [
                        (0, r.jsxs)(b.t, {
                            className: iJ().root,
                            style: ((e) => {
                                let t;
                                if (e) {
                                    let { h: i, s: a, l: s } = (0, B.g8)(e);
                                    t = 'linear-gradient(\n            180deg, \n            transparent 0%, \n            hsla('
                                        .concat(i, 'deg, ')
                                        .concat(a, '%, ')
                                        .concat(s, '%, 0) 40%, \n            hsla(')
                                        .concat(i, 'deg, ')
                                        .concat(a, '%, ')
                                        .concat(s, '%, 0.1) 43%,\n            hsla(')
                                        .concat(i, 'deg, ')
                                        .concat(a, '%, ')
                                        .concat(s, '%, 0.2) 46%,\n            hsla(')
                                        .concat(i, 'deg, ')
                                        .concat(a, '%, ')
                                        .concat(s, '%, 0.3) 49%,\n            hsla(')
                                        .concat(i, 'deg, ')
                                        .concat(a, '%, ')
                                        .concat(s, '%, 0.4) 52%,\n            hsla(')
                                        .concat(i, 'deg, ')
                                        .concat(a, '%, ')
                                        .concat(s, '%, 0.5) 55%,\n            hsla(')
                                        .concat(i, 'deg, ')
                                        .concat(a, '%, ')
                                        .concat(s, '%, 0.6) 58%,\n            hsla(')
                                        .concat(i, 'deg, ')
                                        .concat(a, '%, ')
                                        .concat(s, '%, 0.7) 61%,\n            hsla(')
                                        .concat(i, 'deg, ')
                                        .concat(a, '%, ')
                                        .concat(s, '%, 0.8) 64%,\n            hsla(')
                                        .concat(i, 'deg, ')
                                        .concat(a, '%, ')
                                        .concat(s, '%, 0.9) 67%, \n            hsla(')
                                        .concat(i, 'deg, ')
                                        .concat(a, '%, ')
                                        .concat(s, '%, 1) 70%, \n            hsla(')
                                        .concat(i, 'deg, ')
                                        .concat(a, '%, ')
                                        .concat(s, '%, 1) 100%\n        )');
                                }
                                return { '--concert-card-linear-gradient': t };
                            })(null == _ ? void 0 : _.color),
                            radius: 'l',
                            role: 'button',
                            tabIndex: 0,
                            onClick: V,
                            onKeyDown: U,
                            ref: f,
                            children: [
                                (0, r.jsx)(t_._V, {
                                    className: iJ().cover,
                                    src: null == _ ? void 0 : _.uri,
                                    size: 400,
                                    fit: 'cover',
                                    withAvatarReplace: !0,
                                    withLoadingIndicator: !1,
                                }),
                                void 0 !== v &&
                                    (0, r.jsx)(j.HL, {
                                        variant: 'span',
                                        size: 'l',
                                        weight: 'bold',
                                        className: (0, c.$)(iJ().index, iJ().title),
                                        'aria-hidden': !0,
                                        children: v,
                                    }),
                                (0, r.jsxs)('div', {
                                    className: iJ().meta,
                                    children: [
                                        (0, r.jsx)(j.DZ, {
                                            variant: 'h3',
                                            size: 'xs',
                                            weight: 'bold',
                                            lineClamp: 3,
                                            className: (0, c.$)(iJ().title, iJ().concertTitle),
                                            children: i,
                                        }),
                                        (0, r.jsxs)('div', {
                                            className: iJ().textContainer,
                                            children: [
                                                a &&
                                                    (0, r.jsx)(iX.d, {
                                                        datetime: a,
                                                        className: iJ().date,
                                                        monthClassName: iJ().description,
                                                        dayClassName: iJ().title,
                                                        withWeekday: !1,
                                                    }),
                                                (0, r.jsxs)('div', {
                                                    className: iJ().info,
                                                    children: [
                                                        (0, r.jsx)(j.HL, {
                                                            variant: 'span',
                                                            type: 'controls',
                                                            size: 'm',
                                                            weight: 'medium',
                                                            lineClamp: 1,
                                                            className: iJ().title,
                                                            children: s,
                                                        }),
                                                        D,
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        (0, r.jsx)(i$.h, { dataSessionId: h, isOpened: S, onOpen: y, onClose: E }),
                    ],
                });
            };
            var i1 = i(66328),
                i8 = i.n(i1);
            let i2 = (0, d.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: s,
                            headerClassName: d,
                            meta: m,
                            data: _,
                            headingVariant: u,
                            className: p,
                            ...h
                        } = e,
                        v = (0, l.useId)(),
                        { experiments: x, concerts: C } = (0, k.g)(),
                        A = (0, l.useRef)(null),
                        b = x.checkExperiment(ep.z.WebNextNewConcertCard, 'on'),
                        j = (0, l.useMemo)(
                            () =>
                                i
                                    ? ((e, t) =>
                                          Array.from({ length: 10 }, (i, a) =>
                                              e ? (0, r.jsx)(iF.L, { isActive: t }, a) : (0, r.jsx)(tf.W, { isActive: t, className: i8().shimmer }, a),
                                          ))(b, a)
                                    : null == _
                                      ? void 0
                                      : _.items.map((e, t) =>
                                            (0, r.jsx)(
                                                n.B,
                                                {
                                                    objectType: o.DomainObjectType.Concert,
                                                    objectId: e.id,
                                                    objectPosX: t + 1,
                                                    objectPosY: 1,
                                                    children: b ? (0, r.jsx)(iY.Q, { concert: e }) : (0, r.jsx)(i0, { concert: e }),
                                                },
                                                e.id,
                                            ),
                                        ),
                            [null == _ ? void 0 : _.items, a, i, b],
                        );
                    return (0, r.jsx)(iK, {
                        filterKey: o.DomainObjectType.Location,
                        filterValue: null !== C.locationSelection.selectedLocationId ? String(C.locationSelection.selectedLocationId) : 'auto',
                        filterPos: 1,
                        children: (0, r.jsxs)('section', {
                            ref: t,
                            className: (0, c.$)(i8().root, { [i8().root_withNewConcertCards]: b }, p),
                            ...(0, B.OZ)(h),
                            children: [
                                (0, r.jsx)(U.T, {
                                    className: d,
                                    labeledForId: v,
                                    title: m.title,
                                    viewAllActionLink: m.viewAllActionLink,
                                    controls: (0, r.jsx)(W.X, { className: i8().controls, carouselRef: A }),
                                    headingVariant: u,
                                }),
                                (0, r.jsx)(V.F, { ref: A, itemClassName: (0, c.$)(i8().item, i8().important), className: s, 'aria-labelledby': v, children: j }),
                            ],
                        }),
                    });
                }),
                i3 = (0, l.forwardRef)((e, t) => (0, r.jsx)(i2, { forwardRef: t, ...e }));
            var i9 = i(48249),
                i4 = i.n(i9),
                i5 = i(97888),
                i7 = i.n(i5);
            let i6 = (e) => {
                let { className: t, title: i, subtitle: a, covers: s, link: n, type: d, withLastPlayed: m } = e,
                    _ = (0, p.S)(),
                    u = (0, l.useMemo)(() => {
                        if (0 !== s.length)
                            return (0, r.jsx)('div', {
                                className: i7().covers,
                                'data-test-id': v.e8.landing.CONTINUE_LISTEN_BASE_ITEM_COVERS,
                                children: s
                                    .slice(0, 2)
                                    .map((e, t) =>
                                        (0, r.jsx)(
                                            b.t,
                                            {
                                                className: i7().coverContainer,
                                                radius: 'xs',
                                                children: (0, r.jsx)(t_._V, {
                                                    className: i7().cover,
                                                    size: 80,
                                                    src: e.uri,
                                                    fit: 'contain',
                                                    withAvatarReplace: !0,
                                                    fallbackIconSize: 's',
                                                    'data-test-id': ''.concat(v.e8.landing.CONTINUE_LISTEN_BASE_ITEM_COVERS, '_').concat(t),
                                                }),
                                            },
                                            t,
                                        ),
                                    ),
                            });
                    }, [s]),
                    h = (0, l.useCallback)(() => {
                        _({ to: o.AppScreen.Link });
                    }, [_]);
                return (0, r.jsx)(b.t, {
                    className: (0, c.$)(i7().root, i7()['root_'.concat(d)], { [i7().root_withCovers]: s.length > 0, [i7().root_withLastPlayed]: m }, t),
                    radius: 'l',
                    'data-test-id': v.e8.landing.CONTINUE_LISTEN_BASE_ITEM,
                    children: (0, r.jsx)(w.N, {
                        className: i7().link,
                        href: n,
                        onClick: h,
                        'data-test-id': v.e8.landing.CONTINUE_LISTEN_BASE_ITEM_LINK,
                        children: (0, r.jsxs)('div', {
                            className: i7().content,
                            children: [
                                (0, r.jsxs)('div', {
                                    className: i7().textContainer,
                                    children: [
                                        (0, r.jsxs)(j.HL, {
                                            className: i7().title,
                                            size: 'm',
                                            variant: 'div',
                                            'data-test-id': v.e8.landing.CONTINUE_LISTEN_BASE_ITEM_LINK_TITLE,
                                            children: [i, (0, r.jsx)(t4.I, { className: i7().titleIcon, size: 'xs', variant: 'arrowRight' })],
                                        }),
                                        a &&
                                            (0, r.jsx)(j.HL, {
                                                className: i7().subtitle,
                                                size: 'm',
                                                variant: 'div',
                                                lineClamp: 2,
                                                'data-test-id': v.e8.landing.CONTINUE_LISTEN_BASE_ITEM_LINK_SUBTITLE,
                                                children: a,
                                            }),
                                    ],
                                }),
                                u,
                            ],
                        }),
                    }),
                });
            };
            var ae = i(61013),
                at = i(68254),
                ai = i(36303),
                aa = i(91106),
                as = i(9630),
                ar = i(70610),
                al = i.n(ar);
            let ao = (e) => {
                    let { isContinueListenEntity: t, isPlaying: i, onTogglePlay: a, showAdvertNotification: s } = e,
                        l = (0, h.g)(),
                        o = (0, A.c)(() => {
                            !s() && (a(), i || l());
                        });
                    return (0, r.jsx)(P.D, { variant: 'filled', className: al().playButton, isPlaying: i && t, onClick: o, iconSize: 'm' });
                },
                an = (0, d.PA)((e) => {
                    var t, i, a, s, d;
                    let { className: _, lastPlayed: u } = e,
                        { formatMessage: p } = (0, m.A)(),
                        { sonataState: h, continueListen: C } = (0, k.g)(),
                        A = (0, as.e)(),
                        T = (0, aa.$)(),
                        {
                            album: N,
                            playlist: L,
                            track: S,
                            getTrackMeta: g,
                            getPlaylistMeta: P,
                            isNeededToLoad: O,
                            isRejected: D,
                            albumDuration: M,
                            albumDurationLeft: B,
                        } = u.data,
                        { track: V, trackIndex: U, contextType: W, contextId: z, albumDuration: H, albumStreamProgress: K, trackTempStreamProgress: Y } = C,
                        F = (0, I.P)(),
                        $ = (0, l.useMemo)(() => V || S, [V, S]),
                        G = (null == (t = h.entityMeta) ? void 0 : t.isPodcast) || (null == (i = h.entityMeta) ? void 0 : i.isAudiobook),
                        X = (0, l.useCallback)(async () => {
                            let e = await g();
                            !C.track &&
                                e &&
                                (C.saveTrack({
                                    contextType: N ? x.K.Album : x.K.Playlist,
                                    contextId: N ? N.id : String(null == L ? void 0 : L.id),
                                    track: e,
                                    isDefaultTrack: !0,
                                }),
                                M && B && (C.saveAlbumDuration(M), C.albumStreamProgress.updateEndPositionSec(M - B)));
                        }, [C, N, M, B, g, null == L ? void 0 : L.id]),
                        Z = (0, l.useCallback)(async () => {
                            let e = await P();
                            C.trackIndex || 'number' != typeof e || C.saveTrackIndex(e);
                        }, [P, C]);
                    (0, l.useEffect)(() => {
                        O && (X(), Z());
                    }, [O, X, Z]);
                    let Q = W === x.K.Album && $.mainAlbum && (null == $ ? void 0 : $.mainAlbum.isAudiobook),
                        q = (0, l.useCallback)(
                            (e) => {
                                var t, i;
                                if (
                                    e &&
                                    e.duration &&
                                    (e.duration === 1 / 0
                                        ? null == (t = $.streamProgress) || t.updateEndPositionSec(0)
                                        : null == (i = $.streamProgress) || i.updateEndPositionSec(e.position),
                                    Q)
                                ) {
                                    let t = (null == K ? void 0 : K.endPositionSec) || 0,
                                        i = e.position,
                                        a = i - ((null == Y ? void 0 : Y.endPositionSec) || 0);
                                    (null == K || K.updateEndPositionSec(t + a), null == Y || Y.updateEndPositionSec(i));
                                }
                            },
                            [$.streamProgress, K, Y, Q],
                        ),
                        J = Q ? (null == K ? void 0 : K.endPositionSec) || 0 : (null == (a = $.streamProgress) ? void 0 : a.endPositionSec) || 0,
                        ee = $.durationMs ? $.durationMs / 1e3 : 0,
                        et = Q ? H || 0 : ee,
                        ei = (0, ai.m)(J, et),
                        ea = (0, l.useMemo)(() => (0, ae.A)(q, 500), [q]),
                        { isPlaying: es, togglePlay: er } = ((e) => {
                            let { track: t, trackIndex: i, contextType: a, contextId: s } = e,
                                r = (0, l.useMemo)(() => {
                                    switch (a) {
                                        case x.K.Playlist:
                                            return { type: x.K.Playlist, meta: { id: String(s) } };
                                        case x.K.Album:
                                            return { type: x.K.Album, meta: { id: Number(s) } };
                                        case x.K.Various:
                                            return { type: x.K.Various, meta: { id: Number(s) } };
                                        case x.K.Artist:
                                            return { type: x.K.Artist, meta: { id: Number(s) } };
                                        case x.K.Generative:
                                            return { type: x.K.Generative, meta: { id: Number(s) } };
                                        case x.K.Vibe:
                                            return { type: x.K.Vibe, meta: { id: String(s) } };
                                        default:
                                            return { type: x.K.Various, meta: { id: '' } };
                                    }
                                }, [a, s]),
                                { from: o, utmLink: n } = (0, f.f)({ contextId: r.meta.id, contextType: r.type }),
                                c = (0, ew.L)(() => {
                                    switch (a) {
                                        case x.K.Playlist:
                                            return { type: x.K.Playlist, meta: { id: String(s) }, from: o, utmLink: n };
                                        case x.K.Album:
                                            return { type: x.K.Album, meta: { id: Number(s) }, from: o, utmLink: n };
                                        case x.K.Various:
                                            return { type: x.K.Various, meta: { id: Number(s) }, from: o, utmLink: n };
                                        case x.K.Artist:
                                            return { type: x.K.Artist, meta: { id: Number(s) }, from: o, utmLink: n };
                                        case x.K.Generative:
                                            return { type: x.K.Generative, meta: { id: Number(s) }, from: o, utmLink: n };
                                        case x.K.Vibe:
                                            return {
                                                type: x.K.Vibe,
                                                meta: { id: String(s) },
                                                seeds: [String(s)],
                                                includeTracksInResponse: !0,
                                                trackToStartFrom: t.id,
                                                from: o,
                                                utmLink: n,
                                            };
                                        default:
                                            return { type: x.K.Playlist, meta: { id: '' }, from: o, utmLink: n };
                                    }
                                });
                            return (0, y.D)({
                                playContextParams: { contextData: c, queueParams: { entityId: t.id, index: i }, loadContextMeta: !0 },
                                entityId: t.entityId,
                            });
                        })({ track: $, trackIndex: U, contextType: W, contextId: z }),
                        el = (0, l.useMemo)(() => ({ '--color-background': $.averageColor }), [$.averageColor]);
                    (0, l.useEffect)(() => {
                        let e,
                            t =
                                null == A
                                    ? void 0
                                    : A.state.queueState.currentEntity.onChange(() => {
                                          (null == e || e(),
                                              (e = A.state.playerState.progress.onChange(() => {
                                                  let e = A.state.playerState.progress.value;
                                                  G && ea(e);
                                              })));
                                      });
                        return () => {
                            (null == t || t(), null == e || e());
                        };
                    }, [A, ea, G, $.streamProgress]);
                    let eo = Q ? $.mainAlbum.title : $.title,
                        en = Q ? $.mainAlbum.coverUri : $.coverUri,
                        ec = (0, l.useMemo)(() => {
                            var e;
                            return p({ id: 'entity-names.album-name' }, { albumName: null == (e = $.mainAlbum) ? void 0 : e.title });
                        }, [p, null == (s = $.mainAlbum) ? void 0 : s.title]),
                        ed = (0, l.useMemo)(() => (Q ? ec : p({ id: 'entity-names.track-name' }, { trackName: $.title })), [p, Q, ec, $.title]),
                        em = Q ? $.mainAlbum.explicitDisclaimer : $.explicitDisclaimer,
                        e_ = T(et - J, !1);
                    return D
                        ? null
                        : (0, r.jsx)(
                              n.B,
                              {
                                  objectType: o.DomainObjectType.Track,
                                  objectId: String($.id),
                                  objectPosX: 1,
                                  objectPosY: 1,
                                  children: (0, r.jsxs)(b.t, {
                                      className: (0, c.$)(al().root, _),
                                      radius: 'l',
                                      style: el,
                                      'aria-label': eo,
                                      'data-test-id': v.e8.landing.CONTINUE_LISTEN_TRACK,
                                      children: [
                                          (0, r.jsxs)('div', {
                                              className: al().content,
                                              children: [
                                                  (0, r.jsx)(E.B, {
                                                      className: (0, c.$)(al().cover, al().important),
                                                      src: en,
                                                      size: 50,
                                                      alt: ed,
                                                      fit: 'cover',
                                                      withAvatarReplace: !0,
                                                      isAvailable: $.isAvailable,
                                                      fallbackIconSize: 'xs',
                                                      'aria-hidden': !0,
                                                  }),
                                                  (0, r.jsxs)('div', {
                                                      className: al().metaTrack,
                                                      children: [
                                                          (0, r.jsxs)(w.N, {
                                                              className: al().metaContainer,
                                                              href: null == (d = $.mainAlbum) ? void 0 : d.url,
                                                              'data-test-id': v.e8.landing.CONTINUE_LISTEN_TRACK_META_LINK,
                                                              children: [
                                                                  (0, r.jsx)(j.HL, {
                                                                      className: al().title,
                                                                      type: 'entity',
                                                                      size: 'm',
                                                                      weight: 'medium',
                                                                      variant: 'span',
                                                                      lineClamp: 1,
                                                                      'aria-label': ec,
                                                                      'data-test-id': v.e8.landing.CONTINUE_LISTEN_TRACK_META_LINK_TITLE,
                                                                      children: eo,
                                                                  }),
                                                                  em &&
                                                                      (0, r.jsx)(R.N, {
                                                                          getDescriptionTexts: $.getDescriptionTexts,
                                                                          size: 'xs',
                                                                          variant: em,
                                                                          className: al().explicitMark,
                                                                      }),
                                                                  (0, r.jsx)(t4.I, { className: al().titleIcon, size: 'xs', variant: 'arrowRight' }),
                                                              ],
                                                          }),
                                                          (0, r.jsx)('div', {
                                                              className: al().progress,
                                                              children:
                                                                  !!et &&
                                                                  (0, r.jsxs)(r.Fragment, {
                                                                      children: [
                                                                          (0, r.jsx)(at.q, {
                                                                              'aria-valuetext': ei,
                                                                              'aria-busy': es && G,
                                                                              fullCircleClassName: al().fullCircle,
                                                                              progressCircleClassName: al().progressCircle,
                                                                              value: J,
                                                                              max: et,
                                                                              'data-test-id': v.e8.landing.CONTINUE_LISTEN_TRACK_META_CIRCLE_PROGRESS,
                                                                          }),
                                                                          (0, r.jsx)(j.HL, {
                                                                              lineClamp: 1,
                                                                              variant: 'div',
                                                                              size: 'm',
                                                                              'data-test-id': v.e8.landing.CONTINUE_LISTEN_TRACK_META_PROGRESS_TEXT,
                                                                              children: e_,
                                                                          }),
                                                                      ],
                                                                  }),
                                                          }),
                                                      ],
                                                  }),
                                              ],
                                          }),
                                          (0, r.jsx)(ao, { isContinueListenEntity: !!G, isPlaying: es, onTogglePlay: er, showAdvertNotification: F }),
                                      ],
                                  }),
                              },
                              $.id,
                          );
                }),
                ac = (e) => {
                    let { forwardRef: t, isShimmerVisible: i, isShimmerActive: a, headerClassName: s, containerClassName: d, headingVariant: _, data: u, ...p } = e,
                        { formatMessage: h } = (0, m.A)(),
                        v = (0, l.useId)(),
                        x = (0, l.useMemo)(() => {
                            if (!u || i) return Array.from({ length: 3 }, (e, t) => (0, r.jsx)(tf.W, { className: i4().item, isActive: a }, t));
                            let e = [
                                    u.bookshelf.bookCount ? h({ id: 'entity-names.number-of-books' }, { counter: u.bookshelf.bookCount }) : void 0,
                                    u.bookshelf.podcastCount ? h({ id: 'entity-names.number-of-podcasts' }, { counter: u.bookshelf.podcastCount }) : void 0,
                                ]
                                    .filter(Boolean)
                                    .join(',\n'),
                                t = u.newEpisodes.trackCount ? h({ id: 'entity-names.number-of-episodes' }, { counter: u.newEpisodes.trackCount }) : void 0,
                                s = [];
                            return (
                                u.lastPlayed &&
                                    s.push((0, r.jsx)(an, { className: (0, c.$)(i4().item, i4().item_lastPlayed), lastPlayed: u.lastPlayed }, u.lastPlayed.type)),
                                s.push(
                                    (0, r.jsx)(
                                        n.B,
                                        {
                                            objectType: o.DomainObjectType.Text,
                                            objectId: 'bookshelf',
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, r.jsx)(i6, {
                                                className: i4().item,
                                                type: 'bookshelf',
                                                link: i_.Z.collectionShelf.href,
                                                title: u.bookshelf.title,
                                                subtitle: e,
                                                covers: u.bookshelf.covers,
                                                withLastPlayed: !!u.lastPlayed,
                                            }),
                                        },
                                        u.bookshelf.title,
                                    ),
                                    (0, r.jsx)(
                                        n.B,
                                        {
                                            objectType: o.DomainObjectType.Text,
                                            objectId: 'newEpisodes',
                                            objectPosX: 2,
                                            objectPosY: 1,
                                            children: (0, r.jsx)(i6, {
                                                className: i4().item,
                                                type: 'newEpisodes',
                                                link: i_.Z.collectionShelfNewEpisodes.href,
                                                title: u.newEpisodes.title,
                                                subtitle: t,
                                                covers: u.newEpisodes.covers,
                                                withLastPlayed: !!u.lastPlayed,
                                            }),
                                        },
                                        u.newEpisodes.title,
                                    ),
                                ),
                                s
                            );
                        }, [h, u, a, i]);
                    return (0, r.jsxs)('section', {
                        ref: t,
                        ...(0, B.OZ)(p),
                        children: [
                            (0, r.jsx)(U.T, { className: s, labeledForId: v, title: h({ id: 'non-music.continue-listen-landing-block-title' }), headingVariant: _ }),
                            (0, r.jsx)('div', {
                                className: i4().blocksContainer,
                                children: (0, r.jsx)('div', { className: (0, c.$)(i4().container, d), 'aria-labelledby': v, children: x }),
                            }),
                        ],
                    });
                },
                ad = (0, l.forwardRef)((e, t) => (0, r.jsx)(ac, { forwardRef: t, ...e })),
                am = (e) => {
                    let { forwardRef: t, headerClassName: i, headingVariant: a, meta: s, ...l } = e;
                    return (0, r.jsx)(n.B, {
                        objectType: o.DomainObjectType.Text,
                        objectId: String(s.viewAllActionLink),
                        objectPosX: 1,
                        objectPosY: 1,
                        children: (0, r.jsx)('section', {
                            ref: t,
                            ...(0, B.OZ)(l),
                            children: (0, r.jsx)(U.T, { className: i, title: s.title, headingVariant: a, viewAllActionLink: s.viewAllActionLink }),
                        }),
                    });
                },
                a_ = (0, l.forwardRef)((e, t) => (0, r.jsx)(am, { forwardRef: t, ...e }));
            var au = i(77783),
                ap = i(52632),
                ah = i(41578),
                av = i(72503),
                ax = i(91959);
            let aC = (0, d.PA)((e) => {
                    let { donation: t } = e,
                        i = (0, u.D)(),
                        a = (0, ah.Q)()(t.url),
                        s = (0, g.Z)(a),
                        l = (0, g.Z)(t.artist.url),
                        n = (0, p.S)(),
                        c = (0, A.c)(() => {
                            (n({ to: o.AppScreen.ArtistScreen }), l());
                        }),
                        d = (0, A.c)(() => {
                            (n({ to: o.AppScreen.Link, deepLink: a }), s());
                        }),
                        m = (0, ax.S)({ artist: t.artist, callback: c });
                    return (0, r.jsx)(av.X, { ref: i, artist: t.artist, goal: t.goal, onNavigateToArtist: m, onNavigateToDonation: d });
                }),
                aA = (e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: s,
                            headerClassName: c,
                            meta: d,
                            data: m,
                            headingVariant: _,
                            className: u,
                            ...p
                        } = e,
                        h = (0, l.useMemo)(
                            () =>
                                !i && (null == m ? void 0 : m.items)
                                    ? m.items.map((e, t) => {
                                          let { data: i } = e;
                                          return (0, r.jsx)(
                                              n.B,
                                              {
                                                  objectType: o.DomainObjectType.Donation,
                                                  objectId: i.artist.id,
                                                  objectPosX: t + 1,
                                                  objectPosY: 1,
                                                  children: (0, r.jsx)(aC, { donation: i }),
                                              },
                                              i.artist.id,
                                          );
                                      })
                                    : (0, ap.k)(a),
                            [null == m ? void 0 : m.items, a, i],
                        );
                    return (0, r.jsx)(au.x, {
                        containerClassName: s,
                        headerClassName: c,
                        headingVariant: _,
                        className: u,
                        forwardRef: t,
                        description: d.description,
                        viewAllActionLink: d.viewAllActionLink,
                        title: d.title,
                        ...p,
                        children: h,
                    });
                },
                ab = (0, l.forwardRef)((e, t) => (0, r.jsx)(aA, { forwardRef: t, ...e }));
            var aj = i(88021),
                aT = i(96817),
                aN = i(53279),
                aI = i.n(aN);
            let af = (e) => {
                    let { isActive: t, className: i } = e;
                    return (0, r.jsx)(tf.W, { isActive: t, className: (0, c.$)(aI().root, i) });
                },
                aL = (0, d.PA)((e) => {
                    let { className: t, vibe: i } = e,
                        { formatMessage: a } = (0, m.A)(),
                        { screen: s } = (0, is.j)(),
                        o = null == s ? void 0 : s.pageIdForFrom,
                        { block: n } = (0, is.j)(),
                        d = null == n ? void 0 : n.blockIdForFrom,
                        _ = (0, u.D)(),
                        { toggleTrue: p, toggleFalse: x, state: C } = (0, tm.e)(!1),
                        { freeAccess: A } = (0, k.g)(),
                        b = i.title.length > 26,
                        { isPlaying: T, togglePlay: N } = (0, tv.B)({ seeds: i.seeds, pageIdForFrom: o, blockIdForFrom: d }),
                        I = (0, h.g)(),
                        f = (0, l.useCallback)(
                            (e) => {
                                A.isVibeStartRestricted ||
                                    ((0, Z.P)(e, aI().ripple),
                                    p(),
                                    N()
                                        .then(() => {
                                            T || I();
                                        })
                                        .finally(x));
                            },
                            [x, p, N, T, I, A.isVibeStartRestricted],
                        ),
                        L = (0, l.useMemo)(() => {
                            var e, t;
                            return {
                                '--vibe-button-background': null == (e = i.colors) ? void 0 : e.average,
                                '--vibe-button-text-color': null == (t = i.colors) ? void 0 : t.waveText,
                            };
                        }, [i.colors]),
                        S = T ? 'pause' : 'play',
                        g = T ? v.e8.landing.VIBE_DISCOVERY_ITEM_PAUSE_ICON : v.e8.landing.VIBE_DISCOVERY_ITEM_PLAY_ICON,
                        y = (0, l.useCallback)(
                            () =>
                                (0, r.jsxs)(aT.$, {
                                    style: L,
                                    withRipple: !1,
                                    withHover: !1,
                                    variant: 'text',
                                    onClick: f,
                                    className: (0, c.$)(aI().root, aI().button, { [aI().button_loading]: C }, t),
                                    ref: _,
                                    'data-test-id': v.e8.landing.VIBE_DISCOVERY_ITEM,
                                    children: [
                                        (0, r.jsx)(t_._V, {
                                            className: aI().image,
                                            withAvatarReplace: !0,
                                            withFallback: !1,
                                            src: i.backgroundImageUrl,
                                            withAspectRatio: !0,
                                            size: 400,
                                            fit: 'cover',
                                        }),
                                        (0, r.jsxs)('span', {
                                            className: aI().textContainer,
                                            children: [
                                                (0, r.jsx)(j.HL, {
                                                    className: aI().subtitle,
                                                    variant: 'span',
                                                    type: 'controls',
                                                    size: 's',
                                                    weight: 'bold',
                                                    children: i.getDescription(a({ id: 'entity-names.my-vibe' })),
                                                }),
                                                (0, r.jsxs)(j.HL, {
                                                    className: (0, c.$)(aI().title, { [aI().title_long]: b }),
                                                    variant: 'span',
                                                    size: 's',
                                                    weight: 'bold',
                                                    lineClamp: 2,
                                                    children: [(0, r.jsx)(t4.I, { className: aI().icon, size: 'xxs', variant: S, 'data-test-id': g }), i.title],
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            [t, a, f, g, S, b, C, _, L, i],
                        );
                    return (0, r.jsx)(tx.S, {
                        isEnabled: A.isVibeStartRestricted,
                        placement: 'top',
                        textVariant: 'vibe',
                        vibeTextVariant: i.stationType,
                        renderChildren: y,
                    });
                });
            var aS = i(48840),
                ag = i.n(aS);
            let ay = (e) => {
                    let { forwardRef: t, items: i, itemClassName: a, containerClassName: s, ariaLabelledBy: l } = e;
                    return (0, r.jsx)(V.F, {
                        ref: t,
                        className: s,
                        itemClassName: (0, c.$)(ag().item, ag().important, a),
                        'aria-labelledby': l,
                        children:
                            null == i
                                ? void 0
                                : i.map((e, t) =>
                                      (0, r.jsx)(
                                          n.B,
                                          {
                                              objectType: o.DomainObjectType.Wave,
                                              objectId: e.stationId,
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, r.jsx)(aL, { vibe: e }),
                                          },
                                          e.stationId,
                                      ),
                                  ),
                    });
                },
                ak = (e) => {
                    let { forwardRef: t, isActive: i, itemClassName: a, containerClassName: s, ariaLabelledBy: l, length: o } = e;
                    return (0, r.jsx)(V.F, {
                        ref: t,
                        className: s,
                        itemClassName: (0, c.$)(ag().item, ag().important, a),
                        'aria-labelledby': l,
                        children: Array.from({ length: o }, (e, t) => (0, r.jsx)(af, { isActive: i }, t)),
                    });
                },
                aE = (0, l.forwardRef)((e, t) => (0, r.jsx)(ay, { forwardRef: t, ...e })),
                aR = (0, l.forwardRef)((e, t) => (0, r.jsx)(ak, { forwardRef: t, ...e }));
            var aw = i(61945),
                aP = i.n(aw);
            let aO = (e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: s,
                            headerClassName: o,
                            meta: n,
                            data: d,
                            className: m,
                            headingVariant: _,
                            ...u
                        } = e,
                        p = (0, l.useId)(),
                        h = (0, l.useRef)(null),
                        { shouldHideControls: v } = (0, aj.Y)(h),
                        x = !!(n.description || n.title || !v),
                        C = (0, l.useMemo)(
                            () =>
                                i
                                    ? (0, r.jsx)(aR, { isActive: a, ref: h, containerClassName: s, ariaLabelledBy: p, length: 9 })
                                    : (0, r.jsx)(aE, { ref: h, containerClassName: s, ariaLabelledBy: p, items: null == d ? void 0 : d.items }),
                            [null == d ? void 0 : d.items, a, i, s, p],
                        );
                    return (0, r.jsxs)('section', {
                        className: (0, c.$)(aP().root, m),
                        ref: t,
                        ...(0, B.OZ)(u),
                        children: [
                            x &&
                                (0, r.jsx)(U.T, {
                                    className: o,
                                    title: n.title,
                                    description: n.description,
                                    labeledForId: p,
                                    viewAllActionLink: n.viewAllActionLink,
                                    controls: (0, r.jsx)(W.X, { className: aP().controls, carouselRef: h }),
                                    headingVariant: _,
                                    withDescription: !!n.description,
                                }),
                            C,
                        ],
                    });
                },
                aD = (0, l.forwardRef)((e, t) => (0, r.jsx)(aO, { forwardRef: t, ...e }));
            var aM = i(9319),
                aB = i.n(aM);
            let aV = (e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: s,
                            headerClassName: d,
                            meta: m,
                            data: _,
                            className: u,
                            headingVariant: p,
                            ...h
                        } = e,
                        v = (0, l.useId)(),
                        x = (0, l.useRef)(null),
                        { shouldHideControls: C } = (0, aj.Y)(x),
                        A = !!(m.description || m.title || !C),
                        b = (0, l.useMemo)(() => {
                            var e;
                            return i
                                ? (0, r.jsx)(V.F, {
                                      ref: x,
                                      itemClassName: (0, c.$)(aB().item, aB().important),
                                      className: s,
                                      'aria-labelledby': ''.concat(v, ' ').concat(v, '-description'),
                                      children: (0, e3.k)({ isActive: a, centered: !0 }),
                                  })
                                : (0, r.jsx)(V.F, {
                                      ref: x,
                                      itemClassName: (0, c.$)(aB().item, aB().important),
                                      className: s,
                                      'aria-labelledby': ''.concat(v, ' ').concat(v, '-description'),
                                      children:
                                          null == _ || null == (e = _.items)
                                              ? void 0
                                              : e.map((e, t) =>
                                                    (0, r.jsx)(
                                                        n.B,
                                                        {
                                                            objectType: o.DomainObjectType.Wave,
                                                            objectId: e.stationId,
                                                            objectPosX: t + 1,
                                                            objectPosY: 1,
                                                            children: (0, r.jsx)(ir.y, { vibe: e }),
                                                        },
                                                        e.stationId,
                                                    ),
                                                ),
                                  });
                        }, [null == _ ? void 0 : _.items, a, i, s, v]);
                    return (0, r.jsxs)('section', {
                        className: (0, c.$)(aB().root, u),
                        ref: t,
                        ...(0, B.OZ)(h),
                        children: [
                            A &&
                                (0, r.jsx)(U.T, {
                                    className: d,
                                    title: m.title,
                                    description: m.description,
                                    labeledForId: v,
                                    viewAllActionLink: m.viewAllActionLink,
                                    controls: (0, r.jsx)(W.X, { className: aB().controls, carouselRef: x }),
                                    headingVariant: p,
                                    withDescription: !!m.description,
                                }),
                            b,
                        ],
                    });
                },
                aU = (0, l.forwardRef)((e, t) => (0, r.jsx)(aV, { forwardRef: t, ...e }));
            var aW = i(50493),
                az = i(9523),
                aH = i.n(az);
            let aK = (0, d.PA)((e) => {
                    let { forwardRef: t, isShimmerVisible: i, isShimmerActive: a, headerClassName: s, meta: l, data: o, headingVariant: n, className: c, ...d } = e,
                        { artist: _ } = (0, k.g)(),
                        { formatMessage: u } = (0, m.A)(),
                        p = (0, ew.L)(() => {
                            if (!o) return;
                            let e = [];
                            return (
                                o.tracksCount && e.push(u({ id: 'entity-names.tracks-count' }, { value: o.tracksCount })),
                                o.collectionAlbumCount && e.push(u({ id: 'entity-names.albums-count' }, { value: o.collectionAlbumCount })),
                                e.join(' • ')
                            );
                        });
                    return (0, r.jsx)('section', {
                        ref: t,
                        className: c,
                        ...(0, B.OZ)(d),
                        children: (0, r.jsx)(U.T, {
                            className: s,
                            title: l.title,
                            coverUrl: 'avatars.mds.yandex.net/get-music-misc/2419084/img.65faec7dd0866004f49a38bc/%%',
                            controls: !1,
                            viewAllActionLink: null == o ? void 0 : o.href(_.id),
                            coverContainerClassName: aH().cover,
                            shimmerCoverClassName: aH().shimmerCover,
                            headingVariant: n,
                            titleLineClamp: 1,
                            withDescription: !0,
                            description: p,
                            isShimmerActive: a,
                            isShimmerVisible: i,
                        }),
                    });
                }),
                aY = (0, l.forwardRef)((e, t) => (0, r.jsx)(aK, { forwardRef: t, ...e }));
            var aF = i(44131),
                a$ = i.n(aF);
            let aG = (0, d.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: s,
                            headerClassName: d,
                            meta: m,
                            data: _,
                            headingVariant: u,
                            className: p,
                            ...h
                        } = e,
                        v = (0, e2.zb)(0),
                        x = (0, l.useId)(),
                        C = (0, l.useRef)(null),
                        A = (0, l.useId)(),
                        b = (0, l.useMemo)(
                            () =>
                                i
                                    ? (0, r.jsx)(V.F, {
                                          ref: C,
                                          itemClassName: (0, c.$)(a$().item, a$().important),
                                          className: s,
                                          'aria-labelledby': ''.concat(x, ' ').concat(x, '-description'),
                                          children: (0, e3.k)({ isActive: a }),
                                      })
                                    : null == _
                                      ? void 0
                                      : _.items.map((e) =>
                                            (0, r.jsx)(
                                                e2.Kp,
                                                {
                                                    name: e.tab.id,
                                                    value: v.value,
                                                    elementId: A,
                                                    children: (0, r.jsx)(V.F, {
                                                        ref: C,
                                                        itemClassName: (0, c.$)(a$().item, a$().important),
                                                        className: s,
                                                        'aria-labelledby': ''.concat(x, ' ').concat(x, '-description'),
                                                        children: e.data.map((e, t) =>
                                                            (0, r.jsx)(
                                                                n.B,
                                                                {
                                                                    objectType: o.DomainObjectType.Album,
                                                                    objectId: String(e.id),
                                                                    objectPosX: t + 1,
                                                                    objectPosY: 1,
                                                                    children: (0, r.jsx)(eP.a, { contentLinesCount: 3, album: e }),
                                                                },
                                                                e.id,
                                                            ),
                                                        ),
                                                    }),
                                                },
                                                e.tab.id,
                                            ),
                                        ),
                            [i, null == _ ? void 0 : _.items, s, x, a, v.value, A],
                        );
                    return (0, r.jsxs)('section', {
                        className: (0, c.$)(a$().root, p),
                        ref: t,
                        ...(0, B.OZ)(h),
                        children: [
                            (0, r.jsx)(n.B, {
                                objectType: o.DomainObjectType.Shortcut,
                                objectId: String(m.viewAllActionLink),
                                objectPosX: 1,
                                objectPosY: 1,
                                children: (0, r.jsx)(U.T, {
                                    className: (0, c.$)(d, a$().header, a$().important),
                                    title: m.title,
                                    description: m.description,
                                    labeledForId: x,
                                    viewAllActionLink: m.viewAllActionLink,
                                    controls: (0, r.jsx)(W.X, { className: a$().controls, carouselRef: C }),
                                    headingVariant: u,
                                    withDescription: !!m.description,
                                }),
                            }),
                            (0, r.jsx)(e4.wI, {
                                isShimmerVisible: i,
                                className: (0, c.$)(s, a$().tabCarousel, a$().important),
                                elementId: A,
                                shimmer: (0, r.jsx)(e4.nR, { isActive: a, className: (0, c.$)(s, a$().tabCarousel, a$().important) }),
                                'aria-labelledby': x,
                                ...v,
                                children:
                                    null == _
                                        ? void 0
                                        : _.items.map((e) => {
                                              let { tab: t } = e;
                                              return (0, r.jsx)(
                                                  e9.o,
                                                  {
                                                      value: t.id,
                                                      'aria-label': t.title,
                                                      title: t.title,
                                                      covers: t.covers,
                                                      className: (0, c.$)(a$().tab, a$().important),
                                                      withCovers: !0,
                                                  },
                                                  t.id,
                                              );
                                          }),
                            }),
                            b,
                        ],
                    });
                }),
                aX = (0, l.forwardRef)((e, t) => (0, r.jsx)(aG, { forwardRef: t, ...e }));
            var aZ = i(85614),
                aQ = i(38487),
                aq = i.n(aQ);
            let aJ = (e) => {
                    var t;
                    let { containerClassName: i, meta: a, data: s, forwardRef: o, isShimmerVisible: n, isShimmerActive: c, headingVariant: d } = e,
                        m = (0, l.useMemo)(() => {
                            if (n) {
                                var e;
                                return (0, aZ.q)({
                                    className: aq().root,
                                    shimmerClassName: aq().shimmer,
                                    isActive: c,
                                    count: (null == (e = a.source) ? void 0 : e.countWeb) || 10,
                                    minWidth: 30,
                                    maxWidth: 70,
                                });
                            }
                            return (0, r.jsx)('div', {
                                className: aq().root,
                                children:
                                    null == s
                                        ? void 0
                                        : s.items.map((e) =>
                                              (0, r.jsx)(
                                                  U.T,
                                                  { titleLineClamp: 1, title: e.data.title, viewAllActionLink: e.data.viewAllActionLink, headingVariant: d },
                                                  e.key,
                                              ),
                                          ),
                            });
                        }, [null == s ? void 0 : s.items, d, c, n, null == (t = a.source) ? void 0 : t.countWeb]);
                    return (0, r.jsx)('section', { ref: o, title: a.title, className: i, 'data-test-id': v.e8.landing.ITEM_LIST, children: m });
                },
                a0 = (0, l.forwardRef)((e, t) => (0, r.jsx)(aJ, { forwardRef: t, ...e }));
            var a1 = i(61543),
                a8 = i.n(a1),
                a2 = i(95631),
                a3 = i.n(a2);
            let a9 = (0, d.PA)((e) => {
                    let { title: t, subtitle: i, link: a, testId: s, icon: o, covers: n, navigateTo: c } = e,
                        {
                            settings: { isMobile: d },
                        } = (0, k.g)(),
                        m = (0, p.S)(),
                        _ = (0, u.D)(),
                        h = (0, l.useMemo)(() => {
                            if (0 !== n.length)
                                return (0, r.jsx)('div', {
                                    className: a3().covers,
                                    children: n.map((e, t) =>
                                        (0, r.jsx)(
                                            b.t,
                                            {
                                                className: a3().coverContainer,
                                                radius: 'xs',
                                                'data-test-id': v.e8.landing.LIKES_HISTORY_COVERS,
                                                children: (0, r.jsx)(t_._V, { size: 80, className: a3().cover, src: e.uri, fit: 'cover', withAvatarReplace: !0 }),
                                            },
                                            t,
                                        ),
                                    ),
                                });
                        }, [n]),
                        x = (0, l.useCallback)(() => {
                            m({ to: c });
                        }, [c, m]);
                    return (0, r.jsx)('div', {
                        ref: _,
                        className: a3().root,
                        'data-test-id': s,
                        children: (0, r.jsxs)(w.N, {
                            className: a3().link,
                            href: a,
                            onClick: x,
                            children: [
                                (0, r.jsxs)('div', {
                                    className: a3().start,
                                    children: [
                                        o,
                                        (0, r.jsxs)('div', {
                                            className: a3().textContainer,
                                            children: [
                                                (0, r.jsxs)(j.DZ, {
                                                    className: a3().title,
                                                    size: d ? 'xs' : 'm',
                                                    variant: 'h2',
                                                    'data-test-id': v.e8.landing.LIKES_HISTORY_TITLE,
                                                    children: [t, (0, r.jsx)(t4.I, { className: a3().titleIcon, size: 'xs', variant: 'arrowRight' })],
                                                }),
                                                (0, r.jsx)(j.HL, {
                                                    className: a3().subtitle,
                                                    size: 'm',
                                                    variant: 'div',
                                                    lineClamp: 1,
                                                    'data-test-id': v.e8.landing.LIKES_HISTORY_SUBTITLE,
                                                    children: i,
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                                h,
                            ],
                        }),
                    });
                }),
                a4 = (e) => {
                    let { isActive: t } = e;
                    return (0, r.jsx)(tf.W, { isActive: t, className: a3().root, height: 82 });
                },
                a5 = (e) => {
                    let { forwardRef: t, isShimmerVisible: i, isShimmerActive: a, data: s, ...c } = e,
                        { formatMessage: d } = (0, m.A)(),
                        _ = (0, l.useMemo)(() => {
                            var e;
                            return (null == s ? void 0 : s.favorites) && s.history && !i
                                ? [
                                      (0, r.jsx)(
                                          n.B,
                                          {
                                              objectType: o.DomainObjectType.Playlist,
                                              objectId: null != (e = s.favorites.id) ? e : '',
                                              objectPosX: 1,
                                              objectPosY: 1,
                                              children: (0, r.jsx)(a9, {
                                                  title: s.favorites.title,
                                                  subtitle: d({ id: 'entity-names.number-of-tracks' }, { counter: s.favorites.count }),
                                                  link: s.favorites.url,
                                                  navigateTo: o.AppScreen.PlaylistScreen,
                                                  testId: v.e8.landing.LIKES_BLOCK,
                                                  icon: (0, r.jsx)(b.t, {
                                                      className: a8().favoritesCoverContainer,
                                                      radius: 'm',
                                                      children: (0, r.jsx)(t_._V, {
                                                          className: a8().favoritesCover,
                                                          size: 80,
                                                          src: s.favorites.cover.uri,
                                                          fit: 'cover',
                                                          withAvatarReplace: !0,
                                                          alt: s.favorites.title,
                                                      }),
                                                  }),
                                                  covers: s.favorites.trackCovers,
                                              }),
                                          },
                                          s.favorites.id,
                                      ),
                                      (0, r.jsx)(
                                          n.B,
                                          {
                                              objectType: o.DomainObjectType.Shortcut,
                                              objectId: s.history.id,
                                              objectPosX: 2,
                                              objectPosY: 1,
                                              children: (0, r.jsx)(a9, {
                                                  title: s.history.title,
                                                  subtitle: s.history.artists.join(', '),
                                                  link: s.history.url,
                                                  navigateTo: o.AppScreen.MusicHistoryScreen,
                                                  testId: v.e8.landing.HISTORY_BLOCK,
                                                  icon: (0, r.jsx)(b.t, {
                                                      className: a8().historyIconContainer,
                                                      radius: 'm',
                                                      children: (0, r.jsx)(t4.I, { className: a8().historyIcon, variant: 'history', size: 'm' }),
                                                  }),
                                                  covers: s.history.trackCovers,
                                              }),
                                          },
                                          s.history.id,
                                      ),
                                  ]
                                : [(0, r.jsx)(a4, { isActive: a }, 0), (0, r.jsx)(a4, { isActive: a }, 1)];
                        }, [null == s ? void 0 : s.favorites, null == s ? void 0 : s.history, i, d, a]);
                    return (0, r.jsx)('section', {
                        ref: t,
                        className: a8().root,
                        ...(0, B.OZ)(c),
                        children: (0, r.jsx)(V.F, { className: a8().carousel, itemClassName: a8().carouselItem, children: _ }),
                    });
                },
                a7 = (0, l.forwardRef)((e, t) => (0, r.jsx)(a5, { forwardRef: t, ...e }));
            var a6 = i(84273),
                se = i(64843),
                st = i.n(se);
            let si = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: s,
                        headerClassName: l,
                        meta: o,
                        data: n,
                        headingVariant: c,
                        className: d,
                        ...m
                    } = e;
                    return (0, r.jsx)(eZ.O, {
                        className: d,
                        ...m,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: s,
                        headerClassName: l,
                        title: o.title,
                        description: o.description,
                        viewAllActionLink: o.viewAllActionLink,
                        itemClassName: st().item,
                        showShimmerInfo: !1,
                        ref: t,
                        headingVariant: c,
                        'data-test-id': v.e8.landing.MIXES_BLOCK,
                        children:
                            null == n
                                ? void 0
                                : n.items.map((e) =>
                                      (0, r.jsx)(
                                          a6.N,
                                          { title: e.title, weblink: e.weblink, covers: e.covers, imagesLayoutType: e.imagesLayoutType, headingVariant: 'h3' },
                                          e.id,
                                      ),
                                  ),
                    });
                },
                sa = (0, l.forwardRef)((e, t) => (0, r.jsx)(si, { forwardRef: t, ...e }));
            var ss = i(32094),
                sr = i(1698),
                sl = i(48711),
                so = i.n(sl);
            let sn = (e) => {
                    var t;
                    let {
                            forwardRef: i,
                            headerClassName: a,
                            meta: s,
                            data: d,
                            headingVariant: m,
                            isShimmerActive: _,
                            containerClassName: u,
                            isShimmerVisible: p,
                            className: h,
                            ...v
                        } = e,
                        x = (0, l.useId)(),
                        C = (0, l.useMemo)(() => {
                            if (p) {
                                var e;
                                return (0, r.jsx)(sr.e, {
                                    itemClassName: (0, c.$)(so().item, so().important, so().shimmerWithSubcover),
                                    isActive: _,
                                    centered: !0,
                                    withInfo: !0,
                                    withSubcover: !0,
                                    count: null == (e = s.source) ? void 0 : e.count,
                                });
                            }
                            return null == d
                                ? void 0
                                : d.items.map((e, t) =>
                                      (0, r.jsx)(
                                          n.B,
                                          {
                                              objectType: o.DomainObjectType.Shortcut,
                                              objectId: String(e.id),
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, r.jsx)(
                                                  ss.V,
                                                  {
                                                      linkClassName: (0, c.$)(so().item, so().important),
                                                      title: e.title,
                                                      weblink: e.weblink,
                                                      covers: e.covers,
                                                      captionVariant: 'h3',
                                                  },
                                                  e.id,
                                              ),
                                          },
                                          e.id,
                                      ),
                                  );
                        }, [_, p, null == d ? void 0 : d.items, null == (t = s.source) ? void 0 : t.count]);
                    return (0, r.jsxs)('section', {
                        ref: i,
                        className: h,
                        ...(0, B.OZ)(v),
                        children: [
                            (0, r.jsx)(U.T, {
                                className: (0, c.$)(so().header, a),
                                labeledForId: x,
                                title: s.title,
                                viewAllActionLink: s.viewAllActionLink,
                                headingVariant: m,
                            }),
                            (0, r.jsx)('div', { className: (0, c.$)(so().mixesGrid, u), children: C }),
                        ],
                    });
                },
                sc = (0, l.forwardRef)((e, t) => (0, r.jsx)(sn, { forwardRef: t, ...e }));
            var sd = i(41927),
                sm = i.n(sd);
            let s_ = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: s,
                        headerClassName: l,
                        meta: c,
                        data: d,
                        headingVariant: m,
                        className: _,
                        ...u
                    } = e;
                    return (0, r.jsx)(eZ.O, {
                        className: _,
                        ...u,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        isShimmerWithSubcover: !0,
                        isShimmerCentered: !0,
                        shimmerClassName: sm().shimmer,
                        containerClassName: s,
                        headerClassName: l,
                        title: c.title,
                        description: c.description,
                        viewAllActionLink: c.viewAllActionLink,
                        itemClassName: sm().item,
                        showShimmerInfo: !0,
                        ref: t,
                        headingVariant: m,
                        'data-test-id': v.e8.landing.MIXES_MUSIC,
                        children:
                            null == d
                                ? void 0
                                : d.items.map((e, t) =>
                                      (0, r.jsx)(
                                          n.B,
                                          {
                                              objectType: o.DomainObjectType.Shortcut,
                                              objectId: String(e.id),
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, r.jsx)(
                                                  ss.V,
                                                  { linkClassName: sm().item, title: e.title, weblink: e.weblink, covers: e.covers, captionVariant: 'h3' },
                                                  e.id,
                                              ),
                                          },
                                          e.id,
                                      ),
                                  ),
                    });
                },
                su = (0, l.forwardRef)((e, t) => (0, r.jsx)(s_, { forwardRef: t, ...e }));
            var sp = i(52461),
                sh = i.n(sp),
                sv = i(51128),
                sx = i.n(sv);
            let sC = (e) => {
                    let { isActive: t } = e;
                    return (0, r.jsx)(tf.W, { isActive: t, className: sx().root });
                },
                sA = (0, d.PA)((e) => {
                    var t, i;
                    let { neuromusic: a } = e,
                        { from: s } = (0, f.f)(),
                        { isPlaying: o, togglePlay: n } = (0, y.D)({
                            playContextParams: { contextData: { type: x.K.Generative, meta: { id: a.stationId }, from: s }, loadContextMeta: !0 },
                        }),
                        d = (0, l.useCallback)(
                            (e) => {
                                ((0, Z.P)(e, sx().ripple), n());
                            },
                            [n],
                        ),
                        m = (0, l.useMemo)(() => {
                            var e, t;
                            return {
                                '--neuromusic-button-background': null == a || null == (e = a.style) ? void 0 : e.backgroundColor,
                                '--neuromusic-button-color': null == a || null == (t = a.style) ? void 0 : t.titleColor,
                            };
                        }, [null == a || null == (t = a.style) ? void 0 : t.backgroundColor, null == a || null == (i = a.style) ? void 0 : i.titleColor]),
                        _ = o ? v.e8.landing.NEUROMUSIC_BLOCK_ITEM_PAUSE_ICON : v.e8.landing.NEUROMUSIC_BLOCK_ITEM_PLAY_ICON;
                    return (0, r.jsx)(aT.$, {
                        style: m,
                        withRipple: !1,
                        withHover: !1,
                        variant: 'text',
                        onClick: d,
                        className: (0, c.$)(sx().root, sx().button),
                        'data-test-id': v.e8.landing.NEUROMUSIC_BLOCK_ITEM,
                        children: (0, r.jsxs)('div', {
                            className: sx().textContainer,
                            children: [
                                (0, r.jsx)(t4.I, { className: sx().icon, size: 'xxs', variant: o ? 'pause' : 'play', 'data-test-id': _ }),
                                (0, r.jsx)(j.HL, { className: sx().title, variant: 'span', size: 's', weight: 'bold', lineClamp: 1, children: a.title }),
                            ],
                        }),
                    });
                }),
                sb = (e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: s,
                            headerClassName: o,
                            meta: n,
                            data: d,
                            className: m,
                            headingVariant: _,
                            ...u
                        } = e,
                        p = (0, l.useId)(),
                        h = (0, l.useRef)(null),
                        v = (0, l.useMemo)(
                            () =>
                                i
                                    ? Array.from({ length: 3 }, (e, t) => (0, r.jsx)(sC, { isActive: a }, t))
                                    : null == d
                                      ? void 0
                                      : d.items.map((e, t) => (0, r.jsx)(sA, { neuromusic: e }, t)),
                            [null == d ? void 0 : d.items, a, i],
                        );
                    return (0, r.jsxs)('section', {
                        ref: t,
                        className: (0, c.$)(sh().root, m),
                        ...(0, B.OZ)(u),
                        children: [
                            (0, r.jsx)(U.T, {
                                className: o,
                                labeledForId: p,
                                title: n.title,
                                description: n.description,
                                controls: (0, r.jsx)(W.X, { className: sh().controls, carouselRef: h }),
                                headingVariant: _,
                                withDescription: !!n.description,
                            }),
                            (0, r.jsx)(V.F, { ref: h, itemClassName: (0, c.$)(sh().item, sh().important), className: s, 'aria-labelledby': p, children: v }),
                        ],
                    });
                },
                sj = (0, l.forwardRef)((e, t) => (0, r.jsx)(sb, { forwardRef: t, ...e }));
            var sT = i(29008),
                sN = i(57934),
                sI = i(56446),
                sf = i(19038);
            let sL = /^#[a-fA-F\d]{2}[a-fA-F\d]{2}[a-fA-F\d]{2}$/i;
            var sS = i(63650),
                sg = i.n(sS);
            let sy = (e) => {
                    let { artistId: t, artistName: i, artistUrl: a, objectPosX: s, onNavigate: l } = e,
                        c = (0, p.S)(),
                        d = (0, A.c)((e) => {
                            (c({ to: o.AppScreen.ArtistScreen }), l(e));
                        });
                    return (0, r.jsx)(n.B, {
                        objectType: o.DomainObjectType.Artist,
                        objectId: t,
                        objectPosX: s,
                        objectPosY: 1,
                        children: (0, r.jsx)(w.N, { className: sg().fade, 'aria-label': i, href: a, onClick: d }),
                    });
                },
                sk = (0, d.PA)((e) => {
                    var t, i, a, s;
                    let { album: n, releaseDate: c, coverColor: d, coverUri: _, objectPosX: p } = e,
                        h = null == n || null == (t = n.artists) ? void 0 : t[0],
                        { formatDate: C } = (0, m.A)(),
                        { trailer: T } = (0, k.g)(),
                        L = (0, u.D)(),
                        S = (0, g.Z)(null != (a = null == h ? void 0 : h.url) ? a : ''),
                        y = (0, ax.S)({ artist: h, callback: S }),
                        R = (0, sN.F)(),
                        w = (0, sT.r)(n.type),
                        P = (0, I.P)(),
                        { from: O, utmLink: D } = (0, f.f)({ contextId: n.id, contextType: x.K.Album }),
                        M = (0, A.c)((e) => {
                            if (P()) {
                                (e.stopPropagation(), e.preventDefault());
                                return;
                            }
                            (null == n ? void 0 : n.id) && (e.stopPropagation(), T.openAlbumTrailer(n.id), R(o.DomainObjectType.Album, String(n.id)));
                        }),
                        V = (0, l.useMemo)(() => {
                            var e;
                            if (null == n || null == (e = n.trailer) ? void 0 : e.isAvailable)
                                return (0, r.jsx)(sf.L, {
                                    children: (0, r.jsx)(sI.k, { variant: 'text', iconSize: 'xs', className: sg().trailerButton, withRipple: !1, onClick: M }),
                                });
                        }, [null == n || null == (i = n.trailer) ? void 0 : i.isAvailable, M]),
                        U = (0, l.useMemo)(() => {
                            if (c)
                                return (0, r.jsxs)(j.HL, {
                                    variant: 'span',
                                    type: 'text',
                                    size: 's',
                                    weight: 'medium',
                                    className: sg().descriptionContainer,
                                    children: [
                                        (0, r.jsx)(j.HL, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: w.toLowerCase() }),
                                        (0, r.jsx)(j.HL, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                                        (0, r.jsx)(j.HL, {
                                            variant: 'span',
                                            type: 'text',
                                            size: 's',
                                            weight: 'medium',
                                            children: C(new Date(c), { day: 'numeric', month: 'long' }),
                                        }),
                                    ],
                                });
                        }, [w, C, c]);
                    return (0, r.jsxs)('div', {
                        className: sg().root,
                        ref: L,
                        children: [
                            (0, r.jsxs)('div', {
                                className: sg().cover,
                                children: [
                                    (0, r.jsxs)(b.t, {
                                        className: sg().coverImage,
                                        radius: 'round',
                                        withShadow: !0,
                                        children: [
                                            (0, r.jsx)(E.B, {
                                                className: sg().image,
                                                src: _,
                                                alt: null == h ? void 0 : h.name,
                                                size: 300,
                                                fit: 'cover',
                                                withAvatarReplace: !0,
                                                'aria-hidden': !0,
                                            }),
                                            (0, r.jsx)('div', {
                                                className: sg().fade,
                                                style: {
                                                    background: ((e) => {
                                                        (e && sL.test(e)) || (e = '#000000');
                                                        let { r: t, g: i, b: a } = (0, B.E2)(e);
                                                        return 'linear-gradient(180.14deg, rgba('
                                                            .concat(t, ', ')
                                                            .concat(i, ', ')
                                                            .concat(a, ', 0) 30.88%, rgba(')
                                                            .concat(t, ', ')
                                                            .concat(i, ', ')
                                                            .concat(a, ', 0.4) 70.8%, rgba(')
                                                            .concat(t, ', ')
                                                            .concat(i, ', ')
                                                            .concat(a, ', 0.9) 80.88%)');
                                                    })(null == n ? void 0 : n.averageColor),
                                                },
                                            }),
                                        ],
                                    }),
                                    (0, r.jsx)(sy, {
                                        artistId: String(null != (s = null == h ? void 0 : h.id) ? s : ''),
                                        artistName: null == h ? void 0 : h.name,
                                        artistUrl: null == h ? void 0 : h.url,
                                        objectPosX: p,
                                        onNavigate: y,
                                    }),
                                    (0, r.jsx)(N.i, {
                                        className: sg().artists,
                                        lineClamp: 2,
                                        artists: null == n ? void 0 : n.artists,
                                        linkClassName: sg().artistLink,
                                        captionClassName: sg().artistCaption,
                                        variant: 'breakWord',
                                    }),
                                ],
                            }),
                            (0, r.jsx)(ee, {
                                className: sg().card,
                                album: n,
                                albumUrl: n.url,
                                from: O,
                                utmLink: D,
                                trailerButton: V,
                                description: U,
                                entityName: w,
                                coverColor: d,
                                'data-test-id': v.Kq.newRelease.NEW_RELEASE_CARD,
                            }),
                        ],
                    });
                });
            var sE = i(16559),
                sR = i.n(sE);
            let sw = (0, d.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerActive: i,
                            isShimmerVisible: a,
                            containerClassName: s,
                            headerClassName: d,
                            meta: m,
                            data: _,
                            headingVariant: u,
                            className: p,
                            ...h
                        } = e,
                        v = (0, l.useId)(),
                        x = (0, l.useRef)(null),
                        { theme: C } = (0, iy.W)(),
                        A = (0, l.useMemo)(
                            () =>
                                a
                                    ? ((e) =>
                                          Array.from({ length: 6 }, (t, i) =>
                                              (0, r.jsxs)(
                                                  'div',
                                                  {
                                                      children: [
                                                          (0, r.jsx)(tf.W, { isActive: e, radius: 'round', className: sR().shimmerImage }),
                                                          (0, r.jsx)(tf.W, { isActive: e, radius: 'l', className: sR().shimmerCard }),
                                                      ],
                                                  },
                                                  i,
                                              ),
                                          ))(i)
                                    : null == _
                                      ? void 0
                                      : _.items.map((e, t) => {
                                            let i = e.coverUriWithPlaceholder(C);
                                            return (0, r.jsx)(
                                                n.B,
                                                {
                                                    objectType: o.DomainObjectType.Album,
                                                    objectId: String(e.album.id),
                                                    objectPosX: t + 1,
                                                    objectPosY: 1,
                                                    children: (0, r.jsx)(sk, { ...e, coverUri: i, objectPosX: t + 1 }),
                                                },
                                                e.album.id,
                                            );
                                        }),
                            [null == _ ? void 0 : _.items, i, a, C],
                        );
                    return (0, r.jsxs)('section', {
                        ref: t,
                        className: (0, c.$)(sR().root, p),
                        ...(0, B.OZ)(h),
                        children: [
                            (0, r.jsx)(n.B, {
                                objectType: o.DomainObjectType.Shortcut,
                                objectId: String(m.viewAllActionLink),
                                objectPosX: 1,
                                objectPosY: 1,
                                children: (0, r.jsx)(U.T, {
                                    className: d,
                                    labeledForId: v,
                                    title: m.title,
                                    viewAllActionLink: m.viewAllActionLink,
                                    controls: (0, r.jsx)(W.X, { className: sR().controls, carouselRef: x }),
                                    headingVariant: u,
                                }),
                            }),
                            (0, r.jsx)(V.F, { ref: x, itemClassName: (0, c.$)(sR().item, sR().important), className: s, 'aria-labelledby': v, children: A }),
                        ],
                    });
                }),
                sP = (0, l.forwardRef)((e, t) => (0, r.jsx)(sw, { forwardRef: t, ...e })),
                sO = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: s,
                        headerClassName: l,
                        meta: c,
                        data: d,
                        headingVariant: m,
                        className: _,
                        ...u
                    } = e;
                    return (0, r.jsx)(eZ.O, {
                        className: _,
                        ...u,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        headerClassName: l,
                        containerClassName: s,
                        title: c.title,
                        description: c.description,
                        viewAllActionLink: c.viewAllActionLink,
                        ref: t,
                        headingVariant: m,
                        children:
                            null == d
                                ? void 0
                                : d.items.map((e, t) =>
                                      (0, r.jsx)(
                                          n.B,
                                          {
                                              objectType: o.DomainObjectType.Album,
                                              objectId: String(e.id),
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, r.jsx)(eP.a, { album: e, contentLinesCount: 3, withLikesCount: !0, withChart: !0, withAddition: !1 }),
                                          },
                                          e.id,
                                      ),
                                  ),
                    });
                },
                sD = (0, l.forwardRef)((e, t) => (0, r.jsx)(sO, { forwardRef: t, ...e })),
                sM = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: s,
                        headerClassName: l,
                        meta: c,
                        data: d,
                        headingVariant: m,
                        className: _,
                        ...u
                    } = e;
                    return (0, r.jsx)(eZ.O, {
                        className: _,
                        ...u,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        headerClassName: l,
                        containerClassName: s,
                        title: c.title,
                        description: c.description,
                        viewAllActionLink: c.viewAllActionLink,
                        ref: t,
                        headingVariant: m,
                        children:
                            null == d
                                ? void 0
                                : d.items.map((e, t) =>
                                      e.type === e8._.NON_MUSIC_ALBUM_ITEM
                                          ? (0, r.jsx)(
                                                n.B,
                                                {
                                                    objectType: o.DomainObjectType.Album,
                                                    objectId: String(e.data.id),
                                                    objectPosX: t + 1,
                                                    objectPosY: 1,
                                                    children: (0, r.jsx)(eP.a, { album: e.data, contentLinesCount: 3, withLikesCount: !0 }),
                                                },
                                                e.data.id,
                                            )
                                          : (0, r.jsx)(
                                                n.B,
                                                {
                                                    objectType: o.DomainObjectType.Playlist,
                                                    objectId: String(e.data.id),
                                                    objectPosX: t + 1,
                                                    objectPosY: 1,
                                                    children: (0, r.jsx)(tV.B, { playlist: e.data, contentLinesCount: 3 }),
                                                },
                                                e.data.id,
                                            ),
                                  ),
                    });
                },
                sB = (0, l.forwardRef)((e, t) => (0, r.jsx)(sM, { forwardRef: t, ...e }));
            var sV = i(32506),
                sU = i(69463),
                sW = i.n(sU);
            let sz = (e) => {
                    let { forwardRef: t, containerClassName: i, id: a, meta: s, ...l } = e,
                        { formatMessage: d } = (0, m.A)();
                    return (0, r.jsx)('section', {
                        ref: t,
                        className: (0, c.$)(sW().root, i),
                        ...(0, B.OZ)(l),
                        children: (0, r.jsx)(
                            n.B,
                            {
                                objectType: o.DomainObjectType.Text,
                                objectId: a,
                                objectPosX: 1,
                                objectPosY: 1,
                                children: (0, r.jsx)(sV.F, { textButton: d({ id: 'interface-actions.further' }), meta: s }),
                            },
                            a,
                        ),
                    });
                },
                sH = (0, l.forwardRef)((e, t) => (0, r.jsx)(sz, { forwardRef: t, ...e })),
                sK = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: s,
                        headerClassName: l,
                        meta: c,
                        data: d,
                        headingVariant: m,
                        className: _,
                        ...u
                    } = e;
                    return (0, r.jsx)(eZ.O, {
                        className: _,
                        ...u,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        headerClassName: l,
                        containerClassName: s,
                        title: c.title,
                        description: c.description,
                        viewAllActionLink: c.viewAllActionLink,
                        ref: t,
                        headingVariant: m,
                        children:
                            null == d
                                ? void 0
                                : d.items.map((e, t) =>
                                      (0, r.jsx)(
                                          n.B,
                                          {
                                              objectType: o.DomainObjectType.Playlist,
                                              objectId: e.data.playlist.id,
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, r.jsx)(tV.B, { playlist: e.data.playlist, customDescription: e.data.description, contentLinesCount: 4 }),
                                          },
                                          e.data.playlist.key,
                                      ),
                                  ),
                    });
                },
                sY = (0, l.forwardRef)((e, t) => (0, r.jsx)(sK, { forwardRef: t, ...e }));
            var sF = i(31893),
                s$ = i(82457),
                sG = i(76843);
            let sX = (e) => {
                    let { items: t, playlistId: i, playlistUuid: a, from: s, utmLink: l } = e;
                    return t.slice(0, 8).map((e, c) => {
                        let d,
                            { objectPosX: m, objectPosY: _ } = (0, eu.$)({ index: c, count: t.length }),
                            u =
                                ((d = e.id),
                                {
                                    contextData: { type: x.K.Playlist, meta: { id: i, uuid: a }, from: s, utmLink: l, completeEntitesDataByLoadedMeta: !0 },
                                    queueParams: { index: c, entityId: d },
                                    loadContextMeta: !0,
                                    entitiesData: t.map((e) => (0, s$.l)(e.id, e.albumId ? String(e.albumId) : void 0)),
                                });
                        return (0, r.jsx)(
                            n.B,
                            {
                                objectType: o.DomainObjectType.Track,
                                objectId: e.id,
                                objectPosX: m,
                                objectPosY: _,
                                children: e.isTrackNonMusic
                                    ? (0, r.jsx)(sG.K, { track: e, playContextParams: u, withPodcastName: !0, withTimeLeftText: !1 })
                                    : (0, r.jsx)(eN.K, { track: e, playContextParams: u }),
                            },
                            e.id,
                        );
                    });
                },
                sZ = { src: '/_next/static/media/heart.602389ae.png' };
            var sQ = i(64621),
                sq = i.n(sQ);
            let sJ = (0, d.PA)(() => {
                var e, t;
                let { vibe: i, freeAccess: a, experiments: s } = (0, k.g)(),
                    { screen: o, block: n } = (0, is.j)(),
                    c = null == o ? void 0 : o.pageIdForFrom,
                    { blockIdForFrom: d } = null != n ? n : {},
                    u = (0, g.Z)(i_.Z.main.href),
                    { formatMessage: p } = (0, m.A)(),
                    h = p({ id: 'vibe-actions.play-vibe' }),
                    x = !s.checkExperiment(ep.z.WebNextProductWithoutRecommendation, 'on'),
                    { isPlaying: C, togglePlay: A } = (0, tv.B)({
                        seeds: null != (t = null == (e = i.meta) ? void 0 : e.seeds) ? t : [],
                        pageIdForFrom: c,
                        blockIdForFrom: d,
                    });
                (0, l.useEffect)(
                    () => () => {
                        i.reset();
                    },
                    [i],
                );
                let b = (0, l.useCallback)(() => {
                        a.isVibeStartRestricted || (C || A(), u());
                    }, [a.isVibeStartRestricted, C, u, A]),
                    T = (0, l.useCallback)(
                        () =>
                            (0, r.jsx)(aT.$, {
                                withRipple: !0,
                                radius: 'xxxl',
                                size: 'l',
                                color: 'primary',
                                className: sq().myWaveButton,
                                'aria-label': h,
                                onClick: b,
                                'data-test-id': v.e8.landing.COLLECTION_PLAYLIST_WITH_LIKES_EMPTY_BLOCK_MY_VIBE_BUTTON,
                                children: (0, r.jsx)(j.HL, {
                                    variant: 'span',
                                    size: 'm',
                                    children: (0, r.jsx)(j.HL, { variant: 'span', size: 'm', weight: 'medium', className: sq().myWaveButtonText, children: h }),
                                }),
                            }),
                        [h, b],
                    );
                return (
                    x && i.isNeededToLoad && (0, l.use)(i.getLastVibe()),
                    (0, r.jsxs)('div', {
                        className: sq().root,
                        'data-test-id': v.e8.landing.COLLECTION_PLAYLIST_WITH_LIKES_EMPTY_BLOCK,
                        children: [
                            (0, r.jsx)(t_._V, { src: sZ.src, className: sq().image, 'data-test-id': v.e8.landing.COLLECTION_PLAYLIST_WITH_LIKES_EMPTY_BLOCK_IMAGE }),
                            (0, r.jsx)(j.DZ, {
                                variant: 'h3',
                                size: 'xs',
                                className: sq().header,
                                'data-test-id': v.e8.landing.COLLECTION_PLAYLIST_WITH_LIKES_EMPTY_BLOCK_TITLE,
                                children: (0, r.jsx)(_.A, { id: 'collection.empty-liked-tracks-title' }),
                            }),
                            (0, r.jsx)(j.HL, {
                                variant: 'div',
                                size: 'l',
                                weight: 'normal',
                                className: sq().text,
                                'data-test-id': v.e8.landing.COLLECTION_PLAYLIST_WITH_LIKES_EMPTY_BLOCK_TEXT,
                                children: (0, r.jsx)(_.A, { id: 'collection.empty-liked-tracks-text' }),
                            }),
                            x && (0, r.jsx)(tx.S, { isEnabled: a.isVibeStartRestricted, placement: 'top', textVariant: 'vibe', renderChildren: T }),
                        ],
                    })
                );
            });
            var s0 = i(51417),
                s1 = i.n(s0);
            let s8 = (0, d.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            tracksContainerClassName: n,
                            headerClassName: d,
                            meta: u,
                            data: p,
                            type: h,
                            headingVariant: v,
                            className: C,
                            ...A
                        } = e,
                        { from: b, utmLink: j } = (0, f.f)({ contextId: null == p ? void 0 : p.playlist.id, contextType: x.K.Playlist }),
                        {
                            trailer: T,
                            settings: { isMobile: N },
                        } = (0, k.g)(),
                        I = (0, sN.F)(),
                        { formatMessage: L } = (0, m.A)(),
                        S = (0, eH.i)({ playlistId: null == p ? void 0 : p.playlist.id }),
                        g = (null == p ? void 0 : p.totalItemsCount)
                            ? L({ id: 'entity-names.number-of-tracks' }, { counter: null == p ? void 0 : p.totalItemsCount })
                            : u.description,
                        y = [s.t.COLLECTION_PLAYLIST_WITH_LIKES, s.t.SMART_OPEN_PLAYLIST].includes(h),
                        E = u.coverStyle !== sF.z.NONE,
                        R = (0, l.useCallback)(() => {
                            (null == p ? void 0 : p.playlist.id) &&
                                (T.setUtmLink(j), T.openPlaylistTrailer(null == p ? void 0 : p.playlist.id), I(o.DomainObjectType.Playlist, String(p.playlist.id)));
                        }, [T, null == p ? void 0 : p.playlist.id, I, j]),
                        w = (0, l.useMemo)(() => {
                            if (null == p ? void 0 : p.withRewindTrailerButton)
                                return N
                                    ? (0, r.jsx)(sI.k, { className: s1().trailer, radius: 'round', size: 's', iconSize: 'xs', onClick: R })
                                    : (0, r.jsx)(sI.k, {
                                          size: 's',
                                          radius: 'xxxl',
                                          iconSize: 'xxs',
                                          className: s1().trailer,
                                          onClick: R,
                                          children: (0, r.jsx)(_.A, { id: 'entity-names.trailer' }),
                                      });
                        }, [null == p ? void 0 : p.withRewindTrailerButton, N, R]);
                    return (null == p ? void 0 : p.playlist.isFavouritePlaylist) &&
                        (null == p ? void 0 : p.totalItemsCount) === 0 &&
                        (null == p ? void 0 : p.canShowEmptyBlock)
                        ? (0, r.jsx)(sJ, {})
                        : (0, r.jsx)(ez._, {
                              sourceContextData: S,
                              children: (0, r.jsx)(ef.$, {
                                  isShimmerActive: a,
                                  shimmer: (0, r.jsx)(eL.D, { variant: eI.X.PLAYLIST, isActive: a }),
                                  maxColumnsCount: ef.D.TWO,
                                  itemsCountPerColumn: 4,
                                  className: (0, c.$)(s1().root, C),
                                  isShimmerVisible: i,
                                  blockHeaderClassName: d,
                                  carouselClassName: n,
                                  blockHeaderTitle: u.title,
                                  blockHeaderCoverUrl: null == p ? void 0 : p.getCoverUri(u.coverStyle),
                                  blockHeaderDescription: g,
                                  viewAllActionLink: null == p ? void 0 : p.playlist.url,
                                  ref: t,
                                  blockHeaderHeadingVariant: v,
                                  additionalControl: w,
                                  withBlockHeaderDescription: y,
                                  withBlockHeaderCover: E,
                                  ...A,
                                  children:
                                      (null == p ? void 0 : p.items) &&
                                      sX({ items: p.items, playlistId: p.playlist.id, playlistUuid: p.playlist.uuid, from: b, utmLink: j }),
                              }),
                          });
                }),
                s2 = (0, l.forwardRef)((e, t) => (0, r.jsx)(s8, { forwardRef: t, ...e }));
            var s3 = i(11987),
                s9 = i(6269),
                s4 = i.n(s9);
            let s5 = (0, d.PA)((e) => {
                    var t, i;
                    let {
                            forwardRef: a,
                            isShimmerVisible: s,
                            isShimmerActive: o,
                            tracksContainerClassName: n,
                            headerClassName: c,
                            meta: d,
                            data: _,
                            headingVariant: u,
                            className: p,
                            ...h
                        } = e,
                        { formatMessage: v } = (0, m.A)(),
                        { from: C, utmLink: b } = (0, f.f)({ contextId: null == _ ? void 0 : _.playlist.id, contextType: x.K.Playlist }),
                        j = (0, eH.i)({ playlistId: null == _ ? void 0 : _.playlist.id, filter: null == _ ? void 0 : _.filters.activeFilter }),
                        T = (0, e2.zb)((null == _ ? void 0 : _.filters.activeFilterIndex) || 0),
                        N = (0, l.useRef)(null),
                        I = (0, ib.M)(),
                        L = (null == _ ? void 0 : _.totalItemsCount) ? v({ id: 'entity-names.number-of-tracks' }, { counter: _.totalItemsCount }) : d.description,
                        S = (0, A.c)((e) => {
                            var t;
                            if (!T.onTabChange || e === T.value || !_) return;
                            (setTimeout(() => {
                                var t, i, a;
                                null == (a = N.current) || null == (i = a.children[e]) || null == (t = i.focus) || t.call(i);
                            }),
                                T.onTabChange(e));
                            let i = null == (t = _.filters.items) ? void 0 : t[e];
                            i && (_.handleFilterClick(i), I({ tabId: i.id, tabPos: e + 1 }));
                        });
                    if (((null == _ ? void 0 : _.playlistLoading.isNeededToLoad) && (0, l.use)(_.getPlaylist()), null == _ ? void 0 : _.shouldShowEmptyPlaylist))
                        return (0, r.jsx)(sJ, {});
                    let g = o || !!(null == _ ? void 0 : _.isLoading),
                        y = s || !!(null == _ ? void 0 : _.isLoading) || !!(null == _ ? void 0 : _.isRejected),
                        k = _ && 0 === _.items.length,
                        E = !!(null == _ || null == (t = _.filters.items) ? void 0 : t.length),
                        R = !_ || (null == _ ? void 0 : _.isLoading) || (null == _ || null == (i = _.filters) ? void 0 : i.isShimmerVisible) || k || E,
                        w = (0, ew.L)(() => {
                            var e, t, i, a;
                            if (R)
                                return (0, r.jsx)(s3.A, {
                                    className: s4().filters,
                                    tabsState: T,
                                    handleFilterClick: S,
                                    ref: N,
                                    items: null != (a = null == _ || null == (e = _.filters) ? void 0 : e.items) ? a : void 0,
                                    isShimmerVisible: null == _ || null == (t = _.filters) ? void 0 : t.isShimmerVisible,
                                    isShimmerActive: null == _ || null == (i = _.filters) ? void 0 : i.isLoading,
                                    skipSearchCheck: !0,
                                    shimmerClassName: s4().shimmer,
                                });
                        });
                    return (0, r.jsx)(ez._, {
                        sourceContextData: j,
                        children: (0, r.jsx)(ef.$, {
                            isShimmerActive: g,
                            shimmer: (0, r.jsx)(eL.D, { variant: eI.X.PLAYLIST, isActive: g }),
                            maxColumnsCount: ef.D.TWO,
                            itemsCountPerColumn: 4,
                            className: p,
                            isShimmerVisible: s,
                            isColumnsShimmerVisible: y,
                            isHeaderWithoutControls: !0,
                            blockHeaderClassName: c,
                            carouselClassName: n,
                            blockHeaderTitle: d.title,
                            blockHeaderCoverUrl: d.coverUri,
                            blockHeaderDescription: L,
                            viewAllActionLink: null == _ ? void 0 : _.playlist.url,
                            ref: a,
                            blockHeaderHeadingVariant: u,
                            withBlockHeaderDescription: !0,
                            withBlockHeaderCover: d.coverStyle !== sF.z.NONE,
                            beforeCarousel: w,
                            ...h,
                            children:
                                (null == _ ? void 0 : _.items) && sX({ items: _.items, playlistId: _.playlist.id, playlistUuid: _.playlist.uuid, from: C, utmLink: b }),
                        }),
                    });
                }),
                s7 = (0, l.forwardRef)((e, t) => (0, r.jsx)(s5, { forwardRef: t, ...e }));
            var s6 = i(34712),
                re = i(47187),
                rt = i.n(re);
            let ri = (e) => {
                let { promotion: t } = e,
                    i = (0, u.D)(),
                    a = (0, p.S)(),
                    { advDisclaimer: s } = t,
                    [n, d] = (0, l.useState)(!1),
                    m = (0, l.useCallback)(() => {
                        a({ to: o.AppScreen.Link });
                    }, [a]);
                return (0, r.jsxs)('div', {
                    className: (0, c.$)(rt().root, rt().card),
                    ref: i,
                    'data-test-id': v.e8.landing.EDITORIAL_PROMOTIONS_CARD,
                    children: [
                        (0, r.jsxs)('div', {
                            className: rt().meta,
                            children: [
                                (0, r.jsx)(w.N, {
                                    className: rt().titleLink,
                                    href: t.weblink,
                                    onClick: m,
                                    children: (0, r.jsx)(j.HL, { variant: 'div', lineClamp: 1, type: 'entity', size: 's', weight: 'medium', children: t.title }),
                                }),
                                (0, r.jsx)(j.HL, {
                                    className: rt().subtitle,
                                    variant: 'div',
                                    lineClamp: 1,
                                    type: 'entity',
                                    size: 's',
                                    weight: 'medium',
                                    children: t.subtitle,
                                }),
                            ],
                        }),
                        (0, r.jsxs)('div', {
                            className: rt().coverWrapper,
                            children: [
                                (0, r.jsx)(w.N, {
                                    className: rt().coverLink,
                                    href: t.weblink,
                                    onClick: m,
                                    'aria-hidden': !0,
                                    tabIndex: -1,
                                    children: (0, r.jsx)(b.t, {
                                        className: rt().cover,
                                        radius: 'm',
                                        withShadow: !0,
                                        children: (0, r.jsx)(t_._V, {
                                            className: rt().image,
                                            src: t.imageUrl,
                                            alt: t.title,
                                            withAvatarReplace: !0,
                                            withAspectRatio: !0,
                                            size: 400,
                                            fit: 'cover',
                                        }),
                                    }),
                                }),
                                s &&
                                    (0, r.jsx)('div', {
                                        className: rt().advDisclaimer,
                                        children: (0, r.jsxs)(s6.AM, {
                                            placement: 'top-end',
                                            open: n,
                                            onOpenChange: d,
                                            offsetOptions: 8,
                                            transform: !1,
                                            children: [
                                                (0, r.jsxs)(aT.$, {
                                                    variant: 'text',
                                                    color: 'secondary',
                                                    withHover: !1,
                                                    withRipple: !1,
                                                    className: rt().advDisclaimerTrigger,
                                                    'data-test-id': v.e8.landing.EDITORIAL_PROMOTIONS_ADV_DISCLAIMER_TRIGGER_BUTTON,
                                                    children: [(0, r.jsx)(_.A, { id: 'ads.ad' }), (0, r.jsx)(t4.I, { variant: 'moreOutlined', size: 'xxxs' })],
                                                }),
                                                (0, r.jsx)(s6.hl, {
                                                    className: rt().advDisclaimerPopover,
                                                    children: (0, r.jsx)(j.HL, {
                                                        className: rt().advDisclaimerText,
                                                        variant: 'p',
                                                        type: 'text',
                                                        size: 'xs',
                                                        weight: 'medium',
                                                        'data-test-id': v.e8.landing.EDITORIAL_PROMOTIONS_ADV_DISCLAIMER_TEXT,
                                                        children: s,
                                                    }),
                                                }),
                                            ],
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            };
            var ra = i(59097),
                rs = i.n(ra),
                rr = i(34924),
                rl = i.n(rr);
            let ro = (e) => {
                    let { isActive: t, withHeadingShimmer: i } = e;
                    return (0, r.jsxs)('div', {
                        className: rl().root,
                        children: [
                            (0, r.jsx)(tf.W, { isActive: t, className: rl().cover, radius: 'l' }),
                            (0, r.jsxs)('div', {
                                className: rl().meta,
                                children: [
                                    i && (0, r.jsx)(tf.W, { isActive: t, className: rl().heading, radius: 's' }),
                                    (0, r.jsx)(tf.W, { isActive: t, className: rl().title, radius: 's' }),
                                    (0, r.jsx)(tf.W, { isActive: t, className: rl().subtitle, radius: 's' }),
                                ],
                            }),
                        ],
                    });
                },
                rn = (e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            data: s,
                            meta: d,
                            containerClassName: m,
                            headerClassName: _,
                            headingVariant: u,
                            className: p,
                            ...h
                        } = e,
                        x = (0, l.useId)(),
                        C = (0, l.useRef)(null),
                        A = (0, l.useMemo)(() => {
                            if (i) return Array.from({ length: 6 }, (e, t) => (0, r.jsx)(ro, { isActive: a, withHeadingShimmer: !0 }, t));
                            return null == s
                                ? void 0
                                : s.items.map((e, t) =>
                                      (0, r.jsx)(
                                          n.B,
                                          {
                                              objectType: o.DomainObjectType.Feature,
                                              objectId: e.featureId,
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, r.jsx)(ri, { promotion: e }),
                                          },
                                          e.featureId,
                                      ),
                                  );
                        }, [null == s ? void 0 : s.items, a, i]);
                    return (0, r.jsxs)('section', {
                        className: (0, c.$)(rs().root, p),
                        ref: t,
                        ...(0, B.OZ)(h),
                        'data-test-id': v.e8.landing.EDITORIAL_PROMOTIONS,
                        children: [
                            (0, r.jsx)(U.T, {
                                className: _,
                                labeledForId: x,
                                title: d.title,
                                controls: (0, r.jsx)(W.X, { className: rs().controls, carouselRef: C }),
                                headingVariant: u,
                            }),
                            (0, r.jsx)(V.F, { className: m, ref: C, itemClassName: (0, c.$)(rs().item, rs().important), 'aria-labelledby': x, children: A }),
                        ],
                    });
                },
                rc = (0, l.forwardRef)((e, t) => (0, r.jsx)(rn, { forwardRef: t, ...e }));
            var rd = i(52456),
                rm = i(23192),
                r_ = i(60628),
                ru = i(94854),
                rp = i(90233),
                rh = i(23311),
                rv = i(81438),
                rx = i(28198),
                rC = i.n(rx);
            let rA = (e) => {
                    let { content: t, onAwake: i } = e,
                        a = (0, p.S)(),
                        { formatMessage: s } = (0, m.A)(),
                        l = (0, A.c)(() => {
                            (a({ to: o.AppScreen.LumenAwakeningScreen }), i());
                        });
                    return (0, r.jsx)('button', {
                        type: 'button',
                        className: (0, c.$)(rC().root, rC().root_clickable),
                        'aria-label': s({ id: 'interface-actions.awake-lumen' }),
                        onClick: l,
                        'data-test-id': v.e8.landing.Q2V_AWAKE_LUMEN_BUTTON,
                        children: t,
                    });
                },
                rb = (0, d.PA)((e) => {
                    let { isLoading: t, onRefetch: i, onSendFeedbacks: a, onStartLoading: s } = e,
                        d = (0, l.useRef)(!1),
                        { lumen: _, search: u } = (0, k.g)(),
                        { cover: p, fallbackImage: h } = (0, rv.x)(),
                        { awakeLumenModal: x, requestAwakeLumenModal: C } = (0, rp.z)(),
                        b = (0, ru.D)(),
                        { formatMessage: j } = (0, m.A)(),
                        T = _.isEnabled ? p : h,
                        N = _.isEnabled && !_.isAwakened,
                        I = _.isEnabled && _.isAwakened,
                        f = (0, A.c)(() => {
                            C(() => void 0);
                        }),
                        L = (0, A.c)(async () => {
                            if (!t && !d.current && u.hasQ2vSuggestionFeedbacks()) {
                                ((d.current = !0), b({ actionType: o.ActionType.Refresh, userInteractionType: o.UserInteractionType.Tap }), s());
                                try {
                                    (await a(), i());
                                } finally {
                                    d.current = !1;
                                }
                            }
                        }),
                        S = (0, r.jsxs)(r.Fragment, {
                            children: [
                                (0, r.jsx)(rh.e, { className: rC().haze }),
                                (0, r.jsx)(t_._V, {
                                    alt: '',
                                    className: (0, c.$)(rC().image, rC().imageBlurred),
                                    src: T,
                                    fit: 'cover',
                                    draggable: !1,
                                    withAvatarReplace: !0,
                                    withFallback: !1,
                                    withLoadingIndicator: !1,
                                }),
                                (0, r.jsx)(t_._V, {
                                    alt: '',
                                    className: rC().image,
                                    src: T,
                                    fit: 'cover',
                                    draggable: !1,
                                    withAvatarReplace: !0,
                                    withFallback: !1,
                                    withLoadingIndicator: !1,
                                }),
                            ],
                        }),
                        g = (0, ew.L)(() =>
                            N
                                ? (0, r.jsx)(n.B, {
                                      objectType: o.DomainObjectType.LumenUnawakened,
                                      objectId: '',
                                      objectPosX: 1,
                                      objectPosY: 1,
                                      children: (0, r.jsx)(rA, { content: S, onAwake: f }),
                                  })
                                : I
                                  ? (0, r.jsx)('button', {
                                        type: 'button',
                                        className: (0, c.$)(rC().root, rC().root_clickable),
                                        disabled: t,
                                        'aria-label': j({ id: 'interface-actions.reload-part-page' }),
                                        onClick: L,
                                        'data-test-id': v.e8.landing.Q2V_REFETCH_SUGGESTIONS_BUTTON,
                                        children: S,
                                    })
                                  : (0, r.jsx)('div', { className: rC().root, 'aria-hidden': !0, children: S }),
                        );
                    return (0, r.jsxs)(r.Fragment, { children: [x, g] });
                });
            !(function (e) {
                ((e.VIEW = 'VIEW'), (e.CLICK = 'CLICK'));
            })(a || (a = {}));
            var rj = i(73900),
                rT = i.n(rj);
            let rN = (e) => {
                let { handleFeedBack: t, onSelect: i, position: s, query: l, suggestionsRequestId: n } = e,
                    c = (0, ru.D)(),
                    d = (0, A.c)((e) => {
                        e && t({ type: a.VIEW, query: l, suggestionsRequestId: n, position: s });
                    }),
                    m = (0, u.D)({ onVisibilityChange: d }),
                    _ = (0, A.c)(() => {
                        (c({ actionType: o.ActionType.SearchItemSelected, userInteractionType: o.UserInteractionType.Tap }),
                            t({ type: a.CLICK, query: l, suggestionsRequestId: n, position: s }),
                            null == i || i(l));
                    });
                return (0, r.jsx)('button', {
                    ref: m,
                    className: rT().root,
                    'data-test-id': v.e8.landing.Q2V_SUGGESTION_BUTTON,
                    type: 'button',
                    onClick: _,
                    children: (0, r.jsx)(j.HL, { className: rT().text, size: 'm', weight: 'medium', variant: 'span', type: 'text', lineClamp: 2, children: l }),
                });
            };
            var rI = i(53409),
                rf = i.n(rI);
            let rL = (0, d.PA)((e) => {
                    let {
                            forwardRef: t,
                            data: i,
                            className: a,
                            containerClassName: s,
                            isShimmerVisible: d,
                            isShimmerActive: m,
                            setIsNeededToLoad: u,
                            onRefetch: p,
                            ...h
                        } = e,
                        v = (0, r_.u)(),
                        {
                            search: x,
                            settings: { isMobile: C },
                        } = (0, k.g)(),
                        A = (0, l.useRef)(null),
                        { shouldBackwardButtonBeDisabled: b, shouldForwardButtonBeDisabled: T, shouldHideControls: N } = (0, aj.Y)(A),
                        { state: I, handleDebouncedToggle: f } = (0, rd.F)({ delay: 1500, throttleTimeout: 0 });
                    ((0, l.useEffect)(() => {
                        d && m && f();
                    }, [m, d, f]),
                        (0, l.useEffect)(
                            () => () => {
                                x.sendQ2vSuggestionFeedbacks();
                            },
                            [null == i ? void 0 : i.suggestionsRequestId, x],
                        ));
                    let L = m || I,
                        S = (0, ew.L)(() =>
                            L
                                ? (0, r.jsx)(j.HL, {
                                      className: rf().loadingText,
                                      size: 'm',
                                      weight: 'medium',
                                      variant: 'span',
                                      type: 'text',
                                      children: (0, r.jsx)(_.A, { id: 'search.q2v-suggestions-loading' }),
                                  })
                                : (0, r.jsxs)('div', {
                                      className: (0, c.$)(rf().carouselWithArrows, {
                                          [rf().carouselWithArrows_arrowLeft_hidden]: b,
                                          [rf().carouselWithArrows_arrowRight_hidden]: T,
                                          [rf().carouselWithArrows_arrow_hidden]: N,
                                      }),
                                      children: [
                                          (0, r.jsx)(V.F, {
                                              ref: A,
                                              className: rf().carousel,
                                              itemClassName: rf().item,
                                              children:
                                                  null == i
                                                      ? void 0
                                                      : i.items.map((e, t) => {
                                                            let { query: a } = e;
                                                            return (0, r.jsx)(
                                                                n.B,
                                                                {
                                                                    objectType: o.DomainObjectType.SearchItem,
                                                                    objectId: a,
                                                                    objectPosX: t + 1,
                                                                    objectPosY: 1,
                                                                    children: (0, r.jsx)(rN, {
                                                                        query: a,
                                                                        position: t,
                                                                        suggestionsRequestId: i.suggestionsRequestId,
                                                                        handleFeedBack: x.addQ2vSuggestionFeedback,
                                                                        onSelect: null != v ? v : void 0,
                                                                    }),
                                                                },
                                                                a,
                                                            );
                                                        }),
                                          }),
                                          !C && (0, r.jsx)(W.X, { className: rf().controls, carouselRef: A }),
                                      ],
                                  }),
                        ),
                        g = { '--q2v-accent-color': rm.R };
                    return (0, r.jsxs)('div', {
                        ref: t,
                        className: (0, c.$)(rf().root, s, a),
                        style: g,
                        ...(0, B.OZ)(h),
                        children: [
                            (0, r.jsx)(n.B, {
                                objectType: o.DomainObjectType.Lumen,
                                objectId: '',
                                objectPosX: 1,
                                objectPosY: 1,
                                children: (0, r.jsx)(rb, {
                                    isLoading: L,
                                    onRefetch: null != p ? p : u,
                                    onSendFeedbacks: x.sendQ2vSuggestionFeedbacks,
                                    onStartLoading: f,
                                }),
                            }),
                            S,
                        ],
                    });
                }),
                rS = (0, l.forwardRef)((e, t) => (0, r.jsx)(rL, { forwardRef: t, ...e })),
                rg = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: s,
                        headerClassName: l,
                        meta: c,
                        data: d,
                        headingVariant: m,
                        className: _,
                        ...u
                    } = e;
                    return (0, r.jsx)(eZ.O, {
                        className: _,
                        ...u,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        headerClassName: l,
                        containerClassName: s,
                        title: c.title,
                        description: c.description,
                        viewAllActionLink: c.viewAllActionLink,
                        ref: t,
                        headingVariant: m,
                        children:
                            null == d
                                ? void 0
                                : d.items.map((e, t) => {
                                      switch (e.type) {
                                          case e8._.ALBUM_ITEM:
                                              return (0, r.jsx)(
                                                  n.B,
                                                  {
                                                      objectType: o.DomainObjectType.Album,
                                                      objectId: String(e.data.id),
                                                      objectPosX: t + 1,
                                                      objectPosY: 1,
                                                      children: (0, r.jsx)(eP.a, { withLikesCount: !0, album: e.data, contentLinesCount: 3 }),
                                                  },
                                                  e.data.id,
                                              );
                                          case e8._.ARTIST_ITEM:
                                              return (0, r.jsx)(
                                                  n.B,
                                                  {
                                                      objectType: o.DomainObjectType.Artist,
                                                      objectId: e.data.id,
                                                      objectPosX: t + 1,
                                                      objectPosY: 1,
                                                      children: (0, r.jsx)(tr.a, { artist: e.data, contentLinesCount: 3 }, e.data.id),
                                                  },
                                                  e.data.id,
                                              );
                                          case e8._.PLAYLIST_ITEM:
                                              return (0, r.jsx)(
                                                  n.B,
                                                  {
                                                      objectType: o.DomainObjectType.Playlist,
                                                      objectId: e.data.id,
                                                      objectPosX: t + 1,
                                                      objectPosY: 1,
                                                      children: (0, r.jsx)(tV.B, { playlist: e.data, contentLinesCount: 3 }, e.data.id),
                                                  },
                                                  e.data.id,
                                              );
                                      }
                                  }),
                    });
                },
                ry = (0, l.forwardRef)((e, t) => (0, r.jsx)(rg, { forwardRef: t, ...e }));
            var rk = i(19996),
                rE = i(46811),
                rR = i(27639),
                rw = i(91289),
                rP = i(4196),
                rO = i(58378),
                rD = i(39631),
                rM = i(38501),
                rB = i(28119),
                rV = i(91198),
                rU = i(39585),
                rW = i(67665),
                rz = i(75034),
                rH = i.n(rz);
            let rK = (e) => {
                let { isActive: t, className: i, ariaLabel: a } = e;
                return (0, r.jsxs)('div', {
                    'aria-label': a,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    className: (0, c.$)(rH().root, i),
                    children: [
                        (0, r.jsxs)('div', {
                            className: rH().infoContainer,
                            children: [
                                (0, r.jsx)(tf.W, { isActive: t, className: rH().cover, radius: 's' }),
                                (0, r.jsx)('div', { className: rH().textContainer, children: (0, r.jsx)(tf.W, { isActive: t, className: rH().title, radius: 'l' }) }),
                            ],
                        }),
                        (0, r.jsx)(tf.W, { isActive: t, className: rH().action, radius: 'l' }),
                    ],
                });
            };
            var rY = i(94607),
                rF = i.n(rY);
            let r$ = (0, d.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerActive: i,
                            isShimmerVisible: a,
                            data: s,
                            meta: d,
                            isLoaded: u,
                            headerClassName: p,
                            setIsNeededToLoad: h,
                            tracksContainerClassName: x,
                            className: C,
                            ...A
                        } = e,
                        b = (0, rD._)(),
                        { formatMessage: T } = (0, m.A)(),
                        {
                            search: { history: N },
                        } = (0, k.g)(),
                        I = (0, rM.d)(),
                        f = !(null == s ? void 0 : s.items.length) && u,
                        L = (0, rB.f)(),
                        { awakeLumenModal: S, requestAwakeLumenModal: g } = (0, rp.z)();
                    return ((0, l.useLayoutEffect)(
                        () => (
                            N.shouldUpdateHistory && (h(), N.setShouldUpdateHistory(!1)),
                            () => {
                                (N.hasCleared && h(), N.reset());
                            }
                        ),
                        [N, h],
                    ),
                    f || N.hasCleared)
                        ? (0, r.jsx)('div', {
                              ref: t,
                              className: (0, c.$)(rF().root, rF().fallback),
                              ...(0, B.OZ)(A),
                              'data-test-id': v.e8.landing.SEARCH_HISTORY_EMPTY,
                              children: (0, r.jsx)(j.HL, {
                                  variant: 'span',
                                  type: 'text',
                                  size: 'l',
                                  weight: 'normal',
                                  children: (0, r.jsx)(_.A, { id: 'search.recent-requests-fallback' }),
                              }),
                          })
                        : (0, r.jsxs)('div', {
                              ref: t,
                              className: rF().root,
                              ...(0, B.OZ)(A),
                              'data-test-id': v.e8.landing.SEARCH_HISTORY,
                              children: [
                                  S,
                                  (0, r.jsx)(ef.$, {
                                      className: C,
                                      shimmer: (0, r.jsx)(rK, { isActive: i }),
                                      isShimmerActive: i,
                                      isShimmerVisible: a,
                                      itemsCountPerColumn: 5,
                                      maxColumnsCount: ef.D.TWO,
                                      blockHeaderClassName: p,
                                      carouselClassName: (0, c.$)(x, rF().content),
                                      blockHeaderTitle: d.title,
                                      blockHeaderDescription: d.description,
                                      viewAllActionLink: d.viewAllActionLink,
                                      children:
                                          null == s
                                              ? void 0
                                              : s.items.map((e, t) => {
                                                    var i, a;
                                                    let { objectPosX: l, objectPosY: c } = (0, eu.$)({
                                                        index: t,
                                                        count: s.items.length,
                                                        itemsCountPerColumn: 5,
                                                        showedItemsCountInBlock: 10,
                                                    });
                                                    switch (e.type) {
                                                        case e8._.NON_MUSIC_ALBUM_ITEM:
                                                        case e8._.ALBUM_ITEM:
                                                            return (0, r.jsx)(
                                                                n.B,
                                                                {
                                                                    objectType: o.DomainObjectType.Album,
                                                                    objectId: String(e.data.id),
                                                                    objectPosX: l,
                                                                    objectPosY: c,
                                                                    children: (0, r.jsx)(rE.M, { album: e.data }),
                                                                },
                                                                e.data.getKey(t),
                                                            );
                                                        case e8._.ARTIST_ITEM:
                                                            return (0, r.jsx)(
                                                                n.B,
                                                                {
                                                                    objectType: o.DomainObjectType.Artist,
                                                                    objectId: e.data.id,
                                                                    objectPosX: l,
                                                                    objectPosY: c,
                                                                    children: (0, r.jsx)(rR.c, { description: T({ id: 'entity-names.singer' }), artist: e.data }),
                                                                },
                                                                e.data.getKey(t),
                                                            );
                                                        case e8._.TRACK_ITEM:
                                                            return (0, r.jsx)(
                                                                n.B,
                                                                {
                                                                    objectType: o.DomainObjectType.Track,
                                                                    objectId: e.data.id,
                                                                    objectPosX: l,
                                                                    objectPosY: c,
                                                                    children: (0, r.jsx)(rO.c, { track: e.data }),
                                                                },
                                                                e.data.getKey(t),
                                                            );
                                                        case e8._.LIKED_PLAYLIST_ITEM:
                                                            return (0, r.jsx)(
                                                                n.B,
                                                                {
                                                                    objectType: o.DomainObjectType.Playlist,
                                                                    objectId: e.data.id,
                                                                    objectPosX: l,
                                                                    objectPosY: c,
                                                                    children: (0, r.jsx)(rP.v, { playlist: e.data }),
                                                                },
                                                                e.data.getKey(t),
                                                            );
                                                        case e8._.WAVE_ITEM:
                                                            return (0, r.jsx)(
                                                                n.B,
                                                                {
                                                                    objectType: o.DomainObjectType.Wave,
                                                                    objectId: null != (i = e.data.vibe.seeds[0]) ? i : '',
                                                                    objectPosX: l,
                                                                    objectPosY: c,
                                                                    children: (0, r.jsx)(rW.H, {
                                                                        vibe: e.data.vibe,
                                                                        controls: b(e.data.vibe),
                                                                        cover: e.data.cover,
                                                                        description: e.data.vibe.getDescription(T({ id: 'entity-names.my-vibe' })),
                                                                    }),
                                                                },
                                                                e.data.vibe.getKey(t),
                                                            );
                                                        case e8._.WAVE_AGENT_ITEM:
                                                            return (0, r.jsx)(
                                                                n.B,
                                                                {
                                                                    objectType: o.DomainObjectType.Wave,
                                                                    objectId: null != (a = e.data.seeds[0]) ? a : '',
                                                                    objectPosX: l,
                                                                    objectPosY: c,
                                                                    children: (0, r.jsx)(rW.H, {
                                                                        vibe: e.data,
                                                                        controls: b(e.data),
                                                                        description: e.data.getDescription(T({ id: 'entity-names.my-vibe' })),
                                                                        agentVariant: rV.h.SMALL,
                                                                    }),
                                                                },
                                                                e.data.getKey(t),
                                                            );
                                                        case e8._.CLIP_ITEM:
                                                            if (!I) return null;
                                                            return (0, r.jsx)(rw.N, { clip: e.data }, e.data.clipId);
                                                        case e8._.QUERY_TO_VIBE_ITEM:
                                                            return (
                                                                L &&
                                                                (0, r.jsx)(
                                                                    rk.F,
                                                                    {
                                                                        blockId: o.EntityTypes.Q2vWave,
                                                                        blockType: o.EntityTypes.Q2vWave,
                                                                        blockPosX: 1,
                                                                        blockPosY: 1,
                                                                        objectsCount: 1,
                                                                        children: (0, r.jsx)(n.B, {
                                                                            objectPosX: 1,
                                                                            objectPosY: 1,
                                                                            objectType: o.DomainObjectType.Wave,
                                                                            objectId: e.data.stationId,
                                                                            children: (0, r.jsx)(rU.K, { requestAwakeLumenModal: g, vibe: e.data, controls: b(e.data) }),
                                                                        }),
                                                                    },
                                                                    e.data.getKey(t),
                                                                )
                                                            );
                                                        default:
                                                            return null;
                                                    }
                                                }),
                                  }),
                                  u &&
                                      (0, r.jsx)(aT.$, {
                                          onClick: N.clear,
                                          className: rF().button,
                                          radius: 'xxxl',
                                          variant: 'default',
                                          size: 'default',
                                          'data-test-id': v.e8.landing.SEARCH_HISTORY_CLEAR_BUTTON,
                                          children: (0, r.jsx)(_.A, { id: 'search.clear-history' }),
                                      }),
                              ],
                          });
                }),
                rG = (0, l.forwardRef)((e, t) => (0, r.jsx)(r$, { forwardRef: t, ...e }));
            var rX = i(8655),
                rZ = i(74791),
                rQ = i.n(rZ);
            let rq = (0, d.PA)((e) => {
                    var t, i, a, s, o, n, c, d, m;
                    let { containerClassName: u, meta: p, data: h, forwardRef: x, headingVariant: C = 'h2', ...A } = e,
                        b = (0, g.Z)(null != (m = null == h ? void 0 : h.weblink) ? m : ''),
                        { theme: T } = (0, iy.W)(),
                        N = null == h ? void 0 : h.advDisclaimer,
                        [I, f] = (0, l.useState)(!1),
                        L =
                            T === rX.S.Light
                                ? null == h || null == (t = h.lightTheme)
                                    ? void 0
                                    : t.imageUrl
                                : null == h || null == (i = h.darkTheme)
                                  ? void 0
                                  : i.imageUrl,
                        S = (0, l.useMemo)(() => {
                            var e, t;
                            return {
                                '--text-color':
                                    T === rX.S.Light
                                        ? null == h || null == (e = h.lightTheme)
                                            ? void 0
                                            : e.textColor
                                        : null == h || null == (t = h.darkTheme)
                                          ? void 0
                                          : t.textColor,
                            };
                        }, [T, null == h || null == (a = h.darkTheme) ? void 0 : a.textColor, null == h || null == (s = h.lightTheme) ? void 0 : s.textColor]),
                        y = (0, l.useMemo)(() => {
                            var e, t, i, a;
                            return {
                                '--button-color':
                                    T === rX.S.Light
                                        ? null == h || null == (e = h.lightTheme)
                                            ? void 0
                                            : e.buttonColor
                                        : null == h || null == (t = h.darkTheme)
                                          ? void 0
                                          : t.buttonColor,
                                '--button-text-color':
                                    T === rX.S.Light
                                        ? null == h || null == (i = h.lightTheme)
                                            ? void 0
                                            : i.buttonTextColor
                                        : null == h || null == (a = h.darkTheme)
                                          ? void 0
                                          : a.buttonTextColor,
                            };
                        }, [
                            T,
                            null == h || null == (o = h.darkTheme) ? void 0 : o.buttonColor,
                            null == h || null == (n = h.lightTheme) ? void 0 : n.buttonColor,
                            null == h || null == (c = h.darkTheme) ? void 0 : c.buttonTextColor,
                            null == h || null == (d = h.lightTheme) ? void 0 : d.buttonTextColor,
                        ]);
                    return (0, r.jsx)('section', {
                        ref: x,
                        title: p.title,
                        className: u,
                        ...(0, B.OZ)(A),
                        children: (0, r.jsxs)('div', {
                            className: rQ().root,
                            children: [
                                (0, r.jsxs)('div', {
                                    className: rQ().actions,
                                    children: [
                                        (0, r.jsxs)('div', {
                                            className: rQ().textContainer,
                                            children: [
                                                !!(null == h ? void 0 : h.title) &&
                                                    (0, r.jsx)(j.DZ, {
                                                        weight: 'black',
                                                        size: 'xl',
                                                        className: rQ().textColor,
                                                        lineClamp: 2,
                                                        variant: C,
                                                        style: S,
                                                        children: null == h ? void 0 : h.title,
                                                    }),
                                                !!(null == h ? void 0 : h.subtitle) &&
                                                    (0, r.jsx)(j.HL, {
                                                        className: rQ().textColor,
                                                        variant: 'span',
                                                        type: 'text',
                                                        size: 'l',
                                                        weight: 'medium',
                                                        lineClamp: 2,
                                                        style: S,
                                                        children: null == h ? void 0 : h.subtitle,
                                                    }),
                                            ],
                                        }),
                                        !!(null == h ? void 0 : h.weblink) &&
                                            !!(null == h ? void 0 : h.buttonTitle) &&
                                            (0, r.jsx)(aT.$, {
                                                color: 'primary',
                                                radius: 'xxxl',
                                                className: rQ().button,
                                                role: 'link',
                                                onClick: b,
                                                style: y,
                                                children: (0, r.jsx)(j.HL, {
                                                    variant: 'span',
                                                    type: 'controls',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    children: null == h ? void 0 : h.buttonTitle,
                                                }),
                                            }),
                                    ],
                                }),
                                (0, r.jsx)('div', {
                                    className: rQ().imageContainer,
                                    children: (0, r.jsx)(t_._V, {
                                        src: L || (null == h ? void 0 : h.imageUrl),
                                        withAvatarReplace: !0,
                                        fit: 'cover',
                                        size: 300,
                                        withFallback: !1,
                                        className: rQ().image,
                                        withLoadingIndicator: !1,
                                    }),
                                }),
                                N &&
                                    (0, r.jsx)('div', {
                                        className: rQ().advDisclaimer,
                                        children: (0, r.jsxs)(s6.AM, {
                                            placement: 'top-end',
                                            open: I,
                                            onOpenChange: f,
                                            offsetOptions: 8,
                                            transform: !1,
                                            children: [
                                                (0, r.jsxs)(aT.$, {
                                                    variant: 'text',
                                                    color: 'secondary',
                                                    withHover: !1,
                                                    withRipple: !1,
                                                    className: rQ().advDisclaimerTrigger,
                                                    'data-test-id': v.e8.landing.SPECIAL_ADV_DISCLAIMER_TRIGGER_BUTTON,
                                                    children: [(0, r.jsx)(_.A, { id: 'ads.ad' }), (0, r.jsx)(t4.I, { variant: 'moreOutlined', size: 'xxxs' })],
                                                }),
                                                (0, r.jsx)(s6.hl, {
                                                    className: rQ().advDisclaimerPopover,
                                                    children: (0, r.jsx)(j.HL, {
                                                        className: rQ().advDisclaimerText,
                                                        variant: 'p',
                                                        type: 'text',
                                                        size: 'xs',
                                                        weight: 'medium',
                                                        'data-test-id': v.e8.landing.SPECIAL_ADV_DISCLAIMER_TEXT,
                                                        children: N,
                                                    }),
                                                }),
                                            ],
                                        }),
                                    }),
                            ],
                        }),
                    });
                }),
                rJ = (0, l.forwardRef)((e, t) => (0, r.jsx)(rq, { forwardRef: t, ...e }));
            var r0 = i(76723),
                r1 = i.n(r0);
            let r8 = (e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: s,
                            headerClassName: o,
                            meta: n,
                            data: d,
                            headingVariant: m,
                            className: _,
                            ...u
                        } = e,
                        p = (0, l.useId)(),
                        h = (0, e2.zb)(0),
                        v = (0, l.useRef)(null),
                        x = (0, l.useId)(),
                        C = (0, l.useMemo)(
                            () =>
                                i
                                    ? (0, r.jsx)(aR, {
                                          isActive: a,
                                          ref: v,
                                          containerClassName: s,
                                          ariaLabelledBy: ''.concat(p, ' ').concat(p, '-description'),
                                          length: 9,
                                      })
                                    : null == d
                                      ? void 0
                                      : d.items.map((e) =>
                                            (0, r.jsx)(
                                                e2.Kp,
                                                {
                                                    name: e.tab.id,
                                                    value: h.value,
                                                    elementId: x,
                                                    children: (0, r.jsx)(aE, {
                                                        ref: v,
                                                        containerClassName: s,
                                                        ariaLabelledBy: ''.concat(p, ' ').concat(p, '-description'),
                                                        items: e.data,
                                                    }),
                                                },
                                                e.tab.id,
                                            ),
                                        ),
                            [null == d ? void 0 : d.items, i, a, s, p, h.value, x],
                        );
                    return (0, r.jsxs)('section', {
                        className: (0, c.$)(r1().root, _),
                        ref: t,
                        ...(0, B.OZ)(u),
                        children: [
                            (0, r.jsx)(U.T, {
                                className: (0, c.$)(o, r1().header, r1().important),
                                title: n.title,
                                description: n.description,
                                labeledForId: p,
                                viewAllActionLink: n.viewAllActionLink,
                                controls: (0, r.jsx)(W.X, { className: r1().controls, carouselRef: v }),
                                headingVariant: m,
                                withDescription: !!n.description,
                            }),
                            (0, r.jsx)(e4.wI, {
                                isShimmerVisible: i,
                                className: (0, c.$)(s, r1().tabCarousel, r1().important),
                                elementId: x,
                                shimmer: (0, r.jsx)(e4.zr, { isActive: a, className: (0, c.$)(s, r1().tabCarousel, r1().important), shimmerClassName: r1().tabShimmer }),
                                'aria-labelledby': p,
                                ...h,
                                children:
                                    null == d
                                        ? void 0
                                        : d.items.map((e) => {
                                              let { tab: t } = e;
                                              return (0, r.jsx)(
                                                  e9.o,
                                                  { className: (0, c.$)(r1().tab, r1().important), value: t.id, 'aria-label': t.title, title: t.title },
                                                  t.id,
                                              );
                                          }),
                            }),
                            C,
                        ],
                    });
                },
                r2 = (0, l.forwardRef)((e, t) => (0, r.jsx)(r8, { forwardRef: t, ...e }));
            var r3 = i(29585),
                r9 = i.n(r3);
            let r4 = (e) => {
                    var t;
                    let {
                            forwardRef: i,
                            isShimmerVisible: a,
                            isShimmerActive: s,
                            containerClassName: d,
                            headerClassName: m,
                            meta: _,
                            data: u,
                            headingVariant: p,
                            className: h,
                            ...v
                        } = e,
                        x = (0, l.useId)(),
                        C = (0, e2.zb)(0),
                        A = (0, l.useRef)(null),
                        b = (0, l.useId)(),
                        j = (0, l.useMemo)(
                            () =>
                                a
                                    ? (0, r.jsx)(V.F, {
                                          ref: A,
                                          itemClassName: (0, c.$)(r9().item, r9().important),
                                          className: d,
                                          'aria-labelledby': ''.concat(x, ' ').concat(x, '-description'),
                                          children: (0, e3.k)({ isActive: s, centered: !0 }),
                                      })
                                    : null == u
                                      ? void 0
                                      : u.items.map((e) => {
                                            var t;
                                            return (0, r.jsx)(
                                                e2.Kp,
                                                {
                                                    name: e.tab.id,
                                                    value: C.value,
                                                    elementId: b,
                                                    children: (0, r.jsx)(V.F, {
                                                        ref: A,
                                                        itemClassName: (0, c.$)(r9().item, r9().important),
                                                        className: d,
                                                        'aria-labelledby': ''.concat(x, ' ').concat(x, '-description'),
                                                        children:
                                                            null == (t = e.data)
                                                                ? void 0
                                                                : t.map((e, t) =>
                                                                      (0, r.jsx)(
                                                                          n.B,
                                                                          {
                                                                              objectType: o.DomainObjectType.Wave,
                                                                              objectId: e.stationId,
                                                                              objectPosX: t + 1,
                                                                              objectPosY: 1,
                                                                              children: (0, r.jsx)(ir.y, { vibe: e }),
                                                                          },
                                                                          e.stationId,
                                                                      ),
                                                                  ),
                                                    }),
                                                },
                                                e.tab.id,
                                            );
                                        }),
                            [null == u ? void 0 : u.items, a, s, d, x, C.value, b],
                        );
                    return (0, r.jsxs)('section', {
                        className: (0, c.$)(r9().root, h),
                        ref: i,
                        ...(0, B.OZ)(v),
                        children: [
                            (0, r.jsx)(U.T, {
                                className: (0, c.$)(m, r9().header, r9().important),
                                title: _.title,
                                description: _.description,
                                labeledForId: x,
                                viewAllActionLink: _.viewAllActionLink,
                                controls: (0, r.jsx)(W.X, { className: r9().controls, carouselRef: A }),
                                headingVariant: p,
                                withDescription: !!_.description,
                            }),
                            (0, r.jsx)(e4.wI, {
                                isShimmerVisible: a,
                                className: (0, c.$)(d, r9().tabCarousel, r9().important),
                                elementId: b,
                                shimmer: (0, r.jsx)(e4.zr, { isActive: s, className: (0, c.$)(d, r9().tabCarousel, r9().important), shimmerClassName: r9().tabShimmer }),
                                'aria-labelledby': x,
                                ...C,
                                children:
                                    null == u || null == (t = u.items)
                                        ? void 0
                                        : t.map((e) => {
                                              let { tab: t } = e;
                                              return (0, r.jsx)(
                                                  e9.o,
                                                  { className: (0, c.$)(r9().tab, r9().important), value: t.id, 'aria-label': t.title, title: t.title },
                                                  t.id,
                                              );
                                          }),
                            }),
                            j,
                        ],
                    });
                },
                r5 = (0, l.forwardRef)((e, t) => (0, r.jsx)(r4, { forwardRef: t, ...e }));
            var r7 = i(60978),
                r6 = i(4063),
                le = i.n(r6),
                lt = i(64310),
                li = i(1173),
                la = i.n(li);
            let ls = (0, d.PA)(() => {
                    let {
                        settings: { isMobile: e },
                    } = (0, k.g)();
                    return (0, r.jsxs)(r.Fragment, {
                        children: [
                            (0, r.jsx)(lt.n, { isActive: !0, className: la().titleShimmer, textClassName: la().titleTextShimmer }),
                            (0, r.jsx)(lt.n, { isActive: !0, className: la().descriptionShimmer, textClassName: la().textShimmer }),
                            (0, r.jsx)(lt.n, { isActive: !0, className: la().descriptionShimmer, textClassName: la().textShimmer }),
                            (0, r.jsx)(lt.n, { isActive: !0, className: la().descriptionShimmer, textClassName: la().textShimmer }),
                            e &&
                                (0, r.jsxs)(r.Fragment, {
                                    children: [
                                        (0, r.jsx)(lt.n, { isActive: !0, className: la().descriptionShimmer, textClassName: la().textShimmer }),
                                        (0, r.jsx)(lt.n, { isActive: !0, className: la().descriptionShimmer, textClassName: la().textShimmer }),
                                    ],
                                }),
                        ],
                    });
                }),
                lr = Array.from({ length: 3 }, () => r7.A.src),
                ll = (0, d.PA)((e) => {
                    let { forwardRef: t, isShimmerVisible: i, data: a, headingVariant: s = 'h2' } = e,
                        { formatMessage: o } = (0, m.A)(),
                        { wizard: n } = (0, k.g)(),
                        c = (0, l.useMemo)(
                            () =>
                                (0, r.jsx)('div', {
                                    className: le().images,
                                    'data-test-id': v.e8.landing.WIZARD_BLOCK_ARTISTS,
                                    children: lr.map((e, t) => {
                                        var i;
                                        let s = null == a || null == (i = a.artists[t]) ? void 0 : i.coverUri;
                                        return (0, r.jsx)(
                                            b.t,
                                            {
                                                className: le().paper,
                                                radius: 'round',
                                                children: (0, r.jsx)(t_._V, {
                                                    className: le().image,
                                                    src: s || e,
                                                    fit: 'contain',
                                                    withAvatarReplace: !!s,
                                                    'aria-hidden': !0,
                                                    fallbackIconSize: 's',
                                                    'data-test-id': ''.concat(v.e8.landing.WIZARD_BLOCK_ARTIST_COVER, '_').concat(t),
                                                }),
                                            },
                                            t,
                                        );
                                    }),
                                }),
                            [null == a ? void 0 : a.artists],
                        ),
                        d = (0, l.useMemo)(
                            () =>
                                i
                                    ? (0, r.jsx)(ls, {})
                                    : (0, r.jsxs)(r.Fragment, {
                                          children: [
                                              (0, r.jsx)(j.DZ, {
                                                  variant: s,
                                                  size: 'xs',
                                                  className: le().title,
                                                  'data-test-id': v.e8.landing.WIZARD_BLOCK_TITLE,
                                                  children: null == a ? void 0 : a.title,
                                              }),
                                              (null == a ? void 0 : a.description) &&
                                                  (0, r.jsx)(j.DZ, {
                                                      variant: 'h3',
                                                      size: 'l',
                                                      className: le().description,
                                                      lineClamp: 5,
                                                      'data-test-id': v.e8.landing.WIZARD_BLOCK_TEXT,
                                                      children: a.description,
                                                  }),
                                          ],
                                      }),
                            [i, s, null == a ? void 0 : a.title, null == a ? void 0 : a.description],
                        );
                    return (0, r.jsxs)('section', {
                        className: le().root,
                        ref: t,
                        'data-test-id': v.e8.landing.WIZARD_BLOCK,
                        children: [
                            c,
                            d,
                            (0, r.jsx)(aT.$, {
                                className: le().button,
                                icon: (0, r.jsx)(t4.I, { variant: 'link', size: 'xxs', className: le().buttonIcon }),
                                color: 'secondary',
                                size: 'm',
                                iconPosition: 'right',
                                radius: 'xxxl',
                                onClick: n.modal.open,
                                disabled: !n.isAvailable,
                                'data-test-id': v.e8.landing.WIZARD_BLOCK_BUTTON,
                                children: o({ id: 'wizard.buttonText' }),
                            }),
                        ],
                    });
                }),
                lo = (0, l.forwardRef)((e, t) => (0, r.jsx)(ll, { forwardRef: t, ...e })),
                ln = {
                    [s.t.COLLECTION_PLAYLIST_WITH_LIKES]: s2,
                    [s.t.COLLECTION_FAVOURITE_PLAYLIST]: s7,
                    [s.t.OPEN_PLAYLIST]: s2,
                    [s.t.SMART_OPEN_PLAYLIST]: s2,
                    [s.t.NON_MUSIC_OPEN_PLAYLIST]: s2,
                    [s.t.COLLECTION_ARTISTS]: td,
                    [s.t.COLLECTION_ARTISTS_AND_TOP]: td,
                    [s.t.PERSONAL_ARTISTS]: td,
                    [s.t.NEW_STARS_ARTISTS]: td,
                    [s.t.EDITORIAL_ARTISTS]: td,
                    [s.t.META_TAG_POPULAR_ARTISTS]: td,
                    [s.t.MICRO_GENRE_ARTISTS]: td,
                    [s.t.MICRO_GENRE_TOP_ARTISTS]: td,
                    [s.t.META_TAG_ARTISTS]: td,
                    [s.t.SIMILAR_ARTISTS]: td,
                    [s.t.NEW_RELEASES]: sP,
                    [s.t.EDITORIAL_NEW_RELEASES]: sP,
                    [s.t.NEW_PLAYLISTS]: aW.Q,
                    [s.t.EDITORIAL_COMPILATION]: aW.Q,
                    [s.t.RECOMMENDED_PLAYLISTS]: aW.Q,
                    [s.t.META_TAG_POPULAR_PLAYLISTS]: aW.Q,
                    [s.t.META_TAG_PLAYLISTS]: aW.Q,
                    [s.t.META_TAG_NEW_ALBUMS]: aW.Q,
                    [s.t.MICRO_GENRE_ALBUMS]: aW.Q,
                    [s.t.META_TAG_ALBUMS]: aW.Q,
                    [s.t.ARTIST_PLAYLISTS]: aW.Q,
                    [s.t.ARTIST_ALBUMS]: aW.Q,
                    [s.t.ARTIST_COMPILATIONS]: aW.Q,
                    [s.t.ARTIST_STUDIO_ALBUMS]: aW.Q,
                    [s.t.ARTIST_SIMILAR_ENTITIES]: aW.Q,
                    [s.t.COLLECTION_SIMILAR_ENTITIES]: aW.Q,
                    [s.t.PROMOTIONS]: rc,
                    [s.t.EDITORIAL_PROMOTIONS]: rc,
                    [s.t.NON_MUSIC_PROMOTIONS]: rc,
                    [s.t.Q2V_SUGGESTIONS]: rS,
                    [s.t.PERSONAL_PLAYLISTS]: sY,
                    [s.t.REWIND_PLAYLISTS]: sY,
                    [s.t.MICRO_GENRE_SIMILAR_WAVE]: aD,
                    [s.t.META_TAG_SIMILAR_WAVE]: aD,
                    [s.t.EDITORIAL_WAVES]: aD,
                    [s.t.META_TAG_WAVE]: aD,
                    [s.t.MICRO_GENRE_WAVE]: aD,
                    [s.t.EDITORIAL_WAVES_AGENT]: aU,
                    [s.t.META_TAG_WAVE_AGENT]: aU,
                    [s.t.MICRO_GENRE_WAVE_AGENT]: aU,
                    [s.t.MICRO_GENRE_SIMILAR_WAVE_AGENT]: aU,
                    [s.t.META_TAG_SIMILAR_WAVE_AGENT]: aU,
                    [s.t.CONCERTS_PERSONAL]: i3,
                    [s.t.CONCERTS_TOP]: i3,
                    [s.t.EDITORIAL_CONCERTS]: i3,
                    [s.t.VIEWED_CONCERTS]: i3,
                    [s.t.CLIPS]: eX,
                    [s.t.ARTIST_CLIPS]: eX,
                    [s.t.WAVES]: r2,
                    [s.t.SETS_BY_WAVES]: r2,
                    [s.t.WAVES_AGENT]: r5,
                    [s.t.SETS_BY_WAVES_AGENT]: r5,
                    [s.t.CHART_TRACKS]: eY,
                    [s.t.COLLECTION_KIDS]: tG,
                    [s.t.COLLECTION_PLAYLISTS_LIKED_AND_CREATED]: t3,
                    [s.t.COLLECTION_PLAYLISTS_CREATED]: tz,
                    [s.t.COLLECTION_PLAYLISTS_LIKED]: tZ,
                    [s.t.ALBUM_PROMO]: X,
                    [s.t.ARTIST_RECOMMENDATIONS_PROMO]: eE.v,
                    [s.t.SIMPLE_ARTIST_RECOMMENDATIONS_PROMO]: eR.i,
                    [s.t.SIMPLE_ALBUM_PROMO]: ea,
                    [s.t.ITEM_LIST]: a0,
                    [s.t.OVERVIEW]: sH,
                    [s.t.COLLECTION_ALBUMS]: e1,
                    [s.t.COLLECTION_CLIPS]: tB,
                    [s.t.COLLECTION_TOP_ARTISTS]: ia,
                    [s.t.RECENTLY_PLAYED]: ry,
                    [s.t.IN_STYLE]: aX,
                    [s.t.SPECIAL]: rJ,
                    [s.t.WIZARD]: lo,
                    [s.t.MIXES]: sa,
                    [s.t.MIXES_GRID]: sc,
                    [s.t.MIXES_MUSIC]: su,
                    [s.t.NEUROMUSIC]: sj,
                    [s.t.CONCERT_PLACE]: iW,
                    [s.t.LIKES_AND_HISTORY]: a7,
                    [s.t.NON_MUSIC_EDITORIAL_COMPILATION]: sB,
                    [s.t.COLLECTION_ALBUMS_PRESAVES]: ts,
                    [s.t.CHART_ALBUMS]: sD,
                    [s.t.DONATIONS]: ab,
                    [s.t.CONTINUE_LISTEN]: ad,
                    [s.t.DISLIKES]: a_,
                    [s.t.COLLECTION_DOWNLOADED_TRACKS]: tY,
                    [s.t.HISTORY]: rG,
                    [s.t.SEARCH_HISTORY]: rG,
                    [s.t.ARTIST_CONCERTS]: ev,
                    [s.t.ARTIST_POPULAR_TRACKS]: ek,
                    [s.t.ARTIST_RELEASE]: eM,
                    [s.t.FAMILIAR_YOU]: aY,
                    [s.t.ARTIST_PICK]: eT,
                    [s.t.ARTIST_UPCOMING_RELEASE]: eU,
                    [s.t.COLLECTION_WAVE_AGENT]: id,
                    [s.t.COLLECTION_WAVE_ROOMS]: iA,
                    [s.t.COLLECTION_WAVES]: ig,
                    [s.t.COLLECTION_ARTISTS_AND_TOP_WITH_ITEMS]: tw,
                    [s.t.NON_MUSIC_CATEGORY]: sB,
                    [s.t.PODCASTS_CHART_ALBUMS]: sD,
                };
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
        46033: (e) => {
            e.exports = {
                root: 'ConcertsBlock_root__d_1G3',
                controls: 'ConcertsBlock_controls__oULxu',
                item: 'ConcertsBlock_item__jMAX9',
                item_singleColumn: 'ConcertsBlock_item_singleColumn__p8ilp',
                preventScroll: 'ConcertsBlock_preventScroll__YeeZH',
                concertsColumn: 'ConcertsBlock_concertsColumn__2M2t_',
            };
        },
        46695: (e) => {
            e.exports = { root: 'FamiliarYouAndArtistPick_root___Ihxe' };
        },
        46911: (e) => {
            e.exports = { root: 'PlaylistFiltersShimmer_root__Pam_a', shimmer: 'PlaylistFiltersShimmer_shimmer__Grx4y' };
        },
        47187: (e) => {
            e.exports = {
                root: 'PromotionsCard_root__1yY_m',
                coverLink: 'PromotionsCard_coverLink__masNa',
                image: 'PromotionsCard_image__4lmYk',
                titleLink: 'PromotionsCard_titleLink__3q_M5',
                subtitle: 'PromotionsCard_subtitle__fGfn9',
                coverWrapper: 'PromotionsCard_coverWrapper__IbTzz',
                advDisclaimer: 'PromotionsCard_advDisclaimer__moi3V',
                advDisclaimerTrigger: 'PromotionsCard_advDisclaimerTrigger__GOUr2',
                advDisclaimerPopover: 'PromotionsCard_advDisclaimerPopover__h_zAR',
                advDisclaimerText: 'PromotionsCard_advDisclaimerText__2WRMS',
            };
        },
        48082: (e) => {
            e.exports = { root: 'TextShimmer_root__qqWug', text: 'TextShimmer_text__z8oN9' };
        },
        48249: (e) => {
            e.exports = {
                blocksContainer: 'ContinueListen_blocksContainer__tQ80F',
                container: 'ContinueListen_container__1oxhK',
                item: 'ContinueListen_item__jGg_0',
                item_lastPlayed: 'ContinueListen_item_lastPlayed__AkN1T',
                important: 'ContinueListen_important__xwCU5',
            };
        },
        48483: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => a });
            let a = (e) => {
                let { index: t, count: i, itemsCountPerColumn: a = 4, showedItemsCountInBlock: s = 8 } = e;
                return { objectPosX: Math.floor(t / a) + 1, objectPosY: (t % a) + 1, objectsCount: i > s ? s : i };
            };
        },
        48711: (e) => {
            e.exports = {
                shimmerWithSubcover: 'MixesGridBlock_shimmerWithSubcover__3EtzK',
                header: 'MixesGridBlock_header__wz5KI',
                mixesGrid: 'MixesGridBlock_mixesGrid__LSeyw',
                item: 'MixesGridBlock_item__TVzNE',
                important: 'MixesGridBlock_important__DQE7T',
            };
        },
        48840: (e) => {
            e.exports = { item: 'VibesCarousel_item__AupL0', important: 'VibesCarousel_important__JkzUC' };
        },
        51128: (e) => {
            e.exports = {
                root: 'NeuromusicButton_root__OMwq0',
                ripple: 'NeuromusicButton_ripple__B9e3A',
                textContainer: 'NeuromusicButton_textContainer__2rb8y',
                title: 'NeuromusicButton_title__mTAB8',
                button: 'NeuromusicButton_button__kT4GN',
                icon: 'NeuromusicButton_icon__HTDr2',
            };
        },
        51417: (e) => {
            e.exports = { trailer: 'PlaylistWithTracks_trailer__dOp1u', root: 'PlaylistWithTracks_root__jchZL' };
        },
        51806: (e) => {
            e.exports = {
                root: 'ConcertShimmer_root__yp58v',
                date: 'ConcertShimmer_date__GEOK7',
                meta: 'ConcertShimmer_meta__y8Y2_',
                title: 'ConcertShimmer_title__Rj3Dc',
                description: 'ConcertShimmer_description__tJ4Qp',
                action: 'ConcertShimmer_action__6c4QF',
            };
        },
        52018: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => u });
            var a = i(88800),
                s = i(84961),
                r = i(53548),
                l = i(74648),
                o = i(17392),
                n = i(79070),
                c = i(29504),
                d = i(13060),
                m = i(95960),
                _ = i.n(m);
            let u = (0, s.PA)((e) => {
                let { id: t, concert: i, withCashback: s = !0, withInlineMeta: m = !1, titleSize: u = 'm' } = e,
                    p = [],
                    h = (0, a.jsx)(c.HL, { variant: 'span', size: 'm', weight: 'medium', 'aria-hidden': !0, children: '•' });
                ((null == i ? void 0 : i.eventKind) &&
                    p.push(
                        (0, a.jsx)(c.HL, {
                            variant: 'span',
                            size: 'm',
                            weight: 'medium',
                            'data-test-id': o.OA.concert.CONCERT_CARD_EVENT_KIND,
                            children: (0, a.jsx)(l.A, { id: 'concerts.event-kind', values: { kind: i.eventKind } }),
                        }),
                    ),
                    (null == i ? void 0 : i.contentRating) &&
                        p.push(
                            h,
                            (0, a.jsx)(c.HL, {
                                variant: 'span',
                                size: 'm',
                                weight: 'medium',
                                'data-test-id': o.OA.concert.CONCERT_CARD_CONTENT_RATING,
                                children: i.contentRating,
                            }),
                        ));
                let v = (0, n.L)(() =>
                    (null == i ? void 0 : i.city)
                        ? (0, a.jsx)(c.HL, {
                              variant: 'span',
                              size: 'm',
                              weight: 'medium',
                              lineClamp: 1,
                              'data-test-id': o.OA.concert.CONCERT_CARD_LOCATION,
                              children: i.city,
                          })
                        : null,
                );
                return (
                    m && v && p.push(h, v),
                    (0, a.jsxs)('div', {
                        className: _().root,
                        id: t,
                        children: [
                            (0, a.jsx)(c.HL, {
                                variant: 'div',
                                size: u,
                                weight: 'medium',
                                className: _().city,
                                lineClamp: 1,
                                'data-test-id': o.OA.concert.CONCERT_CARD_TITLE,
                                children: null == i ? void 0 : i.title,
                            }),
                            (0, a.jsx)('div', { className: _().info, children: p.map((e, t) => (0, r.cloneElement)(e, { key: t })) }),
                            !m && v,
                            s &&
                                (null == i ? void 0 : i.isIdentityExperimentEnabled) &&
                                i.cashbackValuePercent &&
                                (0, a.jsx)(d.m, { className: _().cashback, valuePercent: i.cashbackValuePercent }),
                            s &&
                                !(null == i ? void 0 : i.isIdentityExperimentEnabled) &&
                                (null == i ? void 0 : i.isCashbackExperimentEnabled) &&
                                i.cashbackTitle &&
                                (0, a.jsx)(d.m, { className: _().cashback, title: i.cashbackTitle }),
                        ],
                    })
                );
            });
        },
        52309: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => v });
            var a = i(88800),
                s = i(84961),
                r = i(53548),
                l = i(17392),
                o = i(43443),
                n = i(39079),
                c = i(72288),
                d = i(39267),
                m = i(73805),
                _ = i(15232),
                u = i(56712),
                p = i(4683),
                h = i.n(p);
            let v = (0, s.PA)((e) => {
                var t, i;
                let { track: s, playContextParams: p } = e,
                    v = (0, n.D)({ playContextParams: p, entityId: s.entityId }),
                    {
                        settings: { isMobile: x },
                    } = (0, c.g)(),
                    C = (0, r.useCallback)(
                        (e) =>
                            (0, a.jsx)(d.q, {
                                isAvailable: s.isAvailable,
                                isDisliked: s.isDisliked,
                                coverUri: s.coverUri,
                                title: s.title,
                                className: h().playButtonCell,
                                radius: 'xs',
                                ...e,
                            }),
                        [s],
                    );
                return (0, a.jsx)(u.C, {
                    track: s,
                    meta: (0, a.jsx)(_.j, { withArtistLink: !x, track: s }),
                    beforeBlock: (0, a.jsx)(o.t, {
                        withIcon: !0,
                        className: h().chartCell,
                        progress: null == (t = s.chart) ? void 0 : t.progress,
                        position: null == (i = s.chart) ? void 0 : i.position,
                        isDisliked: s.isDisliked,
                        isDisabled: !s.isAvailable,
                    }),
                    playButtonCellRender: C,
                    controls: (0, a.jsx)(m.Q, { track: s, className: h().controlsBarCell }),
                    ...v,
                    'data-test-id': l.Kq.track.TRACK_CHART,
                });
            });
        },
        52456: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => d });
            var a,
                s = i(46257),
                r = i(53548),
                l = {
                    352: (e) => {
                        e.exports = s;
                    },
                    810: (e) => {
                        e.exports = a || (a = i.t(r, 2));
                    },
                },
                o = {};
            function n(e) {
                var t = o[e];
                if (void 0 !== t) return t.exports;
                var i = (o[e] = { exports: {} });
                return (l[e](i, i.exports, n), i.exports);
            }
            var c = {};
            ((() => {
                (Object.defineProperty(c, '__esModule', { value: !0 }), (c.useDebouncedToggle = void 0));
                let e = n(352),
                    t = n(810);
                c.useDebouncedToggle = (i) => {
                    let { delay: a, initialState: s, throttleTimeout: r } = i,
                        l = (0, t.useRef)(null),
                        [o, n] = (0, t.useState)(!!s),
                        c = (0, t.useMemo)(
                            () =>
                                (0, e.throttle)(() => {
                                    (n(!s),
                                        l.current && window.clearTimeout(l.current),
                                        (l.current = window.setTimeout(() => {
                                            n(!!s);
                                        }, a)));
                                }, r),
                            [a, s, r],
                        ),
                        d = (0, t.useCallback)(() => {
                            (n(!!s), l.current && window.clearTimeout(l.current));
                        }, [s]);
                    return (
                        (0, t.useEffect)(
                            () => () => {
                                l.current && window.clearTimeout(l.current);
                            },
                            [],
                        ),
                        { state: o, handleDebouncedToggle: c, reset: d }
                    );
                };
            })(),
                c.__esModule);
            var d = c.useDebouncedToggle;
        },
        52461: (e) => {
            e.exports = {
                root: 'Neuromusic_root__wTkG_',
                controls: 'Neuromusic_controls__8kH7t',
                item: 'Neuromusic_item__Q_JI_',
                important: 'Neuromusic_important__8Ib5E',
            };
        },
        52632: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => c });
            var a = i(88800),
                s = i(65724),
                r = i(19994),
                l = i(90285),
                o = i.n(l);
            let n = (e) => {
                    let { isActive: t } = e;
                    return (0, a.jsxs)('div', {
                        className: (0, s.$)(o().shimmer, o().donation),
                        children: [
                            (0, a.jsx)(r.W, { isActive: t, radius: 'round', className: o().shimmerCover }),
                            (0, a.jsxs)('div', {
                                className: o().shimmerContainer,
                                children: [
                                    (0, a.jsxs)('div', {
                                        className: o().shimmerText,
                                        children: [
                                            (0, a.jsx)(r.W, { isActive: t, radius: 'xxxl', className: o().shimmerArtist }),
                                            (0, a.jsx)(r.W, { isActive: t, radius: 'xxxl', className: o().shimmerGoal }),
                                        ],
                                    }),
                                    (0, a.jsx)(r.W, { isActive: t, radius: 'xxxl', className: o().shimmerButton }),
                                ],
                            }),
                        ],
                    });
                },
                c = (e) => Array.from({ length: 10 }, (t, i) => (0, a.jsx)(n, { isActive: e }, i));
        },
        52676: (e, t, i) => {
            'use strict';
            i.d(t, { Y: () => b });
            var a = i(82212),
                s = i(88800),
                r = i(65724),
                l = i(84961),
                o = i(53548),
                n = i(35412),
                c = i(17392),
                d = i(79070),
                m = i(14814),
                _ = i(9955),
                u = i.n(_);
            let p = (0, l.PA)((e) => {
                    let { forwardRef: t, data: i, ...a } = e,
                        l = (0, d.L)(() => {
                            if (null == i ? void 0 : i.release)
                                return (0, s.jsx)(m.Z, { ...a, className: u().release, containerClassName: u().releaseCard, block: i.release });
                        }),
                        o = (0, d.L)(() => {
                            if (null == i ? void 0 : i.upcomingRelese)
                                return (0, s.jsx)(m.Z, { ...a, className: u().release, containerClassName: u().releaseCard, block: i.upcomingRelese });
                        }),
                        _ = (0, d.L)(() => {
                            if (null == i ? void 0 : i.popularTracks)
                                return (0, s.jsx)(m.Z, {
                                    ...a,
                                    className: (0, r.$)(u().popularTracks, { [u().popularTracks_withReleaseBlock]: !!(null != o ? o : l) }),
                                    block: i.popularTracks,
                                });
                        });
                    return (0, s.jsx)('section', {
                        ref: t,
                        className: u().root,
                        ...(0, n.OZ)(a),
                        'data-test-id': c.e8.landing.ARTIST_POPULAR_TRACKS_AND_RELEASES,
                        children: (0, s.jsxs)('div', { className: u().container, children: [_, null != o ? o : l] }),
                    });
                }),
                h = (0, o.forwardRef)((e, t) => (0, s.jsx)(p, { forwardRef: t, ...e }));
            var v = i(46695),
                x = i.n(v);
            let C = (0, l.PA)((e) => {
                    let { forwardRef: t, data: i, ...a } = e,
                        r = (0, d.L)(() => {
                            if (null == i ? void 0 : i.familiarYou) return (0, s.jsx)(m.Z, { ...a, block: i.familiarYou });
                        }),
                        l = (0, d.L)(() => {
                            if (null == i ? void 0 : i.artistPick) return (0, s.jsx)(m.Z, { ...a, block: i.artistPick });
                        });
                    return (0, s.jsxs)('section', {
                        ref: t,
                        className: x().root,
                        ...(0, n.OZ)(a),
                        'data-test-id': c.e8.landing.FAMILIAR_YOU_AND_ARTIST_PICK,
                        children: [l, r],
                    });
                }),
                A = (0, o.forwardRef)((e, t) => (0, s.jsx)(C, { forwardRef: t, ...e })),
                b = { [a.t.ARTIST_POPULAR_TRACKS_AND_RELEASES]: h, [a.t.FAMILIAR_YOU_AND_ARTIST_PICK]: A };
        },
        53279: (e) => {
            e.exports = {
                root: 'VibeButton_root___i3R5',
                ripple: 'VibeButton_ripple__cmoBR',
                textContainer: 'VibeButton_textContainer__j9nOW',
                title: 'VibeButton_title__sLC0I',
                title_long: 'VibeButton_title_long__gSVM5',
                subtitle: 'VibeButton_subtitle__MQ_Ca',
                image: 'VibeButton_image__GOwKJ',
                button: 'VibeButton_button__tXFAm',
                button_loading: 'VibeButton_button_loading__LYnUR',
                titleContainer: 'VibeButton_titleContainer__yrRRu',
                'applying-setting': 'VibeButton_applying-setting__Jd_3C',
                icon: 'VibeButton_icon__KIv7n',
            };
        },
        53409: (e) => {
            e.exports = {
                root: 'Q2vSuggestions_root__i22DA',
                loadingText: 'Q2vSuggestions_loadingText__BJVPX',
                'loading-shimmer': 'Q2vSuggestions_loading-shimmer__KVw_H',
                carousel: 'Q2vSuggestions_carousel__cmIj5',
                carouselWithArrows: 'Q2vSuggestions_carouselWithArrows__EscuL',
                'content-appear': 'Q2vSuggestions_content-appear__yrwAp',
                carouselWithArrows_arrowLeft_hidden: 'Q2vSuggestions_carouselWithArrows_arrowLeft_hidden__N_rpe',
                carouselWithArrows_arrowRight_hidden: 'Q2vSuggestions_carouselWithArrows_arrowRight_hidden__yiDMn',
                carouselWithArrows_arrow_hidden: 'Q2vSuggestions_carouselWithArrows_arrow_hidden__ZuI4D',
                controls: 'Q2vSuggestions_controls__SJZet',
                item: 'Q2vSuggestions_item__rDItX',
            };
        },
        53587: (e, t, i) => {
            'use strict';
            i.d(t, { W: () => L });
            var a,
                s,
                r = i(88800),
                l = i(65724),
                o = i(84961),
                n = i(53548),
                c = i(17392),
                d = i(79070),
                m = i(90688),
                _ = i(72288),
                u = i(97956),
                p = i(35412);
            let h = (e) => (0, p.a6)(e.replace('%%', '960x690_noncrop'));
            var v = i(74648),
                x = i(29504);
            function C() {
                return (C = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var i = arguments[t];
                              for (var a in i) ({}).hasOwnProperty.call(i, a) && (e[a] = i[a]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let A = function (e) {
                return n.createElement(
                    'svg',
                    C({ xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 24 24', fill: 'none' }, e),
                    a ||
                        (a = n.createElement(
                            'defs',
                            null,
                            n.createElement(
                                'linearGradient',
                                { id: 'plusColorGradient', x1: 0, x2: 24, y1: 10.4, y2: 10.4, gradientUnits: 'userSpaceOnUse' },
                                n.createElement('stop', { stopColor: '#FF5C4D' }),
                                n.createElement('stop', { offset: 0.4, stopColor: '#EB469F' }),
                                n.createElement('stop', { offset: 1, stopColor: '#8341EF' }),
                            ),
                            n.createElement('clipPath', { id: 'plusColorClip' }, n.createElement('rect', { width: 24, height: 24, fill: '#fff', rx: 12 })),
                        )),
                    s ||
                        (s = n.createElement(
                            'g',
                            { clipPath: 'url(#plusColorClip)' },
                            n.createElement('rect', { width: 24, height: 24, fill: '#fff', rx: 12 }),
                            n.createElement('path', {
                                fill: 'url(#plusColorGradient)',
                                fillRule: 'evenodd',
                                d: 'M24 12c0 6.627-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0c1.295 0 2.542.205 3.71.585L12.977 9H4.989l-.976 3H12l-2.34 7.2h3.3L15.3 12H24Zm-.378-3h-7.346l2.29-7.046A12.019 12.019 0 0 1 23.622 9Z',
                                clipRule: 'evenodd',
                            }),
                        )),
                );
            };
            var b = i(33075),
                j = i.n(b);
            let T = (e) => {
                let { percent: t, className: i } = e;
                return (0, r.jsxs)('div', {
                    className: (0, l.$)(j().root, i),
                    'data-test-id': c.OA.concert.CONCERT_CARD_CASHBACK_PERCENT,
                    children: [
                        (0, r.jsx)(A, { 'aria-hidden': !0, className: j().icon }),
                        (0, r.jsx)(x.HL, {
                            variant: 'span',
                            type: 'text',
                            size: 'xs',
                            weight: 'medium',
                            className: j().text,
                            children: (0, r.jsx)(v.A, { id: 'entity-names.percent', values: { value: t } }),
                        }),
                    ],
                });
            };
            var N = i(74250),
                I = i(60201),
                f = i.n(I);
            let L = (0, o.PA)((e) => {
                let { uri: t, withMask: i, datetime: a, coverColor: s, cashbackPercent: o } = e,
                    { experiments: v } = (0, _.g)(),
                    [x, C] = (0, n.useState)(!1),
                    A = v.checkExperiment(u.z.NewConcertsTicketRedesign, 'on') && i,
                    b = v.checkExperiment(u.z.WebNextConcertsIdentityEventType, 'on'),
                    j = (0, n.useCallback)(() => {
                        C(!0);
                    }, []),
                    I = (0, d.L)(() => {
                        if (s)
                            return {
                                '--concert-image-date-background': ((e) => {
                                    let { h: t, s: i, l: a } = (0, p.g8)(e);
                                    return 'hsl('
                                        .concat(t, ', ')
                                        .concat(i, '%, ')
                                        .concat(a <= 55 ? a + 20 : a - 20, '%)');
                                })(s),
                            };
                    }),
                    L = (0, d.L)(() =>
                        a
                            ? (0, r.jsxs)('div', {
                                  className: (0, l.$)(f().date, { [f().date_withEventType]: b }),
                                  children: [
                                      (0, r.jsx)(m._V, {
                                          className: f().dateBackground,
                                          fit: 'cover',
                                          src: 'avatars.mds.yandex.net/get-music-misc/28052/img.69aab8c335547735b2df1c54/%%',
                                          'aria-hidden': !0,
                                          withAvatarReplace: !0,
                                          withLoadingIndicator: !1,
                                          onLoad: j,
                                      }),
                                      x &&
                                          (0, r.jsx)(N.d, {
                                              className: f().root_withEventType,
                                              dayClassName: f().day_withEventType,
                                              weekdayClassName: f().weekday_withEventType,
                                              monthClassName: f().month_withEventType,
                                              datetime: a,
                                          }),
                                  ],
                              })
                            : null,
                    ),
                    S = (0, d.L)(() =>
                        a
                            ? (0, r.jsx)(N.d, {
                                  dayClassName: f().day,
                                  weekdayClassName: (0, l.$)(f().weekday, f().important),
                                  monthClassName: f().month,
                                  className: f().date,
                                  datetime: a,
                              })
                            : null,
                    );
                return (0, r.jsxs)('div', {
                    className: (0, l.$)(f().root, { [f().root_withMask]: A }),
                    style: I,
                    children: [
                        (0, r.jsx)(m._V, {
                            className: f().image,
                            fit: 'cover',
                            src: t,
                            withAvatarReplace: !0,
                            createUrlReplacer: h,
                            'aria-hidden': !0,
                            'data-test-id': c.OA.concert.CONCERT_CARD_IMAGE,
                        }),
                        a && (b ? L : S),
                        b && o && (0, r.jsx)(T, { className: f().cashback, percent: o }),
                    ],
                });
            });
        },
        53736: (e) => {
            e.exports = {
                root: 'Skeleton_root__ANDaF',
                upperBlocks: 'Skeleton_upperBlocks__zI__5',
                tab: 'Skeleton_tab__Jn6By',
                tabPanel: 'Skeleton_tabPanel__Ke42U',
                tabCarousel: 'Skeleton_tabCarousel__E2kLf',
                important: 'Skeleton_important__ob12_',
                header: 'Skeleton_header__Ir5f4',
                stickyTabs: 'Skeleton_stickyTabs__I_uuk',
            };
        },
        55659: (e) => {
            e.exports = {
                root: 'CollectionAlbumsPresavesEmpty_root__3w6b7',
                root_oneEmptyTab: 'CollectionAlbumsPresavesEmpty_root_oneEmptyTab__UIaL3',
                root_twoEmptyTabs: 'CollectionAlbumsPresavesEmpty_root_twoEmptyTabs__4Ct2l',
            };
        },
        55737: (e) => {
            e.exports = {
                itemCounter_3: 'ClipsCarouselContent_itemCounter_3__c_H3V',
                item: 'ClipsCarouselContent_item__Yy7_P',
                important: 'ClipsCarouselContent_important__nZYA0',
                itemCounter_5: 'ClipsCarouselContent_itemCounter_5__QeQd_',
            };
        },
        56846: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { E: () => a }),
                (function (e) {
                    ((e.SHOW_AND_LOAD = 'SHOW_AND_LOAD'), (e.LOAD_AND_SHOW = 'LOAD_AND_SHOW'));
                })(a || (a = {})));
        },
        57899: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'ControlsBar_root__l6Fg6',
                item: 'ControlsBar_item__tEQvM',
                item_buttonArrow: 'ControlsBar_item_buttonArrow__3aZyp',
                contextMenu: 'ControlsBar_contextMenu__1Sj5f',
                contextMenu_visible: 'ControlsBar_contextMenu_visible__FMTw4',
                controls_disabled: 'ControlsBar_controls_disabled__xR0_N',
                controls: 'ControlsBar_controls__PEMXx',
                likeIcon: 'ControlsBar_likeIcon__UBXQm',
            };
        },
        59097: (e) => {
            e.exports = {
                root: 'Promotions_root__Osgj2',
                controls: 'Promotions_controls__IEqvq',
                item: 'Promotions_item__ycc9P',
                important: 'Promotions_important__x_kQK',
            };
        },
        59357: (e) => {
            e.exports = {
                link: 'BaseNotificationPresave_link__4uQhM',
                title: 'BaseNotificationPresave_title__bEloI',
                text: 'BaseNotificationPresave_text__3Kv9j',
                image: 'BaseNotificationPresave_image__Hb7ve',
            };
        },
        60201: (e) => {
            e.exports = {
                root: 'ConcertImage_root__gZpOa',
                root_withMask: 'ConcertImage_root_withMask__1ayfK',
                image: 'ConcertImage_image__xtZCZ',
                day: 'ConcertImage_day__c90Ih',
                month: 'ConcertImage_month__Ic5k5',
                date: 'ConcertImage_date__aH1IR',
                date_withEventType: 'ConcertImage_date_withEventType__QRb1o',
                day_withEventType: 'ConcertImage_day_withEventType__GI5B9',
                month_withEventType: 'ConcertImage_month_withEventType__Thry7',
                weekday_withEventType: 'ConcertImage_weekday_withEventType__v4vMZ',
                dateBackground: 'ConcertImage_dateBackground__GAONC',
                weekday: 'ConcertImage_weekday__kXeo3',
                important: 'ConcertImage_important__0o7jF',
                cashback: 'ConcertImage_cashback__TQ_tu',
            };
        },
        60559: (e) => {
            e.exports = {
                root_compactEmpty: 'CollectionVibes_root_compactEmpty__TB_11',
                root: 'CollectionVibes_root__unYgl',
                controls: 'CollectionVibes_controls__D_olO',
                tabs: 'CollectionVibes_tabs__veVWR',
                controls_hidden: 'CollectionVibes_controls_hidden__GvOwV',
                emptyContainer: 'CollectionVibes_emptyContainer__GJp9x',
                carouselEmpty: 'CollectionVibes_carouselEmpty__kkfoz',
                emptyContent: 'CollectionVibes_emptyContent__QhGyG',
                emptyText: 'CollectionVibes_emptyText__fkZk1',
                createDescription: 'CollectionVibes_createDescription__MLNi3',
                item: 'CollectionVibes_item__paJne',
                important: 'CollectionVibes_important___nv5_',
            };
        },
        60628: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => s, u: () => r });
            var a = i(53548);
            let s = (0, a.createContext)(null),
                r = () => (0, a.useContext)(s);
        },
        60978: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => a });
            let a = {
                src: '/_next/static/media/artist.d238337d.webp',
                height: 327,
                width: 327,
                blurDataURL:
                    'data:image/webp;base64,UklGRpIAAABXRUJQVlA4WAoAAAAQAAAABwAABwAAQUxQSDcAAAABN6AmAAFGLREF9q0aERG4Qx2sIslqLIhkYEj/WQECkgJwcBfR/5j9mQEnwGchWUgR7oAz228AAFZQOCA0AAAA0AEAnQEqCAAIAAJAOCWUAAMX+VdAjqAA/ubxr1dKCvvMhnGE/guc0nvMLJJkD5h+3R4AAA==',
                blurWidth: 8,
                blurHeight: 8,
            };
        },
        61543: (e) => {
            e.exports = {
                root: 'LikesAndHistory_root__KCuz_',
                carousel: 'LikesAndHistory_carousel__579RD',
                carouselItem: 'LikesAndHistory_carouselItem__Yq5Xw',
                favoritesCoverContainer: 'LikesAndHistory_favoritesCoverContainer__UUIDf',
                favoritesCover: 'LikesAndHistory_favoritesCover__Nt7Gm',
                historyIcon: 'LikesAndHistory_historyIcon__2FAMu',
                historyIconContainer: 'LikesAndHistory_historyIconContainer__KPPbS',
            };
        },
        61849: (e) => {
            e.exports = {
                root: 'HorizontalClipCard_root__B_6yA',
                cover: 'HorizontalClipCard_cover__vpEvl',
                unavailable: 'HorizontalClipCard_unavailable__SILaB',
                duration: 'HorizontalClipCard_duration__r1UFp',
            };
        },
        61945: (e) => {
            e.exports = { root: 'EditorialVibes_root__MPgdy', controls: 'EditorialVibes_controls__sKvZK' };
        },
        63500: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { n: () => a }),
                (function (e) {
                    ((e.ALBUM = 'album_tab'), (e.PRESAVED_ALBUM = 'presaved_album_tab'));
                })(a || (a = {})));
        },
        63650: (e) => {
            e.exports = {
                root: 'NewRelease_root__W0T4a',
                image: 'NewRelease_image__Vw6_k',
                cover: 'NewRelease_cover__EVFNR',
                coverImage: 'NewRelease_coverImage__9x6Uk',
                card: 'NewRelease_card__yn06x',
                fade: 'NewRelease_fade__rVE0_',
                artists: 'NewRelease_artists__wGTaP',
                artistLink: 'NewRelease_artistLink__CO3Zn',
                artistCaption: 'NewRelease_artistCaption__1F8A9',
                trailerButton: 'NewRelease_trailerButton__OYAW6',
                descriptionContainer: 'NewRelease_descriptionContainer__g56GG',
            };
        },
        63766: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => z });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                l = i(53548),
                o = i(50987),
                n = i(4638),
                c = i(18593),
                d = i(29993),
                m = i(79070),
                _ = i(29832),
                u = i(7555),
                p = i(29504),
                h = i(60757),
                v = i(13946),
                x = i(42174),
                C = i(5407),
                A = i(84384),
                b = i(4795),
                j = i(78940),
                T = i(55693),
                N = i(39079),
                I = i(72288),
                f = i(81877),
                L = i(90224),
                S = i(91292),
                g = i(95993),
                y = i(24824),
                k = i.n(y),
                E = i(74648),
                R = i(7356),
                w = i(17392),
                P = i(52300),
                O = i(57934),
                D = i(49738),
                M = i(16704),
                B = i(56446),
                V = i(36207),
                U = i(1829);
            let W = (0, r.PA)((e) => {
                    let { track: t, handleLikeButtonClick: i, handlePlayButtonClick: r, isPlaying: o } = e,
                        { trailer: n, user: c } = (0, I.g)(),
                        [u, p] = (0, l.useState)(!1),
                        [h, v] = (0, l.useState)(!1),
                        x = (0, C.P)(),
                        A = (0, O.F)(),
                        b = (0, d.c)(() => {
                            (p(!u), v(!u));
                        }),
                        j = (0, d.c)((e) => {
                            (e.preventDefault(), e.stopPropagation());
                        }),
                        T = (0, d.c)((e) => {
                            if ((e.stopPropagation(), x())) return void e.preventDefault();
                            (n.openTrackTrailer(t.id), A(R.DomainObjectType.Track, t.id));
                        }),
                        N = (0, m.L)(() => {
                            var e;
                            if (null == t || null == (e = t.trailer) ? void 0 : e.isAvailable)
                                return (0, a.jsx)(
                                    V.n,
                                    {
                                        children: (0, a.jsx)(B.k, {
                                            className: (0, s.$)(k().trailerButton, k().control),
                                            radius: 'round',
                                            size: 's',
                                            iconSize: 'xxs',
                                            onClick: T,
                                        }),
                                    },
                                    t.getKey('TrackCardTrailerTooltip'),
                                );
                        });
                    return (0, a.jsx)(_.hg, {
                        isVisible: u || h,
                        className: k().controls,
                        labelText: (0, a.jsx)(E.A, { id: 'entity-names.track' }),
                        playControl: (0, a.jsx)(
                            M.D,
                            {
                                className: (0, s.$)(k().playButton, k().control),
                                buttonVariant: 'default',
                                withHover: !1,
                                iconSize: 'xl',
                                variant: 'filled',
                                isPlaying: o,
                                onClick: r,
                            },
                            t.getKey('PlayButton'),
                        ),
                        likeControl: (0, a.jsx)(
                            D.c,
                            {
                                className: (0, s.$)(k().likeButton, k().control),
                                isLiked: t.isLiked,
                                onClick: i,
                                variant: 'default',
                                size: 's',
                                iconSize: 'xxs',
                                disabled: !c.isAuthorized,
                            },
                            t.getKey('LikeButton'),
                        ),
                        menuControl: (0, a.jsx)(
                            U._,
                            {
                                placement: 'bottom',
                                track: t,
                                onOpenChange: b,
                                open: u,
                                onClick: j,
                                className: (0, s.$)(k().menuButton, k().control),
                                icon: (0, a.jsx)(P.I, { size: 'xxs', variant: 'more' }),
                                size: 's',
                                'data-test-id': w.Kq.track.TRACK_CONTEXT_MENU_BUTTON,
                            },
                            t.getKey('TrackContextMenu'),
                        ),
                        trailerControl: N,
                    });
                }),
                z = (0, r.PA)((e) => {
                    var t, i;
                    let { className: r, children: y, track: E, contentLinesCount: R, overrideContextType: w } = e,
                        { from: P } = (0, A.f)(),
                        {
                            track: O,
                            paywall: { modal: D },
                        } = (0, I.g)(),
                        { formatMessage: M } = (0, o.A)(),
                        [B, V] = (0, l.useState)(!1),
                        [U, z] = (0, l.useState)(!1),
                        { sendLikeSearchFeedback: H, sendPlaySearchFeedback: K, sendNavigateSearchFeedback: Y } = (0, T.z)(),
                        F = (0, x.K)(E),
                        $ = (0, j.Z)(null != (i = null == (t = E.mainAlbum) ? void 0 : t.url) ? i : ''),
                        G = (0, j.Z)(E.url),
                        X = (0, n.g)(),
                        Z = (0, C.P)(),
                        Q = (0, m.L)(() => {
                            var e;
                            let t = M({ id: 'entity-names.track-name' }, { trackName: E.title }),
                                i = E.isLiked ? M({ id: 'entity-names.has-your-like' }) : '';
                            return ''
                                .concat(t, ' ')
                                .concat(null != (e = E.version) ? e : '', ' ')
                                .concat(i);
                        }),
                        { isPlaying: q, togglePlay: J } = (0, N.D)({
                            playContextParams: {
                                contextData: { type: c.K.Various, meta: { id: E.entityId }, from: P, overrideContextType: w },
                                queueParams: { index: 0 },
                                loadContextMeta: !0,
                            },
                            entityId: E.entityId,
                        }),
                        ee = (0, d.c)(() => {
                            O.open({ trackId: E.id, albumId: E.albumId });
                        }),
                        et = (0, d.c)(() => {
                            (B || q || (V(!0), null == K || K()), J());
                        }),
                        ei = (0, h.c)({ album: E.mainAlbum, callback: $ }),
                        ea = (0, g.w)({ track: E, callback: G }),
                        es = (0, g.w)({ track: E, callback: ee }),
                        er = (0, g.w)({ track: E, callback: et }),
                        el = (0, b.N)(),
                        eo = (0, d.c)(() => {
                            if (!Z()) {
                                if (el) return void D.open();
                                (er(), q || X());
                            }
                        }),
                        en = (0, d.c)(() => {
                            E.hasTrackLink && es();
                        }),
                        ec = (0, d.c)(() => {
                            (U || E.isLiked || (z(!0), null == H || H()), F());
                        }),
                        ed = (0, d.c)((e) => {
                            var t;
                            if (E.hasTrackLink) {
                                (null == Y || Y(), ea(e));
                                return;
                            }
                            E.hasAlbumLink && (null == (t = E.mainAlbum) ? void 0 : t.url) && ei(e);
                        }),
                        em = (0, m.L)(() => {
                            var e, t, i;
                            return E.hasTrackLink
                                ? (0, a.jsx)(S.N, {
                                      'aria-label': ''.concat(E.title, ' ').concat(null != (t = E.version) ? t : ''),
                                      className: k().titleLink,
                                      href: E.url,
                                      tabIndex: -1,
                                      onClick: ed,
                                      children: E.title,
                                  })
                                : E.hasAlbumLink && (null == (e = E.mainAlbum) ? void 0 : e.url)
                                  ? (0, a.jsx)(S.N, {
                                        'aria-label': ''.concat(E.title, ' ').concat(null != (i = E.version) ? i : ''),
                                        className: k().titleLink,
                                        href: E.mainAlbum.url,
                                        tabIndex: -1,
                                        onClick: ed,
                                        children: E.title,
                                    })
                                  : (0, a.jsx)(p.HL, { className: k().title, variant: 'span', children: E.title });
                        }),
                        e_ = (0, m.L)(() => {
                            var e, t;
                            let i = E.hasAlbumLink ? (null == (e = E.mainAlbum) ? void 0 : e.url) : void 0,
                                s = E.hasTrackLink ? E.url : i;
                            return s
                                ? (0, a.jsx)(S.N, {
                                      className: k().srTitleLink,
                                      href: s,
                                      onClick: ed,
                                      children: ''.concat(E.title, ' ').concat(null != (t = E.version) ? t : ''),
                                  })
                                : null;
                        }),
                        eu = (0, m.L)(() => {
                            if (E.isAvailable) return (0, a.jsx)(W, { track: E, isPlaying: q, handleLikeButtonClick: ec, handlePlayButtonClick: eo });
                        });
                    return (0, a.jsx)(_.MN, {
                        className: (0, s.$)(k().root, r),
                        'aria-label': Q,
                        explicitMarkComponent: E.explicitDisclaimer && (0, a.jsx)(L.N, { getDescriptionTexts: E.getDescriptionTexts, variant: E.explicitDisclaimer }),
                        title: (0, a.jsxs)(p.HL, {
                            className: (0, s.$)(k().titleContainer, { [k().titleContainer_withVersion]: E.version }),
                            variant: 'div',
                            type: 'entity',
                            size: 's',
                            weight: 'medium',
                            lineClamp: 2,
                            'aria-hidden': !!e_ || void 0,
                            children: [em, E.version && (0, a.jsx)(p.HL, { className: k().version, variant: 'span', children: ' '.concat(E.version) })],
                        }),
                        srTitle: e_,
                        contentLinesCount: R,
                        view: (0, a.jsx)(u.t, {
                            className: k().cover,
                            radius: 'l',
                            withShadow: !0,
                            children: (0, a.jsxs)('div', {
                                className: (0, s.$)(k().coverBlock, { [k().coverBlock_withTrackLink]: E.hasTrackLink }),
                                onClick: en,
                                children: [
                                    (0, a.jsx)(f.B, {
                                        className: k().image,
                                        src: E.coverUri,
                                        size: 200,
                                        fit: 'cover',
                                        alt: Q,
                                        withAvatarReplace: !0,
                                        isAvailable: E.isAvailable,
                                        'aria-hidden': !0,
                                    }),
                                    eu,
                                ],
                            }),
                        }),
                        description: (0, a.jsx)(
                            v.i,
                            { className: k().artists, artists: E.artists, lineClamp: 1, linkClassName: k().artistLink, captionSize: 's', withLink: E.isNonUserGenerated },
                            E.getKey('description'),
                        ),
                        children: y,
                    });
                });
        },
        63793: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => r });
            var a = i(88800),
                s = i(68594);
            let r = (e) => Array.from({ length: e }, (e, t) => (0, a.jsx)(s.W, {}, t));
        },
        64310: (e, t, i) => {
            'use strict';
            i.d(t, { n: () => n });
            var a = i(88800),
                s = i(65724),
                r = i(19994),
                l = i(48082),
                o = i.n(l);
            let n = (e) => {
                let { className: t, textClassName: i, isActive: l } = e;
                return (0, a.jsx)('div', { className: (0, s.$)(o().root, t), children: (0, a.jsx)(r.W, { className: (0, s.$)(o().text, i), isActive: l, radius: 's' }) });
            };
        },
        64555: (e) => {
            e.exports = {
                root: 'CollectionVibeAgent_root__Ckkcd',
                container: 'CollectionVibeAgent_container__Vnapv',
                text: 'CollectionVibeAgent_text__WYNR_',
                playButton: 'CollectionVibeAgent_playButton__YANpE',
                coverShimmer: 'CollectionVibeAgent_coverShimmer__q32bW',
                shimmerContainer: 'CollectionVibeAgent_shimmerContainer__4wBoC',
                item: 'CollectionVibeAgent_item__X8a1I',
                important: 'CollectionVibeAgent_important__FEcUJ',
            };
        },
        64621: (e) => {
            e.exports = {
                root: 'PlaylistWithTracksEmpty_root__secDB',
                image: 'PlaylistWithTracksEmpty_image__JH2uE',
                header: 'PlaylistWithTracksEmpty_header__pD30X',
                text: 'PlaylistWithTracksEmpty_text__b69Q_',
                myWaveButton: 'PlaylistWithTracksEmpty_myWaveButton__Kswfl',
                myWaveButtonText: 'PlaylistWithTracksEmpty_myWaveButtonText__AfIg9',
            };
        },
        64843: (e) => {
            e.exports = { item: 'Mixes_item__Om7aR' };
        },
        65403: (e) => {
            e.exports = { item: 'ArtistPopularTracks_item__PsKwP', important: 'ArtistPopularTracks_important__hdfzU' };
        },
        66328: (e) => {
            e.exports = {
                root_withNewConcertCards: 'Concerts_root_withNewConcertCards__42M3w',
                item: 'Concerts_item__jetvg',
                important: 'Concerts_important__rvXs6',
                root: 'Concerts_root__12jay',
                controls: 'Concerts_controls__n4qr8',
                shimmer: 'Concerts_shimmer__ujsLv',
            };
        },
        67780: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { H: () => a }),
                (function (e) {
                    ((e.LIKED_WAVE = 'liked_wave_item'), (e.WAVE_ROOM = 'wave_room_item'));
                })(a || (a = {})));
        },
        67984: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => C, D: () => v });
            var a = i(88800),
                s = i(65724),
                r = i(35802),
                l = i(53548),
                o = i(35412),
                n = i(7356),
                c = i(23248),
                d = i(17392),
                m = i(53323),
                _ = i(18486),
                u = i(31764),
                p = i(44616),
                h = i.n(p),
                v = (function (e) {
                    return ((e.ONE = 'one'), (e.TWO = 'two'), e);
                })({});
            let x = (e) => {
                    let {
                            className: t,
                            forwardRef: i,
                            isShimmerVisible: p,
                            isColumnsShimmerVisible: v,
                            isHeaderWithoutControls: x,
                            maxColumnsCount: C,
                            carouselItemClassName: A,
                            carouselClassName: b,
                            children: j,
                            itemsCountPerColumn: T,
                            shimmer: N,
                            viewAllActionLink: I,
                            blockHeaderClassName: f,
                            additionalControl: L,
                            blockHeaderDescription: S,
                            blockHeaderTitle: g,
                            blockHeaderCoverUrl: y,
                            withBlockHeaderDescription: k,
                            withBlockHeaderCover: E,
                            blockHeaderHeadingVariant: R,
                            isShimmerActive: w,
                            shouldResetCarouselScroll: P,
                            beforeCarousel: O,
                            ...D
                        } = e,
                        [M, B] = (0, l.useState)(),
                        V = (0, l.useId)(),
                        U = (0, l.useRef)(null),
                        W = 'two' === C,
                        z = 'string' == typeof I ? String(I) : '',
                        H = null != v ? v : p,
                        K = (0, l.useCallback)(
                            (e) => {
                                let t = (0, r.A)(e, T).slice(0, W ? 2 : 1);
                                return (
                                    1 === t.length ? B('one') : B('two'),
                                    t.map((e, t) => (0, a.jsx)('div', { className: h().column, 'data-test-id': d.S7.CAROUSEL_WITH_COLUMNS_BLOCK_COLUMN, children: e }, t))
                                );
                            },
                            [T, W],
                        ),
                        Y = (0, l.useMemo)(() => {
                            if (H) return K(Array.from({ length: 2 * T }, (e, t) => (0, l.cloneElement)(N, { key: t })));
                            return K(j);
                        }, [j, K, H, T, N]),
                        F = (0, l.useMemo)(
                            () =>
                                x
                                    ? null
                                    : (0, a.jsxs)('div', {
                                          className: h().controlsContainer,
                                          children: [L, (0, a.jsx)(u.X, { carouselRef: U, className: h().controls, backwardControlClassName: h().backwardControl })],
                                      }),
                            [L, x],
                        );
                    return (
                        (0, l.useEffect)(() => {
                            U.current && P && U.current.scrollTo(0, 0);
                        }, [P]),
                        (0, a.jsxs)('section', {
                            ref: i,
                            className: (0, s.$)(h().root, t),
                            ...(0, o.OZ)(D),
                            children: [
                                (0, a.jsx)(c.B, {
                                    objectType: n.DomainObjectType.Shortcut,
                                    objectId: z,
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    children: (0, a.jsx)(_.T, {
                                        coverUrl: y,
                                        title: g,
                                        description: S,
                                        className: f,
                                        labeledForId: V,
                                        viewAllActionLink: I,
                                        controls: F,
                                        isShimmerVisible: p,
                                        isShimmerActive: w,
                                        withDescription: k,
                                        withCover: E,
                                        headingVariant: R,
                                    }),
                                }),
                                O,
                                (0, a.jsx)(m.F, {
                                    itemClassName: (0, s.$)(h().item, h()['item_columns_'.concat(H && W ? 'two' : M)], A),
                                    className: b,
                                    ref: U,
                                    'aria-labelledby': V,
                                    'data-test-id': d.S7.CAROUSEL_WITH_COLUMNS_BLOCK_CAROUSEL,
                                    children: Y,
                                }),
                            ],
                        })
                    );
                },
                C = (0, l.forwardRef)((e, t) => (0, a.jsx)(x, { forwardRef: t, ...e }));
        },
        68282: (e) => {
            e.exports = {
                root: 'BaseAlbumPromo_root__wgbC3',
                controls: 'BaseAlbumPromo_controls__NiVRJ',
                item: 'BaseAlbumPromo_item__coi3X',
                important: 'BaseAlbumPromo_important__OiNRT',
            };
        },
        68594: (e, t, i) => {
            'use strict';
            i.d(t, { W: () => c });
            var a = i(88800),
                s = i(65724),
                r = i(50987),
                l = i(19994),
                o = i(51806),
                n = i.n(o);
            let c = (e) => {
                let { className: t, isShimmerActive: i } = e,
                    { formatMessage: o } = (0, r.A)();
                return (0, a.jsxs)('div', {
                    'aria-label': o({ id: 'loading-messages.concert-is-loading' }),
                    'aria-live': 'polite',
                    'aria-busy': !0,
                    className: (0, s.$)(n().root, t),
                    children: [
                        (0, a.jsx)(l.W, { className: n().date, radius: 'm', isActive: i }),
                        (0, a.jsxs)('div', {
                            className: n().meta,
                            children: [
                                (0, a.jsx)(l.W, { className: n().title, radius: 's', isActive: i }),
                                (0, a.jsx)(l.W, { className: n().description, radius: 's', isActive: i }),
                            ],
                        }),
                        (0, a.jsx)(l.W, { className: n().action, radius: 'l', isActive: i }),
                    ],
                });
            };
        },
        69323: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => B });
            var a = i(88800),
                s = i(65724),
                r = i(55482),
                l = i(84961),
                o = i(53548),
                n = i(50987),
                c = i(35412),
                d = i(7356),
                m = i(67618),
                _ = i(45149),
                u = i(17392),
                p = i(18593),
                h = i(29993),
                v = i(29832),
                x = i(90688),
                C = i(7555),
                A = i(29504),
                b = i(13946),
                j = i(16717),
                T = i(44318),
                N = i(64284),
                I = i(98427),
                f = i(84384),
                L = i(54965),
                S = i(97361),
                g = i(99313),
                y = i(20585),
                k = i(39079),
                E = i(72288),
                R = i(90224),
                w = i(91292),
                P = i(16704),
                O = i(8299),
                D = i(90865),
                M = i.n(D);
            let B = (0, l.PA)((e) => {
                var t;
                let { titleClassName: i, artistLinkClassName: l, clip: D, withVideo: B = !0, artistIdWithoutLink: V, shouldOpenModalOnCardClick: U = !0 } = e,
                    { fullscreenVideoPlayer: W } = (0, E.g)(),
                    { formatMessage: z } = (0, n.A)(),
                    H = (0, T.C)(),
                    { from: K } = (0, f.f)({ pageId: I.b.VIDEO_PLAYER, contextId: W.state.contextId, contextType: p.K.Various, blockId: N.U.CLIPS }),
                    Y = (0, S.P)(null != (t = D.duration) ? t : 0),
                    F = (0, m.S)(),
                    $ = (0, _.D)(),
                    G = (0, o.useRef)(null),
                    X = B && D.previewUrl,
                    Z = (0, h.c)(() => {
                        G.current && ((G.current.currentTime = 0), G.current.play());
                    }),
                    Q = (0, o.useMemo)(() => (0, r.A)(Z, 500), [Z]),
                    q = (0, h.c)(() => {
                        var e;
                        null == (e = G.current) || e.pause();
                    }),
                    J = (0, o.useMemo)(() => W.ids.indexOf(D.clipId), [W, D.clipId]),
                    { isPlaying: ee, togglePlay: et } = (0, k.D)({
                        playContextParams: {
                            contextData: { type: p.K.Various, meta: { id: g.H.VARIOUS_CLIP_CONTEXT }, from: K },
                            queueParams: { index: J },
                            entitiesData: W.entitiesData,
                            loadContextMeta: !1,
                        },
                        entityId: String(D.clipId),
                        sonataState: W.state,
                        playbackId: y.V.CLIP,
                    }),
                    ei = U ? D.url : (0, j.J)(W.ids, J),
                    ea = (0, h.c)(() => {
                        U ? (H([D.clipId]), F({ to: d.AppScreen.VideoScreen })) : ee || et();
                    }),
                    es = (0, O.X)({ clip: D, callback: ea }),
                    er = z({ id: 'entity-names.clip-name' }, { clipName: D.title }),
                    el = (0, o.useMemo)(
                        () =>
                            D.isAvailable
                                ? (0, a.jsxs)(C.t, {
                                      radius: 'm',
                                      className: (0, s.$)(M().view, M().cover),
                                      onMouseEnter: Q,
                                      onMouseLeave: q,
                                      onClick: es,
                                      children: [
                                          X &&
                                              (0, a.jsx)('video', {
                                                  className: M().media,
                                                  ref: G,
                                                  poster: D.thumbnail && (0, c.oZ)(D.thumbnail, 1280),
                                                  playsInline: !0,
                                                  muted: !0,
                                                  loop: !0,
                                                  'aria-hidden': !0,
                                                  children: (0, a.jsx)('source', { src: D.previewUrl, type: 'video/mp4' }),
                                              }),
                                          D.thumbnail &&
                                              (0, a.jsx)(x._V, {
                                                  className: M().image,
                                                  'aria-hidden': !0,
                                                  src: D.thumbnail,
                                                  fit: 'cover',
                                                  withAvatarReplace: !0,
                                                  size: 1280,
                                                  createUrlReplacer: c.oZ,
                                              }),
                                          void 0 !== D.duration &&
                                              (0, a.jsx)(A.HL, {
                                                  role: 'text',
                                                  'aria-label': Y,
                                                  variant: 'span',
                                                  className: M().duration,
                                                  type: 'entity',
                                                  size: 'xs',
                                                  weight: 'medium',
                                                  children: (0, a.jsx)('span', { 'aria-hidden': 'true', children: (0, L.E)(D.duration, D.duration) }),
                                              }),
                                          (0, a.jsx)(P.D, { variant: 'filled', className: M().playButton, onClick: es, iconSize: 'xl' }),
                                      ],
                                  })
                                : (0, a.jsx)(C.t, {
                                      radius: 'm',
                                      className: M().unavailableCover,
                                      children: (0, a.jsx)(x.Ab, { className: M().image, iconVariant: 'unavailable', 'data-test-id': u.S7.ENTITY_COVER_FALLBACK_IMAGE }),
                                  }),
                        [Y, D.isAvailable, D.thumbnail, D.previewUrl, D.duration, Q, q, es, X],
                    ),
                    eo = (0, o.useMemo)(
                        () =>
                            D.hasArtists
                                ? (0, a.jsx)(
                                      b.i,
                                      { linkClassName: (0, s.$)(M().artistLink, l), artists: D.artists, lineClamp: 1, withAllArtistsTitle: !0, artistIdWithoutLink: V },
                                      D.getKey('SeparatedArtists'),
                                  )
                                : null,
                        [V, D, l],
                    );
                return (0, a.jsx)(v.MN, {
                    ref: $,
                    className: M().root,
                    explicitMarkComponent:
                        D.explicitDisclaimer &&
                        (0, a.jsx)(R.N, { getDescriptionTexts: D.getDescriptionTexts, variant: D.explicitDisclaimer, size: 'xxs' }, D.getKey('ExplicitMarkIcon')),
                    'aria-label': er,
                    srTitle: (0, a.jsx)(w.N, { className: M().srTitleLink, href: ei, onClick: es, children: er }),
                    title: (0, a.jsxs)(
                        A.HL,
                        {
                            className: (0, s.$)(M().title, i),
                            variant: 'div',
                            type: 'entity',
                            size: 'm',
                            weight: 'medium',
                            lineClamp: 1,
                            'aria-hidden': !0,
                            children: [
                                (0, a.jsx)(w.N, {
                                    className: M().titleLink,
                                    href: ei,
                                    tabIndex: -1,
                                    'aria-label': er,
                                    onClick: es,
                                    'data-test-id': u.Kq.clip.CLIP_META_TITLE,
                                    children: D.title,
                                }),
                                D.version && (0, a.jsx)(A.HL, { className: M().version, variant: 'span', children: ' '.concat(D.version) }),
                            ],
                        },
                        D.getKey('Title'),
                    ),
                    view: el,
                    description: eo,
                    'data-test-id': u.Kq.clip.CLIP_CARD,
                });
            });
        },
        69463: (e) => {
            e.exports = { root: 'Overview_root__2deXs' };
        },
        70558: (e) => {
            e.exports = { root: 'TextBlockShimmer_root__og5Bj', shimmer: 'TextBlockShimmer_shimmer__TpDdq' };
        },
        70610: (e) => {
            e.exports = {
                root: 'ContinueListenTrack_root__JFzVe',
                cover: 'ContinueListenTrack_cover__E5zob',
                important: 'ContinueListenTrack_important__4_84V',
                metaTrack: 'ContinueListenTrack_metaTrack__hSIYC',
                content: 'ContinueListenTrack_content__xU2R9',
                textContainer: 'ContinueListenTrack_textContainer__zisLi',
                titleIcon: 'ContinueListenTrack_titleIcon__smcf_',
                title: 'ContinueListenTrack_title__LBdpD',
                explicitMark: 'ContinueListenTrack_explicitMark___eXOa',
                metaContainer: 'ContinueListenTrack_metaContainer__Yoo2N',
                playButton: 'ContinueListenTrack_playButton__5tT4s',
                progress: 'ContinueListenTrack_progress__CfJQP',
                fullCircle: 'ContinueListenTrack_fullCircle__xrROh',
                progressCircle: 'ContinueListenTrack_progressCircle__msDye',
            };
        },
        72503: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => C });
            var a = i(88800),
                s = i(65724),
                r = i(53548),
                l = i(50987),
                o = i(74648),
                n = i(35412),
                c = i(96817),
                d = i(52300),
                m = i(7555),
                _ = i(29504),
                u = i(81877),
                p = i(91292),
                h = i(90285),
                v = i.n(h);
            let x = (e) => {
                    let { artist: t, goal: i, onNavigateToArtist: r, onNavigateToDonation: h, forwardRef: x, ...C } = e,
                        { formatMessage: A } = (0, l.A)();
                    return (0, a.jsxs)('div', {
                        ref: x,
                        className: (0, s.$)(v().root, v().donation),
                        ...(0, n.OZ)(C),
                        children: [
                            (0, a.jsx)(m.t, {
                                radius: 'round',
                                className: v().cover,
                                children: (0, a.jsx)(p.N, {
                                    href: t.url,
                                    onClick: r,
                                    'aria-label': A({ id: 'entity-names.artist-name' }, { artistName: t.name }),
                                    children: (0, a.jsx)(u.B, {
                                        className: v().image,
                                        src: t.coverUri,
                                        isAvailable: t.isAvailable,
                                        size: 200,
                                        fit: 'cover',
                                        withAvatarReplace: !0,
                                        'aria-hidden': !0,
                                    }),
                                }),
                            }),
                            (0, a.jsxs)('div', {
                                className: v().container,
                                children: [
                                    (0, a.jsxs)('div', {
                                        className: v().text,
                                        children: [
                                            (0, a.jsx)(_.DZ, { variant: 'span', size: 'xs', weight: 'bold', lineClamp: 2, className: v().artist, children: t.name }),
                                            (0, a.jsx)(_.HL, {
                                                variant: 'span',
                                                type: 'text',
                                                size: 'l',
                                                weight: 'medium',
                                                lineClamp: 2,
                                                className: v().goal,
                                                children: i,
                                            }),
                                        ],
                                    }),
                                    (0, a.jsxs)(c.$, {
                                        role: 'link',
                                        size: 's',
                                        color: 'secondary',
                                        onClick: h,
                                        className: v().label,
                                        withRipple: !1,
                                        children: [
                                            (0, a.jsx)(d.I, { variant: 'ruble', size: 'xxxs' }),
                                            (0, a.jsx)(_.HL, {
                                                type: 'text',
                                                size: 'm',
                                                weight: 'medium',
                                                variant: 'span',
                                                children: (0, a.jsx)(o.A, { id: 'donation.support-button' }),
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    });
                },
                C = (0, r.forwardRef)((e, t) => (0, a.jsx)(x, { forwardRef: t, ...e }));
        },
        73900: (e) => {
            e.exports = { text: 'Q2vSuggestion_text__d1vnX', root: 'Q2vSuggestion_root__Ep0ce' };
        },
        74250: (e, t, i) => {
            'use strict';
            i.d(t, { d: () => m });
            var a = i(88800),
                s = i(65724),
                r = i(50987),
                l = i(17392),
                o = i(29504),
                n = i(32414),
                c = i(22989),
                d = i.n(c);
            let m = (e) => {
                let { datetime: t, className: i, monthClassName: c, dayClassName: m, weekdayClassName: _, withWeekday: u = !0, ...p } = e,
                    { formatDate: h } = (0, r.A)(),
                    v = ((e) => {
                        let { formatMessage: t } = (0, r.A)(),
                            i = {
                                0: t({ id: 'calendar.january-short' }),
                                1: t({ id: 'calendar.february-short' }),
                                2: t({ id: 'calendar.march-short' }),
                                3: t({ id: 'calendar.april-short' }),
                                4: t({ id: 'calendar.may-short' }),
                                5: t({ id: 'calendar.june-short' }),
                                6: t({ id: 'calendar.july-short' }),
                                7: t({ id: 'calendar.august-short' }),
                                8: t({ id: 'calendar.september-short' }),
                                9: t({ id: 'calendar.october-short' }),
                                10: t({ id: 'calendar.november-short' }),
                                11: t({ id: 'calendar.december-short' }),
                            };
                        if (e) return i[new Date(e).getMonth()];
                    })(t);
                return (0, a.jsxs)('div', {
                    className: (0, s.$)(d().root, i),
                    'aria-label': h(t, (0, n.s)()),
                    ...p,
                    'data-test-id': l.OA.concert.CONCERT_DATE,
                    children: [
                        (0, a.jsx)(o.HL, {
                            variant: 'div',
                            size: 'xs',
                            weight: 'bold',
                            className: (0, s.$)(d().month, c),
                            'data-test-id': l.OA.concert.CONCERT_DATE_MONTH,
                            children: v,
                        }),
                        (0, a.jsx)(o.HL, {
                            variant: 'div',
                            className: (0, s.$)(d().day, m),
                            'data-test-id': l.OA.concert.CONCERT_DATE_DAY,
                            children: h(t, { day: 'numeric' }),
                        }),
                        u &&
                            (0, a.jsx)(o.HL, {
                                variant: 'div',
                                size: 'xs',
                                weight: 'bold',
                                className: (0, s.$)(d().weekday, _),
                                'data-test-id': l.OA.concert.CONCERT_DATE_WEEKDAY,
                                children: h(t, { weekday: 'short' }),
                            }),
                    ],
                });
            };
        },
        74791: (e) => {
            e.exports = {
                root: 'Special_root__FOrBZ',
                actions: 'Special_actions__XYuvB',
                textContainer: 'Special_textContainer__pN_TF',
                textColor: 'Special_textColor__dySbq',
                imageContainer: 'Special_imageContainer__V1_E3',
                image: 'Special_image__1sSXR',
                button: 'Special_button__j8gGH',
                advDisclaimer: 'Special_advDisclaimer__aMsoC',
                advDisclaimerTrigger: 'Special_advDisclaimerTrigger__19qVj',
                advDisclaimerPopover: 'Special_advDisclaimerPopover__5WrLl',
                advDisclaimerText: 'Special_advDisclaimerText__eQP9w',
            };
        },
        75034: (e) => {
            e.exports = {
                root: 'VerticalListItemShimmer_root__Ppz8c',
                infoContainer: 'VerticalListItemShimmer_infoContainer__ycrKq',
                textContainer: 'VerticalListItemShimmer_textContainer__kHkGo',
                title: 'VerticalListItemShimmer_title__z_x63',
                cover: 'VerticalListItemShimmer_cover__0SqgP',
                action: 'VerticalListItemShimmer_action__DvEuY',
            };
        },
        76106: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => s });
            var a = i(82212);
            let s = {
                [a.t.ALBUM_PROMO]: 314,
                [a.t.ARTIST_RECOMMENDATIONS_PROMO]: 390,
                [a.t.SIMPLE_ARTIST_RECOMMENDATIONS_PROMO]: 184,
                [a.t.ARTIST_PICK]: 102,
                [a.t.ARTIST_CONCERTS]: 232,
                [a.t.ARTIST_PLAYLISTS]: 316,
                [a.t.ARTIST_POPULAR_TRACKS_AND_RELEASES]: 340,
                [a.t.ARTIST_POPULAR_TRACKS]: 340,
                [a.t.ARTIST_RELEASE]: 340,
                [a.t.ARTIST_UPCOMING_RELEASE]: 340,
                [a.t.ARTIST_ALBUMS]: 316,
                [a.t.ARTIST_COMPILATIONS]: 316,
                [a.t.ARTIST_CLIPS]: 292,
                [a.t.ARTIST_STUDIO_ALBUMS]: 316,
                [a.t.FAMILIAR_YOU_AND_ARTIST_PICK]: 102,
                [a.t.SIMPLE_ALBUM_PROMO]: 140,
                [a.t.CHART_ALBUMS]: 322,
                [a.t.CHART_TRACKS]: 284,
                [a.t.COLLECTION_ALBUMS]: 320,
                [a.t.COLLECTION_ALBUMS_PRESAVES]: 378,
                [a.t.COLLECTION_ARTISTS]: 336,
                [a.t.COLLECTION_ARTISTS_AND_TOP]: 336,
                [a.t.COLLECTION_TOP_ARTISTS]: 336,
                [a.t.COLLECTION_CLIPS]: 292,
                [a.t.COLLECTION_FAVOURITE_PLAYLIST]: 370,
                [a.t.COLLECTION_PLAYLISTS_CREATED]: 316,
                [a.t.COLLECTION_PLAYLISTS_LIKED]: 316,
                [a.t.COLLECTION_PLAYLISTS_LIKED_AND_CREATED]: 378,
                [a.t.COLLECTION_PLAYLIST_WITH_LIKES]: 310,
                [a.t.COLLECTION_KIDS]: 320,
                [a.t.COLLECTION_WAVE_ROOMS]: 320,
                [a.t.COLLECTION_WAVES]: 370,
                [a.t.CONCERTS_PERSONAL]: 442,
                [a.t.COLLECTION_DOWNLOADED_TRACKS]: 298,
                [a.t.CONCERTS_TOP]: 442,
                [a.t.EDITORIAL_ARTISTS]: 336,
                [a.t.EDITORIAL_CONCERTS]: 442,
                [a.t.VIEWED_CONCERTS]: 442,
                [a.t.EDITORIAL_COMPILATION]: 316,
                [a.t.EDITORIAL_NEW_RELEASES]: 410,
                [a.t.EDITORIAL_PROMOTIONS]: 342,
                [a.t.EDITORIAL_WAVES]: 138,
                [a.t.EDITORIAL_WAVES_AGENT]: 319,
                [a.t.META_TAG_WAVE_AGENT]: 319,
                [a.t.MICRO_GENRE_WAVE_AGENT]: 319,
                [a.t.MICRO_GENRE_SIMILAR_WAVE_AGENT]: 319,
                [a.t.META_TAG_SIMILAR_WAVE_AGENT]: 319,
                [a.t.IN_STYLE]: 370,
                [a.t.ITEM_LIST]: 250,
                [a.t.LIKES_AND_HISTORY]: 106,
                [a.t.META_TAG_ALBUMS]: 316,
                [a.t.META_TAG_ARTISTS]: 336,
                [a.t.META_TAG_NEW_ALBUMS]: 316,
                [a.t.META_TAG_PLAYLISTS]: 316,
                [a.t.META_TAG_POPULAR_ARTISTS]: 336,
                [a.t.META_TAG_POPULAR_PLAYLISTS]: 316,
                [a.t.META_TAG_SIMILAR_WAVE]: 138,
                [a.t.META_TAG_WAVE]: 64,
                [a.t.MICRO_GENRE_ALBUMS]: 316,
                [a.t.MICRO_GENRE_ARTISTS]: 336,
                [a.t.MICRO_GENRE_SIMILAR_WAVE]: 138,
                [a.t.MICRO_GENRE_TOP_ARTISTS]: 336,
                [a.t.MICRO_GENRE_WAVE]: 64,
                [a.t.MIXES]: 260,
                [a.t.MIXES_GRID]: 240,
                [a.t.MIXES_MUSIC]: 264,
                [a.t.NEUROMUSIC]: 138,
                [a.t.NEW_PLAYLISTS]: 316,
                [a.t.ARTIST_SIMILAR_ENTITIES]: 316,
                [a.t.COLLECTION_SIMILAR_ENTITIES]: 316,
                [a.t.NEW_RELEASES]: 410,
                [a.t.NEW_STARS_ARTISTS]: 336,
                [a.t.NON_MUSIC_EDITORIAL_COMPILATION]: 316,
                [a.t.NON_MUSIC_OPEN_PLAYLIST]: 310,
                [a.t.NON_MUSIC_PROMOTIONS]: 342,
                [a.t.OPEN_PLAYLIST]: 310,
                [a.t.OVERVIEW]: 84,
                [a.t.PERSONAL_ARTISTS]: 336,
                [a.t.PERSONAL_PLAYLISTS]: 342,
                [a.t.PROMOTIONS]: 342,
                [a.t.Q2V_SUGGESTIONS]: 48,
                [a.t.RECENTLY_PLAYED]: 316,
                [a.t.RECOMMENDED_PLAYLISTS]: 316,
                [a.t.REWIND_PLAYLISTS]: 342,
                [a.t.SMART_OPEN_PLAYLIST]: 310,
                [a.t.SPECIAL]: 192,
                [a.t.SIMILAR_ARTISTS]: 336,
                [a.t.TABS]: 60,
                [a.t.WAVES]: 176,
                [a.t.WAVES_AGENT]: 370,
                [a.t.SETS_BY_WAVES_AGENT]: 370,
                [a.t.SETS_BY_WAVES]: 176,
                [a.t.WIZARD]: 328,
                [a.t.DONATIONS]: 216,
                [a.t.CLIPS]: 292,
                [a.t.CONTINUE_LISTEN]: 138,
                [a.t.DISLIKES]: 54,
                [a.t.HISTORY]: 402,
                [a.t.SEARCH_HISTORY]: 402,
                [a.t.FAMILIAR_YOU]: 102,
                [a.t.CONCERT_PLACE]: 324,
                [a.t.COLLECTION_WAVE_AGENT]: 186,
                [a.t.COLLECTION_ARTISTS_AND_TOP_WITH_ITEMS]: 336,
                [a.t.NON_MUSIC_CATEGORY]: 316,
                [a.t.PODCASTS_CHART_ALBUMS]: 322,
            };
        },
        76168: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => l });
            var a = i(29993),
                s = i(72288),
                r = i(14912);
            let l = () => {
                let { location: e } = (0, s.g)(),
                    t = (0, r.X)();
                return (0, a.c)((i) => {
                    let a = new URL(window.location.href);
                    i.forEach((e) => a.searchParams.delete(e));
                    let s = a.toString();
                    (t(s), e.setHref(s), e.setSearchParams(a.searchParams.toString()));
                });
            };
        },
        76484: (e, t, i) => {
            'use strict';
            i.d(t, { Y: () => r });
            var a = i(50987),
                s = i(29993);
            let r = () => {
                let { formatMessage: e, formatNumber: t } = (0, a.A)();
                return (0, s.c)((i) => {
                    var a, s;
                    return (null == (a = i.price) ? void 0 : a.value)
                        ? e(
                              { id: 'payment.min-price' },
                              { value: t(i.price.value, { style: 'currency', currency: null == (s = i.price) ? void 0 : s.currency, maximumFractionDigits: 0 }) },
                          )
                        : e({ id: 'payment.buy' });
                });
            };
        },
        76723: (e) => {
            e.exports = {
                root: 'Vibes_root__Bk6PF',
                controls: 'Vibes_controls__bUp2H',
                header: 'Vibes_header__RcW5b',
                important: 'Vibes_important__Vew_4',
                tab: 'Vibes_tab__uOfqW',
                tabShimmer: 'Vibes_tabShimmer__hjehH',
                tabCarousel: 'Vibes_tabCarousel__bSvp0',
            };
        },
        76827: (e) => {
            e.exports = {
                root: 'ClipCardShimmer_root__sIvNr',
                cover: 'ClipCardShimmer_cover__yA4jz',
                title: 'ClipCardShimmer_title__MCApK',
                text: 'ClipCardShimmer_text__ajZGv',
            };
        },
        77605: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => n });
            var a = i(88800),
                s = i(19994),
                r = i(64310),
                l = i(76827),
                o = i.n(l);
            let n = (e) => {
                let { isActive: t } = e;
                return (0, a.jsxs)('div', {
                    className: o().root,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    children: [
                        (0, a.jsx)(s.W, { isActive: t, className: o().cover, radius: 'l' }),
                        (0, a.jsx)(r.n, { isActive: t, className: o().title }),
                        (0, a.jsx)(r.n, { isActive: t, className: o().text }),
                    ],
                });
            };
        },
        77783: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => u });
            var a = i(88800),
                s = i(65724),
                r = i(53548),
                l = i(35412),
                o = i(53323),
                n = i(18486),
                c = i(31764),
                d = i(23717),
                m = i.n(d);
            let _ = (e) => {
                    let {
                            className: t,
                            forwardRef: i,
                            headerClassName: d,
                            containerClassName: _,
                            headingVariant: u,
                            title: p,
                            viewAllActionLink: h,
                            description: v,
                            children: x,
                            ...C
                        } = e,
                        A = (0, r.useId)(),
                        b = (0, r.useRef)(null);
                    return (0, a.jsxs)('section', {
                        ref: i,
                        className: (0, s.$)(m().root, t),
                        ...(0, l.OZ)(C),
                        children: [
                            (0, a.jsx)(n.T, {
                                className: d,
                                labeledForId: A,
                                title: p,
                                description: v,
                                viewAllActionLink: h,
                                controls: (0, a.jsx)(c.X, { className: m().controls, carouselRef: b }),
                                headingVariant: u,
                                withDescription: !!v,
                            }),
                            (0, a.jsx)(o.F, { ref: b, itemClassName: (0, s.$)(m().item, m().important), className: _, 'aria-labelledby': A, children: x }),
                        ],
                    });
                },
                u = (0, r.forwardRef)((e, t) => (0, a.jsx)(_, { forwardRef: t, ...e }));
        },
        78373: (e) => {
            e.exports = {
                root: 'ConcertCardWithImage_root__NHF59',
                cover: 'ConcertCardWithImage_cover__3V2fk',
                cashbackTitle: 'ConcertCardWithImage_cashbackTitle__lfr7z',
                cashback: 'ConcertCardWithImage_cashback__sNa2M',
                shimmerCover: 'ConcertCardWithImage_shimmerCover___X6xn',
                shimmerTitle: 'ConcertCardWithImage_shimmerTitle__YgaQa',
                shimmerInfo: 'ConcertCardWithImage_shimmerInfo__yUfJ4',
                shimmerCity: 'ConcertCardWithImage_shimmerCity__VlGY_',
                meta: 'ConcertCardWithImage_meta__mhsYf',
                button: 'ConcertCardWithImage_button__osv22',
                shimmerButton: 'ConcertCardWithImage_shimmerButton__JZEFY',
            };
        },
        79064: (e) => {
            e.exports = {
                root: 'AlbumPromoCard_root__dAUet',
                artistImage: 'AlbumPromoCard_artistImage__fWVxn',
                artistImage_withTopPosition: 'AlbumPromoCard_artistImage_withTopPosition__tRrcO',
                artistCover: 'AlbumPromoCard_artistCover__Gfhab',
                albumCover: 'AlbumPromoCard_albumCover__QYYKH',
                button: 'AlbumPromoCard_button__mpQr6',
                buttonIcon: 'AlbumPromoCard_buttonIcon__WredC',
                buttonText: 'AlbumPromoCard_buttonText__pI3Ot',
                albumImage: 'AlbumPromoCard_albumImage__v8021',
                albumLink: 'AlbumPromoCard_albumLink__dnGvR',
                artistLink: 'AlbumPromoCard_artistLink__AD9__',
                title: 'AlbumPromoCard_title__uzmho',
                titleLink: 'AlbumPromoCard_titleLink__4DLNk',
                titleContainer: 'AlbumPromoCard_titleContainer__f1k8Y',
                artists: 'AlbumPromoCard_artists__UYpyB',
                artistsLink: 'AlbumPromoCard_artistsLink__8gTlH',
            };
        },
        79939: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => p });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                l = i(53548),
                o = i(35412),
                n = i(18486),
                c = i(31764),
                d = i(7857),
                m = i.n(d),
                _ = i(93671);
            let u = (0, r.PA)((e) => {
                    let {
                            clipCardTitleClassName: t,
                            clipCardArtistLinkClassName: i,
                            carouselItemClassName: r,
                            forwardRef: d,
                            isShimmerVisible: u,
                            isShimmerActive: p,
                            title: h,
                            description: v,
                            containerClassName: x,
                            headerClassName: C,
                            viewAllActionLink: A,
                            artistIdWithoutLink: b,
                            withVideo: j = !0,
                            clips: T,
                            headingVariant: N,
                            className: I,
                            shouldOpenModalOnCardClick: f = !0,
                            itemCounter: L,
                            ...S
                        } = e,
                        g = (0, l.useId)(),
                        y = (0, l.useRef)(null);
                    return (0, a.jsxs)('section', {
                        className: (0, s.$)(m().root, I),
                        ref: d,
                        ...(0, o.OZ)(S),
                        children: [
                            (0, a.jsx)(n.T, {
                                className: C,
                                labeledForId: g,
                                title: h,
                                description: v,
                                viewAllActionLink: A,
                                controls: (0, a.jsx)(c.X, { className: m().controls, carouselRef: y }),
                                headingVariant: N,
                                withDescription: !!v,
                            }),
                            (0, a.jsx)(_.t, {
                                clipCardTitleClassName: t,
                                clipCardArtistLinkClassName: i,
                                carouselItemClassName: r,
                                isShimmerVisible: u,
                                isShimmerActive: p,
                                containerClassName: x,
                                artistIdWithoutLink: b,
                                withVideo: j,
                                clips: T,
                                shouldOpenModalOnCardClick: f,
                                itemCounter: L,
                                ref: y,
                                'aria-labelledby': g,
                            }),
                        ],
                    });
                }),
                p = (0, l.forwardRef)((e, t) => (0, a.jsx)(u, { forwardRef: t, ...e }));
        },
        80153: (e) => {
            e.exports = {
                root: 'NewReleaseCard_root__IY5m_',
                ripple: 'NewReleaseCard_ripple__VoybZ',
                image: 'NewReleaseCard_image__oxm2S',
                info: 'NewReleaseCard_info__rcfoY',
                type: 'NewReleaseCard_type__cW58D',
                title: 'NewReleaseCard_title__N5soS',
                description: 'NewReleaseCard_description__Daz5q',
                container: 'NewReleaseCard_container__XvwZC',
                explicitMark: 'NewReleaseCard_explicitMark__isgxE',
                explicitMarkContainer: 'NewReleaseCard_explicitMarkContainer__QHRoH',
                button: 'NewReleaseCard_button__WPk82',
                paperLink: 'NewReleaseCard_paperLink__NN_8o',
            };
        },
        81192: (e) => {
            e.exports = {
                control: 'CarouselWithArrows_control__3uyYB',
                list: 'CarouselWithArrows_list__2f6lz',
                buttons: 'CarouselWithArrows_buttons__fW_Dp',
                root: 'CarouselWithArrows_root__RreSk',
                root_arrowLeft_hidden: 'CarouselWithArrows_root_arrowLeft_hidden__WmoMn',
                root_arrowRight_hidden: 'CarouselWithArrows_root_arrowRight_hidden__sQTGA',
                root_arrow_hidden: 'CarouselWithArrows_root_arrow_hidden__sltkz',
                control_left: 'CarouselWithArrows_control_left__GrTcO',
                control_right: 'CarouselWithArrows_control_right__Si_BV',
                root_carouselBetweenArrows: 'CarouselWithArrows_root_carouselBetweenArrows___aN_d',
                wrapper: 'CarouselWithArrows_wrapper__Kezgl',
                carousel: 'CarouselWithArrows_carousel__gm5sM',
                important: 'CarouselWithArrows_important__ZFlvq',
            };
        },
        81602: (e) => {
            e.exports = {
                positionIndicator: 'ArtistTopCard_positionIndicator__Bs_Ga',
                crownIcon: 'ArtistTopCard_crownIcon__yxAH3',
                progressIcon: 'ArtistTopCard_progressIcon__gHcbF',
                progressIcon_up: 'ArtistTopCard_progressIcon_up__PeHBx',
                progressIcon_down: 'ArtistTopCard_progressIcon_down__0PKeO',
                progressIcon_same: 'ArtistTopCard_progressIcon_same___SujQ',
                progressIcon_new: 'ArtistTopCard_progressIcon_new__w3wA6',
                listenTime: 'ArtistTopCard_listenTime__P1_jw',
            };
        },
        82039: (e) => {
            e.exports = { root: 'QueryToVibeSimple_root__fOVFG' };
        },
        82457: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => s });
            var a = i(7123);
            let s = (e, t) => ({ type: a.z4.Unloaded, meta: { id: e, albumId: t } });
        },
        83182: (e) => {
            e.exports = {
                message: 'OverviewBlock_message__f41Rq',
                modal: 'OverviewBlock_modal__Jxiv2',
                modalHeader: 'OverviewBlock_modalHeader__nerV2',
                modalHeader_withTitle: 'OverviewBlock_modalHeader_withTitle__gjKhp',
                modalContent: 'OverviewBlock_modalContent__fw4fH',
                button: 'OverviewBlock_button__k7t4c',
                modalOverlay: 'OverviewBlock_modalOverlay__1dp_D',
            };
        },
        84273: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => p });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                l = i(17392),
                o = i(18344),
                n = i(90688),
                c = i(7555),
                d = i(29504),
                m = i(91292),
                _ = i(40989),
                u = i.n(_);
            let p = (0, r.PA)((e) => {
                let { className: t, title: i, weblink: r, covers: _ = [], coverSize: p = 100, imagesLayoutType: h, headingVariant: v = 'h3' } = e;
                return (0, a.jsx)(m.N, {
                    href: r,
                    'data-test-id': l.OA.mix.MIX_CARD,
                    children: (0, a.jsxs)(c.t, {
                        className: (0, s.$)(u().root, t),
                        radius: 'l',
                        children: [
                            (0, a.jsx)('div', {
                                className: u().header,
                                children: (0, a.jsx)(d.HL, {
                                    variant: v,
                                    size: 'xs',
                                    weight: 'bold',
                                    className: u().title,
                                    lineClamp: 2,
                                    'data-test-id': l.OA.mix.MIX_CARD_HEADER,
                                    children: i,
                                }),
                            }),
                            (0, a.jsxs)('div', {
                                className: (0, s.$)(u().covers, { [u().covers_radial]: h === o.R.RADIAL, [u().covers_stack]: h === o.R.STACK }),
                                'data-test-id': l.OA.mix.MIX_CARD_COVERS,
                                children: [
                                    (0, a.jsx)(n._V, {
                                        src: _[2],
                                        withAvatarReplace: !0,
                                        fit: 'contain',
                                        className: u().cover,
                                        size: p,
                                        'data-test-id': l.OA.mix.MIX_CARD_COVER_IMAGE_3,
                                    }),
                                    (0, a.jsx)(n._V, {
                                        src: _[1],
                                        withAvatarReplace: !0,
                                        fit: 'contain',
                                        className: u().cover,
                                        size: p,
                                        'data-test-id': l.OA.mix.MIX_CARD_COVER_IMAGE_2,
                                    }),
                                    (0, a.jsx)(n._V, {
                                        src: _[0],
                                        withAvatarReplace: !0,
                                        fit: 'contain',
                                        className: u().cover,
                                        size: p,
                                        'data-test-id': l.OA.mix.MIX_CARD_COVER_IMAGE_1,
                                    }),
                                ],
                            }),
                        ],
                    }),
                });
            });
        },
        85614: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => n });
            var a = i(88800),
                s = i(65724),
                r = i(19994),
                l = i(70558),
                o = i.n(l);
            let n = (e) => {
                let { className: t, shimmerClassName: i, isActive: l = !1, count: n = 10, minWidth: c = 50, maxWidth: d = 90, multiplicity: m = 1 } = e;
                return (0, a.jsx)('div', {
                    className: (0, s.$)(o().root, t),
                    children: Array.from({ length: n }, (e, t) => {
                        let n = ''.concat(((e, t, i) => Math.floor((Math.floor(Math.random() * (t - e + 1)) + e) / i) * i)(c, d, m), '%');
                        return (0, a.jsx)(r.W, { width: n, className: (0, s.$)(o().shimmer, i), isActive: l, radius: 's' }, t);
                    }),
                });
            };
        },
        86535: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => s });
            var a = i(64284),
                s = (function (e) {
                    return (
                        (e[(e.RUP_MAIN_RADIO = ''.concat(a.U.RUP, '_').concat(a.U.MAIN, '-').concat(a.U.RADIO))] = 'RUP_MAIN_RADIO'),
                        (e[(e.DISCOGRAPHY_CAROUSEL = ''.concat(a.U.DISCOGRAPHY, '_').concat(a.U.CAROUSEL))] = 'DISCOGRAPHY_CAROUSEL'),
                        (e[(e.ALBUMS_CAROUSEL = ''.concat(a.U.ALBUMS, '_').concat(a.U.CAROUSEL))] = 'ALBUMS_CAROUSEL'),
                        (e[(e.COMPILATIONS_CAROUSEL = ''.concat(a.U.COMPILATIONS, '_').concat(a.U.CAROUSEL))] = 'COMPILATIONS_CAROUSEL'),
                        (e[(e.PLAYLISTS_CAROUSEL = ''.concat(a.U.PLAYLISTS, '_').concat(a.U.CAROUSEL))] = 'PLAYLISTS_CAROUSEL'),
                        (e[(e.ARTISTS_CAROUSEL = ''.concat(a.U.ARTISTS, '_').concat(a.U.CAROUSEL))] = 'ARTISTS_CAROUSEL'),
                        (e[(e.CLIPS_CAROUSEL = ''.concat(a.U.CLIPS, '_').concat(a.U.CAROUSEL))] = 'CLIPS_CAROUSEL'),
                        (e[(e.DISCOVERY_BLOCK = ''.concat(a.U.DISCOVERY, '_').concat(a.U.BLOCK))] = 'DISCOVERY_BLOCK'),
                        (e[(e.PLAYLISTS_SIMILAR = ''.concat(a.U.PLAYLISTS, '_').concat(a.U.SIMILAR))] = 'PLAYLISTS_SIMILAR'),
                        (e[(e.SEARCH_HISTORY = ''.concat(a.U.SEARCH, '_').concat(a.U.HISTORY))] = 'SEARCH_HISTORY'),
                        (e[(e.PLAYLISTS_SIMILAR_PLAYLIST = ''.concat(a.U.PLAYLISTS, '_').concat(a.U.SIMILAR, '_').concat(a.U.PLAYLIST))] = 'PLAYLISTS_SIMILAR_PLAYLIST'),
                        (e[(e.SEARCH_BEST_RESULTS = ''.concat(a.U.SEARCH, '_').concat(a.U.BEST_RESULTS))] = 'SEARCH_BEST_RESULTS'),
                        (e[(e.SEARCH_OPEN_BEST_RESULTS = ''.concat(a.U.SEARCH, '_').concat(a.U.OPEN_BEST_RESULTS))] = 'SEARCH_OPEN_BEST_RESULTS'),
                        e
                    );
                })({});
        },
        86797: (e) => {
            e.exports = { root: 'CollectionPlaylistsEmpty_root__KGNv_' };
        },
        87504: (e) => {
            e.exports = { root: 'CollectionAlbumsEmpty_root__xtfuI', text: 'CollectionAlbumsEmpty_text__fRpx_' };
        },
        87539: (e, t, i) => {
            'use strict';
            ((t.TV = function (e, t) {
                let { skeletonId: i = '', mainObjectType: r = s.DomainObjectType.NonApplicable, mainObjectId: l = '' } = t,
                    o = (0, a.makeMetaParams)(1),
                    n = { ...t, skeletonId: i, mainObjectType: r, mainObjectId: l, _meta: o };
                e.trackEvent('Tab.Opened', n);
            }),
                (t.hc = function (e, t) {
                    let { skeletonId: i = '', mainObjectType: r = s.DomainObjectType.NonApplicable, mainObjectId: l = '' } = t,
                        o = (0, a.makeMetaParams)(1),
                        n = { ...t, skeletonId: i, mainObjectType: r, mainObjectId: l, _meta: o };
                    e.trackEvent('Tab.Loaded', n);
                }));
            let a = i(92420),
                s = i(7356);
        },
        89021: (e) => {
            e.exports = { carousel: 'PlaylistFilters_carousel__pO6nw', carousel_noSmooth: 'PlaylistFilters_carousel_noSmooth__cqaBs' };
        },
        89643: (e, t, i) => {
            'use strict';
            i.d(t, { B: () => T });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                l = i(53548),
                o = i(50987),
                n = i(74648),
                c = i(58390),
                d = i(17392),
                m = i(60385),
                _ = i(96817),
                u = i(52300),
                p = i(29504),
                h = i(29595),
                v = i(74965),
                x = i(72288),
                C = i(67174),
                A = i(66943),
                b = i(96825),
                j = i.n(b);
            let T = (0, r.PA)((e) => {
                let { className: t } = e,
                    { formatMessage: i } = (0, o.A)(),
                    { createPlaylist: r } = (0, x.g)(),
                    { notify: b } = (0, v.l)(),
                    T = (0, c.useRouter)(),
                    N = (0, l.useRef)(!1),
                    I = (0, l.useCallback)(async () => {
                        if (N.current) return;
                        N.current = !0;
                        let e = await r.create({ title: i({ id: 'entity-names.new-playlist' }), visibility: m.L.PUBLIC });
                        if (e) {
                            let { href: t } = (0, C.u)('/playlists/:playlistUuid', { params: { playlistUuid: e } });
                            T.push(t);
                        } else (b((0, a.jsx)(A.h, { error: i({ id: 'playlist-errors.failed-to-create-playlist' }) }), { containerId: h.u.ERROR }), (N.current = !1));
                    }, [r, i, T, b]);
                return (
                    (0, l.useEffect)(
                        () => () => {
                            r.reset();
                        },
                        [r],
                    ),
                    (0, a.jsxs)('div', {
                        className: (0, s.$)(j().root, t),
                        'data-test-id': d.OA.playlist.CREATE_PLAYLIST_CARD,
                        children: [
                            (0, a.jsx)(_.$, {
                                className: j().button,
                                icon: (0, a.jsx)(u.I, { className: j().icon, variant: 'add', size: 'l' }),
                                radius: 's',
                                'aria-label': i({ id: 'playlist-actions.create-playlist' }),
                                onClick: I,
                                flexIcon: !0,
                                isBlock: !0,
                                'data-test-id': d.OA.playlist.CREATE_PLAYLIST_BUTTON,
                            }),
                            (0, a.jsx)(p.HL, {
                                weight: 'medium',
                                size: 's',
                                variant: 'div',
                                className: j().text,
                                'data-test-id': d.OA.playlist.CREATE_PLAYLIST_TITLE,
                                children: (0, a.jsx)(n.A, { id: 'collection.new-playlist' }),
                            }),
                        ],
                    })
                );
            });
        },
        90233: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => S });
            var a = i(88800),
                s = i(53548),
                r = i(7356),
                l = i(65338),
                o = i(23248),
                n = i(29993),
                c = i(79070),
                d = i(98427),
                m = i(72288),
                _ = i(65724),
                u = i(84961),
                p = i(94159),
                h = i(17392),
                v = i(11372),
                x = i(6900),
                C = i(8655),
                A = i(29126),
                b = i.n(A),
                j = i(50987),
                T = i(15816),
                N = i(96817),
                I = i(51611);
            let f = (e) => {
                    let { isPlayButtonVisible: t, onPlayClick: i } = e,
                        { formatMessage: s } = (0, j.A)(),
                        { language: r } = (0, I.h)();
                    return (
                        (0, T.u)(),
                        (0, a.jsxs)(a.Fragment, {
                            children: [
                                (0, a.jsx)('iframe', {
                                    referrerPolicy: 'no-referrer',
                                    sandbox: 'allow-forms allow-modals allow-popups allow-scripts allow-same-origin',
                                    className: b().iframe,
                                    src: ''.concat('https://lumen.yandex.ru/lumen/birth?utm_source=music&utm_medium=q2v', '&lang=').concat(r),
                                    'data-test-id': h.S7.AWAKE_LUMEN_MODAL_IFRAME,
                                }),
                                (0, a.jsx)(N.$, {
                                    className: (0, _.$)(b().playButton, t && b().playButtonVisible),
                                    radius: 'xxxl',
                                    size: 'default',
                                    variant: 'default',
                                    color: 'primary',
                                    onClick: i,
                                    'data-test-id': h.S7.AWAKE_LUMEN_MODAL_PLAY_BUTTON,
                                    children: s({ id: 'player-actions.listen' }),
                                }),
                            ],
                        })
                    );
                },
                L = (0, u.PA)((e) => {
                    let { open: t, onOpenChange: i, onPlayAfterAwake: l } = e,
                        {
                            lumen: o,
                            settings: { isMobile: c },
                        } = (0, m.g)(),
                        [d, u] = (0, s.useState)(!1),
                        A = (0, p.I)(),
                        j = (0, n.c)(async (e) => {
                            let t = o.isAwakened;
                            try {
                                e || (await o.getData(!0));
                            } finally {
                                (e ||
                                    t ||
                                    !o.isAwakened ||
                                    A({
                                        actionType: r.ActionType.LumenAwakened,
                                        userInteractionType: r.UserInteractionType.Tap,
                                        entityId: r.EntityTypes.Button,
                                        entityType: r.EntityTypes.Button,
                                    }),
                                    i(e));
                            }
                        }),
                        T = (0, n.c)(() => j(!1)),
                        N = (0, n.c)(() => {
                            (l(), j(!1));
                        });
                    return (
                        (0, s.useEffect)(() => {
                            if (!t) return void u(!1);
                            let e = window.setTimeout(() => u(!0), o.playButtonShowDelay);
                            return () => window.clearTimeout(e);
                        }, [t, o.playButtonShowDelay]),
                        (0, a.jsx)(v.a, {
                            open: t,
                            onOpenChange: j,
                            onClose: T,
                            placement: c ? 'default' : 'center',
                            size: 'fitContent',
                            overlayColor: 'full',
                            className: (0, _.$)(b().root, (0, x.J)(C.S.Dark)),
                            headerClassName: b().header,
                            contentClassName: b().content,
                            closeOnOutsidePress: !0,
                            closeButtonDataTestId: h.S7.AWAKE_LUMEN_MODAL_CLOSE_BUTTON,
                            escapeKey: !0,
                            'data-test-id': h.S7.AWAKE_LUMEN_MODAL,
                            children: (0, a.jsx)(f, { isPlayButtonVisible: d, onPlayClick: N }),
                        })
                    );
                }),
                S = () => {
                    let { lumen: e } = (0, m.g)(),
                        t = (0, s.useRef)(null),
                        [i, _] = (0, s.useState)(!1),
                        [u, p] = (0, s.useState)(0),
                        h = (0, n.c)((e) => {
                            ((t.current = e), i || (p((e) => e + 1), _(!0)));
                        }),
                        v = (0, n.c)(() => {
                            var e;
                            return null == (e = t.current) ? void 0 : e.call(t);
                        }),
                        x = (0, n.c)((e) => {
                            (e || (t.current = null), _(e));
                        });
                    return {
                        awakeLumenModal: (0, c.L)(() => {
                            if (e.isEnabled)
                                return (0, a.jsx)(
                                    l.a,
                                    {
                                        shouldTrackIncomingDeeplink: !1,
                                        mainObjectId: '',
                                        mainObjectType: r.DomainObjectType.Lumen,
                                        pageId: r.AppScreen.LumenAwakeningScreen,
                                        pageIdForFrom: d.b.LUMEN_AWAKENING_SCREEN,
                                        pageStyle: r.PageStyles.Sheet,
                                        pagePlacement: r.PagePlacements.Bottom,
                                        children: (0, a.jsx)(o.B, {
                                            objectId: '',
                                            objectType: r.DomainObjectType.Lumen,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, a.jsx)(L, { open: i, onOpenChange: x, onPlayAfterAwake: v }),
                                        }),
                                    },
                                    u,
                                );
                        }),
                        requestAwakeLumenModal: h,
                    };
                };
        },
        90285: (e) => {
            e.exports = {
                root: 'DonationCard_root__81nc5',
                donation: 'DonationCard_donation__SlArJ',
                cover: 'DonationCard_cover__Mqb3g',
                image: 'DonationCard_image__xABTn',
                container: 'DonationCard_container__1xkqs',
                text: 'DonationCard_text__mdeXx',
                artist: 'DonationCard_artist__xq4Jw',
                goal: 'DonationCard_goal__6BdcG',
                label: 'DonationCard_label__T_hDw',
                shimmer: 'DonationCard_shimmer__cMO7r',
                shimmerContainer: 'DonationCard_shimmerContainer__9ZH20',
                shimmerText: 'DonationCard_shimmerText__TrtjR',
                shimmerCover: 'DonationCard_shimmerCover__U6Rwp',
                shimmerArtist: 'DonationCard_shimmerArtist__jRQCV',
                shimmerGoal: 'DonationCard_shimmerGoal__UGSTd',
                shimmerButton: 'DonationCard_shimmerButton__LYfOm',
            };
        },
        90865: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                view: 'ClipCard_view__MYSwA',
                playButton: 'ClipCard_playButton__0Wyss',
                duration: 'ClipCard_duration__89ZCx',
                image: 'ClipCard_image__hSUud',
                media: 'ClipCard_media__dU4RM',
                unavailableCover: 'ClipCard_unavailableCover__Zd9jl',
                cover: 'ClipCard_cover__ztEok',
                cover_withoutOffset: 'ClipCard_cover_withoutOffset__aasE2',
                root: 'ClipCard_root__kzWjg',
                srTitleLink: 'ClipCard_srTitleLink__0tQdz',
                title: 'ClipCard_title__I1s7Q',
                artistLink: 'ClipCard_artistLink__t6oPP',
                titleLink: 'ClipCard_titleLink__g3HDM',
                version: 'ClipCard_version__w9PM7',
            };
        },
        91289: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => Q });
            var a = i(88800),
                s = i(65724),
                r = i(55482),
                l = i(84961),
                o = i(53548),
                n = i(50987),
                c = i(35412),
                d = i(7356),
                m = i(67618),
                _ = i(45149),
                u = i(17392),
                p = i(18593),
                h = i(29993),
                v = i(79070),
                x = i(52073),
                C = i(90688),
                A = i(7555),
                b = i(29504),
                j = i(13946),
                T = i(44318),
                N = i(64284),
                I = i(98427),
                f = i(84384),
                L = i(54965),
                S = i(97361),
                g = i(55693),
                y = i(99313),
                k = i(20585),
                E = i(39079),
                R = i(72288),
                w = i(62270),
                P = i.n(w),
                O = i(76816),
                D = i(8990),
                M = i(16704),
                B = i(8299),
                V = i(90865),
                U = i.n(V),
                W = i(52300),
                z = i(38769),
                H = i(49738),
                K = i(64546),
                Y = i(777),
                F = i(57899),
                $ = i.n(F);
            let G = (0, l.PA)((e) => {
                let { className: t, clip: i, likeIconSize: r = 'xxs' } = e,
                    { user: l } = (0, R.g)(),
                    { sendLikeSearchFeedback: n } = (0, g.z)(),
                    c = (0, z.K)(i),
                    [d, m] = (0, o.useState)(!1),
                    [_, p] = (0, o.useState)(!1),
                    v = (0, h.c)(() => {
                        (d || i.isLiked || (m(!0), null == n || n()), c());
                    });
                return (0, a.jsx)('div', {
                    className: (0, s.$)($().root, $().controls, t, { [$().controls_disabled]: !i.isAvailable }),
                    children:
                        i.isAvailable &&
                        (0, a.jsxs)(a.Fragment, {
                            children: [
                                (0, a.jsx)(K.WithOffline, {
                                    fallback: (0, a.jsx)(H.c, {
                                        size: 'xs',
                                        iconSize: r,
                                        className: (0, s.$)($().item, $().likeIcon),
                                        isLiked: i.isLiked,
                                        onClick: v,
                                        disabled: !l.isAuthorized,
                                    }),
                                }),
                                (0, a.jsx)(Y.z, {
                                    placement: 'top-start',
                                    icon: (0, a.jsx)(W.I, { variant: 'more', size: 'xs' }),
                                    size: 'xs',
                                    clip: i,
                                    className: (0, s.$)($().contextMenu, { [$().contextMenu_visible]: _ }),
                                    onOpenChange: p,
                                    open: _,
                                    'data-test-id': u.Kq.clip.CLIP_CONTEXT_MENU_BUTTON,
                                }),
                            ],
                        }),
                });
            });
            var X = i(61849),
                Z = i.n(X);
            let Q = (0, l.PA)((e) => {
                var t;
                let { clip: i, className: l, coverClassName: w, playButtonIconSize: V = 'xs', likeIconSize: W, shouldShowTimecode: z = !1 } = e,
                    { fullscreenVideoPlayer: H } = (0, R.g)(),
                    { formatMessage: K } = (0, n.A)(),
                    Y = (0, S.P)(null != (t = i.duration) ? t : 0),
                    F = (0, m.S)(),
                    $ = (0, _.D)(),
                    { from: X } = (0, f.f)({ pageId: I.b.VIDEO_PLAYER, contextId: H.state.contextId, contextType: p.K.Various, blockId: N.U.CLIPS }),
                    [Q, q] = (0, o.useState)(!1),
                    { sendNavigateSearchFeedback: J, sendPlaySearchFeedback: ee } = (0, g.z)(),
                    et = (0, T.C)(),
                    ei = (0, o.useRef)(null),
                    ea = (0, h.c)(() => {
                        ei.current && ((ei.current.currentTime = 0), ei.current.play());
                    }),
                    es = (0, o.useMemo)(() => (0, r.A)(ea, 500), [ea]),
                    er = (0, h.c)(() => {
                        var e;
                        null == (e = ei.current) || e.pause();
                    }),
                    el = (0, o.useMemo)(() => H.ids.indexOf(i.clipId), [H, i.clipId]),
                    { isPlaying: eo } = (0, E.D)({
                        playContextParams: {
                            contextData: { type: p.K.Various, meta: { id: y.H.VARIOUS_CLIP_CONTEXT }, from: X },
                            queueParams: { index: el },
                            entitiesData: H.entitiesData,
                            loadContextMeta: !1,
                        },
                        entityId: String(i.clipId),
                        sonataState: H.state,
                        playbackId: k.V.CLIP,
                    }),
                    en = (0, h.c)(() => {
                        (et([i.clipId]), Q || eo || (q(!0), null == ee || ee()), null == J || J(), F({ to: d.AppScreen.VideoScreen }));
                    }),
                    ec = (0, B.X)({ clip: i, callback: en }),
                    ed = (0, h.c)((e) => {
                        ((0, x.P)(e, P().ripple), ec(e));
                    }),
                    em = (0, v.L)(() =>
                        (0, a.jsx)(b.HL, {
                            className: (0, s.$)(P().text, P().titleText),
                            'aria-hidden': !0,
                            variant: 'div',
                            type: 'entity',
                            size: 'm',
                            weight: 'medium',
                            lineClamp: 1,
                            children: i.title,
                        }),
                    ),
                    e_ = (0, o.useCallback)(
                        (e, t) => {
                            var s;
                            return (null == (s = i.artists) ? void 0 : s.length)
                                ? (0, a.jsx)(j.i, { linkClassName: e, captionClassName: t, artists: i.artists, lineClamp: 1 })
                                : null;
                        },
                        [i.artists],
                    ),
                    eu = K({ id: 'entity-names.clip-name' }, { clipName: i.title }),
                    ep = (0, v.L)(() =>
                        i.isAvailable
                            ? (0, a.jsxs)(A.t, {
                                  className: (0, s.$)(Z().cover, U().cover, U().cover_withoutOffset, w),
                                  radius: 'xs',
                                  onMouseEnter: es,
                                  onMouseLeave: er,
                                  children: [
                                      i.previewUrl &&
                                          (0, a.jsx)('video', {
                                              className: U().media,
                                              ref: ei,
                                              poster: i.thumbnail && (0, c.oZ)(i.thumbnail, 80),
                                              playsInline: !0,
                                              muted: !0,
                                              loop: !0,
                                              'aria-hidden': !0,
                                              children: (0, a.jsx)('source', { src: i.previewUrl, type: 'video/mp4' }),
                                          }),
                                      i.thumbnail &&
                                          (0, a.jsx)(C._V, {
                                              className: U().image,
                                              src: i.thumbnail,
                                              fit: 'cover',
                                              withAvatarReplace: !0,
                                              size: 80,
                                              createUrlReplacer: c.oZ,
                                              alt: eu,
                                          }),
                                      void 0 !== i.duration &&
                                          z &&
                                          (0, a.jsx)(b.HL, {
                                              variant: 'span',
                                              className: (0, s.$)(U().duration, Z().duration),
                                              type: 'entity',
                                              size: 'xs',
                                              weight: 'medium',
                                              role: 'text',
                                              'aria-label': Y,
                                              children: (0, a.jsx)('span', { 'aria-hidden': 'true', children: (0, L.E)(i.duration, i.duration) }),
                                          }),
                                      (0, a.jsx)(M.D, { variant: 'filled', className: U().playButton, onClick: ec, iconSize: V }),
                                  ],
                              })
                            : (0, a.jsxs)(A.t, {
                                  className: (0, s.$)(Z().cover, Z().unavailable, w),
                                  radius: 'xs',
                                  children: [
                                      (0, a.jsx)(C.Ab, {
                                          className: U().image,
                                          iconVariant: 'unavailable',
                                          iconSize: 'xs',
                                          'data-test-id': u.S7.ENTITY_COVER_FALLBACK_IMAGE,
                                      }),
                                      (0, a.jsx)(M.D, { variant: 'filled', className: U().playButton, iconSize: V, disabled: !0 }),
                                  ],
                              }),
                    );
                return (0, a.jsxs)(D.C, {
                    ref: $,
                    className: (0, s.$)(P().root, { [P().root_disabled]: !i.isAvailable }, Z().root, l),
                    onClick: ed,
                    'data-test-id': u.Kq.clip.HORIZONTAL_CLIP_CARD,
                    children: [
                        ep,
                        (0, a.jsx)(O.r, {
                            isDisabled: !i.isAvailable,
                            title: em,
                            artistsComponent: e_,
                            getDescriptionTexts: i.getDescriptionTexts,
                            explicitMarkVariant: i.explicitDisclaimer,
                            isLiked: i.isLiked,
                        }),
                        (0, a.jsx)(G, { className: P().controlsBar, clip: i, likeIconSize: W }),
                    ],
                });
            });
        },
        93671: (e, t, i) => {
            'use strict';
            i.d(t, { t: () => h });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                l = i(53548),
                o = i(7356),
                n = i(23248),
                c = i(53323),
                d = i(69323),
                m = i(77605),
                _ = i(55737),
                u = i.n(_);
            let p = (0, r.PA)((e) => {
                    let {
                            forwardRef: t,
                            clipCardTitleClassName: i,
                            clipCardArtistLinkClassName: r,
                            carouselItemClassName: _,
                            isShimmerVisible: p,
                            isShimmerActive: h,
                            containerClassName: v,
                            artistIdWithoutLink: x,
                            withVideo: C = !0,
                            clips: A,
                            shouldOpenModalOnCardClick: b = !0,
                            itemCounter: j,
                        } = e,
                        T = (0, l.useId)(),
                        N = (0, l.useMemo)(() => {
                            if (p) return Array.from({ length: 5 }, (e, t) => (0, a.jsx)(m.k, { isActive: h }, t));
                            return null == A
                                ? void 0
                                : A.map((e, t) =>
                                      (0, a.jsx)(
                                          n.B,
                                          {
                                              objectType: o.DomainObjectType.Video,
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              objectId: String(e.clipId),
                                              children: (0, a.jsx)(d.F, {
                                                  titleClassName: i,
                                                  artistLinkClassName: r,
                                                  clip: e,
                                                  withVideo: C,
                                                  artistIdWithoutLink: x,
                                                  shouldOpenModalOnCardClick: b,
                                              }),
                                          },
                                          e.clipId,
                                      ),
                                  );
                        }, [i, r, p, h, x, C, A, b]);
                    return (0, a.jsx)(c.F, {
                        className: (0, s.$)(u().itemCounter, { [u()['itemCounter_'.concat(j)]]: j }, v),
                        ref: t,
                        itemClassName: (0, s.$)(u().item, u().important, _),
                        'aria-labelledby': T,
                        children: N,
                    });
                }),
                h = (0, l.forwardRef)((e, t) => (0, a.jsx)(p, { forwardRef: t, ...e }));
        },
        94058: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => T });
            var a = i(88800),
                s = i(65724),
                r = i(14231),
                l = i(84961),
                o = i(53548),
                n = i.t(o, 2),
                c = i(17392),
                d = i(88021),
                m = {
                    810: (e) => {
                        e.exports = n;
                    },
                },
                _ = {},
                u = {};
            ((() => {
                (Object.defineProperty(u, '__esModule', { value: !0 }), (u.useForwardRef = void 0));
                let e = (function e(t) {
                    var i = _[t];
                    if (void 0 !== i) return i.exports;
                    var a = (_[t] = { exports: {} });
                    return (m[t](a, a.exports, e), a.exports);
                })(810);
                u.useForwardRef = function (t, i) {
                    let a = (0, e.useRef)(i);
                    return (
                        (0, e.useEffect)(() => {
                            t && ('function' == typeof t ? t(a.current) : (t.current = a.current));
                        }, [t]),
                        a
                    );
                };
            })(),
                u.__esModule);
            var p = u.useForwardRef,
                h = i(32353),
                v = i(72288),
                x = i(31764),
                C = i(81192),
                A = i.n(C);
            let b = { [h.u.Desktop]: { start: 40, end: 20 }, [h.u.Mobile]: { start: 40, end: 40 } },
                j = (0, l.PA)((e) => {
                    let {
                            className: t,
                            carouselElement: i,
                            forwardRef: l,
                            scrollPadding: n,
                            isCarouselBetweenArrows: m = !1,
                            controlsWrapperClassName: _,
                            buttonSize: u,
                            buttonVariant: C,
                            withSecondaryColor: j,
                        } = e,
                        {
                            settings: { isMobile: T },
                        } = (0, v.g)(),
                        N = p(l, null),
                        { shouldBackwardButtonBeDisabled: I, shouldForwardButtonBeDisabled: f, shouldHideControls: L } = (0, d.Y)(N),
                        [S, g] = (0, o.useMemo)(() => {
                            let e = (0, r.A)(b, n);
                            return [T ? e[h.u.Mobile].start : e[h.u.Desktop].start, T ? e[h.u.Mobile].end : e[h.u.Desktop].end];
                        }, [n, T]),
                        y = (0, o.useCallback)(
                            (e) => {
                                var t;
                                let i = null == (t = N.current) ? void 0 : t.children[e],
                                    { current: a } = N;
                                if (!a || !(i instanceof HTMLElement)) return;
                                if (i.offsetLeft - a.scrollLeft < S) {
                                    a.scrollLeft = i.offsetLeft - S;
                                    return;
                                }
                                let s = a.scrollLeft + a.clientWidth - i.offsetLeft - i.offsetWidth;
                                s < g && (a.scrollLeft -= s - g);
                            },
                            [N, g, S],
                        ),
                        k = (0, o.useCallback)(
                            (e) => {
                                var t, a;
                                (y(e), null == (t = (a = i.props).onTabChange) || t.call(a, e));
                            },
                            [i, y],
                        ),
                        E = (0, o.cloneElement)(i, { forwardRef: N, className: (0, s.$)(A().wrapper, i.props.className, A().carousel, A().important), onTabChange: k });
                    return (0, a.jsxs)('div', {
                        className: (0, s.$)(
                            A().root,
                            {
                                [A().root_carouselBetweenArrows]: m,
                                [A().root_arrowLeft_hidden]: I,
                                [A().root_arrowRight_hidden]: f,
                                [A().root_arrow_hidden]: I && f && L,
                            },
                            t,
                        ),
                        'data-test-id': c.S7.CAROUSEL_WITH_ARROWS,
                        children: [
                            (0, a.jsx)('div', { className: A().list, children: E }),
                            !T &&
                                (0, a.jsx)(x.X, {
                                    className: (0, s.$)(A().buttons, _),
                                    carouselRef: N,
                                    backwardControlClassName: A().control,
                                    forwardControlClassName: A().control,
                                    withSecondaryColor: j,
                                    buttonSize: u,
                                    buttonVariant: C,
                                }),
                        ],
                    });
                }),
                T = (0, o.forwardRef)((e, t) => (0, a.jsx)(j, { forwardRef: t, ...e }));
        },
        94607: (e) => {
            e.exports = {
                root: 'SearchHistory_root__0z_bV',
                fallback: 'SearchHistory_fallback____oTN',
                button: 'SearchHistory_button__LBJeT',
                content: 'SearchHistory_content__wSN8E',
            };
        },
        95631: (e) => {
            e.exports = {
                root: 'LikesAndHistoryItem_root__oI1gk',
                link: 'LikesAndHistoryItem_link__snTl_',
                start: 'LikesAndHistoryItem_start__wdtiV',
                textContainer: 'LikesAndHistoryItem_textContainer__yGdOu',
                titleIcon: 'LikesAndHistoryItem_titleIcon__2D_yS',
                title: 'LikesAndHistoryItem_title__hdi2H',
                subtitle: 'LikesAndHistoryItem_subtitle__ghuKi',
                covers: 'LikesAndHistoryItem_covers__9k_yw',
                coverContainer: 'LikesAndHistoryItem_coverContainer__fwXXJ',
                cover: 'LikesAndHistoryItem_cover__QlRhz',
            };
        },
        95960: (e) => {
            e.exports = {
                root: 'ConcertMeta_root__CkKU3',
                city: 'ConcertMeta_city__ngDq2',
                info: 'ConcertMeta_info__czKlU',
                time: 'ConcertMeta_time__gX09u',
                cashback: 'ConcertMeta_cashback__fkZfk',
                meta: 'ConcertMeta_meta__GteL_',
                title: 'ConcertMeta_title__cqonb',
                location: 'ConcertMeta_location__HuUgv',
                rating: 'ConcertMeta_rating__P4Ana',
                separator: 'ConcertMeta_separator__BcJsF',
            };
        },
        96825: (e) => {
            e.exports = {
                root: 'CreatePlaylistCard_root__pMDua',
                button: 'CreatePlaylistCard_button__ZaAtb',
                icon: 'CreatePlaylistCard_icon__09K9N',
                text: 'CreatePlaylistCard_text__dd9Q6',
            };
        },
        97361: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => r });
            var a = i(50987),
                s = i(29831);
            let r = (e) => {
                let { formatMessage: t } = (0, a.A)();
                return (0, s.j)(e, t);
            };
        },
        97639: (e) => {
            e.exports = {
                root_withControls: 'CollectionAlbumsPresaves_root_withControls__qE_u_',
                controls: 'CollectionAlbumsPresaves_controls__8twKX',
                header: 'CollectionAlbumsPresaves_header__1flkp',
                important: 'CollectionAlbumsPresaves_important__EkdBU',
                tab: 'CollectionAlbumsPresaves_tab__V6yvN',
                tabCarousel: 'CollectionAlbumsPresaves_tabCarousel__hobTn',
                tabPanel: 'CollectionAlbumsPresaves_tabPanel__ZHz6v',
                carouselEmpty: 'CollectionAlbumsPresaves_carouselEmpty__8szhR',
                item: 'CollectionAlbumsPresaves_item__to1P9',
            };
        },
        97754: (e) => {
            e.exports = {
                plate: 'MixesGridMixCard_plate__ONH3P',
                root: 'MixesGridMixCard_root__HHE7z',
                subcover: 'MixesGridMixCard_subcover__z5sBj',
                link: 'MixesGridMixCard_link__D3_S6',
                header: 'MixesGridMixCard_header__t24VH',
                title: 'MixesGridMixCard_title__fKTCy',
                cover: 'MixesGridMixCard_cover__Ra3ic',
            };
        },
        97804: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { J: () => a }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(a || (a = {})));
        },
        97888: (e) => {
            e.exports = {
                content: 'ContinueListenBaseItem_content__Rdrbh',
                root: 'ContinueListenBaseItem_root__FH7Jk',
                root_bookshelf: 'ContinueListenBaseItem_root_bookshelf__cKQqb',
                root_newEpisodes: 'ContinueListenBaseItem_root_newEpisodes__OTZgU',
                root_withLastPlayed: 'ContinueListenBaseItem_root_withLastPlayed__1Z2P5',
                title: 'ContinueListenBaseItem_title__vvDta',
                root_withCovers: 'ContinueListenBaseItem_root_withCovers__Y4w7V',
                link: 'ContinueListenBaseItem_link__3xuh7',
                textContainer: 'ContinueListenBaseItem_textContainer__1nvoM',
                titleIcon: 'ContinueListenBaseItem_titleIcon__4lGcT',
                subtitle: 'ContinueListenBaseItem_subtitle__jFLLT',
                covers: 'ContinueListenBaseItem_covers__bCLfi',
                coverContainer: 'ContinueListenBaseItem_coverContainer__qdnAa',
                cover: 'ContinueListenBaseItem_cover__gSp5J',
            };
        },
        99313: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => a });
            var a = (function (e) {
                return ((e.VARIOUS_CLIP_CONTEXT = 'various-clip-context'), e);
            })({});
        },
        99525: (e) => {
            e.exports = {
                artistLink: 'ArtistPick_artistLink__WYRFP',
                artistsSpoiler: 'ArtistPick_artistsSpoiler__HBKka',
                subTitle: 'ArtistPick_subTitle__5SJFj',
                text: 'ArtistPick_text__sIhNG',
                smallCoverContainer: 'ArtistPick_smallCoverContainer__iBgJu',
                cover: 'ArtistPick_cover__9utVr',
                smallCover: 'ArtistPick_smallCover__6NSnL',
                shimmerCover: 'ArtistPick_shimmerCover__HIauy',
            };
        },
    },
]);

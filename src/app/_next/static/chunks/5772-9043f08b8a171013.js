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
                n = i(18755),
                c = i(19696),
                d = i(42551),
                m = i(38769),
                _ = i(4370),
                u = i(95210),
                p = i(72288),
                h = i(98953),
                v = i(18130),
                C = i(93091),
                x = i(74064);
            let A = (0, s.PA)((e) => {
                let { onOpenChange: t, open: i, placement: s, isFullscreenMobile: A = !1, icon: b, size: j, clip: T, ...N } = e,
                    { currentClipInfo: I, settings: f, user: S } = (0, p.g)(),
                    { formatMessage: y } = (0, r.A)(),
                    { shareLink: g, pathname: L } = (0, v.b)(_.Z.video.href, { query: { ids: String(T.clipId) } }),
                    k = A || f.isMobile;
                (0, u.N)(i);
                let R = (0, m.K)(T),
                    E = (0, n.c)(() => {
                        (I.setClipId(T.clipId), I.modal.open());
                    }),
                    w = { variant: h.Y.CLIP, id: T.clipId, title: T.title, path: L };
                return (0, a.jsxs)(d.W1, {
                    isMobile: k,
                    placement: s,
                    offsetOptions: -10,
                    open: i,
                    onOpenChange: t,
                    icon: b,
                    size: j,
                    containerDataTestId: o.Kq.clip.CLIP_CONTEXT_MENU,
                    ariaLabel: y({ id: 'interface-actions.context-menu' }),
                    variant: 'text',
                    ...N,
                    children: [
                        (0, a.jsx)(C.T, { onClick: R, isLiked: T.isLiked, disabled: !S.isAuthorized }),
                        (0, a.jsx)(x.H, { shareLink: g, entityMeta: w }),
                        (0, a.jsx)(d.Dr, {
                            onClick: E,
                            icon: (0, a.jsx)(c.t, { variant: 'info', size: 'xxs' }),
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
                icon_lumen: 'QueryToVibeBase_icon_lumen__avViX',
                meta: 'QueryToVibeBase_meta__hQX1A',
                controls: 'QueryToVibeBase_controls__MZ7Wo',
            };
        },
        7857: (e) => {
            e.exports = { root: 'ClipsCarousel_root__r1mGp', controls: 'ClipsCarousel_controls__nZB6r' };
        },
        8299: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => l });
            var a = i(18755),
                s = i(58217),
                r = i(72288);
            let l = (e) => {
                let { clip: t, callback: i } = e,
                    {
                        disclaimerModalState: l,
                        modals: { disclaimerModal: o },
                    } = (0, r.g)(),
                    n = (0, s.l)({ entity: t, callback: i, modalBehavior: { closeOnOutside: !1, closeOnEscape: !1 }, preventDefaultWhenSafe: !0 });
                return (0, a.c)((e) => {
                    if ((null == t ? void 0 : t.isAvailable) && t.isRestrictedByContentSettings) {
                        (null == e || e.preventDefault(), l.setContentRestriction(t.restrictedContentMark), o.open());
                        return;
                    }
                    n(e);
                });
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
            i.d(t, { L: () => h });
            var a = i(88800),
                s = i(65724),
                r = i(53548),
                l = i(50987),
                o = i(74648),
                n = i(17392),
                c = i(31006),
                d = i(19696),
                m = i(24767),
                _ = i(59304),
                u = i(4044),
                p = i.n(u);
            let h = (e) => {
                let { reloadBlocks: t, closeToast: i } = e,
                    u = (0, r.useRef)(null),
                    { formatMessage: h } = (0, l.A)();
                (0, r.useEffect)(() => {
                    var e;
                    null == (e = u.current) || e.focus({ preventScroll: !0 });
                }, []);
                let v = (0, r.useMemo)(
                    () =>
                        (0, a.jsxs)('div', {
                            className: p().message,
                            'data-test-id': n.S7.NOTIFICATION_RELOAD_BLOCKS,
                            children: [
                                (0, a.jsx)(m.t, {
                                    className: p().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    children: (0, a.jsx)(o.A, { id: 'error-messages.error-load-part-page' }),
                                }),
                                (0, a.jsx)(c.t, {
                                    ref: u,
                                    className: p().button,
                                    onClick: t,
                                    variant: 'text',
                                    'aria-label': h({ id: 'interface-actions.reload-part-page' }),
                                    icon: (0, a.jsx)(d.t, { variant: 'reset', size: 'xxs', className: p().icon }),
                                }),
                            ],
                        }),
                    [h, t],
                );
                return (0, a.jsx)(_.$, { className: (0, s.$)(p().root, p().important), message: v, closeToast: i });
            };
        },
        9512: (e, t, i) => {
            'use strict';
            i.d(t, { s: () => l });
            var a = i(11689),
                s = i(53548),
                r = i(18755);
            let l = () => {
                let e = (0, s.useRef)(null),
                    t = (0, r.c)(() => {
                        e.current && ((e.current.currentTime = 0), e.current.play());
                    }),
                    i = (0, s.useMemo)(() => (0, a.A)(t, 500), [t]),
                    l = (0, r.c)(() => {
                        var t;
                        (i.cancel(), null == (t = e.current) || t.pause());
                    });
                return {
                    videoRef: (0, r.c)((t) => {
                        (t || l(), (e.current = t));
                    }),
                    handleMouseEnter: i,
                    handleMouseLeave: l,
                };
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
            i.d(t, { K: () => x });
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
                C = i.n(v);
            let x = (0, r.PA)((e) => {
                var t;
                let {
                        track: i,
                        playContextParams: r,
                        className: v,
                        withDNDBlock: x,
                        isDragging: A,
                        draggingClassName: b,
                        ignoreDislikedStyles: j,
                        withSecondaryColor: T,
                        handleRemove: N,
                        withDislike: I,
                        withTrailer: f = !0,
                        beforeTitle: S,
                        removeButtonAriaLabel: y,
                        hideControls: g,
                    } = e,
                    L = (0, c.D)({ playContextParams: r, entityId: i.entityId }),
                    {
                        settings: { isMobile: k },
                    } = (0, d.g)(),
                    R = (0, n.X)(i.trackSource, { isMobile: k }),
                    E = (0, l.useCallback)(
                        (e) =>
                            (0, a.jsx)(m.q, {
                                hasContentRestrictionModalAccess: i.isAvailable && i.isRestrictedByContentSettings,
                                isAvailable: i.isAvailableForInteraction,
                                isDisliked: i.isDisliked,
                                coverUri: i.coverUri,
                                title: i.title,
                                className: C().playButtonCell,
                                ignoreDislikedStyles: j,
                                radius: 'xs',
                                ...e,
                            }),
                        [j, i.coverUri, i.isAvailable, i.isRestrictedByContentSettings, i.isAvailableForInteraction, i.isDisliked, i.title],
                    );
                return (0, a.jsx)(h.C, {
                    className: (0, s.$)(v, { [C().trackWithDots]: x, [C().important]: x }),
                    track: i,
                    beforeBlock: x ? (0, a.jsx)(_.O, { className: (0, s.$)(C().dots, b), isDragging: A }) : void 0,
                    meta: (0, a.jsx)(p.j, { withArtistLink: R, beforeTitle: S, track: i, ignoreDislikedStyles: j, withSecondaryColor: T }),
                    playButtonCellRender: E,
                    controls: (0, a.jsx)(u.Q, {
                        track: i,
                        className: C().controlsBarCell,
                        ignoreDislikedStyles: j,
                        utmLink: null == (t = r.contextData) ? void 0 : t.utmLink,
                        withSecondaryColor: T,
                        handleRemove: N,
                        withDislike: I,
                        withTrailer: f,
                        removeButtonAriaLabel: y,
                        hideControls: g,
                    }),
                    ...L,
                    'data-test-id': o.Kq.track.TRACK_PLAYLIST,
                });
            });
        },
        11510: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => n });
            var a = i(53548),
                s = i(96820),
                r = i(18755),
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
            var a = i(58522);
            let s = [a.t.ARTIST_POPULAR_TRACKS_AND_RELEASES, a.t.FAMILIAR_YOU_AND_ARTIST_PICK],
                r = (e) => s.includes(e.type);
        },
        13060: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => d });
            var a = i(88800),
                s = i(65724),
                r = i(17392),
                l = i(19696),
                o = i(24767),
                n = i(19872),
                c = i.n(n);
            let d = (e) => {
                let { title: t, className: i, titleClassName: n, valuePercent: d } = e;
                return (0, a.jsxs)('div', {
                    className: (0, s.$)(c().root, i),
                    children: [
                        (0, a.jsx)(l.t, { 'aria-hidden': !0, className: c().icon, variant: 'plus' }),
                        (0, a.jsx)(o.t, {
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
                o = i(48686),
                n = i(31266),
                c = i(18755),
                d = i(65840),
                m = i(86535),
                _ = i(72288),
                u = i(97956),
                p = i(12739),
                h = i(17342),
                v = i(10732),
                C = i.n(v),
                x = i(20451);
            let A = (0, r.PA)((e) => {
                    let { landing: t, block: i, isIntersecting: r, forwardRef: n, onLoad: m, className: v, containerClassName: A, ...b } = e,
                        {
                            isNeededToLoad: j,
                            isLoading: T,
                            isLoaded: N,
                            isRejected: I,
                            isShimmerVisible: f,
                            isShimmerActive: S,
                            isVisible: y,
                            id: g,
                            type: L,
                            meta: k,
                            data: R,
                            setOutdated: E,
                            setIsNeededToLoad: w,
                        } = i;
                    if ((0, p.Q)(i)) return null;
                    let P = x.D[i.type];
                    (0, o.W)({ enabled: N && t.isResolved });
                    let { settings: O, experiments: D } = (0, _.g)(),
                        M = !D.checkExperiment(u.z.WebNextVirtualSkeleton, 'on') && O.browserInfo && !O.browserInfo.isSafari;
                    (0, l.useEffect)(() => {
                        (r || !y) && j && (0, h.v)(k) && t.getBlock(i);
                    }, [i, r, j, y, t, k]);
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
                    return y
                        ? (0, a.jsx)(
                              P,
                              {
                                  setIsNeededToLoad: w,
                                  setOutdated: E,
                                  isLoaded: N,
                                  isLoading: T,
                                  isShimmerVisible: f,
                                  isShimmerActive: S,
                                  isRejected: I,
                                  tracksContainerClassName: C().tracksContainer,
                                  containerClassName: (0, s.$)(C().container, C().important, A),
                                  className: (0, s.$)({ [C().container_withContentVisibility]: M && V }, v),
                                  headerClassName: C().headerContainer,
                                  meta: k,
                                  data: R,
                                  type: L,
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
        20451: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => ld });
            var a = i(58522),
                s = i(88800),
                r = i(53548),
                l = i(80822),
                o = i(94394),
                n = i(65724),
                c = i(84961),
                d = i(50987),
                m = i(74648),
                _ = i(84807),
                u = i(7600),
                p = i(52104),
                h = i(17392),
                v = i(18593),
                C = i(66084),
                x = i(18755),
                A = i(15757),
                b = i(24767),
                j = i(60757),
                T = i(13946),
                N = i(5407),
                I = i(84384),
                f = i(1344),
                S = i(4795),
                y = i(78940),
                g = i(39079),
                L = i(72288),
                k = i(81877),
                R = i(90224),
                E = i(91292),
                w = i(16704),
                P = i(79064),
                O = i.n(P);
            let D = (0, c.PA)((e) => {
                let { promo: t } = e,
                    { formatMessage: i } = (0, d.A)(),
                    a = (0, _.D)(),
                    r = (0, u.S)(),
                    o = (0, y.Z)(t.albumUrl),
                    c = (0, j.c)({ album: t.album, callback: o }),
                    P = (0, p.g)(),
                    D = (0, N.P)(),
                    {
                        paywall: { modal: M },
                    } = (0, L.g)(),
                    B = (0, S.N)(),
                    { from: V } = (0, I.f)({ contextId: t.album.id, contextType: v.K.Album }),
                    { isPlaying: U, togglePlay: W } = (0, g.D)({
                        playContextParams: {
                            contextData: { type: v.K.Album, meta: { id: t.album.id }, from: V, utmLink: (0, f.Z)(t.reportingProperties) },
                            loadContextMeta: !0,
                        },
                    }),
                    z = (0, x.c)((e) => {
                        (t.setClicked(), r({ to: l.AppScreen.AlbumScreen }), c(e));
                    }),
                    K = (0, x.c)(() => {
                        (t.setClicked(), W(), U || P());
                    }),
                    Y = (0, j.c)({ album: t.album, callback: K }),
                    F = (0, x.c)(() => {
                        if (!D()) {
                            if (B) return void M.open();
                            Y();
                        }
                    }),
                    H = i({ id: 'entity-names.album-name' }, { albumName: t.album.title }),
                    $ = t.coverContentMode === C.y.TOP;
                return (0, s.jsxs)('div', {
                    className: O().root,
                    ref: a,
                    'data-test-id': h.Kq.albumPromo.ALBUM_PROMO_CARD,
                    children: [
                        (0, s.jsxs)(A.t, {
                            className: O().artistCover,
                            radius: 'm',
                            withShadow: !0,
                            'data-test-id': h.Kq.albumPromo.ALBUM_PROMO_CARD_ARTIST_COVER,
                            children: [
                                (0, s.jsx)(E.N, {
                                    className: O().artistLink,
                                    href: t.albumUrl,
                                    onClick: z,
                                    'aria-label': H,
                                    children: (0, s.jsx)(k.B, {
                                        className: (0, n.$)(O().artistImage, { [O().artistImage_withTopPosition]: $ }),
                                        src: t.cover.uri,
                                        withAvatarReplace: !0,
                                        withAspectRatio: !0,
                                        size: 600,
                                        fit: 'cover',
                                        'aria-hidden': !0,
                                    }),
                                }),
                                (0, s.jsx)(A.t, {
                                    className: O().albumCover,
                                    radius: 'xs',
                                    'data-test-id': h.Kq.albumPromo.ALBUM_PROMO_CARD_ALBUM_COVER,
                                    children: (0, s.jsx)(E.N, {
                                        className: O().albumLink,
                                        href: t.albumUrl,
                                        onClick: z,
                                        'aria-label': H,
                                        children: (0, s.jsx)(k.B, {
                                            className: O().albumImage,
                                            src: t.album.coverUri,
                                            isAvailable: !t.album.isCoverRestrictedByContentSettings,
                                            withAvatarReplace: !0,
                                            size: 300,
                                            fit: 'cover',
                                            'aria-hidden': !0,
                                        }),
                                    }),
                                }),
                                (0, s.jsx)(w.D, {
                                    className: O().button,
                                    withRipple: !1,
                                    withHover: !1,
                                    buttonVariant: 'default',
                                    radius: 'xxxl',
                                    size: 'default',
                                    color: 'secondary',
                                    iconSize: 'xxs',
                                    isPlaying: U,
                                    onClick: F,
                                    iconClassName: O().buttonIcon,
                                    disabled: !t.album.isAvailable,
                                    children: (0, s.jsx)(b.t, {
                                        className: O().buttonText,
                                        variant: 'span',
                                        type: 'controls',
                                        size: 'm',
                                        weight: 'medium',
                                        children: (0, s.jsx)(m.A, { id: 'player-actions.listen' }),
                                    }),
                                }),
                            ],
                        }),
                        (0, s.jsxs)('div', {
                            className: O().meta,
                            children: [
                                (0, s.jsxs)('div', {
                                    className: O().titleContainer,
                                    'data-test-id': h.Kq.albumPromo.ALBUM_PROMO_CARD_TITLE,
                                    children: [
                                        (0, s.jsx)(b.t, {
                                            className: O().title,
                                            variant: 'div',
                                            lineClamp: 1,
                                            type: 'entity',
                                            size: 's',
                                            weight: 'medium',
                                            children: (0, s.jsx)(E.N, {
                                                className: O().titleLink,
                                                href: t.albumUrl,
                                                onClick: z,
                                                'data-test-id': h.Kq.albumPromo.ALBUM_PROMO_CARD_TITLE_LINK,
                                                children: t.album.title,
                                            }),
                                        }),
                                        t.album.explicitDisclaimer &&
                                            (0, s.jsx)(R.N, { getDescriptionTexts: t.album.getDescriptionTexts, variant: t.album.explicitDisclaimer, size: 'xxxs' }),
                                    ],
                                }),
                                (0, s.jsx)(T.i, { className: O().artists, linkClassName: O().artistsLink, artists: t.artists, lineClamp: 1, captionSize: 's' }),
                            ],
                        }),
                    ],
                });
            });
            var M = i(33580),
                B = i(58205),
                V = i(18486),
                U = i(31764),
                W = i(87819),
                z = i(62960),
                K = i(68282),
                Y = i.n(K);
            let F = (e) => {
                    let {
                            forwardRef: t,
                            isLoaded: i,
                            setOutdated: a,
                            headerClassName: l,
                            containerClassName: o,
                            data: c,
                            meta: d,
                            headingVariant: m,
                            className: _,
                            children: u,
                            ...p
                        } = e,
                        { intersectionPropertyId: h, ref: v } = ((e) => {
                            let { forwardedRef: t, isLoaded: i, data: a, setOutdated: s } = e,
                                { report: l, reporting: o } = null != a ? a : {},
                                n = (0, r.useMemo)(() => {
                                    var e, t, i;
                                    return [
                                        {
                                            threshold: 0,
                                            visibleTime: null != (e = null == o ? void 0 : o.blockRender.timeMs) ? e : 0,
                                            callback: () => {
                                                let e = null == o ? void 0 : o.blockRender.url;
                                                e && (null == l || l(e));
                                            },
                                        },
                                        {
                                            threshold: 0.5,
                                            visibleTime: null != (t = null == o ? void 0 : o.blockImpression.timeMs) ? t : 2100,
                                            callback: () => {
                                                let e = null == o ? void 0 : o.blockImpression.url;
                                                (e && (null == l || l(e)), s());
                                            },
                                        },
                                        {
                                            threshold: 0,
                                            visibleTime: null != (i = null == o ? void 0 : o.adImpressions.timeMs) ? i : 2100,
                                            callback: () => {
                                                let e = null == o ? void 0 : o.adImpressions.url;
                                                e && (null == l || l(e));
                                            },
                                        },
                                    ];
                                }, [
                                    l,
                                    null == o ? void 0 : o.adImpressions.timeMs,
                                    null == o ? void 0 : o.adImpressions.url,
                                    null == o ? void 0 : o.blockImpression.timeMs,
                                    null == o ? void 0 : o.blockImpression.url,
                                    null == o ? void 0 : o.blockRender.timeMs,
                                    null == o ? void 0 : o.blockRender.url,
                                    s,
                                ]),
                                { ref: c, intersectionPropertyId: d } = (0, z.h)({ isLoaded: i, params: n });
                            return { intersectionPropertyId: d, ref: (0, W.SV)([c, t]) };
                        })({ forwardedRef: t, data: c, isLoaded: i, setOutdated: a }),
                        C = (0, r.useRef)(null);
                    return (0, s.jsxs)('section', {
                        className: (0, n.$)(Y().root, _),
                        ref: v,
                        'data-intersection-property-id': h,
                        ...(0, M.OZ)(p),
                        children: [
                            (0, s.jsx)(V.T, { className: l, title: d.title, controls: (0, s.jsx)(U.X, { className: Y().controls, carouselRef: C }), headingVariant: m }),
                            (0, s.jsx)(B.F, { className: o, ref: C, itemClassName: (0, n.$)(Y().item, Y().important), children: u }),
                        ],
                    });
                },
                H = (0, r.forwardRef)((e, t) => (0, s.jsx)(F, { forwardRef: t, ...e })),
                $ = (e) => {
                    let { forwardRef: t, data: i, ...a } = e;
                    return (0, s.jsx)(H, {
                        ref: t,
                        data: i,
                        ...a,
                        children:
                            null == i
                                ? void 0
                                : i.items.map((e, t) =>
                                      (0, s.jsx)(
                                          o.B,
                                          {
                                              objectType: l.DomainObjectType.Album,
                                              objectId: String(e.album.id),
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, s.jsx)(D, { promo: e }),
                                          },
                                          e.album.getKey(t),
                                      ),
                                  ),
                    });
                },
                G = (0, r.forwardRef)((e, t) => (0, s.jsx)($, { forwardRef: t, ...e }));
            var X = i(70471),
                Q = i(80153),
                Z = i.n(Q);
            let q = (0, c.PA)((e) => {
                    let {
                            className: t,
                            forwardRef: i,
                            album: a,
                            description: o,
                            trailerButton: c,
                            entityName: m,
                            onClick: _,
                            albumUrl: C,
                            from: T,
                            utmLink: I,
                            coverColor: f,
                            ...P
                        } = e,
                        O = (0, y.Z)(C),
                        D = (0, N.P)(),
                        B = (0, p.g)(),
                        {
                            paywall: { modal: V },
                        } = (0, L.g)(),
                        U = (0, S.N)(),
                        { formatMessage: W } = (0, d.A)(),
                        { isPlaying: z, togglePlay: K } = (0, g.D)({
                            playContextParams: { contextData: { type: v.K.Album, meta: { id: a.id }, from: T, utmLink: I }, loadContextMeta: !0 },
                        }),
                        Y = (0, x.c)(() => {
                            (null == _ || _(), K());
                        }),
                        F = (0, j.c)({ album: a, callback: O }),
                        H = (0, j.c)({ album: a, callback: Y }),
                        $ = (0, u.S)(),
                        G = (0, x.c)((e) => {
                            ((0, X.P)(e, Z().ripple), e.stopPropagation(), null == _ || _(), $({ to: l.AppScreen.AlbumScreen }), F(e));
                        }),
                        Q = (0, x.c)(() => {
                            if (!D()) {
                                if (U) return void V.open();
                                (H(), z || B());
                            }
                        }),
                        q = (0, r.useMemo)(() => {
                            let e;
                            if (f) {
                                let { h: t, s: i } = (0, M.g8)(f);
                                e = 'hsl('.concat(t, ', ').concat(i, '%, ', 20, '%)');
                            }
                            return { '--new-release-cover-color': e, '--new-release-color': null == a ? void 0 : a.averageColor };
                        }, [null == a ? void 0 : a.averageColor, f]),
                        J = m ? ''.concat(m, ' ').concat(a.title) : a.title;
                    return (0, s.jsxs)(A.t, {
                        radius: 'l',
                        className: (0, n.$)(Z().root, t),
                        ref: i,
                        style: q,
                        ...(0, M.OZ)(P),
                        children: [
                            (0, s.jsx)(E.N, { href: C, className: Z().paperLink, onClick: G, 'aria-label': J }),
                            (0, s.jsx)(k.B, {
                                className: Z().image,
                                src: a.coverUri,
                                isAvailable: !a.isCoverRestrictedByContentSettings,
                                alt: W({ id: 'entity-names.album-name' }, { albumName: a.title }),
                                size: 100,
                                fit: 'cover',
                                withAvatarReplace: !0,
                            }),
                            (0, s.jsxs)('div', {
                                className: Z().info,
                                children: [
                                    (0, s.jsx)(b.t, {
                                        className: Z().title,
                                        variant: 'div',
                                        type: 'entity',
                                        size: 'm',
                                        weight: 'medium',
                                        lineClamp: 2,
                                        'aria-label': J,
                                        'data-test-id': h.Kq.newRelease.NEW_RELEASE_CARD_TITLE,
                                        children: a.title,
                                    }),
                                    o &&
                                        (0, s.jsx)(b.t, {
                                            className: Z().description,
                                            variant: 'div',
                                            type: 'entity',
                                            size: 's',
                                            weight: 'medium',
                                            lineClamp: 1,
                                            'data-test-id': h.Kq.newRelease.NEW_RELEASE_CARD_DESCRIPTION,
                                            children: o,
                                        }),
                                ],
                            }),
                            (0, s.jsxs)('div', {
                                className: Z().container,
                                children: [
                                    a.explicitDisclaimer &&
                                        (0, s.jsx)(R.N, {
                                            className: Z().explicitMark,
                                            containerClassName: Z().explicitMarkContainer,
                                            getDescriptionTexts: a.getDescriptionTexts,
                                            variant: a.explicitDisclaimer,
                                        }),
                                    c,
                                    (0, s.jsx)(w.D, {
                                        buttonVariant: 'default',
                                        withHover: !1,
                                        className: Z().button,
                                        iconClassName: Z().buttonIcon,
                                        variant: 'filled',
                                        iconSize: 'm',
                                        isPlaying: z,
                                        onClick: Q,
                                    }),
                                ],
                            }),
                        ],
                    });
                }),
                J = (0, r.forwardRef)((e, t) => (0, s.jsx)(q, { forwardRef: t, ...e })),
                ee = (0, c.PA)((e) => {
                    let { promo: t } = e,
                        i = (0, _.D)(),
                        { from: a } = (0, I.f)({ contextId: t.album.id, contextType: v.K.Album });
                    return (0, s.jsx)(J, {
                        onClick: t.setClicked,
                        album: t.album,
                        albumUrl: t.albumUrl,
                        utmLink: (0, f.Z)(t.reportingProperties),
                        from: a,
                        ref: i,
                        description: t.album.artistNames,
                        'data-test-id': h.Kq.simpleAlbumPromo.SIMPLE_ALBUM_PROMO_CARD,
                    });
                }),
                et = (e) => {
                    let { forwardRef: t, data: i, ...a } = e;
                    return (0, s.jsx)(H, {
                        ref: t,
                        data: i,
                        ...a,
                        children:
                            null == i
                                ? void 0
                                : i.items.map((e, t) =>
                                      (0, s.jsx)(
                                          o.B,
                                          {
                                              objectType: l.DomainObjectType.Album,
                                              objectId: String(e.album.id),
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, s.jsx)(ee, { promo: e }),
                                          },
                                          e.album.getKey(t),
                                      ),
                                  ),
                    });
                },
                ei = (0, r.forwardRef)((e, t) => (0, s.jsx)(et, { forwardRef: t, ...e }));
            var ea = i(39361),
                es = i(27021),
                er = i(52018),
                el = i(11558),
                eo = i(63793),
                en = i(46033),
                ec = i.n(en);
            let ed = (e) => {
                    let {
                            forwardRef: t,
                            isLoading: i,
                            title: a,
                            viewAllActionLink: l,
                            onViewAllAction: o,
                            children: c,
                            className: d,
                            containerClassName: m,
                            headerClassName: _,
                            itemClassName: u,
                            headingVariant: p,
                            ...h
                        } = e,
                        v = (0, r.useId)(),
                        C = (0, r.useRef)(null),
                        x = (0, r.useMemo)(
                            () =>
                                (0, el.A)(c, 2)
                                    .slice(0, 4)
                                    .map((e, t) => (0, s.jsx)('div', { className: ec().concertsColumn, children: e }, t)),
                            [c],
                        );
                    return (0, s.jsxs)('section', {
                        ref: t,
                        className: (0, n.$)(ec().root, d),
                        ...h,
                        children: [
                            (0, s.jsx)(V.T, {
                                className: _,
                                labeledForId: v,
                                title: a,
                                viewAllActionLink: l,
                                onViewAllAction: o,
                                controls: (0, s.jsx)(U.X, { className: ec().controls, carouselRef: C }),
                                headingVariant: p,
                                shouldSendAnalyticsOnLoaded: !i,
                            }),
                            (0, s.jsx)(B.F, {
                                itemClassName: (0, n.$)(ec().item, { [ec().item_singleColumn]: 2 >= r.Children.count(c) }, u),
                                className: (0, n.$)(m, { [ec().preventScroll]: i }),
                                ref: C,
                                'aria-labelledby': v,
                                children: i ? Array.from({ length: 2 }, (e, t) => (0, s.jsx)('div', { className: ec().concertsColumn, children: (0, eo.T)(2) }, t)) : x,
                            }),
                        ],
                    });
                },
                em = (0, r.forwardRef)((e, t) => (0, s.jsx)(ed, { forwardRef: t, ...e }));
            var e_ = i(48483),
                eu = i(97956);
            let ep = (0, c.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: r,
                            headerClassName: n,
                            meta: c,
                            data: d,
                            headingVariant: m,
                            className: _,
                            ...p
                        } = e,
                        { experiments: h } = (0, L.g)(),
                        v = (0, u.S)(),
                        C = (0, x.c)(() => {
                            v({ to: l.AppScreen.ArtistConcertsScreen });
                        }),
                        A = h.checkExperiment(eu.z.WebNextConcertsIdentityEventType, 'on'),
                        b = A ? er.M : es.Z;
                    return (0, s.jsx)(em, {
                        ref: t,
                        title: c.title,
                        viewAllActionLink: c.viewAllActionLink,
                        onViewAllAction: C,
                        isLoading: i || a,
                        headingVariant: m,
                        className: _,
                        headerClassName: n,
                        containerClassName: r,
                        ...(0, M.OZ)(p),
                        children:
                            null == d
                                ? void 0
                                : d.items.map((e, t) => {
                                      var i, a;
                                      let { objectPosX: r, objectPosY: n } = (0, e_.$)({
                                          index: t,
                                          count: null != (a = null == (i = d.items) ? void 0 : i.length) ? a : 0,
                                          itemsCountPerColumn: 2,
                                      });
                                      return (0, s.jsx)(
                                          o.B,
                                          {
                                              objectType: l.DomainObjectType.Concert,
                                              objectId: String(e.id),
                                              objectPosX: r,
                                              objectPosY: n,
                                              children: (0, s.jsx)(ea.V, { concert: e, meta: (0, s.jsx)(b, { concert: e }), shouldShowMask: A }),
                                          },
                                          e.id,
                                      );
                                  }),
                    });
                }),
                eh = (0, c.PA)(
                    (0, r.forwardRef)(function (e, t) {
                        var i, a;
                        let { artist: r, concert: n } = (0, L.g)(),
                            c = null != (a = null != (i = r.id) ? i : n.leadArtistId) ? a : '';
                        return (0, s.jsx)(o.B, {
                            objectType: l.DomainObjectType.Shortcut,
                            objectId: String(c),
                            objectPosX: 1,
                            objectPosY: 1,
                            children: (0, s.jsx)(ep, { forwardRef: t, ...e }),
                        });
                    }),
                );
            var ev = i(12737),
                eC = i(97674),
                ex = i(99525),
                eA = i.n(ex);
            let eb = (0, c.PA)((e) => {
                    var t, i, a;
                    let { isShimmerVisible: r, isShimmerActive: l, headerClassName: o, data: n, headingVariant: c } = e,
                        d = (0, _.D)(),
                        { playlist: u, artists: p } = n || {},
                        { artist: h } = (0, L.g)(),
                        v = !!(null == (t = h.meta) ? void 0 : t.artist.isAvailable),
                        C = null == (i = h.meta) ? void 0 : i.artist.coverUri,
                        x = null == (a = h.meta) ? void 0 : a.artist.name;
                    return (0, s.jsx)(V.T, {
                        ref: d,
                        coverUrl: null == u ? void 0 : u.coverUri,
                        withCover: !0,
                        withDescription: !0,
                        viewAllActionLink: null == u ? void 0 : u.url,
                        title: null == u ? void 0 : u.title,
                        controls: !1,
                        coverContainerClassName: eA().cover,
                        shimmerCoverClassName: eA().shimmerCover,
                        titleLineClamp: 1,
                        withDescriptionWidthLimit: !1,
                        isShimmerVisible: r,
                        isShimmerActive: l,
                        headingVariant: c,
                        className: o,
                        subTitle: (0, s.jsxs)('div', {
                            className: eA().subTitle,
                            children: [
                                (0, s.jsx)(ev.t, {
                                    children: (0, s.jsx)(eC.t, {
                                        variant: 'h4',
                                        children: (0, s.jsx)(m.A, { id: 'page.artist-pick-aria-label', values: { artistName: x } }),
                                    }),
                                }),
                                (0, s.jsx)(b.t, {
                                    variant: 'span',
                                    size: 'l',
                                    weight: 'medium',
                                    className: eA().text,
                                    'aria-hidden': !0,
                                    children: (0, s.jsx)(m.A, { id: 'page.artist-pick-subtitle' }),
                                }),
                                (0, s.jsx)(A.t, {
                                    radius: 'round',
                                    className: eA().smallCoverContainer,
                                    children: (0, s.jsx)(k.B, {
                                        fit: 'cover',
                                        src: C,
                                        size: 50,
                                        className: eA().smallCover,
                                        withAvatarReplace: !0,
                                        isAvailable: v,
                                        'aria-hidden': !0,
                                    }),
                                }),
                                x &&
                                    (0, s.jsx)(b.t, { variant: 'span', size: 'l', weight: 'medium', className: eA().text, lineClamp: 1, 'aria-hidden': !0, children: x }),
                            ],
                        }),
                        description: (0, s.jsx)(T.i, {
                            artists: p,
                            linkClassName: eA().artistLink,
                            spoilerClassName: eA().artistsSpoiler,
                            lineClamp: 1,
                            visibleArtistsCount: 3,
                            spoilerComponent: (0, s.jsx)(m.A, { id: 'entity-names.and-more-artists', values: { artists: '' } }),
                        }),
                    });
                }),
                ej = (0, c.PA)((e) => {
                    var t, i;
                    let { forwardRef: a, className: r, ...n } = e;
                    return (0, s.jsx)('section', {
                        ref: a,
                        className: r,
                        ...(0, M.OZ)(n),
                        children: (0, s.jsx)(o.B, {
                            objectType: l.DomainObjectType.Playlist,
                            objectPosX: 1,
                            objectPosY: 1,
                            objectId: null != (i = null == (t = n.data) ? void 0 : t.playlist.id) ? i : '',
                            children: (0, s.jsx)(eb, { ...n }),
                        }),
                    });
                }),
                eT = (0, r.forwardRef)((e, t) => (0, s.jsx)(ej, { forwardRef: t, ...e }));
            var eN = i(10829),
                eI = i(98644),
                ef = i(67984),
                eS = i(93015),
                ey = i(65403),
                eg = i.n(ey);
            let eL = (0, c.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            tracksContainerClassName: r,
                            meta: c,
                            data: d,
                            headerClassName: m,
                            headingVariant: _,
                            className: u,
                            ...p
                        } = e,
                        h = (function () {
                            var e;
                            let { artist: t, concert: i } = (0, L.g)();
                            return null != (e = t.id) ? e : i.leadArtistId;
                        })(),
                        { from: C, utmLink: x } = (0, I.f)({ contextType: v.K.Artist, contextId: h });
                    return null === h
                        ? null
                        : (0, s.jsx)(ef.$, {
                              className: u,
                              ref: t,
                              shimmer: (0, s.jsx)(eS.D, { variant: eI.X.PLAYLIST, isActive: a }),
                              maxColumnsCount: ef.D.ONE,
                              itemsCountPerColumn: 5,
                              isShimmerVisible: i,
                              isShimmerActive: a,
                              carouselClassName: r,
                              carouselItemClassName: (0, n.$)(eg().item, eg().important),
                              blockHeaderClassName: m,
                              blockHeaderTitle: c.title,
                              blockHeaderDescription: c.description,
                              blockHeaderHeadingVariant: _,
                              viewAllActionLink: c.viewAllActionLink,
                              ...p,
                              children:
                                  null == d
                                      ? void 0
                                      : d.items.map((e, t) => {
                                            var i;
                                            let { objectPosX: a, objectPosY: r } = (0, e_.$)({ index: t, count: d.items.length });
                                            return (0, s.jsx)(
                                                o.B,
                                                {
                                                    objectId: e.id,
                                                    objectType: l.DomainObjectType.Track,
                                                    objectPosX: a,
                                                    objectPosY: r,
                                                    children: (0, s.jsx)(eN.K, {
                                                        track: e,
                                                        playContextParams:
                                                            ((i = e.id),
                                                            d && h
                                                                ? {
                                                                      contextData: { type: v.K.Artist, meta: { id: h }, from: C, utmLink: x },
                                                                      queueParams: { index: t, entityId: i },
                                                                      loadContextMeta: !0,
                                                                  }
                                                                : { contextData: { type: v.K.Artist, meta: { id: '' }, from: C, utmLink: x } }),
                                                    }),
                                                },
                                                e.id,
                                            );
                                        }),
                          });
                }),
                ek = (0, r.forwardRef)((e, t) => (0, s.jsx)(eL, { forwardRef: t, ...e }));
            var eR = i(72714),
                eE = i(4465),
                ew = i(65840),
                eP = i(10079),
                eO = i(37770);
            let eD = (e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: r,
                            headerClassName: n,
                            meta: c,
                            data: d,
                            headingVariant: m,
                            className: _,
                            ...u
                        } = e,
                        p = (0, ew.L)(() =>
                            i || !d
                                ? (0, s.jsx)(eO.V, { className: r, isActive: a })
                                : (0, s.jsx)(o.B, {
                                      objectType: l.DomainObjectType.Album,
                                      objectId: String(d.album.id),
                                      objectPosX: 1,
                                      objectPosY: 1,
                                      children: (0, s.jsx)(eP.a, { className: r, album: d.album }),
                                  }),
                        );
                    return (0, s.jsxs)('section', {
                        className: _,
                        ref: t,
                        ...(0, M.OZ)(u),
                        children: [(0, s.jsx)(V.T, { className: n, title: c.title, headingVariant: m, titleLineClamp: 1 }), p],
                    });
                },
                eM = (0, r.forwardRef)((e, t) => (0, s.jsx)(eD, { forwardRef: t, ...e }));
            var eB = i(31108);
            let eV = (e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: r,
                            headerClassName: n,
                            meta: c,
                            data: d,
                            headingVariant: m,
                            className: _,
                            ...u
                        } = e,
                        p = (0, ew.L)(() =>
                            i || !d
                                ? (0, s.jsx)(eO.V, { className: r, isActive: a })
                                : (0, s.jsx)(o.B, {
                                      objectType: l.DomainObjectType.UpcomingAlbum,
                                      objectId: String(d.album.id),
                                      objectPosX: 1,
                                      objectPosY: 1,
                                      children: (0, s.jsx)(eB.M, { className: r, upcomingAlbum: d.album }),
                                  }),
                        );
                    return (0, s.jsxs)('section', {
                        className: _,
                        ref: t,
                        ...(0, M.OZ)(u),
                        children: [(0, s.jsx)(V.T, { className: n, title: c.title, headingVariant: m, titleLineClamp: 1 }), p],
                    });
                },
                eU = (0, r.forwardRef)((e, t) => (0, s.jsx)(eV, { forwardRef: t, ...e }));
            var eW = i(52309),
                ez = i(33586),
                eK = i(2520);
            let eY = (0, c.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            tracksContainerClassName: r,
                            meta: n,
                            data: c,
                            headerClassName: d,
                            headingVariant: m,
                            className: _,
                            ...u
                        } = e,
                        { from: p, utmLink: h } = (0, I.f)({ contextType: v.K.Playlist, contextId: null == c ? void 0 : c.playlist.id }),
                        C = (0, eK.i)({ playlistId: null == c ? void 0 : c.playlist.id });
                    return (0, s.jsx)(ez._, {
                        sourceContextData: C,
                        children: (0, s.jsx)(ef.$, {
                            className: _,
                            ref: t,
                            shimmer: (0, s.jsx)(eS.D, { variant: eI.X.PLAYLIST, isActive: a }),
                            maxColumnsCount: ef.D.TWO,
                            itemsCountPerColumn: 4,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            carouselClassName: r,
                            blockHeaderClassName: d,
                            blockHeaderTitle: n.title,
                            blockHeaderDescription: n.description,
                            blockHeaderHeadingVariant: m,
                            viewAllActionLink: n.viewAllActionLink,
                            ...u,
                            children:
                                null == c
                                    ? void 0
                                    : c.items.map((e, t) => {
                                          let { objectPosX: i, objectPosY: a } = (0, e_.$)({ index: t, count: c.items.length });
                                          return (0, s.jsx)(
                                              o.B,
                                              {
                                                  objectId: e.data.id,
                                                  objectType: l.DomainObjectType.Track,
                                                  objectPosX: i,
                                                  objectPosY: a,
                                                  children: (0, s.jsx)(eW.Q, {
                                                      track: e.data,
                                                      playContextParams: ((e) =>
                                                          c
                                                              ? {
                                                                    contextData: { type: v.K.Playlist, meta: { id: c.playlist.id }, from: p, utmLink: h },
                                                                    queueParams: { index: c.items.findIndex((t) => t.data.id === e), entityId: e },
                                                                    loadContextMeta: !0,
                                                                }
                                                              : { contextData: { type: v.K.Playlist, meta: { id: '' }, from: p, utmLink: h } })(e.data.id),
                                                  }),
                                              },
                                              e.data.id,
                                          );
                                      }),
                        }),
                    });
                }),
                eF = (0, r.forwardRef)((e, t) => (0, s.jsx)(eY, { forwardRef: t, ...e }));
            var eH = i(7857),
                e$ = i.n(eH),
                eG = i(93671);
            let eX = (0, c.PA)((e) => {
                    let {
                            clipCardTitleClassName: t,
                            clipCardArtistLinkClassName: i,
                            carouselItemClassName: a,
                            forwardRef: l,
                            isShimmerVisible: o,
                            isShimmerActive: c,
                            title: d,
                            description: m,
                            containerClassName: _,
                            headerClassName: u,
                            viewAllActionLink: p,
                            artistIdWithoutLink: h,
                            withVideo: v = !0,
                            clips: C,
                            headingVariant: x,
                            className: A,
                            shouldOpenModalOnCardClick: b = !0,
                            itemCounter: j,
                            ...T
                        } = e,
                        N = (0, r.useId)(),
                        I = (0, r.useRef)(null);
                    return (0, s.jsxs)('section', {
                        className: (0, n.$)(e$().root, A),
                        ref: l,
                        ...(0, M.OZ)(T),
                        children: [
                            (0, s.jsx)(V.T, {
                                className: u,
                                labeledForId: N,
                                title: d,
                                description: m,
                                viewAllActionLink: p,
                                controls: (0, s.jsx)(U.X, { className: e$().controls, carouselRef: I }),
                                headingVariant: x,
                                withDescription: !!m,
                            }),
                            (0, s.jsx)(eG.t, {
                                clipCardTitleClassName: t,
                                clipCardArtistLinkClassName: i,
                                carouselItemClassName: a,
                                isShimmerVisible: o,
                                isShimmerActive: c,
                                containerClassName: _,
                                artistIdWithoutLink: h,
                                withVideo: v,
                                clips: C,
                                shouldOpenModalOnCardClick: b,
                                itemCounter: j,
                                ref: I,
                                'aria-labelledby': N,
                            }),
                        ],
                    });
                }),
                eQ = (0, r.forwardRef)((e, t) => (0, s.jsx)(eX, { forwardRef: t, ...e })),
                eZ = function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                    return e.map((e) => e.data);
                },
                eq = (e) => {
                    let { forwardRef: t, isShimmerVisible: i, isShimmerActive: a, data: r, meta: l, containerClassName: o, headerClassName: n, className: c, ...d } = e;
                    return (0, s.jsx)(eQ, {
                        className: c,
                        ref: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        clips: eZ(null == r ? void 0 : r.items),
                        title: l.title,
                        description: l.description,
                        viewAllActionLink: l.viewAllActionLink,
                        containerClassName: o,
                        headerClassName: n,
                        ...d,
                    });
                },
                eJ = (0, r.forwardRef)((e, t) => (0, s.jsx)(eq, { forwardRef: t, ...e }));
            var e0 = i(47934),
                e1 = i(87504),
                e8 = i.n(e1);
            let e2 = (e) => {
                    let { title: t, description: i, viewAllActionLink: a, headerClassName: r, containerClassName: l, headingVariant: o } = e,
                        { formatMessage: c } = (0, d.A)();
                    return (0, s.jsxs)('div', {
                        className: e8().root,
                        children: [
                            (0, s.jsx)(V.T, {
                                className: r,
                                title: t,
                                description: i,
                                viewAllActionLink: a,
                                'aria-label': c({ id: 'error-messages.empty-collection-podcasts' }),
                                headingVariant: o,
                                withDescription: !!i,
                            }),
                            (0, s.jsx)('div', { className: (0, n.$)(e8().text, l), children: (0, s.jsx)(m.A, { id: 'error-messages.empty-collection-podcasts' }) }),
                        ],
                    });
                },
                e4 = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: r,
                        headerClassName: n,
                        meta: c,
                        data: d,
                        headingVariant: m,
                        className: _,
                        ...u
                    } = e;
                    return (null == d ? void 0 : d.isEmptyBlock)
                        ? (0, s.jsx)(e2, {
                              title: c.title,
                              description: c.description,
                              viewAllActionLink: c.viewAllActionLink,
                              containerClassName: r,
                              headerClassName: n,
                              headingVariant: m,
                          })
                        : (0, s.jsx)(e0.O, {
                              className: _,
                              ...u,
                              isShimmerVisible: i,
                              isShimmerActive: a,
                              headerClassName: n,
                              containerClassName: r,
                              title: c.title,
                              description: c.description,
                              viewAllActionLink: c.viewAllActionLink,
                              ref: t,
                              headingVariant: m,
                              children:
                                  null == d
                                      ? void 0
                                      : d.items.map((e, t) =>
                                            (0, s.jsx)(
                                                o.B,
                                                {
                                                    objectType: l.DomainObjectType.Album,
                                                    objectId: String(e.id),
                                                    objectPosX: t + 1,
                                                    objectPosY: 1,
                                                    children: (0, s.jsx)(eP.a, { album: e, contentLinesCount: 3 }),
                                                },
                                                e.id,
                                            ),
                                        ),
                          });
                },
                e3 = (0, r.forwardRef)((e, t) => (0, s.jsx)(e4, { forwardRef: t, ...e }));
            var e7 = i(88572),
                e5 = i(85491),
                e6 = i(35962),
                e9 = i(87366),
                te = i(76099),
                tt = i(97639),
                ti = i.n(tt),
                ta = i(1606),
                ts = i(55659),
                tr = i.n(ts);
            let tl = (e) => {
                    let { tab: t, areBothTabsEmpty: i } = e,
                        a = (0, r.useMemo)(() => {
                            switch (t) {
                                case ta.n.ALBUM:
                                    return (0, s.jsx)(m.A, { id: 'error-messages.empty-collection-albums' });
                                case ta.n.PRESAVED_ALBUM:
                                    return (0, s.jsx)(m.A, { id: 'error-messages.empty-collection-upcoming-albums-title' });
                            }
                        }, [t]);
                    return (0, s.jsx)('div', { className: (0, n.$)(tr().root, { [tr().root_oneEmptyTab]: !i, [tr().root_twoEmptyTabs]: i }), children: a });
                },
                to = (0, c.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: c,
                            headerClassName: d,
                            meta: m,
                            data: _,
                            headingVariant: u,
                            className: p,
                            ...h
                        } = e,
                        v = (0, r.useId)(),
                        C = (0, r.useRef)(null),
                        x = (0, r.useId)(),
                        A = ''.concat(v, ' ').concat(v, '-description'),
                        b = (0, e5.zb)((null == _ ? void 0 : _.activeIndexTab) || 0),
                        j = (0, r.useMemo)(() => {
                            var e;
                            return (null == _ || null == (e = _.tabs[b.value]) ? void 0 : e.items.length) === 0;
                        }, [null == _ ? void 0 : _.tabs, b.value]),
                        T = (0, r.useCallback)(
                            (e) =>
                                e.isEmptyTab
                                    ? (0, s.jsxs)(s.Fragment, {
                                          children: [
                                              !(null == _ ? void 0 : _.areBothTabsEmpty) &&
                                                  (0, s.jsx)(B.F, {
                                                      className: (0, n.$)(ti().carouselEmpty, c),
                                                      itemClassName: (0, n.$)(ti().item, ti().important),
                                                      tabIndex: -1,
                                                      children: (0, e6.k)({ isActive: !1, withInfo: !0, linesCount: 4 }),
                                                  }),
                                              (0, s.jsx)(tl, { tab: e.type, areBothTabsEmpty: null == _ ? void 0 : _.areBothTabsEmpty }),
                                          ],
                                      })
                                    : (0, s.jsx)(B.F, {
                                          ref: C,
                                          itemClassName: (0, n.$)(ti().item, ti().important),
                                          className: c,
                                          'aria-labelledby': A,
                                          children: e.items.map((e, t) => {
                                              switch (e.type) {
                                                  case e7._.ALBUM_ITEM:
                                                      return (0, s.jsx)(
                                                          o.B,
                                                          {
                                                              objectType: l.DomainObjectType.Album,
                                                              objectId: String(e.data.id),
                                                              objectPosX: t + 1,
                                                              objectPosY: 1,
                                                              children: (0, s.jsx)(eP.a, { contentLinesCount: 4, album: e.data }),
                                                          },
                                                          e.data.id,
                                                      );
                                                  case e7._.PRESAVED_ALBUM_ITEM:
                                                      return (0, s.jsx)(
                                                          o.B,
                                                          {
                                                              objectType: l.DomainObjectType.UpcomingAlbum,
                                                              objectId: String(e.data.id),
                                                              objectPosX: t + 1,
                                                              objectPosY: 1,
                                                              children: (0, s.jsx)(eB.M, { contentLinesCount: 4, upcomingAlbum: e.data }),
                                                          },
                                                          e.data.id,
                                                      );
                                              }
                                          }),
                                      }),
                            [A, c, null == _ ? void 0 : _.areBothTabsEmpty],
                        ),
                        N = (0, r.useMemo)(
                            () =>
                                i
                                    ? (0, s.jsx)(B.F, {
                                          ref: C,
                                          itemClassName: (0, n.$)(ti().item, ti().important),
                                          className: c,
                                          'aria-labelledby': A,
                                          children: (0, e6.k)({ isActive: a, withInfo: !0, linesCount: 4 }),
                                      })
                                    : null == _
                                      ? void 0
                                      : _.tabs.map((e, t) =>
                                            (0, s.jsx)(e5.Kp, { name: t, value: b.value, elementId: x, className: ti().tabPanel, children: T(e) }, e.id),
                                        ),
                            [i, null == _ ? void 0 : _.tabs, c, A, a, b.value, x, T],
                        );
                    return (0, s.jsxs)('section', {
                        className: (0, n.$)(ti().root, p, { [ti().root_withControls]: !j }),
                        ref: t,
                        ...(0, M.OZ)(h),
                        children: [
                            (0, s.jsx)(o.B, {
                                objectType: l.DomainObjectType.Shortcut,
                                objectId: String(m.viewAllActionLink),
                                objectPosX: 1,
                                objectPosY: 1,
                                children: (0, s.jsx)(V.T, {
                                    className: (0, n.$)(d, ti().header, ti().important),
                                    title: m.title,
                                    description: m.description,
                                    labeledForId: v,
                                    viewAllActionLink: m.viewAllActionLink,
                                    controls: (0, s.jsx)(U.X, { className: ti().controls, carouselRef: C }),
                                    headingVariant: u,
                                    withDescription: !!m.description,
                                }),
                            }),
                            (0, s.jsx)(te.wI, {
                                className: (0, n.$)(c, ti().tabCarousel, ti().important),
                                isShimmerVisible: i,
                                elementId: x,
                                shimmer: (0, s.jsx)(te.zr, { isActive: a, className: (0, n.$)(c, ti().tabCarousel, ti().important) }),
                                'aria-labelledby': v,
                                ...b,
                                children:
                                    null == _
                                        ? void 0
                                        : _.tabs.map((e, t) =>
                                              (0, s.jsx)(e9.o, { value: t, 'aria-label': e.title, title: e.title, className: (0, n.$)(ti().tab, ti().important) }, e.id),
                                          ),
                            }),
                            N,
                        ],
                    });
                }),
                tn = (0, r.forwardRef)((e, t) => (0, s.jsx)(to, { forwardRef: t, ...e }));
            var tc = i(21256),
                td = i(39238),
                tm = i.n(td);
            let t_ = (e) => {
                    let { title: t, description: i, viewAllActionLink: a, headerClassName: r, containerClassName: l } = e,
                        { formatMessage: o } = (0, d.A)();
                    return (0, s.jsxs)('div', {
                        className: tm().root,
                        children: [
                            (0, s.jsx)(V.T, {
                                className: r,
                                title: t,
                                description: i,
                                viewAllActionLink: a,
                                'aria-label': o({ id: 'error-messages.empty-collection-artists-title' }),
                                withDescription: !!i,
                            }),
                            (0, s.jsx)('div', { className: (0, n.$)(tm().text, l), children: (0, s.jsx)(m.A, { id: 'error-messages.empty-collection-artists-title' }) }),
                        ],
                    });
                },
                tu = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: r,
                        headerClassName: n,
                        className: c,
                        meta: d,
                        data: m,
                        headingVariant: _,
                        ...u
                    } = e;
                    return (null == m ? void 0 : m.isEmptyBlock)
                        ? (0, s.jsx)(t_, {
                              title: d.title,
                              description: d.description,
                              viewAllActionLink: d.viewAllActionLink,
                              containerClassName: r,
                              headerClassName: n,
                          })
                        : (0, s.jsx)(e0.O, {
                              ...u,
                              className: c,
                              isShimmerVisible: i,
                              isShimmerActive: a,
                              isShimmerCentered: !0,
                              isShimmerRounded: !0,
                              containerClassName: r,
                              headerClassName: n,
                              title: d.title,
                              description: d.description,
                              viewAllActionLink: d.viewAllActionLink,
                              ref: t,
                              headingVariant: _,
                              children:
                                  null == m
                                      ? void 0
                                      : m.items.map((e, t) =>
                                            (0, s.jsx)(
                                                o.B,
                                                {
                                                    objectType: l.DomainObjectType.Artist,
                                                    objectId: e.id,
                                                    objectPosX: t + 1,
                                                    objectPosY: 1,
                                                    children: (0, s.jsx)(tc.a, { artist: e, contentLinesCount: 3 }),
                                                },
                                                e.id,
                                            ),
                                        ),
                          });
                },
                tp = (0, r.forwardRef)((e, t) => (0, s.jsx)(tu, { forwardRef: t, ...e }));
            var th = i(25005),
                tv = i(74402),
                tC = i(55211),
                tx = i(64284),
                tA = i(98427),
                tb = i(47964),
                tj = i(52726),
                tT = i(8990),
                tN = i(39267),
                tI = i(28896),
                tf = i.n(tI);
            let tS = (e) => {
                    var t;
                    let { item: i } = e,
                        a = (0, x.c)((e) => {
                            (0, X.P)(e, tf().ripple);
                        });
                    return (0, s.jsxs)(E.N, {
                        href: i.data.viewAllActionLink,
                        className: (0, n.$)(tf().item, tf().menuItem),
                        onClick: a,
                        children: [
                            (0, s.jsx)(tv._, {
                                src: null == (t = i.data.cover) ? void 0 : t.uri,
                                className: tf().cover,
                                fit: 'cover',
                                withAvatarReplace: !0,
                                'aria-hidden': !0,
                            }),
                            (0, s.jsx)(b.t, { className: tf().text, variant: 'div', type: 'entity', size: 'm', weight: 'medium', lineClamp: 2, children: i.data.title }),
                        ],
                    });
                },
                ty = (0, c.PA)((e) => {
                    let { item: t, artistId: i } = e,
                        [a, l] = (0, r.useState)(!1),
                        { state: o, setState: n } = (0, th.e)(!1),
                        c = (0, N.P)(),
                        { freeAccess: d } = (0, L.g)(),
                        m = (0, p.g)(),
                        _ = ''.concat(tx.U.ARTIST, '-').concat(i),
                        {
                            isPlaying: u,
                            togglePlay: h,
                            isCurrent: v,
                        } = (0, tb.B)({ seeds: t.data.seeds, pageIdForFrom: tA.b.RADIO, blockIdForFrom: _, parentContextId: i }),
                        C = (0, x.c)(async () => {
                            if (d.isVibeStartRestricted) return void n(!0);
                            let e = h();
                            return (u || m(), e);
                        }),
                        A = (0, x.c)(() => {
                            c() ||
                                (l(!0),
                                C().finally(() => {
                                    l(!1);
                                }));
                        }),
                        j = (0, x.c)((e) => {
                            ((0, X.P)(e, tf().ripple), A());
                        }),
                        T = (0, ew.L)(() => {
                            var e;
                            return t.data.shouldShowAgent && t.data.agent
                                ? (0, s.jsx)(tC.n, { agent: t.data.agent, isCurrent: v, isPlaying: u, onPlayButtonClick: A, playButtonIconSize: 'm' })
                                : (0, s.jsx)(tN.q, {
                                      isCurrent: v,
                                      isPlaying: u,
                                      isAvailable: !0,
                                      isPlayButtonLoading: a,
                                      onPlayButtonClick: A,
                                      title: t.data.title,
                                      entityCoverStyle: { backgroundColor: null == (e = t.data.agent) ? void 0 : e.cover.color },
                                      coverUri: 'avatars.mds.yandex.net/get-music-misc/2419084/img.64426eadaa320f4f1b4b633a/%%',
                                      radius: 'round',
                                      withLoadingIndicator: !1,
                                      playButtonIconSize: 'm',
                                  });
                        }),
                        I = (0, r.useCallback)(
                            () =>
                                (0, s.jsxs)(tT.C, {
                                    className: tf().item,
                                    onClick: j,
                                    children: [
                                        T,
                                        (0, s.jsx)(b.t, {
                                            className: tf().text,
                                            variant: 'div',
                                            type: 'entity',
                                            size: 'm',
                                            weight: 'medium',
                                            lineClamp: 2,
                                            children: t.data.title,
                                        }),
                                    ],
                                }),
                            [j, T, t.data.title],
                        );
                    return (0, s.jsx)(tj.S, {
                        isEnabled: d.isVibeStartRestricted,
                        isOpened: o,
                        onOpenChange: n,
                        placement: 'right',
                        textVariant: 'vibe',
                        vibeTextVariant: t.data.stationType,
                        renderChildren: I,
                    });
                }),
                tg = (e) => {
                    let { items: t, className: i, artistId: a } = e;
                    return (0, s.jsx)('div', {
                        className: (0, n.$)(tf().root, i),
                        children: t.map((e, t) => {
                            switch (e.type) {
                                case e7._.MENU_ITEM:
                                    return (0, s.jsx)(tS, { item: e }, e.key);
                                case e7._.WAVE_AGENT_ITEM:
                                    return (0, s.jsx)(ty, { item: e, artistId: a }, t);
                                default:
                                    return null;
                            }
                        }),
                    });
                };
            var tL = i(1952),
                tk = i(38754),
                tR = i.n(tk);
            let tE = (e) => {
                    let { isActive: t, itemClassName: i, actionItemClassName: a } = e;
                    return (0, s.jsxs)('div', {
                        className: tR().root,
                        children: [
                            (0, s.jsx)(eO.V, { isActive: t, className: i, round: !0, centered: !0 }),
                            (0, s.jsxs)('div', {
                                className: (0, n.$)(tR().actionItems, a),
                                children: [
                                    (0, s.jsxs)('div', {
                                        className: tR().actionItem,
                                        children: [
                                            (0, s.jsx)(tL.W, { isActive: t, className: tR().actionCover, radius: 's' }),
                                            (0, s.jsxs)('div', {
                                                className: tR().actionTextContainer,
                                                children: [
                                                    (0, s.jsx)(tL.W, { isActive: t, className: (0, n.$)(tR().actionText, tR().actionText_title), radius: 's' }),
                                                    (0, s.jsx)(tL.W, { isActive: t, className: tR().actionText, radius: 's' }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, s.jsxs)('div', {
                                        className: tR().actionItem,
                                        children: [
                                            (0, s.jsx)(tL.W, { isActive: t, className: tR().actionCover, radius: 'round' }),
                                            (0, s.jsxs)('div', {
                                                className: tR().actionTextContainer,
                                                children: [
                                                    (0, s.jsx)(tL.W, { isActive: t, className: (0, n.$)(tR().actionText, tR().actionText_title), radius: 's' }),
                                                    (0, s.jsx)(tL.W, { isActive: t, className: tR().actionText, radius: 's' }),
                                                ],
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    });
                },
                tw = function () {
                    var e;
                    let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    return Array.from({ length: null != (e = t.countWeb) ? e : 5 }, (e, i) => (0, s.jsx)(tE, { ...t }, i));
                };
            var tP = i(1249),
                tO = i.n(tP);
            let tD = (e) => {
                    var t;
                    let {
                            forwardRef: i,
                            isShimmerVisible: a,
                            isShimmerActive: c,
                            containerClassName: m,
                            headerClassName: _,
                            className: u,
                            meta: p,
                            data: h,
                            headingVariant: v,
                            ...C
                        } = e,
                        { formatMessage: x } = (0, d.A)(),
                        A = (0, r.useRef)(null);
                    return (0, s.jsxs)('section', {
                        ref: i,
                        className: (0, n.$)(tO().root, u),
                        ...(0, M.OZ)(C),
                        children: [
                            (0, s.jsx)(V.T, {
                                className: _,
                                title: p.title,
                                description: p.description,
                                viewAllActionLink: p.viewAllActionLink,
                                headingVariant: v,
                                controls: (0, s.jsx)(U.X, { className: tO().controls, carouselRef: A }),
                            }),
                            (0, s.jsx)(B.F, {
                                className: m,
                                ref: A,
                                children: a
                                    ? tw({
                                          isActive: c,
                                          itemClassName: (0, n.$)(tO().item, tO().important),
                                          actionItemClassName: (0, n.$)(tO().actionItem, tO().important),
                                          countWeb: null == (t = p.source) ? void 0 : t.countWeb,
                                      })
                                    : null == h
                                      ? void 0
                                      : h.artists.map((e, t) =>
                                            (0, s.jsx)(
                                                o.B,
                                                {
                                                    objectType: l.DomainObjectType.Artist,
                                                    objectId: e.artist.id,
                                                    objectPosX: t + 1,
                                                    objectPosY: 1,
                                                    children: (0, s.jsxs)('div', {
                                                        className: tO().itemContainer,
                                                        'aria-label': x({ id: 'entity-names.artist-name' }, { artistName: e.artist.name }),
                                                        children: [
                                                            (0, s.jsx)(tc.a, { className: (0, n.$)(tO().item, tO().important), artist: e.artist, contentLinesCount: 2 }),
                                                            (0, s.jsx)(tg, {
                                                                className: (0, n.$)(tO().actionItem, tO().important),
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
                tM = (0, r.forwardRef)((e, t) => (0, s.jsx)(tD, { forwardRef: t, ...e }));
            var tB = i(13317),
                tV = i.n(tB);
            let tU = (e) => {
                    let { title: t, description: i, viewAllActionLink: a, headerClassName: r, containerClassName: l, headingVariant: o } = e,
                        { formatMessage: c } = (0, d.A)();
                    return (0, s.jsxs)('div', {
                        className: tV().root,
                        'data-test-id': h.e8.landing.COLLECTION_CLIPS,
                        children: [
                            (0, s.jsx)(V.T, {
                                className: r,
                                title: t,
                                description: i,
                                viewAllActionLink: a,
                                'aria-label': c({ id: 'error-messages.empty-collection-clips-title' }),
                                headingVariant: o,
                                withDescription: !!i,
                            }),
                            (0, s.jsx)(b.t, {
                                className: (0, n.$)(tV().text, l),
                                variant: 'div',
                                size: 'l',
                                weight: 'normal',
                                'data-test-id': h.e8.landing.COLLECTION_CLIPS_BLOCK_LIKED_EMPTY_BLOCK_TITLE,
                                children: (0, s.jsx)(m.A, { id: 'error-messages.empty-collection-clips-title' }),
                            }),
                        ],
                    });
                },
                tW = (e) => {
                    let { forwardRef: t, containerClassName: i, headerClassName: a, meta: r, data: l, headingVariant: o, ...n } = e;
                    return (null == l ? void 0 : l.isEmptyBlock)
                        ? (0, s.jsx)(tU, {
                              title: r.title,
                              description: r.description,
                              viewAllActionLink: r.viewAllActionLink,
                              containerClassName: i,
                              headerClassName: a,
                              headingVariant: o,
                          })
                        : (0, s.jsx)(eJ, { ref: t, meta: r, data: l, containerClassName: i, headerClassName: a, headingVariant: o, ...n });
                },
                tz = (0, r.forwardRef)((e, t) => (0, s.jsx)(tW, { forwardRef: t, ...e }));
            var tK = i(43861),
                tY = i(89643);
            let tF = (0, c.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: n,
                            headerClassName: c,
                            meta: d,
                            data: m,
                            headingVariant: _,
                            className: u,
                            ...p
                        } = e,
                        h = (0, r.useMemo)(() => {
                            let e =
                                null == m
                                    ? void 0
                                    : m.items.map((e, t) =>
                                          (0, s.jsx)(
                                              o.B,
                                              {
                                                  objectType: l.DomainObjectType.Playlist,
                                                  objectId: e.id,
                                                  objectPosX: t + 1,
                                                  objectPosY: 1,
                                                  children: (0, s.jsx)(tK.B, { playlist: e, contentLinesCount: 3 }),
                                              },
                                              e.key,
                                          ),
                                      );
                            return (null == e || e.unshift((0, s.jsx)(tY.B, {}, 'create-playlist-card')), e);
                        }, [null == m ? void 0 : m.items]);
                    return (0, s.jsx)(e0.O, {
                        className: u,
                        ...p,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: n,
                        headerClassName: c,
                        title: d.title,
                        description: d.description,
                        viewAllActionLink: d.viewAllActionLink,
                        ref: t,
                        headingVariant: _,
                        children: h,
                    });
                }),
                tH = (0, r.forwardRef)((e, t) => (0, s.jsx)(tF, { forwardRef: t, ...e }));
            var t$ = i(11510);
            let tG = (0, c.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: r,
                            tracksContainerClassName: n,
                            headerClassName: c,
                            className: m,
                            meta: _,
                            data: u,
                            headingVariant: p,
                            onRefetch: C,
                            ...x
                        } = e,
                        { from: A } = (0, I.f)(),
                        { formatMessage: b } = (0, d.A)();
                    (0, t$.L)(C);
                    let j = Array.isArray(null == u ? void 0 : u.rawTracks)
                        ? b({ id: 'entity-names.number-of-tracks' }, { counter: null == u ? void 0 : u.rawTracks.length })
                        : _.description;
                    return (0, s.jsx)(ef.$, {
                        className: m,
                        shimmer: (0, s.jsx)(eS.D, { variant: eI.X.PLAYLIST, isActive: r }),
                        'data-test-id': h.e8.landing.COLLECTION_DOWNLOADED_TRACKS,
                        maxColumnsCount: ef.D.TWO,
                        itemsCountPerColumn: 4,
                        isShimmerVisible: i,
                        isShimmerActive: r,
                        blockHeaderClassName: c,
                        carouselClassName: n,
                        blockHeaderTitle: _.title,
                        viewAllActionLink: _.viewAllActionLink,
                        blockHeaderDescription: j,
                        ref: t,
                        blockHeaderHeadingVariant: p,
                        withBlockHeaderDescription: !0,
                        ...x,
                        children:
                            null == u
                                ? void 0
                                : u.items.map((e, t) => {
                                      let i,
                                          { objectPosX: r, objectPosY: n } = (0, e_.$)({ index: t, count: u.items.length });
                                      return (0, s.jsx)(
                                          o.B,
                                          {
                                              objectType: l.DomainObjectType.Track,
                                              objectId: e.id,
                                              objectPosX: r,
                                              objectPosY: n,
                                              children: (0, s.jsx)(eN.K, {
                                                  track: e,
                                                  playContextParams:
                                                      ((i = e.id),
                                                      {
                                                          contextData: { type: v.K.Various, meta: { id: a.t.COLLECTION_DOWNLOADED_TRACKS }, from: A },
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
                tX = (0, r.forwardRef)((e, t) => (0, s.jsx)(tG, { forwardRef: t, ...e }));
            var tQ = i(63766);
            let tZ = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: r,
                        headerClassName: n,
                        meta: c,
                        data: d,
                        headingVariant: m,
                        className: _,
                        ...u
                    } = e;
                    return (0, s.jsx)(e0.O, {
                        className: _,
                        ...u,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: r,
                        headerClassName: n,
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
                                          case e7._.TRACK_ITEM:
                                              return (0, s.jsx)(
                                                  o.B,
                                                  {
                                                      objectType: l.DomainObjectType.Track,
                                                      objectId: String(e.data.id),
                                                      objectPosX: t + 1,
                                                      objectPosY: 1,
                                                      children: (0, s.jsx)(tQ.w, { track: e.data, contentLinesCount: 3 }, e.data.getKey('track')),
                                                  },
                                                  e.data.id,
                                              );
                                          case e7._.LIKED_PLAYLIST_ITEM:
                                              return (0, s.jsx)(
                                                  o.B,
                                                  {
                                                      objectType: l.DomainObjectType.Playlist,
                                                      objectId: e.data.id,
                                                      objectPosX: t + 1,
                                                      objectPosY: 1,
                                                      children: (0, s.jsx)(tK.B, { playlist: e.data, contentLinesCount: 3 }, e.data.getKey('playlist')),
                                                  },
                                                  e.data.key,
                                              );
                                          case e7._.NON_MUSIC_ALBUM_ITEM:
                                              return (0, s.jsx)(
                                                  o.B,
                                                  {
                                                      objectType: l.DomainObjectType.Album,
                                                      objectId: String(e.data.id),
                                                      objectPosX: t + 1,
                                                      objectPosY: 1,
                                                      children: (0, s.jsx)(eP.a, { album: e.data, contentLinesCount: 3 }, e.data.getKey('album')),
                                                  },
                                                  e.data.id,
                                              );
                                      }
                                  }),
                    });
                },
                tq = (0, r.forwardRef)((e, t) => (0, s.jsx)(tZ, { forwardRef: t, ...e })),
                tJ = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: r,
                        headerClassName: n,
                        meta: c,
                        data: d,
                        headingVariant: m,
                        className: _,
                        ...u
                    } = e;
                    return (0, s.jsx)(e0.O, {
                        className: _,
                        ...u,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        headerClassName: n,
                        containerClassName: r,
                        title: c.title,
                        description: c.description,
                        viewAllActionLink: c.viewAllActionLink,
                        ref: t,
                        headingVariant: m,
                        children:
                            null == d
                                ? void 0
                                : d.items.map((e, t) =>
                                      (0, s.jsx)(
                                          o.B,
                                          {
                                              objectType: l.DomainObjectType.Playlist,
                                              objectId: e.id,
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, s.jsx)(tK.B, { playlist: e, contentLinesCount: 3 }),
                                          },
                                          e.key,
                                      ),
                                  ),
                    });
                },
                t0 = (0, r.forwardRef)((e, t) => (0, s.jsx)(tJ, { forwardRef: t, ...e }));
            var t1 = i(83464),
                t8 = i(34007),
                t2 = i.n(t8),
                t4 = i(86797),
                t3 = i.n(t4);
            let t7 = (e) => {
                    let { className: t } = e;
                    return (0, s.jsx)('div', {
                        className: (0, n.$)(t3().root, t),
                        'data-test-id': h.e8.landing.COLLECTION_PLAYLISTS_BLOCK_LIKED_EMPTY_BLOCK_TEXT,
                        children: (0, s.jsx)(m.A, { id: 'error-messages.empty-collection-liked-playlists' }),
                    });
                },
                t5 = (0, c.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: c,
                            headerClassName: d,
                            meta: m,
                            data: _,
                            headingVariant: u,
                            className: p,
                            ...h
                        } = e,
                        v = (0, r.useId)(),
                        C = (0, r.useRef)(null),
                        x = (0, r.useId)(),
                        A = ''.concat(v, ' ').concat(v, '-description'),
                        b = (0, e5.zb)((null == _ ? void 0 : _.activeIndexTab) || 0),
                        j = (0, r.useMemo)(() => {
                            var e, t;
                            return (
                                (null == _ || null == (e = _.tabs[b.value]) ? void 0 : e.type) !== t1.l.PLAYLIST_CREATED_TAB &&
                                (null == _ || null == (t = _.tabs[b.value]) ? void 0 : t.items.length) === 0
                            );
                        }, [null == _ ? void 0 : _.tabs, b.value]),
                        T = (0, r.useCallback)(
                            (e) => {
                                if (e.isEmptyTab && e.type !== t1.l.PLAYLIST_CREATED_TAB)
                                    return (0, s.jsxs)(s.Fragment, {
                                        children: [
                                            (0, s.jsx)(B.F, {
                                                className: (0, n.$)(t2().carouselEmpty, c),
                                                itemClassName: (0, n.$)(t2().item, t2().important),
                                                tabIndex: -1,
                                                children: (0, e6.k)({ isActive: !1, withInfo: !0, linesCount: 4 }),
                                            }),
                                            (0, s.jsx)(t7, {}),
                                        ],
                                    });
                                let t = e.items.map((e, t) =>
                                    (0, s.jsx)(
                                        o.B,
                                        {
                                            objectType: l.DomainObjectType.Playlist,
                                            objectId: String(e.id),
                                            objectPosX: t + 1,
                                            objectPosY: 1,
                                            children: (0, s.jsx)(tK.B, { contentLinesCount: 4, playlist: e }),
                                        },
                                        e.id,
                                    ),
                                );
                                return (
                                    e.type === t1.l.PLAYLIST_CREATED_TAB && t.unshift((0, s.jsx)(tY.B, { className: t2().createPlaylistCard }, 'create-playlist-card')),
                                    (0, s.jsx)(B.F, { ref: C, itemClassName: (0, n.$)(t2().item, t2().important), className: c, 'aria-labelledby': A, children: t })
                                );
                            },
                            [A, c],
                        ),
                        N = (0, r.useMemo)(
                            () =>
                                i
                                    ? (0, s.jsx)(B.F, {
                                          ref: C,
                                          itemClassName: (0, n.$)(t2().item, t2().important),
                                          className: c,
                                          'aria-labelledby': A,
                                          children: (0, e6.k)({ isActive: a, withInfo: !0, linesCount: 4 }),
                                      })
                                    : null == _
                                      ? void 0
                                      : _.tabs.map((e, t) =>
                                            (0, s.jsx)(e5.Kp, { name: t, value: b.value, elementId: x, className: t2().tabPanel, children: T(e) }, e.id),
                                        ),
                            [i, null == _ ? void 0 : _.tabs, c, A, a, b.value, x, T],
                        );
                    return (0, s.jsxs)('section', {
                        className: (0, n.$)(t2().root, p, { [t2().root_withControls]: !j }),
                        ref: t,
                        ...(0, M.OZ)(h),
                        children: [
                            (0, s.jsx)(o.B, {
                                objectType: l.DomainObjectType.Shortcut,
                                objectId: String(m.viewAllActionLink),
                                objectPosX: 1,
                                objectPosY: 1,
                                children: (0, s.jsx)(V.T, {
                                    className: (0, n.$)(d, t2().header, t2().important),
                                    title: m.title,
                                    description: m.description,
                                    labeledForId: v,
                                    viewAllActionLink: m.viewAllActionLink,
                                    controls: (0, s.jsx)(U.X, { className: t2().controls, carouselRef: C }),
                                    headingVariant: u,
                                    withDescription: !!m.description,
                                }),
                            }),
                            (0, s.jsx)(te.wI, {
                                isShimmerVisible: i,
                                className: (0, n.$)(c, t2().tabCarousel, t2().important),
                                elementId: x,
                                shimmer: (0, s.jsx)(te.zr, { isActive: a, className: (0, n.$)(c, t2().tabCarousel, t2().important) }),
                                'aria-labelledby': v,
                                ...b,
                                children:
                                    null == _
                                        ? void 0
                                        : _.tabs.map((e, t) =>
                                              (0, s.jsx)(e9.o, { value: t, 'aria-label': e.title, title: e.title, className: (0, n.$)(t2().tab, t2().important) }, e.id),
                                          ),
                            }),
                            N,
                        ],
                    });
                }),
                t6 = (0, r.forwardRef)((e, t) => (0, s.jsx)(t5, { forwardRef: t, ...e }));
            var t9 = i(88333),
                ie = i(19696),
                it = i(19981),
                ii = i(81602),
                ia = i.n(ii);
            let is = { [t9._.UP]: 'chartUp', [t9._.DOWN]: 'chartDown', [t9._.SAME]: 'chartSame', [t9._.NEW]: 'chartNew' },
                ir = (0, c.PA)((e) => {
                    let { artist: t, position: i, progress: a, listenTimeSeconds: r, className: l } = e,
                        { formatMessage: o } = (0, d.A)(),
                        c = (0, it.U)(r, o),
                        m = a ? is[a] : null,
                        _ = m
                            ? (0, s.jsx)(ie.t, { variant: m, size: 'xxs', className: (0, n.$)(ia().progressIcon, ia()['progressIcon_'.concat(a)]), 'aria-hidden': !0 })
                            : null,
                        u = (0, ew.L)(() =>
                            void 0 !== i
                                ? (0, s.jsxs)('div', {
                                      className: ia().positionIndicator,
                                      children: [
                                          (0, s.jsx)(b.t, { variant: 'span', type: 'entity', size: 'm', weight: 'bold', children: i }),
                                          1 === i && (0, s.jsx)(ie.t, { variant: 'crown', size: 'xxs', className: ia().crownIcon, 'aria-hidden': 'true' }),
                                          1 !== i && _,
                                      ],
                                  })
                                : void 0,
                        ),
                        p = (0, ew.L)(() => (0, s.jsx)(b.t, { variant: 'div', type: 'controls', size: 's', weight: 'medium', className: ia().listenTime, children: c }));
                    return (0, s.jsx)(tc.a, { artist: t, className: l, topTitleElement: u, bottomTitleElement: p, contentLinesCount: 3 });
                }),
                il = (0, c.PA)((e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: r,
                        headerClassName: n,
                        className: c,
                        meta: d,
                        data: m,
                        headingVariant: _,
                        ...u
                    } = e;
                    return i || (null == m ? void 0 : m.items.length)
                        ? (0, s.jsx)(e0.O, {
                              ...u,
                              className: c,
                              isShimmerVisible: i,
                              isShimmerActive: a,
                              isShimmerCentered: !0,
                              isShimmerRounded: !0,
                              containerClassName: r,
                              headerClassName: n,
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
                                            return (0, s.jsx)(
                                                o.B,
                                                {
                                                    objectType: l.DomainObjectType.Artist,
                                                    objectId: e.artist.id,
                                                    objectPosX: t + 1,
                                                    objectPosY: 1,
                                                    children: (0, s.jsx)(ir, {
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
                        : (0, s.jsx)(t_, {
                              title: d.title,
                              description: d.description,
                              viewAllActionLink: d.viewAllActionLink,
                              containerClassName: r,
                              headerClassName: n,
                          });
                }),
                io = (0, r.forwardRef)((e, t) => (0, s.jsx)(il, { forwardRef: t, ...e }));
            var ic = i(21646),
                id = i(84200),
                im = i(64555),
                i_ = i.n(im);
            let iu = (0, c.PA)((e) => {
                    var t;
                    let { containerClassName: i, meta: a, data: l, forwardRef: o, isShimmerVisible: c, isShimmerActive: d, headingVariant: _ = 'h2', ...u } = e,
                        {
                            settings: { isMobile: h },
                            freeAccess: v,
                        } = (0, L.g)(),
                        { screen: C } = (0, ic.j)(),
                        x = null == C ? void 0 : C.pageIdForFrom,
                        { block: A } = (0, ic.j)(),
                        [b, j] = (0, r.useState)(!1),
                        { isPlaying: T, togglePlay: N } = (0, tb.B)({
                            seeds: null != (t = null == l ? void 0 : l.vibe.seeds) ? t : [],
                            pageIdForFrom: x,
                            blockIdForFrom: null == A ? void 0 : A.blockIdForFrom,
                        }),
                        I = (0, p.g)(),
                        f = (0, r.useCallback)(() => {
                            !v.isVibeStartRestricted && (N(), T || I());
                        }, [v.isVibeStartRestricted, N, T, I]),
                        S = (0, r.useCallback)(
                            () =>
                                (0, s.jsx)(w.D, {
                                    withRipple: !0,
                                    buttonVariant: 'default',
                                    radius: 'xxxl',
                                    size: 's',
                                    color: 'primary',
                                    iconSize: 'xxs',
                                    isPlaying: T,
                                    onClick: f,
                                    className: i_().playButton,
                                    children: (0, s.jsx)(m.A, { id: 'player-actions.listen' }),
                                }),
                            [f, T],
                        ),
                        y = (0, ew.L)(() =>
                            (0, s.jsx)(tj.S, {
                                isEnabled: v.isVibeStartRestricted,
                                isOpened: b,
                                onOpenChange: j,
                                placement: 'top',
                                textVariant: 'vibe',
                                vibeTextVariant: null == l ? void 0 : l.vibe.stationType,
                                renderChildren: S,
                            }),
                        ),
                        g = (0, ew.L)(() =>
                            c || !l
                                ? (0, s.jsxs)('div', {
                                      className: i_().root,
                                      children: [
                                          (0, s.jsxs)('div', {
                                              className: i_().shimmerContainer,
                                              children: [
                                                  (0, s.jsx)(tL.W, { isActive: d, radius: 'xs', className: (0, n.$)(i_().coverShimmer, i_().item, i_().important) }),
                                                  h && (0, s.jsx)(tL.W, { radius: 'l', isActive: d, width: 150, height: 24 }),
                                              ],
                                          }),
                                          !h &&
                                              (0, s.jsxs)('div', {
                                                  className: i_().container,
                                                  children: [
                                                      (0, s.jsx)(tL.W, { radius: 'l', isActive: d, width: 300, height: 32 }),
                                                      (0, s.jsx)(tL.W, { radius: 'xxxl', isActive: d, width: 124, height: 48 }),
                                                  ],
                                              }),
                                      ],
                                  })
                                : (0, s.jsxs)('div', {
                                      className: i_().root,
                                      children: [
                                          (0, s.jsx)(id.y, {
                                              vibe: l.vibe,
                                              shouldShowPlayButton: !1,
                                              className: (0, n.$)(i_().item, i_().important),
                                              shouldShowAdditionals: h,
                                              additionalsLinesCount: 1,
                                          }),
                                          !h &&
                                              (0, s.jsxs)('div', {
                                                  className: i_().container,
                                                  children: [
                                                      (0, s.jsx)(eC.t, {
                                                          weight: 'bold',
                                                          size: 'm',
                                                          className: i_().text,
                                                          lineClamp: 2,
                                                          variant: _,
                                                          children: null == l ? void 0 : l.vibe.description,
                                                      }),
                                                      y,
                                                  ],
                                              }),
                                      ],
                                  }),
                        );
                    return (0, s.jsx)('section', { ref: o, title: a.title, className: i, ...(0, M.OZ)(u), children: g });
                }),
                ip = (0, r.forwardRef)((e, t) => {
                    var i, a;
                    return (0, s.jsx)(o.B, {
                        objectType: l.DomainObjectType.Wave,
                        objectId: null != (a = null == (i = e.data) ? void 0 : i.vibe.stationId) ? a : '',
                        objectPosX: 1,
                        objectPosY: 1,
                        children: (0, s.jsx)(iu, { forwardRef: t, ...e }),
                    });
                });
            var ih = i(76830),
                iv = i(4370),
                iC = i(43378),
                ix = i(88102);
            let iA = (0, c.PA)((e) => {
                let { room: t, onRoomSuccessExit: i } = e,
                    a = (0, x.c)(() => {
                        i(t.id);
                    });
                return (0, s.jsx)(ix.E, { room: t, contentLinesCount: 3, onRoomSuccessExit: a });
            });
            var ib = i(37659),
                ij = i.n(ib);
            let iT = (0, c.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: n,
                            headerClassName: c,
                            meta: d,
                            data: m,
                            headingVariant: _,
                            className: u,
                            ...p
                        } = e,
                        [v, C] = (0, r.useState)([]);
                    (0, r.useEffect)(() => {
                        var e;
                        C((null == m || null == (e = m.items) ? void 0 : e.length) ? (null == m ? void 0 : m.items) : []);
                    }, [null == m ? void 0 : m.items]);
                    let A = (0, x.c)((e) => {
                            C((t) => t.filter((t) => t.id !== e));
                        }),
                        b = (0, ew.L)(() => {
                            let e = v.map((e, t) => {
                                var i, a;
                                return (0, s.jsx)(
                                    o.B,
                                    {
                                        objectType: l.DomainObjectType.Wave,
                                        objectId: null != (a = null == (i = e.wave) ? void 0 : i.seedsId) ? a : '',
                                        objectPosX: t + 1,
                                        objectPosY: 1,
                                        children: (0, s.jsx)(iA, { room: e, onRoomSuccessExit: A }, e.id),
                                    },
                                    e.id,
                                );
                            });
                            return [
                                (0, s.jsx)(o.B, {
                                    objectType: l.DomainObjectType.Shortcut,
                                    objectId: '',
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    children: (0, s.jsx)(ih.f, {}, 'create-vibe-room-button'),
                                }),
                                ...e,
                            ];
                        }),
                        j = (0, ew.L)(() => Array.from({ length: 9 }, (e, t) => (0, s.jsx)(iC.P, { isActive: a }, t)));
                    return (0, s.jsx)(e0.O, {
                        className: u,
                        ...p,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        showShimmerInfo: !1,
                        containerClassName: n,
                        headerClassName: c,
                        title: d.title,
                        description: d.description,
                        viewAllActionLink: d.viewAllActionLink || iv.Z.collectionVibeRooms.href,
                        ref: t,
                        headingVariant: _,
                        customShimmer: j,
                        'data-test-id': h.e8.landing.COLLECTION_WAVE_ROOMS,
                        children: b,
                    });
                }),
                iN = (0, r.forwardRef)((e, t) => {
                    let {
                        collection: { vibeRooms: i },
                        user: a,
                    } = (0, L.g)();
                    return i.isEnabled && a.hasPlus ? (0, s.jsx)(iT, { forwardRef: t, ...e, containerClassName: ij().root }) : null;
                });
            var iI = i(38528),
                iS = i(26732),
                iy = i(44757),
                ig = i(89882),
                iL = i(60559),
                ik = i.n(iL);
            let iR = (0, c.PA)((e) => {
                    var t, i;
                    let {
                            forwardRef: a,
                            meta: c,
                            data: d,
                            isShimmerVisible: _,
                            isShimmerActive: u,
                            containerClassName: p,
                            headerClassName: v,
                            headingVariant: C,
                            className: A,
                            ...j
                        } = e,
                        { collection: T, user: N } = (0, L.g)(),
                        I = (0, iI.M)(),
                        f = (0, r.useId)(),
                        S = (0, r.useId)(),
                        y = (0, r.useRef)(null),
                        g = null != (t = null == d ? void 0 : d.tabs.filter((e) => T.vibeRooms.isEnabled || e.type === iy.A.LIKED)) ? t : [],
                        k = Math.max(
                            g.findIndex((e) => e.type === iy.A.ALL),
                            0,
                        ),
                        R = (0, e5.zb)(k),
                        E = T.vibeRooms.isEnabled && g[R.value] ? R.value : k,
                        w = g[E],
                        P = T.vibeRooms.isEnabled && N.hasPlus && ((null == d ? void 0 : d.isEmpty) || (null == w ? void 0 : w.type) === iy.A.ROOMS),
                        O = w && null != (i = null == d ? void 0 : d.getTabItems(w.id)) ? i : [],
                        D = (0, x.c)((e) => {
                            var t;
                            null == (t = R.onTabChange) || t.call(R, e);
                            let i = g[e];
                            i && e !== E && I({ tabId: i.id, tabPos: e + 1, isTabSelectedByDefault: e === k });
                        }),
                        W = (0, x.c)((e) => {
                            null == d || d.removeRoom(e);
                        }),
                        z = (0, ew.L)(() => {
                            if (_) return (0, e6.k)({ isActive: u, centered: !0, round: !0 });
                            let e = O.map((e, t) => {
                                let i = t + 1 + Number(P);
                                if (e.type === ig.H.WAVE_ROOM) {
                                    var a, r;
                                    return (0, s.jsx)(
                                        o.B,
                                        {
                                            objectType: l.DomainObjectType.Wave,
                                            objectId: null != (r = null == (a = e.room.wave) ? void 0 : a.seedsId) ? r : '',
                                            objectPosX: i,
                                            objectPosY: 1,
                                            children: (0, s.jsx)(iA, { room: e.room, onRoomSuccessExit: W }),
                                        },
                                        e.room.getKey(t),
                                    );
                                }
                                return (0, s.jsx)(
                                    o.B,
                                    {
                                        objectType: l.DomainObjectType.Wave,
                                        objectId: e.vibe.seedsId,
                                        objectPosX: i,
                                        objectPosY: 1,
                                        children: (0, s.jsx)(id.y, { vibe: e.vibe, additionalsLinesCount: 2, shouldShowDescription: !1 }),
                                    },
                                    e.vibe.getKey(t),
                                );
                            });
                            return (
                                P &&
                                    e.unshift(
                                        (0, s.jsxs)(
                                            'div',
                                            {
                                                children: [
                                                    (0, s.jsx)(ih.f, {}),
                                                    (null == d ? void 0 : d.isEmpty) &&
                                                        (0, s.jsx)(b.t, {
                                                            className: ik().createDescription,
                                                            variant: 'div',
                                                            type: 'entity',
                                                            size: 'm',
                                                            weight: 'medium',
                                                            children: (0, s.jsx)(m.A, { id: 'page.vibe-rooms' }),
                                                        }),
                                                ],
                                            },
                                            'create-room',
                                        ),
                                    ),
                                e
                            );
                        }),
                        K = (0, ew.L)(() =>
                            T.vibeRooms.isEnabled
                                ? _
                                    ? (0, s.jsx)(te.zr, { isActive: u, count: 3 })
                                    : (null == d ? void 0 : d.isEmpty) || !g.length
                                      ? null
                                      : (0, s.jsx)(te.wI, {
                                            value: E,
                                            onTabChange: D,
                                            elementId: S,
                                            'aria-labelledby': f,
                                            children: g.map((e, t) => (0, s.jsx)(e9.o, { value: t, title: e.title, 'aria-label': e.title }, e.id)),
                                        })
                                : null,
                        ),
                        Y = !_ && !O.length && !P && !K,
                        F = (0, s.jsx)(B.F, { ref: y, className: p, itemClassName: (0, n.$)(ik().item, ik().important), 'aria-labelledby': f, children: z }),
                        H = (0, ew.L)(() =>
                            P
                                ? F
                                : (0, s.jsx)(b.t, {
                                      className: (0, n.$)(ik().emptyText, p),
                                      variant: 'div',
                                      size: 'l',
                                      weight: 'normal',
                                      'data-test-id': h.e8.landing.COLLECTION_VIBES_EMPTY,
                                      children: (0, s.jsx)(m.A, { id: 'error-messages.empty-collection-vibes-title' }),
                                  }),
                        ),
                        $ = (0, ew.L)(() =>
                            _ || O.length
                                ? F
                                : Y
                                  ? H
                                  : (0, s.jsxs)('div', {
                                        className: ik().emptyContainer,
                                        children: [
                                            (0, s.jsx)(B.F, {
                                                className: (0, n.$)(ik().carouselEmpty, p),
                                                itemClassName: (0, n.$)(ik().item, ik().important),
                                                tabIndex: -1,
                                                'aria-hidden': 'true',
                                                children: (0, e6.k)({ isActive: !1, centered: !0, round: !0 }),
                                            }),
                                            (0, s.jsx)('div', { className: ik().emptyContent, children: H }),
                                        ],
                                    }),
                        ),
                        G = (0, ew.L)(() =>
                            !T.vibeRooms.isEnabled || _ || (null == d ? void 0 : d.isEmpty) || !w
                                ? $
                                : (0, s.jsx)(iS.h, {
                                      tabId: w.id,
                                      tabPos: E + 1,
                                      isTabSelectedByDefault: E === k,
                                      children: (0, s.jsx)(e5.Kp, { name: E, value: E, elementId: S, children: $ }),
                                  }),
                        );
                    return (0, s.jsxs)('section', {
                        ref: a,
                        className: (0, n.$)(ik().root, { [ik().root_compactEmpty]: Y }, A),
                        ...(0, M.OZ)(j),
                        'data-test-id': h.e8.landing.COLLECTION_VIBES,
                        children: [
                            (0, s.jsx)(V.T, {
                                className: v,
                                labeledForId: f,
                                title: c.title,
                                viewAllActionLink: c.viewAllActionLink,
                                description: c.description,
                                withDescription: !!c.description,
                                headingVariant: C,
                                controls: !Y && (0, s.jsx)(U.X, { className: (0, n.$)(ik().controls, { [ik().controls_hidden]: !z.length }), carouselRef: y }),
                            }),
                            !Y && (0, s.jsx)('div', { className: (0, n.$)(ik().tabs, p), children: K }),
                            G,
                        ],
                    });
                }),
                iE = (0, r.forwardRef)((e, t) => (0, s.jsx)(iR, { ...e, forwardRef: t }));
            var iw = i(69704),
                iP = i(67174),
                iO = i(43947),
                iD = i.n(iO),
                iM = i(4501),
                iB = i.n(iM);
            let iV = (0, c.PA)((e) => {
                    let { title: t, colors: i } = e;
                    return (0, s.jsxs)(b.t, {
                        size: 'm',
                        variant: 'span',
                        className: iB().station,
                        children: [
                            (0, s.jsx)('div', {
                                className: iB().stationColors,
                                children: i.map((e, t) => (0, s.jsx)('span', { className: iB().colorSpan, style: { '--metro-station-color-line': e } }, t)),
                            }),
                            t,
                        ],
                    });
                }),
                iU = (0, c.PA)((e) => {
                    var t, i, a;
                    let { data: o } = e,
                        { place: n, city: c, address: m, map: p } = o,
                        h = (() => {
                            let { theme: e } = (0, iw.W)();
                            return (0, r.useCallback)(
                                (t) => {
                                    let i = (0, M.a6)(t.replace('%%', '1300,1000')),
                                        { href: a } = (0, iP.u)(i, { query: { theme: null != e ? e : '' } });
                                    return a;
                                },
                                [e],
                            );
                        })(),
                        { formatMessage: v } = (0, d.A)(),
                        { href: C, target: A } = ((e) => {
                            let { theme: t } = (0, iw.W)();
                            return (0, iP.u)(null != e ? e : '', { query: { theme: null != t ? t : '' }, options: { isExternalLink: !0 } });
                        })(null != (a = null == o || null == (t = o.map) ? void 0 : t.url) ? a : ''),
                        j = (0, u.S)(),
                        T = (0, _.D)(),
                        N = (0, x.c)(() => {
                            j({ to: l.AppScreen.Link, deepLink: C });
                        });
                    return (0, s.jsxs)('div', {
                        ref: T,
                        className: iD().root,
                        children: [
                            (0, s.jsx)(eC.t, { size: 'm', variant: 'h3', className: iD().heading, children: n }),
                            (0, s.jsx)(E.N, {
                                onClick: N,
                                'aria-label': v({ id: 'entity-names.map-url' }),
                                href: C,
                                className: iD().linkContainer,
                                target: A,
                                children: (0, s.jsx)(tv._, {
                                    createUrlReplacer: h,
                                    className: iD().mapImage,
                                    alt: n,
                                    fit: 'cover',
                                    size: 600,
                                    src: null == p ? void 0 : p.imageUrl,
                                    withAvatarReplace: !0,
                                }),
                            }),
                            (0, s.jsxs)('div', {
                                className: iD().addressContainer,
                                children: [
                                    (0, s.jsx)(b.t, { variant: 'span', size: 'm', weight: 'medium', className: iD().address, children: ''.concat(c, ', ').concat(m) }),
                                    (0, s.jsx)('div', {
                                        'aria-label': v({ id: 'entity-names.metro-stations' }),
                                        className: iD().metroStations,
                                        children:
                                            null == (i = o.groupedMetroStations) ? void 0 : i.map((e, t) => (0, s.jsx)(iV, { title: e.title, colors: e.colors }, t)),
                                    }),
                                ],
                            }),
                        ],
                    });
                });
            var iW = i(34105),
                iz = i.n(iW);
            let iK = (0, c.PA)((e) => {
                    let { isActive: t } = e;
                    return (0, s.jsxs)('div', {
                        className: iz().root,
                        children: [
                            (0, s.jsx)(tL.W, { className: iz().heading, radius: 's', isActive: t }),
                            (0, s.jsx)(tL.W, { className: iz().mapImage, radius: 's', isActive: t }),
                            (0, s.jsx)(tL.W, { className: iz().address, radius: 's', isActive: t }),
                            (0, s.jsx)(tL.W, { className: iz().metroStations, radius: 's', isActive: t }),
                        ],
                    });
                }),
                iY = (0, c.PA)((e) => {
                    var t, i;
                    let { forwardRef: a, containerClassName: r, isShimmerVisible: n, isShimmerActive: c, id: d, data: m, ..._ } = e,
                        { concert: u } = (0, L.g)(),
                        p = null != (i = null == (t = u.meta) ? void 0 : t.id) ? i : '',
                        h = (0, ew.L)(() => (n ? (0, s.jsx)(iK, { isActive: c }) : m ? (0, s.jsx)(iU, { data: m }) : void 0));
                    return (0, s.jsx)('section', {
                        ref: a,
                        className: r,
                        ...(0, M.OZ)(_),
                        children: (0, s.jsx)(o.B, { objectId: p, objectType: l.DomainObjectType.Concert, objectPosX: 1, objectPosY: 1, children: h }, d),
                    });
                }),
                iF = (0, r.forwardRef)((e, t) => (0, s.jsx)(iY, { forwardRef: t, ...e }));
            var iH = i(41881),
                i$ = i(38371),
                iG = i(36930),
                iX = i(44167),
                iQ = i(13060),
                iZ = i(74250),
                iq = i(10465),
                iJ = i(49176),
                i0 = i(14229),
                i1 = i.n(i0);
            let i8 = (e) => {
                let { concert: t } = e,
                    {
                        title: i,
                        datetime: a,
                        city: o,
                        place: c,
                        contentRating: m,
                        cover: p,
                        dataSessionId: h,
                        rank: v,
                        isCashbackExperimentEnabled: C,
                        isIdentityExperimentEnabled: j,
                        cashbackTitle: T,
                        cashbackValuePercent: N,
                    } = t,
                    { formatDate: I } = (0, d.A)(),
                    f = (0, _.D)(),
                    S = (0, u.S)(),
                    { state: g, toggleTrue: k, toggleFalse: R } = (0, th.e)(!1),
                    { experiments: E } = (0, L.g)(),
                    { href: w } = (0, iP.u)('/concert/:concertId', { params: { concertId: t.id } }),
                    P = (0, y.Z)(w),
                    O = E.checkExperiment(eu.z.WebNextConcertPage, 'on'),
                    D = (0, r.useMemo)(() => {
                        let e = C && !!T;
                        if ((j && N) || e)
                            return (0, s.jsxs)(s.Fragment, {
                                children: [
                                    (0, s.jsx)(ev.t, { children: I(a, (0, iq.f)()) }),
                                    (0, s.jsxs)(b.t, {
                                        variant: 'span',
                                        type: 'text',
                                        size: 'm',
                                        weight: 'medium',
                                        className: i1().descriptionContainer,
                                        children: [
                                            (0, s.jsx)(b.t, {
                                                variant: 'span',
                                                type: 'text',
                                                size: 'm',
                                                weight: 'medium',
                                                lineClamp: 1,
                                                className: i1().description,
                                                children: c,
                                            }),
                                            (0, s.jsx)(b.t, {
                                                variant: 'span',
                                                type: 'text',
                                                size: 'm',
                                                weight: 'medium',
                                                className: i1().description,
                                                'aria-hidden': !0,
                                                children: ' • ',
                                            }),
                                            m &&
                                                (0, s.jsx)(b.t, { variant: 'span', type: 'text', size: 'm', weight: 'medium', className: i1().description, children: m }),
                                        ],
                                    }),
                                    (0, s.jsx)(iQ.m, { className: i1().cashback, title: T, valuePercent: N }),
                                ],
                            });
                        let t = [];
                        return (
                            a && t.push(I(a, (0, iq.f)())),
                            m && t.push(m),
                            (0, s.jsxs)(s.Fragment, {
                                children: [
                                    (0, s.jsx)(b.t, {
                                        variant: 'span',
                                        type: 'text',
                                        size: 'm',
                                        weight: 'medium',
                                        lineClamp: 1,
                                        className: i1().description,
                                        children: c,
                                    }),
                                    (0, s.jsxs)(ev.t, { children: [I(a, (0, iq.f)()), ' ', m] }),
                                    (0, s.jsx)(b.t, {
                                        variant: 'span',
                                        type: 'text',
                                        size: 'm',
                                        weight: 'medium',
                                        lineClamp: 1,
                                        className: i1().description,
                                        'aria-hidden': !0,
                                        children: t.join(' • '),
                                    }),
                                ],
                            })
                        );
                    }, [T, N, m, a, I, C, j, c]),
                    B = (0, r.useCallback)(
                        (e) => {
                            (S({ to: l.AppScreen.ConcertPurchaseScreen }), k(), null == e || e.stopPropagation());
                        },
                        [k, S],
                    ),
                    V = (0, x.c)((e) => {
                        if (!O) {
                            (B(e), S({ to: l.AppScreen.ConcertScreen }));
                            return;
                        }
                        P(e);
                    }),
                    U = (0, r.useCallback)(
                        (e) => {
                            (e.code === iJ.v.SPACE || e.code === iJ.v.ENTER) && (e.preventDefault(), V());
                        },
                        [V],
                    );
                return (0, s.jsxs)(s.Fragment, {
                    children: [
                        (0, s.jsxs)(A.t, {
                            className: i1().root,
                            style: ((e) => {
                                let t;
                                if (e) {
                                    let { h: i, s: a, l: s } = (0, M.g8)(e);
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
                            })(null == p ? void 0 : p.color),
                            radius: 'l',
                            role: 'button',
                            tabIndex: 0,
                            onClick: V,
                            onKeyDown: U,
                            ref: f,
                            children: [
                                (0, s.jsx)(tv._, {
                                    className: i1().cover,
                                    src: null == p ? void 0 : p.uri,
                                    size: 400,
                                    fit: 'cover',
                                    withAvatarReplace: !0,
                                    withLoadingIndicator: !1,
                                }),
                                void 0 !== v &&
                                    (0, s.jsx)(b.t, {
                                        variant: 'span',
                                        size: 'l',
                                        weight: 'bold',
                                        className: (0, n.$)(i1().index, i1().title),
                                        'aria-hidden': !0,
                                        children: v,
                                    }),
                                (0, s.jsxs)('div', {
                                    className: i1().meta,
                                    children: [
                                        (0, s.jsx)(eC.t, {
                                            variant: 'h3',
                                            size: 'xs',
                                            weight: 'bold',
                                            lineClamp: 3,
                                            className: (0, n.$)(i1().title, i1().concertTitle),
                                            children: i,
                                        }),
                                        (0, s.jsxs)('div', {
                                            className: i1().textContainer,
                                            children: [
                                                a &&
                                                    (0, s.jsx)(iZ.d, {
                                                        datetime: a,
                                                        className: i1().date,
                                                        monthClassName: i1().description,
                                                        dayClassName: i1().title,
                                                        withWeekday: !1,
                                                    }),
                                                (0, s.jsxs)('div', {
                                                    className: i1().info,
                                                    children: [
                                                        (0, s.jsx)(b.t, {
                                                            variant: 'span',
                                                            type: 'controls',
                                                            size: 'm',
                                                            weight: 'medium',
                                                            lineClamp: 1,
                                                            className: i1().title,
                                                            children: o,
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
                        (0, s.jsx)(iX.h, { dataSessionId: h, isOpened: g, onOpen: k, onClose: R }),
                    ],
                });
            };
            var i2 = i(66328),
                i4 = i.n(i2);
            let i3 = (0, c.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: c,
                            headerClassName: d,
                            meta: m,
                            data: _,
                            headingVariant: u,
                            className: p,
                            ...h
                        } = e,
                        v = (0, r.useId)(),
                        { experiments: C, concerts: x } = (0, L.g)(),
                        A = (0, r.useRef)(null),
                        b = C.checkExperiment(eu.z.WebNextNewConcertCard, 'on'),
                        j = (0, r.useMemo)(
                            () =>
                                i
                                    ? ((e, t) =>
                                          Array.from({ length: 10 }, (i, a) =>
                                              e ? (0, s.jsx)(iG.L, { isActive: t }, a) : (0, s.jsx)(tL.W, { isActive: t, className: i4().shimmer }, a),
                                          ))(b, a)
                                    : null == _
                                      ? void 0
                                      : _.items.map((e, t) =>
                                            (0, s.jsx)(
                                                o.B,
                                                {
                                                    objectType: l.DomainObjectType.Concert,
                                                    objectId: e.id,
                                                    objectPosX: t + 1,
                                                    objectPosY: 1,
                                                    children: b ? (0, s.jsx)(i$.Q, { concert: e }) : (0, s.jsx)(i8, { concert: e }),
                                                },
                                                e.id,
                                            ),
                                        ),
                            [null == _ ? void 0 : _.items, a, i, b],
                        );
                    return (0, s.jsx)(iH.k, {
                        filterKey: l.DomainObjectType.Location,
                        filterValue: null !== x.locationSelection.selectedLocationId ? String(x.locationSelection.selectedLocationId) : 'auto',
                        filterPos: 1,
                        children: (0, s.jsxs)('section', {
                            ref: t,
                            className: (0, n.$)(i4().root, { [i4().root_withNewConcertCards]: b }, p),
                            ...(0, M.OZ)(h),
                            children: [
                                (0, s.jsx)(V.T, {
                                    className: d,
                                    labeledForId: v,
                                    title: m.title,
                                    viewAllActionLink: m.viewAllActionLink,
                                    controls: (0, s.jsx)(U.X, { className: i4().controls, carouselRef: A }),
                                    headingVariant: u,
                                }),
                                (0, s.jsx)(B.F, { ref: A, itemClassName: (0, n.$)(i4().item, i4().important), className: c, 'aria-labelledby': v, children: j }),
                            ],
                        }),
                    });
                }),
                i7 = (0, r.forwardRef)((e, t) => (0, s.jsx)(i3, { forwardRef: t, ...e }));
            var i5 = i(48249),
                i6 = i.n(i5),
                i9 = i(97888),
                ae = i.n(i9);
            let at = (e) => {
                let { className: t, title: i, subtitle: a, covers: o, link: c, type: d, withLastPlayed: m } = e,
                    _ = (0, u.S)(),
                    p = (0, r.useMemo)(() => {
                        if (0 !== o.length)
                            return (0, s.jsx)('div', {
                                className: ae().covers,
                                'data-test-id': h.e8.landing.CONTINUE_LISTEN_BASE_ITEM_COVERS,
                                children: o
                                    .slice(0, 2)
                                    .map((e, t) =>
                                        (0, s.jsx)(
                                            A.t,
                                            {
                                                className: ae().coverContainer,
                                                radius: 'xs',
                                                children: (0, s.jsx)(tv._, {
                                                    className: ae().cover,
                                                    size: 80,
                                                    src: e.uri,
                                                    fit: 'contain',
                                                    withAvatarReplace: !0,
                                                    fallbackIconSize: 's',
                                                    'data-test-id': ''.concat(h.e8.landing.CONTINUE_LISTEN_BASE_ITEM_COVERS, '_').concat(t),
                                                }),
                                            },
                                            t,
                                        ),
                                    ),
                            });
                    }, [o]),
                    v = (0, r.useCallback)(() => {
                        _({ to: l.AppScreen.Link });
                    }, [_]);
                return (0, s.jsx)(A.t, {
                    className: (0, n.$)(ae().root, ae()['root_'.concat(d)], { [ae().root_withCovers]: o.length > 0, [ae().root_withLastPlayed]: m }, t),
                    radius: 'l',
                    'data-test-id': h.e8.landing.CONTINUE_LISTEN_BASE_ITEM,
                    children: (0, s.jsx)(E.N, {
                        className: ae().link,
                        href: c,
                        onClick: v,
                        'data-test-id': h.e8.landing.CONTINUE_LISTEN_BASE_ITEM_LINK,
                        children: (0, s.jsxs)('div', {
                            className: ae().content,
                            children: [
                                (0, s.jsxs)('div', {
                                    className: ae().textContainer,
                                    children: [
                                        (0, s.jsxs)(b.t, {
                                            className: ae().title,
                                            size: 'm',
                                            variant: 'div',
                                            'data-test-id': h.e8.landing.CONTINUE_LISTEN_BASE_ITEM_LINK_TITLE,
                                            children: [i, (0, s.jsx)(ie.t, { className: ae().titleIcon, size: 'xs', variant: 'arrowRight' })],
                                        }),
                                        a &&
                                            (0, s.jsx)(b.t, {
                                                className: ae().subtitle,
                                                size: 'm',
                                                variant: 'div',
                                                lineClamp: 2,
                                                'data-test-id': h.e8.landing.CONTINUE_LISTEN_BASE_ITEM_LINK_SUBTITLE,
                                                children: a,
                                            }),
                                    ],
                                }),
                                p,
                            ],
                        }),
                    }),
                });
            };
            var ai = i(61013),
                aa = i(50524),
                as = i(36303),
                ar = i(91106),
                al = i(9630),
                ao = i(70610),
                an = i.n(ao);
            let ac = (e) => {
                    let { isContinueListenEntity: t, isPlaying: i, onTogglePlay: a, showAdvertNotification: r } = e,
                        l = (0, p.g)(),
                        o = (0, x.c)(() => {
                            !r() && (a(), i || l());
                        });
                    return (0, s.jsx)(w.D, { variant: 'filled', className: an().playButton, isPlaying: i && t, onClick: o, iconSize: 'm' });
                },
                ad = (0, c.PA)((e) => {
                    var t, i, a, c, m;
                    let { className: _, lastPlayed: u } = e,
                        { formatMessage: p } = (0, d.A)(),
                        { sonataState: C, continueListen: x } = (0, L.g)(),
                        j = (0, al.e)(),
                        T = (0, ar.$)(),
                        {
                            album: f,
                            playlist: S,
                            track: y,
                            getTrackMeta: w,
                            getPlaylistMeta: P,
                            isNeededToLoad: O,
                            isRejected: D,
                            albumDuration: M,
                            albumDurationLeft: B,
                        } = u.data,
                        { track: V, trackIndex: U, contextType: W, contextId: z, albumDuration: K, albumStreamProgress: Y, trackTempStreamProgress: F } = x,
                        H = (0, N.P)(),
                        $ = (0, r.useMemo)(() => V || y, [V, y]),
                        G = (null == (t = C.entityMeta) ? void 0 : t.isPodcast) || (null == (i = C.entityMeta) ? void 0 : i.isAudiobook),
                        X = (0, r.useCallback)(async () => {
                            let e = await w();
                            !x.track &&
                                e &&
                                (x.saveTrack({
                                    contextType: f ? v.K.Album : v.K.Playlist,
                                    contextId: f ? f.id : String(null == S ? void 0 : S.id),
                                    track: e,
                                    isDefaultTrack: !0,
                                }),
                                M && B && (x.saveAlbumDuration(M), x.albumStreamProgress.updateEndPositionSec(M - B)));
                        }, [x, f, M, B, w, null == S ? void 0 : S.id]),
                        Q = (0, r.useCallback)(async () => {
                            let e = await P();
                            x.trackIndex || 'number' != typeof e || x.saveTrackIndex(e);
                        }, [P, x]);
                    (0, r.useEffect)(() => {
                        O && (X(), Q());
                    }, [O, X, Q]);
                    let Z = W === v.K.Album && $.mainAlbum && (null == $ ? void 0 : $.mainAlbum.isAudiobook),
                        q = (0, r.useCallback)(
                            (e) => {
                                var t, i;
                                if (
                                    e &&
                                    e.duration &&
                                    (e.duration === 1 / 0
                                        ? null == (t = $.streamProgress) || t.updateEndPositionSec(0)
                                        : null == (i = $.streamProgress) || i.updateEndPositionSec(e.position),
                                    Z)
                                ) {
                                    let t = (null == Y ? void 0 : Y.endPositionSec) || 0,
                                        i = e.position,
                                        a = i - ((null == F ? void 0 : F.endPositionSec) || 0);
                                    (null == Y || Y.updateEndPositionSec(t + a), null == F || F.updateEndPositionSec(i));
                                }
                            },
                            [$.streamProgress, Y, F, Z],
                        ),
                        J = Z ? (null == Y ? void 0 : Y.endPositionSec) || 0 : (null == (a = $.streamProgress) ? void 0 : a.endPositionSec) || 0,
                        ee = $.durationMs ? $.durationMs / 1e3 : 0,
                        et = Z ? K || 0 : ee,
                        ei = (0, as.m)(J, et),
                        ea = (0, r.useMemo)(() => (0, ai.A)(q, 500), [q]),
                        { isPlaying: es, togglePlay: er } = ((e) => {
                            let { track: t, trackIndex: i, contextType: a, contextId: s } = e,
                                l = (0, r.useMemo)(() => {
                                    switch (a) {
                                        case v.K.Playlist:
                                            return { type: v.K.Playlist, meta: { id: String(s) } };
                                        case v.K.Album:
                                            return { type: v.K.Album, meta: { id: Number(s) } };
                                        case v.K.Various:
                                            return { type: v.K.Various, meta: { id: Number(s) } };
                                        case v.K.Artist:
                                            return { type: v.K.Artist, meta: { id: Number(s) } };
                                        case v.K.Generative:
                                            return { type: v.K.Generative, meta: { id: Number(s) } };
                                        case v.K.Vibe:
                                            return { type: v.K.Vibe, meta: { id: String(s) } };
                                        default:
                                            return { type: v.K.Various, meta: { id: '' } };
                                    }
                                }, [a, s]),
                                { from: o, utmLink: n } = (0, I.f)({ contextId: l.meta.id, contextType: l.type }),
                                c = (0, ew.L)(() => {
                                    switch (a) {
                                        case v.K.Playlist:
                                            return { type: v.K.Playlist, meta: { id: String(s) }, from: o, utmLink: n };
                                        case v.K.Album:
                                            return { type: v.K.Album, meta: { id: Number(s) }, from: o, utmLink: n };
                                        case v.K.Various:
                                            return { type: v.K.Various, meta: { id: Number(s) }, from: o, utmLink: n };
                                        case v.K.Artist:
                                            return { type: v.K.Artist, meta: { id: Number(s) }, from: o, utmLink: n };
                                        case v.K.Generative:
                                            return { type: v.K.Generative, meta: { id: Number(s) }, from: o, utmLink: n };
                                        case v.K.Vibe:
                                            return {
                                                type: v.K.Vibe,
                                                meta: { id: String(s) },
                                                seeds: [String(s)],
                                                includeTracksInResponse: !0,
                                                trackToStartFrom: t.id,
                                                from: o,
                                                utmLink: n,
                                            };
                                        default:
                                            return { type: v.K.Playlist, meta: { id: '' }, from: o, utmLink: n };
                                    }
                                });
                            return (0, g.D)({
                                playContextParams: { contextData: c, queueParams: { entityId: t.id, index: i }, loadContextMeta: !0 },
                                entityId: t.entityId,
                            });
                        })({ track: $, trackIndex: U, contextType: W, contextId: z }),
                        el = (0, r.useMemo)(() => ({ '--color-background': $.averageColor }), [$.averageColor]);
                    (0, r.useEffect)(() => {
                        let e,
                            t =
                                null == j
                                    ? void 0
                                    : j.state.queueState.currentEntity.onChange(() => {
                                          (null == e || e(),
                                              (e = j.state.playerState.progress.onChange(() => {
                                                  let e = j.state.playerState.progress.value;
                                                  G && ea(e);
                                              })));
                                      });
                        return () => {
                            (null == t || t(), null == e || e());
                        };
                    }, [j, ea, G, $.streamProgress]);
                    let eo = Z ? $.mainAlbum.title : $.title,
                        en = Z ? $.mainAlbum.coverUri : $.coverUri,
                        ec = !V && (null == f ? void 0 : f.isAudiobook) && f.isCoverRestrictedByContentSettings,
                        ed = Z ? $.mainAlbum.isCoverRestrictedByContentSettings : $.isRestrictedByContentSettings || ec,
                        em = (0, r.useMemo)(() => {
                            var e;
                            return p({ id: 'entity-names.album-name' }, { albumName: null == (e = $.mainAlbum) ? void 0 : e.title });
                        }, [p, null == (c = $.mainAlbum) ? void 0 : c.title]),
                        e_ = (0, r.useMemo)(() => (Z ? em : p({ id: 'entity-names.track-name' }, { trackName: $.title })), [p, Z, em, $.title]),
                        eu = Z ? $.mainAlbum.explicitDisclaimer : $.explicitDisclaimer,
                        ep = T(et - J, !1);
                    return D
                        ? null
                        : (0, s.jsx)(
                              o.B,
                              {
                                  objectType: l.DomainObjectType.Track,
                                  objectId: String($.id),
                                  objectPosX: 1,
                                  objectPosY: 1,
                                  children: (0, s.jsxs)(A.t, {
                                      className: (0, n.$)(an().root, _),
                                      radius: 'l',
                                      style: el,
                                      'aria-label': eo,
                                      'data-test-id': h.e8.landing.CONTINUE_LISTEN_TRACK,
                                      children: [
                                          (0, s.jsxs)('div', {
                                              className: an().content,
                                              children: [
                                                  (0, s.jsx)(k.B, {
                                                      className: (0, n.$)(an().cover, an().important),
                                                      src: en,
                                                      size: 50,
                                                      alt: e_,
                                                      fit: 'cover',
                                                      withAvatarReplace: !0,
                                                      isAvailable: $.isAvailable && !ed,
                                                      fallbackIconSize: 'xs',
                                                      'aria-hidden': !0,
                                                  }),
                                                  (0, s.jsxs)('div', {
                                                      className: an().metaTrack,
                                                      children: [
                                                          (0, s.jsxs)(E.N, {
                                                              className: an().metaContainer,
                                                              href: null == (m = $.mainAlbum) ? void 0 : m.url,
                                                              'data-test-id': h.e8.landing.CONTINUE_LISTEN_TRACK_META_LINK,
                                                              children: [
                                                                  (0, s.jsx)(b.t, {
                                                                      className: an().title,
                                                                      type: 'entity',
                                                                      size: 'm',
                                                                      weight: 'medium',
                                                                      variant: 'span',
                                                                      lineClamp: 1,
                                                                      'aria-label': em,
                                                                      'data-test-id': h.e8.landing.CONTINUE_LISTEN_TRACK_META_LINK_TITLE,
                                                                      children: eo,
                                                                  }),
                                                                  eu &&
                                                                      (0, s.jsx)(R.N, {
                                                                          getDescriptionTexts: $.getDescriptionTexts,
                                                                          size: 'xs',
                                                                          variant: eu,
                                                                          className: an().explicitMark,
                                                                      }),
                                                                  (0, s.jsx)(ie.t, { className: an().titleIcon, size: 'xs', variant: 'arrowRight' }),
                                                              ],
                                                          }),
                                                          (0, s.jsx)('div', {
                                                              className: an().progress,
                                                              children:
                                                                  !!et &&
                                                                  (0, s.jsxs)(s.Fragment, {
                                                                      children: [
                                                                          (0, s.jsx)(aa.q, {
                                                                              'aria-valuetext': ei,
                                                                              'aria-busy': es && G,
                                                                              fullCircleClassName: an().fullCircle,
                                                                              progressCircleClassName: an().progressCircle,
                                                                              value: J,
                                                                              max: et,
                                                                              'data-test-id': h.e8.landing.CONTINUE_LISTEN_TRACK_META_CIRCLE_PROGRESS,
                                                                          }),
                                                                          (0, s.jsx)(b.t, {
                                                                              lineClamp: 1,
                                                                              variant: 'div',
                                                                              size: 'm',
                                                                              'data-test-id': h.e8.landing.CONTINUE_LISTEN_TRACK_META_PROGRESS_TEXT,
                                                                              children: ep,
                                                                          }),
                                                                      ],
                                                                  }),
                                                          }),
                                                      ],
                                                  }),
                                              ],
                                          }),
                                          (0, s.jsx)(ac, { isContinueListenEntity: !!G, isPlaying: es, onTogglePlay: er, showAdvertNotification: H }),
                                      ],
                                  }),
                              },
                              $.id,
                          );
                }),
                am = (e) => {
                    let { forwardRef: t, isShimmerVisible: i, isShimmerActive: a, headerClassName: c, containerClassName: m, headingVariant: _, data: u, ...p } = e,
                        { formatMessage: h } = (0, d.A)(),
                        v = (0, r.useId)(),
                        C = (0, r.useMemo)(() => {
                            if (!u || i) return Array.from({ length: 3 }, (e, t) => (0, s.jsx)(tL.W, { className: i6().item, isActive: a }, t));
                            let e = [
                                    u.bookshelf.bookCount ? h({ id: 'entity-names.number-of-books' }, { counter: u.bookshelf.bookCount }) : void 0,
                                    u.bookshelf.podcastCount ? h({ id: 'entity-names.number-of-podcasts' }, { counter: u.bookshelf.podcastCount }) : void 0,
                                ]
                                    .filter(Boolean)
                                    .join(',\n'),
                                t = u.newEpisodes.trackCount ? h({ id: 'entity-names.number-of-episodes' }, { counter: u.newEpisodes.trackCount }) : void 0,
                                r = [];
                            return (
                                u.lastPlayed &&
                                    r.push((0, s.jsx)(ad, { className: (0, n.$)(i6().item, i6().item_lastPlayed), lastPlayed: u.lastPlayed }, u.lastPlayed.type)),
                                r.push(
                                    (0, s.jsx)(
                                        o.B,
                                        {
                                            objectType: l.DomainObjectType.Text,
                                            objectId: 'bookshelf',
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, s.jsx)(at, {
                                                className: i6().item,
                                                type: 'bookshelf',
                                                link: iv.Z.collectionShelf.href,
                                                title: u.bookshelf.title,
                                                subtitle: e,
                                                covers: u.bookshelf.covers,
                                                withLastPlayed: !!u.lastPlayed,
                                            }),
                                        },
                                        u.bookshelf.title,
                                    ),
                                    (0, s.jsx)(
                                        o.B,
                                        {
                                            objectType: l.DomainObjectType.Text,
                                            objectId: 'newEpisodes',
                                            objectPosX: 2,
                                            objectPosY: 1,
                                            children: (0, s.jsx)(at, {
                                                className: i6().item,
                                                type: 'newEpisodes',
                                                link: iv.Z.collectionShelfNewEpisodes.href,
                                                title: u.newEpisodes.title,
                                                subtitle: t,
                                                covers: u.newEpisodes.covers,
                                                withLastPlayed: !!u.lastPlayed,
                                            }),
                                        },
                                        u.newEpisodes.title,
                                    ),
                                ),
                                r
                            );
                        }, [h, u, a, i]);
                    return (0, s.jsxs)('section', {
                        ref: t,
                        ...(0, M.OZ)(p),
                        children: [
                            (0, s.jsx)(V.T, { className: c, labeledForId: v, title: h({ id: 'non-music.continue-listen-landing-block-title' }), headingVariant: _ }),
                            (0, s.jsx)('div', {
                                className: i6().blocksContainer,
                                children: (0, s.jsx)('div', { className: (0, n.$)(i6().container, m), 'aria-labelledby': v, children: C }),
                            }),
                        ],
                    });
                },
                a_ = (0, r.forwardRef)((e, t) => (0, s.jsx)(am, { forwardRef: t, ...e })),
                au = (e) => {
                    let { forwardRef: t, headerClassName: i, headingVariant: a, meta: r, ...n } = e;
                    return (0, s.jsx)(o.B, {
                        objectType: l.DomainObjectType.Text,
                        objectId: String(r.viewAllActionLink),
                        objectPosX: 1,
                        objectPosY: 1,
                        children: (0, s.jsx)('section', {
                            ref: t,
                            ...(0, M.OZ)(n),
                            children: (0, s.jsx)(V.T, { className: i, title: r.title, headingVariant: a, viewAllActionLink: r.viewAllActionLink }),
                        }),
                    });
                },
                ap = (0, r.forwardRef)((e, t) => (0, s.jsx)(au, { forwardRef: t, ...e }));
            var ah = i(77783),
                av = i(52632),
                aC = i(41578),
                ax = i(72503),
                aA = i(91959);
            let ab = (0, c.PA)((e) => {
                    let { donation: t } = e,
                        i = (0, _.D)(),
                        a = (0, aC.Q)()(t.url),
                        r = (0, y.Z)(a),
                        o = (0, y.Z)(t.artist.url),
                        n = (0, u.S)(),
                        c = (0, x.c)(() => {
                            (n({ to: l.AppScreen.ArtistScreen }), o());
                        }),
                        d = (0, x.c)(() => {
                            (n({ to: l.AppScreen.Link, deepLink: a }), r());
                        }),
                        m = (0, aA.S)({ artist: t.artist, callback: c });
                    return (0, s.jsx)(ax.X, { ref: i, artist: t.artist, goal: t.goal, onNavigateToArtist: m, onNavigateToDonation: d });
                }),
                aj = (e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: n,
                            headerClassName: c,
                            meta: d,
                            data: m,
                            headingVariant: _,
                            className: u,
                            ...p
                        } = e,
                        h = (0, r.useMemo)(
                            () =>
                                !i && (null == m ? void 0 : m.items)
                                    ? m.items.map((e, t) => {
                                          let { data: i } = e;
                                          return (0, s.jsx)(
                                              o.B,
                                              {
                                                  objectType: l.DomainObjectType.Donation,
                                                  objectId: i.artist.id,
                                                  objectPosX: t + 1,
                                                  objectPosY: 1,
                                                  children: (0, s.jsx)(ab, { donation: i }),
                                              },
                                              i.artist.id,
                                          );
                                      })
                                    : (0, av.k)(a),
                            [null == m ? void 0 : m.items, a, i],
                        );
                    return (0, s.jsx)(ah.x, {
                        containerClassName: n,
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
                aT = (0, r.forwardRef)((e, t) => (0, s.jsx)(aj, { forwardRef: t, ...e }));
            var aN = i(34431),
                aI = i(31006),
                af = i(53279),
                aS = i.n(af);
            let ay = (e) => {
                    let { isActive: t, className: i } = e;
                    return (0, s.jsx)(tL.W, { isActive: t, className: (0, n.$)(aS().root, i) });
                },
                ag = (0, c.PA)((e) => {
                    let { className: t, vibe: i } = e,
                        { formatMessage: a } = (0, d.A)(),
                        { screen: l } = (0, ic.j)(),
                        o = null == l ? void 0 : l.pageIdForFrom,
                        { block: c } = (0, ic.j)(),
                        m = null == c ? void 0 : c.blockIdForFrom,
                        u = (0, _.D)(),
                        { toggleTrue: v, toggleFalse: C, state: x } = (0, th.e)(!1),
                        { freeAccess: A } = (0, L.g)(),
                        j = i.title.length > 26,
                        { isPlaying: T, togglePlay: N } = (0, tb.B)({ seeds: i.seeds, pageIdForFrom: o, blockIdForFrom: m }),
                        I = (0, p.g)(),
                        f = (0, r.useCallback)(
                            (e) => {
                                A.isVibeStartRestricted ||
                                    ((0, X.P)(e, aS().ripple),
                                    v(),
                                    N()
                                        .then(() => {
                                            T || I();
                                        })
                                        .finally(C));
                            },
                            [C, v, N, T, I, A.isVibeStartRestricted],
                        ),
                        S = (0, r.useMemo)(() => {
                            var e, t;
                            return {
                                '--vibe-button-background': null == (e = i.colors) ? void 0 : e.average,
                                '--vibe-button-text-color': null == (t = i.colors) ? void 0 : t.waveText,
                            };
                        }, [i.colors]),
                        y = T ? 'pause' : 'play',
                        g = T ? h.e8.landing.VIBE_DISCOVERY_ITEM_PAUSE_ICON : h.e8.landing.VIBE_DISCOVERY_ITEM_PLAY_ICON,
                        k = (0, r.useCallback)(
                            () =>
                                (0, s.jsxs)(aI.t, {
                                    style: S,
                                    withRipple: !1,
                                    withHover: !1,
                                    variant: 'text',
                                    onClick: f,
                                    className: (0, n.$)(aS().root, aS().button, { [aS().button_loading]: x }, t),
                                    ref: u,
                                    'data-test-id': h.e8.landing.VIBE_DISCOVERY_ITEM,
                                    children: [
                                        (0, s.jsx)(tv._, {
                                            className: aS().image,
                                            withAvatarReplace: !0,
                                            withFallback: !1,
                                            src: i.backgroundImageUrl,
                                            withAspectRatio: !0,
                                            size: 400,
                                            fit: 'cover',
                                        }),
                                        (0, s.jsxs)('span', {
                                            className: aS().textContainer,
                                            children: [
                                                (0, s.jsx)(b.t, {
                                                    className: aS().subtitle,
                                                    variant: 'span',
                                                    type: 'controls',
                                                    size: 's',
                                                    weight: 'bold',
                                                    children: i.getDescription(a({ id: 'entity-names.my-vibe' })),
                                                }),
                                                (0, s.jsxs)(b.t, {
                                                    className: (0, n.$)(aS().title, { [aS().title_long]: j }),
                                                    variant: 'span',
                                                    size: 's',
                                                    weight: 'bold',
                                                    lineClamp: 2,
                                                    children: [(0, s.jsx)(ie.t, { className: aS().icon, size: 'xxs', variant: y, 'data-test-id': g }), i.title],
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            [t, a, f, g, y, j, x, u, S, i],
                        );
                    return (0, s.jsx)(tj.S, {
                        isEnabled: A.isVibeStartRestricted,
                        placement: 'top',
                        textVariant: 'vibe',
                        vibeTextVariant: i.stationType,
                        renderChildren: k,
                    });
                });
            var aL = i(48840),
                ak = i.n(aL);
            let aR = (e) => {
                    let { forwardRef: t, items: i, itemClassName: a, containerClassName: r, ariaLabelledBy: c } = e;
                    return (0, s.jsx)(B.F, {
                        ref: t,
                        className: r,
                        itemClassName: (0, n.$)(ak().item, ak().important, a),
                        'aria-labelledby': c,
                        children:
                            null == i
                                ? void 0
                                : i.map((e, t) =>
                                      (0, s.jsx)(
                                          o.B,
                                          {
                                              objectType: l.DomainObjectType.Wave,
                                              objectId: e.stationId,
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, s.jsx)(ag, { vibe: e }),
                                          },
                                          e.stationId,
                                      ),
                                  ),
                    });
                },
                aE = (e) => {
                    let { forwardRef: t, isActive: i, itemClassName: a, containerClassName: r, ariaLabelledBy: l, length: o } = e;
                    return (0, s.jsx)(B.F, {
                        ref: t,
                        className: r,
                        itemClassName: (0, n.$)(ak().item, ak().important, a),
                        'aria-labelledby': l,
                        children: Array.from({ length: o }, (e, t) => (0, s.jsx)(ay, { isActive: i }, t)),
                    });
                },
                aw = (0, r.forwardRef)((e, t) => (0, s.jsx)(aR, { forwardRef: t, ...e })),
                aP = (0, r.forwardRef)((e, t) => (0, s.jsx)(aE, { forwardRef: t, ...e }));
            var aO = i(61945),
                aD = i.n(aO);
            let aM = (e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: l,
                            headerClassName: o,
                            meta: c,
                            data: d,
                            className: m,
                            headingVariant: _,
                            ...u
                        } = e,
                        p = (0, r.useId)(),
                        h = (0, r.useRef)(null),
                        { shouldHideControls: v } = (0, aN.Y)(h),
                        C = !!(c.description || c.title || !v),
                        x = (0, r.useMemo)(
                            () =>
                                i
                                    ? (0, s.jsx)(aP, { isActive: a, ref: h, containerClassName: l, ariaLabelledBy: p, length: 9 })
                                    : (0, s.jsx)(aw, { ref: h, containerClassName: l, ariaLabelledBy: p, items: null == d ? void 0 : d.items }),
                            [null == d ? void 0 : d.items, a, i, l, p],
                        );
                    return (0, s.jsxs)('section', {
                        className: (0, n.$)(aD().root, m),
                        ref: t,
                        ...(0, M.OZ)(u),
                        children: [
                            C &&
                                (0, s.jsx)(V.T, {
                                    className: o,
                                    title: c.title,
                                    description: c.description,
                                    labeledForId: p,
                                    viewAllActionLink: c.viewAllActionLink,
                                    controls: (0, s.jsx)(U.X, { className: aD().controls, carouselRef: h }),
                                    headingVariant: _,
                                    withDescription: !!c.description,
                                }),
                            x,
                        ],
                    });
                },
                aB = (0, r.forwardRef)((e, t) => (0, s.jsx)(aM, { forwardRef: t, ...e }));
            var aV = i(9319),
                aU = i.n(aV);
            let aW = (e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: c,
                            headerClassName: d,
                            meta: m,
                            data: _,
                            className: u,
                            headingVariant: p,
                            ...h
                        } = e,
                        v = (0, r.useId)(),
                        C = (0, r.useRef)(null),
                        { shouldHideControls: x } = (0, aN.Y)(C),
                        A = !!(m.description || m.title || !x),
                        b = (0, r.useMemo)(() => {
                            var e;
                            return i
                                ? (0, s.jsx)(B.F, {
                                      ref: C,
                                      itemClassName: (0, n.$)(aU().item, aU().important),
                                      className: c,
                                      'aria-labelledby': ''.concat(v, ' ').concat(v, '-description'),
                                      children: (0, e6.k)({ isActive: a, centered: !0 }),
                                  })
                                : (0, s.jsx)(B.F, {
                                      ref: C,
                                      itemClassName: (0, n.$)(aU().item, aU().important),
                                      className: c,
                                      'aria-labelledby': ''.concat(v, ' ').concat(v, '-description'),
                                      children:
                                          null == _ || null == (e = _.items)
                                              ? void 0
                                              : e.map((e, t) =>
                                                    (0, s.jsx)(
                                                        o.B,
                                                        {
                                                            objectType: l.DomainObjectType.Wave,
                                                            objectId: e.stationId,
                                                            objectPosX: t + 1,
                                                            objectPosY: 1,
                                                            children: (0, s.jsx)(id.y, { vibe: e }),
                                                        },
                                                        e.stationId,
                                                    ),
                                                ),
                                  });
                        }, [null == _ ? void 0 : _.items, a, i, c, v]);
                    return (0, s.jsxs)('section', {
                        className: (0, n.$)(aU().root, u),
                        ref: t,
                        ...(0, M.OZ)(h),
                        children: [
                            A &&
                                (0, s.jsx)(V.T, {
                                    className: d,
                                    title: m.title,
                                    description: m.description,
                                    labeledForId: v,
                                    viewAllActionLink: m.viewAllActionLink,
                                    controls: (0, s.jsx)(U.X, { className: aU().controls, carouselRef: C }),
                                    headingVariant: p,
                                    withDescription: !!m.description,
                                }),
                            b,
                        ],
                    });
                },
                az = (0, r.forwardRef)((e, t) => (0, s.jsx)(aW, { forwardRef: t, ...e }));
            var aK = i(50493),
                aY = i(9523),
                aF = i.n(aY);
            let aH = (0, c.PA)((e) => {
                    let { forwardRef: t, isShimmerVisible: i, isShimmerActive: a, headerClassName: r, meta: l, data: o, headingVariant: n, className: c, ...m } = e,
                        { artist: _ } = (0, L.g)(),
                        { formatMessage: u } = (0, d.A)(),
                        p = (0, ew.L)(() => {
                            if (!o) return;
                            let e = [];
                            return (
                                o.tracksCount && e.push(u({ id: 'entity-names.tracks-count' }, { value: o.tracksCount })),
                                o.collectionAlbumCount && e.push(u({ id: 'entity-names.albums-count' }, { value: o.collectionAlbumCount })),
                                e.join(' • ')
                            );
                        });
                    return (0, s.jsx)('section', {
                        ref: t,
                        className: c,
                        ...(0, M.OZ)(m),
                        children: (0, s.jsx)(V.T, {
                            className: r,
                            title: l.title,
                            coverUrl: 'avatars.mds.yandex.net/get-music-misc/2419084/img.65faec7dd0866004f49a38bc/%%',
                            controls: !1,
                            viewAllActionLink: null == o ? void 0 : o.href(_.id),
                            coverContainerClassName: aF().cover,
                            shimmerCoverClassName: aF().shimmerCover,
                            headingVariant: n,
                            titleLineClamp: 1,
                            withDescription: !0,
                            description: p,
                            isShimmerActive: a,
                            isShimmerVisible: i,
                        }),
                    });
                }),
                a$ = (0, r.forwardRef)((e, t) => (0, s.jsx)(aH, { forwardRef: t, ...e }));
            var aG = i(44131),
                aX = i.n(aG);
            let aQ = (0, c.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: c,
                            headerClassName: d,
                            meta: m,
                            data: _,
                            headingVariant: u,
                            className: p,
                            ...h
                        } = e,
                        v = (0, e5.zb)(0),
                        C = (0, r.useId)(),
                        x = (0, r.useRef)(null),
                        A = (0, r.useId)(),
                        b = (0, r.useMemo)(
                            () =>
                                i
                                    ? (0, s.jsx)(B.F, {
                                          ref: x,
                                          itemClassName: (0, n.$)(aX().item, aX().important),
                                          className: c,
                                          'aria-labelledby': ''.concat(C, ' ').concat(C, '-description'),
                                          children: (0, e6.k)({ isActive: a }),
                                      })
                                    : null == _
                                      ? void 0
                                      : _.items.map((e) =>
                                            (0, s.jsx)(
                                                e5.Kp,
                                                {
                                                    name: e.tab.id,
                                                    value: v.value,
                                                    elementId: A,
                                                    children: (0, s.jsx)(B.F, {
                                                        ref: x,
                                                        itemClassName: (0, n.$)(aX().item, aX().important),
                                                        className: c,
                                                        'aria-labelledby': ''.concat(C, ' ').concat(C, '-description'),
                                                        children: e.data.map((e, t) =>
                                                            (0, s.jsx)(
                                                                o.B,
                                                                {
                                                                    objectType: l.DomainObjectType.Album,
                                                                    objectId: String(e.id),
                                                                    objectPosX: t + 1,
                                                                    objectPosY: 1,
                                                                    children: (0, s.jsx)(eP.a, { contentLinesCount: 3, album: e }),
                                                                },
                                                                e.id,
                                                            ),
                                                        ),
                                                    }),
                                                },
                                                e.tab.id,
                                            ),
                                        ),
                            [i, null == _ ? void 0 : _.items, c, C, a, v.value, A],
                        );
                    return (0, s.jsxs)('section', {
                        className: (0, n.$)(aX().root, p),
                        ref: t,
                        ...(0, M.OZ)(h),
                        children: [
                            (0, s.jsx)(o.B, {
                                objectType: l.DomainObjectType.Shortcut,
                                objectId: String(m.viewAllActionLink),
                                objectPosX: 1,
                                objectPosY: 1,
                                children: (0, s.jsx)(V.T, {
                                    className: (0, n.$)(d, aX().header, aX().important),
                                    title: m.title,
                                    description: m.description,
                                    labeledForId: C,
                                    viewAllActionLink: m.viewAllActionLink,
                                    controls: (0, s.jsx)(U.X, { className: aX().controls, carouselRef: x }),
                                    headingVariant: u,
                                    withDescription: !!m.description,
                                }),
                            }),
                            (0, s.jsx)(te.wI, {
                                isShimmerVisible: i,
                                className: (0, n.$)(c, aX().tabCarousel, aX().important),
                                elementId: A,
                                shimmer: (0, s.jsx)(te.nR, { isActive: a, className: (0, n.$)(c, aX().tabCarousel, aX().important) }),
                                'aria-labelledby': C,
                                ...v,
                                children:
                                    null == _
                                        ? void 0
                                        : _.items.map((e) => {
                                              let { tab: t } = e;
                                              return (0, s.jsx)(
                                                  e9.o,
                                                  {
                                                      value: t.id,
                                                      'aria-label': t.title,
                                                      title: t.title,
                                                      covers: t.covers,
                                                      className: (0, n.$)(aX().tab, aX().important),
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
                aZ = (0, r.forwardRef)((e, t) => (0, s.jsx)(aQ, { forwardRef: t, ...e }));
            var aq = i(85614),
                aJ = i(38487),
                a0 = i.n(aJ);
            let a1 = (e) => {
                    var t;
                    let { containerClassName: i, meta: a, data: l, forwardRef: o, isShimmerVisible: n, isShimmerActive: c, headingVariant: d } = e,
                        m = (0, r.useMemo)(() => {
                            if (n) {
                                var e;
                                return (0, aq.q)({
                                    className: a0().root,
                                    shimmerClassName: a0().shimmer,
                                    isActive: c,
                                    count: (null == (e = a.source) ? void 0 : e.countWeb) || 10,
                                    minWidth: 30,
                                    maxWidth: 70,
                                });
                            }
                            return (0, s.jsx)('div', {
                                className: a0().root,
                                children:
                                    null == l
                                        ? void 0
                                        : l.items.map((e) =>
                                              (0, s.jsx)(
                                                  V.T,
                                                  { titleLineClamp: 1, title: e.data.title, viewAllActionLink: e.data.viewAllActionLink, headingVariant: d },
                                                  e.key,
                                              ),
                                          ),
                            });
                        }, [null == l ? void 0 : l.items, d, c, n, null == (t = a.source) ? void 0 : t.countWeb]);
                    return (0, s.jsx)('section', { ref: o, title: a.title, className: i, 'data-test-id': h.e8.landing.ITEM_LIST, children: m });
                },
                a8 = (0, r.forwardRef)((e, t) => (0, s.jsx)(a1, { forwardRef: t, ...e }));
            var a2 = i(61543),
                a4 = i.n(a2),
                a3 = i(95631),
                a7 = i.n(a3);
            let a5 = (0, c.PA)((e) => {
                    let { title: t, subtitle: i, link: a, testId: l, icon: o, covers: n, navigateTo: c } = e,
                        {
                            settings: { isMobile: d },
                        } = (0, L.g)(),
                        m = (0, u.S)(),
                        p = (0, _.D)(),
                        v = (0, r.useMemo)(() => {
                            if (0 !== n.length)
                                return (0, s.jsx)('div', {
                                    className: a7().covers,
                                    children: n.map((e, t) =>
                                        (0, s.jsx)(
                                            A.t,
                                            {
                                                className: a7().coverContainer,
                                                radius: 'xs',
                                                'data-test-id': h.e8.landing.LIKES_HISTORY_COVERS,
                                                children: (0, s.jsx)(tv._, { size: 80, className: a7().cover, src: e.uri, fit: 'cover', withAvatarReplace: !0 }),
                                            },
                                            t,
                                        ),
                                    ),
                                });
                        }, [n]),
                        C = (0, r.useCallback)(() => {
                            m({ to: c });
                        }, [c, m]);
                    return (0, s.jsx)('div', {
                        ref: p,
                        className: a7().root,
                        'data-test-id': l,
                        children: (0, s.jsxs)(E.N, {
                            className: a7().link,
                            href: a,
                            onClick: C,
                            children: [
                                (0, s.jsxs)('div', {
                                    className: a7().start,
                                    children: [
                                        o,
                                        (0, s.jsxs)('div', {
                                            className: a7().textContainer,
                                            children: [
                                                (0, s.jsxs)(eC.t, {
                                                    className: a7().title,
                                                    size: d ? 'xs' : 'm',
                                                    variant: 'h2',
                                                    'data-test-id': h.e8.landing.LIKES_HISTORY_TITLE,
                                                    children: [t, (0, s.jsx)(ie.t, { className: a7().titleIcon, size: 'xs', variant: 'arrowRight' })],
                                                }),
                                                (0, s.jsx)(b.t, {
                                                    className: a7().subtitle,
                                                    size: 'm',
                                                    variant: 'div',
                                                    lineClamp: 1,
                                                    'data-test-id': h.e8.landing.LIKES_HISTORY_SUBTITLE,
                                                    children: i,
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                                v,
                            ],
                        }),
                    });
                }),
                a6 = (e) => {
                    let { isActive: t } = e;
                    return (0, s.jsx)(tL.W, { isActive: t, className: a7().root, height: 82 });
                },
                a9 = (e) => {
                    let { forwardRef: t, isShimmerVisible: i, isShimmerActive: a, data: n, ...c } = e,
                        { formatMessage: m } = (0, d.A)(),
                        _ = (0, r.useMemo)(() => {
                            var e;
                            return (null == n ? void 0 : n.favorites) && n.history && !i
                                ? [
                                      (0, s.jsx)(
                                          o.B,
                                          {
                                              objectType: l.DomainObjectType.Playlist,
                                              objectId: null != (e = n.favorites.id) ? e : '',
                                              objectPosX: 1,
                                              objectPosY: 1,
                                              children: (0, s.jsx)(a5, {
                                                  title: n.favorites.title,
                                                  subtitle: m({ id: 'entity-names.number-of-tracks' }, { counter: n.favorites.count }),
                                                  link: n.favorites.url,
                                                  navigateTo: l.AppScreen.PlaylistScreen,
                                                  testId: h.e8.landing.LIKES_BLOCK,
                                                  icon: (0, s.jsx)(A.t, {
                                                      className: a4().favoritesCoverContainer,
                                                      radius: 'm',
                                                      children: (0, s.jsx)(tv._, {
                                                          className: a4().favoritesCover,
                                                          size: 80,
                                                          src: n.favorites.cover.uri,
                                                          fit: 'cover',
                                                          withAvatarReplace: !0,
                                                          alt: n.favorites.title,
                                                      }),
                                                  }),
                                                  covers: n.favorites.trackCovers,
                                              }),
                                          },
                                          n.favorites.id,
                                      ),
                                      (0, s.jsx)(
                                          o.B,
                                          {
                                              objectType: l.DomainObjectType.Shortcut,
                                              objectId: n.history.id,
                                              objectPosX: 2,
                                              objectPosY: 1,
                                              children: (0, s.jsx)(a5, {
                                                  title: n.history.title,
                                                  subtitle: n.history.artists.join(', '),
                                                  link: n.history.url,
                                                  navigateTo: l.AppScreen.MusicHistoryScreen,
                                                  testId: h.e8.landing.HISTORY_BLOCK,
                                                  icon: (0, s.jsx)(A.t, {
                                                      className: a4().historyIconContainer,
                                                      radius: 'm',
                                                      children: (0, s.jsx)(ie.t, { className: a4().historyIcon, variant: 'history', size: 'm' }),
                                                  }),
                                                  covers: n.history.trackCovers,
                                              }),
                                          },
                                          n.history.id,
                                      ),
                                  ]
                                : [(0, s.jsx)(a6, { isActive: a }, 0), (0, s.jsx)(a6, { isActive: a }, 1)];
                        }, [null == n ? void 0 : n.favorites, null == n ? void 0 : n.history, i, m, a]);
                    return (0, s.jsx)('section', {
                        ref: t,
                        className: a4().root,
                        ...(0, M.OZ)(c),
                        children: (0, s.jsx)(B.F, { className: a4().carousel, itemClassName: a4().carouselItem, children: _ }),
                    });
                },
                se = (0, r.forwardRef)((e, t) => (0, s.jsx)(a9, { forwardRef: t, ...e }));
            var st = i(84273),
                si = i(64843),
                sa = i.n(si);
            let ss = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: r,
                        headerClassName: l,
                        meta: o,
                        data: n,
                        headingVariant: c,
                        className: d,
                        ...m
                    } = e;
                    return (0, s.jsx)(e0.O, {
                        className: d,
                        ...m,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: r,
                        headerClassName: l,
                        title: o.title,
                        description: o.description,
                        viewAllActionLink: o.viewAllActionLink,
                        itemClassName: sa().item,
                        showShimmerInfo: !1,
                        ref: t,
                        headingVariant: c,
                        'data-test-id': h.e8.landing.MIXES_BLOCK,
                        children:
                            null == n
                                ? void 0
                                : n.items.map((e) =>
                                      (0, s.jsx)(
                                          st.N,
                                          { title: e.title, weblink: e.weblink, covers: e.covers, imagesLayoutType: e.imagesLayoutType, headingVariant: 'h3' },
                                          e.id,
                                      ),
                                  ),
                    });
                },
                sr = (0, r.forwardRef)((e, t) => (0, s.jsx)(ss, { forwardRef: t, ...e }));
            var sl = i(32094),
                so = i(1698),
                sn = i(48711),
                sc = i.n(sn);
            let sd = (e) => {
                    var t;
                    let {
                            forwardRef: i,
                            headerClassName: a,
                            meta: c,
                            data: d,
                            headingVariant: m,
                            isShimmerActive: _,
                            containerClassName: u,
                            isShimmerVisible: p,
                            className: h,
                            ...v
                        } = e,
                        C = (0, r.useId)(),
                        x = (0, r.useMemo)(() => {
                            if (p) {
                                var e;
                                return (0, s.jsx)(so.e, {
                                    itemClassName: (0, n.$)(sc().item, sc().important, sc().shimmerWithSubcover),
                                    isActive: _,
                                    centered: !0,
                                    withInfo: !0,
                                    withSubcover: !0,
                                    count: null == (e = c.source) ? void 0 : e.count,
                                });
                            }
                            return null == d
                                ? void 0
                                : d.items.map((e, t) =>
                                      (0, s.jsx)(
                                          o.B,
                                          {
                                              objectType: l.DomainObjectType.Shortcut,
                                              objectId: String(e.id),
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, s.jsx)(
                                                  sl.V,
                                                  {
                                                      linkClassName: (0, n.$)(sc().item, sc().important),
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
                        }, [_, p, null == d ? void 0 : d.items, null == (t = c.source) ? void 0 : t.count]);
                    return (0, s.jsxs)('section', {
                        ref: i,
                        className: h,
                        ...(0, M.OZ)(v),
                        children: [
                            (0, s.jsx)(V.T, {
                                className: (0, n.$)(sc().header, a),
                                labeledForId: C,
                                title: c.title,
                                viewAllActionLink: c.viewAllActionLink,
                                headingVariant: m,
                            }),
                            (0, s.jsx)('div', { className: (0, n.$)(sc().mixesGrid, u), children: x }),
                        ],
                    });
                },
                sm = (0, r.forwardRef)((e, t) => (0, s.jsx)(sd, { forwardRef: t, ...e }));
            var s_ = i(41927),
                su = i.n(s_);
            let sp = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: r,
                        headerClassName: n,
                        meta: c,
                        data: d,
                        headingVariant: m,
                        className: _,
                        ...u
                    } = e;
                    return (0, s.jsx)(e0.O, {
                        className: _,
                        ...u,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        isShimmerWithSubcover: !0,
                        isShimmerCentered: !0,
                        shimmerClassName: su().shimmer,
                        containerClassName: r,
                        headerClassName: n,
                        title: c.title,
                        description: c.description,
                        viewAllActionLink: c.viewAllActionLink,
                        itemClassName: su().item,
                        showShimmerInfo: !0,
                        ref: t,
                        headingVariant: m,
                        'data-test-id': h.e8.landing.MIXES_MUSIC,
                        children:
                            null == d
                                ? void 0
                                : d.items.map((e, t) =>
                                      (0, s.jsx)(
                                          o.B,
                                          {
                                              objectType: l.DomainObjectType.Shortcut,
                                              objectId: String(e.id),
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, s.jsx)(
                                                  sl.V,
                                                  { linkClassName: su().item, title: e.title, weblink: e.weblink, covers: e.covers, captionVariant: 'h3' },
                                                  e.id,
                                              ),
                                          },
                                          e.id,
                                      ),
                                  ),
                    });
                },
                sh = (0, r.forwardRef)((e, t) => (0, s.jsx)(sp, { forwardRef: t, ...e }));
            var sv = i(52461),
                sC = i.n(sv),
                sx = i(51128),
                sA = i.n(sx);
            let sb = (e) => {
                    let { isActive: t } = e;
                    return (0, s.jsx)(tL.W, { isActive: t, className: sA().root });
                },
                sj = (0, c.PA)((e) => {
                    var t, i;
                    let { neuromusic: a } = e,
                        { from: l } = (0, I.f)(),
                        { isPlaying: o, togglePlay: c } = (0, g.D)({
                            playContextParams: { contextData: { type: v.K.Generative, meta: { id: a.stationId }, from: l }, loadContextMeta: !0 },
                        }),
                        d = (0, r.useCallback)(
                            (e) => {
                                ((0, X.P)(e, sA().ripple), c());
                            },
                            [c],
                        ),
                        m = (0, r.useMemo)(() => {
                            var e, t;
                            return {
                                '--neuromusic-button-background': null == a || null == (e = a.style) ? void 0 : e.backgroundColor,
                                '--neuromusic-button-color': null == a || null == (t = a.style) ? void 0 : t.titleColor,
                            };
                        }, [null == a || null == (t = a.style) ? void 0 : t.backgroundColor, null == a || null == (i = a.style) ? void 0 : i.titleColor]),
                        _ = o ? h.e8.landing.NEUROMUSIC_BLOCK_ITEM_PAUSE_ICON : h.e8.landing.NEUROMUSIC_BLOCK_ITEM_PLAY_ICON;
                    return (0, s.jsx)(aI.t, {
                        style: m,
                        withRipple: !1,
                        withHover: !1,
                        variant: 'text',
                        onClick: d,
                        className: (0, n.$)(sA().root, sA().button),
                        'data-test-id': h.e8.landing.NEUROMUSIC_BLOCK_ITEM,
                        children: (0, s.jsxs)('div', {
                            className: sA().textContainer,
                            children: [
                                (0, s.jsx)(ie.t, { className: sA().icon, size: 'xxs', variant: o ? 'pause' : 'play', 'data-test-id': _ }),
                                (0, s.jsx)(b.t, { className: sA().title, variant: 'span', size: 's', weight: 'bold', lineClamp: 1, children: a.title }),
                            ],
                        }),
                    });
                }),
                sT = (e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: l,
                            headerClassName: o,
                            meta: c,
                            data: d,
                            className: m,
                            headingVariant: _,
                            ...u
                        } = e,
                        p = (0, r.useId)(),
                        h = (0, r.useRef)(null),
                        v = (0, r.useMemo)(
                            () =>
                                i
                                    ? Array.from({ length: 3 }, (e, t) => (0, s.jsx)(sb, { isActive: a }, t))
                                    : null == d
                                      ? void 0
                                      : d.items.map((e, t) => (0, s.jsx)(sj, { neuromusic: e }, t)),
                            [null == d ? void 0 : d.items, a, i],
                        );
                    return (0, s.jsxs)('section', {
                        ref: t,
                        className: (0, n.$)(sC().root, m),
                        ...(0, M.OZ)(u),
                        children: [
                            (0, s.jsx)(V.T, {
                                className: o,
                                labeledForId: p,
                                title: c.title,
                                description: c.description,
                                controls: (0, s.jsx)(U.X, { className: sC().controls, carouselRef: h }),
                                headingVariant: _,
                                withDescription: !!c.description,
                            }),
                            (0, s.jsx)(B.F, { ref: h, itemClassName: (0, n.$)(sC().item, sC().important), className: l, 'aria-labelledby': p, children: v }),
                        ],
                    });
                },
                sN = (0, r.forwardRef)((e, t) => (0, s.jsx)(sT, { forwardRef: t, ...e }));
            var sI = i(29008),
                sf = i(56446),
                sS = i(19038);
            let sy = /^#[a-fA-F\d]{2}[a-fA-F\d]{2}[a-fA-F\d]{2}$/i;
            var sg = i(63650),
                sL = i.n(sg);
            let sk = (e) => {
                    let { artistId: t, artistName: i, artistUrl: a, objectPosX: r, onNavigate: n } = e,
                        c = (0, u.S)(),
                        d = (0, x.c)((e) => {
                            (c({ to: l.AppScreen.ArtistScreen }), n(e));
                        });
                    return (0, s.jsx)(o.B, {
                        objectType: l.DomainObjectType.Artist,
                        objectId: t,
                        objectPosX: r,
                        objectPosY: 1,
                        children: (0, s.jsx)(E.N, { className: sL().fade, 'aria-label': i, href: a, onClick: d }),
                    });
                },
                sR = (0, c.PA)((e) => {
                    var t, i, a, o;
                    let { album: n, releaseDate: c, coverColor: m, coverUri: p, objectPosX: C } = e,
                        j = null == n || null == (t = n.artists) ? void 0 : t[0],
                        { formatDate: f } = (0, d.A)(),
                        { trailer: S } = (0, L.g)(),
                        g = (0, _.D)(),
                        R = (0, y.Z)(null != (a = null == j ? void 0 : j.url) ? a : ''),
                        E = (0, aA.S)({ artist: j, callback: R }),
                        w = (0, u.S)(),
                        P = (0, sI.r)(n.type),
                        O = (0, N.P)(),
                        { from: D, utmLink: B } = (0, I.f)({ contextId: n.id, contextType: v.K.Album }),
                        V = (0, x.c)((e) => {
                            if (O()) {
                                (e.stopPropagation(), e.preventDefault());
                                return;
                            }
                            (null == n ? void 0 : n.id) && (e.stopPropagation(), S.openAlbumTrailer(n.id), w({ to: l.AppScreen.TrailerScreen }));
                        }),
                        U = (0, r.useMemo)(() => {
                            var e;
                            if (null == n || null == (e = n.trailer) ? void 0 : e.isAvailable)
                                return (0, s.jsx)(sS.L, {
                                    children: (0, s.jsx)(sf.k, { variant: 'text', iconSize: 'xs', className: sL().trailerButton, withRipple: !1, onClick: V }),
                                });
                        }, [null == n || null == (i = n.trailer) ? void 0 : i.isAvailable, V]),
                        W = (0, r.useMemo)(() => {
                            if (c)
                                return (0, s.jsxs)(b.t, {
                                    variant: 'span',
                                    type: 'text',
                                    size: 's',
                                    weight: 'medium',
                                    className: sL().descriptionContainer,
                                    children: [
                                        (0, s.jsx)(b.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: P.toLowerCase() }),
                                        (0, s.jsx)(b.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                                        (0, s.jsx)(b.t, {
                                            variant: 'span',
                                            type: 'text',
                                            size: 's',
                                            weight: 'medium',
                                            children: f(new Date(c), { day: 'numeric', month: 'long' }),
                                        }),
                                    ],
                                });
                        }, [P, f, c]);
                    return (0, s.jsxs)('div', {
                        className: sL().root,
                        ref: g,
                        children: [
                            (0, s.jsxs)('div', {
                                className: sL().cover,
                                children: [
                                    (0, s.jsxs)(A.t, {
                                        className: sL().coverImage,
                                        radius: 'round',
                                        withShadow: !0,
                                        children: [
                                            (0, s.jsx)(k.B, {
                                                className: sL().image,
                                                src: p,
                                                alt: null == j ? void 0 : j.name,
                                                size: 300,
                                                fit: 'cover',
                                                withAvatarReplace: !0,
                                                'aria-hidden': !0,
                                            }),
                                            (0, s.jsx)('div', {
                                                className: sL().fade,
                                                style: {
                                                    background: ((e) => {
                                                        (e && sy.test(e)) || (e = '#000000');
                                                        let { r: t, g: i, b: a } = (0, M.E2)(e);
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
                                    (0, s.jsx)(sk, {
                                        artistId: String(null != (o = null == j ? void 0 : j.id) ? o : ''),
                                        artistName: null == j ? void 0 : j.name,
                                        artistUrl: null == j ? void 0 : j.url,
                                        objectPosX: C,
                                        onNavigate: E,
                                    }),
                                    (0, s.jsx)(T.i, {
                                        className: sL().artists,
                                        lineClamp: 2,
                                        artists: null == n ? void 0 : n.artists,
                                        linkClassName: sL().artistLink,
                                        captionClassName: sL().artistCaption,
                                        variant: 'breakWord',
                                    }),
                                ],
                            }),
                            (0, s.jsx)(J, {
                                className: sL().card,
                                album: n,
                                albumUrl: n.url,
                                from: D,
                                utmLink: B,
                                trailerButton: U,
                                description: W,
                                entityName: P,
                                coverColor: m,
                                'data-test-id': h.Kq.newRelease.NEW_RELEASE_CARD,
                            }),
                        ],
                    });
                });
            var sE = i(16559),
                sw = i.n(sE);
            let sP = (0, c.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerActive: i,
                            isShimmerVisible: a,
                            containerClassName: c,
                            headerClassName: d,
                            meta: m,
                            data: _,
                            headingVariant: u,
                            className: p,
                            ...h
                        } = e,
                        v = (0, r.useId)(),
                        C = (0, r.useRef)(null),
                        { theme: x } = (0, iw.W)(),
                        A = (0, r.useMemo)(
                            () =>
                                a
                                    ? ((e) =>
                                          Array.from({ length: 6 }, (t, i) =>
                                              (0, s.jsxs)(
                                                  'div',
                                                  {
                                                      children: [
                                                          (0, s.jsx)(tL.W, { isActive: e, radius: 'round', className: sw().shimmerImage }),
                                                          (0, s.jsx)(tL.W, { isActive: e, radius: 'l', className: sw().shimmerCard }),
                                                      ],
                                                  },
                                                  i,
                                              ),
                                          ))(i)
                                    : null == _
                                      ? void 0
                                      : _.items.map((e, t) => {
                                            let i = e.coverUriWithPlaceholder(x);
                                            return (0, s.jsx)(
                                                o.B,
                                                {
                                                    objectType: l.DomainObjectType.Album,
                                                    objectId: String(e.album.id),
                                                    objectPosX: t + 1,
                                                    objectPosY: 1,
                                                    children: (0, s.jsx)(sR, { ...e, coverUri: i, objectPosX: t + 1 }),
                                                },
                                                e.album.id,
                                            );
                                        }),
                            [null == _ ? void 0 : _.items, i, a, x],
                        );
                    return (0, s.jsxs)('section', {
                        ref: t,
                        className: (0, n.$)(sw().root, p),
                        ...(0, M.OZ)(h),
                        children: [
                            (0, s.jsx)(o.B, {
                                objectType: l.DomainObjectType.Shortcut,
                                objectId: String(m.viewAllActionLink),
                                objectPosX: 1,
                                objectPosY: 1,
                                children: (0, s.jsx)(V.T, {
                                    className: d,
                                    labeledForId: v,
                                    title: m.title,
                                    viewAllActionLink: m.viewAllActionLink,
                                    controls: (0, s.jsx)(U.X, { className: sw().controls, carouselRef: C }),
                                    headingVariant: u,
                                }),
                            }),
                            (0, s.jsx)(B.F, { ref: C, itemClassName: (0, n.$)(sw().item, sw().important), className: c, 'aria-labelledby': v, children: A }),
                        ],
                    });
                }),
                sO = (0, r.forwardRef)((e, t) => (0, s.jsx)(sP, { forwardRef: t, ...e })),
                sD = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: r,
                        headerClassName: n,
                        meta: c,
                        data: d,
                        headingVariant: m,
                        className: _,
                        ...u
                    } = e;
                    return (0, s.jsx)(e0.O, {
                        className: _,
                        ...u,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        headerClassName: n,
                        containerClassName: r,
                        title: c.title,
                        description: c.description,
                        viewAllActionLink: c.viewAllActionLink,
                        ref: t,
                        headingVariant: m,
                        children:
                            null == d
                                ? void 0
                                : d.items.map((e, t) =>
                                      (0, s.jsx)(
                                          o.B,
                                          {
                                              objectType: l.DomainObjectType.Album,
                                              objectId: String(e.id),
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, s.jsx)(eP.a, { album: e, contentLinesCount: 3, withLikesCount: !0, withChart: !0, withAddition: !1 }),
                                          },
                                          e.id,
                                      ),
                                  ),
                    });
                },
                sM = (0, r.forwardRef)((e, t) => (0, s.jsx)(sD, { forwardRef: t, ...e })),
                sB = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: r,
                        headerClassName: n,
                        meta: c,
                        data: d,
                        headingVariant: m,
                        className: _,
                        ...u
                    } = e;
                    return (0, s.jsx)(e0.O, {
                        className: _,
                        ...u,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        headerClassName: n,
                        containerClassName: r,
                        title: c.title,
                        description: c.description,
                        viewAllActionLink: c.viewAllActionLink,
                        ref: t,
                        headingVariant: m,
                        children:
                            null == d
                                ? void 0
                                : d.items.map((e, t) =>
                                      e.type === e7._.NON_MUSIC_ALBUM_ITEM
                                          ? (0, s.jsx)(
                                                o.B,
                                                {
                                                    objectType: l.DomainObjectType.Album,
                                                    objectId: String(e.data.id),
                                                    objectPosX: t + 1,
                                                    objectPosY: 1,
                                                    children: (0, s.jsx)(eP.a, { album: e.data, contentLinesCount: 3, withLikesCount: !0 }),
                                                },
                                                e.data.id,
                                            )
                                          : (0, s.jsx)(
                                                o.B,
                                                {
                                                    objectType: l.DomainObjectType.Playlist,
                                                    objectId: String(e.data.id),
                                                    objectPosX: t + 1,
                                                    objectPosY: 1,
                                                    children: (0, s.jsx)(tK.B, { playlist: e.data, contentLinesCount: 3 }),
                                                },
                                                e.data.id,
                                            ),
                                  ),
                    });
                },
                sV = (0, r.forwardRef)((e, t) => (0, s.jsx)(sB, { forwardRef: t, ...e }));
            var sU = i(32506),
                sW = i(69463),
                sz = i.n(sW);
            let sK = (e) => {
                    let { forwardRef: t, containerClassName: i, id: a, meta: r, ...c } = e,
                        { formatMessage: m } = (0, d.A)();
                    return (0, s.jsx)('section', {
                        ref: t,
                        className: (0, n.$)(sz().root, i),
                        ...(0, M.OZ)(c),
                        children: (0, s.jsx)(
                            o.B,
                            {
                                objectType: l.DomainObjectType.Text,
                                objectId: a,
                                objectPosX: 1,
                                objectPosY: 1,
                                children: (0, s.jsx)(sU.F, { textButton: m({ id: 'interface-actions.further' }), meta: r }),
                            },
                            a,
                        ),
                    });
                },
                sY = (0, r.forwardRef)((e, t) => (0, s.jsx)(sK, { forwardRef: t, ...e })),
                sF = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: r,
                        headerClassName: n,
                        meta: c,
                        data: d,
                        headingVariant: m,
                        className: _,
                        ...u
                    } = e;
                    return (0, s.jsx)(e0.O, {
                        className: _,
                        ...u,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        headerClassName: n,
                        containerClassName: r,
                        title: c.title,
                        description: c.description,
                        viewAllActionLink: c.viewAllActionLink,
                        ref: t,
                        headingVariant: m,
                        children:
                            null == d
                                ? void 0
                                : d.items.map((e, t) =>
                                      (0, s.jsx)(
                                          o.B,
                                          {
                                              objectType: l.DomainObjectType.Playlist,
                                              objectId: e.data.playlist.id,
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, s.jsx)(tK.B, { playlist: e.data.playlist, customDescription: e.data.description, contentLinesCount: 4 }),
                                          },
                                          e.data.playlist.key,
                                      ),
                                  ),
                    });
                },
                sH = (0, r.forwardRef)((e, t) => (0, s.jsx)(sF, { forwardRef: t, ...e }));
            var s$ = i(49407),
                sG = i(82457),
                sX = i(76843);
            let sQ = (e) => {
                    let { items: t, playlistId: i, playlistUuid: a, from: r, utmLink: n } = e;
                    return t.slice(0, 8).map((e, c) => {
                        let d,
                            { objectPosX: m, objectPosY: _ } = (0, e_.$)({ index: c, count: t.length }),
                            u =
                                ((d = e.id),
                                {
                                    contextData: { type: v.K.Playlist, meta: { id: i, uuid: a }, from: r, utmLink: n, completeEntitesDataByLoadedMeta: !0 },
                                    queueParams: { index: c, entityId: d },
                                    loadContextMeta: !0,
                                    entitiesData: t.map((e) => (0, sG.l)(e.id, e.albumId ? String(e.albumId) : void 0)),
                                });
                        return (0, s.jsx)(
                            o.B,
                            {
                                objectType: l.DomainObjectType.Track,
                                objectId: e.id,
                                objectPosX: m,
                                objectPosY: _,
                                children: e.isTrackNonMusic
                                    ? (0, s.jsx)(sX.K, { track: e, playContextParams: u, withPodcastName: !0, withTimeLeftText: !1 })
                                    : (0, s.jsx)(eN.K, { track: e, playContextParams: u }),
                            },
                            e.id,
                        );
                    });
                },
                sZ = { src: '/_next/static/media/heart.638cad77.webp' };
            var sq = i(64621),
                sJ = i.n(sq);
            let s0 = (0, c.PA)(() => {
                var e, t;
                let { vibe: i, freeAccess: a, experiments: l } = (0, L.g)(),
                    { screen: o, block: n } = (0, ic.j)(),
                    c = null == o ? void 0 : o.pageIdForFrom,
                    { blockIdForFrom: _ } = null != n ? n : {},
                    u = (0, y.Z)(iv.Z.main.href),
                    { formatMessage: p } = (0, d.A)(),
                    v = p({ id: 'vibe-actions.play-vibe' }),
                    C = !l.checkExperiment(eu.z.WebNextProductWithoutRecommendation, 'on'),
                    { isPlaying: x, togglePlay: A } = (0, tb.B)({
                        seeds: null != (t = null == (e = i.meta) ? void 0 : e.seeds) ? t : [],
                        pageIdForFrom: c,
                        blockIdForFrom: _,
                    });
                (0, r.useEffect)(
                    () => () => {
                        i.reset();
                    },
                    [i],
                );
                let j = (0, r.useCallback)(() => {
                        a.isVibeStartRestricted || (x || A(), u());
                    }, [a.isVibeStartRestricted, x, u, A]),
                    T = (0, r.useCallback)(
                        () =>
                            (0, s.jsx)(aI.t, {
                                withRipple: !0,
                                radius: 'xxxl',
                                size: 'l',
                                color: 'primary',
                                className: sJ().myWaveButton,
                                'aria-label': v,
                                onClick: j,
                                'data-test-id': h.e8.landing.COLLECTION_PLAYLIST_WITH_LIKES_EMPTY_BLOCK_MY_VIBE_BUTTON,
                                children: (0, s.jsx)(b.t, {
                                    variant: 'span',
                                    size: 'm',
                                    children: (0, s.jsx)(b.t, { variant: 'span', size: 'm', weight: 'medium', className: sJ().myWaveButtonText, children: v }),
                                }),
                            }),
                        [v, j],
                    );
                return (
                    C && i.isNeededToLoad && (0, r.use)(i.getLastVibe()),
                    (0, s.jsxs)('div', {
                        className: sJ().root,
                        'data-test-id': h.e8.landing.COLLECTION_PLAYLIST_WITH_LIKES_EMPTY_BLOCK,
                        children: [
                            (0, s.jsx)(tv._, { src: sZ.src, className: sJ().image, 'data-test-id': h.e8.landing.COLLECTION_PLAYLIST_WITH_LIKES_EMPTY_BLOCK_IMAGE }),
                            (0, s.jsx)(eC.t, {
                                variant: 'h3',
                                size: 'xs',
                                className: sJ().header,
                                'data-test-id': h.e8.landing.COLLECTION_PLAYLIST_WITH_LIKES_EMPTY_BLOCK_TITLE,
                                children: (0, s.jsx)(m.A, { id: 'collection.empty-liked-tracks-title' }),
                            }),
                            (0, s.jsx)(b.t, {
                                variant: 'div',
                                size: 'l',
                                weight: 'normal',
                                className: sJ().text,
                                'data-test-id': h.e8.landing.COLLECTION_PLAYLIST_WITH_LIKES_EMPTY_BLOCK_TEXT,
                                children: (0, s.jsx)(m.A, { id: 'collection.empty-liked-tracks-text' }),
                            }),
                            C && (0, s.jsx)(tj.S, { isEnabled: a.isVibeStartRestricted, placement: 'top', textVariant: 'vibe', renderChildren: T }),
                        ],
                    })
                );
            });
            var s1 = i(51417),
                s8 = i.n(s1);
            let s2 = (0, c.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: o,
                            tracksContainerClassName: c,
                            headerClassName: _,
                            meta: p,
                            data: h,
                            type: C,
                            headingVariant: x,
                            className: A,
                            ...b
                        } = e,
                        { from: j, utmLink: T } = (0, I.f)({ contextId: null == h ? void 0 : h.playlist.id, contextType: v.K.Playlist }),
                        {
                            trailer: N,
                            settings: { isMobile: f },
                        } = (0, L.g)(),
                        S = (0, u.S)(),
                        { formatMessage: y } = (0, d.A)(),
                        g = (0, eK.i)({ playlistId: null == h ? void 0 : h.playlist.id }),
                        k = (null == h ? void 0 : h.totalItemsCount)
                            ? y({ id: 'entity-names.number-of-tracks' }, { counter: null == h ? void 0 : h.totalItemsCount })
                            : p.description,
                        R = [a.t.COLLECTION_PLAYLIST_WITH_LIKES, a.t.SMART_OPEN_PLAYLIST].includes(C),
                        E = p.coverStyle !== s$.z.NONE,
                        w = (0, r.useCallback)(() => {
                            (null == h ? void 0 : h.playlist.id) &&
                                (N.setUtmLink(T), N.openPlaylistTrailer(null == h ? void 0 : h.playlist.id), S({ to: l.AppScreen.TrailerScreen }));
                        }, [N, null == h ? void 0 : h.playlist.id, S, T]),
                        P = (0, r.useMemo)(() => {
                            if (null == h ? void 0 : h.withRewindTrailerButton)
                                return f
                                    ? (0, s.jsx)(sf.k, { className: s8().trailer, radius: 'round', size: 's', iconSize: 'xs', onClick: w })
                                    : (0, s.jsx)(sf.k, {
                                          size: 's',
                                          radius: 'xxxl',
                                          iconSize: 'xxs',
                                          className: s8().trailer,
                                          onClick: w,
                                          children: (0, s.jsx)(m.A, { id: 'entity-names.trailer' }),
                                      });
                        }, [null == h ? void 0 : h.withRewindTrailerButton, f, w]);
                    return (null == h ? void 0 : h.playlist.isFavouritePlaylist) &&
                        (null == h ? void 0 : h.totalItemsCount) === 0 &&
                        (null == h ? void 0 : h.canShowEmptyBlock)
                        ? (0, s.jsx)(s0, {})
                        : (0, s.jsx)(ez._, {
                              sourceContextData: g,
                              children: (0, s.jsx)(ef.$, {
                                  isShimmerActive: o,
                                  shimmer: (0, s.jsx)(eS.D, { variant: eI.X.PLAYLIST, isActive: o }),
                                  maxColumnsCount: ef.D.TWO,
                                  itemsCountPerColumn: 4,
                                  className: (0, n.$)(s8().root, A),
                                  isShimmerVisible: i,
                                  blockHeaderClassName: _,
                                  carouselClassName: c,
                                  blockHeaderTitle: p.title,
                                  blockHeaderCoverUrl: null == h ? void 0 : h.getCoverUri(p.coverStyle),
                                  blockHeaderDescription: k,
                                  viewAllActionLink: null == h ? void 0 : h.playlist.url,
                                  ref: t,
                                  blockHeaderHeadingVariant: x,
                                  additionalControl: P,
                                  withBlockHeaderDescription: R,
                                  withBlockHeaderCover: E,
                                  ...b,
                                  children:
                                      (null == h ? void 0 : h.items) &&
                                      sQ({ items: h.items, playlistId: h.playlist.id, playlistUuid: h.playlist.uuid, from: j, utmLink: T }),
                              }),
                          });
                }),
                s4 = (0, c.PA)(
                    (0, r.forwardRef)((e, t) => {
                        var i;
                        return (0, s.jsx)(o.B, {
                            objectType: l.DomainObjectType.Playlist,
                            objectId: null == (i = e.data) ? void 0 : i.playlist.id,
                            objectPosX: 1,
                            objectPosY: 1,
                            children: (0, s.jsx)(s2, { forwardRef: t, ...e }),
                        });
                    }),
                );
            var s3 = i(27980),
                s7 = i(6269),
                s5 = i.n(s7);
            let s6 = (0, c.PA)((e) => {
                    var t, i;
                    let {
                            forwardRef: a,
                            isShimmerVisible: l,
                            isShimmerActive: o,
                            tracksContainerClassName: n,
                            headerClassName: c,
                            meta: m,
                            data: _,
                            headingVariant: u,
                            className: p,
                            ...h
                        } = e,
                        { formatMessage: C } = (0, d.A)(),
                        { from: A, utmLink: b } = (0, I.f)({ contextId: null == _ ? void 0 : _.playlist.id, contextType: v.K.Playlist }),
                        j = (0, eK.i)({ playlistId: null == _ ? void 0 : _.playlist.id, filter: null == _ ? void 0 : _.filters.activeFilter }),
                        T = (0, e5.zb)((null == _ ? void 0 : _.filters.activeFilterIndex) || 0),
                        N = (0, r.useRef)(null),
                        f = (0, iI.M)(),
                        S = (null == _ ? void 0 : _.totalItemsCount) ? C({ id: 'entity-names.number-of-tracks' }, { counter: _.totalItemsCount }) : m.description,
                        y = (0, x.c)((e) => {
                            var t;
                            if (!T.onTabChange || e === T.value || !_) return;
                            (setTimeout(() => {
                                var t, i, a;
                                null == (a = N.current) || null == (i = a.children[e]) || null == (t = i.focus) || t.call(i);
                            }),
                                T.onTabChange(e));
                            let i = null == (t = _.filters.items) ? void 0 : t[e];
                            i && (_.handleFilterClick(i), f({ tabId: i.id, tabPos: e + 1 }));
                        });
                    if (((null == _ ? void 0 : _.playlistLoading.isNeededToLoad) && (0, r.use)(_.getPlaylist()), null == _ ? void 0 : _.shouldShowEmptyPlaylist))
                        return (0, s.jsx)(s0, {});
                    let g = o || !!(null == _ ? void 0 : _.isLoading),
                        L = l || !!(null == _ ? void 0 : _.isLoading) || !!(null == _ ? void 0 : _.isRejected),
                        k = _ && 0 === _.items.length,
                        R = !!(null == _ || null == (t = _.filters.items) ? void 0 : t.length),
                        E = !_ || (null == _ ? void 0 : _.isLoading) || (null == _ || null == (i = _.filters) ? void 0 : i.isShimmerVisible) || k || R,
                        w = (0, ew.L)(() => {
                            var e, t, i, a;
                            if (E)
                                return (0, s.jsx)(s3.A, {
                                    className: s5().filters,
                                    tabsState: T,
                                    handleFilterClick: y,
                                    ref: N,
                                    items: null != (a = null == _ || null == (e = _.filters) ? void 0 : e.items) ? a : void 0,
                                    isShimmerVisible: null == _ || null == (t = _.filters) ? void 0 : t.isShimmerVisible,
                                    isShimmerActive: null == _ || null == (i = _.filters) ? void 0 : i.isLoading,
                                    skipSearchCheck: !0,
                                    shimmerClassName: s5().shimmer,
                                });
                        });
                    return (0, s.jsx)(ez._, {
                        sourceContextData: j,
                        children: (0, s.jsx)(ef.$, {
                            isShimmerActive: g,
                            shimmer: (0, s.jsx)(eS.D, { variant: eI.X.PLAYLIST, isActive: g }),
                            maxColumnsCount: ef.D.TWO,
                            itemsCountPerColumn: 4,
                            className: p,
                            isShimmerVisible: l,
                            isColumnsShimmerVisible: L,
                            isHeaderWithoutControls: !0,
                            blockHeaderClassName: c,
                            carouselClassName: n,
                            blockHeaderTitle: m.title,
                            blockHeaderCoverUrl: m.coverUri,
                            blockHeaderDescription: S,
                            viewAllActionLink: null == _ ? void 0 : _.playlist.url,
                            ref: a,
                            blockHeaderHeadingVariant: u,
                            withBlockHeaderDescription: !0,
                            withBlockHeaderCover: m.coverStyle !== s$.z.NONE,
                            beforeCarousel: w,
                            ...h,
                            children:
                                (null == _ ? void 0 : _.items) && sQ({ items: _.items, playlistId: _.playlist.id, playlistUuid: _.playlist.uuid, from: A, utmLink: b }),
                        }),
                    });
                }),
                s9 = (0, r.forwardRef)((e, t) => (0, s.jsx)(s6, { forwardRef: t, ...e }));
            var re = i(23299),
                rt = i(47187),
                ri = i.n(rt);
            let ra = (e) => {
                let { promotion: t } = e,
                    i = (0, _.D)(),
                    a = (0, u.S)(),
                    { advDisclaimer: o } = t,
                    [c, d] = (0, r.useState)(!1),
                    p = (0, r.useCallback)(() => {
                        a({ to: l.AppScreen.Link });
                    }, [a]);
                return (0, s.jsxs)('div', {
                    className: (0, n.$)(ri().root, ri().card),
                    ref: i,
                    'data-test-id': h.e8.landing.EDITORIAL_PROMOTIONS_CARD,
                    children: [
                        (0, s.jsxs)('div', {
                            className: ri().meta,
                            children: [
                                (0, s.jsx)(E.N, {
                                    className: ri().titleLink,
                                    href: t.weblink,
                                    onClick: p,
                                    children: (0, s.jsx)(b.t, { variant: 'div', lineClamp: 1, type: 'entity', size: 's', weight: 'medium', children: t.title }),
                                }),
                                (0, s.jsx)(b.t, {
                                    className: ri().subtitle,
                                    variant: 'div',
                                    lineClamp: 1,
                                    type: 'entity',
                                    size: 's',
                                    weight: 'medium',
                                    children: t.subtitle,
                                }),
                            ],
                        }),
                        (0, s.jsxs)('div', {
                            className: ri().coverWrapper,
                            children: [
                                (0, s.jsx)(E.N, {
                                    className: ri().coverLink,
                                    href: t.weblink,
                                    onClick: p,
                                    'aria-hidden': !0,
                                    tabIndex: -1,
                                    children: (0, s.jsx)(A.t, {
                                        className: ri().cover,
                                        radius: 'm',
                                        withShadow: !0,
                                        children: (0, s.jsx)(tv._, {
                                            className: ri().image,
                                            src: t.imageUrl,
                                            alt: t.title,
                                            withAvatarReplace: !0,
                                            withAspectRatio: !0,
                                            size: 400,
                                            fit: 'cover',
                                        }),
                                    }),
                                }),
                                o &&
                                    (0, s.jsx)('div', {
                                        className: ri().advDisclaimer,
                                        children: (0, s.jsxs)(re.n, {
                                            placement: 'top-end',
                                            open: c,
                                            onOpenChange: d,
                                            offsetOptions: 8,
                                            transform: !1,
                                            children: [
                                                (0, s.jsxs)(aI.t, {
                                                    variant: 'text',
                                                    color: 'secondary',
                                                    withHover: !1,
                                                    withRipple: !1,
                                                    className: ri().advDisclaimerTrigger,
                                                    'data-test-id': h.e8.landing.EDITORIAL_PROMOTIONS_ADV_DISCLAIMER_TRIGGER_BUTTON,
                                                    children: [(0, s.jsx)(m.A, { id: 'ads.ad' }), (0, s.jsx)(ie.t, { variant: 'moreOutlined', size: 'xxxs' })],
                                                }),
                                                (0, s.jsx)(re.t, {
                                                    className: ri().advDisclaimerPopover,
                                                    children: (0, s.jsx)(b.t, {
                                                        className: ri().advDisclaimerText,
                                                        variant: 'p',
                                                        type: 'text',
                                                        size: 'xs',
                                                        weight: 'medium',
                                                        'data-test-id': h.e8.landing.EDITORIAL_PROMOTIONS_ADV_DISCLAIMER_TEXT,
                                                        children: o,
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
            var rs = i(59097),
                rr = i.n(rs),
                rl = i(34924),
                ro = i.n(rl);
            let rn = (e) => {
                    let { isActive: t, withHeadingShimmer: i } = e;
                    return (0, s.jsxs)('div', {
                        className: ro().root,
                        children: [
                            (0, s.jsx)(tL.W, { isActive: t, className: ro().cover, radius: 'l' }),
                            (0, s.jsxs)('div', {
                                className: ro().meta,
                                children: [
                                    i && (0, s.jsx)(tL.W, { isActive: t, className: ro().heading, radius: 's' }),
                                    (0, s.jsx)(tL.W, { isActive: t, className: ro().title, radius: 's' }),
                                    (0, s.jsx)(tL.W, { isActive: t, className: ro().subtitle, radius: 's' }),
                                ],
                            }),
                        ],
                    });
                },
                rc = (e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            data: c,
                            meta: d,
                            containerClassName: m,
                            headerClassName: _,
                            headingVariant: u,
                            className: p,
                            ...v
                        } = e,
                        C = (0, r.useId)(),
                        x = (0, r.useRef)(null),
                        A = (0, r.useMemo)(() => {
                            if (i) return Array.from({ length: 6 }, (e, t) => (0, s.jsx)(rn, { isActive: a, withHeadingShimmer: !0 }, t));
                            return null == c
                                ? void 0
                                : c.items.map((e, t) =>
                                      (0, s.jsx)(
                                          o.B,
                                          {
                                              objectType: l.DomainObjectType.Feature,
                                              objectId: e.featureId,
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, s.jsx)(ra, { promotion: e }),
                                          },
                                          e.featureId,
                                      ),
                                  );
                        }, [null == c ? void 0 : c.items, a, i]);
                    return (0, s.jsxs)('section', {
                        className: (0, n.$)(rr().root, p),
                        ref: t,
                        ...(0, M.OZ)(v),
                        'data-test-id': h.e8.landing.EDITORIAL_PROMOTIONS,
                        children: [
                            (0, s.jsx)(V.T, {
                                className: _,
                                labeledForId: C,
                                title: d.title,
                                controls: (0, s.jsx)(U.X, { className: rr().controls, carouselRef: x }),
                                headingVariant: u,
                            }),
                            (0, s.jsx)(B.F, { className: m, ref: x, itemClassName: (0, n.$)(rr().item, rr().important), 'aria-labelledby': C, children: A }),
                        ],
                    });
                },
                rd = (0, r.forwardRef)((e, t) => (0, s.jsx)(rc, { forwardRef: t, ...e }));
            var rm = i(43622),
                r_ = i(37383),
                ru = i(60628),
                rp = i(46640),
                rh = i(90233),
                rv = i(23311),
                rC = i(27344),
                rx = i(28198),
                rA = i.n(rx);
            let rb = (e) => {
                    let { content: t, onAwake: i } = e,
                        a = (0, u.S)(),
                        { formatMessage: r } = (0, d.A)(),
                        o = (0, x.c)(() => {
                            (a({ to: l.AppScreen.LumenAwakeningScreen }), i());
                        });
                    return (0, s.jsx)('button', {
                        type: 'button',
                        className: (0, n.$)(rA().root, rA().root_clickable),
                        'aria-label': r({ id: 'interface-actions.awake-lumen' }),
                        onClick: o,
                        'data-test-id': h.e8.landing.Q2V_AWAKE_LUMEN_BUTTON,
                        children: t,
                    });
                },
                rj = (0, c.PA)((e) => {
                    let { isLoading: t, onRefetch: i, onSendFeedbacks: a, onStartLoading: c } = e,
                        m = (0, r.useRef)(!1),
                        { lumen: _, search: u } = (0, L.g)(),
                        { awakeLumenModal: p, requestAwakeLumenModal: v } = (0, rh.z)(),
                        C = (0, rp.D)(),
                        { formatMessage: A } = (0, d.A)(),
                        b = _.isEnabled && !_.isAwakened,
                        j = _.isEnabled && _.isAwakened,
                        T = (0, x.c)(() => {
                            v(() => void 0);
                        }),
                        N = (0, x.c)(async () => {
                            if (!t && !m.current && u.hasQ2vSuggestionFeedbacks()) {
                                ((m.current = !0), C({ actionType: l.ActionType.Refresh, userInteractionType: l.UserInteractionType.Tap }), c());
                                try {
                                    (await a(), i());
                                } finally {
                                    m.current = !1;
                                }
                            }
                        }),
                        I = (0, s.jsxs)(s.Fragment, {
                            children: [
                                (0, s.jsx)(rv.e, { className: rA().haze }),
                                (0, s.jsx)(rC.N, { className: rA().image, blurredClassName: rA().imageBlurred, fit: 'cover' }),
                            ],
                        }),
                        f = (0, ew.L)(() =>
                            b
                                ? (0, s.jsx)(o.B, {
                                      objectType: l.DomainObjectType.LumenUnawakened,
                                      objectId: '',
                                      objectPosX: 1,
                                      objectPosY: 1,
                                      children: (0, s.jsx)(rb, { content: I, onAwake: T }),
                                  })
                                : j
                                  ? (0, s.jsx)('button', {
                                        type: 'button',
                                        className: (0, n.$)(rA().root, rA().root_clickable),
                                        disabled: t,
                                        'aria-label': A({ id: 'interface-actions.reload-part-page' }),
                                        onClick: N,
                                        'data-test-id': h.e8.landing.Q2V_REFETCH_SUGGESTIONS_BUTTON,
                                        children: I,
                                    })
                                  : (0, s.jsx)('div', { className: rA().root, 'aria-hidden': !0, children: I }),
                        );
                    return (0, s.jsxs)(s.Fragment, { children: [p, f] });
                });
            var rT = i(50735),
                rN = i(73900),
                rI = i.n(rN);
            let rf = (e) => {
                let { handleFeedBack: t, onSelect: i, position: a, query: r, suggestionsRequestId: o } = e,
                    n = (0, rp.D)(),
                    c = (0, x.c)((e) => {
                        e && t({ type: rT.L.VIEW, query: r, suggestionsRequestId: o, position: a });
                    }),
                    d = (0, _.D)({ onVisibilityChange: c }),
                    m = (0, x.c)(() => {
                        (n({ actionType: l.ActionType.SearchItemSelected, userInteractionType: l.UserInteractionType.Tap }),
                            t({ type: rT.L.CLICK, query: r, suggestionsRequestId: o, position: a }),
                            null == i || i(r));
                    });
                return (0, s.jsx)('button', {
                    ref: d,
                    className: rI().root,
                    'data-test-id': h.e8.landing.Q2V_SUGGESTION_BUTTON,
                    type: 'button',
                    onClick: m,
                    children: (0, s.jsx)(b.t, { className: rI().text, size: 'm', weight: 'medium', variant: 'span', type: 'text', lineClamp: 2, children: r }),
                });
            };
            var rS = i(53409),
                ry = i.n(rS);
            let rg = (0, c.PA)((e) => {
                    let {
                            forwardRef: t,
                            data: i,
                            className: a,
                            containerClassName: c,
                            isShimmerVisible: m,
                            isShimmerActive: _,
                            setIsNeededToLoad: u,
                            onRefetch: p,
                            ...h
                        } = e,
                        { formatMessage: v } = (0, d.A)(),
                        C = (0, r_.s)(),
                        x = (0, ru.u)(),
                        {
                            lumen: A,
                            search: j,
                            settings: { isMobile: T },
                        } = (0, L.g)(),
                        N = (0, r.useRef)(null),
                        { shouldBackwardButtonBeDisabled: I, shouldForwardButtonBeDisabled: f, shouldHideControls: S } = (0, aN.Y)(N),
                        { state: y, handleDebouncedToggle: g } = (0, rm.F)({ delay: 1500, throttleTimeout: 0 });
                    ((0, r.useEffect)(() => {
                        m && _ && g();
                    }, [_, m, g]),
                        (0, r.useEffect)(
                            () => () => {
                                j.sendQ2vSuggestionFeedbacks();
                            },
                            [null == i ? void 0 : i.suggestionsRequestId, j],
                        ));
                    let k = _ || y,
                        R = (0, ew.L)(() => {
                            if (k) {
                                let e = A.isEnabled ? v({ id: 'search.q2v-suggestions-loading' }) : v({ id: 'search.q2v-suggestions-loading-without-lumen' });
                                return (0, s.jsx)(b.t, { className: ry().loadingText, size: 'm', weight: 'medium', variant: 'span', type: 'text', children: e });
                            }
                            return (0, s.jsxs)('div', {
                                className: (0, n.$)(ry().carouselWithArrows, {
                                    [ry().carouselWithArrows_arrowLeft_hidden]: I,
                                    [ry().carouselWithArrows_arrowRight_hidden]: f,
                                    [ry().carouselWithArrows_arrow_hidden]: S,
                                }),
                                children: [
                                    (0, s.jsx)(B.F, {
                                        ref: N,
                                        className: ry().carousel,
                                        itemClassName: ry().item,
                                        children:
                                            null == i
                                                ? void 0
                                                : i.items.map((e, t) => {
                                                      let { query: a } = e;
                                                      return (0, s.jsx)(
                                                          o.B,
                                                          {
                                                              objectType: l.DomainObjectType.SearchItem,
                                                              objectId: a,
                                                              objectPosX: t + 1,
                                                              objectPosY: 1,
                                                              children: (0, s.jsx)(rf, {
                                                                  query: a,
                                                                  position: t,
                                                                  suggestionsRequestId: i.suggestionsRequestId,
                                                                  handleFeedBack: j.addQ2vSuggestionFeedback,
                                                                  onSelect: null != x ? x : void 0,
                                                              }),
                                                          },
                                                          a,
                                                      );
                                                  }),
                                    }),
                                    !T && (0, s.jsx)(U.X, { className: ry().controls, carouselRef: N }),
                                ],
                            });
                        });
                    return (0, s.jsxs)('div', {
                        ref: t,
                        className: (0, n.$)(ry().root, c, a),
                        style: C,
                        ...(0, M.OZ)(h),
                        children: [
                            (0, s.jsx)(o.B, {
                                objectType: l.DomainObjectType.Lumen,
                                objectId: '',
                                objectPosX: 1,
                                objectPosY: 1,
                                children: (0, s.jsx)(rj, {
                                    isLoading: k,
                                    onRefetch: null != p ? p : u,
                                    onSendFeedbacks: j.sendQ2vSuggestionFeedbacks,
                                    onStartLoading: g,
                                }),
                            }),
                            R,
                        ],
                    });
                }),
                rL = (0, r.forwardRef)((e, t) => (0, s.jsx)(rg, { forwardRef: t, ...e })),
                rk = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        containerClassName: r,
                        headerClassName: n,
                        meta: c,
                        data: d,
                        headingVariant: m,
                        className: _,
                        ...u
                    } = e;
                    return (0, s.jsx)(e0.O, {
                        className: _,
                        ...u,
                        isShimmerVisible: i,
                        isShimmerActive: a,
                        headerClassName: n,
                        containerClassName: r,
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
                                          case e7._.ALBUM_ITEM:
                                              return (0, s.jsx)(
                                                  o.B,
                                                  {
                                                      objectType: l.DomainObjectType.Album,
                                                      objectId: String(e.data.id),
                                                      objectPosX: t + 1,
                                                      objectPosY: 1,
                                                      children: (0, s.jsx)(eP.a, { withLikesCount: !0, album: e.data, contentLinesCount: 3 }),
                                                  },
                                                  e.data.id,
                                              );
                                          case e7._.ARTIST_ITEM:
                                              return (0, s.jsx)(
                                                  o.B,
                                                  {
                                                      objectType: l.DomainObjectType.Artist,
                                                      objectId: e.data.id,
                                                      objectPosX: t + 1,
                                                      objectPosY: 1,
                                                      children: (0, s.jsx)(tc.a, { artist: e.data, contentLinesCount: 3 }, e.data.id),
                                                  },
                                                  e.data.id,
                                              );
                                          case e7._.PLAYLIST_ITEM:
                                              return (0, s.jsx)(
                                                  o.B,
                                                  {
                                                      objectType: l.DomainObjectType.Playlist,
                                                      objectId: e.data.id,
                                                      objectPosX: t + 1,
                                                      objectPosY: 1,
                                                      children: (0, s.jsx)(tK.B, { playlist: e.data, contentLinesCount: 3 }, e.data.id),
                                                  },
                                                  e.data.id,
                                              );
                                      }
                                  }),
                    });
                },
                rR = (0, r.forwardRef)((e, t) => (0, s.jsx)(rk, { forwardRef: t, ...e }));
            var rE = i(31266),
                rw = i(46811),
                rP = i(27639),
                rO = i(91289),
                rD = i(4196),
                rM = i(58378),
                rB = i(39631),
                rV = i(38501),
                rU = i(28119),
                rW = i(91198),
                rz = i(39585),
                rK = i(67665),
                rY = i(75034),
                rF = i.n(rY);
            let rH = (e) => {
                let { isActive: t, className: i, ariaLabel: a } = e;
                return (0, s.jsxs)('div', {
                    'aria-label': a,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    className: (0, n.$)(rF().root, i),
                    children: [
                        (0, s.jsxs)('div', {
                            className: rF().infoContainer,
                            children: [
                                (0, s.jsx)(tL.W, { isActive: t, className: rF().cover, radius: 's' }),
                                (0, s.jsx)('div', { className: rF().textContainer, children: (0, s.jsx)(tL.W, { isActive: t, className: rF().title, radius: 'l' }) }),
                            ],
                        }),
                        (0, s.jsx)(tL.W, { isActive: t, className: rF().action, radius: 'l' }),
                    ],
                });
            };
            var r$ = i(94607),
                rG = i.n(r$);
            let rX = (0, c.PA)((e) => {
                    let {
                            forwardRef: t,
                            isShimmerActive: i,
                            isShimmerVisible: a,
                            data: c,
                            meta: _,
                            isLoaded: u,
                            headerClassName: p,
                            setIsNeededToLoad: v,
                            tracksContainerClassName: C,
                            className: x,
                            ...A
                        } = e,
                        j = (0, rB._)(),
                        { formatMessage: T } = (0, d.A)(),
                        {
                            search: { history: N },
                        } = (0, L.g)(),
                        I = (0, rV.d)(),
                        f = !(null == c ? void 0 : c.items.length) && u,
                        S = (0, rU.f)(),
                        { awakeLumenModal: y, requestAwakeLumenModal: g } = (0, rh.z)();
                    return ((0, r.useLayoutEffect)(
                        () => (
                            N.shouldUpdateHistory && (v(), N.setShouldUpdateHistory(!1)),
                            () => {
                                (N.hasCleared && v(), N.reset());
                            }
                        ),
                        [N, v],
                    ),
                    f || N.hasCleared)
                        ? (0, s.jsx)('div', {
                              ref: t,
                              className: (0, n.$)(rG().root, rG().fallback),
                              ...(0, M.OZ)(A),
                              'data-test-id': h.e8.landing.SEARCH_HISTORY_EMPTY,
                              children: (0, s.jsx)(b.t, {
                                  variant: 'span',
                                  type: 'text',
                                  size: 'l',
                                  weight: 'normal',
                                  children: (0, s.jsx)(m.A, { id: 'search.recent-requests-fallback' }),
                              }),
                          })
                        : (0, s.jsxs)('div', {
                              ref: t,
                              className: rG().root,
                              ...(0, M.OZ)(A),
                              'data-test-id': h.e8.landing.SEARCH_HISTORY,
                              children: [
                                  y,
                                  (0, s.jsx)(ef.$, {
                                      className: x,
                                      shimmer: (0, s.jsx)(rH, { isActive: i }),
                                      isShimmerActive: i,
                                      isShimmerVisible: a,
                                      itemsCountPerColumn: 5,
                                      maxColumnsCount: ef.D.TWO,
                                      blockHeaderClassName: p,
                                      carouselClassName: (0, n.$)(C, rG().content),
                                      blockHeaderTitle: _.title,
                                      blockHeaderDescription: _.description,
                                      viewAllActionLink: _.viewAllActionLink,
                                      children:
                                          null == c
                                              ? void 0
                                              : c.items.map((e, t) => {
                                                    var i, a;
                                                    let { objectPosX: r, objectPosY: n } = (0, e_.$)({
                                                        index: t,
                                                        count: c.items.length,
                                                        itemsCountPerColumn: 5,
                                                        showedItemsCountInBlock: 10,
                                                    });
                                                    switch (e.type) {
                                                        case e7._.NON_MUSIC_ALBUM_ITEM:
                                                        case e7._.ALBUM_ITEM:
                                                            return (0, s.jsx)(
                                                                o.B,
                                                                {
                                                                    objectType: l.DomainObjectType.Album,
                                                                    objectId: String(e.data.id),
                                                                    objectPosX: r,
                                                                    objectPosY: n,
                                                                    children: (0, s.jsx)(rw.M, { album: e.data }),
                                                                },
                                                                e.data.getKey(t),
                                                            );
                                                        case e7._.ARTIST_ITEM:
                                                            return (0, s.jsx)(
                                                                o.B,
                                                                {
                                                                    objectType: l.DomainObjectType.Artist,
                                                                    objectId: e.data.id,
                                                                    objectPosX: r,
                                                                    objectPosY: n,
                                                                    children: (0, s.jsx)(rP.c, { description: T({ id: 'entity-names.singer' }), artist: e.data }),
                                                                },
                                                                e.data.getKey(t),
                                                            );
                                                        case e7._.TRACK_ITEM:
                                                            return (0, s.jsx)(
                                                                o.B,
                                                                {
                                                                    objectType: l.DomainObjectType.Track,
                                                                    objectId: e.data.id,
                                                                    objectPosX: r,
                                                                    objectPosY: n,
                                                                    children: (0, s.jsx)(rM.c, { track: e.data }),
                                                                },
                                                                e.data.getKey(t),
                                                            );
                                                        case e7._.LIKED_PLAYLIST_ITEM:
                                                            return (0, s.jsx)(
                                                                o.B,
                                                                {
                                                                    objectType: l.DomainObjectType.Playlist,
                                                                    objectId: e.data.id,
                                                                    objectPosX: r,
                                                                    objectPosY: n,
                                                                    children: (0, s.jsx)(rD.v, { playlist: e.data }),
                                                                },
                                                                e.data.getKey(t),
                                                            );
                                                        case e7._.WAVE_ITEM:
                                                            return (0, s.jsx)(
                                                                o.B,
                                                                {
                                                                    objectType: l.DomainObjectType.Wave,
                                                                    objectId: null != (i = e.data.vibe.seeds[0]) ? i : '',
                                                                    objectPosX: r,
                                                                    objectPosY: n,
                                                                    children: (0, s.jsx)(rK.H, {
                                                                        vibe: e.data.vibe,
                                                                        controls: j(e.data.vibe),
                                                                        cover: e.data.cover,
                                                                        description: e.data.vibe.getDescription(T({ id: 'entity-names.my-vibe' })),
                                                                    }),
                                                                },
                                                                e.data.vibe.getKey(t),
                                                            );
                                                        case e7._.WAVE_AGENT_ITEM:
                                                            return (0, s.jsx)(
                                                                o.B,
                                                                {
                                                                    objectType: l.DomainObjectType.Wave,
                                                                    objectId: null != (a = e.data.seeds[0]) ? a : '',
                                                                    objectPosX: r,
                                                                    objectPosY: n,
                                                                    children: (0, s.jsx)(rK.H, {
                                                                        vibe: e.data,
                                                                        controls: j(e.data),
                                                                        description: e.data.getDescription(T({ id: 'entity-names.my-vibe' })),
                                                                        agentVariant: rW.h.SMALL,
                                                                    }),
                                                                },
                                                                e.data.getKey(t),
                                                            );
                                                        case e7._.CLIP_ITEM:
                                                            if (!I) return null;
                                                            return (0, s.jsx)(rO.N, { clip: e.data }, e.data.clipId);
                                                        case e7._.QUERY_TO_VIBE_ITEM:
                                                            return (
                                                                S &&
                                                                (0, s.jsx)(
                                                                    rE.F,
                                                                    {
                                                                        blockId: l.EntityTypes.Q2vWave,
                                                                        blockType: l.EntityTypes.Q2vWave,
                                                                        blockPosX: 1,
                                                                        blockPosY: 1,
                                                                        objectsCount: 1,
                                                                        children: (0, s.jsx)(o.B, {
                                                                            objectPosX: 1,
                                                                            objectPosY: 1,
                                                                            objectType: l.DomainObjectType.Wave,
                                                                            objectId: e.data.stationId,
                                                                            children: (0, s.jsx)(rz.K, { requestAwakeLumenModal: g, vibe: e.data, controls: j(e.data) }),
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
                                      (0, s.jsx)(aI.t, {
                                          onClick: N.clear,
                                          className: rG().button,
                                          radius: 'xxxl',
                                          variant: 'default',
                                          size: 'default',
                                          'data-test-id': h.e8.landing.SEARCH_HISTORY_CLEAR_BUTTON,
                                          children: (0, s.jsx)(m.A, { id: 'search.clear-history' }),
                                      }),
                              ],
                          });
                }),
                rQ = (0, r.forwardRef)((e, t) => (0, s.jsx)(rX, { forwardRef: t, ...e }));
            var rZ = i(8655),
                rq = i(74791),
                rJ = i.n(rq);
            let r0 = (0, c.PA)((e) => {
                    var t, i, a, l, o, n, c, d, _;
                    let { containerClassName: u, meta: p, data: v, forwardRef: C, headingVariant: x = 'h2', ...A } = e,
                        j = (0, y.Z)(null != (_ = null == v ? void 0 : v.weblink) ? _ : ''),
                        { theme: T } = (0, iw.W)(),
                        N = null == v ? void 0 : v.advDisclaimer,
                        [I, f] = (0, r.useState)(!1),
                        S =
                            T === rZ.S.Light
                                ? null == v || null == (t = v.lightTheme)
                                    ? void 0
                                    : t.imageUrl
                                : null == v || null == (i = v.darkTheme)
                                  ? void 0
                                  : i.imageUrl,
                        g = (0, r.useMemo)(() => {
                            var e, t;
                            return {
                                '--text-color':
                                    T === rZ.S.Light
                                        ? null == v || null == (e = v.lightTheme)
                                            ? void 0
                                            : e.textColor
                                        : null == v || null == (t = v.darkTheme)
                                          ? void 0
                                          : t.textColor,
                            };
                        }, [T, null == v || null == (a = v.darkTheme) ? void 0 : a.textColor, null == v || null == (l = v.lightTheme) ? void 0 : l.textColor]),
                        L = (0, r.useMemo)(() => {
                            var e, t, i, a;
                            return {
                                '--button-color':
                                    T === rZ.S.Light
                                        ? null == v || null == (e = v.lightTheme)
                                            ? void 0
                                            : e.buttonColor
                                        : null == v || null == (t = v.darkTheme)
                                          ? void 0
                                          : t.buttonColor,
                                '--button-text-color':
                                    T === rZ.S.Light
                                        ? null == v || null == (i = v.lightTheme)
                                            ? void 0
                                            : i.buttonTextColor
                                        : null == v || null == (a = v.darkTheme)
                                          ? void 0
                                          : a.buttonTextColor,
                            };
                        }, [
                            T,
                            null == v || null == (o = v.darkTheme) ? void 0 : o.buttonColor,
                            null == v || null == (n = v.lightTheme) ? void 0 : n.buttonColor,
                            null == v || null == (c = v.darkTheme) ? void 0 : c.buttonTextColor,
                            null == v || null == (d = v.lightTheme) ? void 0 : d.buttonTextColor,
                        ]);
                    return (0, s.jsx)('section', {
                        ref: C,
                        title: p.title,
                        className: u,
                        ...(0, M.OZ)(A),
                        children: (0, s.jsxs)('div', {
                            className: rJ().root,
                            children: [
                                (0, s.jsxs)('div', {
                                    className: rJ().actions,
                                    children: [
                                        (0, s.jsxs)('div', {
                                            className: rJ().textContainer,
                                            children: [
                                                !!(null == v ? void 0 : v.title) &&
                                                    (0, s.jsx)(eC.t, {
                                                        weight: 'black',
                                                        size: 'xl',
                                                        className: rJ().textColor,
                                                        lineClamp: 2,
                                                        variant: x,
                                                        style: g,
                                                        children: null == v ? void 0 : v.title,
                                                    }),
                                                !!(null == v ? void 0 : v.subtitle) &&
                                                    (0, s.jsx)(b.t, {
                                                        className: rJ().textColor,
                                                        variant: 'span',
                                                        type: 'text',
                                                        size: 'l',
                                                        weight: 'medium',
                                                        lineClamp: 2,
                                                        style: g,
                                                        children: null == v ? void 0 : v.subtitle,
                                                    }),
                                            ],
                                        }),
                                        !!(null == v ? void 0 : v.weblink) &&
                                            !!(null == v ? void 0 : v.buttonTitle) &&
                                            (0, s.jsx)(aI.t, {
                                                color: 'primary',
                                                radius: 'xxxl',
                                                className: rJ().button,
                                                role: 'link',
                                                onClick: j,
                                                style: L,
                                                children: (0, s.jsx)(b.t, {
                                                    variant: 'span',
                                                    type: 'controls',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    children: null == v ? void 0 : v.buttonTitle,
                                                }),
                                            }),
                                    ],
                                }),
                                (0, s.jsx)('div', {
                                    className: rJ().imageContainer,
                                    children: (0, s.jsx)(tv._, {
                                        src: S || (null == v ? void 0 : v.imageUrl),
                                        withAvatarReplace: !0,
                                        fit: 'cover',
                                        size: 300,
                                        withFallback: !1,
                                        className: rJ().image,
                                        withLoadingIndicator: !1,
                                    }),
                                }),
                                N &&
                                    (0, s.jsx)('div', {
                                        className: rJ().advDisclaimer,
                                        children: (0, s.jsxs)(re.n, {
                                            placement: 'top-end',
                                            open: I,
                                            onOpenChange: f,
                                            offsetOptions: 8,
                                            transform: !1,
                                            children: [
                                                (0, s.jsxs)(aI.t, {
                                                    variant: 'text',
                                                    color: 'secondary',
                                                    withHover: !1,
                                                    withRipple: !1,
                                                    className: rJ().advDisclaimerTrigger,
                                                    'data-test-id': h.e8.landing.SPECIAL_ADV_DISCLAIMER_TRIGGER_BUTTON,
                                                    children: [(0, s.jsx)(m.A, { id: 'ads.ad' }), (0, s.jsx)(ie.t, { variant: 'moreOutlined', size: 'xxxs' })],
                                                }),
                                                (0, s.jsx)(re.t, {
                                                    className: rJ().advDisclaimerPopover,
                                                    children: (0, s.jsx)(b.t, {
                                                        className: rJ().advDisclaimerText,
                                                        variant: 'p',
                                                        type: 'text',
                                                        size: 'xs',
                                                        weight: 'medium',
                                                        'data-test-id': h.e8.landing.SPECIAL_ADV_DISCLAIMER_TEXT,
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
                r1 = (0, r.forwardRef)((e, t) => (0, s.jsx)(r0, { forwardRef: t, ...e }));
            var r8 = i(76723),
                r2 = i.n(r8);
            let r4 = (e) => {
                    let {
                            forwardRef: t,
                            isShimmerVisible: i,
                            isShimmerActive: a,
                            containerClassName: l,
                            headerClassName: o,
                            meta: c,
                            data: d,
                            headingVariant: m,
                            className: _,
                            ...u
                        } = e,
                        p = (0, r.useId)(),
                        h = (0, e5.zb)(0),
                        v = (0, r.useRef)(null),
                        C = (0, r.useId)(),
                        x = (0, r.useMemo)(
                            () =>
                                i
                                    ? (0, s.jsx)(aP, {
                                          isActive: a,
                                          ref: v,
                                          containerClassName: l,
                                          ariaLabelledBy: ''.concat(p, ' ').concat(p, '-description'),
                                          length: 9,
                                      })
                                    : null == d
                                      ? void 0
                                      : d.items.map((e) =>
                                            (0, s.jsx)(
                                                e5.Kp,
                                                {
                                                    name: e.tab.id,
                                                    value: h.value,
                                                    elementId: C,
                                                    children: (0, s.jsx)(aw, {
                                                        ref: v,
                                                        containerClassName: l,
                                                        ariaLabelledBy: ''.concat(p, ' ').concat(p, '-description'),
                                                        items: e.data,
                                                    }),
                                                },
                                                e.tab.id,
                                            ),
                                        ),
                            [null == d ? void 0 : d.items, i, a, l, p, h.value, C],
                        );
                    return (0, s.jsxs)('section', {
                        className: (0, n.$)(r2().root, _),
                        ref: t,
                        ...(0, M.OZ)(u),
                        children: [
                            (0, s.jsx)(V.T, {
                                className: (0, n.$)(o, r2().header, r2().important),
                                title: c.title,
                                description: c.description,
                                labeledForId: p,
                                viewAllActionLink: c.viewAllActionLink,
                                controls: (0, s.jsx)(U.X, { className: r2().controls, carouselRef: v }),
                                headingVariant: m,
                                withDescription: !!c.description,
                            }),
                            (0, s.jsx)(te.wI, {
                                isShimmerVisible: i,
                                className: (0, n.$)(l, r2().tabCarousel, r2().important),
                                elementId: C,
                                shimmer: (0, s.jsx)(te.zr, { isActive: a, className: (0, n.$)(l, r2().tabCarousel, r2().important), shimmerClassName: r2().tabShimmer }),
                                'aria-labelledby': p,
                                ...h,
                                children:
                                    null == d
                                        ? void 0
                                        : d.items.map((e) => {
                                              let { tab: t } = e;
                                              return (0, s.jsx)(
                                                  e9.o,
                                                  { className: (0, n.$)(r2().tab, r2().important), value: t.id, 'aria-label': t.title, title: t.title },
                                                  t.id,
                                              );
                                          }),
                            }),
                            x,
                        ],
                    });
                },
                r3 = (0, r.forwardRef)((e, t) => (0, s.jsx)(r4, { forwardRef: t, ...e }));
            var r7 = i(29585),
                r5 = i.n(r7);
            let r6 = (e) => {
                    var t;
                    let {
                            forwardRef: i,
                            isShimmerVisible: a,
                            isShimmerActive: c,
                            containerClassName: d,
                            headerClassName: m,
                            meta: _,
                            data: u,
                            headingVariant: p,
                            className: h,
                            ...v
                        } = e,
                        C = (0, r.useId)(),
                        x = (0, e5.zb)(0),
                        A = (0, r.useRef)(null),
                        b = (0, r.useId)(),
                        j = (0, r.useMemo)(
                            () =>
                                a
                                    ? (0, s.jsx)(B.F, {
                                          ref: A,
                                          itemClassName: (0, n.$)(r5().item, r5().important),
                                          className: d,
                                          'aria-labelledby': ''.concat(C, ' ').concat(C, '-description'),
                                          children: (0, e6.k)({ isActive: c, centered: !0 }),
                                      })
                                    : null == u
                                      ? void 0
                                      : u.items.map((e) => {
                                            var t;
                                            return (0, s.jsx)(
                                                e5.Kp,
                                                {
                                                    name: e.tab.id,
                                                    value: x.value,
                                                    elementId: b,
                                                    children: (0, s.jsx)(B.F, {
                                                        ref: A,
                                                        itemClassName: (0, n.$)(r5().item, r5().important),
                                                        className: d,
                                                        'aria-labelledby': ''.concat(C, ' ').concat(C, '-description'),
                                                        children:
                                                            null == (t = e.data)
                                                                ? void 0
                                                                : t.map((e, t) =>
                                                                      (0, s.jsx)(
                                                                          o.B,
                                                                          {
                                                                              objectType: l.DomainObjectType.Wave,
                                                                              objectId: e.stationId,
                                                                              objectPosX: t + 1,
                                                                              objectPosY: 1,
                                                                              children: (0, s.jsx)(id.y, { vibe: e }),
                                                                          },
                                                                          e.stationId,
                                                                      ),
                                                                  ),
                                                    }),
                                                },
                                                e.tab.id,
                                            );
                                        }),
                            [null == u ? void 0 : u.items, a, c, d, C, x.value, b],
                        );
                    return (0, s.jsxs)('section', {
                        className: (0, n.$)(r5().root, h),
                        ref: i,
                        ...(0, M.OZ)(v),
                        children: [
                            (0, s.jsx)(V.T, {
                                className: (0, n.$)(m, r5().header, r5().important),
                                title: _.title,
                                description: _.description,
                                labeledForId: C,
                                viewAllActionLink: _.viewAllActionLink,
                                controls: (0, s.jsx)(U.X, { className: r5().controls, carouselRef: A }),
                                headingVariant: p,
                                withDescription: !!_.description,
                            }),
                            (0, s.jsx)(te.wI, {
                                isShimmerVisible: a,
                                className: (0, n.$)(d, r5().tabCarousel, r5().important),
                                elementId: b,
                                shimmer: (0, s.jsx)(te.zr, { isActive: c, className: (0, n.$)(d, r5().tabCarousel, r5().important), shimmerClassName: r5().tabShimmer }),
                                'aria-labelledby': C,
                                ...x,
                                children:
                                    null == u || null == (t = u.items)
                                        ? void 0
                                        : t.map((e) => {
                                              let { tab: t } = e;
                                              return (0, s.jsx)(
                                                  e9.o,
                                                  { className: (0, n.$)(r5().tab, r5().important), value: t.id, 'aria-label': t.title, title: t.title },
                                                  t.id,
                                              );
                                          }),
                            }),
                            j,
                        ],
                    });
                },
                r9 = (0, r.forwardRef)((e, t) => (0, s.jsx)(r6, { forwardRef: t, ...e }));
            var le = i(60978),
                lt = i(4063),
                li = i.n(lt),
                la = i(64310),
                ls = i(1173),
                lr = i.n(ls);
            let ll = (0, c.PA)(() => {
                    let {
                        settings: { isMobile: e },
                    } = (0, L.g)();
                    return (0, s.jsxs)(s.Fragment, {
                        children: [
                            (0, s.jsx)(la.n, { isActive: !0, className: lr().titleShimmer, textClassName: lr().titleTextShimmer }),
                            (0, s.jsx)(la.n, { isActive: !0, className: lr().descriptionShimmer, textClassName: lr().textShimmer }),
                            (0, s.jsx)(la.n, { isActive: !0, className: lr().descriptionShimmer, textClassName: lr().textShimmer }),
                            (0, s.jsx)(la.n, { isActive: !0, className: lr().descriptionShimmer, textClassName: lr().textShimmer }),
                            e &&
                                (0, s.jsxs)(s.Fragment, {
                                    children: [
                                        (0, s.jsx)(la.n, { isActive: !0, className: lr().descriptionShimmer, textClassName: lr().textShimmer }),
                                        (0, s.jsx)(la.n, { isActive: !0, className: lr().descriptionShimmer, textClassName: lr().textShimmer }),
                                    ],
                                }),
                        ],
                    });
                }),
                lo = Array.from({ length: 3 }, () => le.A.src),
                ln = (0, c.PA)((e) => {
                    let { forwardRef: t, isShimmerVisible: i, data: a, headingVariant: l = 'h2' } = e,
                        { formatMessage: o } = (0, d.A)(),
                        { wizard: n } = (0, L.g)(),
                        c = (0, r.useMemo)(
                            () =>
                                (0, s.jsx)('div', {
                                    className: li().images,
                                    'data-test-id': h.e8.landing.WIZARD_BLOCK_ARTISTS,
                                    children: lo.map((e, t) => {
                                        var i;
                                        let r = null == a || null == (i = a.artists[t]) ? void 0 : i.coverUri;
                                        return (0, s.jsx)(
                                            A.t,
                                            {
                                                className: li().paper,
                                                radius: 'round',
                                                children: (0, s.jsx)(tv._, {
                                                    className: li().image,
                                                    src: r || e,
                                                    fit: 'contain',
                                                    withAvatarReplace: !!r,
                                                    'aria-hidden': !0,
                                                    fallbackIconSize: 's',
                                                    'data-test-id': ''.concat(h.e8.landing.WIZARD_BLOCK_ARTIST_COVER, '_').concat(t),
                                                }),
                                            },
                                            t,
                                        );
                                    }),
                                }),
                            [null == a ? void 0 : a.artists],
                        ),
                        m = (0, r.useMemo)(
                            () =>
                                i
                                    ? (0, s.jsx)(ll, {})
                                    : (0, s.jsxs)(s.Fragment, {
                                          children: [
                                              (0, s.jsx)(eC.t, {
                                                  variant: l,
                                                  size: 'xs',
                                                  className: li().title,
                                                  'data-test-id': h.e8.landing.WIZARD_BLOCK_TITLE,
                                                  children: null == a ? void 0 : a.title,
                                              }),
                                              (null == a ? void 0 : a.description) &&
                                                  (0, s.jsx)(eC.t, {
                                                      variant: 'h3',
                                                      size: 'l',
                                                      className: li().description,
                                                      lineClamp: 5,
                                                      'data-test-id': h.e8.landing.WIZARD_BLOCK_TEXT,
                                                      children: a.description,
                                                  }),
                                          ],
                                      }),
                            [i, l, null == a ? void 0 : a.title, null == a ? void 0 : a.description],
                        );
                    return n.showInLandings
                        ? (0, s.jsxs)('section', {
                              className: li().root,
                              ref: t,
                              'data-test-id': h.e8.landing.WIZARD_BLOCK,
                              children: [
                                  c,
                                  m,
                                  (0, s.jsx)(aI.t, {
                                      className: li().button,
                                      icon: (0, s.jsx)(ie.t, { variant: 'link', size: 'xxs', className: li().buttonIcon }),
                                      color: 'secondary',
                                      size: 'm',
                                      iconPosition: 'right',
                                      radius: 'xxxl',
                                      onClick: n.acceptInvitation,
                                      disabled: !n.isAvailable,
                                      'data-test-id': h.e8.landing.WIZARD_BLOCK_BUTTON,
                                      children: o({ id: 'wizard.buttonText' }),
                                  }),
                              ],
                          })
                        : null;
                }),
                lc = (0, r.forwardRef)((e, t) => (0, s.jsx)(ln, { forwardRef: t, ...e })),
                ld = {
                    [a.t.COLLECTION_PLAYLIST_WITH_LIKES]: s4,
                    [a.t.COLLECTION_FAVOURITE_PLAYLIST]: s9,
                    [a.t.OPEN_PLAYLIST]: s4,
                    [a.t.SMART_OPEN_PLAYLIST]: s4,
                    [a.t.NON_MUSIC_OPEN_PLAYLIST]: s4,
                    [a.t.COLLECTION_ARTISTS]: tp,
                    [a.t.COLLECTION_ARTISTS_AND_TOP]: tp,
                    [a.t.PERSONAL_ARTISTS]: tp,
                    [a.t.NEW_STARS_ARTISTS]: tp,
                    [a.t.EDITORIAL_ARTISTS]: tp,
                    [a.t.META_TAG_POPULAR_ARTISTS]: tp,
                    [a.t.MICRO_GENRE_ARTISTS]: tp,
                    [a.t.MICRO_GENRE_TOP_ARTISTS]: tp,
                    [a.t.META_TAG_ARTISTS]: tp,
                    [a.t.SIMILAR_ARTISTS]: tp,
                    [a.t.NEW_RELEASES]: sO,
                    [a.t.EDITORIAL_NEW_RELEASES]: sO,
                    [a.t.NEW_PLAYLISTS]: aK.Q,
                    [a.t.EDITORIAL_COMPILATION]: aK.Q,
                    [a.t.RECOMMENDED_PLAYLISTS]: aK.Q,
                    [a.t.META_TAG_POPULAR_PLAYLISTS]: aK.Q,
                    [a.t.META_TAG_PLAYLISTS]: aK.Q,
                    [a.t.META_TAG_NEW_ALBUMS]: aK.Q,
                    [a.t.MICRO_GENRE_ALBUMS]: aK.Q,
                    [a.t.META_TAG_ALBUMS]: aK.Q,
                    [a.t.ARTIST_PLAYLISTS]: aK.Q,
                    [a.t.ARTIST_ALBUMS]: aK.Q,
                    [a.t.ARTIST_COMPILATIONS]: aK.Q,
                    [a.t.ARTIST_STUDIO_ALBUMS]: aK.Q,
                    [a.t.ARTIST_SIMILAR_ENTITIES]: aK.Q,
                    [a.t.COLLECTION_SIMILAR_ENTITIES]: aK.Q,
                    [a.t.PROMOTIONS]: rd,
                    [a.t.EDITORIAL_PROMOTIONS]: rd,
                    [a.t.NON_MUSIC_PROMOTIONS]: rd,
                    [a.t.Q2V_SUGGESTIONS]: rL,
                    [a.t.PERSONAL_PLAYLISTS]: sH,
                    [a.t.REWIND_PLAYLISTS]: sH,
                    [a.t.MICRO_GENRE_SIMILAR_WAVE]: aB,
                    [a.t.META_TAG_SIMILAR_WAVE]: aB,
                    [a.t.EDITORIAL_WAVES]: aB,
                    [a.t.META_TAG_WAVE]: aB,
                    [a.t.MICRO_GENRE_WAVE]: aB,
                    [a.t.EDITORIAL_WAVES_AGENT]: az,
                    [a.t.META_TAG_WAVE_AGENT]: az,
                    [a.t.MICRO_GENRE_WAVE_AGENT]: az,
                    [a.t.MICRO_GENRE_SIMILAR_WAVE_AGENT]: az,
                    [a.t.META_TAG_SIMILAR_WAVE_AGENT]: az,
                    [a.t.CONCERTS_PERSONAL]: i7,
                    [a.t.CONCERTS_TOP]: i7,
                    [a.t.EDITORIAL_CONCERTS]: i7,
                    [a.t.VIEWED_CONCERTS]: i7,
                    [a.t.CLIPS]: eJ,
                    [a.t.ARTIST_CLIPS]: eJ,
                    [a.t.WAVES]: r3,
                    [a.t.SETS_BY_WAVES]: r3,
                    [a.t.WAVES_AGENT]: r9,
                    [a.t.SETS_BY_WAVES_AGENT]: r9,
                    [a.t.CHART_TRACKS]: eF,
                    [a.t.COLLECTION_KIDS]: tq,
                    [a.t.COLLECTION_PLAYLISTS_LIKED_AND_CREATED]: t6,
                    [a.t.COLLECTION_PLAYLISTS_CREATED]: tH,
                    [a.t.COLLECTION_PLAYLISTS_LIKED]: t0,
                    [a.t.ALBUM_PROMO]: G,
                    [a.t.ARTIST_RECOMMENDATIONS_PROMO]: eR.v,
                    [a.t.SIMPLE_ARTIST_RECOMMENDATIONS_PROMO]: eE.i,
                    [a.t.SIMPLE_ALBUM_PROMO]: ei,
                    [a.t.ITEM_LIST]: a8,
                    [a.t.OVERVIEW]: sY,
                    [a.t.COLLECTION_ALBUMS]: e3,
                    [a.t.COLLECTION_CLIPS]: tz,
                    [a.t.COLLECTION_TOP_ARTISTS]: io,
                    [a.t.RECENTLY_PLAYED]: rR,
                    [a.t.IN_STYLE]: aZ,
                    [a.t.SPECIAL]: r1,
                    [a.t.WIZARD]: lc,
                    [a.t.MIXES]: sr,
                    [a.t.MIXES_GRID]: sm,
                    [a.t.MIXES_MUSIC]: sh,
                    [a.t.NEUROMUSIC]: sN,
                    [a.t.CONCERT_PLACE]: iF,
                    [a.t.LIKES_AND_HISTORY]: se,
                    [a.t.NON_MUSIC_EDITORIAL_COMPILATION]: sV,
                    [a.t.COLLECTION_ALBUMS_PRESAVES]: tn,
                    [a.t.CHART_ALBUMS]: sM,
                    [a.t.DONATIONS]: aT,
                    [a.t.CONTINUE_LISTEN]: a_,
                    [a.t.DISLIKES]: ap,
                    [a.t.COLLECTION_DOWNLOADED_TRACKS]: tX,
                    [a.t.HISTORY]: rQ,
                    [a.t.SEARCH_HISTORY]: rQ,
                    [a.t.ARTIST_CONCERTS]: eh,
                    [a.t.ARTIST_POPULAR_TRACKS]: ek,
                    [a.t.ARTIST_RELEASE]: eM,
                    [a.t.FAMILIAR_YOU]: a$,
                    [a.t.ARTIST_PICK]: eT,
                    [a.t.ARTIST_UPCOMING_RELEASE]: eU,
                    [a.t.COLLECTION_WAVE_AGENT]: ip,
                    [a.t.COLLECTION_WAVE_ROOMS]: iN,
                    [a.t.COLLECTION_WAVES]: iE,
                    [a.t.COLLECTION_ARTISTS_AND_TOP_WITH_ITEMS]: tM,
                    [a.t.NON_MUSIC_CATEGORY]: sV,
                    [a.t.PODCASTS_CHART_ALBUMS]: sM,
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
                                        (0, a.jsx)('stop', { stopColor: 'var(--q2v-haze-start-color)' }),
                                        (0, a.jsx)('stop', { offset: '1', stopColor: 'var(--q2v-haze-end-color)', stopOpacity: '0' }),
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
                o = i(76978),
                n = i(29595),
                c = i(74965),
                d = i(72288),
                m = i(66943),
                _ = i(65724),
                u = i(74648),
                p = i(17392),
                h = i(12737),
                v = i(24767),
                C = i(17944),
                x = i(81877),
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
                                (0, a.jsxs)(v.t, {
                                    className: T().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    'data-test-id': p.S7.BASE_NOTIFICATION_PRESAVE_TEXT,
                                    'aria-hidden': !0,
                                    children: [
                                        (0, a.jsx)(u.A, { id: 'entity-names.album' }),
                                        '\xa0',
                                        (0, a.jsxs)(v.t, { className: T().title, variant: 'span', type: 'controls', size: 'm', lineClamp: 1, children: [n, '\xa0'] }),
                                        m,
                                        '\xa0',
                                        (0, a.jsx)(A.N, {
                                            className: T().link,
                                            href: '/collection/albums?tab='.concat(C.H.UPCOMING_ALBUMS),
                                            title: String(j),
                                            children: (0, a.jsx)(v.t, { variant: 'span', type: 'controls', size: 'm', lineClamp: 1, children: j }),
                                        }),
                                    ],
                                }),
                            [n, m, j],
                        );
                    return (0, a.jsx)(b.$, {
                        className: (0, _.$)(T().root, c),
                        message: (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(h.t, { children: (0, a.jsx)('p', { role: 'alert', 'aria-label': N }) }), I] }),
                        cover: (0, a.jsx)(x.B, { className: T().image, src: s, size: 100, fit: 'cover', alt: i, withAvatarReplace: !0 }),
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
            i.d(t, { E: () => Q });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                l = i(53548),
                o = i(58390),
                n = i(26732),
                c = i(17392),
                d = i(18755),
                m = i(662),
                _ = i(85491),
                u = i(44230),
                p = i(72288),
                h = i(97956),
                v = i(74773),
                C = i(34303),
                x = i(44440),
                A = i(14912),
                b = i(93317),
                j = i(63807),
                T = i(87366),
                N = i(76099),
                I = i(17342),
                f = i(12739),
                S = i(14814),
                y = i(31266),
                g = i(86535),
                L = i(52676);
            let k = (0, r.PA)((e) => {
                    let { block: t, forwardRef: i, onLoad: s, ...r } = e;
                    if (
                        ((0, l.useEffect)(() => {
                            null == s || s();
                        }, [t.isVisible, s]),
                        !(0, f.Q)(t) || !t.isVisible)
                    )
                        return null;
                    let o = L.Y[t.type];
                    return (0, a.jsx)(o, { data: t.data, ref: i, 'data-intersection-property-id': t.id, ...r });
                }),
                R = (0, r.PA)((e) => {
                    let { ...t } = e;
                    return (0, a.jsx)(y.F, {
                        blockId: t.block.id,
                        blockType: t.block.type,
                        blockIdForFrom: ''.concat(g.h.DISCOVERY_BLOCK, '-').concat(t.block.id),
                        blockPosX: 1,
                        blockPosY: t.blockIndex + 1,
                        objectsCount: t.block.objectsCount,
                        children: (0, a.jsx)(k, { ...t }),
                    });
                }),
                E = (0, r.PA)((e) => ((0, f.Q)(e.block) ? (0, a.jsx)(R, { ...e }) : (0, a.jsx)(S.Z, { ...e })));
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
                                    return (0, a.jsx)(E, { landing: i, block: e, blockIndex: t, isIntersecting: s, forwardRef: o[t] }, e.id);
                                }),
                            }),
                        })
                    );
                });
            var W = i(14088),
                z = i(88542),
                K = i(10270),
                Y = i(76106),
                F = i(21971),
                H = i.n(F);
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
                            className: H().root,
                            ref: u,
                            style: o,
                            children: (0, a.jsx)(E, { ...c, block: n, forwardRef: _, isIntersecting: p && !r }),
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
                        [x, A] = (0, l.useState)(() => Array.from({ length: r.blocks.length }, (e, t) => t)),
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
                                let a = x[e];
                                return void 0 === a ? e : null != (i = null == (t = r.blocks[a]) ? void 0 : t.id) ? i : e;
                            },
                            [x, r.blocks],
                        ),
                        { virtualizer: T } = (0, K.r)({
                            count: null != (i = x.length) ? i : 0,
                            gap: _ ? 16 : 24,
                            getEstimateSize: (e) => {
                                let t = x[e];
                                if (void 0 === t) return 300;
                                let i = r.blocks[t];
                                return (null == i ? void 0 : i.isVisible) ? Y.X[i.type] : 0;
                            },
                            getItemKey: j,
                            containerRef: u,
                            useVirtualizerMeasurement: !0,
                        });
                    (0, l.useEffect)(() => {
                        var e;
                        if (!v.current) return;
                        let t = m.get(C.K.BLOCK),
                            i = r.blocks.findIndex((e) => e.id === t);
                        if (!x.includes(i)) return;
                        let a = null == (e = T.getOffsetForIndex(i, 'center')) ? void 0 : e[0];
                        (T.scrollToIndex(i, { align: 'center', behavior: 'auto' }),
                            null !== T.scrollOffset && void 0 !== a && 100 > Math.abs(T.scrollOffset - a) && (v.current = !1));
                    }, [x, m, r.blocks, T]);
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
                                    let t = x[e.index],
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
                            tabsState: C,
                            containerClassName: x,
                            containerStyle: A,
                            headerClassName: I,
                            tabWithHeadingTitle: f,
                            tabWithCovers: S,
                            tabWithSubtitle: y,
                            stickyHeaderClassName: g,
                            staticHeaderClassName: L,
                            stickyHeaderTabIndex: k,
                            headerVariant: R = b.V.COMPOSITE,
                        } = e,
                        { tabs: E } = o,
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
                            (B ? window.scrollTo(0, 0) : D && (D.scrollTop = 0), null == (t = C.onTabChange) || t.call(C, e));
                        });
                    return (0, a.jsxs)(a.Fragment, {
                        children: [
                            n,
                            m,
                            (0, a.jsx)(b.Y, {
                                className: (0, s.$)(P().header, I),
                                variant: R,
                                stickyClassName: g,
                                staticClassName: L,
                                stickyChild: (0, a.jsx)(N.wI, {
                                    isShimmerVisible: E.isLoading || o.isLoading,
                                    className: P().stickyTabs,
                                    shimmer: (0, a.jsx)(N.zr, {}),
                                    elementId: w,
                                    'data-test-id': c.e8.landing.MAIN_TABS,
                                    value: C.value,
                                    onTabChange: W,
                                    children:
                                        null == (t = E.data)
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
                                                                    'aria-hidden': !O && R !== b.V.STICKY,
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
                                    ...C,
                                    children:
                                        null == (i = E.data)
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
                                                                    withCovers: S,
                                                                    withSubtitle: y,
                                                                    withHeading: f,
                                                                    isShimmerVisible: E.loadingState === v.G.PENDING,
                                                                },
                                                                i.id,
                                                            ),
                                                        ]
                                                      : [];
                                              }),
                                }),
                            }),
                            (0, a.jsx)('div', {
                                className: x,
                                style: A,
                                children:
                                    null == (r = E.data)
                                        ? void 0
                                        : r.map((e, t) =>
                                              e.blocks.length
                                                  ? (0, a.jsx)(
                                                        _.Kp,
                                                        {
                                                            className: P().tabPanel,
                                                            name: t,
                                                            value: C.value,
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
                Q = (0, r.PA)((e) => {
                    var t, i, s, r, c, d, u, v;
                    let {
                            landing: b,
                            headerConcealerComponent: j,
                            errorComponent: T,
                            containerClassName: N,
                            headerClassName: f,
                            containerStyle: S,
                            tabWithHeadingTitle: y,
                            tabWithCovers: g,
                            tabWithSubtitle: L,
                            staticHeaderClassName: k,
                            stickyHeaderClassName: R,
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
                            let t = D.get(C.K.TAB),
                                i = null == (e = b.tabs.data) ? void 0 : e.findIndex((e) => e.meta.id === t);
                            return 'number' == typeof i && i >= 0 ? i : null;
                        }, [b.isLoaded, b.tabs.data, D]),
                        K = (0, _.zb)(null != (u = null != z ? z : null == (t = b.meta) ? void 0 : t.selectedTabIndex) ? u : 0),
                        Y = null != (v = null == (i = b.tabs.data) ? void 0 : i.findIndex((e) => e.blocks.length > 0)) ? v : -1,
                        F = (null == (r = b.tabs.data) || null == (s = r[K.value]) ? void 0 : s.blocks.length) ? K.value : Y,
                        H = (0, l.useCallback)(
                            (e) => {
                                var t, i, a;
                                let s = null == (i = b.tabs.data) || null == (t = i[e]) ? void 0 : t.meta.id;
                                if ((e !== F && B(F), null == (a = K.onTabChange) || a.call(K, e), s)) {
                                    let e = (0, x.b)(C.K.TAB, s);
                                    e && M(e);
                                }
                            },
                            [F, M, b.tabs.data, B, K],
                        ),
                        $ = !!(b.tabs.data && b.tabs.data.filter((e) => e.blocks.length > 0).length > 1),
                        Q = null == (c = b.tabs.data) ? void 0 : c[Y],
                        Z = (0, l.useMemo)(() => {
                            var e, t;
                            return null != (t = null == (e = b.upperBlocks) ? void 0 : e.map(() => (0, l.createRef)())) ? t : [];
                        }, [b.upperBlocks]),
                        q = (0, m.BL)(Z, { freezeOnceVisible: !0 }),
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
                                            return (0, a.jsx)(E, { landing: b, block: e, blockIndex: t, isIntersecting: i, forwardRef: Z[t] }, e.id);
                                        }),
                                    }),
                                });
                        }, [null == (d = b.upperBlocks) ? void 0 : d.length, b, q, Z]);
                    return $
                        ? (0, a.jsx)(X, {
                              landing: b,
                              upperBlocks: J,
                              headerConcealerComponent: j,
                              tabsState: { value: F, onTabChange: H },
                              containerClassName: N,
                              containerStyle: S,
                              headerClassName: f,
                              tabWithHeadingTitle: y,
                              tabWithCovers: g,
                              tabWithSubtitle: L,
                              staticHeaderClassName: k,
                              stickyHeaderClassName: R,
                              stickyHeaderTabIndex: w,
                              headerVariant: O,
                          })
                        : Q
                          ? (0, a.jsxs)('div', { className: N, style: S, children: [J, j, (0, a.jsx)(W, { landing: b, tab: Q, tabIndex: Y })] })
                          : J
                            ? (0, a.jsxs)('div', { className: N, style: S, children: [J, j] })
                            : b.isLoadedAndEmpty || (b.isLoaded && Y < 0)
                              ? (0, a.jsx)('div', { className: N, style: S, children: T })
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
                o = i(24767),
                n = i(10465),
                c = i(13060),
                d = i(95960),
                m = i.n(d);
            let _ = (0, s.PA)((e) => {
                let { id: t, concert: i } = e,
                    { formatDate: s } = (0, l.A)(),
                    d = [],
                    _ = (0, a.jsx)(o.t, { variant: 'span', size: 'm', weight: 'medium', 'aria-hidden': !0, children: '•' });
                return (
                    (null == i ? void 0 : i.place) && d.push((0, a.jsx)(o.t, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: i.place })),
                    (null == i ? void 0 : i.datetime) &&
                        d.push(_, (0, a.jsx)(o.t, { variant: 'span', size: 'm', weight: 'medium', className: m().time, children: s(i.datetime, (0, n.f)()) })),
                    (null == i ? void 0 : i.contentRating) && d.push(_, (0, a.jsx)(o.t, { variant: 'span', size: 'm', weight: 'medium', children: i.contentRating })),
                    (0, a.jsxs)('div', {
                        className: m().root,
                        id: t,
                        children: [
                            (0, a.jsx)(o.t, { variant: 'div', size: 'm', weight: 'medium', className: m().city, lineClamp: 1, children: null == i ? void 0 : i.city }),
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
        27980: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => y });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                l = i(53548),
                o = i(65840),
                n = i(32353),
                c = i(44230),
                d = i(72288),
                m = i(53132),
                _ = i(76099),
                u = i(26604),
                p = i(37862),
                h = i(87366),
                v = i(29343),
                C = i.n(v);
            let x = (e) => {
                let { filter: t, tabsState: i, value: r, isSticky: o, ...n } = e,
                    c = (0, u.k)();
                return (
                    (0, l.useEffect)(() => {
                        c({ tabId: t.id, tabPos: r + 1, isTabSelectedByDefault: t.id === p.Q.ALL });
                    }, [t.id, r, c]),
                    (0, a.jsx)(h.o, { tabIndex: o ? -1 : 0, className: (0, s.$)(C().root, { [C().root_selected]: r === i.value }), title: t.name, value: r, ...n })
                );
            };
            var A = i(46911),
                b = i.n(A);
            let j = (0, r.PA)((e) => {
                let { className: t, isActive: i = !0, shimmerClassName: r } = e;
                return (0, a.jsx)(_.wI, {
                    className: (0, s.$)(b().root, t),
                    isShimmerVisible: !0,
                    value: 0,
                    shimmer: (0, a.jsx)(_.zr, { className: (0, s.$)(b().root, r), shimmerClassName: b().shimmer, count: 3, isActive: i }),
                });
            });
            var T = i(89021),
                N = i.n(T);
            let I = { [n.u.Desktop]: { start: 40, end: 20 }, [n.u.Mobile]: { start: 40, end: 40 } },
                f = { [n.u.Desktop]: { start: 40, end: 20 }, [n.u.Mobile]: { start: 20, end: 50 } },
                S = (0, r.PA)((e) => {
                    let {
                            tabsState: t,
                            handleFilterClick: i,
                            className: r,
                            forwardRef: n,
                            carouselClassName: u,
                            shimmerClassName: p,
                            isSticky: h,
                            items: v,
                            isShimmerVisible: C,
                            isShimmerActive: A,
                            skipSearchCheck: b = !1,
                        } = e,
                        {
                            playlist: T,
                            settings: { isMobile: S },
                        } = (0, d.g)(),
                        { playlistStickyFiltersRef: y, playlistStaticFiltersRef: g, contentScrollRef: L } = (0, c.g)(),
                        k = null != v ? v : T.filters.items,
                        R = (0, o.L)(() =>
                            (0, a.jsx)(_.wI, {
                                ref: n,
                                className: (0, s.$)(N().carousel, u),
                                ...t,
                                onTabChange: i,
                                children: null == k ? void 0 : k.map((e, i) => (0, a.jsx)(x, { filter: e, tabsState: t, value: i, isSticky: h }, e.id)),
                            }),
                        ),
                        E = (0, l.useCallback)(() => {
                            g && y && (g.scrollLeft = y.scrollLeft);
                        }, [g, y]),
                        w = (0, l.useCallback)(() => {
                            g && y && (y.classList.add(N().carousel_noSmooth), (y.scrollLeft = g.scrollLeft), y.classList.remove(N().carousel_noSmooth));
                        }, [g, y]),
                        [P, O] = (0, l.useState)(!1);
                    (0, l.useEffect)(() => {
                        P && w();
                    }, [P, w]);
                    let D = (0, l.useCallback)(() => {
                        O((null == y ? void 0 : y.checkVisibility({ checkOpacity: !0 })) || !1);
                    }, [y]);
                    return (
                        (0, l.useEffect)(() => {
                            let e = new AbortController(),
                                t = { signal: e.signal };
                            return (
                                h
                                    ? (null == y || y.addEventListener('scroll', E, t), null == y || y.addEventListener('resize', E, t))
                                    : S
                                      ? (window.addEventListener('scroll', D, t), window.addEventListener('resize', D, t))
                                      : (null == L || L.addEventListener('scroll', D, t), null == L || L.addEventListener('resize', D, t)),
                                () => {
                                    e.abort();
                                }
                            );
                        }, [h, L, y, D, E, S]),
                        (null != C ? C : T.filters.isShimmerVisible)
                            ? (0, a.jsx)(j, { isActive: null == A || A, shimmerClassName: p })
                            : k && 0 !== k.length && (b || T.search.isNeededToLoad)
                              ? (0, a.jsx)(m.F, { className: r, carouselElement: R, ref: n, scrollPadding: h ? f : I })
                              : void 0
                    );
                }),
                y = (0, l.forwardRef)((e, t) => (0, a.jsx)(S, { forwardRef: t, ...e }));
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
            i.d(t, { M: () => S });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                l = i(53548),
                o = i(50987),
                n = i(74648),
                c = i(84807),
                d = i(17392),
                m = i(65840),
                _ = i(31006),
                u = i(71142),
                p = i(19696),
                h = i(15757),
                v = i(24767),
                C = i(25596),
                x = i(13946),
                A = i(32414),
                b = i(72288),
                j = i(81877),
                T = i(90224),
                N = i(49738),
                I = i(43708),
                f = i.n(I);
            let S = (0, r.PA)((e) => {
                let { className: t, children: i, upcomingAlbum: r, contentLinesCount: I } = e,
                    { user: S } = (0, b.g)(),
                    y = (0, c.D)(),
                    { formatMessage: g, formatDate: L } = (0, o.A)(),
                    k = (0, C.P)(r),
                    R = r.getKey('PlayButton'),
                    E = r.getKey('LikeButton'),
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
                                (0, a.jsx)(u.h, {
                                    className: f().controls,
                                    playControl: (0, a.jsx)(
                                        _.t,
                                        {
                                            className: f().lockButton,
                                            disabled: !0,
                                            radius: 'xxxl',
                                            variant: 'default',
                                            size: 's',
                                            icon: (0, a.jsx)(p.t, { variant: 'lock', size: 'xxs', className: f().lockIcon }),
                                            'aria-label': g({ id: 'entity-names.upcoming-album-play-disabled' }),
                                            'data-test-id': d.Kq.album.UPCOMING_ALBUM_LOCK_BUTTON,
                                        },
                                        R,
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
                                            disabled: !S.isAuthorized,
                                        },
                                        E,
                                    ),
                                }),
                            ],
                        }),
                    );
                return (0, a.jsxs)(u.M, {
                    ref: y,
                    className: (0, s.$)(f().root, t),
                    'aria-label': w,
                    explicitMarkComponent: r.explicitDisclaimer && (0, a.jsx)(T.N, { getDescriptionTexts: r.getDescriptionTexts, variant: r.explicitDisclaimer }),
                    title: (0, a.jsx)(v.t, {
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
                    description: (0, a.jsx)(x.i, { className: f().artists, artists: r.artists, lineClamp: 1, linkClassName: f().artistLink, captionSize: 's' }),
                    'data-test-id': d.Kq.album.UPCOMING_ALBUM_CARD,
                    children: [
                        (0, a.jsx)(v.t, {
                            className: f().releaseDate,
                            variant: 'div',
                            type: 'entity',
                            size: 's',
                            weight: 'medium',
                            lineClamp: 1,
                            'data-test-id': d.Kq.album.UPCOMING_ALBUM_RELEASE_DATE,
                            children: (0, a.jsx)(n.A, { id: 'entity-names.upcoming-album-date', values: { releaseDate: L(r.releaseDate, (0, A.s)()) } }),
                        }),
                        i,
                    ],
                });
            });
        },
        31423: (e) => {
            e.exports = { root: 'AfishaWidget_root__Fu9a6', content: 'AfishaWidget_content__YFmbs', widget: 'AfishaWidget_widget__ZdvqS' };
        },
        32094: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => p });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                l = i(53548),
                o = i(17392),
                n = i(74402),
                c = i(15757),
                d = i(24767),
                m = i(91292),
                _ = i(97754),
                u = i.n(_);
            let p = (0, r.PA)((e) => {
                var t;
                let { className: i, title: r, weblink: _, linkClassName: p, covers: h, coverSize: v = 100, captionVariant: C = 'div' } = e,
                    x = (0, l.useMemo)(() => {
                        var e;
                        if (null == h || null == (e = h[0]) ? void 0 : e.color) return { '--subcover-background-color': h[0].color };
                    }, [h]);
                return (0, a.jsx)(m.N, {
                    href: _,
                    className: (0, s.$)(u().link, p),
                    'data-test-id': o.OA.mix.MIX_CARD,
                    children: (0, a.jsxs)(c.t, {
                        radius: 'm',
                        style: x,
                        className: (0, s.$)(u().root, i),
                        children: [
                            (0, a.jsxs)('div', {
                                className: u().plate,
                                'data-test-id': o.OA.mix.MIX_CARD_PLATE,
                                children: [
                                    (0, a.jsx)('div', { className: u().subcover, 'data-test-id': o.OA.mix.MIX_CARD_SUBCOVER }),
                                    (0, a.jsx)(n._, {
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
                                children: (0, a.jsx)(d.t, {
                                    variant: C,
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
                o = i(33580),
                n = i(17392),
                c = i(12323),
                d = i(31006),
                m = i(24767),
                _ = i(72288),
                u = i(83182),
                p = i.n(u),
                h = i(50987),
                v = i(85873),
                C = i(44230);
            let x = (0, r.PA)((e) => {
                    let { message: t, title: i, className: r, credits: l, messageClassName: c } = e,
                        {
                            modals: { overviewModal: d },
                            settings: { isMobile: u },
                        } = (0, _.g)(),
                        { formatMessage: x } = (0, h.A)(),
                        { contentRef: A } = (0, C.g)();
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
                        labelClose: x({ id: 'interface-actions.close' }),
                        'data-test-id': n.Kq.overview.OVERVIEW_MODAL,
                        closeButtonDataTestId: n.Kq.overview.OVERVIEW_MODAL_CLOSE_BUTTON,
                        children: [
                            (0, a.jsx)(m.t, {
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
                            textButton: C,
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
                            (0, a.jsx)(m.t, {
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
                                        (0, a.jsx)(d.t, {
                                            className: (0, s.$)(p().button, i),
                                            onClick: j.open,
                                            radius: 'xs',
                                            variant: 'text',
                                            color: 'secondary',
                                            withRipple: !1,
                                            'data-test-id': n.Kq.overview.OVERVIEW_FURTHER_BUTTON,
                                            children: (0, a.jsx)(m.t, { size: 'm', variant: 'span', children: C }),
                                        }),
                                        (0, a.jsx)(x, { message: t.message, title: t.title, className: r, credits: u, messageClassName: v }),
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
        36930: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => o });
            var a = i(88800),
                s = i(1952),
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
        38371: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => w });
            var a = i(88800),
                s = i(84961),
                r = i(74648),
                l = i(80822),
                o = i(84807),
                n = i(7600),
                c = i(17392),
                d = i(18755),
                m = i(65840),
                _ = i(25005),
                u = i(31006),
                p = i(12737),
                h = i(24767),
                v = i(78940),
                C = i(72288),
                x = i(97956),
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
            var S = i(95960),
                y = i.n(S);
            let g = (0, s.PA)((e) => {
                let { concert: t, cashback: i } = e;
                return (0, a.jsxs)('div', {
                    className: y().meta,
                    children: [
                        (0, a.jsx)(h.t, {
                            variant: 'span',
                            type: 'controls',
                            size: 'l',
                            weight: 'medium',
                            lineClamp: 1,
                            className: y().title,
                            'data-test-id': c.OA.concert.CONCERT_CARD_TITLE,
                            children: t.title,
                        }),
                        (0, a.jsxs)(h.t, {
                            variant: 'span',
                            type: 'controls',
                            weight: 'medium',
                            className: y().info,
                            children: [
                                (0, a.jsx)(h.t, {
                                    variant: 'span',
                                    type: 'controls',
                                    weight: 'medium',
                                    lineClamp: 1,
                                    className: y().location,
                                    'aria-label': f(t, ' '),
                                    'data-test-id': c.OA.concert.CONCERT_CARD_LOCATION,
                                    children: f(t, I),
                                }),
                                (0, a.jsx)(h.t, { 'aria-hidden': !0, className: y().separator, variant: 'span', type: 'controls', weight: 'medium', children: I }),
                                (0, a.jsx)(h.t, {
                                    variant: 'span',
                                    type: 'controls',
                                    weight: 'medium',
                                    className: y().rating,
                                    'data-test-id': c.OA.concert.CONCERT_CARD_CONTENT_RATING,
                                    children: t.contentRating,
                                }),
                            ],
                        }),
                        i,
                    ],
                });
            });
            var L = i(52018),
                k = i(53587),
                R = i(78373),
                E = i.n(R);
            let w = (0, s.PA)((e) => {
                var t, i, s;
                let { concert: I, withMask: f = !0, withPriceButton: S, withInlineMeta: y = !1 } = e,
                    { state: R, toggleTrue: w, toggleFalse: P } = (0, _.e)(!1),
                    O = (0, o.D)(),
                    { experiments: D } = (0, C.g)(),
                    M = D.checkExperiment(x.z.WebNextConcertPage, 'on'),
                    B = (0, n.S)(),
                    V = (0, j.Y)(),
                    { href: U } = (0, b.u)('/concert/:concertId', { params: { concertId: I.id } }),
                    W = (0, v.Z)(U),
                    z = V(I),
                    K = (0, d.c)((e) => {
                        (B({ to: l.AppScreen.ConcertPurchaseScreen }), w(), null == e || e.stopPropagation());
                    }),
                    Y = (0, d.c)((e) => {
                        if (!M) return void K(e);
                        (B({ to: l.AppScreen.ConcertScreen }), W(e));
                    }),
                    F = (0, d.c)((e) => {
                        (e.code === A.v.SPACE || e.code === A.v.ENTER) && (e.preventDefault(), Y());
                    }),
                    H = (0, d.c)((e) => {
                        M && (K(e), e.preventDefault());
                    }),
                    $ = (0, m.L)(() => {
                        let e = I.isIdentityExperimentEnabled && I.cashbackValuePercent,
                            t = !I.isIdentityExperimentEnabled && I.isCashbackExperimentEnabled && I.cashbackTitle;
                        if (e || t)
                            return (0, a.jsx)(N.m, {
                                className: E().cashback,
                                titleClassName: E().cashbackTitle,
                                title: I.cashbackTitle,
                                valuePercent: I.cashbackValuePercent,
                            });
                    }),
                    G = (0, a.jsx)(L.M, { concert: I, withCashback: !1, withInlineMeta: y, titleSize: 'l' }),
                    X = (0, a.jsx)(g, { concert: I, cashback: $ });
                return (0, a.jsxs)(a.Fragment, {
                    children: [
                        (0, a.jsxs)('div', {
                            className: E().root,
                            role: 'button',
                            tabIndex: 0,
                            onClick: Y,
                            onKeyDown: F,
                            ref: O,
                            'data-test-id': c.OA.concert.CONCERT_CARD,
                            children: [
                                (0, a.jsx)(p.t, { children: (0, a.jsx)(h.t, { variant: 'div', children: (0, a.jsx)(r.A, { id: 'entity-names.concert' }) }) }),
                                (0, a.jsx)('div', {
                                    className: E().cover,
                                    children: (0, a.jsx)(k.W, {
                                        datetime: I.datetime,
                                        coverColor: null == (t = I.cover) ? void 0 : t.color,
                                        uri: null == (i = I.cover) ? void 0 : i.uri,
                                        withMask: f,
                                        cashbackPercent: I.isIdentityExperimentEnabled ? I.cashbackValuePercent : void 0,
                                    }),
                                }),
                                I.isIdentityExperimentEnabled ? G : X,
                                !!(null == (s = I.price) ? void 0 : s.value) && (0, a.jsx)(p.t, { children: (0, a.jsx)(h.t, { variant: 'div', children: z }) }),
                                S &&
                                    (0, a.jsx)(u.t, {
                                        'aria-hidden': !0,
                                        tabIndex: -1,
                                        radius: 'xxxl',
                                        className: E().button,
                                        size: 'default',
                                        variant: 'default',
                                        color: 'primary',
                                        onClick: H,
                                        'data-test-id': c.OA.concert.CONCERT_CARD_BUTTON,
                                        children: z,
                                    }),
                            ],
                        }),
                        (0, a.jsx)(T.h, { dataSessionId: I.dataSessionId, isOpened: R, onOpen: w, onClose: P }),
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
                o = i(19388),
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
                        { formatMessage: C } = (0, l.A)();
                    return (0, r.useCallback)(async () => {
                        if (!e) return;
                        let r = i.modal.isOpened ? n.u.FULLSCREEN_INFO : n.u.INFO,
                            l = i.modal.isOpened ? n.u.FULLSCREEN_ERROR : n.u.ERROR;
                        if (!t.isAuthorized) return void u((0, a.jsx)(m.h, { error: C({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l });
                        if (p) return;
                        let c = { ...(0, s.HO)(e), isLiked: !e.isLiked };
                        v(!0);
                        let d = await e.toggleLike();
                        (v(!1),
                            _.clips.reset(),
                            d === o.f.OK
                                ? u((0, a.jsx)(h, { clip: c }), { containerId: r })
                                : u((0, a.jsx)(m.h, { error: C({ id: 'error-messages.error-during-action' }) }), { containerId: l }));
                    }, [e, t.isAuthorized, p, C, u, i.modal.isOpened, _.clips]);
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
                o = i(80822),
                n = i(7600),
                c = i(84807),
                d = i(17392),
                m = i(18755),
                _ = i(25005),
                u = i(70471),
                p = i(31006),
                h = i(15757),
                v = i(78940),
                C = i(72288),
                x = i(97956),
                A = i(67174),
                b = i(76484),
                j = i(44167),
                T = i(74250),
                N = i(16661),
                I = i.n(N);
            let f = (0, r.PA)((e) => {
                let { concert: t, meta: i, radius: r = 'l', className: N, forceAfishaWidget: f, shouldShowMask: S, 'data-test-id': y } = e,
                    { state: g, toggleTrue: L, toggleFalse: k } = (0, _.e)(!1),
                    { experiments: R } = (0, C.g)(),
                    E = !f && R.checkExperiment(x.z.WebNextConcertPage, 'on'),
                    { href: w } = (0, A.u)('/concert/:concertId', { params: { concertId: t.id } }),
                    P = (0, v.Z)(w),
                    O = (0, n.S)(),
                    D = (0, c.D)(),
                    M = (0, l.useId)(),
                    B = (0, l.useId)(),
                    V = (0, b.Y)()(t),
                    U = (0, m.c)((e) => {
                        ((0, u.P)(e, I().ripple), E && (P(e), O({ to: o.AppScreen.ConcertScreen })));
                    }),
                    W = (0, m.c)((e) => {
                        (L(), O({ to: o.AppScreen.ConcertPurchaseScreen }), e.stopPropagation(), e.preventDefault());
                    });
                return (0, a.jsxs)(h.t, {
                    radius: r,
                    className: (0, s.$)(I().root, N, { [I().root_withConcertsRedesign]: t.isIdentityExperimentEnabled }),
                    ref: D,
                    onClick: U,
                    'data-test-id': y,
                    children: [
                        t.datetime &&
                            (0, a.jsx)(T.d, {
                                datetime: t.datetime,
                                id: M,
                                className: (0, s.$)(I().date, { [I().dateWithMask]: S, [I().important]: S }),
                                dayClassName: I().dateColor,
                                monthClassName: I().dateColor,
                            }),
                        (0, l.cloneElement)(i, { id: B, concert: t }),
                        t.dataSessionId &&
                            (0, a.jsxs)(a.Fragment, {
                                children: [
                                    (0, a.jsx)(p.t, {
                                        color: 'primary',
                                        radius: 'xxxl',
                                        className: I().button,
                                        'aria-describedby': ''.concat(M, ' ').concat(B),
                                        'aria-label': V,
                                        onClick: W,
                                        'data-test-id': d.OA.concert.CONCERT_CARD_BUTTON,
                                        children: V,
                                    }),
                                    (0, a.jsx)(j.h, { dataSessionId: t.dataSessionId, isOpened: g, onOpen: L, onClose: k }),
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
                r = i(8655),
                l = i(23192),
                o = i(44378),
                n = i(82039),
                c = i.n(n);
            let d = {
                    [l.vU]: {
                        [r.S.Dark]: 'https://music-custom-wave-media.music.yandex.net/dark_q2v_history.lottie',
                        [r.S.Light]: 'https://music-custom-wave-media.music.yandex.net/light_q2v_history.lottie',
                    },
                    [l.fR]: {
                        [r.S.Dark]: 'https://music-custom-wave-media.music.yandex.net/q2v_without_lumen_history.lottie',
                        [r.S.Light]: 'https://music-custom-wave-media.music.yandex.net/q2v_without_lumen_history.lottie',
                    },
                },
                m = {
                    loading: {},
                    idle: { frameRange: { start: 0, end: 0 } },
                    playing: { frameRange: { start: 0 } },
                    paused: { frameRange: { start: 0 }, mode: 'reverse' },
                },
                _ = (e) => {
                    let { className: t, ...i } = e;
                    return (0, a.jsx)(o.D, { className: (0, s.$)(c().root, t), animationByLumenAndTheme: d, animationConfig: m, ...i });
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
                n = i(31006),
                c = i(85873),
                d = i(12737),
                m = i(4086),
                _ = i(41928),
                u = i(12149),
                p = i(58390),
                h = i(12533),
                v = i(34303),
                C = i(31423),
                x = i.n(C);
            let A = (e) => {
                let { dataSessionId: t, isOpened: i, onOpen: C, onClose: A } = e,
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
                            e ? C() : A();
                        },
                        [A, C],
                    ),
                    f = (0, l.tE)(b, (0, u.u)()),
                    S = T(''.concat(b.afisha.host, '/w/sessions/').concat(t, '?clientKey=').concat(f));
                return (0, a.jsxs)(c.a, {
                    size: 'fitContent',
                    placement: 'center',
                    open: i,
                    onOpenChange: I,
                    onClose: A,
                    showHeader: !1,
                    className: x().widget,
                    contentClassName: x().content,
                    overlayColor: 'full',
                    'data-test-id': o.OA.concert.AFISHA_MODAL,
                    children: [
                        (0, a.jsx)(d.t, { children: (0, a.jsx)(n.t, { 'aria-label': j({ id: 'interface-actions.close' }), onClick: A }) }),
                        (0, a.jsx)('iframe', {
                            src: S,
                            className: x().root,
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
                c = i(80822),
                d = i(21646),
                m = i(52104),
                _ = i(7600),
                u = i(48686),
                p = i(84807),
                h = i(17392),
                v = i(18755),
                C = i(24767),
                x = i(55693),
                A = i(47964),
                b = i(72288),
                j = i(8655),
                T = i(69704),
                N = i(49176),
                I = i(34303),
                f = i(76168),
                S = i(35402),
                y = i(62270),
                g = i.n(y),
                L = i(76816),
                k = i(34945),
                R = i(23192);
            let E = async (e, t) => {
                let { loop: i = !1, markerId: a, frameRange: s, mode: r = 'forward' } = t,
                    l = null,
                    o = null;
                if (a) {
                    let t = e.markers().find((e) => e.name === a);
                    if (!t) return;
                    ((l = t.start), (o = t.end));
                } else if (s) {
                    var n;
                    ((l = s.start), (o = null != (n = s.end) ? n : e.totalFrames));
                }
                null !== l &&
                    null !== o &&
                    (await Promise.all([e.setLoop(i), e.setMode(r), e.setSegment(l, o), e.setFrame('reverse' === r ? o : l)]), l !== o && (await e.play()));
            };
            var w = i(27344),
                P = i(7019),
                O = i.n(P);
            let D = { align: [0, 0.5], fit: 'contain' },
                M = { autoResize: !0, freezeOnOffscreen: !1 },
                B = (0, r.PA)((e) => {
                    var t, i, r, y;
                    let { animationByLumenAndTheme: P, animationConfig: B, className: V, controls: U, requestAwakeLumenModal: W, vibe: z } = e,
                        { formatMessage: K } = (0, o.A)(),
                        Y = (0, n.useSearchParams)(),
                        F = (0, f.z)(),
                        { screen: H } = (0, d.j)(),
                        $ = null == H ? void 0 : H.pageIdForFrom,
                        { block: G } = (0, d.j)(),
                        X = null == G ? void 0 : G.blockIdForFrom,
                        { sendPlaySearchFeedback: Q } = (0, x.z)(),
                        Z = (0, m.g)(),
                        q = (0, _.S)();
                    (0, u.W)();
                    let J = (0, p.D)(),
                        { theme: ee } = (0, T.W)(),
                        { lumen: et } = (0, b.g)(),
                        ei = 'true' === Y.get(I.K.LUMEN_AWAKE_PARAM),
                        ea = et.isEnabled && !et.isTriedToLoadData,
                        es = et.isEnabled && !et.isAwakened,
                        er = et.isEnabled ? R.vU : R.fR,
                        el = (0, l.useRef)(!1),
                        eo = (0, l.useRef)(B[z ? 'idle' : 'loading']),
                        en = (0, l.useRef)(void 0),
                        [ec, ed] = (0, l.useState)(null),
                        {
                            isPlaying: em,
                            togglePlay: e_,
                            isCurrent: eu,
                        } = (0, A.B)({ blockIdForFrom: X, pageIdForFrom: $, seeds: null != (i = null == z ? void 0 : z.seeds) ? i : [] });
                    ((0, l.useEffect)(() => {
                        if (!ec || el.current) return;
                        let e = () => {
                            ((el.current = !0), E(ec, eo.current));
                        };
                        return (ec.addEventListener('load', e), () => ec.removeEventListener('load', e));
                    }, [ec]),
                        (0, l.useEffect)(() => {
                            let e = ((e, t, i, a) =>
                                i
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
                                      : a.loading)(eo.current, em, !!z, B);
                            e && e !== eo.current && ((eo.current = e), ec && el.current && E(ec, e));
                        }, [B, ec, eu, em, z]));
                    let ep = (0, v.c)(() => {
                        (en.current === (null == z ? void 0 : z.seedsId) || em || ((en.current = null == z ? void 0 : z.seedsId), null == Q || Q()), e_(), em || Z());
                    });
                    (0, l.useEffect)(() => {
                        ei && !ea && z && (es && (null == W || W(ep)), F([I.K.LUMEN_AWAKE_PARAM]));
                    }, [W, F, ei, es, ea, ep, z]);
                    let eh = (0, v.c)(() => {
                            if (z) {
                                if (em) return void e_();
                                if (es) {
                                    (q({ to: c.AppScreen.LumenAwakeningScreen }), null == W || W(ep));
                                    return;
                                }
                                ep();
                            }
                        }),
                        ev = (0, v.c)((e) => {
                            (e.code === N.v.SPACE || e.code === N.v.ENTER) && (e.preventDefault(), eh());
                        }),
                        eC = null != (r = null == z ? void 0 : z.title) ? r : K({ id: 'entity-names.query-to-vibe-loading-title' }),
                        ex =
                            null != (y = null == z ? void 0 : z.description)
                                ? y
                                : K(
                                      et.isEnabled
                                          ? { id: 'entity-names.query-to-vibe-loading-description' }
                                          : { id: 'entity-names.query-to-vibe-loading-description-without-lumen' },
                                  ),
                        eA = z ? h.OA.vibe.QUERY_TO_VIBE_BLOCK : h.OA.vibe.QUERY_TO_VIBE_LOADING_BLOCK,
                        eb = z && (!et.isEnabled || et.isTriedToLoadData);
                    return (0, a.jsxs)('div', {
                        'aria-label': eC,
                        'aria-description': ex,
                        className: (0, s.$)(g().root, O().root, { [O().root_loading]: !z, [O().root_withControls]: U }, V),
                        tabIndex: 0,
                        onClick: eh,
                        onKeyDown: ev,
                        'data-test-id': eA,
                        children: [
                            (0, a.jsx)(S.j, { className: O().comet, layout: D, src: P[er][null != ee ? ee : j.S.Dark], renderConfig: M, dotLottieRefCallback: ed }),
                            (0, a.jsxs)('div', {
                                className: O().iconContainer,
                                children: [
                                    eu && (0, a.jsx)(k.P, { className: O().iconPulse, stopAnimation: !em }),
                                    (0, a.jsx)(w.N, {
                                        agentCoverUri: null == z || null == (t = z.agent) ? void 0 : t.cover.uri,
                                        className: (0, s.$)(O().icon, { [O().icon_lumen]: et.isEnabled }),
                                        fit: 'cover',
                                    }),
                                ],
                            }),
                            (0, a.jsx)(L.r, {
                                className: O().meta,
                                title: (0, a.jsx)(C.t, {
                                    className: (0, s.$)(g().text, g().titleText, O().caption),
                                    size: 'm',
                                    variant: 'div',
                                    type: 'text',
                                    children: eC,
                                }),
                                description: ex,
                                titleLineClamp: 2,
                            }),
                            U && (0, a.jsx)('div', { className: O().controls, children: U }),
                            eb && (0, a.jsx)('div', { ref: J }),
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
                n = i(65840),
                c = i(24767),
                d = i(13060),
                m = i(95960),
                _ = i.n(m);
            let u = (0, s.PA)((e) => {
                let { id: t, concert: i, withCashback: s = !0, withInlineMeta: m = !1, titleSize: u = 'm' } = e,
                    p = [],
                    h = (0, a.jsx)(c.t, { variant: 'span', size: 'm', weight: 'medium', 'aria-hidden': !0, children: '•' });
                ((null == i ? void 0 : i.eventKind) &&
                    p.push(
                        (0, a.jsx)(c.t, {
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
                            (0, a.jsx)(c.t, {
                                variant: 'span',
                                size: 'm',
                                weight: 'medium',
                                'data-test-id': o.OA.concert.CONCERT_CARD_CONTENT_RATING,
                                children: i.contentRating,
                            }),
                        ));
                let v = (0, n.L)(() =>
                    (null == i ? void 0 : i.city)
                        ? (0, a.jsx)(c.t, {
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
                            (0, a.jsx)(c.t, {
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
                        settings: { isMobile: C },
                    } = (0, c.g)(),
                    x = (0, r.useCallback)(
                        (e) =>
                            (0, a.jsx)(d.q, {
                                hasContentRestrictionModalAccess: s.isAvailable && s.isRestrictedByContentSettings,
                                isAvailable: s.isAvailableForInteraction,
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
                    meta: (0, a.jsx)(_.j, { withArtistLink: !C, track: s }),
                    beforeBlock: (0, a.jsx)(o.t, {
                        withIcon: !0,
                        className: h().chartCell,
                        progress: null == (t = s.chart) ? void 0 : t.progress,
                        position: null == (i = s.chart) ? void 0 : i.position,
                        isDisliked: s.isDisliked,
                        isDisabled: !s.isAvailableForInteraction,
                    }),
                    playButtonCellRender: x,
                    controls: (0, a.jsx)(m.Q, { track: s, className: h().controlsBarCell }),
                    ...v,
                    'data-test-id': l.Kq.track.TRACK_CHART,
                });
            });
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
                r = i(1952),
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
            var a = i(58522),
                s = i(88800),
                r = i(65724),
                l = i(84961),
                o = i(53548),
                n = i(33580),
                c = i(17392),
                d = i(65840),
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
                C = i.n(v);
            let x = (0, l.PA)((e) => {
                    let { forwardRef: t, data: i, ...a } = e,
                        r = (0, d.L)(() => {
                            if (null == i ? void 0 : i.familiarYou) return (0, s.jsx)(m.Z, { ...a, block: i.familiarYou });
                        }),
                        l = (0, d.L)(() => {
                            if (null == i ? void 0 : i.artistPick) return (0, s.jsx)(m.Z, { ...a, block: i.artistPick });
                        });
                    return (0, s.jsxs)('section', {
                        ref: t,
                        className: C().root,
                        ...(0, n.OZ)(a),
                        'data-test-id': c.e8.landing.FAMILIAR_YOU_AND_ARTIST_PICK,
                        children: [l, r],
                    });
                }),
                A = (0, o.forwardRef)((e, t) => (0, s.jsx)(x, { forwardRef: t, ...e })),
                b = { [a.t.ARTIST_POPULAR_TRACKS_AND_RELEASES]: h, [a.t.FAMILIAR_YOU_AND_ARTIST_PICK]: A };
        },
        53132: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => x });
            var a = i(88800),
                s = i(65724),
                r = i(14231),
                l = i(84961),
                o = i(53548),
                n = i(17392),
                c = i(34431),
                d = i(70767),
                m = i(32353),
                _ = i(72288),
                u = i(31764),
                p = i(81192),
                h = i.n(p);
            let v = { [m.u.Desktop]: { start: 40, end: 20 }, [m.u.Mobile]: { start: 40, end: 40 } },
                C = (0, l.PA)((e) => {
                    let {
                            className: t,
                            carouselElement: i,
                            forwardRef: l,
                            scrollPadding: p,
                            isCarouselBetweenArrows: C = !1,
                            controlsWrapperClassName: x,
                            buttonSize: A,
                            buttonVariant: b,
                            withSecondaryColor: j,
                        } = e,
                        {
                            settings: { isMobile: T },
                        } = (0, _.g)(),
                        N = (0, d.y)(l, null),
                        { shouldBackwardButtonBeDisabled: I, shouldForwardButtonBeDisabled: f, shouldHideControls: S } = (0, c.Y)(N),
                        [y, g] = (0, o.useMemo)(() => {
                            let e = (0, r.A)(v, p);
                            return [T ? e[m.u.Mobile].start : e[m.u.Desktop].start, T ? e[m.u.Mobile].end : e[m.u.Desktop].end];
                        }, [p, T]),
                        L = (0, o.useCallback)(
                            (e) => {
                                var t;
                                let i = null == (t = N.current) ? void 0 : t.children[e],
                                    { current: a } = N;
                                if (!a || !(i instanceof HTMLElement)) return;
                                if (i.offsetLeft - a.scrollLeft < y) {
                                    a.scrollLeft = i.offsetLeft - y;
                                    return;
                                }
                                let s = a.scrollLeft + a.clientWidth - i.offsetLeft - i.offsetWidth;
                                s < g && (a.scrollLeft -= s - g);
                            },
                            [N, g, y],
                        ),
                        k = (0, o.useCallback)(
                            (e) => {
                                var t, a;
                                (L(e), null == (t = (a = i.props).onTabChange) || t.call(a, e));
                            },
                            [i, L],
                        ),
                        R = (0, o.cloneElement)(i, { forwardRef: N, className: (0, s.$)(h().wrapper, i.props.className, h().carousel, h().important), onTabChange: k });
                    return (0, a.jsxs)('div', {
                        className: (0, s.$)(
                            h().root,
                            {
                                [h().root_carouselBetweenArrows]: C,
                                [h().root_arrowLeft_hidden]: I,
                                [h().root_arrowRight_hidden]: f,
                                [h().root_arrow_hidden]: I && f && S,
                            },
                            t,
                        ),
                        'data-test-id': n.S7.CAROUSEL_WITH_ARROWS,
                        children: [
                            (0, a.jsx)('div', { className: h().list, children: R }),
                            !T &&
                                (0, a.jsx)(u.X, {
                                    className: (0, s.$)(h().buttons, x),
                                    carouselRef: N,
                                    backwardControlClassName: h().control,
                                    forwardControlClassName: h().control,
                                    withSecondaryColor: j,
                                    buttonSize: A,
                                    buttonVariant: b,
                                }),
                        ],
                    });
                }),
                x = (0, o.forwardRef)((e, t) => (0, a.jsx)(C, { forwardRef: t, ...e }));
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
            i.d(t, { W: () => S });
            var a,
                s,
                r = i(88800),
                l = i(65724),
                o = i(84961),
                n = i(53548),
                c = i(17392),
                d = i(65840),
                m = i(74402),
                _ = i(72288),
                u = i(97956),
                p = i(33580);
            let h = (e) => (0, p.a6)(e.replace('%%', '960x690_noncrop'));
            var v = i(74648),
                C = i(24767);
            function x() {
                return (x = Object.assign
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
                    x({ xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 24 24', fill: 'none' }, e),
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
                        (0, r.jsx)(C.t, {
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
            let S = (0, o.PA)((e) => {
                let { uri: t, withMask: i, datetime: a, coverColor: s, cashbackPercent: o } = e,
                    { experiments: v } = (0, _.g)(),
                    [C, x] = (0, n.useState)(!1),
                    A = v.checkExperiment(u.z.NewConcertsTicketRedesign, 'on') && i,
                    b = v.checkExperiment(u.z.WebNextConcertsIdentityEventType, 'on'),
                    j = (0, n.useCallback)(() => {
                        x(!0);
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
                    S = (0, d.L)(() =>
                        a
                            ? (0, r.jsxs)('div', {
                                  className: (0, l.$)(f().date, { [f().date_withEventType]: b }),
                                  children: [
                                      (0, r.jsx)(m._, {
                                          className: f().dateBackground,
                                          fit: 'cover',
                                          src: 'avatars.mds.yandex.net/get-music-misc/28052/img.69aab8c335547735b2df1c54/%%',
                                          'aria-hidden': !0,
                                          withAvatarReplace: !0,
                                          withLoadingIndicator: !1,
                                          onLoad: j,
                                      }),
                                      C &&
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
                    y = (0, d.L)(() =>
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
                        (0, r.jsx)(m._, {
                            className: f().image,
                            fit: 'cover',
                            src: t,
                            withAvatarReplace: !0,
                            createUrlReplacer: h,
                            'aria-hidden': !0,
                            'data-test-id': c.OA.concert.CONCERT_CARD_IMAGE,
                        }),
                        a && (b ? S : y),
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
                n = i(52104),
                c = i(18593),
                d = i(18755),
                m = i(65840),
                _ = i(71142),
                u = i(15757),
                p = i(24767),
                h = i(60757),
                v = i(13946),
                C = i(42174),
                x = i(5407),
                A = i(84384),
                b = i(4795),
                j = i(78940),
                T = i(55693),
                N = i(39079),
                I = i(72288),
                f = i(81877),
                S = i(90224),
                y = i(91292),
                g = i(95993),
                L = i(24824),
                k = i.n(L),
                R = i(74648),
                E = i(80822),
                w = i(17392),
                P = i(19696),
                O = i(57934),
                D = i(49738),
                M = i(16704),
                B = i(56446),
                V = i(36207),
                U = i(11534);
            let W = (0, r.PA)((e) => {
                    let { track: t, handleLikeButtonClick: i, handlePlayButtonClick: r, isPlaying: o } = e,
                        { trailer: n, user: c } = (0, I.g)(),
                        [u, p] = (0, l.useState)(!1),
                        [h, v] = (0, l.useState)(!1),
                        C = (0, x.P)(),
                        A = (0, O.F)(),
                        b = (0, d.c)(() => {
                            (p(!u), v(!u));
                        }),
                        j = (0, d.c)((e) => {
                            (e.preventDefault(), e.stopPropagation());
                        }),
                        T = (0, d.c)((e) => {
                            if ((e.stopPropagation(), C())) return void e.preventDefault();
                            (n.openTrackTrailer(t.id), A(E.DomainObjectType.Track, t.id));
                        }),
                        N = (0, m.L)(() => {
                            var e;
                            if ((null == t || null == (e = t.trailer) ? void 0 : e.isAvailable) && t.isAvailableForInteraction)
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
                        }),
                        f = (0, m.L)(() => {
                            if (t.isAvailableForInteraction)
                                return (0, a.jsx)(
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
                                );
                        });
                    return (0, a.jsx)(_.h, {
                        isVisible: u || h,
                        className: k().controls,
                        labelText: (0, a.jsx)(R.A, { id: 'entity-names.track' }),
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
                        likeControl: f,
                        menuControl: (0, a.jsx)(
                            U._,
                            {
                                placement: 'bottom',
                                track: t,
                                onOpenChange: b,
                                open: u,
                                onClick: j,
                                className: (0, s.$)(k().menuButton, k().control),
                                icon: (0, a.jsx)(P.t, { size: 'xxs', variant: 'more' }),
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
                    let { className: r, children: L, track: R, contentLinesCount: E, overrideContextType: w } = e,
                        { from: P } = (0, A.f)(),
                        {
                            track: O,
                            paywall: { modal: D },
                        } = (0, I.g)(),
                        { formatMessage: M } = (0, o.A)(),
                        [B, V] = (0, l.useState)(!1),
                        [U, z] = (0, l.useState)(!1),
                        { sendLikeSearchFeedback: K, sendPlaySearchFeedback: Y, sendNavigateSearchFeedback: F } = (0, T.z)(),
                        H = (0, C.K)(R),
                        $ = (0, j.Z)(null != (i = null == (t = R.mainAlbum) ? void 0 : t.url) ? i : ''),
                        G = (0, j.Z)(R.url),
                        X = (0, n.g)(),
                        Q = (0, x.P)(),
                        Z = (0, m.L)(() => {
                            var e;
                            let t = M({ id: 'entity-names.track-name' }, { trackName: R.title }),
                                i = R.isLiked ? M({ id: 'entity-names.has-your-like' }) : '';
                            return ''
                                .concat(t, ' ')
                                .concat(null != (e = R.version) ? e : '', ' ')
                                .concat(i);
                        }),
                        {
                            isPlaying: q,
                            isCurrent: J,
                            togglePlay: ee,
                        } = (0, N.D)({
                            playContextParams: {
                                contextData: { type: c.K.Various, meta: { id: R.entityId }, from: P, overrideContextType: w },
                                queueParams: { index: 0 },
                                loadContextMeta: !0,
                            },
                            entityId: R.entityId,
                        }),
                        et = (0, d.c)(() => {
                            O.open({ trackId: R.id, albumId: R.albumId });
                        }),
                        ei = (0, d.c)(() => {
                            (B || q || (V(!0), null == Y || Y()), ee());
                        }),
                        ea = (0, h.c)({ album: R.mainAlbum, callback: $ }),
                        es = (0, g.w)({ track: R, callback: G }),
                        er = (0, g.w)({ track: R, callback: et }),
                        el = (0, g.w)({ track: R, callback: ei, isCurrent: J }),
                        eo = (0, b.N)(),
                        en = (0, d.c)(() => {
                            if (!Q()) {
                                if (eo) return void D.open();
                                (el(), q || X());
                            }
                        }),
                        ec = (0, d.c)(() => {
                            R.hasTrackLink && er();
                        }),
                        ed = (0, d.c)(() => {
                            (U || R.isLiked || (z(!0), null == K || K()), H());
                        }),
                        em = (0, d.c)((e) => {
                            var t;
                            if (R.hasTrackLink) {
                                (null == F || F(), es(e));
                                return;
                            }
                            R.hasAlbumLink && (null == (t = R.mainAlbum) ? void 0 : t.url) && ea(e);
                        }),
                        e_ = (0, m.L)(() => {
                            var e, t, i;
                            return R.hasTrackLink
                                ? (0, a.jsx)(y.N, {
                                      'aria-label': ''.concat(R.title, ' ').concat(null != (t = R.version) ? t : ''),
                                      className: k().titleLink,
                                      href: R.url,
                                      tabIndex: -1,
                                      onClick: em,
                                      children: R.title,
                                  })
                                : R.hasAlbumLink && (null == (e = R.mainAlbum) ? void 0 : e.url)
                                  ? (0, a.jsx)(y.N, {
                                        'aria-label': ''.concat(R.title, ' ').concat(null != (i = R.version) ? i : ''),
                                        className: k().titleLink,
                                        href: R.mainAlbum.url,
                                        tabIndex: -1,
                                        onClick: em,
                                        children: R.title,
                                    })
                                  : (0, a.jsx)(p.t, { className: k().title, variant: 'span', children: R.title });
                        }),
                        eu = (0, m.L)(() => {
                            var e, t;
                            let i = R.hasAlbumLink ? (null == (e = R.mainAlbum) ? void 0 : e.url) : void 0,
                                s = R.hasTrackLink ? R.url : i;
                            return s
                                ? (0, a.jsx)(y.N, {
                                      className: k().srTitleLink,
                                      href: s,
                                      onClick: em,
                                      children: ''.concat(R.title, ' ').concat(null != (t = R.version) ? t : ''),
                                  })
                                : null;
                        }),
                        ep = (0, m.L)(() => {
                            if (R.isAvailable) return (0, a.jsx)(W, { track: R, isPlaying: q, handleLikeButtonClick: ed, handlePlayButtonClick: en });
                        });
                    return (0, a.jsx)(_.M, {
                        className: (0, s.$)(k().root, r),
                        'aria-label': Z,
                        explicitMarkComponent: R.explicitDisclaimer && (0, a.jsx)(S.N, { getDescriptionTexts: R.getDescriptionTexts, variant: R.explicitDisclaimer }),
                        title: (0, a.jsxs)(p.t, {
                            className: (0, s.$)(k().titleContainer, { [k().titleContainer_withVersion]: R.version }),
                            variant: 'div',
                            type: 'entity',
                            size: 's',
                            weight: 'medium',
                            lineClamp: 2,
                            'aria-hidden': !!eu || void 0,
                            children: [e_, R.version && (0, a.jsx)(p.t, { className: k().version, variant: 'span', children: ' '.concat(R.version) })],
                        }),
                        srTitle: eu,
                        contentLinesCount: E,
                        view: (0, a.jsx)(u.t, {
                            className: k().cover,
                            radius: 'l',
                            withShadow: !0,
                            children: (0, a.jsxs)('div', {
                                className: (0, s.$)(k().coverBlock, { [k().coverBlock_withTrackLink]: R.hasTrackLink }),
                                onClick: ec,
                                children: [
                                    (0, a.jsx)(f.B, {
                                        className: k().image,
                                        src: R.coverUri,
                                        size: 200,
                                        fit: 'cover',
                                        alt: Z,
                                        withAvatarReplace: !0,
                                        isAvailable: R.isAvailableForInteraction,
                                        'aria-hidden': !0,
                                    }),
                                    ep,
                                ],
                            }),
                        }),
                        description: (0, a.jsx)(
                            v.i,
                            { className: k().artists, artists: R.artists, lineClamp: 1, linkClassName: k().artistLink, captionSize: 's', withLink: R.isNonUserGenerated },
                            R.getKey('description'),
                        ),
                        children: L,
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
                r = i(1952),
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
        67984: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => x, D: () => v });
            var a = i(88800),
                s = i(65724),
                r = i(11558),
                l = i(53548),
                o = i(33580),
                n = i(80822),
                c = i(94394),
                d = i(17392),
                m = i(58205),
                _ = i(18486),
                u = i(31764),
                p = i(44616),
                h = i.n(p),
                v = (function (e) {
                    return ((e.ONE = 'one'), (e.TWO = 'two'), e);
                })({});
            let C = (e) => {
                    let {
                            className: t,
                            forwardRef: i,
                            isShimmerVisible: p,
                            isColumnsShimmerVisible: v,
                            isHeaderWithoutControls: C,
                            maxColumnsCount: x,
                            carouselItemClassName: A,
                            carouselClassName: b,
                            children: j,
                            itemsCountPerColumn: T,
                            shimmer: N,
                            viewAllActionLink: I,
                            blockHeaderClassName: f,
                            additionalControl: S,
                            blockHeaderDescription: y,
                            blockHeaderTitle: g,
                            blockHeaderCoverUrl: L,
                            withBlockHeaderDescription: k,
                            withBlockHeaderCover: R,
                            blockHeaderHeadingVariant: E,
                            isShimmerActive: w,
                            shouldResetCarouselScroll: P,
                            beforeCarousel: O,
                            ...D
                        } = e,
                        [M, B] = (0, l.useState)(),
                        V = (0, l.useId)(),
                        U = (0, l.useRef)(null),
                        W = 'two' === x,
                        z = 'string' == typeof I ? String(I) : '',
                        K = null != v ? v : p,
                        Y = (0, l.useCallback)(
                            (e) => {
                                let t = (0, r.A)(e, T).slice(0, W ? 2 : 1);
                                return (
                                    1 === t.length ? B('one') : B('two'),
                                    t.map((e, t) => (0, a.jsx)('div', { className: h().column, 'data-test-id': d.S7.CAROUSEL_WITH_COLUMNS_BLOCK_COLUMN, children: e }, t))
                                );
                            },
                            [T, W],
                        ),
                        F = (0, l.useMemo)(() => {
                            if (K) return Y(Array.from({ length: 2 * T }, (e, t) => (0, l.cloneElement)(N, { key: t })));
                            return Y(j);
                        }, [j, Y, K, T, N]),
                        H = (0, l.useMemo)(
                            () =>
                                C
                                    ? null
                                    : (0, a.jsxs)('div', {
                                          className: h().controlsContainer,
                                          children: [S, (0, a.jsx)(u.X, { carouselRef: U, className: h().controls, backwardControlClassName: h().backwardControl })],
                                      }),
                            [S, C],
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
                                        coverUrl: L,
                                        title: g,
                                        description: y,
                                        className: f,
                                        labeledForId: V,
                                        viewAllActionLink: I,
                                        controls: H,
                                        isShimmerVisible: p,
                                        isShimmerActive: w,
                                        withDescription: k,
                                        withCover: R,
                                        headingVariant: E,
                                    }),
                                }),
                                O,
                                (0, a.jsx)(m.F, {
                                    itemClassName: (0, s.$)(h().item, h()['item_columns_'.concat(K && W ? 'two' : M)], A),
                                    className: b,
                                    ref: U,
                                    'aria-labelledby': V,
                                    'data-test-id': d.S7.CAROUSEL_WITH_COLUMNS_BLOCK_CAROUSEL,
                                    children: F,
                                }),
                            ],
                        })
                    );
                },
                x = (0, l.forwardRef)((e, t) => (0, a.jsx)(C, { forwardRef: t, ...e }));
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
                l = i(1952),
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
            i.d(t, { F: () => V });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                l = i(53548),
                o = i(50987),
                n = i(33580),
                c = i(80822),
                d = i(7600),
                m = i(84807),
                _ = i(17392),
                u = i(18593),
                p = i(18755),
                h = i(31006),
                v = i(71142),
                C = i(74402),
                x = i(15757),
                A = i(24767),
                b = i(13946),
                j = i(16717),
                T = i(44318),
                N = i(64284),
                I = i(98427),
                f = i(84384),
                S = i(54965),
                y = i(97361),
                g = i(99313),
                L = i(20585),
                k = i(39079),
                R = i(72288),
                E = i(90224),
                w = i(91292),
                P = i(16704),
                O = i(8299),
                D = i(9512),
                M = i(90865),
                B = i.n(M);
            let V = (0, r.PA)((e) => {
                var t;
                let { titleClassName: i, artistLinkClassName: r, clip: M, withVideo: V = !0, artistIdWithoutLink: U, shouldOpenModalOnCardClick: W = !0 } = e,
                    { fullscreenVideoPlayer: z } = (0, R.g)(),
                    { formatMessage: K } = (0, o.A)(),
                    Y = (0, T.C)(),
                    { from: F } = (0, f.f)({ pageId: I.b.VIDEO_PLAYER, contextId: z.state.contextId, contextType: u.K.Various, blockId: N.U.CLIPS }),
                    H = (0, y.P)(null != (t = M.duration) ? t : 0),
                    $ = (0, d.S)(),
                    G = (0, m.D)(),
                    { videoRef: X, handleMouseEnter: Q, handleMouseLeave: Z } = (0, D.s)(),
                    q = V && M.previewUrl,
                    J = (0, l.useMemo)(() => z.ids.indexOf(M.clipId), [z, M.clipId]),
                    { isPlaying: ee, togglePlay: et } = (0, k.D)({
                        playContextParams: {
                            contextData: { type: u.K.Various, meta: { id: g.H.VARIOUS_CLIP_CONTEXT }, from: F },
                            queueParams: { index: J },
                            entitiesData: z.entitiesData,
                            loadContextMeta: !1,
                        },
                        entityId: String(M.clipId),
                        sonataState: z.state,
                        playbackId: L.V.CLIP,
                    }),
                    ei = W ? M.url : (0, j.J)(z.ids, J),
                    ea = (0, p.c)(() => {
                        W ? (Y([M.clipId]), $({ to: c.AppScreen.VideoScreen })) : ee || et();
                    }),
                    es = (0, O.X)({ clip: M, callback: ea }),
                    er = K({ id: 'entity-names.clip-name' }, { clipName: M.title }),
                    el = (0, l.useId)(),
                    eo = M.isAvailable && M.isRestrictedByContentSettings,
                    en = (0, l.useMemo)(
                        () =>
                            !M.isAvailable || eo
                                ? (0, a.jsxs)(x.t, {
                                      radius: 'm',
                                      className: B().unavailableCover,
                                      children: [
                                          (0, a.jsx)(C.A, { className: B().image, iconVariant: 'unavailable', 'data-test-id': _.S7.ENTITY_COVER_FALLBACK_IMAGE }),
                                          eo &&
                                              (0, a.jsx)(h.t, {
                                                  className: B().restrictionButton,
                                                  variant: 'text',
                                                  withRipple: !1,
                                                  'aria-label': er,
                                                  'aria-describedby': el,
                                                  'aria-haspopup': 'dialog',
                                                  onClick: es,
                                                  'data-test-id': _.S7.ENTITY_COVER_BUTTON,
                                              }),
                                      ],
                                  })
                                : (0, a.jsxs)(x.t, {
                                      radius: 'm',
                                      className: (0, s.$)(B().view, B().cover),
                                      onMouseEnter: Q,
                                      onMouseLeave: Z,
                                      onClick: es,
                                      children: [
                                          q &&
                                              (0, a.jsx)('video', {
                                                  className: B().media,
                                                  ref: X,
                                                  poster: M.thumbnail && (0, n.oZ)(M.thumbnail, 1280),
                                                  playsInline: !0,
                                                  muted: !0,
                                                  loop: !0,
                                                  'aria-hidden': !0,
                                                  children: (0, a.jsx)('source', { src: M.previewUrl, type: 'video/mp4' }),
                                              }),
                                          M.thumbnail &&
                                              (0, a.jsx)(C._, {
                                                  className: B().image,
                                                  'aria-hidden': !0,
                                                  src: M.thumbnail,
                                                  fit: 'cover',
                                                  withAvatarReplace: !0,
                                                  size: 1280,
                                                  createUrlReplacer: n.oZ,
                                              }),
                                          void 0 !== M.duration &&
                                              (0, a.jsx)(A.t, {
                                                  role: 'text',
                                                  'aria-label': H,
                                                  variant: 'span',
                                                  className: B().duration,
                                                  type: 'entity',
                                                  size: 'xs',
                                                  weight: 'medium',
                                                  children: (0, a.jsx)('span', { 'aria-hidden': 'true', children: (0, S.E)(M.duration, M.duration) }),
                                              }),
                                          (0, a.jsx)(P.D, { variant: 'filled', className: B().playButton, onClick: es, iconSize: 'xl' }),
                                      ],
                                  }),
                        [H, M.isAvailable, M.thumbnail, M.previewUrl, M.duration, er, el, Q, Z, es, eo, q, X],
                    ),
                    ec = (0, l.useMemo)(
                        () =>
                            M.hasArtists
                                ? (0, a.jsx)(
                                      b.i,
                                      { linkClassName: (0, s.$)(B().artistLink, r), artists: M.artists, lineClamp: 1, withAllArtistsTitle: !0, artistIdWithoutLink: U },
                                      M.getKey('SeparatedArtists'),
                                  )
                                : null,
                        [U, M, r],
                    );
                return (0, a.jsx)(v.M, {
                    ref: G,
                    className: B().root,
                    explicitMarkComponent:
                        M.explicitDisclaimer &&
                        (0, a.jsx)('span', {
                            'aria-hidden': eo,
                            children: (0, a.jsx)(
                                E.N,
                                { id: el, getDescriptionTexts: M.getDescriptionTexts, variant: M.explicitDisclaimer, size: 'xxs' },
                                M.getKey('ExplicitMarkIcon'),
                            ),
                        }),
                    'aria-label': er,
                    srTitle: !eo && (0, a.jsx)(w.N, { className: B().srTitleLink, href: ei, onClick: es, children: er }),
                    title: (0, a.jsxs)(
                        A.t,
                        {
                            className: (0, s.$)(B().title, i),
                            variant: 'div',
                            type: 'entity',
                            size: 'm',
                            weight: 'medium',
                            lineClamp: 1,
                            'aria-hidden': !0,
                            children: [
                                (0, a.jsx)(w.N, {
                                    className: B().titleLink,
                                    href: ei,
                                    tabIndex: -1,
                                    'aria-label': er,
                                    onClick: es,
                                    'data-test-id': _.Kq.clip.CLIP_META_TITLE,
                                    children: M.title,
                                }),
                                M.version && (0, a.jsx)(A.t, { className: B().version, variant: 'span', children: ' '.concat(M.version) }),
                            ],
                        },
                        M.getKey('Title'),
                    ),
                    view: en,
                    description: ec,
                    'data-test-id': _.Kq.clip.CLIP_CARD,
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
            i.d(t, { X: () => A });
            var a = i(88800),
                s = i(65724),
                r = i(53548),
                l = i(50987),
                o = i(74648),
                n = i(33580),
                c = i(31006),
                d = i(19696),
                m = i(15757),
                _ = i(97674),
                u = i(24767),
                p = i(81877),
                h = i(91292),
                v = i(90285),
                C = i.n(v);
            let x = (e) => {
                    let { artist: t, goal: i, onNavigateToArtist: r, onNavigateToDonation: v, forwardRef: x, ...A } = e,
                        { formatMessage: b } = (0, l.A)();
                    return (0, a.jsxs)('div', {
                        ref: x,
                        className: (0, s.$)(C().root, C().donation),
                        ...(0, n.OZ)(A),
                        children: [
                            (0, a.jsx)(m.t, {
                                radius: 'round',
                                className: C().cover,
                                children: (0, a.jsx)(h.N, {
                                    href: t.url,
                                    onClick: r,
                                    'aria-label': b({ id: 'entity-names.artist-name' }, { artistName: t.name }),
                                    children: (0, a.jsx)(p.B, {
                                        className: C().image,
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
                                className: C().container,
                                children: [
                                    (0, a.jsxs)('div', {
                                        className: C().text,
                                        children: [
                                            (0, a.jsx)(_.t, { variant: 'span', size: 'xs', weight: 'bold', lineClamp: 2, className: C().artist, children: t.name }),
                                            (0, a.jsx)(u.t, {
                                                variant: 'span',
                                                type: 'text',
                                                size: 'l',
                                                weight: 'medium',
                                                lineClamp: 2,
                                                className: C().goal,
                                                children: i,
                                            }),
                                        ],
                                    }),
                                    (0, a.jsxs)(c.t, {
                                        role: 'link',
                                        size: 's',
                                        color: 'secondary',
                                        onClick: v,
                                        className: C().label,
                                        withRipple: !1,
                                        children: [
                                            (0, a.jsx)(d.t, { variant: 'ruble', size: 'xxxs' }),
                                            (0, a.jsx)(u.t, {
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
                A = (0, r.forwardRef)((e, t) => (0, a.jsx)(x, { forwardRef: t, ...e }));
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
                o = i(24767),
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
                        (0, a.jsx)(o.t, {
                            variant: 'div',
                            size: 'xs',
                            weight: 'bold',
                            className: (0, s.$)(d().month, c),
                            'data-test-id': l.OA.concert.CONCERT_DATE_MONTH,
                            children: v,
                        }),
                        (0, a.jsx)(o.t, {
                            variant: 'div',
                            className: (0, s.$)(d().day, m),
                            'data-test-id': l.OA.concert.CONCERT_DATE_DAY,
                            children: h(t, { day: 'numeric' }),
                        }),
                        u &&
                            (0, a.jsx)(o.t, {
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
            var a = i(58522);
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
            var a = i(18755),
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
                s = i(18755);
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
                s = i(1952),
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
                l = i(33580),
                o = i(58205),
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
                            children: C,
                            ...x
                        } = e,
                        A = (0, r.useId)(),
                        b = (0, r.useRef)(null);
                    return (0, a.jsxs)('section', {
                        ref: i,
                        className: (0, s.$)(m().root, t),
                        ...(0, l.OZ)(x),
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
                            (0, a.jsx)(o.F, { ref: b, itemClassName: (0, s.$)(m().item, m().important), className: _, 'aria-labelledby': A, children: C }),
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
            var a = i(27277);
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
                o = i(99150),
                n = i(74402),
                c = i(15757),
                d = i(24767),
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
                                children: (0, a.jsx)(d.t, {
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
                                    (0, a.jsx)(n._, {
                                        src: _[2],
                                        withAvatarReplace: !0,
                                        fit: 'contain',
                                        className: u().cover,
                                        size: p,
                                        'data-test-id': l.OA.mix.MIX_CARD_COVER_IMAGE_3,
                                    }),
                                    (0, a.jsx)(n._, {
                                        src: _[1],
                                        withAvatarReplace: !0,
                                        fit: 'contain',
                                        className: u().cover,
                                        size: p,
                                        'data-test-id': l.OA.mix.MIX_CARD_COVER_IMAGE_2,
                                    }),
                                    (0, a.jsx)(n._, {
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
                r = i(1952),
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
                m = i(91927),
                _ = i(31006),
                u = i(19696),
                p = i(24767),
                h = i(29595),
                v = i(74965),
                C = i(72288),
                x = i(67174),
                A = i(66943),
                b = i(96825),
                j = i.n(b);
            let T = (0, r.PA)((e) => {
                let { className: t } = e,
                    { formatMessage: i } = (0, o.A)(),
                    { createPlaylist: r } = (0, C.g)(),
                    { notify: b } = (0, v.l)(),
                    T = (0, c.useRouter)(),
                    N = (0, l.useRef)(!1),
                    I = (0, l.useCallback)(async () => {
                        if (N.current) return;
                        N.current = !0;
                        let e = await r.create({ title: i({ id: 'entity-names.new-playlist' }), visibility: m.L.PUBLIC });
                        if (e) {
                            let { href: t } = (0, x.u)('/playlists/:playlistUuid', { params: { playlistUuid: e } });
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
                            (0, a.jsx)(_.t, {
                                className: j().button,
                                icon: (0, a.jsx)(u.t, { className: j().icon, variant: 'add', size: 'l' }),
                                radius: 's',
                                'aria-label': i({ id: 'playlist-actions.create-playlist' }),
                                onClick: I,
                                flexIcon: !0,
                                isBlock: !0,
                                'data-test-id': d.OA.playlist.CREATE_PLAYLIST_BUTTON,
                            }),
                            (0, a.jsx)(p.t, {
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
            i.d(t, { z: () => y });
            var a = i(88800),
                s = i(53548),
                r = i(80822),
                l = i(37848),
                o = i(94394),
                n = i(18755),
                c = i(65840),
                d = i(98427),
                m = i(72288),
                _ = i(65724),
                u = i(84961),
                p = i(17533),
                h = i(17392),
                v = i(85873),
                C = i(6900),
                x = i(8655),
                A = i(29126),
                b = i.n(A),
                j = i(50987),
                T = i(78126),
                N = i(31006),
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
                                (0, a.jsx)(N.t, {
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
                S = (0, u.PA)((e) => {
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
                            className: (0, _.$)(b().root, (0, C.J)(x.S.Dark)),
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
                y = () => {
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
                        C = (0, n.c)((e) => {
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
                                            children: (0, a.jsx)(S, { open: i, onOpenChange: C, onPlayAfterAwake: v }),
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
                restrictionButton: 'ClipCard_restrictionButton__NeMzf',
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
            i.d(t, { N: () => q });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                l = i(53548),
                o = i(50987),
                n = i(33580),
                c = i(80822),
                d = i(7600),
                m = i(84807),
                _ = i(17392),
                u = i(18593),
                p = i(18755),
                h = i(65840),
                v = i(70471),
                C = i(31006),
                x = i(74402),
                A = i(15757),
                b = i(24767),
                j = i(13946),
                T = i(44318),
                N = i(64284),
                I = i(98427),
                f = i(84384),
                S = i(54965),
                y = i(97361),
                g = i(55693),
                L = i(99313),
                k = i(20585),
                R = i(39079),
                E = i(72288),
                w = i(62270),
                P = i.n(w),
                O = i(76816),
                D = i(8990),
                M = i(16704),
                B = i(8299),
                V = i(9512),
                U = i(90865),
                W = i.n(U),
                z = i(19696),
                K = i(38769),
                Y = i(49738),
                F = i(64546),
                H = i(777),
                $ = i(57899),
                G = i.n($);
            let X = (0, r.PA)((e) => {
                let { className: t, clip: i, likeIconSize: r = 'xxs' } = e,
                    { user: o } = (0, E.g)(),
                    { sendLikeSearchFeedback: n } = (0, g.z)(),
                    c = (0, K.K)(i),
                    [d, m] = (0, l.useState)(!1),
                    [u, h] = (0, l.useState)(!1),
                    v = (0, p.c)(() => {
                        (d || i.isLiked || (m(!0), null == n || n()), c());
                    });
                return (0, a.jsx)('div', {
                    className: (0, s.$)(G().root, G().controls, t, { [G().controls_disabled]: !i.isAvailable }),
                    children:
                        i.isAvailable &&
                        (0, a.jsxs)(a.Fragment, {
                            children: [
                                (0, a.jsx)(F.WithOffline, {
                                    fallback: (0, a.jsx)(Y.c, {
                                        size: 'xs',
                                        iconSize: r,
                                        className: (0, s.$)(G().item, G().likeIcon),
                                        isLiked: i.isLiked,
                                        onClick: v,
                                        disabled: !o.isAuthorized,
                                    }),
                                }),
                                (0, a.jsx)(H.z, {
                                    placement: 'top-start',
                                    icon: (0, a.jsx)(z.t, { variant: 'more', size: 'xs' }),
                                    size: 'xs',
                                    clip: i,
                                    className: (0, s.$)(G().contextMenu, { [G().contextMenu_visible]: u }),
                                    onOpenChange: h,
                                    open: u,
                                    'data-test-id': _.Kq.clip.CLIP_CONTEXT_MENU_BUTTON,
                                }),
                            ],
                        }),
                });
            });
            var Q = i(61849),
                Z = i.n(Q);
            let q = (0, r.PA)((e) => {
                var t;
                let { clip: i, className: r, coverClassName: w, playButtonIconSize: U = 'xs', likeIconSize: z, shouldShowTimecode: K = !1 } = e,
                    { fullscreenVideoPlayer: Y } = (0, E.g)(),
                    { formatMessage: F } = (0, o.A)(),
                    H = (0, y.P)(null != (t = i.duration) ? t : 0),
                    $ = (0, d.S)(),
                    G = (0, m.D)(),
                    { from: Q } = (0, f.f)({ pageId: I.b.VIDEO_PLAYER, contextId: Y.state.contextId, contextType: u.K.Various, blockId: N.U.CLIPS }),
                    [q, J] = (0, l.useState)(!1),
                    { sendNavigateSearchFeedback: ee, sendPlaySearchFeedback: et } = (0, g.z)(),
                    ei = (0, T.C)(),
                    { videoRef: ea, handleMouseEnter: es, handleMouseLeave: er } = (0, V.s)(),
                    el = (0, l.useMemo)(() => Y.ids.indexOf(i.clipId), [Y, i.clipId]),
                    { isPlaying: eo } = (0, R.D)({
                        playContextParams: {
                            contextData: { type: u.K.Various, meta: { id: L.H.VARIOUS_CLIP_CONTEXT }, from: Q },
                            queueParams: { index: el },
                            entitiesData: Y.entitiesData,
                            loadContextMeta: !1,
                        },
                        entityId: String(i.clipId),
                        sonataState: Y.state,
                        playbackId: k.V.CLIP,
                    }),
                    en = (0, p.c)(() => {
                        (ei([i.clipId]), q || eo || (J(!0), null == et || et()), null == ee || ee(), $({ to: c.AppScreen.VideoScreen }));
                    }),
                    ec = (0, B.X)({ clip: i, callback: en }),
                    ed = (0, p.c)((e) => {
                        ((0, v.P)(e, P().ripple), ec(e));
                    }),
                    em = (0, p.c)((e) => {
                        (e.stopPropagation(), ec(e));
                    }),
                    e_ = (0, h.L)(() =>
                        (0, a.jsx)(b.t, {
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
                    eu = (0, l.useCallback)(
                        (e, t) => {
                            var s;
                            return (null == (s = i.artists) ? void 0 : s.length)
                                ? (0, a.jsx)(j.i, { linkClassName: e, captionClassName: t, artists: i.artists, lineClamp: 1 })
                                : null;
                        },
                        [i.artists],
                    ),
                    ep = F({ id: 'entity-names.clip-name' }, { clipName: i.title }),
                    eh = i.isAvailable && i.isRestrictedByContentSettings,
                    ev = !i.isAvailable || eh,
                    eC = (0, h.L)(() =>
                        ev
                            ? (0, a.jsxs)(A.t, {
                                  className: (0, s.$)(Z().cover, !i.isAvailable && Z().unavailable, w),
                                  radius: 'xs',
                                  children: [
                                      (0, a.jsx)(x.A, {
                                          className: W().image,
                                          iconVariant: 'unavailable',
                                          iconSize: 'xs',
                                          'data-test-id': _.S7.ENTITY_COVER_FALLBACK_IMAGE,
                                      }),
                                      eh
                                          ? (0, a.jsx)(C.t, {
                                                className: W().restrictionButton,
                                                variant: 'text',
                                                radius: 'xs',
                                                withRipple: !1,
                                                'aria-label': ep,
                                                'aria-haspopup': 'dialog',
                                                onClick: em,
                                                'data-test-id': _.S7.ENTITY_COVER_BUTTON,
                                            })
                                          : (0, a.jsx)(M.D, { variant: 'filled', className: W().playButton, iconSize: U, disabled: !0 }),
                                  ],
                              })
                            : (0, a.jsxs)(A.t, {
                                  className: (0, s.$)(Z().cover, W().cover, W().cover_withoutOffset, w),
                                  radius: 'xs',
                                  onMouseEnter: es,
                                  onMouseLeave: er,
                                  children: [
                                      i.previewUrl &&
                                          (0, a.jsx)('video', {
                                              className: W().media,
                                              ref: ea,
                                              poster: i.thumbnail && (0, n.oZ)(i.thumbnail, 80),
                                              playsInline: !0,
                                              muted: !0,
                                              loop: !0,
                                              'aria-hidden': !0,
                                              children: (0, a.jsx)('source', { src: i.previewUrl, type: 'video/mp4' }),
                                          }),
                                      i.thumbnail &&
                                          (0, a.jsx)(x._, {
                                              className: W().image,
                                              src: i.thumbnail,
                                              fit: 'cover',
                                              withAvatarReplace: !0,
                                              size: 80,
                                              createUrlReplacer: n.oZ,
                                              alt: ep,
                                          }),
                                      void 0 !== i.duration &&
                                          K &&
                                          (0, a.jsx)(b.t, {
                                              variant: 'span',
                                              className: (0, s.$)(W().duration, Z().duration),
                                              type: 'entity',
                                              size: 'xs',
                                              weight: 'medium',
                                              role: 'text',
                                              'aria-label': H,
                                              children: (0, a.jsx)('span', { 'aria-hidden': 'true', children: (0, S.E)(i.duration, i.duration) }),
                                          }),
                                      (0, a.jsx)(M.D, { variant: 'filled', className: W().playButton, onClick: ec, iconSize: U }),
                                  ],
                              }),
                    );
                return (0, a.jsxs)(D.C, {
                    ref: G,
                    className: (0, s.$)(P().root, { [P().root_disabled]: !i.isAvailable }, Z().root, r),
                    onClick: ed,
                    'data-test-id': _.Kq.clip.HORIZONTAL_CLIP_CARD,
                    children: [
                        eC,
                        (0, a.jsx)(O.r, {
                            isDisabled: ev,
                            title: e_,
                            artistsComponent: eu,
                            getDescriptionTexts: i.getDescriptionTexts,
                            explicitMarkVariant: i.explicitDisclaimer,
                            isLiked: i.isLiked,
                        }),
                        !i.isRestrictedByContentSettings && (0, a.jsx)(X, { className: P().controlsBar, clip: i, likeIconSize: z }),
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
                o = i(80822),
                n = i(94394),
                c = i(58205),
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
                            artistIdWithoutLink: C,
                            withVideo: x = !0,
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
                                                  withVideo: x,
                                                  artistIdWithoutLink: C,
                                                  shouldOpenModalOnCardClick: b,
                                              }),
                                          },
                                          e.clipId,
                                      ),
                                  );
                        }, [i, r, p, h, C, x, A, b]);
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
                return ((e.DISLIKED_TRACKS = 'disliked-tracks'), (e.VARIOUS_CLIP_CONTEXT = 'various-clip-context'), e);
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

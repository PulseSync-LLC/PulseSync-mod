(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9017],
    {
        3150: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => s });
            var s = (function (e) {
                return (
                    (e.YANDEX = 'YANDEX'),
                    (e.YANDEX_PROJECTS = 'YANDEX_PROJECTS'),
                    (e.COPYRIGHT_HOLDER = 'COPYRIGHT_HOLDER'),
                    (e.AGREEMENT = 'AGREEMENT'),
                    (e.RECOMMENDATION_RULES = 'RECOMMENDATION_RULES'),
                    (e.HELP = 'HELP'),
                    (e.PRIVACY_POLICY = 'PRIVACY_POLICY'),
                    (e.PAYWALL_SUBSCRIPTION_TERMS = 'PAYWALL_SUBSCRIPTION_TERMS'),
                    (e.PAYWALL_PRIVILEGE_TERMS = 'PAYWALL_PRIVILEGE_TERMS'),
                    (e.PAYWALL_CASHBACK_TERMS = 'PAYWALL_CASHBACK_TERMS'),
                    (e.PAYWALL_PROMOTION_TERMS = 'PAYWALL_PROMOTION_TERMS'),
                    (e.PAYWALL_SUPPORT = 'PAYWALL_SUPPORT'),
                    (e.PAYWALL_YANDEX_PROJECTS = 'PAYWALL_YANDEX_PROJECTS'),
                    e
                );
            })({});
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
        4370: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => l });
            var s = i(67174);
            let l = {
                main: (0, s.u)('/'),
                chart: (0, s.u)('/chart'),
                chartPodcasts: (0, s.u)('/chart/podcasts'),
                collection: (0, s.u)('/collection'),
                collectionAlbums: (0, s.u)('/collection/albums'),
                collectionArtists: (0, s.u)('/collection/artists'),
                collectionClips: (0, s.u)('/collection/clips'),
                collectionDislikes: (0, s.u)('/collection/dislikes'),
                collectionKids: (0, s.u)('/collection/kids'),
                collectionKidsAlbums: (0, s.u)('/collection/kids/albums'),
                collectionKidsPlaylists: (0, s.u)('/collection/kids/playlists'),
                collectionKidsTracks: (0, s.u)('/collection/kids/tracks'),
                collectionNonMusic: (0, s.u)('/collection/non-music'),
                collectionNonMusicLiked: (0, s.u)('/collection/non-music/liked'),
                collectionVibeRooms: (0, s.u)('/collection/multivibes'),
                collectionVibes: (0, s.u)('/collection/vibes'),
                collectionPlaylists: (0, s.u)('/collection/playlists'),
                collectionPlaylistsCreated: (0, s.u)('/collection/playlists/created'),
                collectionPlaylistsLiked: (0, s.u)('/collection/playlists/liked'),
                collectionShelf: (0, s.u)('/collection/shelf'),
                collectionShelfLiked: (0, s.u)('/collection/shelf/liked'),
                collectionShelfNewEpisodes: (0, s.u)('/collection/shelf/new-episodes'),
                collectionShelfRecentlyPlayed: (0, s.u)('/collection/shelf/recently-played'),
                concerts: (0, s.u)('/concerts'),
                kids: (0, s.u)('/kids'),
                mixes: (0, s.u)('/mixes'),
                musicHistory: (0, s.u)('/music-history'),
                muzmarket: (0, s.u)('/muzmarket'),
                mymusic: (0, s.u)('/mymusic'),
                mymusicDownloadsTracks: (0, s.u)('/mymusic/downloads/tracks'),
                multivibe: (0, s.u)('/multivibe'),
                nonMusic: (0, s.u)('/non-music'),
                pay: (0, s.u)('/pay'),
                userSlides: (0, s.u)('/slides/user'),
                search: (0, s.u)('/search'),
                searchHistory: (0, s.u)('/search/history'),
                settings: (0, s.u)('/settings'),
                video: (0, s.u)('/video'),
            };
        },
        6322: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => r });
            var s = i(88800),
                l = i(15077),
                n = i(33719);
            let r = (e) => {
                let { playlist: t, closeToast: i } = e;
                return (0, s.jsx)(n.k, {
                    closeToast: i,
                    entityVariant: l.c.PLAYLIST,
                    entityUrl: t.url,
                    coverUri: t.coverUri,
                    entityTitle: t.title,
                    isPinned: t.isPinned,
                    radius: 's',
                });
            };
        },
        9184: (e) => {
            e.exports = {
                root: 'SomethingWentWrong_root__d77VJ',
                content: 'SomethingWentWrong_content__8_YkJ',
                content_shrink: 'SomethingWentWrong_content_shrink__GOR_7',
                navigation: 'SomethingWentWrong_navigation__a8eMG',
                navigation_desktop: 'SomethingWentWrong_navigation_desktop__WGGBX',
                icon: 'SomethingWentWrong_icon__f15_y',
                title: 'SomethingWentWrong_title__Kn89B',
                important: 'SomethingWentWrong_important__namIb',
                text: 'SomethingWentWrong_text__KEfGc',
                button: 'SomethingWentWrong_button__dmh7t',
            };
        },
        9492: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => m });
            var s = i(88800),
                l = i(65724),
                n = i(53548),
                r = i(50987),
                a = i(74648),
                o = i(17392),
                c = i(31006),
                u = i(19696),
                d = i(24767),
                _ = i(59304),
                p = i(4044),
                y = i.n(p);
            let m = (e) => {
                let { reloadBlocks: t, closeToast: i } = e,
                    p = (0, n.useRef)(null),
                    { formatMessage: m } = (0, r.A)();
                (0, n.useEffect)(() => {
                    var e;
                    null == (e = p.current) || e.focus({ preventScroll: !0 });
                }, []);
                let g = (0, n.useMemo)(
                    () =>
                        (0, s.jsxs)('div', {
                            className: y().message,
                            'data-test-id': o.S7.NOTIFICATION_RELOAD_BLOCKS,
                            children: [
                                (0, s.jsx)(d.t, {
                                    className: y().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    children: (0, s.jsx)(a.A, { id: 'error-messages.error-load-part-page' }),
                                }),
                                (0, s.jsx)(c.t, {
                                    ref: p,
                                    className: y().button,
                                    onClick: t,
                                    variant: 'text',
                                    'aria-label': m({ id: 'interface-actions.reload-part-page' }),
                                    icon: (0, s.jsx)(u.t, { variant: 'reset', size: 'xxs', className: y().icon }),
                                }),
                            ],
                        }),
                    [m, t],
                );
                return (0, s.jsx)(_.$, { className: (0, l.$)(y().root, y().important), message: g, closeToast: i });
            };
        },
        9618: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => n });
            var s = i(53548),
                l = i(72288);
            let n = () => {
                var e;
                let {
                        modals: { buySubscriptionModal: t },
                        user: i,
                        settings: n,
                        familyInvite: r,
                        freeAccess: a,
                    } = (0, l.g)(),
                    o = null == (e = n.browserInfo) ? void 0 : e.isTouch,
                    c = r.modal.isOpened;
                return (0, s.useMemo)(
                    () => ({
                        showBuySubscriptionModal: t.open,
                        hideBuySubscriptionModal: t.close,
                        shouldShowBuySubscriptionModal: (a.isFreeWebUser || !i.isAuthorized) && !!o && !c,
                    }),
                    [t.close, t.open, a.isFreeWebUser, o, i.isAuthorized, c],
                );
            };
        },
        11006: (e) => {
            e.exports = {
                root: 'Footer_root__ugyur',
                root_withOffsetForDeeplink: 'Footer_root_withOffsetForDeeplink__qcs6U',
                important: 'Footer_important__mCXZp',
                links: 'Footer_links__3kOY7',
                list: 'Footer_list__0sCXQ',
                copyrights: 'Footer_copyrights__IsnbJ',
                link: 'Footer_link__av50q',
                copyrightLink: 'Footer_copyrightLink__6NOkg',
                yandexMusicLink: 'Footer_yandexMusicLink__k7ILf',
                explicitText: 'Footer_explicitText__Px3wr',
                text: 'Footer_text__lMPwl',
                empty: 'Footer_empty__RR_zf',
            };
        },
        14847: (e, t, i) => {
            'use strict';
            i.d(t, { SomethingWentWrong: () => N });
            var s = i(88800),
                l = i(65724),
                n = i(84961),
                r = i(53548),
                a = i(74648);
            i(30282);
            var o = i(80822),
                c = i(78126),
                u = i(17533),
                d = i(37848),
                _ = i(31006),
                p = i(19696),
                y = i(97674),
                m = i(24767),
                g = i(44230),
                x = i(4370),
                h = i(72288),
                v = i(97956),
                S = i(16689),
                L = i(74402),
                A = i(78940);
            let k = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var C = i(96856),
                P = i.n(C);
            let f = (0, n.PA)((e) => {
                let { className: t, withBackwardControl: i = !0, onBack: n } = e,
                    { slam: r } = (0, h.g)(),
                    { contentRef: o } = (0, g.g)(),
                    c = (0, A.Z)(x.Z.mymusicDownloadsTracks.href);
                return (0, s.jsxs)('div', {
                    className: (0, l.$)(P().root, t),
                    children: [
                        i &&
                            (0, s.jsx)(S.L, {
                                withBackwardFallback: '/',
                                className: (0, l.$)(P().navigation, { [P().navigation_desktop]: !o }),
                                withForwardControl: !1,
                                onBackwardClick: n,
                            }),
                        (0, s.jsxs)('div', {
                            className: (0, l.$)(P().content, { [P().content_shrink]: !i }),
                            children: [
                                (0, s.jsx)(L._, { className: P().image, src: k.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, s.jsxs)('div', {
                                    className: P().message,
                                    children: [
                                        (0, s.jsx)(y.t, {
                                            className: P().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, s.jsx)(a.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, s.jsx)(m.t, {
                                            className: P().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, s.jsx)(a.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                r.hasDownloadedTracks &&
                                    (0, s.jsx)(_.t, {
                                        className: P().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, s.jsx)(m.t, {
                                            className: P().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, s.jsx)(a.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var j = i(9184),
                T = i.n(j);
            let E = (0, n.PA)((e) => {
                    let { className: t, withBackwardControl: i = !0, onBack: n } = e,
                        d = (0, r.useContext)(h.P),
                        { contentRef: L } = (0, g.g)(),
                        A = null == d ? void 0 : d.experiments.checkExperiment(v.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let k = (0, u.I)(),
                        C = (0, r.useCallback)(() => {
                            (k({
                                actionType: o.ActionType.Refresh,
                                userInteractionType: o.UserInteractionType.Tap,
                                entityType: o.EntityTypes.Error,
                                entityId: o.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = x.Z.main.href));
                        }, [k]);
                    return A
                        ? (0, s.jsx)(f, { className: t, withBackwardControl: i, onBack: n })
                        : (0, s.jsxs)('div', {
                              className: (0, l.$)(T().root, t),
                              children: [
                                  i &&
                                      (0, s.jsx)(S.L, {
                                          withBackwardFallback: '/',
                                          className: (0, l.$)(T().navigation, { [T().navigation_desktop]: !L }),
                                          withForwardControl: !1,
                                          onBackwardClick: n,
                                      }),
                                  (0, s.jsxs)('div', {
                                      className: (0, l.$)(T().content, { [T().content_shrink]: !i }),
                                      children: [
                                          (0, s.jsx)(p.t, { className: T().icon, variant: 'attention', size: 'xxl' }),
                                          (0, s.jsx)(y.t, {
                                              className: (0, l.$)(T().title, T().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, s.jsx)(a.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, s.jsxs)(m.t, {
                                              className: (0, l.$)(T().text, T().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, s.jsx)(a.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, s.jsx)(_.t, {
                                              onClick: C,
                                              className: T().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, s.jsxs)(m.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, s.jsx)(a.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                N = (e) =>
                    (0, s.jsx)(d.a, {
                        pageId: o.AppScreen.ErrorScreen,
                        pageStyle: o.PageStyles.Fullscreen,
                        pagePlacement: o.PagePlacements.Fullscreen,
                        mainObjectType: o.DomainObjectType.NonApplicable,
                        mainObjectId: o.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, s.jsx)(E, { ...e }),
                    });
            N.displayName = 'SomethingWentWrong';
        },
        15425: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => o });
            var s = i(88800),
                l = i(74648),
                n = i(17392),
                r = i(19696),
                a = i(42551);
            let o = (e) => {
                let { onClick: t, className: i, disabled: o } = e;
                return (0, s.jsx)(a.Dr, {
                    className: i,
                    onClick: t,
                    icon: (0, s.jsx)(r.t, { variant: 'trailer', size: 'xxs' }),
                    disabled: o,
                    'data-test-id': n.S7.CONTEXT_MENU_TRAILER_BUTTON,
                    children: (0, s.jsx)(l.A, { id: 'entity-names.trailer' }),
                });
            };
        },
        15979: (e) => {
            e.exports = {
                message: 'EditorsFeaturesNotification_message__Q__9v',
                text: 'EditorsFeaturesNotification_text__b79yA',
                title: 'EditorsFeaturesNotification_title__BuJZ_',
                link: 'EditorsFeaturesNotification_link__deYjx',
                playlistTitle: 'EditorsFeaturesNotification_playlistTitle__Hv7bZ',
                image: 'EditorsFeaturesNotification_image__AidPK',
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
        17533: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => d });
            var s = i(53548),
                l = i(97342),
                n = i(58779),
                r = i(21450),
                a = i(98504),
                o = i(64179),
                c = i(21646),
                u = i(61647);
            let d = (0, n.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, s.useContext)(r.I),
                    { hash: t } = (0, o.g)(),
                    { screen: i, tab: n } = (0, c.j)();
                return (0, u.c)((s) => {
                    e &&
                        i &&
                        void 0 !== t &&
                        (0, l.rw)(e, {
                            ...s,
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            skeletonId: i.skeletonId,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            ...(n ?? a.Ve),
                        });
                });
            });
        },
        17657: (e) => {
            e.exports = {
                root: 'PlaylistCard_root__i3pR4',
                srTitleLink: 'PlaylistCard_srTitleLink__Gg2Dy',
                controls: 'PlaylistCard_controls__Ej8Rz',
                cover: 'PlaylistCard_cover__tpK5L',
                coverBlock: 'PlaylistCard_coverBlock__1slsN',
                image: 'PlaylistCard_image__Li6oy',
                titleLink: 'PlaylistCard_titleLink__H8qEc',
                artists: 'PlaylistCard_artists__HtVIF',
                artistLink: 'PlaylistCard_artistLink__jx3KB',
                playButton: 'PlaylistCard_playButton__eaduk',
                likeButton: 'PlaylistCard_likeButton__RYXJz',
                menuButton: 'PlaylistCard_menuButton__jFcWr',
                pinButton: 'PlaylistCard_pinButton__jhWnL',
                trailerButton: 'PlaylistCard_trailerButton__Qjg_U',
                control: 'PlaylistCard_control__73YUq',
            };
        },
        18835: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 81776));
        },
        22505: (e, t, i) => {
            'use strict';
            i.d(t, { d: () => w });
            var s = i(88800),
                l = i(84961),
                n = i(50987),
                r = i(30282),
                a = i(17392),
                o = i(42551),
                c = i(72288),
                u = i(46936),
                d = i(53548),
                _ = i(29595),
                p = i(74965),
                y = i(27506),
                m = i(74648),
                g = i(24767),
                x = i(59304),
                h = i(52424),
                v = i.n(h);
            let S = (e) => {
                    let { closeToast: t } = e;
                    return (0, s.jsx)(x.$, {
                        message: (0, s.jsx)(g.t, {
                            className: v().message,
                            variant: 'div',
                            type: 'controls',
                            size: 'm',
                            children: (0, s.jsx)(m.A, { id: 'playlist-errors.failed-part-tracks-download-xlsx' }),
                        }),
                        closeToast: t,
                    });
                },
                L = (e) => {
                    let { closeToast: t } = e;
                    return (0, s.jsx)(x.$, {
                        message: (0, s.jsx)(g.t, {
                            className: v().message,
                            variant: 'div',
                            type: 'controls',
                            size: 'm',
                            children: (0, s.jsx)(m.A, { id: 'playlist-errors.failed-download-xlsx' }),
                        }),
                        closeToast: t,
                    });
                };
            var A = i(15979),
                k = i.n(A);
            let C = (e) => {
                    let { closeToast: t } = e;
                    return (0, s.jsx)(x.$, {
                        message: (0, s.jsx)(g.t, {
                            variant: 'div',
                            size: 'm',
                            className: k().text,
                            children: (0, s.jsx)(m.A, { id: 'notifications-info.xlsx-success' }),
                        }),
                        closeToast: t,
                        coverRadius: 's',
                    });
                },
                P = () =>
                    (0, s.jsx)(x.$, {
                        message: (0, s.jsx)(g.t, {
                            variant: 'div',
                            size: 'm',
                            className: k().text,
                            children: (0, s.jsx)(m.A, { id: 'notifications-info.xlsx-loading' }),
                        }),
                        coverRadius: 's',
                    }),
                f = function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 40,
                        { fullscreenPlayer: t, playlist: i } = (0, c.g)(),
                        { notify: l, dismiss: n } = (0, p.l)(),
                        r = (0, d.useRef)(null),
                        a = t.isOpened ? _.u.FULLSCREEN_INFO : _.u.INFO;
                    return (0, d.useCallback)(async () => {
                        ((r.current = l((0, s.jsx)(P, {}), { containerId: a, autoClose: !1 })),
                            await i.editorFeature.getAllPlaylistItems({ batchSize: e }),
                            (await i.editorFeature.exportToExcel()) === y.F.OK
                                ? i.areAllTracksUploaded
                                    ? l((0, s.jsx)(C, {}), { containerId: a })
                                    : l((0, s.jsx)(S, {}), { containerId: t.isOpened ? _.u.FULLSCREEN_ERROR : _.u.ERROR, autoClose: !1 })
                                : l((0, s.jsx)(L, {}), { containerId: t.isOpened ? _.u.FULLSCREEN_ERROR : _.u.ERROR, autoClose: !1 }),
                            n({ notificationId: r.current, forceClose: !0 }));
                    }, [e, n, t.isOpened, a, l, i.areAllTracksUploaded, i.editorFeature]);
                };
            var j = i(65724),
                T = i(19696),
                E = i(74406),
                N = i.n(E);
            let R = (e) => {
                    let { text: t, onClick: i, isDisabled: l, className: n, isActive: r, 'aria-label': a } = e;
                    return (0, s.jsxs)(o.Dr, {
                        className: (0, j.$)(n, N().menuItem),
                        onClick: i,
                        disabled: l,
                        isSubMenu: !0,
                        children: [
                            (0, s.jsx)(g.t, { variant: 'div', size: 'm', lineClamp: 1, children: t }),
                            r && (0, s.jsx)(T.t, { className: N().icon, size: 'xxxs', variant: 'check', 'aria-label': a }),
                        ],
                    });
                },
                I = (0, l.PA)(() => {
                    let {
                            playlist: { editorFeature: e },
                        } = (0, c.g)(),
                        { toggleShouldShowDuplicate: t, shouldShowDuplicate: i } = e,
                        { formatMessage: l } = (0, n.A)();
                    return (0, s.jsx)(R, {
                        'aria-label': l({ id: 'entity-names.editor-feature-is-show' }),
                        text: l({ id: 'interface-actions.show-duplicates' }),
                        onClick: t,
                        isActive: i,
                    });
                }),
                b = (0, l.PA)(() => {
                    let {
                            playlist: { editorFeature: e },
                        } = (0, c.g)(),
                        { toggleShouldShowGenre: t, shouldShowGenre: i } = e,
                        { formatMessage: l } = (0, n.A)();
                    return (0, s.jsx)(R, {
                        'aria-label': l({ id: 'entity-names.editor-feature-is-show' }),
                        text: l({ id: 'interface-actions.show-genres' }),
                        onClick: t,
                        isActive: i,
                    });
                }),
                Y = (0, l.PA)(() => {
                    let {
                            playlist: { editorFeature: e },
                        } = (0, c.g)(),
                        { toggleShouldShowMajor: t, shouldShowMajor: i } = e,
                        { formatMessage: l } = (0, n.A)();
                    return (0, s.jsx)(R, {
                        'aria-label': l({ id: 'entity-names.editor-feature-is-show' }),
                        text: l({ id: 'interface-actions.show-majors' }),
                        onClick: t,
                        isActive: i,
                    });
                });
            var O = i(58390),
                M = i(18755);
            let D = (0, l.PA)((e) => {
                    let { adminUrl: t } = e;
                    (0, O.useRouter)();
                    let i = (0, M.c)(() => {
                        window.open(t, '_blank');
                    });
                    return (0, s.jsx)(o.Dr, {
                        onClick: i,
                        isSubMenu: !0,
                        children: (0, s.jsx)(g.t, { variant: 'div', size: 'm', lineClamp: 1, children: (0, s.jsx)(m.A, { id: 'interface-actions.navigate-to-admin' }) }),
                    });
                }),
                w = (0, l.PA)((e) => {
                    let { entityVariant: t, adminUrl: i, withPlaylistPageFeatures: l, className: d, isDisabled: _ } = e,
                        {
                            settings: { isMobile: p },
                        } = (0, c.g)(),
                        { formatMessage: y } = (0, n.A)();
                    f();
                    let m = t === u.D.PLAYLIST && l,
                        g = t === u.D.PLAYLIST && l,
                        x = t === u.D.PLAYLIST && l,
                        h = t === u.D.PLAYLIST && l;
                    return (0, s.jsxs)(o.W1, {
                        label: y({ id: 'interface-actions.editorial-tools' }),
                        menuClassName: d,
                        offsetOptions: 3,
                        isMobile: p,
                        disabled: _,
                        'data-test-id': a.OA.playlist.CONTEXT_MENU_EDITOR_FEATURES_BUTTON,
                        children: [i && (0, s.jsx)(D, { adminUrl: i }), m && (0, s.jsx)(Y, {}), g && (0, s.jsx)(b, {}), x && (0, s.jsx)(I, {}), h && !r.NN && 0],
                    });
                });
        },
        24460: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => _ });
            var s = i(88800),
                l = i(96706),
                n = i(53548),
                r = i(50987),
                a = i(29595),
                o = i(74965),
                c = i(72288),
                u = i(66943),
                d = i(6322);
            let _ = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, o.l)(),
                    { formatMessage: _ } = (0, r.A)(),
                    [p, y] = (0, n.useState)(!1);
                return (0, n.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, s.jsx)(u.h, { error: _({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: a.u.ERROR });
                    if (p) return;
                    let n = { ...(0, l.HO)(e), url: e.url, isPinned: !e.isPinned };
                    y(!0);
                    let r = await e.togglePin();
                    (y(!1),
                        r
                            ? i((0, s.jsx)(d.l, { playlist: n }), { containerId: a.u.INFO })
                            : i((0, s.jsx)(u.h, { error: _({ id: 'error-messages.error-during-action' }) }), { containerId: a.u.ERROR }));
                }, [t.isAuthorized, p, e, i, _]);
            };
        },
        30832: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => r });
            var s = i(88800),
                l = i(15077),
                n = i(42729);
            let r = (e) => {
                let { playlist: t, closeToast: i } = e;
                return (0, s.jsx)(n.O, {
                    entityVariant: l.c.PLAYLIST,
                    entityUrl: t.url,
                    collectionUrl: '/collection',
                    entityTitle: t.title,
                    isLiked: t.isLiked,
                    closeToast: i,
                    coverUri: t.coverUri,
                });
            };
        },
        32353: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => s, u: () => l });
            var s = (function (e) {
                    return ((e[(e.Mobile = 768)] = 'Mobile'), (e[(e.Desktop = 1440)] = 'Desktop'), e);
                })({}),
                l = (function (e) {
                    return ((e.Mobile = 'Mobile'), (e.Desktop = 'Desktop'), e);
                })({});
        },
        39079: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => a });
            var s = i(18755),
                l = i(27277),
                n = i(72288),
                r = i(9630);
            let a = (e) => {
                let { playContextParams: t, entityId: i, playbackId: a, sonataState: o } = e,
                    c = (0, r.e)(),
                    { sonataState: u } = (0, n.g)(),
                    d = o || u,
                    _ = !1,
                    p = !1,
                    { contextData: y } = t,
                    {
                        type: m,
                        meta: { id: g },
                    } = y,
                    x = d.contextId === String(g) && m === d.contextType;
                if (i) {
                    var h;
                    _ = i === (null == (h = d.entityMeta) ? void 0 : h.idWithContext);
                } else _ = x;
                return (
                    (p = _ && d.status === l.MT.PLAYING),
                    {
                        isPlaying: p,
                        isCurrent: _,
                        togglePlay: (0, s.c)(() => {
                            var e;
                            if (!c) return Promise.resolve();
                            let s = null == (e = d.entityMeta) ? void 0 : e.idWithContext;
                            return void 0 !== i && i === s ? c.togglePause(a) : c.playContext(t, a);
                        }),
                        restartPlay: (0, s.c)(() => {
                            null == c || c.setProgress(0, a);
                        }),
                    }
                );
            };
        },
        39318: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => s });
            let s = 'onboarding-tooltip';
        },
        43861: (e, t, i) => {
            'use strict';
            i.d(t, { B: () => ei });
            var s = i(88800),
                l = i(65724),
                n = i(84961),
                r = i(53548),
                a = i(50987),
                o = i(80822),
                c = i(84807),
                u = i(7600),
                d = i(52104),
                _ = i(17392),
                p = i(18593),
                y = i(18755),
                m = i(65840),
                g = i(71142),
                x = i(19696),
                h = i(15757),
                v = i(24767),
                S = i(13946),
                L = i(85902),
                A = i(24460),
                k = i(5407),
                C = i(57934),
                P = i(84384),
                f = i(4795),
                j = i(78940),
                T = i(55693),
                E = i(39079),
                N = i(72288),
                R = i(86298),
                I = i(81877),
                b = i(49738),
                Y = i(91292),
                O = i(56862),
                M = i(16704),
                D = i(56446),
                w = i(36207),
                U = i(47513),
                z = i(31266),
                K = i(94394),
                W = i(42551),
                F = i(48749),
                B = i(22505),
                J = i(95210),
                H = i(46936),
                G = i(97956),
                q = i(93091),
                X = i(27817),
                V = i(9618),
                $ = i(15425);
            // for PulseSync: BEGIN import the download icon for playlist menu actions
            var pulseSyncPlaylistDownloadIcons = x;
            // for PulseSync: END import the download icon for playlist menu actions
            // for PulseSync: BEGIN imports for native addon context menu items
            var pulseSyncMenuJsx = s,
                pulseSyncMenuItems = W,
                pulseSyncMenuIcons = pulseSyncPlaylistDownloadIcons;
            // for PulseSync: END imports for native addon context menu items
            // for PulseSync: BEGIN refresh the playlist menu when native addon slots change
            const PulseSyncPlaylistMenuItems = (0, n.PA)(({ inject, items }) => {
                const [, refresh] = (0, r.useReducer)((revision) => revision + 1, 0);
                (0, r.useEffect)(() => {
                    const onNativeSlotChange = (event) => {
                        if (event.detail === 'playlistContextMenu') refresh();
                    };
                    document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    refresh();
                    return () => document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                }, []);
                return inject(items);
            });
            const pulseSyncRenderMenuItems = (inject, items) => (0, pulseSyncMenuJsx.jsx)(PulseSyncPlaylistMenuItems, { inject, items });
            // for PulseSync: END refresh the playlist menu when native addon slots change
            let Z = (0, n.PA)((e) => {
                    let { playlist: t } = e,
                        { trailer: i } = (0, N.g)(),
                        { shouldShowBuySubscriptionModal: l, showBuySubscriptionModal: n } = (0, V.q)(),
                        r = (0, k.P)(),
                        a = (0, u.S)(),
                        c = (0, y.c)(() => {
                            if (l) return void n();
                            r() || (i.openPlaylistTrailer(t.id), a({ to: o.AppScreen.TrailerScreen }));
                        });
                    return (0, s.jsx)($.N, { onClick: c, disabled: !t.isAvailable });
                }),
                Q = (0, n.PA)((e) => {
                    var t;
                    let { playlist: i, onOpenChange: l, open: n, ...r } = e,
                        {
                            experiments: c,
                            settings: { isMobile: u },
                            user: d,
                        } = (0, N.g)(),
                        p = (0, L.K)(i),
                        y = (0, A.A)(i),
                        { formatMessage: m } = (0, a.A)(),
                        g = c.checkExperiment(G.z.WebEditorsFeatures, 'on'),
                        x = (0, F.A)({ entityVariant: H.D.PLAYLIST, urlParams: { id: i.uid, kind: i.kind } });
                    // for PulseSync: BEGIN playlist context and native addon menu item rendering
                    const pulseSyncInjectPlaylistMenuItems = (items) =>
                        window.pulsesyncApi?.injectNativeSlotItems?.('playlistContextMenu', items, {
                            eventDetail: {
                                id: String(i.kind ?? i.id),
                                uuid: String(i.uuid ?? ''),
                                url: String(i.url ?? ''),
                                ...(i.title ? { title: String(i.title) } : {}),
                            },
                            renderItem: ({ key, payload, activate }) => {
                                const label = String(payload?.label ?? '').trim(),
                                    icon = String(payload?.icon ?? '').trim();
                                if (!label || !icon) return null;
                                return (0, pulseSyncMenuJsx.jsx)(
                                    pulseSyncMenuItems.Dr,
                                    {
                                        icon: (0, pulseSyncMenuJsx.jsx)(pulseSyncMenuIcons.t, { variant: icon, size: 'xxs' }),
                                        onClick: () => {
                                            activate();
                                            l?.(!1);
                                        },
                                        children: label,
                                        'data-pulsesync-addon-menu-item': '',
                                    },
                                    key,
                                );
                            },
                        }) ?? items;
                    // for PulseSync: END playlist context and native addon menu item rendering
                    return (
                        (0, J.N)(n),
                        (0, s.jsxs)(W.W1, {
                            title: i.title,
                            onOpenChange: l,
                            open: n,
                            offsetOptions: 10,
                            isMobile: u,
                            ariaLabel: m({ id: 'interface-actions.context-menu' }),
                            containerDataTestId: _.Kq.playlist.PLAYLIST_CONTEXT_MENU,
                            ...r,
                            // for PulseSync: BEGIN inject native addon items into the playlist context menu
                            children: pulseSyncRenderMenuItems(pulseSyncInjectPlaylistMenuItems, [
                                g && (0, s.jsx)(B.d, { entityVariant: H.D.PLAYLIST, adminUrl: i.isFavouritePlaylist ? void 0 : x }),
                                !u && (0, s.jsx)(X.L, { onClick: y, isPinned: i.isPinned }),
                                !i.isFavouritePlaylist && (0, s.jsx)(q.T, { onClick: p, isLiked: i.isLiked, disabled: !d.isAuthorized }),
                                // for PulseSync: BEGIN download-to-file action in the playlist context menu
                                (i.tracksCount ?? 1) > 0 &&
                                    (0, s.jsx)(W.Dr, {
                                        onClick: i.downloadToFile,
                                        icon: (0, s.jsx)(pulseSyncPlaylistDownloadIcons.t, { variant: 'download', size: 'xxs' }),
                                        children: 'Скачать в файл',
                                    }),
                                // for PulseSync: END download-to-file action in the playlist context menu
                                (null == (t = i.trailer) ? void 0 : t.isAvailable) &&
                                    (0, s.jsx)(z.F, {
                                        blockType: o.EntityTypes.Menu,
                                        blockId: o.EntityTypes.Menu,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, s.jsx)(K.B, {
                                            objectType: o.DomainObjectType.Playlist,
                                            objectId: i.id,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, s.jsx)(Z, { playlist: i }),
                                        }),
                                    }),
                            ]),
                            // for PulseSync: END inject native addon items into the playlist context menu
                        })
                    );
                });
            var ee = i(17657),
                et = i.n(ee);
            let ei = (0, n.PA)((e) => {
                let { className: t, playlist: i, children: n, contentLinesCount: z, playbackBlockId: K, customDescription: W, onCoverMouseDown: F } = e,
                    B = (0, c.D)(),
                    {
                        trailer: J,
                        user: H,
                        paywall: { modal: G },
                    } = (0, N.g)(),
                    { from: q, utmLink: X } = (0, P.f)({ blockId: K, contextId: i.uuid, contextType: p.K.Playlist }),
                    { formatMessage: V } = (0, a.A)(),
                    { sendLikeSearchFeedback: $, sendNavigateSearchFeedback: Z, sendPlaySearchFeedback: ee } = (0, T.z)(),
                    [ei, es] = (0, r.useState)(!1),
                    [el, en] = (0, r.useState)(!1),
                    [er, ea] = (0, r.useState)(!1),
                    eo = (0, U.r)(i),
                    ec = (0, L.K)(i),
                    eu = (0, A.A)(i),
                    ed = (0, u.S)(),
                    e_ = (0, d.g)(),
                    ep = (0, j.Z)(i.url),
                    ey = (0, C.F)(),
                    em = (0, k.P)(),
                    eg = (0, y.c)((e) => {
                        if ((e.stopPropagation(), em())) return void e.preventDefault();
                        (J.setUtmLink(X), J.openPlaylistTrailer(i.id), ey(o.DomainObjectType.Playlist, i.id));
                    }),
                    [ex, eh] = (0, r.useState)(!1),
                    { isPlaying: ev, togglePlay: eS } = (0, E.D)({
                        playContextParams: { contextData: { type: p.K.Playlist, meta: { id: i.id, uuid: i.uuid }, from: q, utmLink: X }, loadContextMeta: !0 },
                    }),
                    eL = (0, y.c)(() => {
                        (ed({ to: o.AppScreen.PlaylistScreen }), null == Z || Z());
                    }),
                    eA = (0, y.c)((e) => {
                        (eL(), ep(e));
                    }),
                    ek = (0, f.N)(),
                    eC = (0, y.c)(() => {
                        if (!em()) {
                            if (ek) return void G.open();
                            (ei || ev || (es(!0), null == ee || ee()), eS(), ev || e_());
                        }
                    }),
                    eP = (0, y.c)(() => {
                        (el || i.isLiked || (en(!0), null == $ || $()), ec());
                    }),
                    ef = (0, y.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    ej = (0, y.c)((e) => {
                        (ea(e), eh(e));
                    }),
                    eT = (0, r.useMemo)(() => {
                        var e;
                        return W
                            ? (0, s.jsx)(v.t, { variant: 'span', type: 'entity', size: 's', weight: 'medium', lineClamp: 2, children: W }, i.getKey('description'))
                            : (null == (e = i.artists) ? void 0 : e.length)
                              ? (0, s.jsx)(
                                    S.i,
                                    { className: et().artists, artists: i.artists, lineClamp: 1, linkClassName: et().artistLink, captionSize: 's' },
                                    i.getKey('description'),
                                )
                              : void 0;
                    }, [W, i]),
                    eE = (0, m.L)(() => {
                        if (!i.isFavouritePlaylist)
                            return (0, s.jsx)(
                                b.c,
                                {
                                    className: (0, l.$)(et().likeButton, et().control),
                                    isLiked: i.isLiked,
                                    onClick: eP,
                                    variant: 'default',
                                    size: 's',
                                    iconSize: 'xxs',
                                    disabled: !H.isAuthorized,
                                },
                                i.getKey('LikeButton'),
                            );
                    }),
                    eN = (0, r.useMemo)(() => {
                        var e;
                        if (null == i || null == (e = i.trailer) ? void 0 : e.isAvailable)
                            return (0, s.jsx)(
                                w.n,
                                {
                                    children: (0, s.jsx)(
                                        D.k,
                                        { className: (0, l.$)(et().trailerButton, et().control), radius: 'round', size: 's', iconSize: 'xxs', onClick: eg },
                                        i.getKey('TrailerButton'),
                                    ),
                                },
                                i.getKey('PlaylilstCardTrailerTooltip'),
                            );
                    }, [eg, i]),
                    eR = (0, r.useMemo)(
                        () =>
                            (0, s.jsx)(
                                O.O,
                                { onClick: eu, isPinned: i.isPinned, className: (0, l.$)(et().pinButton, et().control), withRipple: !1 },
                                i.getKey('PinButton'),
                            ),
                        [eu, i],
                    ),
                    eI = (0, r.useMemo)(
                        () =>
                            (0, s.jsx)(h.t, {
                                className: et().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': _.Kq.playlist.PLAYLIST_CARD,
                                children: (0, s.jsxs)('div', {
                                    className: et().coverBlock,
                                    onClick: eA,
                                    onMouseDown: F,
                                    children: [
                                        (0, s.jsx)(I.B, {
                                            className: et().image,
                                            src: i.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: eo,
                                            withAvatarReplace: !0,
                                            'aria-hidden': !0,
                                        }),
                                        (0, s.jsx)(g.h, {
                                            isVisible: er || ex,
                                            className: et().controls,
                                            playControl: (0, s.jsx)(
                                                M.D,
                                                {
                                                    className: (0, l.$)(et().playButton, et().control),
                                                    buttonVariant: 'default',
                                                    withHover: !1,
                                                    iconSize: 'xl',
                                                    variant: 'filled',
                                                    onClick: eC,
                                                    isPlaying: ev,
                                                    disabled: !i.isAvailable,
                                                },
                                                i.getKey('PlayButton'),
                                            ),
                                            likeControl: eE,
                                            menuControl: (0, s.jsx)(
                                                Q,
                                                {
                                                    playlist: i,
                                                    onOpenChange: ej,
                                                    open: er,
                                                    onClick: ef,
                                                    className: (0, l.$)(et().menuButton, et().control),
                                                    icon: (0, s.jsx)(x.t, { size: 'xxs', variant: 'more' }),
                                                    size: 's',
                                                    'data-test-id': _.Kq.playlist.PLAYLIST_CONTEXT_MENU_BUTTON,
                                                },
                                                i.getKey('PlaylistContextMenu'),
                                            ),
                                            pinControl: eR,
                                            trailerControl: eN,
                                        }),
                                    ],
                                }),
                            }),
                        [eA, F, i, eo, er, ex, eC, ev, eE, ej, ef, eR, eN],
                    ),
                    eb = !!i.actualLikesCount && !i.isLikesCountHidden;
                return (0, s.jsxs)(g.M, {
                    ref: B,
                    'aria-label': eo,
                    className: (0, l.$)(et().root, t),
                    title: (0, s.jsx)(v.t, {
                        variant: 'div',
                        type: 'entity',
                        size: 's',
                        weight: 'medium',
                        lineClamp: 2,
                        'aria-hidden': !0,
                        'data-test-id': _.Kq.playlist.PLAYLIST_TITLE,
                        children: (0, s.jsx)(Y.N, { className: et().titleLink, href: i.url, tabIndex: -1, onClick: eL, children: i.title }),
                    }),
                    srTitle: (0, s.jsx)(Y.N, { className: et().srTitleLink, href: i.url, onClick: eL, children: i.title }),
                    contentLinesCount: z,
                    view: eI,
                    description: eT,
                    'data-test-id': _.Kq.playlist.PLAYLIST_ITEM,
                    children: [
                        eb &&
                            (0, s.jsx)(R.x, {
                                ariaLabel: V({ id: 'entity-names.likes-counter' }, { counter: i.actualLikesCount }),
                                likesCount: i.actualLikesCount,
                                isLiked: i.isLiked,
                                handleLikeClick: ec,
                            }),
                        n,
                    ],
                });
            });
        },
        46936: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => s });
            var s = (function (e) {
                return ((e.ALBUM = 'album'), (e.ARTIST = 'artist'), (e.PLAYLIST = 'playlist'), (e.TRACK = 'track'), (e.UGC_TRACK = 'ugc_track'), e);
            })({});
        },
        47513: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => n });
            var s = i(53548),
                l = i(50987);
            let n = (e) => {
                let { formatMessage: t } = (0, l.A)();
                return (0, s.useMemo)(() => {
                    let i = '';
                    e.isLiked && !e.actualLikesCount
                        ? (i = t({ id: 'entity-names.has-your-like' }))
                        : 'number' == typeof e.actualLikesCount &&
                          (i =
                              e.actualLikesCount > 0
                                  ? t({ id: 'entity-names.likes-counter' }, { counter: e.actualLikesCount })
                                  : t({ id: 'entity-names.likes-counter-empty' }));
                    let s = t({ id: 'entity-names.playlist-name' }, { playlistName: e.title });
                    return ''.concat(s, ' ').concat(i);
                }, [t, e]);
            };
        },
        48749: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => n });
            var s = i(60208),
                l = i(46936);
            let n = (e) => {
                let t,
                    { entityVariant: i, urlParams: n } = e,
                    r = (0, s.D)();
                if (
                    n.id &&
                    (t =
                        'production' === r
                            ? ((e) => {
                                  switch (e) {
                                      case l.D.ALBUM:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgLJkvqJ0/LJkvqJ1WMQ06nJD=';
                                      case l.D.PLAYLIST:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3OfLKyfnKA0pl92nJI3YKOfLKyfnKA0YzSwqTyiow91nJD9BzyxWzgcozD9BzgcozD=';
                                      case l.D.ARTIST:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgLKW0nKA0C2SlqTymqRyxCGccMN==';
                                      case l.D.TRACK:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgqUWuL2f/qUWuL2gWMQ06nJD=';
                                      case l.D.UGC_TRACK:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3IaLl92nJI3YKElLJAeC3ElLJAeFJD9Bzyx';
                                  }
                              })(i)
                            : ((e) => {
                                  switch (e) {
                                      case l.D.ALBUM:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgLJkvqJ0/LJkvqJ1WMQ06nJD=';
                                      case l.D.PLAYLIST:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3OfLKyfnKA0pl92nJI3YKOfLKyfnKA0YzSwqTyiow91nJD9BzyxWzgcozD9BzgcozD=';
                                      case l.D.ARTIST:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgLKW0nKA0C2SlqTymqRyxCGccMN==';
                                      case l.D.TRACK:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgqUWuL2f/qUWuL2gWMQ06nJD=';
                                      case l.D.UGC_TRACK:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3IaLl92nJI3YKElLJAeC3ElLJAeFJD9Bzyx';
                                  }
                              })(i))
                )
                    return ((e, t) => {
                        let i = ''.concat(e);
                        for (let [e, s] of Object.entries(t)) i.includes(':'.concat(e)) && ((i = i.replace(':'.concat(e), s.toString())), delete t[e]);
                        return ''.concat(i).concat(
                            ((e) => {
                                let t = Object.entries(e)
                                    .map((e) => {
                                        let [t, i] = e;
                                        return ''.concat(t, '=').concat(encodeURIComponent(i));
                                    })
                                    .join('&');
                                return t ? '?'.concat(t) : '';
                            })(t),
                        );
                    })(
                        atob(
                            t.replace(/[A-Za-z]/g, function (e) {
                                return String.fromCharCode(e.charCodeAt(0) + ('M' >= e.toUpperCase() ? 13 : -13));
                            }),
                        ),
                        n,
                    );
            };
        },
        51072: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => n });
            var s = i(4182),
                l = i(3150);
            let n = (e, t, i) => {
                switch (e) {
                    case l.j.YANDEX:
                        if (t === s.r.RU || t === s.r.KZ || t === s.r.KG) return 'https://ya.ru';
                        return;
                    case l.j.YANDEX_PROJECTS:
                        if (t === s.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                    case l.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                    case l.j.COPYRIGHT_HOLDER:
                        if (t === s.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(i);
                    case l.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(i);
                    case l.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case l.j.HELP:
                        if (t === s.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(i);
                    case l.j.PRIVACY_POLICY:
                        if (t === s.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(i);
                    case l.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === s.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case l.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === s.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case l.j.PAYWALL_CASHBACK_TERMS:
                        if (t === s.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case l.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case l.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(t, '/support/plus');
                }
            };
        },
        52424: (e) => {
            e.exports = { message: 'EditorsFeaturesFailedNotification_message__EIgMe' };
        },
        54320: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => u });
            var s = i(88800),
                l = i(53548),
                n = i(18755),
                r = i(9492),
                a = i(29595),
                o = i(74965),
                c = i(74773);
            let u = (e, t) => {
                let { notify: i, dismiss: u } = (0, o.l)(),
                    d = (0, l.useRef)(void 0),
                    _ = (0, n.c)(() => {
                        var i;
                        (u({ notificationId: d.current }), (d.current = 0));
                        let s = [...(null != (i = e.lastRejectedPagesList) ? i : [])].reverse().filter((t) => {
                            var i;
                            return (null == (i = e.pageStates) ? void 0 : i[t]) === c.G.REJECT;
                        });
                        (e.resetRejectedPagesState(),
                            s.forEach((e) => {
                                t(e);
                            }));
                    });
                (0, l.useEffect)(() => {
                    e.rejectedPagesCount > 0 && !d.current && (d.current = i((0, s.jsx)(r.L, { reloadBlocks: _ }), { containerId: a.u.ERROR, autoClose: !1 }));
                }, [u, _, i, e.rejectedPagesCount]);
            };
        },
        58217: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => d });
            var s = i(53548),
                l = i(54020),
                n = i(18755),
                r = i(4086),
                a = i(41928),
                o = i(72288),
                c = i(85587),
                u = i(15253);
            let d = (e) => {
                let {
                        entity: t,
                        entityType: i,
                        getStorageKey: d,
                        callback: _,
                        onAfterHandled: p,
                        onBeforeHandle: y,
                        onReject: m,
                        modalBehavior: g,
                        preventDefaultWhenSafe: x,
                    } = e,
                    {
                        disclaimerModalState: h,
                        modals: { disclaimerModal: v },
                    } = (0, o.g)(),
                    S = (0, s.useRef)(String((0, l.A)())),
                    L = (0, s.useRef)(!1),
                    A = (0, s.useRef)(!1),
                    k = (0, s.useRef)(0),
                    C = (0, s.useRef)(!0),
                    P = (0, a.N)().get(r.U2),
                    f = null == t ? void 0 : t.getDisclaimerEntityRef(i),
                    j = (0, n.c)((e) => {
                        (x && (null == e || e.preventDefault()), _ && _(e), p && p());
                    });
                (0, s.useEffect)(() => {
                    h.isUnsafeDisclaimerConfirmed && h.id === S.current && !L.current && (j(), (L.current = !0));
                }, [h.id, h.isUnsafeDisclaimerConfirmed, j]);
                let T = null == t ? void 0 : t.resolvedModalData,
                    E =
                        h.id === S.current &&
                        h.entityType === (null == f ? void 0 : f.entityType) &&
                        h.entityId === (null == f ? void 0 : f.entityId) &&
                        h.isNeededToLoad &&
                        !!(null == t ? void 0 : t.isLegalRejected);
                return (
                    (0, s.useEffect)(() => {
                        E && T && h.setModalData(T);
                    }, [h, E, T]),
                    (0, s.useEffect)(
                        () => (
                            (C.current = !0),
                            () => {
                                ((C.current = !1), (k.current += 1), (A.current = !1));
                            }
                        ),
                        [
                            t,
                            null == f ? void 0 : f.entityType,
                            null == f ? void 0 : f.entityId,
                            null == t ? void 0 : t.isLegalRejected,
                            null == t ? void 0 : t.isUnsafeLegal,
                        ],
                    ),
                    (0, n.c)(async (e) => {
                        if (A.current) return;
                        ((A.current = !0), (k.current += 1));
                        let s = k.current;
                        try {
                            if ((null == y || y(e), t)) {
                                var l, n, r;
                                let a = t.getDisclaimerEntityRef(i),
                                    o = null != (l = null == d ? void 0 : d(t, a)) ? l : ''.concat(a.entityType, '_').concat(a.entityId),
                                    _ = t.isLegalRejected || t.isUnsafeLegal;
                                if (t.isUnsafeLegal) {
                                    let t = P.get(u.c.ExEx);
                                    if (null == t ? void 0 : t.includes(o)) return void j(e);
                                }
                                if (_) {
                                    null == e || e.preventDefault();
                                    let i = await t.getModalDisclaimerData();
                                    if (k.current !== s || !C.current) return;
                                    (h.setType(t.isUnsafeLegal ? c.Z.UNSAFE : c.Z.REJECT),
                                        h.setDisclaimerRejectHandler(null != m ? m : null),
                                        h.setId(S.current),
                                        h.setEntityKey(o),
                                        h.setCurrentEntityRef(a.entityType, a.entityId),
                                        h.setShouldHistoryBack(!!(null == g ? void 0 : g.shouldHistoryBack)),
                                        h.setShouldCloseModalOnOutsidePress(null == (n = null == g ? void 0 : g.closeOnOutside) || n),
                                        h.setShouldCloseModalOnEscape(null == (r = null == g ? void 0 : g.closeOnEscape) || r),
                                        h.setModalData(null != i ? i : null),
                                        (L.current = !1),
                                        v.open());
                                    return;
                                }
                                (x && (null == e || e.preventDefault()), j(e));
                                return;
                            }
                            (x && (null == e || e.preventDefault()), j(e));
                        } finally {
                            k.current === s && (A.current = !1);
                        }
                    })
                );
            };
        },
        60266: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => r });
            var s = i(88800);
            i(30282);
            var l = i(11006),
                n = i.n(l);
            let r = (e) => {
                let { children: t } = e;
                return (0, s.jsx)('footer', { className: n().empty });
            };
        },
        62293: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => l });
            var s = i(97956);
            let l = (e) => {
                let { checkExperiment: t, getDisclaimerContent: i, getExplicitContent: l, userRegion: n } = e;
                return 'ru' === n && t(s.z.WebNextFooterDisclaimer, 'on') ? i() : l();
            };
        },
        64167: (e) => {
            e.exports = {
                root: 'NonMusicCategoryPlaylistsPage_root__NvUH8',
                scrollContainer: 'NonMusicCategoryPlaylistsPage_scrollContainer__uUyGe',
                important: 'NonMusicCategoryPlaylistsPage_important__YBsHf',
                footer: 'NonMusicCategoryPlaylistsPage_footer__TtkEO',
                item: 'NonMusicCategoryPlaylistsPage_item__4YasT',
                content: 'NonMusicCategoryPlaylistsPage_content__GZb1j',
            };
        },
        74406: (e) => {
            e.exports = { menuItem: 'ContextMenuWithCheckItem_menuItem__x6QcI', icon: 'ContextMenuWithCheckItem_icon__GowgV' };
        },
        78126: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => _ });
            var s = i(53548),
                l = i(97342),
                n = i(58779),
                r = i(21450),
                a = i(98504),
                o = i(68573),
                c = i(64179),
                u = i(21646),
                d = i(61647);
            let _ = (0, n.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, s.useContext)(r.I),
                    { hash: t } = (0, c.g)(),
                    { screen: i, tab: n } = (0, u.j)(),
                    _ = (0, s.useContext)(o.k)?.session,
                    { current: p } = (0, s.useRef)(Symbol()),
                    y = !!i,
                    m = (s) => {
                        if (!e || !_ || !i?.pageId || void 0 === t || !y) return !1;
                        let r = {
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            skeletonId: i.skeletonId,
                            viewUuid: i.screenViewUuid,
                            ...(n ?? a.Ve),
                        };
                        return (s ? _.open(p, () => (0, l.Fn)(e, r)) : _.close(p, () => (0, l.PO)(e, r)), !0);
                    },
                    [g, x] = (0, s.useState)(() => ({ session: _, send: m, opened: !1 })),
                    h = g;
                (g.session !== _ && x((h = { session: _, send: m, opened: !1 })),
                    (0, s.useInsertionEffect)(() => {
                        y && void 0 !== t && (h.send = m);
                    }, [h, t, y, m]));
                let v = (0, d.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, s.useEffect)(
                    () => (
                        v(h, !0),
                        () => {
                            (h.opened && v(h, !1), h.session?.release(p));
                        }
                    ),
                    [p, h, v],
                ),
                    (0, s.useEffect)(() => {
                        v(h, !0);
                    }, [h, t, y, v]));
            });
        },
        79418: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => g });
            var s = i(88800),
                l = i(65724),
                n = i(61013),
                r = i(53548);
            let a = (e) => {
                    let { style: t, forwardRef: i, context: l, ...n } = e,
                        r = (null == l ? void 0 : l.listAriaLabel) || void 0,
                        a = (null == l ? void 0 : l.listRole) || 'region';
                    return (0, s.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: a, 'aria-label': r, style: { ...t }, ref: i, ...n });
                },
                o = (0, r.forwardRef)((e, t) => (0, s.jsx)(a, { forwardRef: t, ...e }));
            var c = i(16434),
                u = i.n(c);
            let d = (e) => {
                    let { style: t, forwardRef: i, withFooter: n, withHeader: r, withForceScroll: a, ...o } = e;
                    return (0, s.jsx)('div', {
                        className: (0, l.$)(u().scroller, { [u().scroller_withFooter]: n, [u().scroller_withHeader]: r, [u().scroller_withForceScroll]: a }),
                        style: { ...t },
                        ref: i,
                        ...o,
                        tabIndex: -1,
                    });
                },
                _ = (0, r.forwardRef)((e, t) => (0, s.jsx)(d, { forwardRef: t, ...e }));
            var p = i(11689),
                y = i(75151);
            let m = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: i,
                            onRangeHandler: l,
                            debounceDurationInMs: n = 100,
                            totalCount: a = 0,
                            shouldTriggerRangeChangedOn: o = [],
                            endReached: c,
                            virtuosoRef: u,
                            ...d
                        } = e,
                        [_, m] = (0, r.useState)(null),
                        g = (0, r.useMemo)(
                            () =>
                                (0, p.A)((e) => {
                                    if ((null == l || l(e), o.length > 0 && m(e), t && i)) {
                                        let s = Math.floor(e.endIndex / t) + 1,
                                            l = Math.floor(e.startIndex / t);
                                        for (let e = l; e < s; e++) i(e);
                                    }
                                }, n),
                            [n, l, t, i, o],
                        );
                    (0, r.useEffect)(() => {
                        o.length > 0 && _ && g(_);
                    }, o);
                    let x = (0, r.useMemo)(() => {
                        if (c)
                            return (0, p.A)((e) => {
                                c(e);
                            }, n);
                    }, [c, n]);
                    return (0, s.jsx)(y.sN, { ref: u, rangeChanged: g, totalCount: a, endReached: x, ...d });
                },
                g = (e) => {
                    let {
                            className: t,
                            customComponents: i,
                            onGetDataByPage: a,
                            onGetDataByRange: c,
                            itemClassName: d,
                            itemContentCallback: p,
                            listClassName: y,
                            overscan: g = 700,
                            pageSize: x = 20,
                            totalCount: h,
                            totalRequests: v,
                            debounceDurationInMs: S,
                            initialItemCount: L,
                            minInitialItemCount: A = 20,
                            handleRef: k,
                            alwaysShowScrollbar: C = !1,
                            testId: P,
                            isMobileLayout: f = !1,
                            shouldTriggerRangeChangedOn: j,
                            ...T
                        } = e,
                        [E, N] = (0, r.useState)(!1),
                        R = (0, r.useMemo)(
                            () =>
                                (0, n.A)((e) => {
                                    N(e);
                                }, 100),
                            [],
                        ),
                        I = (0, r.useMemo)(() => {
                            var e, t;
                            return f
                                ? {
                                      Scroller: _,
                                      List: null != (e = null == i ? void 0 : i.List) ? e : o,
                                      Item: null == i ? void 0 : i.Item,
                                      ScrollSeekPlaceholder: null == i ? void 0 : i.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: _,
                                      List: null != (t = null == i ? void 0 : i.List) ? t : o,
                                      Item: null == i ? void 0 : i.Item,
                                      Header: null == i ? void 0 : i.Header,
                                      Footer: null == i ? void 0 : i.Footer,
                                      ScrollSeekPlaceholder: null == i ? void 0 : i.ScrollSeekPlaceholder,
                                  };
                        }, [i, v, f]),
                        b = L ? Math.min(L, A) : void 0;
                    return (0, s.jsxs)('div', {
                        className: (0, l.$)(u().root, { [u().root_scrolling]: E || C, [u().root_notScrolling]: !E && !C }, t),
                        'data-test-id': P,
                        children: [
                            f && (null == i ? void 0 : i.Header) && i.Header(),
                            (0, s.jsx)(m, {
                                overscan: g,
                                components: I,
                                listClassName: y,
                                itemClassName: d,
                                isScrolling: R,
                                itemContent: p,
                                scrollerRef: k,
                                totalCount: h,
                                pageSize: x,
                                onPageHandler: a,
                                onRangeHandler: c,
                                debounceDurationInMs: S,
                                initialItemCount: b,
                                shouldTriggerRangeChangedOn: j,
                                ...T,
                            }),
                            f && (null == i ? void 0 : i.Footer) && i.Footer(),
                        ],
                    });
                };
        },
        81776: (e, t, i) => {
            'use strict';
            (i.r(t), i.d(t, { default: () => Y }));
            var s = i(88800),
                l = i(58390),
                n = i(65724),
                r = i(84961),
                a = i(53548),
                o = i(50987),
                c = i(80822),
                u = i(94394),
                d = i(37848),
                _ = i(31266),
                p = i(17392),
                y = i(97674),
                m = i(14847),
                g = i(69630),
                x = i(43861),
                h = i(64284),
                v = i(98427),
                S = i(46422),
                L = i(32353),
                A = i(44230),
                k = i(37670),
                C = i(72288),
                P = i(54320),
                f = i(98904),
                j = i(60266),
                T = i(93317),
                E = i(37770),
                N = i(79418),
                R = i(64167),
                I = i.n(R);
            let b = (0, r.PA)((e) => {
                    var t, i, r;
                    let { categoryId: R } = e,
                        {
                            nonMusic: { categoryPlaylistsSubpage: b },
                            settings: Y,
                        } = (0, C.g)(),
                        O = (0, S.W)(),
                        { contentScrollRef: M, setContentScrollRef: D } = (0, A.g)(),
                        { formatMessage: w } = (0, o.A)(),
                        U = Y.layout === L.u.Mobile,
                        z = (0, a.useCallback)(
                            (e) => {
                                b.getPlaylists({ page: e, pageSize: 20 });
                            },
                            [b],
                        );
                    (b.isNotFound && (0, l.notFound)(),
                        (0, a.useEffect)(
                            () => () => {
                                b.reset();
                            },
                            [b],
                        ));
                    let K = (0, a.useMemo)(() => ({ Footer: () => (0, s.jsx)(j.A, { children: (0, s.jsx)(f.w, { className: I().footer }) }) }), []);
                    if (
                        ((0, k.J)(b.isResolved),
                        (0, P.X)(b.pagesLoader, z),
                        b.isNeededToLoad && (0, a.use)(b.getData({ categoryId: R, page: 0, pageSize: 20 })),
                        b.isSomethingWrong)
                    )
                        return (0, s.jsx)(m.SomethingWentWrong, {});
                    let W = b.isLoading ? 20 : null != (i = null == (t = b.pagesLoader.pager) ? void 0 : t.total) ? i : 0;
                    return (0, s.jsx)(d.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: c.AppScreen.NonMusicCategoryPlaylists,
                        pageIdForFrom: v.b.NON_MUSIC_CATEGORY_PLAYLISTS,
                        children: (0, s.jsx)(g.h, {
                            scrollElement: M,
                            outerTitle: b.title,
                            children: (0, s.jsxs)('div', {
                                className: I().root,
                                'data-test-id': p.Xk.nonMusic.NON_MUSIC_CATEGORY_PLAYLISTS,
                                children: [
                                    (0, s.jsx)(T.Y, {
                                        variant: T.V.TEXT,
                                        withForwardControl: !1,
                                        withBackwardControl: O.canBack,
                                        children: (0, s.jsx)(y.t, { variant: 'h2', weight: 'bold', size: 'xl', lineClamp: 1, children: b.title }),
                                    }),
                                    (0, s.jsx)(_.F, {
                                        blockId: h.U.PLAYLISTS,
                                        blockType: h.U.PLAYLISTS,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: b.playlists.length,
                                        children: (0, s.jsx)(N.$, {
                                            context: { listAriaLabel: w({ id: 'mixes.playlists-list' }, { genreName: b.title || '' }) },
                                            className: (0, n.$)(I().scrollContainer, I().important),
                                            customComponents: K,
                                            itemContentCallback: (e) => {
                                                let t = b.playlists[e],
                                                    i = w({ id: 'loading-messages.entity-is-loading' }, { entityName: w({ id: 'entity-names.playlist' }) });
                                                return t
                                                    ? (0, s.jsx)(
                                                          u.B,
                                                          {
                                                              objectType: c.DomainObjectType.Playlist,
                                                              objectId: t.id,
                                                              objectPosX: 1,
                                                              objectPosY: e + 1,
                                                              children: (0, s.jsx)(x.B, { playbackBlockId: '', playlist: t, contentLinesCount: 3 }, t.key),
                                                          },
                                                          t.key,
                                                      )
                                                    : (0, s.jsx)(E.V, { isActive: !0, 'aria-label': i });
                                            },
                                            totalCount: W,
                                            onGetDataByPage: z,
                                            pageSize: 20,
                                            totalRequests: null != (r = null == b ? void 0 : b.pagesLoader.requestsCount) ? r : 0,
                                            listClassName: I().content,
                                            itemClassName: I().item,
                                            handleRef: D,
                                            isMobileLayout: U,
                                            useWindowScroll: U,
                                        }),
                                    }),
                                ],
                            }),
                        }),
                    });
                }),
                Y = () => {
                    let e = (0, l.useSearchParams)().get('categoryId');
                    return (e || (0, l.notFound)(), (0, s.jsx)(b, { categoryId: e }));
                };
        },
        85587: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => s, n: () => l });
            var s = (function (e) {
                    return ((e.CONTENT_RESTRICTION = 'CONTENT_RESTRICTION'), (e.REJECT = 'REJECT'), (e.UNSAFE = 'UNSAFE'), e);
                })({}),
                l = (function (e) {
                    return ((e.ALBUM = 'album'), (e.PODCAST = 'podcast'), (e.AUDIOBOOK = 'audiobook'), (e.ARTIST = 'artist'), (e.TRACK = 'track'), (e.CLIP = 'clip'), e);
                })({});
        },
        85902: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => p });
            var s = i(88800),
                l = i(96706),
                n = i(53548),
                r = i(50987),
                a = i(19388),
                o = i(29595),
                c = i(74965),
                u = i(72288),
                d = i(66943),
                _ = i(30832);
            let p = (e) => {
                let { user: t } = (0, u.g)(),
                    { notify: i } = (0, c.l)(),
                    [p, y] = (0, n.useState)(!1),
                    { formatMessage: m } = (0, r.A)();
                return (0, n.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, s.jsx)(d.h, { error: m({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (p) return;
                    let n = { ...(0, l.HO)(e), url: e.url, isLiked: !e.isLiked };
                    y(!0);
                    let r = await e.toggleLike();
                    (y(!1),
                        r === a.f.OK
                            ? i((0, s.jsx)(_.T, { playlist: n }), { containerId: o.u.INFO })
                            : i((0, s.jsx)(d.h, { error: m({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [t.isAuthorized, p, e, m, i]);
            };
        },
        94144: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => l, P: () => n });
            var s = i(53548);
            let l = (0, s.createContext)(null),
                n = () => (0, s.useContext)(l);
        },
        96856: (e) => {
            e.exports = {
                root: 'UnstableMusicScreen_root__YblW2',
                content: 'UnstableMusicScreen_content__VnJFc',
                content_shrink: 'UnstableMusicScreen_content_shrink__0bG5x',
                navigation: 'UnstableMusicScreen_navigation___dOLr',
                navigation_desktop: 'UnstableMusicScreen_navigation_desktop__mM97H',
                image: 'UnstableMusicScreen_image__85q4P',
                message: 'UnstableMusicScreen_message__Z0HNs',
                title: 'UnstableMusicScreen_title__EdP6Y',
                text: 'UnstableMusicScreen_text__Bc7HH',
                button: 'UnstableMusicScreen_button__UQBy2',
                buttonText: 'UnstableMusicScreen_buttonText__kM_WM',
            };
        },
        98904: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => P });
            var s = i(88800),
                l = i(65724),
                n = i(84961),
                r = i(50987),
                a = i(30282),
                o = i(94144),
                c = i(51072),
                u = i(3150);
            let d = (e) => {
                let { formatMessage: t, language: i, tld: s, year: l } = e;
                return {
                    year: l,
                    yandexMusic: { id: u.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(u.j.YANDEX, s, i) },
                    yandexProjects: { id: u.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(u.j.YANDEX_PROJECTS, s, i) },
                };
            };
            var _ = i(62293),
                p = i(99839);
            let y = (e) => e(new Date(), (0, p.m)());
            var m = i(51611),
                g = i(72288),
                x = i(11006),
                h = i.n(x),
                v = i(17392),
                S = i(24767),
                L = i(91292);
            let A = (e) => {
                    let { className: t, data: i } = e;
                    return (0, s.jsxs)('div', {
                        className: (0, l.$)(h().copyrights, t),
                        'data-test-id': v.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, s.jsxs)(S.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: h().text,
                                children: [
                                    '\xa9 ',
                                    i.year,
                                    ' \xa0',
                                    (0, s.jsx)(L.N, {
                                        target: '_blank',
                                        href: i.yandexMusic.url,
                                        className: (0, l.$)(h().copyrightLink, h().yandexMusicLink),
                                        'data-test-id': v.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: i.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, s.jsx)(S.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, s.jsx)(L.N, {
                                target: '_blank',
                                href: i.yandexProjects.url,
                                className: h().copyrightLink,
                                'data-test-id': v.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: i.yandexProjects.title,
                            }),
                        ],
                    });
                },
                k = (e) => {
                    let { disclaimer: t, links: i } = e;
                    return (0, s.jsxs)('div', {
                        className: h().links,
                        children: [
                            (0, s.jsx)('ol', {
                                className: h().list,
                                'data-test-id': v.S7.FOOTER_LINKS_LIST,
                                children: i.map((e) => {
                                    let { id: t, title: i, url: l } = e;
                                    return (0, s.jsx)(
                                        'li',
                                        {
                                            className: h().item,
                                            children: (0, s.jsx)(L.N, { target: '_blank', href: l, className: h().link, 'data-test-id': v.S7.FOOTER_LINK, children: i }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, s.jsx)(S.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: h().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': v.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                C = (e) => {
                    let { className: t, data: i } = e;
                    return (0, s.jsxs)('footer', {
                        className: (0, l.$)(h().root, h().important, t),
                        'data-test-id': v.S7.FOOTER,
                        children: [(0, s.jsx)(k, { links: i.links, disclaimer: i.disclaimer }), (0, s.jsx)(A, { data: i.copyrights })],
                    });
                };
            (0, n.PA)((e) => {
                let { className: t } = e,
                    { location: i } = (0, g.g)(),
                    { formatDate: l, formatMessage: n } = (0, r.A)(),
                    { language: a } = (0, m.h)(),
                    o = d({ formatMessage: n, language: a, tld: i.tld, year: y(l) });
                return (0, s.jsx)(A, { className: t, data: o });
            });
            let P = (0, n.PA)((e) => {
                var t;
                let { className: i } = e,
                    { experiments: n, location: p, user: x } = (0, g.g)(),
                    { formatDate: v, formatMessage: S } = (0, r.A)(),
                    { isEnabled: L } = null != (t = (0, o.P)()) ? t : {},
                    { language: A } = (0, m.h)(),
                    k = ((e) => {
                        let { checkExperiment: t, formatMessage: i, isWebApplication: s, language: l, tld: n, userRegion: r, year: a } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: i, tld: s, language: l, userRegion: n } = e,
                                    r = { id: u.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(u.j.COPYRIGHT_HOLDER, s, l) },
                                    a = { id: u.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(u.j.PRIVACY_POLICY, s, l) },
                                    o = { id: u.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(u.j.AGREEMENT, s, l) },
                                    d = {
                                        id: u.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(u.j.RECOMMENDATION_RULES, s, l),
                                    },
                                    _ = { id: u.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(u.j.HELP, s, l) },
                                    p = [r, o, d];
                                return (i && 'ru' === n && p.push(a), p.push(_), p);
                            })({ formatMessage: i, isWebApplication: s, language: l, tld: n, userRegion: r }),
                            disclaimer: (0, _.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => i({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => i({ id: 'footer.explicit-content' }),
                                userRegion: r,
                            }),
                            copyrights: d({ formatMessage: i, language: l, tld: n, year: a }),
                        };
                    })({
                        checkExperiment: (e, t) => n.checkExperiment(e, t),
                        formatMessage: S,
                        isWebApplication: a.$3,
                        tld: p.tld,
                        language: A,
                        userRegion: x.account.data.userSessionRegionIso,
                        year: y(v),
                    });
                return (0, s.jsx)(C, { className: (0, l.$)({ [h().root_withOffsetForDeeplink]: L }, i), data: k });
            });
        },
        99839: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => s });
            let s = () => ({ year: 'numeric' });
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 3089, 3418, 692, 1191, 9734, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 1924, 5200, 1424, 3317, 5847, 3291, 763,
                2670, 7358,
            ],
            () => e((e.s = 18835)),
        ),
            (_N_E = e.O()));
    },
]);

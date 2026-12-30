(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [453],
    {
        1812: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => r });
            let r = (0, i(12284).A)(Object.getPrototypeOf, Object);
        },
        3150: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => r });
            var r = (function (e) {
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
            i.d(t, { Z: () => s });
            var r = i(67174);
            let s = {
                main: (0, r.u)('/'),
                chart: (0, r.u)('/chart'),
                chartPodcasts: (0, r.u)('/chart/podcasts'),
                collection: (0, r.u)('/collection'),
                collectionAlbums: (0, r.u)('/collection/albums'),
                collectionArtists: (0, r.u)('/collection/artists'),
                collectionClips: (0, r.u)('/collection/clips'),
                collectionDislikes: (0, r.u)('/collection/dislikes'),
                collectionKids: (0, r.u)('/collection/kids'),
                collectionKidsAlbums: (0, r.u)('/collection/kids/albums'),
                collectionKidsPlaylists: (0, r.u)('/collection/kids/playlists'),
                collectionKidsTracks: (0, r.u)('/collection/kids/tracks'),
                collectionNonMusic: (0, r.u)('/collection/non-music'),
                collectionNonMusicLiked: (0, r.u)('/collection/non-music/liked'),
                collectionVibeRooms: (0, r.u)('/collection/multivibes'),
                collectionVibes: (0, r.u)('/collection/vibes'),
                collectionPlaylists: (0, r.u)('/collection/playlists'),
                collectionPlaylistsCreated: (0, r.u)('/collection/playlists/created'),
                collectionPlaylistsLiked: (0, r.u)('/collection/playlists/liked'),
                collectionShelf: (0, r.u)('/collection/shelf'),
                collectionShelfLiked: (0, r.u)('/collection/shelf/liked'),
                collectionShelfNewEpisodes: (0, r.u)('/collection/shelf/new-episodes'),
                collectionShelfRecentlyPlayed: (0, r.u)('/collection/shelf/recently-played'),
                concerts: (0, r.u)('/concerts'),
                kids: (0, r.u)('/kids'),
                mixes: (0, r.u)('/mixes'),
                musicHistory: (0, r.u)('/music-history'),
                muzmarket: (0, r.u)('/muzmarket'),
                mymusic: (0, r.u)('/mymusic'),
                mymusicDownloadsTracks: (0, r.u)('/mymusic/downloads/tracks'),
                multivibe: (0, r.u)('/multivibe'),
                nonMusic: (0, r.u)('/non-music'),
                pay: (0, r.u)('/pay'),
                userSlides: (0, r.u)('/slides/user'),
                search: (0, r.u)('/search'),
                searchHistory: (0, r.u)('/search/history'),
                settings: (0, r.u)('/settings'),
                video: (0, r.u)('/video'),
            };
        },
        6322: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => o });
            var r = i(88800),
                s = i(15077),
                n = i(33719);
            let o = (e) => {
                let { playlist: t, closeToast: i } = e;
                return (0, r.jsx)(n.k, {
                    closeToast: i,
                    entityVariant: s.c.PLAYLIST,
                    entityUrl: t.url,
                    coverUri: t.coverUri,
                    entityTitle: t.title,
                    isPinned: t.isPinned,
                    radius: 's',
                });
            };
        },
        7628: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => _ });
            var r = i(88800),
                s = i(74648),
                n = i(58390),
                o = i(17392),
                l = i(18755),
                a = i(31006),
                c = i(24767),
                u = i(99890),
                d = i(4086),
                p = i(41928);
            let _ = (e) => {
                let { size: t = 'm', variant: i = 'default', color: _ = 'primary', withRipple: m = !0, buttonText: y, isBlock: h, key: x, className: g } = e,
                    f = (0, n.useRouter)(),
                    v = (0, p.N)().get(d.QG),
                    E = (0, l.c)(() => {
                        v.authorizationUrl && ((0, u.uV)({ stage: 'attempt-start', trigger: 'user' }), f.push(v.authorizationUrl));
                    });
                return (0, r.jsx)(
                    a.t,
                    {
                        onClick: E,
                        className: g,
                        isBlock: h,
                        color: _,
                        variant: i,
                        size: t,
                        radius: 'xxxl',
                        withRipple: m,
                        'data-test-id': o.S7.UNAUTHORIZED_BUTTON,
                        children: y || (0, r.jsx)(c.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, r.jsx)(s.A, { id: 'authorization.enter-button' }) }),
                    },
                    x,
                );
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
            i.d(t, { L: () => y });
            var r = i(88800),
                s = i(65724),
                n = i(53548),
                o = i(50987),
                l = i(74648),
                a = i(17392),
                c = i(31006),
                u = i(19696),
                d = i(24767),
                p = i(59304),
                _ = i(4044),
                m = i.n(_);
            let y = (e) => {
                let { reloadBlocks: t, closeToast: i } = e,
                    _ = (0, n.useRef)(null),
                    { formatMessage: y } = (0, o.A)();
                (0, n.useEffect)(() => {
                    var e;
                    null == (e = _.current) || e.focus({ preventScroll: !0 });
                }, []);
                let h = (0, n.useMemo)(
                    () =>
                        (0, r.jsxs)('div', {
                            className: m().message,
                            'data-test-id': a.S7.NOTIFICATION_RELOAD_BLOCKS,
                            children: [
                                (0, r.jsx)(d.t, {
                                    className: m().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    children: (0, r.jsx)(l.A, { id: 'error-messages.error-load-part-page' }),
                                }),
                                (0, r.jsx)(c.t, {
                                    ref: _,
                                    className: m().button,
                                    onClick: t,
                                    variant: 'text',
                                    'aria-label': y({ id: 'interface-actions.reload-part-page' }),
                                    icon: (0, r.jsx)(u.t, { variant: 'reset', size: 'xxs', className: m().icon }),
                                }),
                            ],
                        }),
                    [y, t],
                );
                return (0, r.jsx)(p.$, { className: (0, s.$)(m().root, m().important), message: h, closeToast: i });
            };
        },
        9618: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => n });
            var r = i(53548),
                s = i(72288);
            let n = () => {
                var e;
                let {
                        modals: { buySubscriptionModal: t },
                        user: i,
                        settings: n,
                        familyInvite: o,
                        freeAccess: l,
                    } = (0, s.g)(),
                    a = null == (e = n.browserInfo) ? void 0 : e.isTouch,
                    c = o.modal.isOpened;
                return (0, r.useMemo)(
                    () => ({
                        showBuySubscriptionModal: t.open,
                        hideBuySubscriptionModal: t.close,
                        shouldShowBuySubscriptionModal: (l.isFreeWebUser || !i.isAuthorized) && !!a && !c,
                    }),
                    [t.close, t.open, l.isFreeWebUser, a, i.isAuthorized, c],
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
        11882: (e, t, i) => {
            'use strict';
            i.d(t, { CollectionKidsPlaylistsPage: () => I });
            var r = i(88800),
                s = i(65724),
                n = i(84961),
                o = i(53548),
                l = i(50987),
                a = i(74648),
                c = i(80822),
                u = i(94394),
                d = i(37848),
                p = i(31266),
                _ = i(17392),
                m = i(97674),
                y = i(14847),
                h = i(69630),
                x = i(43861),
                g = i(64284),
                f = i(98427),
                v = i(46422),
                E = i(44230),
                A = i(37670),
                C = i(72288),
                j = i(54320),
                S = i(98904),
                T = i(60266),
                k = i(93317),
                L = i(37770),
                P = i(79418),
                N = i(71104),
                b = i(45654),
                O = i(87110),
                R = i.n(O);
            let I = (0, n.PA)(() => {
                let {
                        settings: { isMobile: e },
                        collection: {
                            kids: { playlists: t },
                        },
                    } = (0, C.g)(),
                    { contentScrollRef: i, setContentScrollRef: n } = (0, E.g)(),
                    O = (0, v.W)(),
                    { formatMessage: I } = (0, l.A)(),
                    Y = (0, o.useCallback)(
                        (e) => {
                            t.getData({ page: e, pageSize: N.c });
                        },
                        [t],
                    );
                (0, j.X)(t.pagesLoader, Y);
                let D = (0, o.useMemo)(() => ({ Footer: () => (0, r.jsx)(T.A, { children: (0, r.jsx)(S.w, { className: R().footer }) }) }), []),
                    M = t.isShimmerVisible ? 20 : t.items.length;
                return ((0, o.useEffect)(
                    () => () => {
                        t.reset();
                    },
                    [t],
                ),
                (0, A.J)(t.isResolved),
                t.isNeededToLoad && (0, o.use)(t.getData({ pageSize: N.c })),
                t.isRejected)
                    ? (0, r.jsx)(y.SomethingWentWrong, {})
                    : t.isEmpty
                      ? (0, r.jsx)(b.i, { title: I({ id: 'entity-names.artist-playlist' }) })
                      : (0, r.jsx)(d.a, {
                            shouldTrackIncomingDeeplink: !0,
                            pageId: c.AppScreen.CollectionKidsPlaylists,
                            pageIdForFrom: f.b.COLLECTION_KIDS_PLAYLISTS,
                            children: (0, r.jsx)(h.h, {
                                scrollElement: i,
                                outerTitle: I({ id: 'entity-names.artist-playlist' }),
                                children: (0, r.jsxs)('div', {
                                    className: R().root,
                                    'data-test-id': _.Xk.collection.COLLECTION_KIDS_PLAYLISTS_PAGE,
                                    children: [
                                        (0, r.jsx)(k.Y, {
                                            variant: k.V.TEXT,
                                            withForwardControl: !1,
                                            withBackwardControl: O.canBack,
                                            children: (0, r.jsx)(m.t, {
                                                variant: 'h2',
                                                weight: 'bold',
                                                size: 'xl',
                                                lineClamp: 1,
                                                children: (0, r.jsx)(a.A, { id: 'entity-names.artist-playlist' }),
                                            }),
                                        }),
                                        (0, r.jsx)(p.F, {
                                            blockId: g.U.PLAYLISTS,
                                            blockType: g.U.PLAYLISTS,
                                            blockPosX: 1,
                                            blockPosY: 1,
                                            objectsCount: t.items.length,
                                            children: (0, r.jsx)(P.$, {
                                                className: (0, s.$)(R().scrollContainer, R().important),
                                                customComponents: D,
                                                itemContentCallback: (e) => {
                                                    let i = t.items[e],
                                                        s = I({ id: 'loading-messages.entity-is-loading' }, { entityName: I({ id: 'entity-names.album' }) });
                                                    return i
                                                        ? (0, r.jsx)(
                                                              u.B,
                                                              {
                                                                  objectType: c.DomainObjectType.Playlist,
                                                                  objectId: i.id,
                                                                  objectPosX: 1,
                                                                  objectPosY: e + 1,
                                                                  children: (0, r.jsx)(x.B, { playlist: i, contentLinesCount: 3, playbackBlockId: '' }),
                                                              },
                                                              i.id,
                                                          )
                                                        : (0, r.jsx)(L.V, { 'aria-label': s, linesCount: 3 });
                                                },
                                                initialItemCount: M,
                                                totalCount: M,
                                                onGetDataByPage: Y,
                                                totalRequests: t.requestsCount,
                                                pageSize: N.c,
                                                listClassName: R().content,
                                                itemClassName: R().item,
                                                handleRef: n,
                                                context: { listAriaLabel: I({ id: 'entity-names.albums' }) },
                                                isMobileLayout: e,
                                                useWindowScroll: e,
                                            }),
                                        }),
                                    ],
                                }),
                            }),
                        });
            });
        },
        14847: (e, t, i) => {
            'use strict';
            i.d(t, { SomethingWentWrong: () => N });
            var r = i(88800),
                s = i(65724),
                n = i(84961),
                o = i(53548),
                l = i(74648);
            i(30282);
            var a = i(80822),
                c = i(78126),
                u = i(17533),
                d = i(37848),
                p = i(31006),
                _ = i(19696),
                m = i(97674),
                y = i(24767),
                h = i(44230),
                x = i(4370),
                g = i(72288),
                f = i(97956),
                v = i(16689),
                E = i(74402),
                A = i(78940);
            let C = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var j = i(96856),
                S = i.n(j);
            let T = (0, n.PA)((e) => {
                let { className: t, withBackwardControl: i = !0, onBack: n } = e,
                    { slam: o } = (0, g.g)(),
                    { contentRef: a } = (0, h.g)(),
                    c = (0, A.Z)(x.Z.mymusicDownloadsTracks.href);
                return (0, r.jsxs)('div', {
                    className: (0, s.$)(S().root, t),
                    children: [
                        i &&
                            (0, r.jsx)(v.L, {
                                withBackwardFallback: '/',
                                className: (0, s.$)(S().navigation, { [S().navigation_desktop]: !a }),
                                withForwardControl: !1,
                                onBackwardClick: n,
                            }),
                        (0, r.jsxs)('div', {
                            className: (0, s.$)(S().content, { [S().content_shrink]: !i }),
                            children: [
                                (0, r.jsx)(E._, { className: S().image, src: C.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, r.jsxs)('div', {
                                    className: S().message,
                                    children: [
                                        (0, r.jsx)(m.t, {
                                            className: S().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, r.jsx)(l.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, r.jsx)(y.t, {
                                            className: S().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, r.jsx)(l.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                o.hasDownloadedTracks &&
                                    (0, r.jsx)(p.t, {
                                        className: S().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, r.jsx)(y.t, {
                                            className: S().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, r.jsx)(l.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var k = i(9184),
                L = i.n(k);
            let P = (0, n.PA)((e) => {
                    let { className: t, withBackwardControl: i = !0, onBack: n } = e,
                        d = (0, o.useContext)(g.P),
                        { contentRef: E } = (0, h.g)(),
                        A = null == d ? void 0 : d.experiments.checkExperiment(f.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let C = (0, u.I)(),
                        j = (0, o.useCallback)(() => {
                            (C({
                                actionType: a.ActionType.Refresh,
                                userInteractionType: a.UserInteractionType.Tap,
                                entityType: a.EntityTypes.Error,
                                entityId: a.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = x.Z.main.href));
                        }, [C]);
                    return A
                        ? (0, r.jsx)(T, { className: t, withBackwardControl: i, onBack: n })
                        : (0, r.jsxs)('div', {
                              className: (0, s.$)(L().root, t),
                              children: [
                                  i &&
                                      (0, r.jsx)(v.L, {
                                          withBackwardFallback: '/',
                                          className: (0, s.$)(L().navigation, { [L().navigation_desktop]: !E }),
                                          withForwardControl: !1,
                                          onBackwardClick: n,
                                      }),
                                  (0, r.jsxs)('div', {
                                      className: (0, s.$)(L().content, { [L().content_shrink]: !i }),
                                      children: [
                                          (0, r.jsx)(_.t, { className: L().icon, variant: 'attention', size: 'xxl' }),
                                          (0, r.jsx)(m.t, {
                                              className: (0, s.$)(L().title, L().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, r.jsx)(l.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, r.jsxs)(y.t, {
                                              className: (0, s.$)(L().text, L().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, r.jsx)(l.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, r.jsx)(p.t, {
                                              onClick: j,
                                              className: L().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, r.jsxs)(y.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, r.jsx)(l.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                N = (e) =>
                    (0, r.jsx)(d.a, {
                        pageId: a.AppScreen.ErrorScreen,
                        pageStyle: a.PageStyles.Fullscreen,
                        pagePlacement: a.PagePlacements.Fullscreen,
                        mainObjectType: a.DomainObjectType.NonApplicable,
                        mainObjectId: a.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, r.jsx)(P, { ...e }),
                    });
            N.displayName = 'SomethingWentWrong';
        },
        15425: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => a });
            var r = i(88800),
                s = i(74648),
                n = i(17392),
                o = i(19696),
                l = i(42551);
            let a = (e) => {
                let { onClick: t, className: i, disabled: a } = e;
                return (0, r.jsx)(l.Dr, {
                    className: i,
                    onClick: t,
                    icon: (0, r.jsx)(o.t, { variant: 'trailer', size: 'xxs' }),
                    disabled: a,
                    'data-test-id': n.S7.CONTEXT_MENU_TRAILER_BUTTON,
                    children: (0, r.jsx)(s.A, { id: 'entity-names.trailer' }),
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
        16992: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => a });
            var r = i(95958),
                s = i(3176),
                n = i(50273),
                o = i(57276);
            let l = function (e) {
                if (!(0, n.A)(e)) return !1;
                var t = (0, s.A)(e);
                return '[object Error]' == t || '[object DOMException]' == t || ('string' == typeof e.message && 'string' == typeof e.name && !(0, o.A)(e));
            };
            function a(e, t) {
                let i = ((e) => {
                        try {
                            return l(e) ? e : Error(String(e));
                        } catch {
                            return Error('Unknown error');
                        }
                    })(t),
                    s = { [r.R8]: i.message };
                return ('code' in i && ('string' == typeof i.code || 'number' == typeof i.code) && (s[r.Vj] = i.code), [{ name: i.name, message: e, stack: i.stack }, s]);
            }
        },
        17017: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { Z: () => r }),
                (function (e) {
                    ((e.METHOD_NOT_SUPPORTED = 'E_BEACON_METHOD_NOT_SUPPORTED'),
                        (e.NOT_AVAILABLE = 'E_BEACON_NOT_AVAILABLE'),
                        (e.QUEUE_FAILED = 'E_BEACON_QUEUE_FAILED'),
                        (e.NO_RESPONSE_DATA = 'E_BEACON_NO_RESPONSE_DATA'),
                        (e.RETRY_EXHAUSTED = 'E_BEACON_RETRY_EXHAUSTED'));
                })(r || (r = {})));
        },
        17533: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => d });
            var r = i(53548),
                s = i(97342),
                n = i(58779),
                o = i(21450),
                l = i(98504),
                a = i(64179),
                c = i(21646),
                u = i(61647);
            let d = (0, n.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(o.I),
                    { hash: t } = (0, a.g)(),
                    { screen: i, tab: n } = (0, c.j)();
                return (0, u.c)((r) => {
                    e &&
                        i &&
                        void 0 !== t &&
                        (0, s.rw)(e, {
                            ...r,
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            skeletonId: i.skeletonId,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            ...(n ?? l.Ve),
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
        19840: (e, t, i) => {
            'use strict';
            (i.d(t, { G: () => s }), i(46606));
            var r = i(91136);
            class s extends r.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(e, t) {
                    (super(e, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: t.cause }),
                        (this.statusCode = t.statusCode),
                        Object.setPrototypeOf(this, s.prototype));
                }
            }
        },
        22505: (e, t, i) => {
            'use strict';
            i.d(t, { d: () => w });
            var r = i(88800),
                s = i(84961),
                n = i(50987),
                o = i(30282),
                l = i(17392),
                a = i(42551),
                c = i(72288),
                u = i(46936),
                d = i(53548),
                p = i(29595),
                _ = i(74965),
                m = i(27506),
                y = i(74648),
                h = i(24767),
                x = i(59304),
                g = i(52424),
                f = i.n(g);
            let v = (e) => {
                    let { closeToast: t } = e;
                    return (0, r.jsx)(x.$, {
                        message: (0, r.jsx)(h.t, {
                            className: f().message,
                            variant: 'div',
                            type: 'controls',
                            size: 'm',
                            children: (0, r.jsx)(y.A, { id: 'playlist-errors.failed-part-tracks-download-xlsx' }),
                        }),
                        closeToast: t,
                    });
                },
                E = (e) => {
                    let { closeToast: t } = e;
                    return (0, r.jsx)(x.$, {
                        message: (0, r.jsx)(h.t, {
                            className: f().message,
                            variant: 'div',
                            type: 'controls',
                            size: 'm',
                            children: (0, r.jsx)(y.A, { id: 'playlist-errors.failed-download-xlsx' }),
                        }),
                        closeToast: t,
                    });
                };
            var A = i(15979),
                C = i.n(A);
            let j = (e) => {
                    let { closeToast: t } = e;
                    return (0, r.jsx)(x.$, {
                        message: (0, r.jsx)(h.t, {
                            variant: 'div',
                            size: 'm',
                            className: C().text,
                            children: (0, r.jsx)(y.A, { id: 'notifications-info.xlsx-success' }),
                        }),
                        closeToast: t,
                        coverRadius: 's',
                    });
                },
                S = () =>
                    (0, r.jsx)(x.$, {
                        message: (0, r.jsx)(h.t, {
                            variant: 'div',
                            size: 'm',
                            className: C().text,
                            children: (0, r.jsx)(y.A, { id: 'notifications-info.xlsx-loading' }),
                        }),
                        coverRadius: 's',
                    }),
                T = function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 40,
                        { fullscreenPlayer: t, playlist: i } = (0, c.g)(),
                        { notify: s, dismiss: n } = (0, _.l)(),
                        o = (0, d.useRef)(null),
                        l = t.isOpened ? p.u.FULLSCREEN_INFO : p.u.INFO;
                    return (0, d.useCallback)(async () => {
                        ((o.current = s((0, r.jsx)(S, {}), { containerId: l, autoClose: !1 })),
                            await i.editorFeature.getAllPlaylistItems({ batchSize: e }),
                            (await i.editorFeature.exportToExcel()) === m.F.OK
                                ? i.areAllTracksUploaded
                                    ? s((0, r.jsx)(j, {}), { containerId: l })
                                    : s((0, r.jsx)(v, {}), { containerId: t.isOpened ? p.u.FULLSCREEN_ERROR : p.u.ERROR, autoClose: !1 })
                                : s((0, r.jsx)(E, {}), { containerId: t.isOpened ? p.u.FULLSCREEN_ERROR : p.u.ERROR, autoClose: !1 }),
                            n({ notificationId: o.current, forceClose: !0 }));
                    }, [e, n, t.isOpened, l, s, i.areAllTracksUploaded, i.editorFeature]);
                };
            var k = i(65724),
                L = i(19696),
                P = i(74406),
                N = i.n(P);
            let b = (e) => {
                    let { text: t, onClick: i, isDisabled: s, className: n, isActive: o, 'aria-label': l } = e;
                    return (0, r.jsxs)(a.Dr, {
                        className: (0, k.$)(n, N().menuItem),
                        onClick: i,
                        disabled: s,
                        isSubMenu: !0,
                        children: [
                            (0, r.jsx)(h.t, { variant: 'div', size: 'm', lineClamp: 1, children: t }),
                            o && (0, r.jsx)(L.t, { className: N().icon, size: 'xxxs', variant: 'check', 'aria-label': l }),
                        ],
                    });
                },
                O = (0, s.PA)(() => {
                    let {
                            playlist: { editorFeature: e },
                        } = (0, c.g)(),
                        { toggleShouldShowDuplicate: t, shouldShowDuplicate: i } = e,
                        { formatMessage: s } = (0, n.A)();
                    return (0, r.jsx)(b, {
                        'aria-label': s({ id: 'entity-names.editor-feature-is-show' }),
                        text: s({ id: 'interface-actions.show-duplicates' }),
                        onClick: t,
                        isActive: i,
                    });
                }),
                R = (0, s.PA)(() => {
                    let {
                            playlist: { editorFeature: e },
                        } = (0, c.g)(),
                        { toggleShouldShowGenre: t, shouldShowGenre: i } = e,
                        { formatMessage: s } = (0, n.A)();
                    return (0, r.jsx)(b, {
                        'aria-label': s({ id: 'entity-names.editor-feature-is-show' }),
                        text: s({ id: 'interface-actions.show-genres' }),
                        onClick: t,
                        isActive: i,
                    });
                }),
                I = (0, s.PA)(() => {
                    let {
                            playlist: { editorFeature: e },
                        } = (0, c.g)(),
                        { toggleShouldShowMajor: t, shouldShowMajor: i } = e,
                        { formatMessage: s } = (0, n.A)();
                    return (0, r.jsx)(b, {
                        'aria-label': s({ id: 'entity-names.editor-feature-is-show' }),
                        text: s({ id: 'interface-actions.show-majors' }),
                        onClick: t,
                        isActive: i,
                    });
                });
            var Y = i(58390),
                D = i(18755);
            let M = (0, s.PA)((e) => {
                    let { adminUrl: t } = e;
                    (0, Y.useRouter)();
                    let i = (0, D.c)(() => {
                        window.open(t, '_blank');
                    });
                    return (0, r.jsx)(a.Dr, {
                        onClick: i,
                        isSubMenu: !0,
                        children: (0, r.jsx)(h.t, { variant: 'div', size: 'm', lineClamp: 1, children: (0, r.jsx)(y.A, { id: 'interface-actions.navigate-to-admin' }) }),
                    });
                }),
                w = (0, s.PA)((e) => {
                    let { entityVariant: t, adminUrl: i, withPlaylistPageFeatures: s, className: d, isDisabled: p } = e,
                        {
                            settings: { isMobile: _ },
                        } = (0, c.g)(),
                        { formatMessage: m } = (0, n.A)();
                    T();
                    let y = t === u.D.PLAYLIST && s,
                        h = t === u.D.PLAYLIST && s,
                        x = t === u.D.PLAYLIST && s,
                        g = t === u.D.PLAYLIST && s;
                    return (0, r.jsxs)(a.W1, {
                        label: m({ id: 'interface-actions.editorial-tools' }),
                        menuClassName: d,
                        offsetOptions: 3,
                        isMobile: _,
                        disabled: p,
                        'data-test-id': l.OA.playlist.CONTEXT_MENU_EDITOR_FEATURES_BUTTON,
                        children: [i && (0, r.jsx)(M, { adminUrl: i }), y && (0, r.jsx)(I, {}), h && (0, r.jsx)(R, {}), x && (0, r.jsx)(O, {}), g && !o.NN && 0],
                    });
                });
        },
        24460: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => p });
            var r = i(88800),
                s = i(96706),
                n = i(53548),
                o = i(50987),
                l = i(29595),
                a = i(74965),
                c = i(72288),
                u = i(66943),
                d = i(6322);
            let p = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, a.l)(),
                    { formatMessage: p } = (0, o.A)(),
                    [_, m] = (0, n.useState)(!1);
                return (0, n.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, r.jsx)(u.h, { error: p({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (_) return;
                    let n = { ...(0, s.HO)(e), url: e.url, isPinned: !e.isPinned };
                    m(!0);
                    let o = await e.togglePin();
                    (m(!1),
                        o
                            ? i((0, r.jsx)(d.l, { playlist: n }), { containerId: l.u.INFO })
                            : i((0, r.jsx)(u.h, { error: p({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [t.isAuthorized, _, e, i, p]);
            };
        },
        30832: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => o });
            var r = i(88800),
                s = i(15077),
                n = i(42729);
            let o = (e) => {
                let { playlist: t, closeToast: i } = e;
                return (0, r.jsx)(n.O, {
                    entityVariant: s.c.PLAYLIST,
                    entityUrl: t.url,
                    collectionUrl: '/collection',
                    entityTitle: t.title,
                    isLiked: t.isLiked,
                    closeToast: i,
                    coverUri: t.coverUri,
                });
            };
        },
        39079: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => l });
            var r = i(18755),
                s = i(27277),
                n = i(72288),
                o = i(9630);
            let l = (e) => {
                let { playContextParams: t, entityId: i, playbackId: l, sonataState: a } = e,
                    c = (0, o.e)(),
                    { sonataState: u } = (0, n.g)(),
                    d = a || u,
                    p = !1,
                    _ = !1,
                    { contextData: m } = t,
                    {
                        type: y,
                        meta: { id: h },
                    } = m,
                    x = d.contextId === String(h) && y === d.contextType;
                if (i) {
                    var g;
                    p = i === (null == (g = d.entityMeta) ? void 0 : g.idWithContext);
                } else p = x;
                return (
                    (_ = p && d.status === s.MT.PLAYING),
                    {
                        isPlaying: _,
                        isCurrent: p,
                        togglePlay: (0, r.c)(() => {
                            var e;
                            if (!c) return Promise.resolve();
                            let r = null == (e = d.entityMeta) ? void 0 : e.idWithContext;
                            return void 0 !== i && i === r ? c.togglePause(l) : c.playContext(t, l);
                        }),
                        restartPlay: (0, r.c)(() => {
                            null == c || c.setProgress(0, l);
                        }),
                    }
                );
            };
        },
        39318: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => r });
            let r = 'onboarding-tooltip';
        },
        42674: (e) => {
            e.exports = {
                root: 'Login_root__VtFg_',
                title: 'Login_title__dqQz1',
                important: 'Login_important__Z8S9I',
                text: 'Login_text__1uju5',
                button: 'Login_button__ZYvZY',
            };
        },
        43861: (e, t, i) => {
            'use strict';
            i.d(t, { B: () => ei });
            var r = i(88800),
                s = i(65724),
                n = i(84961),
                o = i(53548),
                l = i(50987),
                a = i(80822),
                c = i(84807),
                u = i(7600),
                d = i(52104),
                p = i(17392),
                _ = i(18593),
                m = i(18755),
                y = i(65840),
                h = i(71142),
                x = i(19696),
                g = i(15757),
                f = i(24767),
                v = i(13946),
                E = i(85902),
                A = i(24460),
                C = i(5407),
                j = i(57934),
                S = i(84384),
                T = i(4795),
                k = i(78940),
                L = i(55693),
                P = i(39079),
                N = i(72288),
                b = i(86298),
                O = i(81877),
                R = i(49738),
                I = i(91292),
                Y = i(56862),
                D = i(16704),
                M = i(56446),
                w = i(36207),
                U = i(47513),
                z = i(31266),
                K = i(94394),
                F = i(42551),
                B = i(48749),
                W = i(22505),
                J = i(95210),
                H = i(46936),
                q = i(97956),
                G = i(93091),
                X = i(27817),
                V = i(9618),
                $ = i(15425);
            // for PulseSync: BEGIN import the download icon for playlist menu actions
            var pulseSyncPlaylistDownloadIcons = x;
            // for PulseSync: END import the download icon for playlist menu actions
            // for PulseSync: BEGIN imports for native addon context menu items
            var pulseSyncMenuJsx = r,
                pulseSyncMenuItems = F,
                pulseSyncMenuIcons = pulseSyncPlaylistDownloadIcons;
            // for PulseSync: END imports for native addon context menu items
            // for PulseSync: BEGIN refresh the playlist menu when native addon slots change
            const PulseSyncPlaylistMenuItems = (0, n.PA)(({ inject, items }) => {
                const [, refresh] = (0, o.useReducer)((revision) => revision + 1, 0);
                (0, o.useEffect)(() => {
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
                        { shouldShowBuySubscriptionModal: s, showBuySubscriptionModal: n } = (0, V.q)(),
                        o = (0, C.P)(),
                        l = (0, u.S)(),
                        c = (0, m.c)(() => {
                            if (s) return void n();
                            o() || (i.openPlaylistTrailer(t.id), l({ to: a.AppScreen.TrailerScreen }));
                        });
                    return (0, r.jsx)($.N, { onClick: c, disabled: !t.isAvailable });
                }),
                Q = (0, n.PA)((e) => {
                    var t;
                    let { playlist: i, onOpenChange: s, open: n, ...o } = e,
                        {
                            experiments: c,
                            settings: { isMobile: u },
                            user: d,
                        } = (0, N.g)(),
                        _ = (0, E.K)(i),
                        m = (0, A.A)(i),
                        { formatMessage: y } = (0, l.A)(),
                        h = c.checkExperiment(q.z.WebEditorsFeatures, 'on'),
                        x = (0, B.A)({ entityVariant: H.D.PLAYLIST, urlParams: { id: i.uid, kind: i.kind } });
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
                                            s?.(!1);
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
                        (0, r.jsxs)(F.W1, {
                            title: i.title,
                            onOpenChange: s,
                            open: n,
                            offsetOptions: 10,
                            isMobile: u,
                            ariaLabel: y({ id: 'interface-actions.context-menu' }),
                            containerDataTestId: p.Kq.playlist.PLAYLIST_CONTEXT_MENU,
                            ...o,
                            // for PulseSync: BEGIN inject native addon items into the playlist context menu
                            children: pulseSyncRenderMenuItems(pulseSyncInjectPlaylistMenuItems, [
                                h && (0, r.jsx)(W.d, { entityVariant: H.D.PLAYLIST, adminUrl: i.isFavouritePlaylist ? void 0 : x }),
                                !u && (0, r.jsx)(X.L, { onClick: m, isPinned: i.isPinned }),
                                !i.isFavouritePlaylist && (0, r.jsx)(G.T, { onClick: _, isLiked: i.isLiked, disabled: !d.isAuthorized }),
                                // for PulseSync: BEGIN download-to-file action in the playlist context menu
                                (i.tracksCount ?? 1) > 0 &&
                                    (0, r.jsx)(F.Dr, {
                                        onClick: i.downloadToFile,
                                        icon: (0, r.jsx)(pulseSyncPlaylistDownloadIcons.t, { variant: 'download', size: 'xxs' }),
                                        children: 'Скачать в файл',
                                    }),
                                // for PulseSync: END download-to-file action in the playlist context menu
                                (null == (t = i.trailer) ? void 0 : t.isAvailable) &&
                                    (0, r.jsx)(z.F, {
                                        blockType: a.EntityTypes.Menu,
                                        blockId: a.EntityTypes.Menu,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, r.jsx)(K.B, {
                                            objectType: a.DomainObjectType.Playlist,
                                            objectId: i.id,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, r.jsx)(Z, { playlist: i }),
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
                let { className: t, playlist: i, children: n, contentLinesCount: z, playbackBlockId: K, customDescription: F, onCoverMouseDown: B } = e,
                    W = (0, c.D)(),
                    {
                        trailer: J,
                        user: H,
                        paywall: { modal: q },
                    } = (0, N.g)(),
                    { from: G, utmLink: X } = (0, S.f)({ blockId: K, contextId: i.uuid, contextType: _.K.Playlist }),
                    { formatMessage: V } = (0, l.A)(),
                    { sendLikeSearchFeedback: $, sendNavigateSearchFeedback: Z, sendPlaySearchFeedback: ee } = (0, L.z)(),
                    [ei, er] = (0, o.useState)(!1),
                    [es, en] = (0, o.useState)(!1),
                    [eo, el] = (0, o.useState)(!1),
                    ea = (0, U.r)(i),
                    ec = (0, E.K)(i),
                    eu = (0, A.A)(i),
                    ed = (0, u.S)(),
                    ep = (0, d.g)(),
                    e_ = (0, k.Z)(i.url),
                    em = (0, j.F)(),
                    ey = (0, C.P)(),
                    eh = (0, m.c)((e) => {
                        if ((e.stopPropagation(), ey())) return void e.preventDefault();
                        (J.setUtmLink(X), J.openPlaylistTrailer(i.id), em(a.DomainObjectType.Playlist, i.id));
                    }),
                    [ex, eg] = (0, o.useState)(!1),
                    { isPlaying: ef, togglePlay: ev } = (0, P.D)({
                        playContextParams: { contextData: { type: _.K.Playlist, meta: { id: i.id, uuid: i.uuid }, from: G, utmLink: X }, loadContextMeta: !0 },
                    }),
                    eE = (0, m.c)(() => {
                        (ed({ to: a.AppScreen.PlaylistScreen }), null == Z || Z());
                    }),
                    eA = (0, m.c)((e) => {
                        (eE(), e_(e));
                    }),
                    eC = (0, T.N)(),
                    ej = (0, m.c)(() => {
                        if (!ey()) {
                            if (eC) return void q.open();
                            (ei || ef || (er(!0), null == ee || ee()), ev(), ef || ep());
                        }
                    }),
                    eS = (0, m.c)(() => {
                        (es || i.isLiked || (en(!0), null == $ || $()), ec());
                    }),
                    eT = (0, m.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    ek = (0, m.c)((e) => {
                        (el(e), eg(e));
                    }),
                    eL = (0, o.useMemo)(() => {
                        var e;
                        return F
                            ? (0, r.jsx)(f.t, { variant: 'span', type: 'entity', size: 's', weight: 'medium', lineClamp: 2, children: F }, i.getKey('description'))
                            : (null == (e = i.artists) ? void 0 : e.length)
                              ? (0, r.jsx)(
                                    v.i,
                                    { className: et().artists, artists: i.artists, lineClamp: 1, linkClassName: et().artistLink, captionSize: 's' },
                                    i.getKey('description'),
                                )
                              : void 0;
                    }, [F, i]),
                    eP = (0, y.L)(() => {
                        if (!i.isFavouritePlaylist)
                            return (0, r.jsx)(
                                R.c,
                                {
                                    className: (0, s.$)(et().likeButton, et().control),
                                    isLiked: i.isLiked,
                                    onClick: eS,
                                    variant: 'default',
                                    size: 's',
                                    iconSize: 'xxs',
                                    disabled: !H.isAuthorized,
                                },
                                i.getKey('LikeButton'),
                            );
                    }),
                    eN = (0, o.useMemo)(() => {
                        var e;
                        if (null == i || null == (e = i.trailer) ? void 0 : e.isAvailable)
                            return (0, r.jsx)(
                                w.n,
                                {
                                    children: (0, r.jsx)(
                                        M.k,
                                        { className: (0, s.$)(et().trailerButton, et().control), radius: 'round', size: 's', iconSize: 'xxs', onClick: eh },
                                        i.getKey('TrailerButton'),
                                    ),
                                },
                                i.getKey('PlaylilstCardTrailerTooltip'),
                            );
                    }, [eh, i]),
                    eb = (0, o.useMemo)(
                        () =>
                            (0, r.jsx)(
                                Y.O,
                                { onClick: eu, isPinned: i.isPinned, className: (0, s.$)(et().pinButton, et().control), withRipple: !1 },
                                i.getKey('PinButton'),
                            ),
                        [eu, i],
                    ),
                    eO = (0, o.useMemo)(
                        () =>
                            (0, r.jsx)(g.t, {
                                className: et().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': p.Kq.playlist.PLAYLIST_CARD,
                                children: (0, r.jsxs)('div', {
                                    className: et().coverBlock,
                                    onClick: eA,
                                    onMouseDown: B,
                                    children: [
                                        (0, r.jsx)(O.B, {
                                            className: et().image,
                                            src: i.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: ea,
                                            withAvatarReplace: !0,
                                            'aria-hidden': !0,
                                        }),
                                        (0, r.jsx)(h.h, {
                                            isVisible: eo || ex,
                                            className: et().controls,
                                            playControl: (0, r.jsx)(
                                                D.D,
                                                {
                                                    className: (0, s.$)(et().playButton, et().control),
                                                    buttonVariant: 'default',
                                                    withHover: !1,
                                                    iconSize: 'xl',
                                                    variant: 'filled',
                                                    onClick: ej,
                                                    isPlaying: ef,
                                                    disabled: !i.isAvailable,
                                                },
                                                i.getKey('PlayButton'),
                                            ),
                                            likeControl: eP,
                                            menuControl: (0, r.jsx)(
                                                Q,
                                                {
                                                    playlist: i,
                                                    onOpenChange: ek,
                                                    open: eo,
                                                    onClick: eT,
                                                    className: (0, s.$)(et().menuButton, et().control),
                                                    icon: (0, r.jsx)(x.t, { size: 'xxs', variant: 'more' }),
                                                    size: 's',
                                                    'data-test-id': p.Kq.playlist.PLAYLIST_CONTEXT_MENU_BUTTON,
                                                },
                                                i.getKey('PlaylistContextMenu'),
                                            ),
                                            pinControl: eb,
                                            trailerControl: eN,
                                        }),
                                    ],
                                }),
                            }),
                        [eA, B, i, ea, eo, ex, ej, ef, eP, ek, eT, eb, eN],
                    ),
                    eR = !!i.actualLikesCount && !i.isLikesCountHidden;
                return (0, r.jsxs)(h.M, {
                    ref: W,
                    'aria-label': ea,
                    className: (0, s.$)(et().root, t),
                    title: (0, r.jsx)(f.t, {
                        variant: 'div',
                        type: 'entity',
                        size: 's',
                        weight: 'medium',
                        lineClamp: 2,
                        'aria-hidden': !0,
                        'data-test-id': p.Kq.playlist.PLAYLIST_TITLE,
                        children: (0, r.jsx)(I.N, { className: et().titleLink, href: i.url, tabIndex: -1, onClick: eE, children: i.title }),
                    }),
                    srTitle: (0, r.jsx)(I.N, { className: et().srTitleLink, href: i.url, onClick: eE, children: i.title }),
                    contentLinesCount: z,
                    view: eO,
                    description: eL,
                    'data-test-id': p.Kq.playlist.PLAYLIST_ITEM,
                    children: [
                        eR &&
                            (0, r.jsx)(b.x, {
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
        45654: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => A });
            var r = i(88800),
                s = i(84961),
                n = i(74648),
                o = i(31006),
                l = i(19696),
                a = i(72113),
                c = i(97674),
                u = i(24767),
                d = i(69630),
                p = i(46422),
                _ = i(44230),
                m = i(4370),
                y = i(78940),
                h = i(72288),
                x = i(98904),
                g = i(60266),
                f = i(93317),
                v = i(92270),
                E = i.n(v);
            let A = (0, s.PA)((e) => {
                let { title: t } = e,
                    {
                        settings: { isMobile: i },
                    } = (0, h.g)(),
                    { contentScrollRef: s, setContentScrollRef: v } = (0, _.g)(),
                    A = (0, p.W)(),
                    C = (0, y.Z)(m.Z.collectionKids.href);
                return (0, r.jsxs)(d.h, {
                    scrollElement: s,
                    outerTitle: t,
                    children: [
                        (0, r.jsx)(f.Y, {
                            variant: f.V.TEXT,
                            withForwardControl: !1,
                            withBackwardControl: A.canBack,
                            children: (0, r.jsx)(c.t, { variant: 'h2', weight: 'bold', size: i ? 'm' : 'xl', lineClamp: 2, children: t }),
                        }),
                        (0, r.jsxs)(a.N, {
                            ref: v,
                            containerClassName: E().scrollableContainer,
                            className: E().root,
                            children: [
                                (0, r.jsxs)('div', {
                                    className: E().content,
                                    children: [
                                        (0, r.jsx)('div', { className: E().icon, children: (0, r.jsx)(l.t, { variant: 'like', size: 'l' }) }),
                                        (0, r.jsx)(c.t, {
                                            className: E().title,
                                            variant: 'h3',
                                            size: 'xs',
                                            children: (0, r.jsx)(n.A, { id: 'error-messages.empty-collection-kids-sub-page-title' }),
                                        }),
                                        (0, r.jsx)(o.t, {
                                            onClick: C,
                                            className: E().button,
                                            role: 'link',
                                            color: 'secondary',
                                            size: 's',
                                            radius: 'xxxl',
                                            children: (0, r.jsx)(u.t, {
                                                type: 'controls',
                                                variant: 'span',
                                                size: 'm',
                                                children: (0, r.jsx)(n.A, { id: 'error-messages.empty-collection-kids-sub-page-link' }),
                                            }),
                                        }),
                                    ],
                                }),
                                (0, r.jsx)(g.A, { children: (0, r.jsx)(x.w, { className: E().footer }) }),
                            ],
                        }),
                    ],
                });
            });
        },
        46606: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { X: () => r }),
                (function (e) {
                    ((e[(e.NOT_MODIFIED = 304)] = 'NOT_MODIFIED'),
                        (e[(e.NOT_FOUND = 404)] = 'NOT_FOUND'),
                        (e[(e.BAD_REQUEST = 400)] = 'BAD_REQUEST'),
                        (e[(e.REQUEST_TIMEOUT = 408)] = 'REQUEST_TIMEOUT'),
                        (e[(e.PRECONDITION_FAILED = 412)] = 'PRECONDITION_FAILED'),
                        (e[(e.TEAPOT = 418)] = 'TEAPOT'));
                })(r || (r = {})));
        },
        46936: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => r });
            var r = (function (e) {
                return ((e.ALBUM = 'album'), (e.ARTIST = 'artist'), (e.PLAYLIST = 'playlist'), (e.TRACK = 'track'), (e.UGC_TRACK = 'ugc_track'), e);
            })({});
        },
        47513: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => n });
            var r = i(53548),
                s = i(50987);
            let n = (e) => {
                let { formatMessage: t } = (0, s.A)();
                return (0, r.useMemo)(() => {
                    let i = '';
                    e.isLiked && !e.actualLikesCount
                        ? (i = t({ id: 'entity-names.has-your-like' }))
                        : 'number' == typeof e.actualLikesCount &&
                          (i =
                              e.actualLikesCount > 0
                                  ? t({ id: 'entity-names.likes-counter' }, { counter: e.actualLikesCount })
                                  : t({ id: 'entity-names.likes-counter-empty' }));
                    let r = t({ id: 'entity-names.playlist-name' }, { playlistName: e.title });
                    return ''.concat(r, ' ').concat(i);
                }, [t, e]);
            };
        },
        48749: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => n });
            var r = i(60208),
                s = i(46936);
            let n = (e) => {
                let t,
                    { entityVariant: i, urlParams: n } = e,
                    o = (0, r.D)();
                if (
                    n.id &&
                    (t =
                        'production' === o
                            ? ((e) => {
                                  switch (e) {
                                      case s.D.ALBUM:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgLJkvqJ0/LJkvqJ1WMQ06nJD=';
                                      case s.D.PLAYLIST:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3OfLKyfnKA0pl92nJI3YKOfLKyfnKA0YzSwqTyiow91nJD9BzyxWzgcozD9BzgcozD=';
                                      case s.D.ARTIST:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgLKW0nKA0C2SlqTymqRyxCGccMN==';
                                      case s.D.TRACK:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgqUWuL2f/qUWuL2gWMQ06nJD=';
                                      case s.D.UGC_TRACK:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3IaLl92nJI3YKElLJAeC3ElLJAeFJD9Bzyx';
                                  }
                              })(i)
                            : ((e) => {
                                  switch (e) {
                                      case s.D.ALBUM:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgLJkvqJ0/LJkvqJ1WMQ06nJD=';
                                      case s.D.PLAYLIST:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3OfLKyfnKA0pl92nJI3YKOfLKyfnKA0YzSwqTyiow91nJD9BzyxWzgcozD9BzgcozD=';
                                      case s.D.ARTIST:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgLKW0nKA0C2SlqTymqRyxCGccMN==';
                                      case s.D.TRACK:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgqUWuL2f/qUWuL2gWMQ06nJD=';
                                      case s.D.UGC_TRACK:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3IaLl92nJI3YKElLJAeC3ElLJAeFJD9Bzyx';
                                  }
                              })(i))
                )
                    return ((e, t) => {
                        let i = ''.concat(e);
                        for (let [e, r] of Object.entries(t)) i.includes(':'.concat(e)) && ((i = i.replace(':'.concat(e), r.toString())), delete t[e]);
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
            var r = i(4182),
                s = i(3150);
            let n = (e, t, i) => {
                switch (e) {
                    case s.j.YANDEX:
                        if (t === r.r.RU || t === r.r.KZ || t === r.r.KG) return 'https://ya.ru';
                        return;
                    case s.j.YANDEX_PROJECTS:
                        if (t === r.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                    case s.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                    case s.j.COPYRIGHT_HOLDER:
                        if (t === r.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(i);
                    case s.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(i);
                    case s.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case s.j.HELP:
                        if (t === r.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(i);
                    case s.j.PRIVACY_POLICY:
                        if (t === r.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(i);
                    case s.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === r.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case s.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === r.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case s.j.PAYWALL_CASHBACK_TERMS:
                        if (t === r.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case s.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case s.j.PAYWALL_SUPPORT:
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
            var r = i(88800),
                s = i(53548),
                n = i(18755),
                o = i(9492),
                l = i(29595),
                a = i(74965),
                c = i(74773);
            let u = (e, t) => {
                let { notify: i, dismiss: u } = (0, a.l)(),
                    d = (0, s.useRef)(void 0),
                    p = (0, n.c)(() => {
                        var i;
                        (u({ notificationId: d.current }), (d.current = 0));
                        let r = [...(null != (i = e.lastRejectedPagesList) ? i : [])].reverse().filter((t) => {
                            var i;
                            return (null == (i = e.pageStates) ? void 0 : i[t]) === c.G.REJECT;
                        });
                        (e.resetRejectedPagesState(),
                            r.forEach((e) => {
                                t(e);
                            }));
                    });
                (0, s.useEffect)(() => {
                    e.rejectedPagesCount > 0 && !d.current && (d.current = i((0, r.jsx)(o.L, { reloadBlocks: p }), { containerId: l.u.ERROR, autoClose: !1 }));
                }, [u, p, i, e.rejectedPagesCount]);
            };
        },
        57276: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => u });
            var r = i(3176),
                s = i(1812),
                n = i(50273),
                o = Object.prototype,
                l = Function.prototype.toString,
                a = o.hasOwnProperty,
                c = l.call(Object);
            let u = function (e) {
                if (!(0, n.A)(e) || '[object Object]' != (0, r.A)(e)) return !1;
                var t = (0, s.A)(e);
                if (null === t) return !0;
                var i = a.call(t, 'constructor') && t.constructor;
                return 'function' == typeof i && i instanceof i && l.call(i) == c;
            };
        },
        57328: (e, t, i) => {
            'use strict';
            i.d(t, { WithAuth: () => x });
            var r = i(88800),
                s = i(84961),
                n = i(58390),
                o = i(65724),
                l = i(74648),
                a = i(17392),
                c = i(97674),
                u = i(24767),
                d = i(7628),
                p = i(42674),
                _ = i.n(p);
            let m = (0, s.PA)(() =>
                (0, r.jsxs)('div', {
                    className: _().root,
                    'data-test-id': a.e8.login.LOGIN_WIDGET,
                    children: [
                        (0, r.jsx)(c.t, {
                            className: (0, o.$)(_().title, _().important),
                            variant: 'h3',
                            size: 'xs',
                            'data-test-id': a.e8.login.LOGIN_TITLE,
                            children: (0, r.jsx)(l.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, r.jsx)(u.t, {
                            className: (0, o.$)(_().text, _().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            'data-test-id': a.e8.login.LOGIN_TEXT,
                            children: (0, r.jsx)(l.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, r.jsx)(d.H, { size: 'l', className: _().button }),
                    ],
                }),
            );
            var y = i(4370),
                h = i(72288);
            let x = (0, s.PA)((e) => {
                let { children: t, withRedirectToMainPage: i } = e,
                    { user: s } = (0, h.g)();
                return s.isAuthorized ? t : (i && (0, n.redirect)(y.Z.main.href), (0, r.jsx)(m, {}));
            });
        },
        58217: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => d });
            var r = i(53548),
                s = i(54020),
                n = i(18755),
                o = i(4086),
                l = i(41928),
                a = i(72288),
                c = i(85587),
                u = i(15253);
            let d = (e) => {
                let {
                        entity: t,
                        entityType: i,
                        getStorageKey: d,
                        callback: p,
                        onAfterHandled: _,
                        onBeforeHandle: m,
                        onReject: y,
                        modalBehavior: h,
                        preventDefaultWhenSafe: x,
                    } = e,
                    {
                        disclaimerModalState: g,
                        modals: { disclaimerModal: f },
                    } = (0, a.g)(),
                    v = (0, r.useRef)(String((0, s.A)())),
                    E = (0, r.useRef)(!1),
                    A = (0, r.useRef)(!1),
                    C = (0, r.useRef)(0),
                    j = (0, r.useRef)(!0),
                    S = (0, l.N)().get(o.U2),
                    T = null == t ? void 0 : t.getDisclaimerEntityRef(i),
                    k = (0, n.c)((e) => {
                        (x && (null == e || e.preventDefault()), p && p(e), _ && _());
                    });
                (0, r.useEffect)(() => {
                    g.isUnsafeDisclaimerConfirmed && g.id === v.current && !E.current && (k(), (E.current = !0));
                }, [g.id, g.isUnsafeDisclaimerConfirmed, k]);
                let L = null == t ? void 0 : t.resolvedModalData,
                    P =
                        g.id === v.current &&
                        g.entityType === (null == T ? void 0 : T.entityType) &&
                        g.entityId === (null == T ? void 0 : T.entityId) &&
                        g.isNeededToLoad &&
                        !!(null == t ? void 0 : t.isLegalRejected);
                return (
                    (0, r.useEffect)(() => {
                        P && L && g.setModalData(L);
                    }, [g, P, L]),
                    (0, r.useEffect)(
                        () => (
                            (j.current = !0),
                            () => {
                                ((j.current = !1), (C.current += 1), (A.current = !1));
                            }
                        ),
                        [
                            t,
                            null == T ? void 0 : T.entityType,
                            null == T ? void 0 : T.entityId,
                            null == t ? void 0 : t.isLegalRejected,
                            null == t ? void 0 : t.isUnsafeLegal,
                        ],
                    ),
                    (0, n.c)(async (e) => {
                        if (A.current) return;
                        ((A.current = !0), (C.current += 1));
                        let r = C.current;
                        try {
                            if ((null == m || m(e), t)) {
                                var s, n, o;
                                let l = t.getDisclaimerEntityRef(i),
                                    a = null != (s = null == d ? void 0 : d(t, l)) ? s : ''.concat(l.entityType, '_').concat(l.entityId),
                                    p = t.isLegalRejected || t.isUnsafeLegal;
                                if (t.isUnsafeLegal) {
                                    let t = S.get(u.c.ExEx);
                                    if (null == t ? void 0 : t.includes(a)) return void k(e);
                                }
                                if (p) {
                                    null == e || e.preventDefault();
                                    let i = await t.getModalDisclaimerData();
                                    if (C.current !== r || !j.current) return;
                                    (g.setType(t.isUnsafeLegal ? c.Z.UNSAFE : c.Z.REJECT),
                                        g.setDisclaimerRejectHandler(null != y ? y : null),
                                        g.setId(v.current),
                                        g.setEntityKey(a),
                                        g.setCurrentEntityRef(l.entityType, l.entityId),
                                        g.setShouldHistoryBack(!!(null == h ? void 0 : h.shouldHistoryBack)),
                                        g.setShouldCloseModalOnOutsidePress(null == (n = null == h ? void 0 : h.closeOnOutside) || n),
                                        g.setShouldCloseModalOnEscape(null == (o = null == h ? void 0 : h.closeOnEscape) || o),
                                        g.setModalData(null != i ? i : null),
                                        (E.current = !1),
                                        f.open());
                                    return;
                                }
                                (x && (null == e || e.preventDefault()), k(e));
                                return;
                            }
                            (x && (null == e || e.preventDefault()), k(e));
                        } finally {
                            C.current === r && (A.current = !1);
                        }
                    })
                );
            };
        },
        60266: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => o });
            var r = i(88800);
            i(30282);
            var s = i(11006),
                n = i.n(s);
            let o = (e) => {
                let { children: t } = e;
                return (0, r.jsx)('footer', { className: n().empty });
            };
        },
        62293: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => s });
            var r = i(97956);
            let s = (e) => {
                let { checkExperiment: t, getDisclaimerContent: i, getExplicitContent: s, userRegion: n } = e;
                return 'ru' === n && t(r.z.WebNextFooterDisclaimer, 'on') ? i() : s();
            };
        },
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function i(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function r(e) {
                var r = [];
                return (function e(s) {
                    if (null === s || 'object' != typeof s) return s;
                    if (-1 !== r.indexOf(s)) return '[Circular]';
                    if ((r.push(s), 'function' == typeof s.toJSON))
                        try {
                            var n = e(s.toJSON());
                            return (r.pop(), n);
                        } catch (e) {
                            return i(e);
                        }
                    if (Array.isArray(s)) {
                        var o = s.map(e);
                        return (r.pop(), o);
                    }
                    var l = Object.keys(s).reduce(function (r, n) {
                        return (
                            (r[n] = e(
                                (function (e, r) {
                                    if (t.call(e, r))
                                        try {
                                            return e[r];
                                        } catch (e) {
                                            return i(e);
                                        }
                                    return e[r];
                                })(s, n),
                            )),
                            r
                        );
                    }, {});
                    return (r.pop(), l);
                })(e);
            }
            ((e.exports = function (e, t, i) {
                return JSON.stringify(r(e), t, i);
            }),
                (e.exports.ensureProperties = r));
        },
        71104: (e, t, i) => {
            'use strict';
            i.d(t, { c: () => r });
            let r = 20;
        },
        72113: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => u });
            var r = i(12540),
                s = i(70767),
                n = i(5332),
                o = i(53548),
                l = i(88800),
                a = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                c = (e) => {
                    let { forwardRef: t, className: i, containerClassName: o, children: c, ...u } = e,
                        d = (0, s.y)(t, null),
                        p = (0, n.L)({ listenIsScrolling: !0, elementRef: d });
                    return (0, l.jsx)('div', {
                        className: (0, r.t)(a.root, { [a.root_scrolling]: p, [a.root_notScrolling]: !p }, i),
                        ref: d,
                        ...u,
                        children: (0, l.jsx)('div', { className: (0, r.t)(a.container, o), children: c }),
                    });
                },
                u = (0, o.forwardRef)((e, t) => (0, l.jsx)(c, { forwardRef: t, ...e }));
        },
        74406: (e) => {
            e.exports = { menuItem: 'ContextMenuWithCheckItem_menuItem__x6QcI', icon: 'ContextMenuWithCheckItem_icon__GowgV' };
        },
        78126: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => p });
            var r = i(53548),
                s = i(97342),
                n = i(58779),
                o = i(21450),
                l = i(98504),
                a = i(68573),
                c = i(64179),
                u = i(21646),
                d = i(61647);
            let p = (0, n.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(o.I),
                    { hash: t } = (0, c.g)(),
                    { screen: i, tab: n } = (0, u.j)(),
                    p = (0, r.useContext)(a.k)?.session,
                    { current: _ } = (0, r.useRef)(Symbol()),
                    m = !!i,
                    y = (r) => {
                        if (!e || !p || !i?.pageId || void 0 === t || !m) return !1;
                        let o = {
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            skeletonId: i.skeletonId,
                            viewUuid: i.screenViewUuid,
                            ...(n ?? l.Ve),
                        };
                        return (r ? p.open(_, () => (0, s.Fn)(e, o)) : p.close(_, () => (0, s.PO)(e, o)), !0);
                    },
                    [h, x] = (0, r.useState)(() => ({ session: p, send: y, opened: !1 })),
                    g = h;
                (h.session !== p && x((g = { session: p, send: y, opened: !1 })),
                    (0, r.useInsertionEffect)(() => {
                        m && void 0 !== t && (g.send = y);
                    }, [g, t, m, y]));
                let f = (0, d.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, r.useEffect)(
                    () => (
                        f(g, !0),
                        () => {
                            (g.opened && f(g, !1), g.session?.release(_));
                        }
                    ),
                    [_, g, f],
                ),
                    (0, r.useEffect)(() => {
                        f(g, !0);
                    }, [g, t, m, f]));
            });
        },
        79418: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => h });
            var r = i(88800),
                s = i(65724),
                n = i(61013),
                o = i(53548);
            let l = (e) => {
                    let { style: t, forwardRef: i, context: s, ...n } = e,
                        o = (null == s ? void 0 : s.listAriaLabel) || void 0,
                        l = (null == s ? void 0 : s.listRole) || 'region';
                    return (0, r.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: l, 'aria-label': o, style: { ...t }, ref: i, ...n });
                },
                a = (0, o.forwardRef)((e, t) => (0, r.jsx)(l, { forwardRef: t, ...e }));
            var c = i(16434),
                u = i.n(c);
            let d = (e) => {
                    let { style: t, forwardRef: i, withFooter: n, withHeader: o, withForceScroll: l, ...a } = e;
                    return (0, r.jsx)('div', {
                        className: (0, s.$)(u().scroller, { [u().scroller_withFooter]: n, [u().scroller_withHeader]: o, [u().scroller_withForceScroll]: l }),
                        style: { ...t },
                        ref: i,
                        ...a,
                        tabIndex: -1,
                    });
                },
                p = (0, o.forwardRef)((e, t) => (0, r.jsx)(d, { forwardRef: t, ...e }));
            var _ = i(11689),
                m = i(75151);
            let y = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: i,
                            onRangeHandler: s,
                            debounceDurationInMs: n = 100,
                            totalCount: l = 0,
                            shouldTriggerRangeChangedOn: a = [],
                            endReached: c,
                            virtuosoRef: u,
                            ...d
                        } = e,
                        [p, y] = (0, o.useState)(null),
                        h = (0, o.useMemo)(
                            () =>
                                (0, _.A)((e) => {
                                    if ((null == s || s(e), a.length > 0 && y(e), t && i)) {
                                        let r = Math.floor(e.endIndex / t) + 1,
                                            s = Math.floor(e.startIndex / t);
                                        for (let e = s; e < r; e++) i(e);
                                    }
                                }, n),
                            [n, s, t, i, a],
                        );
                    (0, o.useEffect)(() => {
                        a.length > 0 && p && h(p);
                    }, a);
                    let x = (0, o.useMemo)(() => {
                        if (c)
                            return (0, _.A)((e) => {
                                c(e);
                            }, n);
                    }, [c, n]);
                    return (0, r.jsx)(m.sN, { ref: u, rangeChanged: h, totalCount: l, endReached: x, ...d });
                },
                h = (e) => {
                    let {
                            className: t,
                            customComponents: i,
                            onGetDataByPage: l,
                            onGetDataByRange: c,
                            itemClassName: d,
                            itemContentCallback: _,
                            listClassName: m,
                            overscan: h = 700,
                            pageSize: x = 20,
                            totalCount: g,
                            totalRequests: f,
                            debounceDurationInMs: v,
                            initialItemCount: E,
                            minInitialItemCount: A = 20,
                            handleRef: C,
                            alwaysShowScrollbar: j = !1,
                            testId: S,
                            isMobileLayout: T = !1,
                            shouldTriggerRangeChangedOn: k,
                            ...L
                        } = e,
                        [P, N] = (0, o.useState)(!1),
                        b = (0, o.useMemo)(
                            () =>
                                (0, n.A)((e) => {
                                    N(e);
                                }, 100),
                            [],
                        ),
                        O = (0, o.useMemo)(() => {
                            var e, t;
                            return T
                                ? {
                                      Scroller: p,
                                      List: null != (e = null == i ? void 0 : i.List) ? e : a,
                                      Item: null == i ? void 0 : i.Item,
                                      ScrollSeekPlaceholder: null == i ? void 0 : i.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: p,
                                      List: null != (t = null == i ? void 0 : i.List) ? t : a,
                                      Item: null == i ? void 0 : i.Item,
                                      Header: null == i ? void 0 : i.Header,
                                      Footer: null == i ? void 0 : i.Footer,
                                      ScrollSeekPlaceholder: null == i ? void 0 : i.ScrollSeekPlaceholder,
                                  };
                        }, [i, f, T]),
                        R = E ? Math.min(E, A) : void 0;
                    return (0, r.jsxs)('div', {
                        className: (0, s.$)(u().root, { [u().root_scrolling]: P || j, [u().root_notScrolling]: !P && !j }, t),
                        'data-test-id': S,
                        children: [
                            T && (null == i ? void 0 : i.Header) && i.Header(),
                            (0, r.jsx)(y, {
                                overscan: h,
                                components: O,
                                listClassName: m,
                                itemClassName: d,
                                isScrolling: b,
                                itemContent: _,
                                scrollerRef: C,
                                totalCount: g,
                                pageSize: x,
                                onPageHandler: l,
                                onRangeHandler: c,
                                debounceDurationInMs: v,
                                initialItemCount: R,
                                shouldTriggerRangeChangedOn: k,
                                ...L,
                            }),
                            T && (null == i ? void 0 : i.Footer) && i.Footer(),
                        ],
                    });
                };
        },
        85587: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => r, n: () => s });
            var r = (function (e) {
                    return ((e.CONTENT_RESTRICTION = 'CONTENT_RESTRICTION'), (e.REJECT = 'REJECT'), (e.UNSAFE = 'UNSAFE'), e);
                })({}),
                s = (function (e) {
                    return ((e.ALBUM = 'album'), (e.PODCAST = 'podcast'), (e.AUDIOBOOK = 'audiobook'), (e.ARTIST = 'artist'), (e.TRACK = 'track'), (e.CLIP = 'clip'), e);
                })({});
        },
        85902: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => _ });
            var r = i(88800),
                s = i(96706),
                n = i(53548),
                o = i(50987),
                l = i(19388),
                a = i(29595),
                c = i(74965),
                u = i(72288),
                d = i(66943),
                p = i(30832);
            let _ = (e) => {
                let { user: t } = (0, u.g)(),
                    { notify: i } = (0, c.l)(),
                    [_, m] = (0, n.useState)(!1),
                    { formatMessage: y } = (0, o.A)();
                return (0, n.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, r.jsx)(d.h, { error: y({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: a.u.ERROR });
                    if (_) return;
                    let n = { ...(0, s.HO)(e), url: e.url, isLiked: !e.isLiked };
                    m(!0);
                    let o = await e.toggleLike();
                    (m(!1),
                        o === l.f.OK
                            ? i((0, r.jsx)(p.T, { playlist: n }), { containerId: a.u.INFO })
                            : i((0, r.jsx)(d.h, { error: y({ id: 'error-messages.error-during-action' }) }), { containerId: a.u.ERROR }));
                }, [t.isAuthorized, _, e, y, i]);
            };
        },
        87110: (e) => {
            e.exports = {
                root: 'CollectionKidsPlaylistsPage_root__RXH06',
                scrollContainer: 'CollectionKidsPlaylistsPage_scrollContainer__F_oj2',
                important: 'CollectionKidsPlaylistsPage_important__5V_zc',
                footer: 'CollectionKidsPlaylistsPage_footer__R41Ol',
                item: 'CollectionKidsPlaylistsPage_item__ht83l',
                content: 'CollectionKidsPlaylistsPage_content__6Oo1m',
            };
        },
        89916: (e, t, i) => {
            'use strict';
            i.d(t, { GX: () => n.G, X1: () => r.X, m5: () => s.m });
            var r = i(46606),
                s = i(91136),
                n = i(19840);
            i(17017);
        },
        91136: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => s });
            class r extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: i = 'E_INTERNAL', data: s = {}, ...n } = t,
                        o = e || 'Internal error';
                    (super(o, n), (this.message = o), (this.code = i), (this.data = s), (this.stack = Error(o).stack), Object.setPrototypeOf(this, r.prototype));
                }
            }
            class s extends r {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: t = 'E_HTTP_CLIENT', ...i } = {}) {
                    (super(e, { code: t, ...i }), Object.setPrototypeOf(this, s.prototype));
                }
            }
        },
        91531: (e, t, i) => {
            (Promise.resolve().then(i.bind(i, 57328)), Promise.resolve().then(i.bind(i, 11882)));
        },
        92270: (e) => {
            e.exports = {
                root: 'CollectionKidsSubPageEmpty_root__53xVY',
                scrollableContainer: 'CollectionKidsSubPageEmpty_scrollableContainer__Dh6Sp',
                content: 'CollectionKidsSubPageEmpty_content__VZZg5',
                icon: 'CollectionKidsSubPageEmpty_icon__IQAON',
                title: 'CollectionKidsSubPageEmpty_title__t9H4h',
                button: 'CollectionKidsSubPageEmpty_button__26EKY',
                footer: 'CollectionKidsSubPageEmpty_footer__XQnAw',
            };
        },
        94144: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => s, P: () => n });
            var r = i(53548);
            let s = (0, r.createContext)(null),
                n = () => (0, r.useContext)(s);
        },
        95958: (e, t, i) => {
            'use strict';
            i.d(t, { J9: () => l, NU: () => n, R8: () => u, U_: () => s, VT: () => o, Vj: () => d, n4: () => c, uU: () => r, z9: () => a });
            var r = 'http.method',
                s = 'http.url',
                n = 'http.url.query',
                o = 'http.request.headers',
                l = 'http.response.headers',
                a = 'http.status_code',
                c = 'http.response.duration',
                u = 'exception.message',
                d = 'exception.code';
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
        98331: (e, t, i) => {
            'use strict';
            function r({ component: e, status: t, method: i, path: r, host: s }) {
                let n = s ? `${s} ` : '';
                return `[${e}] Request ${t} ${i} ${n}${r}`;
            }
            i.d(t, { n: () => r });
        },
        98904: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => S });
            var r = i(88800),
                s = i(65724),
                n = i(84961),
                o = i(50987),
                l = i(30282),
                a = i(94144),
                c = i(51072),
                u = i(3150);
            let d = (e) => {
                let { formatMessage: t, language: i, tld: r, year: s } = e;
                return {
                    year: s,
                    yandexMusic: { id: u.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(u.j.YANDEX, r, i) },
                    yandexProjects: { id: u.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(u.j.YANDEX_PROJECTS, r, i) },
                };
            };
            var p = i(62293),
                _ = i(99839);
            let m = (e) => e(new Date(), (0, _.m)());
            var y = i(51611),
                h = i(72288),
                x = i(11006),
                g = i.n(x),
                f = i(17392),
                v = i(24767),
                E = i(91292);
            let A = (e) => {
                    let { className: t, data: i } = e;
                    return (0, r.jsxs)('div', {
                        className: (0, s.$)(g().copyrights, t),
                        'data-test-id': f.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, r.jsxs)(v.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: g().text,
                                children: [
                                    '\xa9 ',
                                    i.year,
                                    ' \xa0',
                                    (0, r.jsx)(E.N, {
                                        target: '_blank',
                                        href: i.yandexMusic.url,
                                        className: (0, s.$)(g().copyrightLink, g().yandexMusicLink),
                                        'data-test-id': f.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: i.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, r.jsx)(v.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, r.jsx)(E.N, {
                                target: '_blank',
                                href: i.yandexProjects.url,
                                className: g().copyrightLink,
                                'data-test-id': f.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: i.yandexProjects.title,
                            }),
                        ],
                    });
                },
                C = (e) => {
                    let { disclaimer: t, links: i } = e;
                    return (0, r.jsxs)('div', {
                        className: g().links,
                        children: [
                            (0, r.jsx)('ol', {
                                className: g().list,
                                'data-test-id': f.S7.FOOTER_LINKS_LIST,
                                children: i.map((e) => {
                                    let { id: t, title: i, url: s } = e;
                                    return (0, r.jsx)(
                                        'li',
                                        {
                                            className: g().item,
                                            children: (0, r.jsx)(E.N, { target: '_blank', href: s, className: g().link, 'data-test-id': f.S7.FOOTER_LINK, children: i }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, r.jsx)(v.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: g().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': f.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                j = (e) => {
                    let { className: t, data: i } = e;
                    return (0, r.jsxs)('footer', {
                        className: (0, s.$)(g().root, g().important, t),
                        'data-test-id': f.S7.FOOTER,
                        children: [(0, r.jsx)(C, { links: i.links, disclaimer: i.disclaimer }), (0, r.jsx)(A, { data: i.copyrights })],
                    });
                };
            (0, n.PA)((e) => {
                let { className: t } = e,
                    { location: i } = (0, h.g)(),
                    { formatDate: s, formatMessage: n } = (0, o.A)(),
                    { language: l } = (0, y.h)(),
                    a = d({ formatMessage: n, language: l, tld: i.tld, year: m(s) });
                return (0, r.jsx)(A, { className: t, data: a });
            });
            let S = (0, n.PA)((e) => {
                var t;
                let { className: i } = e,
                    { experiments: n, location: _, user: x } = (0, h.g)(),
                    { formatDate: f, formatMessage: v } = (0, o.A)(),
                    { isEnabled: E } = null != (t = (0, a.P)()) ? t : {},
                    { language: A } = (0, y.h)(),
                    C = ((e) => {
                        let { checkExperiment: t, formatMessage: i, isWebApplication: r, language: s, tld: n, userRegion: o, year: l } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: i, tld: r, language: s, userRegion: n } = e,
                                    o = { id: u.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(u.j.COPYRIGHT_HOLDER, r, s) },
                                    l = { id: u.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(u.j.PRIVACY_POLICY, r, s) },
                                    a = { id: u.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(u.j.AGREEMENT, r, s) },
                                    d = {
                                        id: u.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(u.j.RECOMMENDATION_RULES, r, s),
                                    },
                                    p = { id: u.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(u.j.HELP, r, s) },
                                    _ = [o, a, d];
                                return (i && 'ru' === n && _.push(l), _.push(p), _);
                            })({ formatMessage: i, isWebApplication: r, language: s, tld: n, userRegion: o }),
                            disclaimer: (0, p.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => i({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => i({ id: 'footer.explicit-content' }),
                                userRegion: o,
                            }),
                            copyrights: d({ formatMessage: i, language: s, tld: n, year: l }),
                        };
                    })({
                        checkExperiment: (e, t) => n.checkExperiment(e, t),
                        formatMessage: v,
                        isWebApplication: l.$3,
                        tld: _.tld,
                        language: A,
                        userRegion: x.account.data.userSessionRegionIso,
                        year: m(f),
                    });
                return (0, r.jsx)(j, { className: (0, s.$)({ [g().root_withOffsetForDeeplink]: E }, i), data: C });
            });
        },
        98939: (e, t, i) => {
            'use strict';
            i.d(t, { dZ: () => y, Nh: () => h, xW: () => u });
            var r = i(9519),
                s = i(98331),
                n = i(95958),
                o = i(33580),
                l = i(16992),
                a = i(69629);
            function c(e, t, i) {
                let r = (function (e) {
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
                                                return [null === e ? 'null' : a(e)];
                                            default:
                                                return [];
                                        }
                                    });
                                return a(e);
                            default:
                                return;
                        }
                    } catch (e) {
                        return;
                    }
                })(i);
                void 0 !== r && (e[t] = r);
            }
            let u = [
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
            function d(e, t) {
                let i = {},
                    r = e instanceof Headers ? e.entries() : Object.entries((0, o.u4)(e) ? e : {}),
                    s = 'request' === t ? n.VT : n.J9;
                for (let [e, t] of r) {
                    let r = e.toLowerCase(),
                        n = u.includes('request.headers.'.concat(r)) || u.includes('response.headers.'.concat(r)) ? 'SECRET' : t;
                    c(i, ''.concat(s, '.').concat(r), n);
                }
                return i;
            }
            function p(e) {
                return (0, o.u4)(e) ? e : {};
            }
            function _(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function m(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class y {
                logError(e, t, i, r) {
                    var s, n, o;
                    let l = p(i.cause),
                        a = p(l.request),
                        c = p(l.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (s = a.method) ? s : c.method,
                            url: _(a.url) || _(a.requestUrl) || _(c.url),
                            headers: null != (n = a.headers) ? n : c.headers,
                            body: 'function' == typeof a.json ? void 0 : null != (o = a.json) ? o : c.json,
                        },
                        response: void 0 === l.response ? void 0 : p(l.response),
                        error: i,
                        retryCount: r,
                    });
                }
                log(e) {
                    var t, i;
                    let { level: r, status: o, request: a, error: u } = e,
                        y = _(a.url),
                        h = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(y),
                        x = (function (e, t, i) {
                            let { request: r, response: s, retryCount: o } = e,
                                l = {};
                            if (
                                (c(l, n.uU, r.method),
                                c(l, n.U_, t),
                                c(l, n.NU, (null == i ? void 0 : i.search) ? i.search.slice(1) : void 0),
                                c(l, 'http.request.body', r.body),
                                c(l, 'http.request.retries', o),
                                Object.assign(l, d(r.headers, 'request')),
                                s)
                            ) {
                                let e = p(s.timings);
                                (c(l, n.z9, m(s)), c(l, n.n4, p(e.phases).total), Object.assign(l, d(s.headers, 'response')));
                            }
                            return l;
                        })(e, y, h),
                        g = 'string' == typeof a.method && a.method ? a.method : 'unknown',
                        f = (0, s.n)({
                            component: 'Resource',
                            status: o,
                            method: g,
                            host: null != (t = null == h ? void 0 : h.origin) ? t : 'unknown',
                            path: null != (i = null == h ? void 0 : h.pathname) ? i : 'unknown',
                        });
                    if (!u) return void this.logger[r](f, x);
                    let [v, E] = (0, l.$)(f, u),
                        A = { ...x, ...E };
                    (c(A, 'exception.data', u.data), this.logger[r](v, A));
                }
                constructor(e) {
                    ((0, r._)(this, 'logger', void 0),
                        (0, r._)(this, 'beforeRequestHook', (e) => {
                            this.log({ level: 'info', status: 'start', request: { method: e.method, url: e.url || e.requestUrl, headers: e.headers, body: e.json } });
                        }),
                        (0, r._)(this, 'beforeRetryHook', (e, t) => {
                            this.logError('retry', 'warn', e, t);
                        }),
                        (0, r._)(this, 'afterResponseHook', (e) => {
                            let t = p(e),
                                i = m(t);
                            if (void 0 !== i && i >= 200 && i <= 299) {
                                let i = p(t.request);
                                this.log({ level: 'info', status: 'end', request: { method: i.method, url: e.url, headers: i.headers, body: i.body }, response: t });
                            }
                            return e;
                        }),
                        (0, r._)(this, 'beforeErrorHook', (e) => (this.logError('fail', 'error', e), e)),
                        (this.logger = e));
                }
            }
            let h = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
        99839: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => r });
            let r = () => ({ year: 'numeric' });
        },
        99890: (e, t, i) => {
            'use strict';
            i.d(t, { C8: () => n, UC: () => o, dM: () => l, uV: () => a });
            var r = i(89916),
                s = i(98939);
            let n = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                o = (e) => (e.uid ? 'authorized' : 'no-uid'),
                l = (e) => {
                    if (!(e instanceof r.m5) || !(0, s.Nh)(e.cause)) return 'unexpected';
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
                a = (e) => {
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
                4262, 3089, 3418, 692, 1191, 8767, 983, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 1924, 5200, 1424, 3317, 5847, 3291,
                763, 2670, 7358,
            ],
            () => e((e.s = 91531)),
        ),
            (_N_E = e.O()));
    },
]);

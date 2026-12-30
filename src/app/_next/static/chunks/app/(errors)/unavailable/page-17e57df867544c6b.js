(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7312],
    {
        4370: (e, t, n) => {
            'use strict';
            n.d(t, { Z: () => a });
            var i = n(67174);
            let a = {
                main: (0, i.u)('/'),
                chart: (0, i.u)('/chart'),
                chartPodcasts: (0, i.u)('/chart/podcasts'),
                collection: (0, i.u)('/collection'),
                collectionAlbums: (0, i.u)('/collection/albums'),
                collectionArtists: (0, i.u)('/collection/artists'),
                collectionClips: (0, i.u)('/collection/clips'),
                collectionDislikes: (0, i.u)('/collection/dislikes'),
                collectionKids: (0, i.u)('/collection/kids'),
                collectionKidsAlbums: (0, i.u)('/collection/kids/albums'),
                collectionKidsPlaylists: (0, i.u)('/collection/kids/playlists'),
                collectionKidsTracks: (0, i.u)('/collection/kids/tracks'),
                collectionNonMusic: (0, i.u)('/collection/non-music'),
                collectionNonMusicLiked: (0, i.u)('/collection/non-music/liked'),
                collectionVibeRooms: (0, i.u)('/collection/multivibes'),
                collectionVibes: (0, i.u)('/collection/vibes'),
                collectionPlaylists: (0, i.u)('/collection/playlists'),
                collectionPlaylistsCreated: (0, i.u)('/collection/playlists/created'),
                collectionPlaylistsLiked: (0, i.u)('/collection/playlists/liked'),
                collectionShelf: (0, i.u)('/collection/shelf'),
                collectionShelfLiked: (0, i.u)('/collection/shelf/liked'),
                collectionShelfNewEpisodes: (0, i.u)('/collection/shelf/new-episodes'),
                collectionShelfRecentlyPlayed: (0, i.u)('/collection/shelf/recently-played'),
                concerts: (0, i.u)('/concerts'),
                kids: (0, i.u)('/kids'),
                mixes: (0, i.u)('/mixes'),
                musicHistory: (0, i.u)('/music-history'),
                muzmarket: (0, i.u)('/muzmarket'),
                mymusic: (0, i.u)('/mymusic'),
                mymusicDownloadsTracks: (0, i.u)('/mymusic/downloads/tracks'),
                multivibe: (0, i.u)('/multivibe'),
                nonMusic: (0, i.u)('/non-music'),
                pay: (0, i.u)('/pay'),
                userSlides: (0, i.u)('/slides/user'),
                search: (0, i.u)('/search'),
                searchHistory: (0, i.u)('/search/history'),
                settings: (0, i.u)('/settings'),
                video: (0, i.u)('/video'),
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
        14847: (e, t, n) => {
            'use strict';
            n.d(t, { SomethingWentWrong: () => f });
            var i = n(88800),
                a = n(65724),
                o = n(84961),
                s = n(53548),
                r = n(74648);
            n(30282);
            var l = n(80822),
                c = n(78126),
                b = n(17533),
                x = n(37848),
                W = n(31006),
                N = n(19696),
                d = n(97674),
                u = n(24767),
                m = n(44230),
                p = n(4370),
                y = n(72288),
                g = n(97956),
                k = n(16689),
                h = n(74402),
                S = n(78940);
            let P = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var T = n(96856),
                v = n.n(T);
            let C = (0, o.PA)((e) => {
                let { className: t, withBackwardControl: n = !0, onBack: o } = e,
                    { slam: s } = (0, y.g)(),
                    { contentRef: l } = (0, m.g)(),
                    c = (0, S.Z)(p.Z.mymusicDownloadsTracks.href);
                return (0, i.jsxs)('div', {
                    className: (0, a.$)(v().root, t),
                    children: [
                        n &&
                            (0, i.jsx)(k.L, {
                                withBackwardFallback: '/',
                                className: (0, a.$)(v().navigation, { [v().navigation_desktop]: !l }),
                                withForwardControl: !1,
                                onBackwardClick: o,
                            }),
                        (0, i.jsxs)('div', {
                            className: (0, a.$)(v().content, { [v().content_shrink]: !n }),
                            children: [
                                (0, i.jsx)(h._, { className: v().image, src: P.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, i.jsxs)('div', {
                                    className: v().message,
                                    children: [
                                        (0, i.jsx)(d.t, {
                                            className: v().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, i.jsx)(r.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, i.jsx)(u.t, {
                                            className: v().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, i.jsx)(r.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                s.hasDownloadedTracks &&
                                    (0, i.jsx)(W.t, {
                                        className: v().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, i.jsx)(u.t, {
                                            className: v().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, i.jsx)(r.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var _ = n(9184),
                w = n.n(_);
            // for PulseSync: BEGIN hydrate the offline shell before applying the desktop language
            const subscribeToHydration = () => () => {};
            const clientSnapshot = () => false;
            const serverSnapshot = () => true;
            // for PulseSync: END hydrate the offline shell before applying the desktop language
            let A = (0, o.PA)((e) => {
                    let { className: t, withBackwardControl: n = !0, onBack: o } = e,
                        x = (0, s.useContext)(y.P),
                        { contentRef: h } = (0, m.g)(),
                        S = null == x ? void 0 : x.experiments.checkExperiment(g.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let P = (0, b.I)(),
                        T = (0, s.useCallback)(() => {
                            (P({
                                actionType: l.ActionType.Refresh,
                                userInteractionType: l.UserInteractionType.Tap,
                                entityType: l.EntityTypes.Error,
                                entityId: l.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = p.Z.main.href));
                        }, [P]);
                    // for PulseSync: BEGIN reuse the packaged offline text during hydration
                    const hydrating = s.useSyncExternalStore(subscribeToHydration, clientSnapshot, serverSnapshot);
                    const message = (className, id) => {
                        if (hydrating) {
                            const text = document.getElementsByClassName(className)[0]?.textContent;
                            if (text != null) return text;
                        }
                        return (0, i.jsx)(r.A, { id });
                    };
                    // for PulseSync: END reuse the packaged offline text during hydration
                    return S
                        ? (0, i.jsx)(C, { className: t, withBackwardControl: n, onBack: o })
                        : (0, i.jsxs)('div', {
                              className: (0, a.$)(w().root, t),
                              children: [
                                  n &&
                                      (0, i.jsx)(k.L, {
                                          // for PulseSync: BEGIN hydrate the offline back button label
                                          backLabel: hydrating
                                              ? document.getElementsByClassName(w().navigation)[0]?.querySelector('button')?.getAttribute('aria-label')
                                              : undefined,
                                          // for PulseSync: END hydrate the offline back button label
                                          withBackwardFallback: '/',
                                          className: (0, a.$)(w().navigation, { [w().navigation_desktop]: !h }),
                                          withForwardControl: !1,
                                          onBackwardClick: o,
                                      }),
                                  (0, i.jsxs)('div', {
                                      className: (0, a.$)(w().content, { [w().content_shrink]: !n }),
                                      children: [
                                          (0, i.jsx)(N.t, { className: w().icon, variant: 'attention', size: 'xxl' }),
                                          (0, i.jsx)(d.t, {
                                              className: (0, a.$)(w().title, w().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              // for PulseSync: BEGIN hydrate the offline title
                                              children: message(w().title, 'error-messages.something-went-wrong'),
                                              // for PulseSync: END hydrate the offline title
                                          }),
                                          (0, i.jsxs)(u.t, {
                                              className: (0, a.$)(w().text, w().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              // for PulseSync: BEGIN hydrate the offline hint
                                              children: [!1, message(w().text, 'page-error.try-to-restart-app')],
                                              // for PulseSync: END hydrate the offline hint
                                          }),
                                          (0, i.jsx)(W.t, {
                                              onClick: T,
                                              className: w().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, i.jsxs)(u.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  // for PulseSync: BEGIN hydrate the offline restart button
                                                  children: [!1, message(w().button, 'page-error.restart-app-button')],
                                                  // for PulseSync: END hydrate the offline restart button
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                f = (e) =>
                    (0, i.jsx)(x.a, {
                        pageId: l.AppScreen.ErrorScreen,
                        pageStyle: l.PageStyles.Fullscreen,
                        pagePlacement: l.PagePlacements.Fullscreen,
                        mainObjectType: l.DomainObjectType.NonApplicable,
                        mainObjectId: l.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, i.jsx)(A, { ...e }),
                    });
            f.displayName = 'SomethingWentWrong';
        },
        15947: (e, t, n) => {
            'use strict';
            n.d(t, { U: () => r });
            var i = n(33580),
                a = n(28166),
                o = n(97261);
            let s = [i.cy.HTTP, i.cy.HTTPS, i.cy.MAILTO, i.cy.TEL, a.Lz],
                r = (e, t, n) => {
                    let r;
                    try {
                        r = new URL(t);
                    } catch (e) {
                        return null;
                    }
                    let l = (0, i.Rj)(e, { allowedProtocols: new Set([...s, r.protocol]), baseUrl: r.href });
                    return l.isAllowed
                        ? l.url.protocol === a.Lz
                            ? { type: o.I.DEEPLINK, href: e }
                            : '_blank' !== n && ((e, t) => e.protocol === t.protocol && e.hostname === t.hostname && e.port === t.port)(l.url, r)
                              ? { type: o.I.INTERNAL, href: e }
                              : { type: o.I.EXTERNAL, href: e }
                        : null;
                };
        },
        16151: (e, t, n) => {
            Promise.resolve().then(n.bind(n, 14847));
        },
        16689: (e, t, n) => {
            'use strict';
            n.d(t, { L: () => m });
            var i = n(88800),
                a = n(65724),
                o = n(84961),
                s = n(53548),
                r = n(50987),
                l = n(17392),
                c = n(18755),
                b = n(31006),
                x = n(19696),
                W = n(11689),
                N = n(46422),
                d = n(50320),
                u = n.n(d);
            let m = (0, o.PA)((e) => {
                let {
                        withBackwardControl: t = !0,
                        withForwardControl: n = !0,
                        shouldFocusOnMount: o = !0,
                        className: d,
                        withBackwardFallback: m,
                        buttonSize: p = 'xxs',
                        onBackwardClick: y,
                    } = e,
                    { formatMessage: g } = (0, r.A)(),
                    {
                        canBack: k,
                        canForward: h,
                        moveBack: S,
                        moveForward: P,
                    } = ((e) => {
                        let t = (0, N.W)(),
                            n = (0, s.useMemo)(
                                () =>
                                    (0, W.A)(() => {
                                        if (e && !t.canBack) return void t.replaceState({ href: e });
                                        null == t || t.back();
                                    }, 200),
                                [t, e],
                            ),
                            i = (0, s.useMemo)(
                                () =>
                                    (0, W.A)(() => {
                                        null == t || t.forward();
                                    }, 200),
                                [t],
                            );
                        return { canBack: !!e || t.canBack, canForward: t.canForward, moveBack: n, moveForward: i };
                    })(m),
                    T = (0, s.useRef)(null),
                    v = (0, c.c)((e) => {
                        if ((e.stopPropagation(), y)) return void y();
                        S();
                    }),
                    C = (0, c.c)((e) => {
                        (e.stopPropagation(), P());
                    });
                return (
                    (0, s.useEffect)(() => {
                        o && T.current && k && T.current.focus();
                    }, [k]),
                    (0, i.jsxs)('div', {
                        className: (0, a.$)(u().root, d),
                        'data-test-id': l.Kq.navigation.NAVIGATION_CONTROLS,
                        children: [
                            t &&
                                (0, i.jsx)(b.t, {
                                    ref: T,
                                    // for PulseSync: BEGIN accept the offline shell back label
                                    'aria-label': e.backLabel ?? g({ id: 'navigation.go-back' }),
                                    // for PulseSync: END accept the offline shell back label
                                    radius: 'round',
                                    disabled: !k,
                                    size: p,
                                    icon: (0, i.jsx)(x.t, { size: 'xxs', variant: 'arrowLeft' }),
                                    onClick: v,
                                    'data-test-id': l.Kq.navigation.NAVIGATION_BACKWARD_BUTTON,
                                }),
                            n &&
                                (0, i.jsx)(b.t, {
                                    'aria-label': g({ id: 'navigation.go-forward' }),
                                    radius: 'round',
                                    disabled: !h,
                                    size: p,
                                    icon: (0, i.jsx)(x.t, { size: 'xxs', variant: 'arrowRight' }),
                                    onClick: C,
                                    'data-test-id': l.Kq.navigation.NAVIGATION_FORWARD_BUTTON,
                                }),
                        ],
                    })
                );
            });
        },
        28166: (e, t, n) => {
            'use strict';
            n.d(t, { Lz: () => i, ov: () => a });
            let i = ''.concat('yandexmusic', ':'),
                a = ''.concat(i, '//');
        },
        44230: (e, t, n) => {
            'use strict';
            n.d(t, { M: () => a, g: () => o });
            var i = n(53548);
            let a = (0, i.createContext)({
                    contentRef: null,
                    defaultLayoutRef: null,
                    contentRootRef: null,
                    contentScrollRef: null,
                    sideBannerRef: null,
                    playlistStickyFiltersRef: null,
                    playlistStaticFiltersRef: null,
                    compositePlayerBarRef: null,
                    paywallRef: null,
                    setDefaultLayoutRef: () => {},
                    setContentRef: () => {},
                    setContentRootRef: () => {},
                    setSideBannerRef: () => {},
                    setContentScrollRef: () => {},
                    setPlaylistStickyFiltersRef: () => {},
                    setPlaylistStaticFiltersRef: () => {},
                    setCompositePlayerBarRef: () => {},
                    setPaywallRef: () => {},
                }),
                o = () => (0, i.useContext)(a);
        },
        46422: (e, t, n) => {
            'use strict';
            n.d(t, { Q: () => a, W: () => o });
            var i = n(53548);
            let a = (0, i.createContext)({
                pushState: () => {},
                replaceState: () => {},
                forward: () => {},
                back: () => {},
                canForward: !1,
                canBack: !1,
                state: null,
                length: 0,
            });
            function o() {
                return (0, i.useContext)(a);
            }
        },
        50320: (e) => {
            e.exports = { root: 'NavigationControls_root__V2A3_' };
        },
        78940: (e, t, n) => {
            'use strict';
            (n.d(t, { Z: () => l }), n(30282));
            var i = n(58390),
                a = n(18755),
                o = n(67174),
                s = n(15947),
                r = n(97261);
            let l = (e) => {
                let t = (0, i.useRouter)(),
                    { href: n, target: l } = (0, o.u)(e);
                return (0, a.c)((e) => {
                    let i = (0, s.U)(n, window.location.href, l);
                    if (!i) {
                        null == e || e.preventDefault();
                        return;
                    }
                    (null != e && e.metaKey) ||
                        (null != e && e.ctrlKey) ||
                        (null != e && e.shiftKey) ||
                        (i.type === r.I.EXTERNAL || i.type === r.I.DEEPLINK
                            ? ((e) => {
                                  let { target: t, rel: n } = (0, o.u)(e, { options: { isExternalLink: !0 } });
                                  window.open(e, t, n);
                              })(i.href)
                            : t.push(i.href));
                });
            };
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
        97261: (e, t, n) => {
            'use strict';
            n.d(t, { I: () => i });
            var i = (function (e) {
                return ((e.INTERNAL = 'internal'), (e.EXTERNAL = 'external'), (e.DEEPLINK = 'deeplink'), e);
            })({});
        },
        97956: (e, t, n) => {
            'use strict';
            n.d(t, { z: () => i });
            var i = (function (e) {
                return (
                    (e.WebNextNewTrackModelInPlayer = 'WebNextNewTrackModelInPlayer'),
                    (e.WebNextNewTrackModelOnAlbumPage = 'WebNextNewTrackModelOnAlbumPage'),
                    (e.WebEditorsFeatures = 'WebEditorsFeatures'),
                    (e.WebNextAuthPerf = 'WebNextAuthPerf'),
                    (e.WebNextTagSandbox = 'WebNextTagSandbox'),
                    (e.WebNextServiceWorkerCache = 'WebNextServiceWorkerCache'),
                    (e.WebNextCacheFirstEndpoints = 'WebNextCacheFirstEndpoints'),
                    (e.WebNextUnauthorizedProbe = 'WebNextUnauthorizedProbe'),
                    (e.WebNextForcedLogin = 'WebNextForcedLogin'),
                    (e.WebNextBlockFullscreen = 'WebNextBlockFullscreen'),
                    (e.WebNextDisableCollection = 'WebNextDisableCollection'),
                    (e.WebNextDisableVibe = 'WebNextDisableVibe'),
                    (e.WebNextDisableVibeSettings = 'WebNextDisableVibeSettings'),
                    (e.WebNextProductWithoutRecommendation = 'WebNextProductWithoutRecommendation'),
                    (e.WebNextDisableSearch = 'WebNextDisableSearch'),
                    (e.WebNextDisableKids = 'WebNextDisableKids'),
                    (e.WebNextDisableNonMusic = 'WebNextDisableNonMusic'),
                    (e.WebNextDisablePlus = 'WebNextDisablePlus'),
                    (e.WebNextDisableSendPlaysOnTrackStart = 'WebNextDisableSendPlaysOnTrackStart'),
                    (e.WebNextPlayQueueDnD = 'WebNextPlayQueueDnD'),
                    (e.WebNextCollectionPlaylistsDnD = 'WebNextCollectionPlaylistsDnD'),
                    (e.WebNextCrackdownInterval = 'WebNextCrackdownInterval'),
                    (e.WebNextAdvertTest = 'WebNextAdvertTest'),
                    (e.WebNextBrandedPlayerErids = 'WebNextBrandedPlayerErids'),
                    (e.WebNextConcertsCashback = 'WebNextConcertsCashback'),
                    (e.WebNextBetaLabel = 'WebNextBetaLabel'),
                    (e.WebNextRewind2024 = 'WebNextRewind2024'),
                    (e.WebNextOfflineDegradation = 'WebNextOfflineDegradation'),
                    (e.WebNextLatestGenreAlbumsDegradation = 'WebNextLatestGenreAlbumsDegradation'),
                    (e.WebNextPlaylistFiltersDegradation = 'WebNextPlaylistFiltersDegradation'),
                    (e.WebNextUgcUploadDegradation = 'WebNextUgcUploadDegradation'),
                    (e.WebNextLibrarySyncLimits = 'WebNextLibrarySyncLimits'),
                    (e.WebNextDesktopPaywallInterval = 'WebNextDesktopPaywallInterval'),
                    (e.WebNextPaywallCrackdownInterval = 'WebNextPaywallCrackdownInterval'),
                    (e.WebNextShaderFallbackEnabled = 'WebNextShaderFallbackEnabled'),
                    (e.WebNextShaderV3 = 'WebNextShaderV3'),
                    (e.WebNextDisablePrefetchRequests = 'WebNextDisablePrefetchRequests'),
                    (e.WebNextDeleteIndexedDbPlaysStore = 'WebNextDeleteIndexedDbPlaysStore'),
                    (e.WebNextDeeplinksToMobile = 'WebNextDeeplinksToMobile'),
                    (e.WebNextDownloadAppFullscreen = 'WebNextDownloadAppFullscreen'),
                    (e.WebNextPromoLanding = 'WebNextPromoLanding'),
                    (e.WebNextPromoLandingCrackdownInterval = 'WebNextPromoLandingCrackdownInterval'),
                    (e.WebNextPromoLandingAdvert = 'WebNextPromoLandingAdvert'),
                    (e.WebNextAlbumImpulseBanner = 'WebNextAlbumImpulseBanner'),
                    (e.WebNextPlaylistImpulseBanner = 'WebNextPlaylistImpulseBanner'),
                    (e.WebNextArtistInfo = 'WebNextArtistInfo'),
                    (e.WebNextEnableSendLimitedEntityListToYnison = 'WebNextEnableSendLimitedEntityListToYnison'),
                    (e.WebNextPromoVeryBestRecommendations = 'WebNextPromoVeryBestRecommendations'),
                    (e.WebNextLegalRedirects = 'WebNextLegalRedirects'),
                    (e.WebNextLegalRedirectsToKG = 'WebNextLegalRedirectsToKG'),
                    (e.WebNextRemoveDuplicatePlays = 'WebNextRemoveDuplicatePlays'),
                    (e.WebNextVirtualSkeleton = 'WebNextVirtualSkeleton'),
                    (e.WebNextAlbumDonationButton = 'WebNextAlbumDonationButton'),
                    (e.WebNextAlbumNotModified = 'WebNextAlbumNotModified'),
                    (e.WebNextTrackNotModified = 'WebNextTrackNotModified'),
                    (e.WebNextDisableAds = 'WebNextDisableAds'),
                    (e.WebNextAlbumCPA = 'WebNextAlbumCPA'),
                    (e.WebNextPlusCPA = 'WebNextPlusCPA'),
                    (e.WebNextNewConcertCard = 'WebNextNewConcertCard'),
                    (e.NewConcertsTicketRedesign = 'newConcertsTicketRedesign'),
                    (e.WebNextConcertsTab = 'WebNextConcertsTab'),
                    (e.WebNextTracksPreload = 'WebNextTracksPreload'),
                    (e.WebNextResourcesFileInfo = 'WebNextResourcesFileInfo'),
                    (e.WebNextDisableConcertsTab = 'WebNextDisableConcertsTab'),
                    (e.WebNextFooterDisclaimer = 'WebNextFooterDisclaimer'),
                    (e.WebNextYnisonActivityInterception = 'WebNextYnisonActivityInterception'),
                    (e.WebNextYnisonEnabled = 'WebNextYnisonEnabled'),
                    (e.WebNextYnisonRestoreMusicAsVibe = 'WebNextYnisonRestoreMusicAsVibe'),
                    (e.WebNextVibeDescription = 'WebNextVibeDescription'),
                    (e.WebNextVibeTerminated = 'WebNextVibeTerminated'),
                    (e.WebNextConcertsTicketIcon = 'WebNextConcertsTicketIcon'),
                    (e.WebNextConcertPage = 'WebNextConcertPage'),
                    (e.WebNextCrossMediaPlayer = 'WebNextCrossMediaPlayer'),
                    (e.WebNextConcertTabOnboarding = 'WebNextConcertTabOnboarding'),
                    (e.WebNextPlusOptionsMarketplace = 'WebNextPlusOptionsMarketplace'),
                    (e.WebNextMarketLanding = 'WebNextMarketLanding'),
                    (e.ABTestIds = 'ABTestIds'),
                    (e.WebNextWaveAgentExperiment = 'WebNextWaveAgentExperiment'),
                    (e.WebNextUlitochka = 'WebNextUlitochka'),
                    (e.WebNextPromoLandingLayout = 'WebNextPromoLandingLayout'),
                    (e.WebNextToggleFavouritePlaylistVisibility = 'WebNextToggleFavouritePlaylistVisibility'),
                    (e.WebNextBrandedPlaylistsAxe = 'WebNextBrandedPlaylistsAxe'),
                    (e.WebNextNavbarExplicit = 'WebNextNavbarExplicit'),
                    (e.WebNextEnableSendFadeFieldsInPlays = 'WebNextEnableSendFadeFieldsInPlays'),
                    (e.WebNextYnisonInactiveTimerDesktop = 'WebNextYnisonInactiveTimerDesktop'),
                    (e.WebNextPaywallTopSection = 'WebNextPaywallTopSection'),
                    (e.WebNextPaywallBYTrackTransferText = 'WebNextPaywallBYTrackTransferText'),
                    (e.WebNextPaywallDisclaimer = 'WebNextPaywallDisclaimer'),
                    (e.WebNextSearchConcerts = 'WebNextSearchConcerts'),
                    (e.WebNextConcertsDetailsPage = 'WebNextConcertsDetailsPage'),
                    (e.WebNextYaspSourceLimit = 'WebNextYaspSourceLimit'),
                    (e.WebNextWaveLikesAndShares = 'WebNextWaveLikesAndShares'),
                    (e.WebNextWaveLikesAndSharesNdaLabel = 'WebNextWaveLikesAndSharesNdaLabel'),
                    // for PulseSync: BEGIN yellow play button experiment ID for mod settings
                    (e.WebNextPlayerBarYellowButton = 'WebNextPlayerBarYellowButton'),
                    // for PulseSync: END yellow play button experiment ID for mod settings
                    (e.WebNextNewWaveTab = 'WebNextNewWaveTab'),
                    (e.WebNextWavePauseState = 'WebNextWavePauseState'),
                    (e.WebNextNewWaveEntryPoint = 'WebNextNewWaveEntryPoint'),
                    (e.WebNextMainPlayerAnimation = 'WebNextMainPlayerAnimation'),
                    (e.WebNextPlayerTimecodeTooltip = 'WebNextPlayerTimecodeTooltip'),
                    (e.WebNextNdaLabelOnWaveTab = 'WebNextNdaLabelOnWaveTab'),
                    (e.WebNextPaidPerformancePaywallTopSection = 'WebNextPaidPerformancePaywallTopSection'),
                    (e.WebNextConcertsIdentityEventType = 'WebNextConcertsIdentityEventType'),
                    (e.WebNextWaveScreenWordsInWave = 'WebNextWaveScreenWordsInWave'),
                    (e.WebNextWaveScreenWordsInWaveBigReplica = 'WebNextWaveScreenWordsInWaveBigReplica'),
                    (e.WebNextReplicsLumenUI = 'WebNextReplicsLumenUI'),
                    (e.WebNextReplicsLumenOption = 'WebNextReplicsLumenOption'),
                    (e.WebNextWaveScreenWordsInWaveDirectLinks = 'WebNextWaveScreenWordsInWaveDirectLinks'),
                    (e.WebNextEnableSkipDebounce = 'WebNextEnableSkipDebounce'),
                    (e.WebNextYaspVersion15267 = 'WebNextYaspVersion15267'),
                    (e.WebNextQueryToVibe = 'WebNextQueryToVibe'),
                    (e.WebNextQueryToVibeXLumen = 'WebNextQueryToVibeXLumen'),
                    (e.WebNextQueryToVibeLumenOptionCheck = 'WebNextQueryToVibeLumenOptionCheck'),
                    (e.WebNextErrorAutoSkip = 'WebNextErrorAutoSkip'),
                    (e.WebNextConcertsLocation = 'WebNextConcertsLocation'),
                    (e.WebNextConcertsLocationAll = 'WebNextConcertsLocationAll'),
                    (e.WebNextDesktopWebFreemium = 'WebNextDesktopWebFreemium'),
                    (e.WebNextBatchFeedbacksOnVibeSettingsChange = 'WebNextBatchFeedbacksOnVibeSettingsChange'),
                    (e.WebNextSendRadioStartedOnVibeSettingsChange = 'WebNextSendRadioStartedOnVibeSettingsChange'),
                    (e.WebNextRadioStartedOnSessionCreation = 'WebNextRadioStartedOnSessionCreation'),
                    (e.WebNextStoreDeferredVibeFeedbacks = 'WebNextStoreDeferredVibeFeedbacks'),
                    (e.WebNextDeleteDeferredVibeFeedbacksStore = 'WebNextDeleteDeferredVibeFeedbacksStore'),
                    (e.WebNextYnisonNetworkMonitoring = 'WebNextYnisonNetworkMonitoring'),
                    (e.WebNextYnisonNewConnector = 'WebNextYnisonNewConnector'),
                    (e.WebNextCorrectRotorQueueParam = 'WebNextCorrectRotorQueueParam'),
                    (e.WebNextNewWaveWizard = 'WebNextNewWaveWizard'),
                    (e.WebNextWizardRefreshConfig = 'WebNextWizardRefreshConfig'),
                    (e.WebNextWizard3 = 'WebNextWizard3'),
                    (e.WebNextEnableSendOriginalContextInVibePlays = 'WebNextEnableSendOriginalContextInVibePlays'),
                    (e.WebNextWaveForTwo = 'WebNextWaveForTwo'),
                    (e.WebNextShowReportBug = 'WebNextShowReportBug'),
                    (e.WebNextTrackComplaintForm = 'WebNextTrackComplaintForm'),
                    (e.WebNextLandingSdk = 'WebNextLandingSdk'),
                    (e.WebNextYnisonUseConnectionType = 'WebNextYnisonUseConnectionType'),
                    (e.WebNextWaveForTwoOnboarding = 'WebNextWaveForTwoOnboarding'),
                    (e.WebNextAIContentReductionSetting = 'WebNextAIContentReductionSetting'),
                    (e.WebNextChildContentRestrictions = 'WebNextChildContentRestrictions'),
                    (e.WebNextQueryToVibeInputAnimation = 'WebNextQueryToVibeInputAnimation'),
                    (e.WebNextSendVibeFeedbacksWithTracks = 'WebNextSendVibeFeedbacksWithTracks'),
                    (e.WebNextArtistRecommendationsAutoScroll = 'WebNextArtistRecommendationsAutoScroll'),
                    (e.WebNextOtelTechMetrics = 'WebNextOtelTechMetrics'),
                    (e.WebNextMainPlayerTitle = 'WebNextMainPlayerTitle'),
                    (e.WebNextUnstableMusicScreen = 'WebNextUnstableMusicScreen'),
                    (e.WebNextLumenCollectionEntryPoint = 'WebNextLumenCollectionEntryPoint'),
                    (e.WebNextWebView = 'WebNextWebView'),
                    (e.WebNextYnisonV2 = 'WebNextYnisonV2'),
                    e
                );
            })({});
        },
    },
    (e) => {
        (e.O(0, [4262, 6706, 4786, 6389, 4212, 9598, 6768, 5200, 763, 2670, 7358], () => e((e.s = 16151))), (_N_E = e.O()));
    },
]);

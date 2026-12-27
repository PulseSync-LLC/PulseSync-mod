(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2849],
    {
        3150: (e, t, n) => {
            'use strict';
            n.d(t, { j: () => a });
            var a = (function (e) {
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
        4086: (e, t, n) => {
            'use strict';
            n.d(t, {
                $$: () => eb,
                $5: () => eg,
                $8: () => I,
                $I: () => _,
                $Y: () => eY,
                A4: () => h,
                CN: () => el,
                CR: () => g,
                DP: () => w,
                DT: () => eI,
                DV: () => ep,
                E: () => T,
                EN: () => a,
                Ec: () => s,
                Ez: () => eh,
                G4: () => l,
                GB: () => p,
                GV: () => S,
                Hm: () => u,
                JM: () => eu,
                K1: () => Z,
                LC: () => ev,
                Lb: () => E,
                Lk: () => em,
                N1: () => eW,
                NN: () => G,
                O9: () => Y,
                OP: () => N,
                Oo: () => O,
                P0: () => f,
                P1: () => ec,
                PL: () => ew,
                QG: () => F,
                RD: () => eG,
                RG: () => eK,
                S1: () => i,
                SD: () => J,
                SX: () => eT,
                TD: () => eE,
                TK: () => d,
                Tq: () => eO,
                U2: () => L,
                UB: () => eM,
                Ut: () => $,
                V3: () => C,
                V4: () => A,
                VR: () => eV,
                W5: () => eS,
                WA: () => q,
                X4: () => j,
                X8: () => V,
                Xc: () => ei,
                Z_: () => c,
                Zf: () => r,
                Zi: () => eL,
                Zl: () => eo,
                _1: () => W,
                aE: () => ee,
                by: () => eP,
                c9: () => er,
                cI: () => eF,
                cZ: () => es,
                dA: () => ej,
                dh: () => eR,
                en: () => en,
                eu: () => Q,
                ff: () => eC,
                g5: () => ek,
                gd: () => eN,
                gu: () => m,
                iP: () => eB,
                jQ: () => ea,
                ki: () => et,
                mD: () => o,
                mr: () => x,
                nM: () => X,
                ni: () => eU,
                ok: () => B,
                oo: () => k,
                qN: () => z,
                qT: () => e_,
                qt: () => R,
                re: () => ed,
                ro: () => H,
                s_: () => ef,
                sv: () => ex,
                tz: () => v,
                u2: () => ey,
                uM: () => eA,
                vH: () => M,
                vg: () => eD,
                wH: () => K,
                wK: () => y,
                xF: () => P,
                y$: () => b,
                yq: () => U,
                zj: () => D,
            });
            let a = 'AfterTrackResource',
                r = 'Logger',
                i = 'TechMetricsLogger',
                s = 'OtelLogger',
                o = 'OtelSdk',
                l = 'PlayerMetricsReporter',
                c = 'TechMetricsTelemetry',
                d = 'ModelActionsLogger',
                u = 'HttpClient',
                m = 'HttpBeaconClient',
                b = 'Slam',
                x = 'UgcUploadHttpClient',
                N = 'BaseResourceHttpClient',
                h = 'ResourceHttpClient',
                g = 'ResourceBeaconClient',
                _ = 'AccountResource',
                p = 'OutageNoticeResource',
                W = 'UsersResource',
                C = 'LandingResource',
                y = 'LandingBlocksResource',
                E = 'Landing3Resource',
                v = 'AlbumResource',
                T = 'SlidesResource',
                R = 'MusicExternalApiPrefixUrl',
                S = 'MusicResourceFactory',
                A = 'PublicConfig',
                P = 'ServerConfig',
                f = 'TokenConfig',
                k = 'Storage',
                w = 'CookieStorage',
                L = 'LocalStorage',
                I = 'LibraryResource',
                D = 'LumenResource',
                O = 'TracksResource',
                M = 'SessionStorage',
                j = 'TopResource',
                Y = 'ArtistsResource',
                F = 'Authorization',
                K = 'RedAlertResource',
                B = 'RotorResource',
                V = 'WaveResource',
                U = 'SearchResource',
                G = 'SearchPlaylistResource',
                z = 'PlaylistResource',
                H = 'PlaylistsResource',
                X = 'PinResource',
                $ = 'MetatagsResource',
                Z = 'TagResource',
                Q = 'FeedResource',
                J = 'Wizard3Resource',
                q = 'CONTAINER_USER_ID_TOKEN',
                ee = 'PinsResource',
                et = 'MusicHistoryResource',
                en = 'ChartResource',
                ea = 'ClipsResource',
                er = 'DynamicPagesResource',
                ei = 'CONTAINER_I18N_STORAGE',
                es = 'LyricViewsResource',
                eo = 'NonMusicResource',
                el = 'DonationResource',
                ec = 'LoaderResource',
                ed = 'PrefixlessResource',
                eu = 'StreamsResource',
                em = 'FiltersResource',
                eb = 'UgcResource',
                ex = 'CollectionResource',
                eN = 'AdsResource',
                eh = 'PersonalResource',
                eg = 'AvailabilityResource',
                e_ = 'GetFileInfoResource',
                ep = 'ResourcesFileInfoResource',
                eW = 'DisclaimersResource',
                eC = 'DisclaimerDictionary',
                ey = 'FamilyResource',
                eE = 'ChildrenLandingResource',
                ev = 'TelemetryResource',
                eT = 'Env',
                eR = 'PromoResource',
                eS = 'RumResource',
                eA = 'AcqOffers',
                eP = 'Ynison',
                ef = 'YnisonNewConnector',
                ek = 'YnisonV2',
                ew = 'LabelsResource',
                eL = 'RequestExecutionContext',
                eI = 'ConcertsResource',
                eD = 'YaMetrikaController',
                eO = 'RumTransport',
                eM = 'YaMetrikaTransport',
                ej = 'WordsResource',
                eY = 'WheelResource',
                eF = 'ServiceWorkerUrl',
                eK = 'MocksInitializer',
                eB = 'CacheWorker',
                eV = 'NetworkMonitorFactory',
                eU = 'SkeletonSdk',
                eG = 'TagSandbox';
        },
        4370: (e, t, n) => {
            'use strict';
            n.d(t, { Z: () => r });
            var a = n(67174);
            let r = {
                main: (0, a.u)('/'),
                chart: (0, a.u)('/chart'),
                chartPodcasts: (0, a.u)('/chart/podcasts'),
                collection: (0, a.u)('/collection'),
                collectionAlbums: (0, a.u)('/collection/albums'),
                collectionArtists: (0, a.u)('/collection/artists'),
                collectionClips: (0, a.u)('/collection/clips'),
                collectionDislikes: (0, a.u)('/collection/dislikes'),
                collectionKids: (0, a.u)('/collection/kids'),
                collectionKidsAlbums: (0, a.u)('/collection/kids/albums'),
                collectionKidsPlaylists: (0, a.u)('/collection/kids/playlists'),
                collectionKidsTracks: (0, a.u)('/collection/kids/tracks'),
                collectionNonMusic: (0, a.u)('/collection/non-music'),
                collectionNonMusicLiked: (0, a.u)('/collection/non-music/liked'),
                collectionVibeRooms: (0, a.u)('/collection/multivibes'),
                collectionVibes: (0, a.u)('/collection/vibes'),
                collectionPlaylists: (0, a.u)('/collection/playlists'),
                collectionPlaylistsCreated: (0, a.u)('/collection/playlists/created'),
                collectionPlaylistsLiked: (0, a.u)('/collection/playlists/liked'),
                collectionShelf: (0, a.u)('/collection/shelf'),
                collectionShelfLiked: (0, a.u)('/collection/shelf/liked'),
                collectionShelfNewEpisodes: (0, a.u)('/collection/shelf/new-episodes'),
                collectionShelfRecentlyPlayed: (0, a.u)('/collection/shelf/recently-played'),
                concerts: (0, a.u)('/concerts'),
                kids: (0, a.u)('/kids'),
                mixes: (0, a.u)('/mixes'),
                musicHistory: (0, a.u)('/music-history'),
                muzmarket: (0, a.u)('/muzmarket'),
                mymusic: (0, a.u)('/mymusic'),
                mymusicDownloadsTracks: (0, a.u)('/mymusic/downloads/tracks'),
                multivibe: (0, a.u)('/multivibe'),
                nonMusic: (0, a.u)('/non-music'),
                pay: (0, a.u)('/pay'),
                userSlides: (0, a.u)('/slides/user'),
                search: (0, a.u)('/search'),
                searchHistory: (0, a.u)('/search/history'),
                settings: (0, a.u)('/settings'),
                video: (0, a.u)('/video'),
            };
        },
        6466: (e) => {
            e.exports = {
                root: 'ConcertsDetailsPage_root__Uyap_',
                scrollContainer: 'ConcertsDetailsPage_scrollContainer__BKTRD',
                content: 'ConcertsDetailsPage_content__WsuVk',
                header: 'ConcertsDetailsPage_header__K7UVE',
                container: 'ConcertsDetailsPage_container__swjuX',
                column: 'ConcertsDetailsPage_column__EB1kA',
                row: 'ConcertsDetailsPage_row__oP8Xu',
                shimmerTitle: 'ConcertsDetailsPage_shimmerTitle__vjWfR',
                footer: 'ConcertsDetailsPage_footer__ooBj8',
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
        10270: (e, t, n) => {
            'use strict';
            n.d(t, { r: () => c });
            var a = n(56949),
                r = n(53548),
                i = n(18755),
                s = n(44230),
                o = n(72288);
            let l = { width: 400, height: 400 },
                c = (e) => {
                    let { count: t, getEstimateSize: n, getItemKey: c, gap: d, containerRef: u, overscan: m = 2, useVirtualizerMeasurement: b } = e,
                        {
                            settings: { isMobile: x },
                        } = (0, o.g)(),
                        { contentScrollRef: N } = (0, s.g)(),
                        h = (0, r.useRef)(new Map()),
                        g = (0, r.useRef)(void 0),
                        _ = {
                            count: t,
                            gap: d,
                            getItemKey: c,
                            estimateSize: (e) => {
                                let t = h.current.get(String(e));
                                return null != t ? t : n(e);
                            },
                            overscan: m,
                            initialRect: l,
                            isScrollingResetDelay: 50,
                            scrollMargin: ((e, t, n, a) => {
                                if (!t) return 0;
                                let r = t.getBoundingClientRect().top;
                                return e && 1 ? r + window.scrollY : !e && n ? r - (a ? n.getBoundingClientRect().top + n.clientTop : 0) + n.scrollTop : 0;
                            })(x, u, N, b),
                        },
                        p = (0, a.XW)(_),
                        W = (0, a.Te)({ ..._, getScrollElement: () => N, initialOffset: null == N ? void 0 : N.scrollTop }),
                        C = x ? p : W;
                    b &&
                        (C.shouldAdjustScrollPositionOnItemSizeChange = (e) => {
                            let { scrollElement: t } = C;
                            if (!t) return !1;
                            let n = 'scrollY' in t ? t.scrollY : t.scrollTop;
                            return e.start < n && e.end <= n;
                        });
                    let y = (0, i.c)(() => {
                        C.measure();
                    });
                    return (
                        (0, r.useEffect)(() => {
                            b ||
                                g.current ||
                                (g.current = new ResizeObserver((e) => {
                                    let t = !1;
                                    (e.forEach((e) => {
                                        let n = e.target.getAttribute('data-index');
                                        if (e.target && n) {
                                            let a = e.contentRect.height;
                                            a && a !== h.current.get(n) && (h.current.set(n, e.contentRect.height), (t = !0));
                                        }
                                    }),
                                        t && y());
                                }));
                        }, [y, b]),
                        { virtualizer: C, resizeObserver: g.current }
                    );
                };
        },
        10363: (e, t, n) => {
            'use strict';
            n.d(t, { H: () => r });
            var a = n(19207);
            let r = (e) => (0, a.h)(e.data.concert, e.data.minPrice);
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
        12533: (e, t, n) => {
            'use strict';
            n.d(t, { C: () => a });
            let a = (e, t) => {
                let [n, a] = e.split('?'),
                    r = new URLSearchParams(a || '');
                for (let [e, n] of new URLSearchParams(t).entries()) r.set(e, n);
                let i = r.toString();
                return ''.concat(n).concat(i ? '?'.concat(i) : '');
            };
        },
        13060: (e, t, n) => {
            'use strict';
            n.d(t, { m: () => d });
            var a = n(88800),
                r = n(65724),
                i = n(17392),
                s = n(19696),
                o = n(24767),
                l = n(19872),
                c = n.n(l);
            let d = (e) => {
                let { title: t, className: n, titleClassName: l, valuePercent: d } = e;
                return (0, a.jsxs)('div', {
                    className: (0, r.$)(c().root, n),
                    children: [
                        (0, a.jsx)(s.t, { 'aria-hidden': !0, className: c().icon, variant: 'plus' }),
                        (0, a.jsx)(o.t, {
                            variant: 'span',
                            type: 'text',
                            size: 'm',
                            weight: 'medium',
                            lineClamp: 1,
                            className: (0, r.$)(c().title, l),
                            'data-test-id': i.OA.concert.CONCERT_CARD_CASHBACK,
                            children: d ? ''.concat(d, '%') : t,
                        }),
                    ],
                });
            };
        },
        14847: (e, t, n) => {
            'use strict';
            n.d(t, { SomethingWentWrong: () => f });
            var a = n(88800),
                r = n(65724),
                i = n(84961),
                s = n(53548),
                o = n(74648);
            n(30282);
            var l = n(80822),
                c = n(78126),
                d = n(17533),
                u = n(37848),
                m = n(31006),
                b = n(19696),
                x = n(97674),
                N = n(24767),
                h = n(44230),
                g = n(4370),
                _ = n(72288),
                p = n(97956),
                W = n(16689),
                C = n(74402),
                y = n(78940);
            let E = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var v = n(96856),
                T = n.n(v);
            let R = (0, i.PA)((e) => {
                let { className: t, withBackwardControl: n = !0, onBack: i } = e,
                    { slam: s } = (0, _.g)(),
                    { contentRef: l } = (0, h.g)(),
                    c = (0, y.Z)(g.Z.mymusicDownloadsTracks.href);
                return (0, a.jsxs)('div', {
                    className: (0, r.$)(T().root, t),
                    children: [
                        n &&
                            (0, a.jsx)(W.L, {
                                withBackwardFallback: '/',
                                className: (0, r.$)(T().navigation, { [T().navigation_desktop]: !l }),
                                withForwardControl: !1,
                                onBackwardClick: i,
                            }),
                        (0, a.jsxs)('div', {
                            className: (0, r.$)(T().content, { [T().content_shrink]: !n }),
                            children: [
                                (0, a.jsx)(C._, { className: T().image, src: E.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, a.jsxs)('div', {
                                    className: T().message,
                                    children: [
                                        (0, a.jsx)(x.t, {
                                            className: T().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, a.jsx)(o.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, a.jsx)(N.t, {
                                            className: T().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, a.jsx)(o.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                s.hasDownloadedTracks &&
                                    (0, a.jsx)(m.t, {
                                        className: T().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, a.jsx)(N.t, {
                                            className: T().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, a.jsx)(o.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var S = n(9184),
                A = n.n(S);
            let P = (0, i.PA)((e) => {
                    let { className: t, withBackwardControl: n = !0, onBack: i } = e,
                        u = (0, s.useContext)(_.P),
                        { contentRef: C } = (0, h.g)(),
                        y = null == u ? void 0 : u.experiments.checkExperiment(p.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let E = (0, d.I)(),
                        v = (0, s.useCallback)(() => {
                            (E({
                                actionType: l.ActionType.Refresh,
                                userInteractionType: l.UserInteractionType.Tap,
                                entityType: l.EntityTypes.Error,
                                entityId: l.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = g.Z.main.href));
                        }, [E]);
                    return y
                        ? (0, a.jsx)(R, { className: t, withBackwardControl: n, onBack: i })
                        : (0, a.jsxs)('div', {
                              className: (0, r.$)(A().root, t),
                              children: [
                                  n &&
                                      (0, a.jsx)(W.L, {
                                          withBackwardFallback: '/',
                                          className: (0, r.$)(A().navigation, { [A().navigation_desktop]: !C }),
                                          withForwardControl: !1,
                                          onBackwardClick: i,
                                      }),
                                  (0, a.jsxs)('div', {
                                      className: (0, r.$)(A().content, { [A().content_shrink]: !n }),
                                      children: [
                                          (0, a.jsx)(b.t, { className: A().icon, variant: 'attention', size: 'xxl' }),
                                          (0, a.jsx)(x.t, {
                                              className: (0, r.$)(A().title, A().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, a.jsx)(o.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, a.jsxs)(N.t, {
                                              className: (0, r.$)(A().text, A().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, a.jsx)(o.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, a.jsx)(m.t, {
                                              onClick: v,
                                              className: A().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, a.jsxs)(N.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, a.jsx)(o.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                f = (e) =>
                    (0, a.jsx)(u.a, {
                        pageId: l.AppScreen.ErrorScreen,
                        pageStyle: l.PageStyles.Fullscreen,
                        pagePlacement: l.PagePlacements.Fullscreen,
                        mainObjectType: l.DomainObjectType.NonApplicable,
                        mainObjectId: l.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, a.jsx)(P, { ...e }),
                    });
            f.displayName = 'SomethingWentWrong';
        },
        15253: (e, t, n) => {
            'use strict';
            n.d(t, { c: () => r });
            var a = n(42824),
                r = (function (e) {
                    return (
                        (e.Theme = 'theme'),
                        (e.AllowAnalyticsLogs = 'AllowAnalyticsLogs'),
                        (e.NavbarCollapsed = 'navbarCollapsed'),
                        (e.SessionHistoryState = 'sessionHistoryState'),
                        (e.SessionId = 'Session_id'),
                        (e.YmPlayerRepeatMode = 'ymPlayerRepeatMode'),
                        (e.YmPlayerVolume = 'ymPlayerVolume'),
                        (e.YmPlayerPrevVolume = 'ymPlayerPrevVolume'),
                        (e.YmPlayerShuffle = 'ymPlayerShuffle'),
                        (e.YmPlayerQuality = 'ymPlayerQuality'),
                        (e.YmUid = 'ymUid'),
                        (e.YandexLogin = 'yandex_login'),
                        (e.YandexUid = 'yandexuid'),
                        (e.Oauth = 'oauth'),
                        (e.OauthState = 'oauthState'),
                        (e.ForcedLoginAttempt = 'forcedLoginAttempt'),
                        (e.ForcedLoginSuppressed = 'forcedLoginSuppressed'),
                        (e.ArtistDonationButtonOnbordingShowed = 'ArtistDonationButtonOnbordingShowed'),
                        (e.TrailerButtonOnbordingShowed = 'TrailerButtonOnbordingShowed'),
                        (e.ConcertsTabOnboardingShowed = 'ConcertsTabOnboardingShowed'),
                        (e[(e.SavedUserLanguage = a.s)] = 'SavedUserLanguage'),
                        (e.ExEx = 'ExEx'),
                        (e.ContentRestrictionEnabled = 'contentRestrictionEnabled'),
                        (e.EqualizerConfig = 'EqualizerConfig'),
                        (e.EnableMetricsPluginDebugMode = 'EnableMetricsPluginDebugMode'),
                        (e.TechMetricsExportIntervalSeconds = 'PlayerMetricsExportIntervalSeconds'),
                        (e.EnableYnisonMetricsDebugMode = 'EnableYnisonMetricsDebugMode'),
                        (e.OverwrittenExperiments = 'overwrittenExperiments'),
                        (e.ServiceWorkerCacheEnabled = 'isServiceWorkerCacheEnabled'),
                        (e.Offer = 'offer'),
                        (e.OfflineMode = 'offlineMode'),
                        (e.NavbarDownloadBarIsHidden = 'navbarDownloadBarIsHidden'),
                        (e.OfflineDegradation = 'offlineDegradation'),
                        (e.DesktopPaywall = 'desktopPaywall'),
                        (e.LiteVersionMode = 'liteVersionMode'),
                        (e.DownloadMobileApp = 'downloadMobileApp'),
                        (e.MainPageEntryPointPlayedAnimations = 'mainPageEntryPointPlayedAnimations'),
                        (e.HideDeeplinkAndOnelink = 'hideDeeplinkAndOnelink'),
                        (e.YnisonDeviceId = 'ynisonDeviceId'),
                        (e.CrossFadeMode = 'crossFadeMode'),
                        (e.CustomPlayerThumbConfig = 'CustomPlayerThumbConfig'),
                        (e.BuySubscriptionParams = 'buySubscriptionParams'),
                        (e.EnableCrossfadeDebugMode = 'EnableCrossfadeDebugMode'),
                        (e.EnableBurstDebounceDebugMode = 'EnableBurstDebounceDebugMode'),
                        (e.ConcertLocation = 'concertLocation'),
                        (e.WizardRefresh = 'wizardRefresh'),
                        e
                    );
                })({});
        },
        15947: (e, t, n) => {
            'use strict';
            n.d(t, { U: () => o });
            var a = n(33580),
                r = n(28166),
                i = n(97261);
            let s = [a.cy.HTTP, a.cy.HTTPS, a.cy.MAILTO, a.cy.TEL, r.Lz],
                o = (e, t, n) => {
                    let o;
                    try {
                        o = new URL(t);
                    } catch (e) {
                        return null;
                    }
                    let l = (0, a.Rj)(e, { allowedProtocols: new Set([...s, o.protocol]), baseUrl: o.href });
                    return l.isAllowed
                        ? l.url.protocol === r.Lz
                            ? { type: i.I.DEEPLINK, href: e }
                            : '_blank' !== n && ((e, t) => e.protocol === t.protocol && e.hostname === t.hostname && e.port === t.port)(l.url, o)
                              ? { type: i.I.INTERNAL, href: e }
                              : { type: i.I.EXTERNAL, href: e }
                        : null;
                };
        },
        19207: (e, t, n) => {
            'use strict';
            n.d(t, { h: () => o });
            var a = n(40753),
                r = n(46517),
                i = n(58400),
                s = n(47255);
            let o = (e, t) => {
                var n, o, l, c;
                let { uri: d, color: u } = e.cover || {};
                return (0, a.wg)({
                    id: e.id,
                    title: e.concertTitle,
                    city: e.city,
                    place: e.place,
                    datetime: e.datetime && (0, i.A)(e.datetime),
                    contentRating: e.contentRating,
                    dataSessionId: e.dataSessionId,
                    cover: { uri: d, color: u },
                    rank: e.rank,
                    cashbackTitle: null == (n = e.cashback) ? void 0 : n.title,
                    cashbackValuePercent: null == (o = e.cashback) ? void 0 : o.valuePercent,
                    price: (0, s.J)(t),
                    eventKind: null != (c = null == (l = e.eventInfo) ? void 0 : l.type) ? c : r.Z.UNSPECIFIED,
                });
            };
        },
        19872: (e) => {
            e.exports = { root: 'CashbackBadge_root__hStMF', icon: 'CashbackBadge_icon__RJ6qe', title: 'CashbackBadge_title__neGD7' };
        },
        22989: (e) => {
            e.exports = { root: 'ConcertDate_root__xnVG1', month: 'ConcertDate_month__ti5Na', day: 'ConcertDate_day__YibpP', weekday: 'ConcertDate_weekday__fBZXo' };
        },
        28166: (e, t, n) => {
            'use strict';
            n.d(t, { Lz: () => a, ov: () => r });
            let a = ''.concat('yandexmusic', ':'),
                r = ''.concat(a, '//');
        },
        30064: (e, t, n) => {
            'use strict';
            n.d(t, { a: () => l });
            var a = n(40753),
                r = n(50633),
                i = n(97956),
                s = n(63425);
            let o = a.gK.model('Price', { value: a.gK.number, currency: a.gK.string }),
                l = a.gK
                    .model('Concert', {
                        id: a.gK.string,
                        dataSessionId: a.gK.maybe(a.gK.string),
                        datetime: a.gK.maybe(a.gK.string),
                        city: a.gK.maybe(a.gK.string),
                        place: a.gK.maybe(a.gK.string),
                        contentRating: a.gK.maybe(a.gK.string),
                        price: a.gK.maybe(o),
                        cashbackTitle: a.gK.maybe(a.gK.string),
                        cashbackValuePercent: a.gK.maybe(a.gK.number),
                        title: a.gK.maybe(a.gK.string),
                        cover: a.gK.maybe(s.$),
                        rank: a.gK.maybe(a.gK.number),
                        eventKind: a.gK.maybe(a.gK.string),
                    })
                    .views((e) => ({
                        get isCashbackExperimentEnabled() {
                            let { experiments: t } = (0, r.M)(e);
                            return t.checkExperiment(i.z.WebNextConcertsCashback, 'on');
                        },
                        get isIdentityExperimentEnabled() {
                            let { experiments: t } = (0, r.M)(e);
                            return t.checkExperiment(i.z.WebNextConcertsIdentityEventType, 'on');
                        },
                    }))
                    .actions((e) => ({ getKey: (t) => ''.concat(t, '_').concat(e.id) }));
        },
        31423: (e) => {
            e.exports = { root: 'AfishaWidget_root__Fu9a6', content: 'AfishaWidget_content__YFmbs', widget: 'AfishaWidget_widget__ZdvqS' };
        },
        32414: (e, t, n) => {
            'use strict';
            n.d(t, { s: () => a });
            let a = () => ({ year: 'numeric', month: 'long', day: 'numeric' });
        },
        33075: (e) => {
            e.exports = { root: 'CashbackPercentBadge_root__rP2Rj', icon: 'CashbackPercentBadge_icon__dq7pE', text: 'CashbackPercentBadge_text__Uol3I' };
        },
        34303: (e, t, n) => {
            'use strict';
            n.d(t, { K: () => a });
            var a = (function (e) {
                return (
                    (e.TAB = 'tab'),
                    (e.URL = 'url'),
                    (e.ACTIVE_TAB = 'activeTab'),
                    (e.BLOCK = 'block'),
                    (e.IDS = 'ids'),
                    (e.ACTIVE_INDEX = 'activeIndex'),
                    (e.SORT = 'sort'),
                    (e.OPEN_TRAILER = 'openTrailer'),
                    (e.DEEPLINK = 'deeplink'),
                    (e.SEEDS = 'seeds'),
                    (e.STATION_ID = 'stationId'),
                    (e.OPEN_PLAYER = 'openPlayer'),
                    (e.SCREEN = 'screen'),
                    (e.CLID = 'clid'),
                    (e.UTM_SOURCE = 'utm_source'),
                    (e.YCLID = 'yclid'),
                    (e.UTM_CAMPAIGN = 'utm_campaign'),
                    (e.UTM_MEDIUM = 'utm_medium'),
                    (e.REF_ID = 'ref_id'),
                    (e.LUMEN_AWAKE_PARAM = 'shouldAwakeLumen'),
                    (e.BEST_PLAY = 'bestPlay'),
                    (e.TEXT = 'text'),
                    e
                );
            })({});
        },
        34961: (e, t, n) => {
            'use strict';
            n.d(t, { W: () => h, s: () => g });
            var a = n(88800),
                r = n(84961),
                i = n(58390),
                s = n(53548),
                o = n(33580),
                l = n(39499),
                c = n(89108),
                d = n(70003),
                u = n(72288),
                m = n(16818);
            (0, r.eO)(!1);
            let b = (0, s.createContext)(null),
                x = (e) => {
                    let { children: t, store: n, storeKey: r } = e,
                        i = (0, s.useMemo)(() => ({ store: n, storeKey: r }), [n, r]);
                    return (0, a.jsx)(b.Provider, { value: i, children: t });
                },
                N = (e) => {
                    let { nonce: t, patchKey: n, patchesRef: r } = e;
                    return (
                        (0, i.useServerInsertedHTML)(() => {
                            let e = r.current;
                            return ((r.current = []), 0 === e.length)
                                ? null
                                : (0, a.jsx)('script', {
                                      'data-csp-hash': !0,
                                      dangerouslySetInnerHTML: {
                                          __html: ((e, t) =>
                                              "\n        window.__PAGE_STATE_PATCHES__ = window.__PAGE_STATE_PATCHES__ || {};\n        window.__PAGE_STATE_PATCHES__['"
                                                  .concat(e, "'] =\n            window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'] || [];\n        window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'].push(")
                                                  .concat((0, o.Gr)(t), ");\n        window.dispatchEvent(new Event('")
                                                  .concat(c.O, "'));\n    "))(n, e),
                                      },
                                      nonce: null != t ? t : void 0,
                                  });
                        }),
                        null
                    );
                },
                h = (e) => {
                    let { createStore: t, patchKey: n } = e,
                        r = () => {
                            var e, t;
                            let a = null != (t = null == (e = window.__PAGE_STATE_PATCHES__) ? void 0 : e[n]) ? t : [];
                            return (window.__PAGE_STATE_PATCHES__ && delete window.__PAGE_STATE_PATCHES__[n], a);
                        };
                    return {
                        pageStoreProvider: (e) => {
                            let { children: i, nonce: s } = e,
                                o = (0, m.Y)(),
                                l = (0, u.g)(),
                                { store: b, patchesRef: h } = (0, d.m)({
                                    createStore: () => t({ ...o, rootStore: l }),
                                    getPendingPatchBatches: r,
                                    patchesUpdatedEventName: c.O,
                                });
                            return (0, a.jsxs)(a.Fragment, {
                                children: [(0, a.jsx)(N, { nonce: s, patchKey: n, patchesRef: h }), (0, a.jsx)(x, { store: b, storeKey: n, children: i })],
                            });
                        },
                    };
                };
            function g(e) {
                let { throwOnAbsence: t = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    n = (0, s.useContext)(b);
                if (!n || n.storeKey !== e) {
                    var a;
                    if (!t) return null;
                    throw new l.t('Page store context is missing or has unexpected key', {
                        code: 'E_CONTEXT_PAGE_STORE_NULL',
                        data: { actualStoreKey: null != (a = null == n ? void 0 : n.storeKey) ? a : 'null', expectedStoreKey: e },
                    });
                }
                return n.store;
            }
        },
        36930: (e, t, n) => {
            'use strict';
            n.d(t, { L: () => o });
            var a = n(88800),
                r = n(1952),
                i = n(78373),
                s = n.n(i);
            let o = (e) => {
                let { isActive: t, withMeta: n, withPriceButton: i } = e;
                return (0, a.jsxs)('div', {
                    className: s().root,
                    children: [
                        (0, a.jsx)(r.W, { radius: 'm', className: s().shimmerCover, isActive: t }),
                        (0, a.jsxs)('div', {
                            className: s().meta,
                            children: [
                                (0, a.jsx)(r.W, { isActive: t, radius: 'xxxl', className: s().shimmerTitle }),
                                n &&
                                    (0, a.jsxs)(a.Fragment, {
                                        children: [
                                            (0, a.jsx)(r.W, { isActive: t, radius: 'xxxl', className: s().shimmerInfo }),
                                            (0, a.jsx)(r.W, { isActive: t, radius: 'xxxl', className: s().shimmerCity }),
                                        ],
                                    }),
                            ],
                        }),
                        i && (0, a.jsx)(r.W, { isActive: t, radius: 'xxxl', className: s().shimmerButton }),
                    ],
                });
            };
        },
        38371: (e, t, n) => {
            'use strict';
            n.d(t, { Q: () => L });
            var a = n(88800),
                r = n(84961),
                i = n(74648),
                s = n(80822),
                o = n(84807),
                l = n(7600),
                c = n(17392),
                d = n(18755),
                u = n(65840),
                m = n(25005),
                b = n(31006),
                x = n(12737),
                N = n(24767),
                h = n(78940),
                g = n(72288),
                _ = n(97956),
                p = n(49176),
                W = n(67174),
                C = n(76484),
                y = n(44167),
                E = n(13060);
            let v = ' • ',
                T = (e, t) => {
                    let n = [];
                    return (e.city && n.push(e.city), e.place && n.push(e.place), n.join(t));
                };
            var R = n(95960),
                S = n.n(R);
            let A = (0, r.PA)((e) => {
                let { concert: t, cashback: n } = e;
                return (0, a.jsxs)('div', {
                    className: S().meta,
                    children: [
                        (0, a.jsx)(N.t, {
                            variant: 'span',
                            type: 'controls',
                            size: 'l',
                            weight: 'medium',
                            lineClamp: 1,
                            className: S().title,
                            'data-test-id': c.OA.concert.CONCERT_CARD_TITLE,
                            children: t.title,
                        }),
                        (0, a.jsxs)(N.t, {
                            variant: 'span',
                            type: 'controls',
                            weight: 'medium',
                            className: S().info,
                            children: [
                                (0, a.jsx)(N.t, {
                                    variant: 'span',
                                    type: 'controls',
                                    weight: 'medium',
                                    lineClamp: 1,
                                    className: S().location,
                                    'aria-label': T(t, ' '),
                                    'data-test-id': c.OA.concert.CONCERT_CARD_LOCATION,
                                    children: T(t, v),
                                }),
                                (0, a.jsx)(N.t, { 'aria-hidden': !0, className: S().separator, variant: 'span', type: 'controls', weight: 'medium', children: v }),
                                (0, a.jsx)(N.t, {
                                    variant: 'span',
                                    type: 'controls',
                                    weight: 'medium',
                                    className: S().rating,
                                    'data-test-id': c.OA.concert.CONCERT_CARD_CONTENT_RATING,
                                    children: t.contentRating,
                                }),
                            ],
                        }),
                        n,
                    ],
                });
            });
            var P = n(52018),
                f = n(53587),
                k = n(78373),
                w = n.n(k);
            let L = (0, r.PA)((e) => {
                var t, n, r;
                let { concert: v, withMask: T = !0, withPriceButton: R, withInlineMeta: S = !1 } = e,
                    { state: k, toggleTrue: L, toggleFalse: I } = (0, m.e)(!1),
                    D = (0, o.D)(),
                    { experiments: O } = (0, g.g)(),
                    M = O.checkExperiment(_.z.WebNextConcertPage, 'on'),
                    j = (0, l.S)(),
                    Y = (0, C.Y)(),
                    { href: F } = (0, W.u)('/concert/:concertId', { params: { concertId: v.id } }),
                    K = (0, h.Z)(F),
                    B = Y(v),
                    V = (0, d.c)((e) => {
                        (j({ to: s.AppScreen.ConcertPurchaseScreen }), L(), null == e || e.stopPropagation());
                    }),
                    U = (0, d.c)((e) => {
                        if (!M) return void V(e);
                        (j({ to: s.AppScreen.ConcertScreen }), K(e));
                    }),
                    G = (0, d.c)((e) => {
                        (e.code === p.v.SPACE || e.code === p.v.ENTER) && (e.preventDefault(), U());
                    }),
                    z = (0, d.c)((e) => {
                        M && (V(e), e.preventDefault());
                    }),
                    H = (0, u.L)(() => {
                        let e = v.isIdentityExperimentEnabled && v.cashbackValuePercent,
                            t = !v.isIdentityExperimentEnabled && v.isCashbackExperimentEnabled && v.cashbackTitle;
                        if (e || t)
                            return (0, a.jsx)(E.m, {
                                className: w().cashback,
                                titleClassName: w().cashbackTitle,
                                title: v.cashbackTitle,
                                valuePercent: v.cashbackValuePercent,
                            });
                    }),
                    X = (0, a.jsx)(P.M, { concert: v, withCashback: !1, withInlineMeta: S, titleSize: 'l' }),
                    $ = (0, a.jsx)(A, { concert: v, cashback: H });
                return (0, a.jsxs)(a.Fragment, {
                    children: [
                        (0, a.jsxs)('div', {
                            className: w().root,
                            role: 'button',
                            tabIndex: 0,
                            onClick: U,
                            onKeyDown: G,
                            ref: D,
                            'data-test-id': c.OA.concert.CONCERT_CARD,
                            children: [
                                (0, a.jsx)(x.t, { children: (0, a.jsx)(N.t, { variant: 'div', children: (0, a.jsx)(i.A, { id: 'entity-names.concert' }) }) }),
                                (0, a.jsx)('div', {
                                    className: w().cover,
                                    children: (0, a.jsx)(f.W, {
                                        datetime: v.datetime,
                                        coverColor: null == (t = v.cover) ? void 0 : t.color,
                                        uri: null == (n = v.cover) ? void 0 : n.uri,
                                        withMask: T,
                                        cashbackPercent: v.isIdentityExperimentEnabled ? v.cashbackValuePercent : void 0,
                                    }),
                                }),
                                v.isIdentityExperimentEnabled ? X : $,
                                !!(null == (r = v.price) ? void 0 : r.value) && (0, a.jsx)(x.t, { children: (0, a.jsx)(N.t, { variant: 'div', children: B }) }),
                                R &&
                                    (0, a.jsx)(b.t, {
                                        'aria-hidden': !0,
                                        tabIndex: -1,
                                        radius: 'xxxl',
                                        className: w().button,
                                        size: 'default',
                                        variant: 'default',
                                        color: 'primary',
                                        onClick: z,
                                        'data-test-id': c.OA.concert.CONCERT_CARD_BUTTON,
                                        children: B,
                                    }),
                            ],
                        }),
                        (0, a.jsx)(y.h, { dataSessionId: v.dataSessionId, isOpened: k, onOpen: L, onClose: I }),
                    ],
                });
            });
        },
        41928: (e, t, n) => {
            'use strict';
            n.d(t, { B: () => i, N: () => s });
            var a = n(53548),
                r = n(39499);
            let i = (0, a.createContext)(null);
            function s() {
                let e = (0, a.useContext)(i);
                if (null === e) throw new r.t('Container cannot be null, please add a context provider', { code: 'E_CONTEXT_CONTAINER_NULL' });
                return e;
            }
        },
        44167: (e, t, n) => {
            'use strict';
            n.d(t, { h: () => p });
            var a = n(88800),
                r = n(53548),
                i = n(50987),
                s = n(30282),
                o = n(17392),
                l = n(31006),
                c = n(85873),
                d = n(12737),
                u = n(4086),
                m = n(41928),
                b = n(12149),
                x = n(58390),
                N = n(12533),
                h = n(34303),
                g = n(31423),
                _ = n.n(g);
            let p = (e) => {
                let { dataSessionId: t, isOpened: n, onOpen: g, onClose: p } = e,
                    W = (0, m.N)().get(u.V4),
                    { formatMessage: C } = (0, i.A)(),
                    y = (() => {
                        let e = (0, x.useSearchParams)();
                        return (0, r.useCallback)(
                            (t) => {
                                let n = e.get(h.K.UTM_CAMPAIGN);
                                if (!n) return t;
                                let a = new URLSearchParams();
                                return (a.set(h.K.UTM_SOURCE, 'campaignid_'.concat(n)), (0, N.C)(t, a));
                            },
                            [e],
                        );
                    })(),
                    E = (0, r.useCallback)(
                        (e) => {
                            e.origin === W.afisha.host && 'close' === e.data.type && p();
                        },
                        [p, W.afisha.host],
                    );
                (0, r.useEffect)(
                    () => (
                        window.addEventListener('message', E),
                        () => {
                            window.removeEventListener('message', E);
                        }
                    ),
                    [E],
                );
                let v = (0, r.useCallback)(
                        (e) => {
                            e ? g() : p();
                        },
                        [p, g],
                    ),
                    T = (0, s.tE)(W, (0, b.u)()),
                    R = y(''.concat(W.afisha.host, '/w/sessions/').concat(t, '?clientKey=').concat(T));
                return (0, a.jsxs)(c.a, {
                    size: 'fitContent',
                    placement: 'center',
                    open: n,
                    onOpenChange: v,
                    onClose: p,
                    showHeader: !1,
                    className: _().widget,
                    contentClassName: _().content,
                    overlayColor: 'full',
                    'data-test-id': o.OA.concert.AFISHA_MODAL,
                    children: [
                        (0, a.jsx)(d.t, { children: (0, a.jsx)(l.t, { 'aria-label': C({ id: 'interface-actions.close' }), onClick: p }) }),
                        (0, a.jsx)('iframe', {
                            src: R,
                            className: _().root,
                            referrerPolicy: 'no-referrer',
                            sandbox: 'allow-forms allow-modals allow-popups allow-scripts allow-same-origin',
                            allow: 'clipboard-read clipboard-write',
                        }),
                    ],
                });
            };
        },
        44230: (e, t, n) => {
            'use strict';
            n.d(t, { M: () => r, g: () => i });
            var a = n(53548);
            let r = (0, a.createContext)({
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
                i = () => (0, a.useContext)(r);
        },
        46079: (e, t, n) => {
            'use strict';
            n.d(t, { j: () => a });
            let a = (0, n(53548).createContext)({ isPrefetchDisabled: !0, isPrefetchOnHover: !1 });
        },
        47255: (e, t, n) => {
            'use strict';
            n.d(t, { J: () => a });
            let a = (e) => {
                if (e) return { value: e.value, currency: e.currency };
            };
        },
        47969: (e, t, n) => {
            'use strict';
            n.d(t, { L: () => c });
            var a = n(11558),
                r = n(65840),
                i = n(61013),
                s = n(53548);
            let o = (e) => {
                let { minColumnWidth: t, maxColumnWidth: n, containerWidth: a, totalCount: r, columnGap: i, minColumnCount: s, maxColumnCount: o } = e,
                    l = Math.max(1, Math.floor((a + i) / (t + i))),
                    c = Math.max(s, Math.floor((a + i) / ((n + t) * 0.5 + i)));
                for (let e = s; e <= l; e++) {
                    let r = (a - (e - 1) * i) / e;
                    if (r >= t && r <= n) {
                        c = e;
                        break;
                    }
                }
                return { rowCount: Math.ceil(r / (c = o ? Math.min(c, o) : c)), columnCount: c };
            };
            var l = n(10270);
            let c = (e) => {
                let {
                        count: t,
                        getEstimateRowSize: n,
                        rowGap: c,
                        columnGap: d,
                        minColumnWidth: u,
                        maxColumnWidth: m,
                        minColumnCount: b,
                        maxColumnCount: x,
                        containerRef: N,
                    } = e,
                    { rowCount: h, columnCount: g } = ((e) => {
                        let { containerRef: t, minColumnCount: n, maxColumnWidth: a, minColumnWidth: r, totalCount: l, columnGap: c, maxColumnCount: d } = e,
                            [u, m] = (0, s.useState)({ rowCount: 0, columnCount: 0 }),
                            b = (0, s.useRef)(null),
                            x = (0, s.useMemo)(
                                () =>
                                    (0, i.A)(
                                        (e) => {
                                            m(
                                                o({
                                                    minColumnWidth: r,
                                                    maxColumnWidth: a,
                                                    containerWidth: e.contentRect.width,
                                                    totalCount: l,
                                                    columnGap: c,
                                                    minColumnCount: n,
                                                    maxColumnCount: d,
                                                }),
                                            );
                                        },
                                        100,
                                        { trailing: !0 },
                                    ),
                                [c, d, a, n, r, l],
                            );
                        return (
                            (0, s.useLayoutEffect)(
                                () => (
                                    b.current && b.current.disconnect(),
                                    (b.current = new ResizeObserver((e) => {
                                        e.forEach(x);
                                    })),
                                    t &&
                                        (m(
                                            o({
                                                minColumnWidth: r,
                                                maxColumnWidth: a,
                                                containerWidth: t.getBoundingClientRect().width,
                                                totalCount: l,
                                                columnGap: c,
                                                minColumnCount: n,
                                                maxColumnCount: d,
                                            }),
                                        ),
                                        b.current.observe(t)),
                                    () => {
                                        var e;
                                        null == (e = b.current) || e.disconnect();
                                    }
                                ),
                                [c, t, x, d, a, n, r, l],
                            ),
                            u
                        );
                    })({ totalCount: t, columnGap: null != d ? d : 0, minColumnCount: b, maxColumnWidth: m, minColumnWidth: u, maxColumnCount: x, containerRef: N }),
                    { virtualizer: _, resizeObserver: p } = (0, l.r)({ count: h, getEstimateSize: n, gap: c, containerRef: N, useVirtualizerMeasurement: !1 }),
                    W = (0, a.A)(
                        Array.from({ length: t }, (e, t) => t),
                        g,
                    ),
                    C = (0, r.L)(() => {
                        var e, t;
                        if (!_.range) return null;
                        let n = null == (e = W[_.range.startIndex]) ? void 0 : e.at(0),
                            a = null == (t = W[_.range.endIndex]) ? void 0 : t.at(-1);
                        return void 0 !== n && void 0 !== a ? { startIndex: n, endIndex: a } : null;
                    });
                return { virtualizer: _, rowResizeObserver: p, indices: W, columnCount: g, visibleRange: C };
            };
        },
        49176: (e, t, n) => {
            'use strict';
            n.d(t, { v: () => a });
            var a = (function (e) {
                return ((e.SPACE = 'Space'), (e.ENTER = 'Enter'), (e.ESCAPE = 'Escape'), e);
            })({});
        },
        50633: (e, t, n) => {
            'use strict';
            n.d(t, { M: () => r });
            var a = n(40753);
            let r = (e) => {
                let t = (0, a.Zn)(e);
                if (((e) => 'object' == typeof e && null !== e && 'isRootModel' in e && !0 === e.isRootModel)(t)) return t;
                let { rootStore: n } = (0, a._$)(e);
                return n || t;
            };
        },
        51072: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => i });
            var a = n(4182),
                r = n(3150);
            let i = (e, t, n) => {
                switch (e) {
                    case r.j.YANDEX:
                        if (t === a.r.RU || t === a.r.KZ || t === a.r.KG) return 'https://ya.ru';
                        return;
                    case r.j.YANDEX_PROJECTS:
                        if (t === a.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(n);
                    case r.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(n);
                    case r.j.COPYRIGHT_HOLDER:
                        if (t === a.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(n);
                    case r.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(n);
                    case r.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case r.j.HELP:
                        if (t === a.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(n);
                    case r.j.PRIVACY_POLICY:
                        if (t === a.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(n);
                    case r.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === a.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case r.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === a.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case r.j.PAYWALL_CASHBACK_TERMS:
                        if (t === a.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case r.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case r.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(t, '/support/plus');
                }
            };
        },
        51516: (e) => {
            e.exports = { root: 'VirtualGridRow_root___UfbI' };
        },
        52018: (e, t, n) => {
            'use strict';
            n.d(t, { M: () => b });
            var a = n(88800),
                r = n(84961),
                i = n(53548),
                s = n(74648),
                o = n(17392),
                l = n(65840),
                c = n(24767),
                d = n(13060),
                u = n(95960),
                m = n.n(u);
            let b = (0, r.PA)((e) => {
                let { id: t, concert: n, withCashback: r = !0, withInlineMeta: u = !1, titleSize: b = 'm' } = e,
                    x = [],
                    N = (0, a.jsx)(c.t, { variant: 'span', size: 'm', weight: 'medium', 'aria-hidden': !0, children: '•' });
                ((null == n ? void 0 : n.eventKind) &&
                    x.push(
                        (0, a.jsx)(c.t, {
                            variant: 'span',
                            size: 'm',
                            weight: 'medium',
                            'data-test-id': o.OA.concert.CONCERT_CARD_EVENT_KIND,
                            children: (0, a.jsx)(s.A, { id: 'concerts.event-kind', values: { kind: n.eventKind } }),
                        }),
                    ),
                    (null == n ? void 0 : n.contentRating) &&
                        x.push(
                            N,
                            (0, a.jsx)(c.t, {
                                variant: 'span',
                                size: 'm',
                                weight: 'medium',
                                'data-test-id': o.OA.concert.CONCERT_CARD_CONTENT_RATING,
                                children: n.contentRating,
                            }),
                        ));
                let h = (0, l.L)(() =>
                    (null == n ? void 0 : n.city)
                        ? (0, a.jsx)(c.t, {
                              variant: 'span',
                              size: 'm',
                              weight: 'medium',
                              lineClamp: 1,
                              'data-test-id': o.OA.concert.CONCERT_CARD_LOCATION,
                              children: n.city,
                          })
                        : null,
                );
                return (
                    u && h && x.push(N, h),
                    (0, a.jsxs)('div', {
                        className: m().root,
                        id: t,
                        children: [
                            (0, a.jsx)(c.t, {
                                variant: 'div',
                                size: b,
                                weight: 'medium',
                                className: m().city,
                                lineClamp: 1,
                                'data-test-id': o.OA.concert.CONCERT_CARD_TITLE,
                                children: null == n ? void 0 : n.title,
                            }),
                            (0, a.jsx)('div', { className: m().info, children: x.map((e, t) => (0, i.cloneElement)(e, { key: t })) }),
                            !u && h,
                            r &&
                                (null == n ? void 0 : n.isIdentityExperimentEnabled) &&
                                n.cashbackValuePercent &&
                                (0, a.jsx)(d.m, { className: m().cashback, valuePercent: n.cashbackValuePercent }),
                            r &&
                                !(null == n ? void 0 : n.isIdentityExperimentEnabled) &&
                                (null == n ? void 0 : n.isCashbackExperimentEnabled) &&
                                n.cashbackTitle &&
                                (0, a.jsx)(d.m, { className: m().cashback, title: n.cashbackTitle }),
                        ],
                    })
                );
            });
        },
        53360: (e, t, n) => {
            'use strict';
            n.d(t, { U: () => c });
            var a = n(88800),
                r = n(65724),
                i = n(84961),
                s = n(53548),
                o = n(51516),
                l = n.n(o);
            let c = (0, i.PA)((e) => {
                let { indices: t, virtualItem: n, renderItemByIndex: i, columnClassName: o, className: c, resizeObserver: d, scrollMargin: u } = e,
                    m = (0, s.useRef)(null),
                    b = t[n.index],
                    x = { '--virtual-grid-row-vertical-offset': ''.concat(n.start - u, 'px') };
                return (
                    (0, s.useEffect)(() => {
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
                        'data-index': n.index,
                        ref: m,
                        style: x,
                        className: (0, r.$)(l().root, c),
                        children: null == b ? void 0 : b.map((e, t) => (0, a.jsx)('div', { className: o, children: i(e, n.index, t) }, ''.concat(n.key, '_').concat(e))),
                    })
                );
            });
        },
        53587: (e, t, n) => {
            'use strict';
            n.d(t, { W: () => R });
            var a,
                r,
                i = n(88800),
                s = n(65724),
                o = n(84961),
                l = n(53548),
                c = n(17392),
                d = n(65840),
                u = n(74402),
                m = n(72288),
                b = n(97956),
                x = n(33580);
            let N = (e) => (0, x.a6)(e.replace('%%', '960x690_noncrop'));
            var h = n(74648),
                g = n(24767);
            function _() {
                return (_ = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var n = arguments[t];
                              for (var a in n) ({}).hasOwnProperty.call(n, a) && (e[a] = n[a]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let p = function (e) {
                return l.createElement(
                    'svg',
                    _({ xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 24 24', fill: 'none' }, e),
                    a ||
                        (a = l.createElement(
                            'defs',
                            null,
                            l.createElement(
                                'linearGradient',
                                { id: 'plusColorGradient', x1: 0, x2: 24, y1: 10.4, y2: 10.4, gradientUnits: 'userSpaceOnUse' },
                                l.createElement('stop', { stopColor: '#FF5C4D' }),
                                l.createElement('stop', { offset: 0.4, stopColor: '#EB469F' }),
                                l.createElement('stop', { offset: 1, stopColor: '#8341EF' }),
                            ),
                            l.createElement('clipPath', { id: 'plusColorClip' }, l.createElement('rect', { width: 24, height: 24, fill: '#fff', rx: 12 })),
                        )),
                    r ||
                        (r = l.createElement(
                            'g',
                            { clipPath: 'url(#plusColorClip)' },
                            l.createElement('rect', { width: 24, height: 24, fill: '#fff', rx: 12 }),
                            l.createElement('path', {
                                fill: 'url(#plusColorGradient)',
                                fillRule: 'evenodd',
                                d: 'M24 12c0 6.627-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0c1.295 0 2.542.205 3.71.585L12.977 9H4.989l-.976 3H12l-2.34 7.2h3.3L15.3 12H24Zm-.378-3h-7.346l2.29-7.046A12.019 12.019 0 0 1 23.622 9Z',
                                clipRule: 'evenodd',
                            }),
                        )),
                );
            };
            var W = n(33075),
                C = n.n(W);
            let y = (e) => {
                let { percent: t, className: n } = e;
                return (0, i.jsxs)('div', {
                    className: (0, s.$)(C().root, n),
                    'data-test-id': c.OA.concert.CONCERT_CARD_CASHBACK_PERCENT,
                    children: [
                        (0, i.jsx)(p, { 'aria-hidden': !0, className: C().icon }),
                        (0, i.jsx)(g.t, {
                            variant: 'span',
                            type: 'text',
                            size: 'xs',
                            weight: 'medium',
                            className: C().text,
                            children: (0, i.jsx)(h.A, { id: 'entity-names.percent', values: { value: t } }),
                        }),
                    ],
                });
            };
            var E = n(74250),
                v = n(60201),
                T = n.n(v);
            let R = (0, o.PA)((e) => {
                let { uri: t, withMask: n, datetime: a, coverColor: r, cashbackPercent: o } = e,
                    { experiments: h } = (0, m.g)(),
                    [g, _] = (0, l.useState)(!1),
                    p = h.checkExperiment(b.z.NewConcertsTicketRedesign, 'on') && n,
                    W = h.checkExperiment(b.z.WebNextConcertsIdentityEventType, 'on'),
                    C = (0, l.useCallback)(() => {
                        _(!0);
                    }, []),
                    v = (0, d.L)(() => {
                        if (r)
                            return {
                                '--concert-image-date-background': ((e) => {
                                    let { h: t, s: n, l: a } = (0, x.g8)(e);
                                    return 'hsl('
                                        .concat(t, ', ')
                                        .concat(n, '%, ')
                                        .concat(a <= 55 ? a + 20 : a - 20, '%)');
                                })(r),
                            };
                    }),
                    R = (0, d.L)(() =>
                        a
                            ? (0, i.jsxs)('div', {
                                  className: (0, s.$)(T().date, { [T().date_withEventType]: W }),
                                  children: [
                                      (0, i.jsx)(u._, {
                                          className: T().dateBackground,
                                          fit: 'cover',
                                          src: 'avatars.mds.yandex.net/get-music-misc/28052/img.69aab8c335547735b2df1c54/%%',
                                          'aria-hidden': !0,
                                          withAvatarReplace: !0,
                                          withLoadingIndicator: !1,
                                          onLoad: C,
                                      }),
                                      g &&
                                          (0, i.jsx)(E.d, {
                                              className: T().root_withEventType,
                                              dayClassName: T().day_withEventType,
                                              weekdayClassName: T().weekday_withEventType,
                                              monthClassName: T().month_withEventType,
                                              datetime: a,
                                          }),
                                  ],
                              })
                            : null,
                    ),
                    S = (0, d.L)(() =>
                        a
                            ? (0, i.jsx)(E.d, {
                                  dayClassName: T().day,
                                  weekdayClassName: (0, s.$)(T().weekday, T().important),
                                  monthClassName: T().month,
                                  className: T().date,
                                  datetime: a,
                              })
                            : null,
                    );
                return (0, i.jsxs)('div', {
                    className: (0, s.$)(T().root, { [T().root_withMask]: p }),
                    style: v,
                    children: [
                        (0, i.jsx)(u._, {
                            className: T().image,
                            fit: 'cover',
                            src: t,
                            withAvatarReplace: !0,
                            createUrlReplacer: N,
                            'aria-hidden': !0,
                            'data-test-id': c.OA.concert.CONCERT_CARD_IMAGE,
                        }),
                        a && (W ? R : S),
                        W && o && (0, i.jsx)(y, { className: T().cashback, percent: o }),
                    ],
                });
            });
        },
        53892: (e, t, n) => {
            'use strict';
            n.d(t, { n: () => a });
            let a = {
                MIXES: 'pages/mixes',
                TAG: 'pages/tag',
                GENRES: 'pages/genres',
                PROMOLANDING: 'pages/promolanding',
                MUSIC_HISTORY: 'pages/music-history',
                POST: 'pages/post',
                PLAYLIST_PERSONAL: 'pages/playlist-personal',
                MY_MUSIC: 'pages/my-music',
                FAVORITE_TRACKS: 'pages/favorite-tracks',
                COLLECTION_VIBES: 'pages/collection-vibes',
                CONCERTS_DETAILS: 'pages/concerts-details',
                LANDING_PROMO_PREVIEW: 'pages/landing-promo-preview',
                LABEL: 'pages/label',
                GENRE: 'pages/genre',
                CHART: 'pages/chart',
            };
        },
        58400: (e, t, n) => {
            'use strict';
            n.d(t, { A: () => r });
            let a = /[+-]\d{2}:?\d{2}/,
                r = (e) => (null == e ? void 0 : e.replace(a, ''));
        },
        59497: (e, t, n) => {
            'use strict';
            n.d(t, { X: () => i });
            var a = n(40753),
                r = n(74773);
            let i = a.gK.model('LoadingState', { loadingState: a.gK.enumeration(Object.values(r.G)) }).views((e) => ({
                get isNeededToLoad() {
                    return e.loadingState === r.G.IDLE;
                },
                get isLoading() {
                    return e.loadingState === r.G.PENDING;
                },
                get isResolved() {
                    return e.loadingState === r.G.RESOLVE;
                },
                get isRejected() {
                    return e.loadingState === r.G.REJECT;
                },
            }));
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
        60266: (e, t, n) => {
            'use strict';
            n.d(t, { A: () => s });
            var a = n(88800);
            n(30282);
            var r = n(11006),
                i = n.n(r);
            let s = (e) => {
                let { children: t } = e;
                return (0, a.jsx)('footer', { className: i().empty });
            };
        },
        62293: (e, t, n) => {
            'use strict';
            n.d(t, { v: () => r });
            var a = n(97956);
            let r = (e) => {
                let { checkExperiment: t, getDisclaimerContent: n, getExplicitContent: r, userRegion: i } = e;
                return 'ru' === i && t(a.z.WebNextFooterDisclaimer, 'on') ? n() : r();
            };
        },
        63261: (e, t, n) => {
            Promise.resolve().then(n.bind(n, 78016));
        },
        63425: (e, t, n) => {
            'use strict';
            n.d(t, { $: () => r });
            var a = n(40753);
            let r = a.gK.model('Cover', { uri: a.gK.maybe(a.gK.string), color: a.gK.maybe(a.gK.string), videoUrl: a.gK.maybe(a.gK.string) });
        },
        67311: (e, t, n) => {
            'use strict';
            n.d(t, { p: () => r });
            var a = n(40753);
            let r = a.gK.model('ModelDestroyManager').actions(() => ({
                destroyItems(e) {
                    (e.forEach((e) => {
                        e && (0, a.Yo)(e);
                    }),
                        queueMicrotask(() => {
                            e.forEach((e) => {
                                e && (0, a.zr)(e);
                            });
                        }));
                },
            }));
        },
        69630: (e, t, n) => {
            'use strict';
            n.d(t, { h: () => u });
            var a = n(88800),
                r = n(61013),
                i = n(84961),
                s = n(53548),
                o = n(5332),
                l = n(72288),
                c = n(63807);
            let d = (e) => {
                    let { element: t, scrollTop: n, isMobile: a } = e,
                        r = 0.6 * t.clientHeight;
                    return n + (a ? 60 : 76) >= t.offsetTop + r;
                },
                u = (0, i.PA)((e) => {
                    let { children: t, scrollElement: n, outerTitle: i = '', headerElement: u, headerThreshold: m, shouldHideHeader: b } = e,
                        [x, N] = (0, s.useState)(i),
                        [h, g] = (0, s.useState)(null),
                        [_, p] = (0, s.useState)(null),
                        [W, C] = (0, s.useState)(null),
                        [y, E] = (0, s.useState)(!1),
                        [v, T] = (0, s.useState)(!1),
                        [R, S] = (0, s.useState)(!1),
                        [A, P] = (0, s.useState)(!1),
                        {
                            settings: { isMobile: f },
                        } = (0, l.g)();
                    (0, s.useLayoutEffect)(() => {
                        N(i);
                    }, [i]);
                    let k = (0, s.useCallback)(() => {
                        let e = null != m ? m : 10,
                            t = u ? Number(u.offsetTop) - e : e;
                        t < 0 && (t = 0);
                        let a = (e) => {
                            (S(e > t),
                                b && P(e > 30),
                                (null == h ? void 0 : h.current) && E(d({ element: null == h ? void 0 : h.current, scrollTop: e, isMobile: f })),
                                (null == _ ? void 0 : _.current) && T(d({ element: null == _ ? void 0 : _.current, scrollTop: e, isMobile: f })));
                        };
                        f ? a(window.scrollY) : n && a(n.scrollTop);
                    }, [m, u, f, b, h, _, n]);
                    (0, s.useEffect)(() => {
                        f ? 0 === window.scrollY && S(!1) : (n && 0 !== n.scrollTop) || S(!1);
                    }, [n, null == n ? void 0 : n.scrollTop, f]);
                    let w = (0, s.useMemo)(() => (f ? { onScroll: (0, r.A)(k, 200) } : { onScroll: (0, r.A)(k, 200), elementRef: n }), [k, n, f]);
                    (0, o.L)(w);
                    let L = (0, s.useMemo)(
                        () => ({
                            title: x,
                            setTitle: N,
                            titleElement: h,
                            scrollElement: f ? null : n,
                            setTitleElement: g,
                            childElement: _,
                            setChildElement: p,
                            child: W,
                            setChild: C,
                            isScrolledChild: v,
                            isScrolledTitle: y,
                            isScrolling: R,
                            isHeaderHidden: A,
                        }),
                        [x, y, h, n, R, f, W, _, v, A],
                    );
                    return (0, a.jsx)(c.B.Provider, { value: L, children: t });
                });
        },
        74250: (e, t, n) => {
            'use strict';
            n.d(t, { d: () => u });
            var a = n(88800),
                r = n(65724),
                i = n(50987),
                s = n(17392),
                o = n(24767),
                l = n(32414),
                c = n(22989),
                d = n.n(c);
            let u = (e) => {
                let { datetime: t, className: n, monthClassName: c, dayClassName: u, weekdayClassName: m, withWeekday: b = !0, ...x } = e,
                    { formatDate: N } = (0, i.A)(),
                    h = ((e) => {
                        let { formatMessage: t } = (0, i.A)(),
                            n = {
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
                        if (e) return n[new Date(e).getMonth()];
                    })(t);
                return (0, a.jsxs)('div', {
                    className: (0, r.$)(d().root, n),
                    'aria-label': N(t, (0, l.s)()),
                    ...x,
                    'data-test-id': s.OA.concert.CONCERT_DATE,
                    children: [
                        (0, a.jsx)(o.t, {
                            variant: 'div',
                            size: 'xs',
                            weight: 'bold',
                            className: (0, r.$)(d().month, c),
                            'data-test-id': s.OA.concert.CONCERT_DATE_MONTH,
                            children: h,
                        }),
                        (0, a.jsx)(o.t, {
                            variant: 'div',
                            className: (0, r.$)(d().day, u),
                            'data-test-id': s.OA.concert.CONCERT_DATE_DAY,
                            children: N(t, { day: 'numeric' }),
                        }),
                        b &&
                            (0, a.jsx)(o.t, {
                                variant: 'div',
                                size: 'xs',
                                weight: 'bold',
                                className: (0, r.$)(d().weekday, m),
                                'data-test-id': s.OA.concert.CONCERT_DATE_WEEKDAY,
                                children: N(t, { weekday: 'short' }),
                            }),
                    ],
                });
            };
        },
        76484: (e, t, n) => {
            'use strict';
            n.d(t, { Y: () => i });
            var a = n(50987),
                r = n(18755);
            let i = () => {
                let { formatMessage: e, formatNumber: t } = (0, a.A)();
                return (0, r.c)((n) => {
                    var a, r;
                    return (null == (a = n.price) ? void 0 : a.value)
                        ? e(
                              { id: 'payment.min-price' },
                              { value: t(n.price.value, { style: 'currency', currency: null == (r = n.price) ? void 0 : r.currency, maximumFractionDigits: 0 }) },
                          )
                        : e({ id: 'payment.buy' });
                });
            };
        },
        78016: (e, t, n) => {
            'use strict';
            (n.r(t), n.d(t, { default: () => U }));
            var a = n(88800),
                r = n(53548),
                i = n(58390),
                s = n(34961),
                o = n(53892),
                l = n(40753),
                c = n(10363),
                d = n(30064),
                u = n(50633),
                m = n(74773),
                b = n(59497),
                x = n(67311);
            let N = l.gK
                    .compose(l.gK.model('ConcertsDetailsPage', { concerts: l.gK.maybeNull(l.gK.array(d.a)), title: l.gK.maybeNull(l.gK.string) }), b.X, x.p)
                    .views((e) => ({
                        get isShimmerVisible() {
                            return e.isNeededToLoad || e.isLoading || e.isRejected;
                        },
                        get isShimmerActive() {
                            return e.isLoading;
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, l.L3)(function* (t) {
                            let { type: n, id: a } = t,
                                { concertsResource: r, modelActionsLogger: i } = (0, l._$)(e);
                            if (!e.isLoading)
                                try {
                                    e.loadingState = m.G.PENDING;
                                    let { concerts: t } = (0, u.M)(e),
                                        i = t.concertsLocationForRequest,
                                        { items: s, title: o } = yield r.getConcertsDetails({ type: n, id: a, locations: i });
                                    ((e.concerts = (0, l.wg)(s.map((e) => (0, c.H)(e)))), (e.title = null != o ? o : null), (e.loadingState = m.G.RESOLVE));
                                } catch (t) {
                                    (i.error(t), (e.loadingState = m.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.loadingState = m.G.IDLE), (e.title = null), e.destroyItems([e.concerts]));
                        },
                    })),
                h = { loadingState: m.G.IDLE },
                { pageStoreProvider: g } = (0, s.W)({ createStore: (e) => N.create(h, e), patchKey: o.n.CONCERTS_DETAILS });
            var _ = n(84961),
                p = n(50987),
                W = n(48686),
                C = n(18755),
                y = n(88542),
                E = n(72113),
                v = n(97674),
                T = n(14847),
                R = n(69630),
                S = n(47969),
                A = n(53360),
                P = n(38371),
                f = n(36930),
                k = n(46422),
                w = n(44230),
                L = n(72288),
                I = n(97956),
                D = n(98904),
                O = n(60266),
                M = n(93317),
                j = n(6466),
                Y = n.n(j);
            let F = (0, _.PA)((e) => {
                let { type: t, id: n } = e,
                    l = (0, r.useId)(),
                    c = (0, s.s)(o.n.CONCERTS_DETAILS),
                    { experiments: d } = (0, L.g)(),
                    { formatMessage: u } = (0, p.A)(),
                    { contentScrollRef: m, setContentScrollRef: b } = (0, w.g)(),
                    x = (0, k.W)(),
                    [N, h] = (0, y.d)();
                (0, W.W)({ enabled: c.isResolved });
                let g = d.checkExperiment(I.z.WebNextConcertsIdentityEventType, 'on'),
                    _ = (0, C.c)(() => {
                        var e;
                        return !c.isShimmerVisible && (null == (e = c.concerts) ? void 0 : e.length) ? c.concerts.length : 50;
                    }),
                    {
                        virtualizer: j,
                        rowResizeObserver: F,
                        columnCount: K,
                        indices: B,
                    } = (0, S.L)({
                        count: _(),
                        rowGap: 32,
                        columnGap: 16,
                        getEstimateRowSize: () => 371,
                        minColumnCount: 2,
                        minColumnWidth: 170,
                        maxColumnWidth: 227,
                        containerRef: N,
                    }),
                    V = { '--feed-concerts-height': ''.concat(j.getTotalSize(), 'px'), '--feed-concerts-column-count': K },
                    U = (0, r.useCallback)(
                        (e) => {
                            var t;
                            let n = null == (t = c.concerts) ? void 0 : t[e];
                            return !n || c.isShimmerVisible ? (0, a.jsx)(f.L, { isActive: c.isShimmerActive, withMeta: !0 }) : (0, a.jsx)(P.Q, { concert: n });
                        },
                        [c.concerts, c.isShimmerActive, c.isShimmerVisible],
                    );
                if (
                    ((0, r.useEffect)(
                        () => () => {
                            c.reset();
                        },
                        [c],
                    ),
                    c.isNeededToLoad && (0, r.use)(c.getData({ type: t, id: n })),
                    d.checkExperiment(I.z.WebNextConcertsDetailsPage, 'on') || (0, i.notFound)(),
                    c.isRejected)
                )
                    return (0, a.jsx)(T.SomethingWentWrong, {});
                let G = g && c.title ? c.title : u({ id: 'concerts.details-title' });
                return (0, a.jsx)(R.h, {
                    scrollElement: m,
                    outerTitle: G,
                    children: (0, a.jsxs)('div', {
                        className: Y().root,
                        children: [
                            (0, a.jsx)(M.Y, {
                                variant: M.V.TEXT,
                                withForwardControl: !1,
                                withBackwardControl: x.canBack,
                                children: (0, a.jsx)(v.t, { variant: 'h2', weight: 'bold', size: 'xl', lineClamp: 1, children: G }),
                            }),
                            (0, a.jsxs)(E.N, {
                                ref: b,
                                className: Y().scrollContainer,
                                children: [
                                    (0, a.jsx)('div', {
                                        className: Y().content,
                                        children: (0, a.jsx)('div', {
                                            'aria-labelledby': l,
                                            ref: h,
                                            style: V,
                                            className: Y().container,
                                            children: j
                                                .getVirtualItems()
                                                .map((e) =>
                                                    (0, a.jsx)(
                                                        A.U,
                                                        {
                                                            className: Y().row,
                                                            columnClassName: Y().column,
                                                            virtualItem: e,
                                                            resizeObserver: F,
                                                            indices: B,
                                                            renderItemByIndex: U,
                                                            scrollMargin: j.options.scrollMargin,
                                                        },
                                                        e.key,
                                                    ),
                                                ),
                                        }),
                                    }),
                                    (0, a.jsx)(O.A, { children: (0, a.jsx)(D.w, { className: Y().footer }) }),
                                ],
                            }),
                        ],
                    }),
                });
            });
            var K = n(1952);
            let B = (e) => (0, a.jsx)(f.L, { isActive: !0, withMeta: !0 }, e),
                V = () => {
                    let e = (0, k.W)(),
                        { contentScrollRef: t, setContentScrollRef: n } = (0, w.g)(),
                        [r, i] = (0, y.d)(),
                        { formatMessage: s } = (0, p.A)(),
                        o = s({ id: 'loading-messages.entity-is-loading' }, { entityName: s({ id: 'entity-names.concert' }) }),
                        {
                            virtualizer: l,
                            rowResizeObserver: c,
                            columnCount: d,
                            indices: u,
                        } = (0, S.L)({
                            count: 50,
                            rowGap: 32,
                            columnGap: 16,
                            getEstimateRowSize: () => 371,
                            minColumnCount: 2,
                            minColumnWidth: 170,
                            maxColumnWidth: 227,
                            containerRef: r,
                        }),
                        m = { '--feed-concerts-height': ''.concat(l.getTotalSize(), 'px'), '--feed-concerts-column-count': d };
                    return (0, a.jsx)(R.h, {
                        scrollElement: t,
                        children: (0, a.jsxs)('div', {
                            className: Y().root,
                            children: [
                                (0, a.jsx)(M.Y, {
                                    variant: M.V.TEXT,
                                    withForwardControl: !1,
                                    withBackwardControl: e.canBack,
                                    children: (0, a.jsx)(K.W, { className: Y().shimmerTitle, radius: 'xxxl' }),
                                }),
                                (0, a.jsx)(E.N, {
                                    ref: n,
                                    className: Y().scrollContainer,
                                    children: (0, a.jsx)('div', {
                                        className: Y().content,
                                        children: (0, a.jsx)('div', {
                                            'aria-label': o,
                                            ref: i,
                                            style: m,
                                            className: Y().container,
                                            children: l
                                                .getVirtualItems()
                                                .map((e) =>
                                                    (0, a.jsx)(
                                                        A.U,
                                                        {
                                                            className: Y().row,
                                                            columnClassName: Y().column,
                                                            virtualItem: e,
                                                            resizeObserver: c,
                                                            indices: u,
                                                            renderItemByIndex: B,
                                                            scrollMargin: l.options.scrollMargin,
                                                        },
                                                        e.key,
                                                    ),
                                                ),
                                        }),
                                    }),
                                }),
                            ],
                        }),
                    });
                },
                U = () => {
                    let e = (0, i.useSearchParams)(),
                        t = e.get('type'),
                        n = e.get('id');
                    return (
                        (t && n) || (0, i.notFound)(),
                        (0, a.jsx)(g, { children: (0, a.jsx)(r.Suspense, { fallback: (0, a.jsx)(V, {}), children: (0, a.jsx)(F, { type: t, id: n }) }) })
                    );
                };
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
        78940: (e, t, n) => {
            'use strict';
            (n.d(t, { Z: () => l }), n(30282));
            var a = n(58390),
                r = n(18755),
                i = n(67174),
                s = n(15947),
                o = n(97261);
            let l = (e) => {
                let t = (0, a.useRouter)(),
                    { href: n, target: l } = (0, i.u)(e);
                return (0, r.c)((e) => {
                    let a = (0, s.U)(n, window.location.href, l);
                    if (!a) {
                        null == e || e.preventDefault();
                        return;
                    }
                    (null != e && e.metaKey) ||
                        (null != e && e.ctrlKey) ||
                        (null != e && e.shiftKey) ||
                        (a.type === o.I.EXTERNAL || a.type === o.I.DEEPLINK
                            ? ((e) => {
                                  let { target: t, rel: n } = (0, i.u)(e, { options: { isExternalLink: !0 } });
                                  window.open(e, t, n);
                              })(a.href)
                            : t.push(a.href));
                });
            };
        },
        91292: (e, t, n) => {
            'use strict';
            n.d(t, { N: () => b });
            var a = n(88800),
                r = n(53548),
                i = n(12389),
                s = n.n(i),
                o = n(18755),
                l = n(59583),
                c = n(46079),
                d = n(67174);
            let u = (e) => {
                    let [t, n] = (0, r.useState)(!1),
                        i = (0, o.c)(() => {
                            n(!0);
                        });
                    return (0, a.jsx)(s(), { prefetch: t, ...e, onMouseEnter: i });
                },
                m = (e) => {
                    let { forwardedRef: t, href: n, component: i, ...o } = e,
                        { isPrefetchDisabled: m, isPrefetchOnHover: b } = (0, r.useContext)(c.j),
                        { href: x, target: N, rel: h } = (0, d.u)(null != n ? n : ''),
                        g = (0, r.isValidElement)(i)
                            ? i
                            : (function (e, t, n) {
                                  return e ? (t ? (0, a.jsx)(s(), { prefetch: !1 }) : n ? (0, a.jsx)(u, { href: e }) : (0, a.jsx)(s(), {})) : (0, a.jsx)('a', {});
                              })(n, m, b);
                    return (0, a.jsx)(l.N, { ref: t, component: g, href: n ? x : void 0, target: N, rel: h, ...o });
                },
                b = (0, r.forwardRef)((e, t) => (0, a.jsx)(m, { ...e, forwardedRef: t }));
        },
        94144: (e, t, n) => {
            'use strict';
            n.d(t, { H: () => r, P: () => i });
            var a = n(53548);
            let r = (0, a.createContext)(null),
                i = () => (0, a.useContext)(r);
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
            n.d(t, { I: () => a });
            var a = (function (e) {
                return ((e.INTERNAL = 'internal'), (e.EXTERNAL = 'external'), (e.DEEPLINK = 'deeplink'), e);
            })({});
        },
        97956: (e, t, n) => {
            'use strict';
            n.d(t, { z: () => a });
            var a = (function (e) {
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
        98904: (e, t, n) => {
            'use strict';
            n.d(t, { w: () => T });
            var a = n(88800),
                r = n(65724),
                i = n(84961),
                s = n(50987),
                o = n(30282),
                l = n(94144),
                c = n(51072),
                d = n(3150);
            let u = (e) => {
                let { formatMessage: t, language: n, tld: a, year: r } = e;
                return {
                    year: r,
                    yandexMusic: { id: d.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(d.j.YANDEX, a, n) },
                    yandexProjects: { id: d.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(d.j.YANDEX_PROJECTS, a, n) },
                };
            };
            var m = n(62293),
                b = n(99839);
            let x = (e) => e(new Date(), (0, b.m)());
            var N = n(51611),
                h = n(72288),
                g = n(11006),
                _ = n.n(g),
                p = n(17392),
                W = n(24767),
                C = n(91292);
            let y = (e) => {
                    let { className: t, data: n } = e;
                    return (0, a.jsxs)('div', {
                        className: (0, r.$)(_().copyrights, t),
                        'data-test-id': p.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, a.jsxs)(W.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: _().text,
                                children: [
                                    '\xa9 ',
                                    n.year,
                                    ' \xa0',
                                    (0, a.jsx)(C.N, {
                                        target: '_blank',
                                        href: n.yandexMusic.url,
                                        className: (0, r.$)(_().copyrightLink, _().yandexMusicLink),
                                        'data-test-id': p.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: n.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, a.jsx)(W.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, a.jsx)(C.N, {
                                target: '_blank',
                                href: n.yandexProjects.url,
                                className: _().copyrightLink,
                                'data-test-id': p.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: n.yandexProjects.title,
                            }),
                        ],
                    });
                },
                E = (e) => {
                    let { disclaimer: t, links: n } = e;
                    return (0, a.jsxs)('div', {
                        className: _().links,
                        children: [
                            (0, a.jsx)('ol', {
                                className: _().list,
                                'data-test-id': p.S7.FOOTER_LINKS_LIST,
                                children: n.map((e) => {
                                    let { id: t, title: n, url: r } = e;
                                    return (0, a.jsx)(
                                        'li',
                                        {
                                            className: _().item,
                                            children: (0, a.jsx)(C.N, { target: '_blank', href: r, className: _().link, 'data-test-id': p.S7.FOOTER_LINK, children: n }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, a.jsx)(W.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: _().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': p.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                v = (e) => {
                    let { className: t, data: n } = e;
                    return (0, a.jsxs)('footer', {
                        className: (0, r.$)(_().root, _().important, t),
                        'data-test-id': p.S7.FOOTER,
                        children: [(0, a.jsx)(E, { links: n.links, disclaimer: n.disclaimer }), (0, a.jsx)(y, { data: n.copyrights })],
                    });
                };
            (0, i.PA)((e) => {
                let { className: t } = e,
                    { location: n } = (0, h.g)(),
                    { formatDate: r, formatMessage: i } = (0, s.A)(),
                    { language: o } = (0, N.h)(),
                    l = u({ formatMessage: i, language: o, tld: n.tld, year: x(r) });
                return (0, a.jsx)(y, { className: t, data: l });
            });
            let T = (0, i.PA)((e) => {
                var t;
                let { className: n } = e,
                    { experiments: i, location: b, user: g } = (0, h.g)(),
                    { formatDate: p, formatMessage: W } = (0, s.A)(),
                    { isEnabled: C } = null != (t = (0, l.P)()) ? t : {},
                    { language: y } = (0, N.h)(),
                    E = ((e) => {
                        let { checkExperiment: t, formatMessage: n, isWebApplication: a, language: r, tld: i, userRegion: s, year: o } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: n, tld: a, language: r, userRegion: i } = e,
                                    s = { id: d.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(d.j.COPYRIGHT_HOLDER, a, r) },
                                    o = { id: d.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(d.j.PRIVACY_POLICY, a, r) },
                                    l = { id: d.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(d.j.AGREEMENT, a, r) },
                                    u = {
                                        id: d.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(d.j.RECOMMENDATION_RULES, a, r),
                                    },
                                    m = { id: d.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(d.j.HELP, a, r) },
                                    b = [s, l, u];
                                return (n && 'ru' === i && b.push(o), b.push(m), b);
                            })({ formatMessage: n, isWebApplication: a, language: r, tld: i, userRegion: s }),
                            disclaimer: (0, m.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => n({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => n({ id: 'footer.explicit-content' }),
                                userRegion: s,
                            }),
                            copyrights: u({ formatMessage: n, language: r, tld: i, year: o }),
                        };
                    })({
                        checkExperiment: (e, t) => i.checkExperiment(e, t),
                        formatMessage: W,
                        isWebApplication: o.$3,
                        tld: b.tld,
                        language: y,
                        userRegion: g.account.data.userSessionRegionIso,
                        year: x(p),
                    });
                return (0, a.jsx)(v, { className: (0, r.$)({ [_().root_withOffsetForDeeplink]: C }, n), data: E });
            });
        },
        99839: (e, t, n) => {
            'use strict';
            n.d(t, { m: () => a });
            let a = () => ({ year: 'numeric' });
        },
    },
    (e) => {
        (e.O(0, [4262, 5395, 3089, 5767, 692, 3979, 6706, 4771, 4487, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 9306, 9454, 5200, 3317, 819, 763, 2670, 7358], () =>
            e((e.s = 63261)),
        ),
            (_N_E = e.O()));
    },
]);

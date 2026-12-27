(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4398],
    {
        3150: (e, t, r) => {
            'use strict';
            r.d(t, { j: () => i });
            var i = (function (e) {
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
        4086: (e, t, r) => {
            'use strict';
            r.d(t, {
                $$: () => em,
                $5: () => eN,
                $8: () => I,
                $I: () => C,
                $Y: () => ez,
                A4: () => h,
                CN: () => en,
                CR: () => N,
                DP: () => y,
                DT: () => eI,
                DV: () => ep,
                E: () => T,
                EN: () => i,
                Ec: () => o,
                Ez: () => eh,
                G4: () => n,
                GB: () => p,
                GV: () => W,
                Hm: () => u,
                JM: () => eu,
                K1: () => Q,
                LC: () => eR,
                Lb: () => S,
                Lk: () => e_,
                N1: () => eE,
                NN: () => Y,
                O9: () => z,
                OP: () => b,
                Oo: () => M,
                P0: () => L,
                P1: () => ec,
                PL: () => ey,
                QG: () => F,
                RD: () => eY,
                RG: () => eB,
                S1: () => s,
                SD: () => Z,
                SX: () => eT,
                TD: () => eS,
                TK: () => d,
                Tq: () => eM,
                U2: () => P,
                UB: () => eD,
                Ut: () => $,
                V3: () => A,
                V4: () => f,
                VR: () => eq,
                W5: () => eW,
                WA: () => J,
                X4: () => k,
                X8: () => q,
                Xc: () => es,
                Z_: () => c,
                Zf: () => a,
                Zi: () => eP,
                Zl: () => el,
                _1: () => E,
                aE: () => ee,
                by: () => eO,
                c9: () => ea,
                cI: () => eF,
                cZ: () => eo,
                dA: () => ek,
                dh: () => ev,
                en: () => er,
                eu: () => X,
                ff: () => eA,
                g5: () => ej,
                gd: () => eb,
                gu: () => _,
                iP: () => eU,
                jQ: () => ei,
                ki: () => et,
                mD: () => l,
                mr: () => x,
                nM: () => K,
                ni: () => eG,
                ok: () => U,
                oo: () => j,
                qN: () => V,
                qT: () => eC,
                qt: () => v,
                re: () => ed,
                ro: () => H,
                s_: () => eL,
                sv: () => ex,
                tz: () => R,
                u2: () => eg,
                uM: () => ef,
                vH: () => D,
                vg: () => ew,
                wH: () => B,
                wK: () => g,
                xF: () => O,
                y$: () => m,
                yq: () => G,
                zj: () => w,
            });
            let i = 'AfterTrackResource',
                a = 'Logger',
                s = 'TechMetricsLogger',
                o = 'OtelLogger',
                l = 'OtelSdk',
                n = 'PlayerMetricsReporter',
                c = 'TechMetricsTelemetry',
                d = 'ModelActionsLogger',
                u = 'HttpClient',
                _ = 'HttpBeaconClient',
                m = 'Slam',
                x = 'UgcUploadHttpClient',
                b = 'BaseResourceHttpClient',
                h = 'ResourceHttpClient',
                N = 'ResourceBeaconClient',
                C = 'AccountResource',
                p = 'OutageNoticeResource',
                E = 'UsersResource',
                A = 'LandingResource',
                g = 'LandingBlocksResource',
                S = 'Landing3Resource',
                R = 'AlbumResource',
                T = 'SlidesResource',
                v = 'MusicExternalApiPrefixUrl',
                W = 'MusicResourceFactory',
                f = 'PublicConfig',
                O = 'ServerConfig',
                L = 'TokenConfig',
                j = 'Storage',
                y = 'CookieStorage',
                P = 'LocalStorage',
                I = 'LibraryResource',
                w = 'LumenResource',
                M = 'TracksResource',
                D = 'SessionStorage',
                k = 'TopResource',
                z = 'ArtistsResource',
                F = 'Authorization',
                B = 'RedAlertResource',
                U = 'RotorResource',
                q = 'WaveResource',
                G = 'SearchResource',
                Y = 'SearchPlaylistResource',
                V = 'PlaylistResource',
                H = 'PlaylistsResource',
                K = 'PinResource',
                $ = 'MetatagsResource',
                Q = 'TagResource',
                X = 'FeedResource',
                Z = 'Wizard3Resource',
                J = 'CONTAINER_USER_ID_TOKEN',
                ee = 'PinsResource',
                et = 'MusicHistoryResource',
                er = 'ChartResource',
                ei = 'ClipsResource',
                ea = 'DynamicPagesResource',
                es = 'CONTAINER_I18N_STORAGE',
                eo = 'LyricViewsResource',
                el = 'NonMusicResource',
                en = 'DonationResource',
                ec = 'LoaderResource',
                ed = 'PrefixlessResource',
                eu = 'StreamsResource',
                e_ = 'FiltersResource',
                em = 'UgcResource',
                ex = 'CollectionResource',
                eb = 'AdsResource',
                eh = 'PersonalResource',
                eN = 'AvailabilityResource',
                eC = 'GetFileInfoResource',
                ep = 'ResourcesFileInfoResource',
                eE = 'DisclaimersResource',
                eA = 'DisclaimerDictionary',
                eg = 'FamilyResource',
                eS = 'ChildrenLandingResource',
                eR = 'TelemetryResource',
                eT = 'Env',
                ev = 'PromoResource',
                eW = 'RumResource',
                ef = 'AcqOffers',
                eO = 'Ynison',
                eL = 'YnisonNewConnector',
                ej = 'YnisonV2',
                ey = 'LabelsResource',
                eP = 'RequestExecutionContext',
                eI = 'ConcertsResource',
                ew = 'YaMetrikaController',
                eM = 'RumTransport',
                eD = 'YaMetrikaTransport',
                ek = 'WordsResource',
                ez = 'WheelResource',
                eF = 'ServiceWorkerUrl',
                eB = 'MocksInitializer',
                eU = 'CacheWorker',
                eq = 'NetworkMonitorFactory',
                eG = 'SkeletonSdk',
                eY = 'TagSandbox';
        },
        4292: (e) => {
            e.exports = {
                root: 'ClearMemoryModal_root__gKdij',
                modalHeader: 'ClearMemoryModal_modalHeader__veasf',
                modalContent: 'ClearMemoryModal_modalContent__b7yHr',
                image: 'ClearMemoryModal_image__evvTq',
                description: 'ClearMemoryModal_description__ue94L',
                message: 'ClearMemoryModal_message__mYQpM',
            };
        },
        5503: (e, t, r) => {
            'use strict';
            r.d(t, { w: () => i });
            var i = (function (e) {
                return ((e.DISABLED = 'DISABLED'), (e.ENABLED = 'ENABLED'), e);
            })({});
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
        7748: (e, t, r) => {
            'use strict';
            r.d(t, { c: () => a, g: () => s });
            var i = r(53548);
            let a = (0, i.createContext)(null);
            function s() {
                return (0, i.useContext)(a);
            }
        },
        8273: (e, t, r) => {
            'use strict';
            r.d(t, { E: () => n });
            var i = r(88800),
                a = r(65724),
                s = r(1952),
                o = r(34411),
                l = r.n(o);
            let n = (e) => {
                let { isActive: t, count: r = 2, className: o, width: n } = e;
                return (0, i.jsx)('div', {
                    className: (0, a.$)(l().root, o),
                    children: Array.from({ length: r }, (e, r) => (0, i.jsx)(s.W, { isActive: t, width: n, className: l().cover, radius: 'round' }, r)),
                });
            };
        },
        9590: (e) => {
            e.exports = {
                root: 'EntityCardShimmer_root__Sh7ah',
                subcover: 'EntityCardShimmer_subcover__ESt3R',
                cover: 'EntityCardShimmer_cover__BXtjT',
                cover_round: 'EntityCardShimmer_cover_round__Ci3zW',
                cover_withSubcover: 'EntityCardShimmer_cover_withSubcover__v9l5y',
                infoContainer: 'EntityCardShimmer_infoContainer__22kYk',
                infoContainer_centered: 'EntityCardShimmer_infoContainer_centered__cxlPO',
                title: 'EntityCardShimmer_title__GQ2jX',
                title_withSubcover: 'EntityCardShimmer_title_withSubcover__lBHBC',
                content_linesCount_1: 'EntityCardShimmer_content_linesCount_1__JHlue',
                content_linesCount_2: 'EntityCardShimmer_content_linesCount_2__CMvO5',
                content_linesCount_3: 'EntityCardShimmer_content_linesCount_3__mPzav',
                content_linesCount_4: 'EntityCardShimmer_content_linesCount_4__8KtHO',
            };
        },
        10769: (e, t, r) => {
            'use strict';
            r.d(t, { m: () => u });
            var i = r(88800),
                a = r(65724),
                s = r(33580),
                o = r(12737),
                l = r(24767),
                n = r(97674),
                c = r(53533),
                d = r.n(c);
            let u = (e) => {
                let { title: t, children: r, restrictionsClassName: c, ...u } = e;
                return (0, i.jsxs)('section', {
                    className: d().root,
                    ...(0, s.OZ)(u),
                    children: [
                        t &&
                            (0, i.jsxs)(i.Fragment, {
                                children: [
                                    (0, i.jsx)(l.t, { variant: 'span', type: 'text', size: 'm', weight: 'medium', 'aria-hidden': !0, children: t }),
                                    (0, i.jsx)(o.t, { children: (0, i.jsx)(n.t, { variant: 'h4', children: t }) }),
                                ],
                            }),
                        (0, i.jsx)('div', { className: (0, a.$)(d().restrictions, c), children: r }),
                    ],
                });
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
        13315: (e, t, r) => {
            'use strict';
            r.d(t, { J: () => a });
            var i = r(30123);
            let a = (e) => e.startsWith(i.nl);
        },
        15253: (e, t, r) => {
            'use strict';
            r.d(t, { c: () => a });
            var i = r(42824),
                a = (function (e) {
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
                        (e[(e.SavedUserLanguage = i.s)] = 'SavedUserLanguage'),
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
        16740: (e) => {
            e.exports = {
                root: 'TabShimmer_root__NGwwm',
                root_withCovers: 'TabShimmer_root_withCovers__ZPmX0',
                covers: 'TabShimmer_covers__eLlh6',
                cover: 'TabShimmer_cover__uiC2w',
                lines: 'TabShimmer_lines__fbU4_',
                title: 'TabShimmer_title__qhG5i',
                tab: 'TabShimmer_tab__3vmPr',
                subtitle: 'TabShimmer_subtitle__JuLWD',
            };
        },
        17071: (e, t, r) => {
            'use strict';
            r.d(t, { M: () => i });
            var i = (function (e) {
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
        17332: (e) => {
            e.exports = { explicitMark: 'ExplicitMarkIcon_explicitMark__0BPeQ' };
        },
        18052: (e, t, r) => {
            'use strict';
            r.d(t, { S: () => o, i: () => s });
            var i = r(53548),
                a = r(39499);
            let s = (0, i.createContext)(null),
                o = () => {
                    let e = (0, i.useContext)(s);
                    if (!e) throw new a.t('Equalizer cannot be null, please add a context provider', { code: 'E_CONTEXT_EQUALIZER_NULL' });
                    return e;
                };
        },
        20129: (e, t, r) => {
            'use strict';
            r.d(t, { p: () => G });
            var i = r(88800),
                a = r(65724),
                s = r(84961),
                o = r(53548),
                l = r(50987),
                n = r(74648),
                c = r(17392),
                d = r(88542),
                u = r(31006),
                _ = r(85873),
                m = r(85491),
                x = r(97674),
                b = r(24767),
                h = r(32353),
                N = r(29595),
                C = r(74965),
                p = r(51318),
                E = r(17071),
                A = r(38860),
                g = r(72288),
                S = r(27506),
                R = r(97956),
                T = r(74773),
                v = r(66943),
                W = r(53132),
                f = r(37770),
                O = r(87366),
                L = r(76099),
                j = r(79418),
                y = r(84807),
                P = r(71142),
                I = r(19696),
                w = r(15757),
                M = r(81877),
                D = r(60978),
                k = r(5818),
                z = r.n(k);
            let F = (0, s.PA)((e) => {
                let { className: t, artist: r } = e,
                    s = (0, y.D)(),
                    {
                        wizard: { toggleArtistLike: l, isArtistLiked: n },
                    } = (0, g.g)(),
                    { id: d, name: _, coverUri: m } = r,
                    x = (0, o.useCallback)(() => {
                        l(d);
                    }, [l, d]),
                    h = n(d),
                    N = (0, o.useMemo)(
                        () =>
                            (0, i.jsx)(w.t, {
                                className: z().cover,
                                radius: 'round',
                                'data-test-id': c.e8.wizard.ARTIST_CARD,
                                children: (0, i.jsxs)(u.t, {
                                    radius: 'round',
                                    className: z().coverBlock,
                                    variant: 'default',
                                    onClick: x,
                                    withRipple: !1,
                                    withHover: !1,
                                    'aria-pressed': h,
                                    'aria-label': _,
                                    'data-test-id': c.e8.wizard.ARTIST_CARD_BUTTON,
                                    children: [
                                        (0, i.jsx)(M.B, { className: z().image, src: m || D.A.src, fit: 'cover', alt: _, withAvatarReplace: !!m, 'aria-hidden': !0 }),
                                        (0, i.jsx)('div', {
                                            className: (0, a.$)(z().like),
                                            children: (0, i.jsx)(I.t, { variant: 'likedVariant', size: 's', className: z().icon }),
                                        }),
                                    ],
                                }),
                            }),
                        [h, m, _, x],
                    );
                return (0, i.jsx)(P.M, {
                    ref: s,
                    className: (0, a.$)(z().root, { [z().root_selected]: h }, t),
                    textPosition: 'center',
                    title: (0, i.jsx)(b.t, {
                        'aria-hidden': !0,
                        className: z().name,
                        variant: 'div',
                        type: 'entity',
                        size: 'l',
                        weight: 'medium',
                        lineClamp: 2,
                        'data-test-id': c.e8.wizard.ARTIST_CARD_NAME,
                        children: _,
                    }),
                    view: N,
                    'data-test-id': c.Kq.artist.ARTIST_ITEM,
                });
            });
            var B = r(63442),
                U = r.n(B);
            let q = { [h.u.Desktop]: { start: 40, end: 40 }, [h.u.Mobile]: { start: 40, end: 40 } },
                G = (0, s.PA)((e) => {
                    let { onFinishSuccess: t } = e,
                        { formatMessage: r } = (0, l.A)(),
                        {
                            wizard: s,
                            settings: { isMobile: h, isWindowsApplication: y, isLinuxApplication: P },
                            experiments: I,
                        } = (0, g.g)(),
                        { notify: w } = (0, C.l)(),
                        M = (0, A.z)(),
                        [D, k] = (0, d.d)(),
                        z = (0, o.useRef)(!1),
                        B = I.checkExperiment(R.z.WebNextWizard3, 'on'),
                        G = (0, m.zb)(0),
                        Y = (0, o.useMemo)(
                            () => (e) => {
                                var t;
                                if (!G.onTabChange || e === G.value) return;
                                G.onTabChange(e);
                                let r = null == (t = s.genres[e]) ? void 0 : t.id;
                                (s.setFilter(r), null == D || D.scrollTo({ top: 0 }));
                            },
                            [s, G, D],
                        ),
                        V = (0, o.useMemo)(() => {
                            switch (s.remainingLikesToFinish) {
                                case 0:
                                    return r({ id: 'wizard.button-done' });
                                case 1:
                                    return r({ id: 'wizard.button-one-more' });
                                default:
                                    return 0 === s.selectedArtistsQuantity ? r({ id: 'wizard.button-tune' }) : r({ id: 'wizard.button-little-more' });
                            }
                        }, [s.remainingLikesToFinish, s.selectedArtistsQuantity, r]),
                        H = (0, o.useMemo)(
                            () =>
                                (0, i.jsx)(L.wI, {
                                    className: U().tabCarousel,
                                    ...G,
                                    onTabChange: Y,
                                    isShimmerVisible: s.loadingState === T.G.PENDING,
                                    shimmer: (0, i.jsx)(L.zr, { isActive: !0, className: U().tabCarousel, count: h ? 2 : 3 }),
                                    children: s.genres.map((e, t) =>
                                        (0, i.jsx)(
                                            O.o,
                                            {
                                                className: (0, a.$)(U().filter, { [U().filter_selected]: t === G.value }),
                                                titleClassName: U().tabTitle,
                                                title: e.title,
                                                value: t,
                                            },
                                            t,
                                        ),
                                    ),
                                }),
                            [s.genres, G, Y, s.loadingState, h],
                        ),
                        K = (0, o.useCallback)(() => {
                            s.loadArtists(60);
                        }, [s]);
                    (0, o.useEffect)(() => {
                        s.filter && K();
                    }, [s.filter, K]);
                    let $ = (0, o.useCallback)(async () => {
                        (await s.loadGenres(), K());
                    }, [s, K]);
                    ((0, o.useEffect)(() => {
                        s.modal.isOpened && $();
                    }, [s, s.modal.isOpened, $]),
                        (0, o.useEffect)(() => {
                            s.loadingState === T.G.REJECT &&
                                (s.closeSession(), w((0, i.jsx)(v.h, { error: r({ id: 'error-messages.error-load-wizard' }) }), { containerId: N.u.ERROR }));
                        }, [s, s.loadGenres, s.loadingState, r, w]));
                    let Q = (0, o.useMemo)(
                            () =>
                                (0, i.jsx)(x.t, {
                                    className: U().title,
                                    weight: 'bold',
                                    variant: 'h1',
                                    size: 'l',
                                    'data-test-id': c.e8.wizard.WIZARD_MODAL_TITLE,
                                    children: (0, i.jsx)(n.A, { id: 'wizard.modal-title' }),
                                }),
                            [],
                        ),
                        X = (0, o.useCallback)(async () => {
                            if (!z.current) {
                                z.current = !0;
                                try {
                                    ((await s.finish()) === S.F.OK && (await (null == t ? void 0 : t())), s.closeSession());
                                } finally {
                                    z.current = !1;
                                }
                            }
                        }, [t, s]);
                    return (
                        (0, o.useEffect)(
                            () => (
                                null == M ||
                                    M.addShortcutsListener(E.M.MAIN, p.l.CLOSE, () => {
                                        s.modal.isOpened && X();
                                    }),
                                () => {
                                    null == M || M.removeShortcutsListener(E.M.MAIN, p.l.CLOSE);
                                }
                            ),
                            [X, s.modal.isOpened, M],
                        ),
                        (0, i.jsxs)(_.a, {
                            className: (0, a.$)(U().root, { [U().root_withCustomControls]: y || P }),
                            headerClassName: U().modalHeader,
                            contentClassName: U().modalContent,
                            open: s.modal.isOpened,
                            onOpenChange: s.modal.onOpenChange,
                            onClose: X,
                            size: 'fullscreen',
                            placement: 'center',
                            labelClose: r({ id: 'interface-actions.close' }),
                            closeButtonDataTestId: c.e8.wizard.WIZARD_MODAL_CLOSE_BUTTON,
                            'data-test-id': c.e8.wizard.WIZARD_MODAL,
                            header: h ? Q : void 0,
                            escapeKey: !1,
                            children: [
                                (0, i.jsxs)('div', {
                                    className: U().wrapper,
                                    children: [
                                        !h && Q,
                                        (0, i.jsx)(b.t, {
                                            className: U().text,
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'normal',
                                            'data-test-id': c.e8.wizard.WIZARD_MODAL_TEXT,
                                            children: (0, i.jsx)(n.A, { id: 'wizard.modal-text' }),
                                        }),
                                        B &&
                                            (0, i.jsx)('div', {
                                                className: U().progress,
                                                children: (0, i.jsx)(b.t, {
                                                    variant: 'div',
                                                    size: 'm',
                                                    weight: 'normal',
                                                    lineClamp: 2,
                                                    'data-test-id': c.e8.wizard.WIZARD_MODAL_PROGRESS_TEXT,
                                                    children: s.progressText,
                                                }),
                                            }),
                                        (0, i.jsx)(u.t, {
                                            className: (0, a.$)(U().button, { [U().button_withProgress]: B }),
                                            size: h ? 'm' : 'l',
                                            iconPosition: 'right',
                                            radius: 'xxxl',
                                            color: 'primary',
                                            onClick: X,
                                            disabled: !s.canFinish,
                                            'data-test-id': c.e8.wizard.WIZARD_MODAL_BUTTON,
                                            children: (0, i.jsx)(b.t, { variant: 'div', size: 'm', weight: 'medium', children: V }),
                                        }),
                                    ],
                                }),
                                (0, i.jsxs)('div', {
                                    className: U().mainContainer,
                                    children: [
                                        (0, i.jsx)(W.F, { className: U().carousel, carouselElement: H, scrollPadding: q }),
                                        (0, i.jsx)(j.$, {
                                            withFooter: !1,
                                            className: (0, a.$)(U().scrollContainer, U().important),
                                            itemContentCallback: (e) => {
                                                let t = s.artistsByGenre[e];
                                                if (!t) {
                                                    let e = r({ id: 'loading-messages.entity-is-loading' }, { entityName: r({ id: 'entity-names.artist' }) });
                                                    return (0, i.jsx)(f.V, { 'aria-label': e, round: !0, centered: !0 });
                                                }
                                                return (0, i.jsx)(F, { artist: t }, t.id);
                                            },
                                            data: s.artistsByGenre,
                                            endReached: K,
                                            listClassName: U().content,
                                            itemClassName: U().item,
                                            pageSize: 60,
                                            handleRef: k,
                                            'data-test-id': c.e8.wizard.WIZARD_MODAL_ARTISTS_GRID,
                                        }),
                                    ],
                                }),
                            ],
                        })
                    );
                });
        },
        24422: (e) => {
            e.exports = {
                icon: 'SettingsListButtonItem_icon__WULZ1',
                title: 'SettingsListButtonItem_title__npCza',
                description: 'SettingsListButtonItem_description__g8_Ba',
                root: 'SettingsListButtonItem_root__3dtV2',
                important: 'SettingsListButtonItem_important__AcEon',
                contentContainer: 'SettingsListButtonItem_contentContainer__jqoKg',
                content: 'SettingsListButtonItem_content___Opuo',
            };
        },
        26434: (e) => {
            e.exports = {
                root: 'SettingsListToggleItem_root__yEEYT',
                textContainer: 'SettingsListToggleItem_textContainer__tRjyt',
                title: 'SettingsListToggleItem_title__Xz8_Q',
                description: 'SettingsListToggleItem_description__JBOzV',
            };
        },
        27506: (e, t, r) => {
            'use strict';
            r.d(t, { F: () => i });
            var i = (function (e) {
                return ((e.OK = 'ok'), (e.ERROR = 'error'), e);
            })({});
        },
        28870: (e, t, r) => {
            'use strict';
            r.d(t, { K: () => a });
            var i = r(40753);
            let a = i.gK.model('CustomPlayerThumb', { href: i.gK.string, width: i.gK.number, height: i.gK.number });
        },
        29595: (e, t, r) => {
            'use strict';
            r.d(t, { u: () => i });
            var i = (function (e) {
                return (
                    (e.INFO = 'INFO'),
                    (e.WEB_VIEW_INFO = 'WEB_VIEW_INFO'),
                    (e.ERROR = 'ERROR'),
                    (e.IMPORTANT = 'IMPORTANT'),
                    (e.PRODUCT_WITHOUT_RECOMMENDATION = 'PRODUCT_WITHOUT_RECOMMENDATION'),
                    (e.FULLSCREEN_INFO = 'FULLSCREEN_INFO'),
                    (e.FULLSCREEN_ERROR = 'FULLSCREEN_ERROR'),
                    (e.AD_INFO = 'AD_INFO'),
                    e
                );
            })({});
        },
        31051: (e, t, r) => {
            'use strict';
            r.d(t, { r: () => O });
            var i = r(88800),
                a = r(65724),
                s = r(84961),
                o = r(53548),
                l = r(50987),
                n = r(16967),
                c = r(17392),
                d = r(3583),
                u = r(24767),
                _ = r(18052),
                m = r(60143),
                x = r.n(m),
                b = r(74648),
                h = r(51814),
                N = r(31006),
                C = r(36070),
                p = r(19696),
                E = r(61432),
                A = r.n(E);
            let g = {
                    [h.f.DEFAULT]: (0, i.jsx)(b.A, { id: 'equalizer.default-preset' }),
                    [h.f.CUSTOM]: (0, i.jsx)(b.A, { id: 'equalizer.custom-preset' }),
                    [h.f.CLASSICAL]: (0, i.jsx)(b.A, { id: 'equalizer.classical-preset' }),
                    [h.f.CLUB]: (0, i.jsx)(b.A, { id: 'equalizer.club-preset' }),
                    [h.f.DANCE]: (0, i.jsx)(b.A, { id: 'equalizer.dance-preset' }),
                    [h.f.BASS_BOOST]: (0, i.jsx)(b.A, { id: 'equalizer.bass-boost-preset' }),
                    [h.f.BASS_AND_TREBLE_BOOST]: (0, i.jsx)(b.A, { id: 'equalizer.bass-and-treble-boost-preset' }),
                    [h.f.TREBLE_BOOST]: (0, i.jsx)(b.A, { id: 'equalizer.treble-boost-preset' }),
                    [h.f.SPEAKERS]: (0, i.jsx)(b.A, { id: 'equalizer.speakers-preset' }),
                    [h.f.LARGE_HALL]: (0, i.jsx)(b.A, { id: 'equalizer.large-hall-preset' }),
                    [h.f.CONCERT]: (0, i.jsx)(b.A, { id: 'equalizer.concert-preset' }),
                    [h.f.PARTY]: (0, i.jsx)(b.A, { id: 'equalizer.party-preset' }),
                    [h.f.POP]: (0, i.jsx)(b.A, { id: 'equalizer.pop-preset' }),
                    [h.f.REGGAE]: (0, i.jsx)(b.A, { id: 'equalizer.reggae-preset' }),
                    [h.f.ROCK]: (0, i.jsx)(b.A, { id: 'equalizer.rock-preset' }),
                    [h.f.SKA]: (0, i.jsx)(b.A, { id: 'equalizer.ska-preset' }),
                    [h.f.SOFT]: (0, i.jsx)(b.A, { id: 'equalizer.soft-preset' }),
                    [h.f.SOFT_ROCK]: (0, i.jsx)(b.A, { id: 'equalizer.soft-rock-preset' }),
                    [h.f.TECHNO]: (0, i.jsx)(b.A, { id: 'equalizer.techno-preset' }),
                },
                S = (0, s.PA)((e) => {
                    let { isDisabled: t } = e,
                        r = (0, _.S)(),
                        s = (0, o.useCallback)(
                            (e) => {
                                r.changeCurrentPreset(e.id);
                            },
                            [r],
                        );
                    return (0, i.jsx)(C.m, {
                        isDisabled: t,
                        className: A().root,
                        onSelect: s,
                        reference: (0, i.jsxs)(N.t, {
                            radius: 'xxxl',
                            className: (0, a.$)(A().button, { [A().button_disabled]: t }),
                            'data-test-id': c.Kq.equalizer.EQUALIZER_PRESETS_BUTTON,
                            children: [
                                (0, i.jsx)(u.t, { className: A().buttonText, variant: 'span', size: 's', weight: 'medium', children: g[r.currentPreset.id] }),
                                (0, i.jsx)(p.t, { className: A().buttonIcon, size: 'xxs', variant: 'arrowDown' }),
                            ],
                        }),
                        placement: 'top',
                        offsetOptions: -40,
                        defaultValue: r.currentPreset.id,
                        containerClassName: A().container,
                        'data-test-id': c.Kq.equalizer.EQUALIZER_PRESETS_DROPDOWN,
                        children: Object.values(h.f).map((e) => (0, i.jsx)(C.c, { id: e, label: g[e] }, e)),
                    });
                });
            // for PulseSync: BEGIN import the tooltip for equalizer band values
            var Tooltip = r(94398),
                R = r(41994),
                // for PulseSync: END import the tooltip for equalizer band values
                T = r(88610),
                v = r.n(T);
            let W = (e) => {
                    let { minValue: t, maxValue: r, className: s, label: o, isDisabled: l, onChange: n, value: d, ..._ } = e;
                    return (0, i.jsxs)('div', {
                        className: (0, a.$)(v().root, s),
                        'data-test-id': c.Kq.equalizer.EQUALIZER_SLIDER_CONTAINER,
                        children: [
                            (0, i.jsxs)('div', {
                                className: v().container,
                                children: [
                                    (0, i.jsx)('div', { className: v().serif }),
                                    (0, i.jsx)(R.A, {
                                        disabled: l,
                                        className: (0, a.$)(v().slider, v().important),
                                        thumbSize: 'm',
                                        trackSize: 'xxs',
                                        onChange: n,
                                        value: d,
                                        showThumbVariant: 'always',
                                        step: 0.1,
                                        min: t,
                                        max: r,
                                        ..._,
                                    }),
                                ],
                            }),
                            (0, i.jsx)(u.t, {
                                'aria-hidden': !0,
                                className: (0, a.$)(v().label, { [v().label_disabled]: l }),
                                variant: 'div',
                                weight: 'normal',
                                size: 'xs',
                                children: o,
                            }),
                        ],
                    });
                },
                f = { enter: x().equalizer_enter, enterActive: x().equalizer_enter_active, exit: x().equalizer_exit, exitActive: x().equalizer_exit_active },
                O = (0, s.PA)((e) => {
                    let { title: t, className: r, isExpanded: s, isDisabled: m } = e,
                        b = (0, o.useRef)(null),
                        { formatMessage: h } = (0, l.A)(),
                        N = (0, _.S)(),
                        C = N.isEnabled ? h({ id: 'equalizer.disable-equalizer' }) : h({ id: 'equalizer.enable-equalizer' }),
                        p = (0, o.useCallback)(
                            (e) => {
                                N.setEnabled(e);
                            },
                            [N],
                        ),
                        E = (0, o.useCallback)(
                            (e) => (t) => {
                                N.changeAmp(e, t);
                            },
                            [N],
                        ),
                        A = (0, o.useCallback)(
                            (e) => {
                                N.changePreamp(e);
                            },
                            [N],
                        );
                    return (0, i.jsxs)('div', {
                        className: (0, a.$)(x().root, r),
                        'data-test-id': c.Kq.equalizer.EQUALIZER_CONTAINER,
                        children: [
                            (0, i.jsxs)('div', {
                                className: x().header,
                                children: [
                                    (0, i.jsx)(u.t, {
                                        className: x().title,
                                        variant: 'span',
                                        size: 'l',
                                        weight: 'medium',
                                        'data-test-id': c.Kq.equalizer.EQUALIZER_TITLE,
                                        children: t,
                                    }),
                                    (0, i.jsx)(d.l, { 'aria-label': C, isChecked: N.isEnabled, onChange: p, 'data-test-id': c.Kq.equalizer.EQUALIZER_TOGGLE }),
                                ],
                            }),
                            (0, i.jsx)(n.A, {
                                in: s,
                                nodeRef: b,
                                timeout: 200,
                                unmountOnExit: !0,
                                classNames: f,
                                children: (0, i.jsxs)('div', {
                                    ref: b,
                                    className: (0, a.$)(x().equalizer, { [x().equalizer_disabled]: m }),
                                    'data-test-id': c.Kq.equalizer.EQUALIZER_FREQUENCIES_CONTAINER,
                                    children: [
                                        (0, i.jsxs)('div', {
                                            className: x().container,
                                            children: [
                                                (0, i.jsxs)('div', {
                                                    className: x().preamp,
                                                    children: [
                                                        (0, i.jsx)(W, {
                                                            isDisabled: m,
                                                            minValue: 0.5,
                                                            maxValue: 1.5,
                                                            value: N.currentPreset.preamp,
                                                            onChange: A,
                                                            label: h({ id: 'equalizer.preamp-level' }),
                                                            'aria-label': h({ id: 'equalizer.slider-preamp-label' }),
                                                            'data-test-id': c.Kq.equalizer.EQUALIZER_PREAMP_SLIDER,
                                                        }),
                                                        (0, i.jsxs)('div', {
                                                            className: x().labels,
                                                            'aria-hidden': !0,
                                                            children: [
                                                                (0, i.jsx)(u.t, {
                                                                    className: x().label,
                                                                    variant: 'div',
                                                                    weight: 'normal',
                                                                    size: 'xs',
                                                                    children: h({ id: 'equalizer.amp-label' }, { value: 12 }),
                                                                }),
                                                                (0, i.jsx)(u.t, {
                                                                    className: x().label,
                                                                    variant: 'div',
                                                                    weight: 'normal',
                                                                    size: 'xs',
                                                                    children: h({ id: 'equalizer.amp-label' }, { value: 0 }),
                                                                }),
                                                                (0, i.jsx)(u.t, {
                                                                    className: x().label,
                                                                    variant: 'div',
                                                                    weight: 'normal',
                                                                    size: 'xs',
                                                                    children: h({ id: 'equalizer.amp-label' }, { value: -12 }),
                                                                }),
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                                (0, i.jsx)('div', {
                                                    className: x().frequencies,
                                                    children: N.currentPreset.frequencies.map((e) => {
                                                        let t = ((e, t) =>
                                                                e < 1e3 ? e.toString() : t({ id: 'equalizer.frequency-label' }, { value: (e / 1e3).toFixed(0) }))(
                                                                e.key,
                                                                h,
                                                            ),
                                                            r = Math.round(10 * e.value) / 10;
                                                        // for PulseSync: BEGIN equalizer band value tooltip and mouse-wheel adjustment
                                                        return (0, i.jsx)(
                                                            Tooltip.k,
                                                            {
                                                                title: (r ?? 0).toFixed(1) + ' dB',
                                                                children: (0, i.jsx)('div', {
                                                                    onWheel: (evt) => {
                                                                        if (m || !Number.isFinite(r) || !Number.isFinite(evt.deltaY)) return;
                                                                        const value = Number((r - evt.deltaY / 1000).toFixed(1));
                                                                        E(e.key)(Math.min(Math.max(value, -12), 12));
                                                                    },
                                                                    children: (0, i.jsx)(
                                                                        W,
                                                                        {
                                                                            isDisabled: m,
                                                                            minValue: -12,
                                                                            maxValue: 12,
                                                                            value: e.value,
                                                                            label: t,
                                                                            onChange: E(e.key),
                                                                            'aria-label': h({ id: 'equalizer.slider-frequency-label' }, { label: t, value: r }),
                                                                            'data-test-id': c.Kq.equalizer.EQUALIZER_FREQUENCY_SLIDER,
                                                                        },
                                                                        t,
                                                                    ),
                                                                }),
                                                            },
                                                            e.key,
                                                        );
                                                        // for PulseSync: END equalizer band value tooltip and mouse-wheel adjustment
                                                    }),
                                                }),
                                            ],
                                        }),
                                        (0, i.jsx)(S, { isDisabled: m }),
                                    ],
                                }),
                            }),
                        ],
                    });
                });
        },
        31764: (e, t, r) => {
            'use strict';
            r.d(t, { X: () => _ });
            var i = r(88800),
                a = r(65724),
                s = r(53548),
                o = r(17392),
                l = r(34431),
                n = r(31006),
                c = r(19696),
                d = r(89544),
                u = r.n(d);
            let _ = (e) => {
                let {
                        carouselRef: t,
                        backwardControlClassName: r,
                        forwardControlClassName: d,
                        className: _,
                        withSecondaryColor: m,
                        buttonSize: x = 'xxxs',
                        buttonVariant: b = 'outline',
                    } = e,
                    { swipeBackward: h, swipeForward: N, shouldBackwardButtonBeDisabled: C, shouldForwardButtonBeDisabled: p, shouldHideControls: E } = (0, l.Y)(t),
                    A = (0, s.useCallback)(
                        (e) => {
                            (h(), e.stopPropagation());
                        },
                        [h],
                    ),
                    g = (0, s.useCallback)(
                        (e) => {
                            (N(), e.stopPropagation());
                        },
                        [N],
                    );
                return (0, i.jsxs)('div', {
                    className: (0, a.$)(u().root, _),
                    'data-test-id': o.S7.CAROUSEL_CONTROLS,
                    children: [
                        (0, i.jsx)(n.t, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, a.$)(u().control, r, { [u().control_hidden]: E, [u().control_withSecondaryColor]: m }),
                            onClick: A,
                            size: x,
                            radius: 'round',
                            variant: b,
                            withRipple: !1,
                            icon: (0, i.jsx)(c.t, { size: 'xxs', variant: 'arrowLeft' }),
                            disabled: C,
                            'data-test-id': o.S7.CAROUSEL_CONTROLS_BACKWARD_BUTTON,
                        }),
                        (0, i.jsx)(n.t, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, a.$)(u().control, d, { [u().control_hidden]: E, [u().control_withSecondaryColor]: m }),
                            onClick: g,
                            size: x,
                            radius: 'round',
                            variant: b,
                            withRipple: !1,
                            icon: (0, i.jsx)(c.t, { size: 'xxs', variant: 'arrowRight' }),
                            disabled: p,
                            'data-test-id': o.S7.CAROUSEL_CONTROLS_FORWARD_BUTTON,
                        }),
                    ],
                });
            };
        },
        32353: (e, t, r) => {
            'use strict';
            r.d(t, { P: () => i, u: () => a });
            var i = (function (e) {
                    return ((e[(e.Mobile = 768)] = 'Mobile'), (e[(e.Desktop = 1440)] = 'Desktop'), e);
                })({}),
                a = (function (e) {
                    return ((e.Mobile = 'Mobile'), (e.Desktop = 'Desktop'), e);
                })({});
        },
        34411: (e) => {
            e.exports = { root: 'TabCoversShimmers_root__0Uskz', cover: 'TabCoversShimmers_cover__HZu32' };
        },
        35402: (e, t, r) => {
            'use strict';
            r.d(t, { j: () => a });
            var i = r(63674);
            let a = r(6087).default.default(
                () =>
                    Promise.resolve()
                        .then(r.bind(r, 63674))
                        .then((e) => e.DotLottieWorkerReact),
                { ssr: !1 },
            );
            {
                let e = new r.U(r(72546)).href;
                (0, i.setWasmUrl)(new URL(e, window.location.href).href);
            }
        },
        37438: (e) => {
            e.exports = { root: 'TooltipWithTitle_root__7jLY3', text: 'TooltipWithTitle_text__ElBtq', description: 'TooltipWithTitle_description__HsGcR' };
        },
        37770: (e, t, r) => {
            'use strict';
            r.d(t, { V: () => c });
            var i = r(88800),
                a = r(65724),
                s = r(17392),
                o = r(1952),
                l = r(9590),
                n = r.n(l);
            let c = (e) => {
                let {
                    isActive: t,
                    className: r,
                    shimmerClassName: l,
                    round: c,
                    'aria-label': d,
                    centered: u,
                    withInfo: _ = !0,
                    linesCount: m = 3,
                    withSubcover: x,
                    radius: b = 'l',
                } = e;
                return (0, i.jsxs)('div', {
                    'aria-label': d,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    className: (0, a.$)(n().root, r),
                    'data-test-id': s.S7.ENTITY_CARD_SHIMMER,
                    children: [
                        x && (0, i.jsx)(o.W, { isActive: t, className: n().subcover, radius: 'l' }),
                        (0, i.jsx)(o.W, { isActive: t, className: (0, a.$)(n().cover, l, { [n().cover_round]: c, [n().cover_withSubcover]: x }), radius: b }),
                        _ &&
                            (0, i.jsx)('div', {
                                className: (0, a.$)(n().infoContainer, n()['content_linesCount_'.concat(m)], { [n().infoContainer_centered]: u }),
                                children: (0, i.jsx)(o.W, { isActive: t, className: (0, a.$)(n().title, { [n().title_withSubcover]: x }), radius: 's' }),
                            }),
                    ],
                });
            };
        },
        38860: (e, t, r) => {
            'use strict';
            r.d(t, { z: () => s });
            var i = r(53548),
                a = r(41168);
            let s = () => (0, i.useContext)(a.P);
        },
        41168: (e, t, r) => {
            'use strict';
            r.d(t, { P: () => i });
            let i = (0, r(53548).createContext)(null);
        },
        41928: (e, t, r) => {
            'use strict';
            r.d(t, { B: () => s, N: () => o });
            var i = r(53548),
                a = r(39499);
            let s = (0, i.createContext)(null);
            function o() {
                let e = (0, i.useContext)(s);
                if (null === e) throw new a.t('Container cannot be null, please add a context provider', { code: 'E_CONTEXT_CONTAINER_NULL' });
                return e;
            }
        },
        44230: (e, t, r) => {
            'use strict';
            r.d(t, { M: () => a, g: () => s });
            var i = r(53548);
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
                s = () => (0, i.useContext)(a);
        },
        44464: (e) => {
            e.exports = { root: 'Settings_root__FVVrn', item: 'Settings_item__Ksa9h', restrictionMark: 'Settings_restrictionMark__tClik' };
        },
        45983: (e, t, r) => {
            'use strict';
            r.d(t, { SettingsPage: () => eP });
            var i = r(88800),
                a = r(84961),
                s = r(50987),
                o = r(74648),
                l = r(17392),
                n = r(72113),
                c = r(97674),
                d = r(53548);
            r(30282);
            var u = r(62837),
                _ = r(63771),
                m = r(18052),
                x = r(85873),
                b = r(31051),
                h = r(60143),
                N = r.n(h);
            let C = (0, a.PA)(() => {
                let { formatMessage: e } = (0, s.A)(),
                    t = (0, m.S)();
                return (0, i.jsx)(x.a, {
                    className: N().modal,
                    headerClassName: N().modalHeader,
                    contentClassName: N().modalContent,
                    title: e({ id: 'equalizer.title' }),
                    open: t.modal.isOpened,
                    onOpenChange: t.modal.onOpenChange,
                    onClose: t.modal.close,
                    size: 'fitContent',
                    placement: 'center',
                    overlayColor: 'full',
                    labelClose: e({ id: 'interface-actions.close' }),
                    closeButtonDataTestId: l.Kq.equalizer.EQUALIZER_MODAL_CLOSE_BUTTON,
                    'data-test-id': l.Kq.equalizer.EQUALIZER_MODAL,
                    children: (0, i.jsx)(b.r, { title: e({ id: 'equalizer.enable' }), isExpanded: !0, isDisabled: !t.isEnabled }),
                });
            });
            var p = r(4086),
                E = r(41928),
                A = r(29595),
                g = r(74965),
                S = r(83210),
                R = r(7748),
                T = r(72288),
                v = r(27506),
                W = r(97956),
                f = r(5503),
                O = r(15253),
                L = r(66943),
                j = r(90224),
                y = r(64546),
                P = r(24767),
                I = r(62293);
            let w = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
                    { formatMessage: t } = (0, s.A)(),
                    { user: r, experiments: i } = (0, T.g)();
                return (0, I.v)({
                    checkExperiment: (e, t) => i.checkExperiment(e, t),
                    getDisclaimerContent: () => t({ id: 'footer.disclaimer-content' }),
                    getExplicitContent: () => (e ? t({ id: 'footer.explicit-content' }) : t({ id: 'about-app.explicit-content' })),
                    userRegion: r.account.data.userSessionRegionIso,
                });
            };
            var M = r(51611),
                D = r(91292),
                k = r(72432),
                z = r.n(k);
            let F = (0, a.PA)(() => {
                let { formatMessage: e } = (0, s.A)(),
                    {
                        location: t,
                        modals: { aboutAppModal: r },
                    } = (0, T.g)(),
                    a = (0, S.B)(),
                    l = (function () {
                        var e;
                        return null == (e = window.musicDesktop) ? void 0 : e.runtime.branch;
                    })(),
                    { language: n } = (0, M.h)(),
                    c = w();
                return (0, i.jsxs)(x.a, {
                    className: z().root,
                    headerClassName: z().modalHeader,
                    contentClassName: z().modalContent,
                    title: e({ id: 'settings.about-app' }),
                    open: r.isOpened,
                    onOpenChange: r.onOpenChange,
                    onClose: r.close,
                    size: 'fitContent',
                    placement: 'center',
                    overlayColor: 'full',
                    labelClose: e({ id: 'interface-actions.close' }),
                    children: [
                        (0, i.jsxs)('ul', {
                            className: z().list,
                            children: [
                                (0, i.jsx)('li', {
                                    className: z().item,
                                    children: (0, i.jsx)(D.N, {
                                        className: z().link,
                                        target: '_blank',
                                        href: 'https://yandex.'.concat(t.tld, '/support/music/performers-and-copyright-holders.html?lang=').concat(n),
                                        children: (0, i.jsx)(P.t, {
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, i.jsx)(o.A, { id: 'footer.links-copyright-holders' }),
                                        }),
                                    }),
                                }),
                                (0, i.jsx)('li', {
                                    className: z().item,
                                    children: (0, i.jsx)(D.N, {
                                        className: z().link,
                                        target: '_blank',
                                        href: 'https://yandex.'.concat(t.tld, '/legal/music_mobile_agreement?lang=').concat(n),
                                        children: (0, i.jsx)(P.t, {
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, i.jsx)(o.A, { id: 'footer.links-terms' }),
                                        }),
                                    }),
                                }),
                                (0, i.jsx)('li', {
                                    className: z().item,
                                    children: (0, i.jsx)(D.N, {
                                        className: z().link,
                                        target: '_blank',
                                        href: 'https://music.yandex.'.concat(t.tld, '/legal/recommendations/ru/#music'),
                                        children: (0, i.jsx)(P.t, {
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, i.jsx)(o.A, { id: 'footer.links-recommendation-rules' }),
                                        }),
                                    }),
                                }),
                                (0, i.jsx)('li', {
                                    className: z().item,
                                    children: (0, i.jsx)(D.N, {
                                        className: z().link,
                                        target: '_blank',
                                        href: 'https://yandex.'.concat(t.tld, '/support/music/index.html?lang=').concat(n),
                                        children: (0, i.jsx)(P.t, {
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, i.jsx)(o.A, { id: 'footer.links-help' }),
                                        }),
                                    }),
                                }),
                                // for PulseSync: BEGIN project website, subscription and repository links in native settings
                                (0, i.jsx)('li', {
                                    className: z().item,
                                    children: (0, i.jsx)(D.N, {
                                        className: z().link,
                                        target: '_blank',
                                        href: 'https://pulsesync.dev',
                                        children: (0, i.jsx)(P.t, {
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            weight: 'medium',
                                            children: 'Сайт проекта PulseSync',
                                        }),
                                    }),
                                }),
                                (0, i.jsx)('li', {
                                    className: z().item,
                                    children: (0, i.jsx)(D.N, {
                                        className: z().link,
                                        target: '_blank',
                                        href: 'https://pulsesync.dev/subscription',
                                        children: (0, i.jsx)(P.t, {
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            weight: 'medium',
                                            children: 'Поддержать проект оформив подписку',
                                        }),
                                    }),
                                }),
                                (0, i.jsx)('li', {
                                    className: z().item,
                                    children: (0, i.jsx)(D.N, {
                                        className: z().link,
                                        target: '_blank',
                                        href: 'https://github.com/PulseSync-LLC/PulseSync-mod',
                                        children: (0, i.jsx)(P.t, {
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            weight: 'medium',
                                            children: 'Репозиторий PulseSync на GitHub',
                                        }),
                                    }),
                                }),
                                // for PulseSync: END project website, subscription and repository links in native settings
                            ],
                        }),
                        (0, i.jsx)(P.t, {
                            className: z().explicitText,
                            type: 'controls',
                            variant: 'div',
                            size: 'xs',
                            weight: 'medium',
                            dangerouslySetInnerHTML: { __html: c },
                        }),
                        (0, i.jsx)(P.t, {
                            className: z().companyText,
                            type: 'controls',
                            variant: 'div',
                            size: 'xs',
                            children: (0, i.jsx)(o.A, { id: 'about-app.app-name' }),
                        }),
                        (0, i.jsx)(P.t, {
                            className: z().versionText,
                            type: 'controls',
                            variant: 'div',
                            size: 'xs',
                            children: e({ id: 'desktop.app-version-short' }, { version: a }),
                        }),
                        (0, i.jsx)(P.t, {
                            className: z().versionText,
                            type: 'controls',
                            variant: 'div',
                            size: 'xs',
                            children: e({ id: 'desktop.app-revision' }, { revision: l }),
                        }),
                        // for PulseSync: BEGIN display mod and WebHost versions in native settings
                        (0, i.jsx)(P.t, {
                            className: z().versionText,
                            type: 'controls',
                            variant: 'div',
                            size: 'xs',
                            children: 'PulseSync '.concat(window.PULSE_VERSION, ' · Host ').concat(window.HOST_VERSION),
                        }),
                        // for PulseSync: END display mod and WebHost versions in native settings
                    ],
                });
            });
            var B = r(31006),
                U = r(74402),
                q = r(71978),
                G = r(59304),
                Y = r(4292),
                V = r.n(Y);
            let H = { src: '/_next/static/media/clearMemory.194125c6.webp' },
                K = (0, a.PA)(() => {
                    let { formatMessage: e } = (0, s.A)(),
                        {
                            modals: { clearMemoryModal: t },
                        } = (0, T.g)(),
                        { notify: r } = (0, g.l)(),
                        a = (0, q.j)(),
                        l = (0, d.useCallback)(() => {
                            a.clearAll().then(() => {
                                (t.close(),
                                    // for PulseSync: BEGIN refresh downloaded-track inventory after clearing tracks
                                    window.onDownloadedTracksDeleted?.(),
                                    // for PulseSync: END refresh downloaded-track inventory after clearing tracks
                                    r(
                                        (0, i.jsx)(G.$, {
                                            message: (0, i.jsx)(P.t, {
                                                className: V().message,
                                                variant: 'div',
                                                type: 'controls',
                                                size: 'm',
                                                children: (0, i.jsx)(o.A, { id: 'offline.memory-cleared' }),
                                            }),
                                        }),
                                        { containerId: A.u.INFO },
                                    ));
                            });
                        }, [t, r, a]);
                    return (0, i.jsxs)(x.a, {
                        className: V().root,
                        headerClassName: V().modalHeader,
                        contentClassName: V().modalContent,
                        open: t.isOpened,
                        onOpenChange: t.onOpenChange,
                        onClose: t.close,
                        size: 'fitContent',
                        placement: 'center',
                        // for PulseSync: BEGIN use a full overlay for the clear-downloaded-tracks modal
                        overlayColor: 'full',
                        // for PulseSync: END use a full overlay for the clear-downloaded-tracks modal
                        labelClose: e({ id: 'interface-actions.close' }),
                        children: [
                            (0, i.jsx)(U._, { src: H.src, className: V().image, fit: 'contain', 'aria-hidden': !0 }),
                            (0, i.jsx)(P.t, {
                                className: V().description,
                                type: 'text',
                                variant: 'div',
                                size: 'l',
                                weight: 'normal',
                                children: (0, i.jsx)(o.A, { id: 'offline.clear-memory-description' }),
                            }),
                            (0, i.jsx)(B.t, {
                                color: 'primary',
                                radius: 'xxxl',
                                size: 'default',
                                onClick: l,
                                children: (0, i.jsx)(o.A, { id: 'interface-actions.clear' }),
                            }),
                        ],
                    });
                });
            var $ = r(56425),
                Q = r(10769),
                X = r(49393),
                Z = r(76500),
                J = r.n(Z),
                ee = r(65724),
                et = r(18755),
                er = r(13315),
                ei = r(35402);
            let ea = (e) => {
                    let { thumbType: t } = e,
                        [r, a] = (0, d.useState)(null);
                    return ((0, d.useEffect)(() => {
                        let e = $.z[t];
                        e &&
                            e().then((e) => {
                                (0, er.J)(e) ? a(e) : a(''.concat(window.location.origin).concat(e));
                            });
                    }, [t]),
                    r)
                        ? (0, i.jsx)(ei.j, { src: r })
                        : null;
                },
                es = (0, a.PA)((e) => {
                    let { thumbId: t, isDefault: r = !1 } = e,
                        { settings: a, user: l, paywall: n } = (0, T.g)(),
                        { formatMessage: c } = (0, s.A)(),
                        [u, _] = (0, d.useState)(!1);
                    (0, d.useEffect)(() => {
                        _(!0);
                    }, []);
                    let m = (0, et.c)((e) => {
                            if ((e.preventDefault(), !l.hasPlus && t !== a.selectedThumbId)) return void n.openModal();
                            a.setCustomPlayerThumb(t);
                        }),
                        x = !!u && a.selectedThumbId === t;
                    if (r)
                        return (0, i.jsxs)(B.t, {
                            className: (0, ee.$)(J().button, { [J().button_selected]: x }),
                            radius: 'xl',
                            onClick: m,
                            withRipple: !1,
                            'aria-pressed': x,
                            children: [
                                (0, i.jsxs)('div', {
                                    className: J().thumbContent,
                                    children: [(0, i.jsx)('div', { className: J().thumbLine }), (0, i.jsx)('div', { className: J().thumbDefault })],
                                }),
                                (0, i.jsx)(P.t, {
                                    variant: 'span',
                                    type: 'controls',
                                    size: 'm',
                                    weight: 'medium',
                                    className: J().thumbName,
                                    lineClamp: 1,
                                    children: (0, i.jsx)(o.A, { id: 'branded-player.default' }),
                                }),
                            ],
                        });
                    let b = (0, $.r)(c).get(t);
                    if (!b) return;
                    let h = { '--thumb-height': ''.concat(b.thumb.height, 'px') };
                    return (0, i.jsxs)(B.t, {
                        className: (0, ee.$)(J().button, { [J().button_selected]: x }),
                        radius: 'xl',
                        onClick: m,
                        withRipple: !1,
                        'aria-pressed': x,
                        children: [
                            (0, i.jsx)('div', { style: h, className: (0, ee.$)(J().thumbContent, J().thumbContent_custom), children: (0, i.jsx)(ea, { thumbType: t }) }),
                            (0, i.jsx)(P.t, { className: J().thumbName, variant: 'div', size: 'm', weight: 'normal', lineClamp: 1, children: b.name }),
                        ],
                    });
                }),
                eo = (0, a.PA)(() => {
                    let { formatMessage: e } = (0, s.A)(),
                        t = Array.from((0, $.r)(e).keys());
                    return (0, i.jsxs)('div', {
                        className: J().root,
                        children: [
                            (0, i.jsx)(P.t, {
                                className: J().title,
                                variant: 'div',
                                size: 'l',
                                weight: 'bold',
                                lineClamp: 1,
                                children: (0, i.jsx)(o.A, { id: 'branded-player.player-type' }),
                            }),
                            (0, i.jsxs)(Q.m, {
                                restrictionsClassName: J().thumbsContainer,
                                children: [(0, i.jsx)(es, { thumbId: X.T.DEFAULT, isDefault: !0 }), t.map((e) => (0, i.jsx)(es, { thumbId: e }, e))],
                            }),
                        ],
                    });
                });
            var el = r(19696),
                en = r(24422),
                ec = r.n(en);
            let ed = (e) => {
                let { title: t, description: r, onClick: a, descriptionDataTestId: s, ...o } = e;
                return (0, i.jsx)(B.t, {
                    className: (0, ee.$)(ec().root, ec().important),
                    contentContainerClassName: ec().contentContainer,
                    icon: (0, i.jsx)(el.t, { className: ec().icon, size: 'xs', variant: 'arrowRight' }),
                    iconPosition: 'right',
                    onClick: a,
                    isBlock: !0,
                    withRipple: !1,
                    withHover: !1,
                    variant: 'text',
                    color: 'primary',
                    size: 'xs',
                    ...o,
                    children: (0, i.jsxs)('div', {
                        className: ec().content,
                        children: [
                            (0, i.jsx)(P.t, { className: ec().title, variant: 'div', size: 'l', weight: 'bold', lineClamp: 1, children: t }),
                            r &&
                                (0, i.jsx)(P.t, {
                                    variant: 'div',
                                    type: 'text',
                                    size: 'xs',
                                    weight: 'medium',
                                    className: ec().description,
                                    'data-test-id': s,
                                    children: r,
                                }),
                        ],
                    }),
                });
            };
            var eu = r(3583),
                e_ = r(26434),
                em = r.n(e_);
            let ex = (e) => {
                let { title: t, onChange: r, isChecked: a, description: s, 'data-test-id': o } = e,
                    l = (0, d.useId)(),
                    n = s ? ''.concat(l, '-description') : void 0;
                return (0, i.jsxs)('div', {
                    className: em().root,
                    children: [
                        (0, i.jsxs)('div', {
                            className: em().textContainer,
                            children: [
                                (0, i.jsx)(P.t, {
                                    className: em().title,
                                    id: l,
                                    variant: 'div',
                                    size: 'l',
                                    weight: 'bold',
                                    lineClamp: 1,
                                    'aria-hidden': !0,
                                    children: t,
                                }),
                                s && (0, i.jsx)(P.t, { variant: 'div', type: 'text', size: 'xs', weight: 'medium', className: em().description, id: n, children: s }),
                            ],
                        }),
                        (0, i.jsx)(eu.l, { isChecked: a, 'aria-labelledby': l, 'aria-describedby': n, onChange: r, 'data-test-id': o }),
                    ],
                });
            };
            var eb = r(51318);
            let eh = {
                    [eb.l.TOGGLE_PLAY]: ['K'],
                    [eb.l.TOGGLE_MUTE]: ['M'],
                    [eb.l.INCREASE_VOLUME]: ['↑'],
                    [eb.l.DECREASE_VOLUME]: ['↓'],
                    [eb.l.LIKE]: ['F'],
                    [eb.l.DISLIKE]: ['D'],
                    [eb.l.MOVE_FORWARD]: ['N'],
                    [eb.l.MOVE_BACKWARD]: ['P'],
                    [eb.l.SLIDE_FORWARD]: ['→', 'L'],
                    [eb.l.SLIDE_BACKWARD]: ['←', 'J'],
                    [eb.l.TOGGLE_REPEAT]: ['R'],
                    [eb.l.TOGGLE_SHUFFLE]: ['S'],
                    [eb.l.TOGGLE_FULLSCREEN_PLAYER]: ['W'],
                    [eb.l.CLOSE]: ['Escape'],
                },
                eN = [
                    { formattedMessage: (0, i.jsx)(o.A, { id: 'shortcuts.play-pause' }), shortcutsAction: eb.l.TOGGLE_PLAY },
                    { formattedMessage: (0, i.jsx)(o.A, { id: 'shortcuts.mute' }), shortcutsAction: eb.l.TOGGLE_MUTE },
                    { formattedMessage: (0, i.jsx)(o.A, { id: 'shortcuts.skip-forward' }), shortcutsAction: eb.l.SLIDE_FORWARD },
                    { formattedMessage: (0, i.jsx)(o.A, { id: 'shortcuts.rewind' }), shortcutsAction: eb.l.SLIDE_BACKWARD },
                    { formattedMessage: (0, i.jsx)(o.A, { id: 'shortcuts.volume-up' }), shortcutsAction: eb.l.INCREASE_VOLUME },
                    { formattedMessage: (0, i.jsx)(o.A, { id: 'shortcuts.volume-down' }), shortcutsAction: eb.l.DECREASE_VOLUME },
                    { formattedMessage: (0, i.jsx)(o.A, { id: 'shortcuts.like' }), shortcutsAction: eb.l.LIKE },
                    { formattedMessage: (0, i.jsx)(o.A, { id: 'shortcuts.unlike' }), shortcutsAction: eb.l.DISLIKE },
                    { formattedMessage: (0, i.jsx)(o.A, { id: 'shortcuts.switch-repeat-mode' }), shortcutsAction: eb.l.TOGGLE_REPEAT },
                    { formattedMessage: (0, i.jsx)(o.A, { id: 'shortcuts.switch-shuffle-mode' }), shortcutsAction: eb.l.TOGGLE_SHUFFLE },
                    { formattedMessage: (0, i.jsx)(o.A, { id: 'shortcuts.next-track' }), shortcutsAction: eb.l.MOVE_FORWARD },
                    { formattedMessage: (0, i.jsx)(o.A, { id: 'shortcuts.previous-track' }), shortcutsAction: eb.l.MOVE_BACKWARD },
                    { formattedMessage: (0, i.jsx)(o.A, { id: 'shortcuts.fullscreen-player' }), shortcutsAction: eb.l.TOGGLE_FULLSCREEN_PLAYER },
                ];
            var eC = r(70922),
                ep = r.n(eC);
            let eE = (0, a.PA)(() => {
                let {
                        modals: { shortcutsModal: e },
                    } = (0, T.g)(),
                    { formatMessage: t } = (0, s.A)(),
                    r = (0, d.useMemo)(() => {
                        let e = (0, i.jsx)(
                            P.t,
                            { className: ep().text, variant: 'div', type: 'text', size: 'xs', weight: 'normal', children: (0, i.jsx)(o.A, { id: 'shortcuts.or' }) },
                            'or',
                        );
                        return eN.map((t) => {
                            let { shortcutsAction: r, formattedMessage: a } = t,
                                s = eh[r].map((e, t) =>
                                    (0, i.jsx)(
                                        'div',
                                        {
                                            className: ep().button,
                                            children: (0, i.jsx)(P.t, { variant: 'div', type: 'text', size: 'xs', weight: 'normal', children: e }),
                                        },
                                        t,
                                    ),
                                );
                            return (
                                s.length > 1 && s.splice(1, 0, e),
                                (0, i.jsx)(
                                    'li',
                                    {
                                        children: (0, i.jsxs)('div', {
                                            className: ep().content,
                                            children: [
                                                (0, i.jsx)(P.t, { className: ep().text, variant: 'div', type: 'text', size: 'xs', weight: 'normal', children: a }),
                                                (0, i.jsx)('div', { className: ep().buttons, children: s }),
                                            ],
                                        }),
                                    },
                                    r,
                                )
                            );
                        });
                    }, []);
                return (0, i.jsx)(x.a, {
                    className: ep().root,
                    headerClassName: ep().modalHeader,
                    contentClassName: ep().modalContent,
                    title: t({ id: 'settings.shortcuts' }),
                    open: e.isOpened,
                    onOpenChange: e.onOpenChange,
                    onClose: e.close,
                    size: 'fitContent',
                    placement: 'center',
                    overlayColor: 'full',
                    labelClose: t({ id: 'interface-actions.close' }),
                    closeButtonDataTestId: l.e8.settings.SETTINGS_SHORTCUTS_MODAL_CLOSE_BUTTON,
                    'data-test-id': l.e8.settings.SETTINGS_SHORTCUTS_MODAL,
                    children: (0, i.jsx)('ul', { className: ep().list, children: r }),
                });
            });
            var eA = r(44464),
                eg = r.n(eA);
            let eS = (0, a.PA)(() => {
                let e = (0, S.B)(),
                    t = (0, E.N)().get(p.oo),
                    {
                        modals: { shortcutsModal: r, aboutAppModal: a, clearMemoryModal: n },
                        experiments: c,
                        wizard: x,
                        user: b,
                        slam: h,
                        settings: N,
                        sonataState: P,
                    } = (0, T.g)(),
                    I = (0, _.j)(),
                    w = (0, m.S)(),
                    { notify: M } = (0, g.l)(),
                    { formatMessage: D } = (0, s.A)(),
                    k = (0, R.g)(),
                    z = w.isAvailable && !N.isMobile,
                    B = c.checkExperiment(W.z.WebNextCrossMediaPlayer, 'on'),
                    U = c.checkExperiment(W.z.WebNextAIContentReductionSetting, 'on'),
                    q = c.checkExperiment(W.z.WebNextChildContentRestrictions, 'on'),
                    G = b.hasPlus,
                    Y = N.isLiteVersionModeAvailableForToggle && !0,
                    V = !N.isMobile,
                    H = w.isEnabled ? D({ id: 'equalizer.enabled' }) : D({ id: 'equalizer.disabled' }),
                    // for PulseSync: BEGIN display mod and WebHost versions beside the application version
                    $ = (0, d.useMemo)(
                        () =>
                            ''
                                .concat(
                                    D(
                                        {
                                            id: 'desktop.app-version-short',
                                        },
                                        {
                                            version: e,
                                        },
                                    ),
                                    ' / Мод ',
                                )
                                .concat(window.PULSE_VERSION, ' / Хост ')
                                .concat(window.HOST_VERSION),
                        [D, e],
                    ),
                    // for PulseSync: END display mod and WebHost versions beside the application version
                    Q = (0, d.useCallback)(
                        async (e) => {
                            (await b.setSettings({ isChildModeEnabled: e })) === v.F.ERROR &&
                                M((0, i.jsx)(L.h, { error: D({ id: 'settings.failed-to-change-child-mode' }) }), { containerId: A.u.ERROR });
                        },
                        [b, D, M],
                    ),
                    X = (0, d.useCallback)(
                        (e) => {
                            h.setOfflineMode(e);
                        },
                        [h],
                    ),
                    Z = (0, d.useCallback)(() => {
                        n.open();
                    }, [n]),
                    J = (0, d.useCallback)(
                        (e) => {
                            if (e) return void N.setLiteVersionMode(f.w.ENABLED, !0);
                            N.setLiteVersionMode(f.w.DISABLED, !0);
                        },
                        [N],
                    );
                // for PulseSync: BEGIN mod settings actions and downloaded-track inventory tracking
                let openPulseSyncSettings = (0, d.useCallback)(() => {
                        window.dispatchEvent(new CustomEvent('pulsesync-open-settings'));
                    }, []),
                    openOtherPulseSyncSettings = (0, d.useCallback)(() => {
                        window.openConfigFile?.();
                    }, []),
                    formatBytes = (value) => {
                        if ('number' != typeof value || value < 0) return '0 B';
                        let units = ['B', 'KB', 'MB', 'GB'],
                            unitIndex = 0;
                        for (; value >= 1024 && unitIndex < units.length - 1;) ((value /= 1024), unitIndex++);
                        return ''.concat(value.toFixed(2), ' ').concat(units[unitIndex]);
                    },
                    getTrackWordForm = (value) => {
                        if ('number' != typeof value || value < 0 || !Number.isInteger(value)) return 'треков';
                        let lastDigit = value % 10,
                            lastTwoDigits = value % 100;
                        return lastTwoDigits >= 11 && lastTwoDigits <= 19 ? 'треков' : 1 === lastDigit ? 'трек' : lastDigit >= 2 && lastDigit <= 4 ? 'трека' : 'треков';
                    };
                let [downloadedTracksInfo, setDownloadedTracksInfo] = (0, d.useState)({
                    tracksCount: void 0,
                    tracksSize: void 0,
                });
                (0, d.useEffect)(() => {
                    let pending = true;
                    let readTracksDirectory = async (directory) => {
                            let result = {
                                tracksCount: 0,
                                tracksSize: 0,
                            };
                            for await (let entry of directory.values())
                                if ('directory' === entry.kind) {
                                    let nestedResult = await readTracksDirectory(entry);
                                    ((result.tracksCount += nestedResult.tracksCount), (result.tracksSize += nestedResult.tracksSize));
                                } else if ('file' === entry.kind && !entry.name.endsWith('.crswap'))
                                    try {
                                        let file = await entry.getFile();
                                        ((result.tracksCount += 1), (result.tracksSize += file.size));
                                    } catch (error) {
                                        console.warn('Track file is in use. Skipping...', error);
                                    }
                            return result;
                        },
                        findTracksDirectory = async (rootDirectory) => {
                            for await (let entry of rootDirectory.values()) if ('directory' === entry.kind && 'tracks' === entry.name) return readTracksDirectory(entry);
                            return {
                                tracksCount: 0,
                                tracksSize: 0,
                            };
                        },
                        updateDownloadedTracksInfo = async () => {
                            if (!window.navigator?.storage?.getDirectory) return;
                            try {
                                let rootDirectory = await window.navigator.storage.getDirectory();
                                let info = await findTracksDirectory(rootDirectory);
                                if (pending) setDownloadedTracksInfo(info);
                            } catch (error) {
                                console.warn('Failed to read downloaded tracks', error);
                            }
                        };
                    const onDownloadedTracksDeleted = () => {
                        pending = false;
                        setDownloadedTracksInfo({
                            tracksCount: 0,
                            tracksSize: 0,
                        });
                    };
                    window.onDownloadedTracksDeleted = onDownloadedTracksDeleted;
                    updateDownloadedTracksInfo();
                    return () => {
                        pending = false;
                        if (window.onDownloadedTracksDeleted === onDownloadedTracksDeleted) window.onDownloadedTracksDeleted = null;
                    };
                }, []);
                // for PulseSync: END mod settings actions and downloaded-track inventory tracking
                (0, d.useLayoutEffect)(() => {
                    let e = t.get(O.c.CrossFadeMode);
                    'boolean' == typeof e && P.setCrossFadeMode(e);
                }, [P, t]);
                let ee = (0, d.useCallback)(
                        (e) => {
                            (P.setCrossFadeMode(e), k && (k.isCrossfadeEnabled.value = e));
                        },
                        [P, k],
                    ),
                    et = (0, d.useCallback)(
                        async (e) => {
                            (await b.setSettings({ aiContentReductionEnabled: e })) === v.F.ERROR &&
                                M((0, i.jsx)(L.h, { error: D({ id: 'error-messages.error-during-action' }) }), { containerId: A.u.ERROR });
                        },
                        [b, D, M],
                    );
                return (0, i.jsxs)('ul', {
                    className: eg().root,
                    'data-test-id': l.e8.settings.SETTINGS_LIST,
                    children: [
                        G &&
                            !I.isActive &&
                            (0, i.jsx)('li', {
                                className: eg().item,
                                children: (0, i.jsx)(ex, {
                                    title: D({ id: 'offline.offline-mode' }),
                                    description: D({ id: 'offline.offline-mode-description' }),
                                    onChange: X,
                                    isChecked: !!h.isOfflineModeEnabled,
                                    'data-test-id': l.e8.settings.OFFLINE_MODE_TOGGLE,
                                }),
                            }),
                        G &&
                            (0, i.jsxs)('li', {
                                className: eg().item,
                                // for PulseSync: BEGIN display downloaded-track count and file size in native settings
                                children: [
                                    (0, i.jsx)(ed, {
                                        title: D({ id: 'offline.clear-memory' }),
                                        description: 'Скачан'
                                            .concat(downloadedTracksInfo.tracksCount % 10 === 1 && downloadedTracksInfo.tracksCount % 100 !== 11 ? '' : 'о', ' ')
                                            .concat(downloadedTracksInfo.tracksCount ?? 0, ' ')
                                            .concat(getTrackWordForm(downloadedTracksInfo.tracksCount ?? 0), ' (')
                                            .concat(formatBytes(downloadedTracksInfo.tracksSize), ')'),
                                        onClick: Z,
                                    }),
                                    (0, i.jsx)(K, {}),
                                ],
                                // for PulseSync: END display downloaded-track count and file size in native settings
                            }),
                        Y &&
                            (0, i.jsx)('li', {
                                className: eg().item,
                                children: (0, i.jsx)(ex, {
                                    title: D({ id: 'lite-version.title' }),
                                    description: D({ id: 'lite-version.description' }),
                                    onChange: J,
                                    isChecked: N.isLiteVersionModeEnabled,
                                }),
                            }),
                        z &&
                            (0, i.jsxs)('li', {
                                className: eg().item,
                                children: [
                                    (0, i.jsx)(ed, {
                                        title: D({ id: 'equalizer.title' }),
                                        description: H,
                                        onClick: w.modal.open,
                                        descriptionDataTestId: l.e8.settings.SETTINGS_EQUALIZER_BUTTON_DESCRIPTION,
                                        'data-test-id': l.e8.settings.SETTINGS_EQUALIZER_BUTTON,
                                    }),
                                    (0, i.jsx)(C, {}),
                                ],
                            }),
                        B &&
                            (0, i.jsx)('li', {
                                className: eg().item,
                                children: (0, i.jsx)(ex, { title: D({ id: 'settings.crossfade' }), onChange: ee, isChecked: P.isCrossFadeEnabled }),
                            }),
                        U &&
                            (0, i.jsx)('li', {
                                className: eg().item,
                                children: (0, i.jsx)(ex, {
                                    title: D({ id: 'settings.ai-content-reduction' }),
                                    description: D({ id: 'settings.ai-content-reduction-description' }),
                                    onChange: et,
                                    isChecked: b.settings.aiContentReductionEnabled,
                                    'data-test-id': l.e8.settings.SETTINGS_AI_CONTENT_REDUCTION_BUTTON,
                                }),
                            }),
                        q &&
                            (0, i.jsx)('li', {
                                className: eg().item,
                                children: (0, i.jsx)(ex, {
                                    title: D({ id: 'settings.restrict-content-for-children' }),
                                    description: (0, i.jsx)(o.A, {
                                        id: 'settings.restrict-content-for-children-description',
                                        values: { mark: (0, i.jsx)(j.N, { variant: u.JU.EXCLAMATION, containerClassName: eg().restrictionMark }) },
                                    }),
                                    onChange: N.setContentRestrictionEnabled,
                                    isChecked: N.isContentRestrictionEnabled,
                                    'data-test-id': l.e8.settings.SETTINGS_CONTENT_RESTRICTION_TOGGLE,
                                }),
                            }),
                        (0, i.jsx)(y.WithOffline, {
                            fallback: (0, i.jsx)('li', {
                                className: eg().item,
                                children: (0, i.jsx)(ed, {
                                    title: D({ id: 'settings.preferences' }),
                                    description: D({ id: 'settings.preferences-description' }),
                                    onClick: x.openSession,
                                    disabled: !x.isAvailable,
                                    'data-test-id': l.e8.settings.SETTINGS_PREFERENCES_BUTTON,
                                }),
                            }),
                        }),
                        (0, i.jsx)(y.WithOffline, {
                            fallback:
                                !c.checkExperiment(W.z.WebNextDisableKids, 'on') &&
                                (0, i.jsx)('li', {
                                    className: eg().item,
                                    children: (0, i.jsx)(ex, {
                                        title: D({ id: 'settings.show-child-section' }),
                                        onChange: Q,
                                        isChecked: b.settings.isChildModeEnabled,
                                        'data-test-id': l.e8.settings.SETTINGS_KIDS_BUTTON,
                                    }),
                                }),
                        }),
                        (0, i.jsxs)('li', {
                            className: eg().item,
                            children: [
                                (0, i.jsx)(ed, { title: D({ id: 'settings.shortcuts' }), onClick: r.open, 'data-test-id': l.e8.settings.SETTINGS_SHORTCUTS_BUTTON }),
                                (0, i.jsx)(eE, {}),
                            ],
                        }),
                        V && (0, i.jsx)('li', { className: eg().item, children: (0, i.jsx)(eo, {}) }),
                        // for PulseSync: BEGIN native settings entries for mod settings and the config file
                        (0, i.jsx)('li', {
                            className: eg().item,
                            children: (0, i.jsx)(ed, {
                                title: 'Настройки мода',
                                onClick: openPulseSyncSettings,
                            }),
                        }),
                        (0, i.jsx)('li', {
                            className: eg().item,
                            children: (0, i.jsx)(ed, {
                                title: 'Прочие настройки мода',
                                description: 'Открывает config.json Яндекс Музыки',
                                onClick: openOtherPulseSyncSettings,
                            }),
                        }),
                        // for PulseSync: END native settings entries for mod settings and the config file
                        $ &&
                            (0, i.jsxs)('li', {
                                className: eg().item,
                                children: [(0, i.jsx)(ed, { title: D({ id: 'settings.about-app' }), description: $, onClick: a.open }), (0, i.jsx)(F, {})],
                            }),
                    ],
                });
            });
            var eR = r(20129),
                eT = r(69630),
                ev = r(46422),
                eW = r(44230),
                ef = r(98904),
                eO = r(60266),
                eL = r(93317),
                ej = r(48642),
                ey = r.n(ej);
            let eP = (0, a.PA)(() => {
                let { formatMessage: e } = (0, s.A)(),
                    { contentScrollRef: t, setContentScrollRef: r } = (0, eW.g)(),
                    a = (0, ev.W)(),
                    { slam: d } = (0, T.g)();
                return (0, i.jsxs)(eT.h, {
                    scrollElement: t,
                    outerTitle: e({ id: 'page.settings' }),
                    children: [
                        (0, i.jsx)(eL.Y, {
                            variant: eL.V.TEXT,
                            withForwardControl: !1,
                            withBackwardControl: a.canBack && !d.isOfflineModeEnabled,
                            children: (0, i.jsx)(c.t, { variant: 'h2', weight: 'bold', size: 'xl', lineClamp: 1, children: (0, i.jsx)(o.A, { id: 'page.settings' }) }),
                        }),
                        (0, i.jsx)(n.N, {
                            ref: r,
                            className: ey().root,
                            containerClassName: ey().scrollableContainer,
                            'data-test-id': l.Xk.settings.SETTINGS_PAGE,
                            children: (0, i.jsxs)('div', {
                                className: ey().container,
                                children: [
                                    (0, i.jsx)('div', { className: ey().content, children: (0, i.jsx)(eS, {}) }),
                                    (0, i.jsx)(eR.p, {}),
                                    (0, i.jsx)(eO.A, { children: (0, i.jsx)(ef.w, { className: ey().footer }) }),
                                ],
                            }),
                        }),
                    ],
                });
            });
        },
        46079: (e, t, r) => {
            'use strict';
            r.d(t, { j: () => i });
            let i = (0, r(53548).createContext)({ isPrefetchDisabled: !0, isPrefetchOnHover: !1 });
        },
        48642: (e) => {
            e.exports = {
                root: 'SettingsPage_root__BB4lC',
                scrollableContainer: 'SettingsPage_scrollableContainer__qD32i',
                container: 'SettingsPage_container__bIwea',
                content: 'SettingsPage_content__cR6Ra',
                footer: 'SettingsPage_footer__QIqyx',
            };
        },
        49393: (e, t, r) => {
            'use strict';
            r.d(t, { T: () => i });
            var i = (function (e) {
                return ((e.BRANDED = 'branded'), (e.DEFAULT = 'default'), (e.DUCK = 'duck'), (e.CAR = 'car'), e);
            })({});
        },
        49397: (e) => {
            e.exports = { root: 'BaseNotificationError_root__FfGUZ', message: 'BaseNotificationError_message___W_xy' };
        },
        51072: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => s });
            var i = r(4182),
                a = r(3150);
            let s = (e, t, r) => {
                switch (e) {
                    case a.j.YANDEX:
                        if (t === i.r.RU || t === i.r.KZ || t === i.r.KG) return 'https://ya.ru';
                        return;
                    case a.j.YANDEX_PROJECTS:
                        if (t === i.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(r);
                    case a.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(r);
                    case a.j.COPYRIGHT_HOLDER:
                        if (t === i.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(r);
                    case a.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(r);
                    case a.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case a.j.HELP:
                        if (t === i.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(r);
                    case a.j.PRIVACY_POLICY:
                        if (t === i.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(r);
                    case a.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === i.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case a.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === i.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case a.j.PAYWALL_CASHBACK_TERMS:
                        if (t === i.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case a.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case a.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(t, '/support/plus');
                }
            };
        },
        51318: (e, t, r) => {
            'use strict';
            r.d(t, { l: () => i });
            var i = (function (e) {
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
        51814: (e, t, r) => {
            'use strict';
            var i;
            (r.d(t, { f: () => i }),
                (function (e) {
                    ((e.CUSTOM = 'CUSTOM'),
                        (e.DEFAULT = 'DEFAULT'),
                        (e.CLASSICAL = 'CLASSICAL'),
                        (e.CLUB = 'CLUB'),
                        (e.DANCE = 'DANCE'),
                        (e.BASS_BOOST = 'BASS_BOOST'),
                        (e.BASS_AND_TREBLE_BOOST = 'BASS_AND_TREBLE_BOOST'),
                        (e.TREBLE_BOOST = 'TREBLE_BOOST'),
                        (e.SPEAKERS = 'SPEAKERS'),
                        (e.LARGE_HALL = 'LARGE_HALL'),
                        (e.CONCERT = 'CONCERT'),
                        (e.PARTY = 'PARTY'),
                        (e.POP = 'POP'),
                        (e.REGGAE = 'REGGAE'),
                        (e.ROCK = 'ROCK'),
                        (e.SKA = 'SKA'),
                        (e.SOFT = 'SOFT'),
                        (e.SOFT_ROCK = 'SOFT_ROCK'),
                        (e.TECHNO = 'TECHNO'));
                })(i || (i = {})));
        },
        53132: (e, t, r) => {
            'use strict';
            r.d(t, { F: () => C });
            var i = r(88800),
                a = r(65724),
                s = r(14231),
                o = r(84961),
                l = r(53548),
                n = r(17392),
                c = r(34431),
                d = r(70767),
                u = r(32353),
                _ = r(72288),
                m = r(31764),
                x = r(81192),
                b = r.n(x);
            let h = { [u.u.Desktop]: { start: 40, end: 20 }, [u.u.Mobile]: { start: 40, end: 40 } },
                N = (0, o.PA)((e) => {
                    let {
                            className: t,
                            carouselElement: r,
                            forwardRef: o,
                            scrollPadding: x,
                            isCarouselBetweenArrows: N = !1,
                            controlsWrapperClassName: C,
                            buttonSize: p,
                            buttonVariant: E,
                            withSecondaryColor: A,
                        } = e,
                        {
                            settings: { isMobile: g },
                        } = (0, _.g)(),
                        S = (0, d.y)(o, null),
                        { shouldBackwardButtonBeDisabled: R, shouldForwardButtonBeDisabled: T, shouldHideControls: v } = (0, c.Y)(S),
                        [W, f] = (0, l.useMemo)(() => {
                            let e = (0, s.A)(h, x);
                            return [g ? e[u.u.Mobile].start : e[u.u.Desktop].start, g ? e[u.u.Mobile].end : e[u.u.Desktop].end];
                        }, [x, g]),
                        O = (0, l.useCallback)(
                            (e) => {
                                var t;
                                let r = null == (t = S.current) ? void 0 : t.children[e],
                                    { current: i } = S;
                                if (!i || !(r instanceof HTMLElement)) return;
                                if (r.offsetLeft - i.scrollLeft < W) {
                                    i.scrollLeft = r.offsetLeft - W;
                                    return;
                                }
                                let a = i.scrollLeft + i.clientWidth - r.offsetLeft - r.offsetWidth;
                                a < f && (i.scrollLeft -= a - f);
                            },
                            [S, f, W],
                        ),
                        L = (0, l.useCallback)(
                            (e) => {
                                var t, i;
                                (O(e), null == (t = (i = r.props).onTabChange) || t.call(i, e));
                            },
                            [r, O],
                        ),
                        j = (0, l.cloneElement)(r, { forwardRef: S, className: (0, a.$)(b().wrapper, r.props.className, b().carousel, b().important), onTabChange: L });
                    return (0, i.jsxs)('div', {
                        className: (0, a.$)(
                            b().root,
                            {
                                [b().root_carouselBetweenArrows]: N,
                                [b().root_arrowLeft_hidden]: R,
                                [b().root_arrowRight_hidden]: T,
                                [b().root_arrow_hidden]: R && T && v,
                            },
                            t,
                        ),
                        'data-test-id': n.S7.CAROUSEL_WITH_ARROWS,
                        children: [
                            (0, i.jsx)('div', { className: b().list, children: j }),
                            !g &&
                                (0, i.jsx)(m.X, {
                                    className: (0, a.$)(b().buttons, C),
                                    carouselRef: S,
                                    backwardControlClassName: b().control,
                                    forwardControlClassName: b().control,
                                    withSecondaryColor: A,
                                    buttonSize: p,
                                    buttonVariant: E,
                                }),
                        ],
                    });
                }),
                C = (0, l.forwardRef)((e, t) => (0, i.jsx)(N, { forwardRef: t, ...e }));
        },
        53533: (e) => {
            e.exports = { root: 'RestrictionBlock_root__qzBtp', restrictions: 'RestrictionBlock_restrictions__6V1zc' };
        },
        53580: (e) => {
            e.exports = {
                root: 'BaseNotification_root__FwcCd',
                message: 'BaseNotification_message__hjf_Z',
                message_withCover: 'BaseNotification_message_withCover__AoMQT',
                cover: 'BaseNotification_cover__vpBEb',
                controls: 'BaseNotification_controls__wl3PO',
                icon: 'BaseNotification_icon__WfvV3',
                button: 'BaseNotification_button__Ovwwo',
            };
        },
        56425: (e, t, r) => {
            'use strict';
            r.d(t, { z: () => l, r: () => n });
            var i = r(49393),
                a = r(40753),
                s = r(28870);
            let o = a.gK.model('CustomPlayerThumbItem', { id: a.gK.enumeration(Object.values(i.T)), name: a.gK.string, thumb: s.K }),
                l = {
                    [i.T.DUCK]: () =>
                        r
                            .e(8962)
                            .then(r.t.bind(r, 68962, 17))
                            .then((e) => e.default),
                    [i.T.CAR]: () =>
                        r
                            .e(8765)
                            .then(r.t.bind(r, 68765, 17))
                            .then((e) => e.default),
                },
                n = (e) =>
                    new Map([
                        [i.T.DUCK, o.create({ id: i.T.DUCK, name: e({ id: 'branded-player.duck' }), thumb: { href: i.T.DUCK, width: 50, height: 50 } })],
                        [i.T.CAR, o.create({ id: i.T.CAR, name: e({ id: 'branded-player.car' }), thumb: { href: i.T.CAR, width: 143, height: 38 } })],
                    ]);
        },
        58014: (e) => {
            e.exports = {
                root: 'Tab_root__LUukY',
                image: 'Tab_image__Hen3_',
                tab_size_s: 'Tab_tab_size_s__zXitP',
                tab_size_m: 'Tab_tab_size_m__c7tVg',
                tab_size_l: 'Tab_tab_size_l__goM4A',
                tab_withCovers: 'Tab_tab_withCovers__dJzMH',
                tab_withMissingCovers: 'Tab_tab_withMissingCovers__RzwR0',
                covers: 'Tab_covers__cvYeI',
                description: 'Tab_description__p1fTO',
                title: 'Tab_title__hAYZk',
                subtitle: 'Tab_subtitle__fLp9S',
                shimmerTitle: 'Tab_shimmerTitle__eQFFI',
                shimmerSubtitle: 'Tab_shimmerSubtitle__0Yf3E',
            };
        },
        59304: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => _ });
            var i = r(88800),
                a = r(65724),
                s = r(53548),
                o = r(17392),
                l = r(31006),
                n = r(19696),
                c = r(15757),
                d = r(53580),
                u = r.n(d);
            let _ = (e) => {
                // for PulseSync: BEGIN accept custom children in native notifications
                let {
                    message: t,
                    closeToast: r,
                    cover: d,
                    coverRadius: _,
                    className: m,
                    coverClassName: x,
                    closeButton: b,
                    withDefaultCloseButton: h = !0,
                    children: pulseSyncChildren,
                } = e;
                // for PulseSync: END accept custom children in native notifications
                return (0, i.jsxs)(c.t, {
                    radius: 'xl',
                    className: (0, a.$)(u().root, m),
                    'data-test-id': o.S7.NOTIFICATION,
                    children: [
                        (0, i.jsxs)('div', {
                            className: (0, a.$)(u().message, { [u().message_withCover]: (0, s.isValidElement)(d) }),
                            'data-test-id': o.S7.NOTIFICATION_TEXT,
                            children: [
                                (0, s.isValidElement)(d) &&
                                    (0, i.jsx)(c.t, {
                                        className: (0, a.$)(u().cover, x),
                                        radius: _,
                                        'data-test-id': o.S7.NOTIFICATION_COVER,
                                        'aria-hidden': !0,
                                        children: d,
                                    }),
                                t,
                                // for PulseSync: BEGIN render custom children in native notifications
                                ...(pulseSyncChildren ? pulseSyncChildren : []),
                                // for PulseSync: END render custom children in native notifications
                            ],
                        }),
                        r &&
                            h &&
                            (0, i.jsx)('div', {
                                className: u().controls,
                                children: (0, i.jsx)(l.t, {
                                    variant: 'text',
                                    color: 'secondary',
                                    withRipple: !1,
                                    onClick: r,
                                    className: u().button,
                                    icon: (0, i.jsx)(n.t, { className: u().icon, size: 'xs', variant: 'close' }),
                                    'aria-hidden': !0,
                                    'data-test-id': o.S7.NOTIFICATION_CLOSE_BUTTON,
                                }),
                            }),
                        b,
                    ],
                });
            };
        },
        60143: (e) => {
            e.exports = {
                header: 'Equalizer_header__oL2Ii',
                modal: 'Equalizer_modal__yW0lz',
                modalHeader: 'Equalizer_modalHeader__BaeWi',
                modalContent: 'Equalizer_modalContent__xbClm',
                title: 'Equalizer_title__oP3e2',
                frequencies: 'Equalizer_frequencies__M9bt3',
                label: 'Equalizer_label__cAYfh',
                equalizer: 'Equalizer_equalizer__M9Utp',
                equalizer_disabled: 'Equalizer_equalizer_disabled__NciRX',
                equalizer_enter: 'Equalizer_equalizer_enter___0_xp',
                equalizer_enter_active: 'Equalizer_equalizer_enter_active__hRAgb',
                'enter-collapse': 'Equalizer_enter-collapse__Ypuhz',
                equalizer_exit: 'Equalizer_equalizer_exit__wroQI',
                equalizer_exit_active: 'Equalizer_equalizer_exit_active__68Faq',
                'exit-collapse': 'Equalizer_exit-collapse____a2I',
                preamp: 'Equalizer_preamp__hfuqj',
                container: 'Equalizer_container__wK7dV',
                labels: 'Equalizer_labels__rE8Hc',
            };
        },
        60266: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => o });
            var i = r(88800);
            r(30282);
            var a = r(11006),
                s = r.n(a);
            let o = (e) => {
                let { children: t } = e;
                return (0, i.jsx)('footer', { className: s().empty });
            };
        },
        60978: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => i });
            let i = {
                src: '/_next/static/media/artist.d238337d.webp',
                height: 327,
                width: 327,
                blurDataURL:
                    'data:image/webp;base64,UklGRpIAAABXRUJQVlA4WAoAAAAQAAAABwAABwAAQUxQSDcAAAABN6AmAAFGLREF9q0aERG4Qx2sIslqLIhkYEj/WQECkgJwcBfR/5j9mQEnwGchWUgR7oAz228AAFZQOCA0AAAA0AEAnQEqCAAIAAJAOCWUAAMX+VdAjqAA/ubxr1dKCvvMhnGE/guc0nvMLJJkD5h+3R4AAA==',
                blurWidth: 8,
                blurHeight: 8,
            };
        },
        61432: (e) => {
            e.exports = {
                root: 'EqualizerPresets_root__b2gp7',
                buttonIcon: 'EqualizerPresets_buttonIcon__DgPG8',
                buttonText: 'EqualizerPresets_buttonText__cy2_S',
                button: 'EqualizerPresets_button__D8s_l',
                button_disabled: 'EqualizerPresets_button_disabled__BcN1s',
                container: 'EqualizerPresets_container__ABVY8',
            };
        },
        62293: (e, t, r) => {
            'use strict';
            r.d(t, { v: () => a });
            var i = r(97956);
            let a = (e) => {
                let { checkExperiment: t, getDisclaimerContent: r, getExplicitContent: a, userRegion: s } = e;
                return 'ru' === s && t(i.z.WebNextFooterDisclaimer, 'on') ? r() : a();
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
        63771: (e, t, r) => {
            'use strict';
            r.d(t, { d: () => s, j: () => o });
            var i = r(53548),
                a = r(39499);
            let s = (0, i.createContext)(null),
                o = () => {
                    let e = (0, i.useContext)(s);
                    if (!e) throw new a.t('Desktop outage cannot be null, please add a context provider', { code: 'E_CONTEXT_DESKTOP_OUTAGE_NULL' });
                    return e;
                };
        },
        64546: (e, t, r) => {
            'use strict';
            r.d(t, { WithOffline: () => n });
            var i = r(84961),
                a = r(4086),
                s = r(41928),
                o = r(70787),
                l = r(72288);
            let n = (0, i.PA)((e) => {
                let { fallback: t, children: r } = e,
                    i = (0, s.N)(),
                    { slam: n } = (0, l.g)(),
                    c = i.get(a.U2);
                return (0, o.g)(c) || n.isOfflineModeEnabled ? r : t;
            });
        },
        66943: (e, t, r) => {
            'use strict';
            r.d(t, { h: () => d });
            var i = r(88800),
                a = r(65724),
                s = r(12737),
                o = r(24767),
                l = r(59304),
                n = r(49397),
                c = r.n(n);
            let d = (e) => {
                let { error: t, closeToast: r, className: n } = e;
                return (0, i.jsx)(l.$, {
                    className: (0, a.$)(c().root, n),
                    message: (0, i.jsxs)(i.Fragment, {
                        children: [
                            (0, i.jsx)(s.t, { children: (0, i.jsx)('p', { role: 'alert', 'aria-label': t }) }),
                            (0, i.jsx)(o.t, { className: c().message, variant: 'div', type: 'controls', size: 'm', 'aria-hidden': !0, children: t }),
                        ],
                    }),
                    closeToast: r,
                });
            };
        },
        69630: (e, t, r) => {
            'use strict';
            r.d(t, { h: () => u });
            var i = r(88800),
                a = r(61013),
                s = r(84961),
                o = r(53548),
                l = r(5332),
                n = r(72288),
                c = r(63807);
            let d = (e) => {
                    let { element: t, scrollTop: r, isMobile: i } = e,
                        a = 0.6 * t.clientHeight;
                    return r + (i ? 60 : 76) >= t.offsetTop + a;
                },
                u = (0, s.PA)((e) => {
                    let { children: t, scrollElement: r, outerTitle: s = '', headerElement: u, headerThreshold: _, shouldHideHeader: m } = e,
                        [x, b] = (0, o.useState)(s),
                        [h, N] = (0, o.useState)(null),
                        [C, p] = (0, o.useState)(null),
                        [E, A] = (0, o.useState)(null),
                        [g, S] = (0, o.useState)(!1),
                        [R, T] = (0, o.useState)(!1),
                        [v, W] = (0, o.useState)(!1),
                        [f, O] = (0, o.useState)(!1),
                        {
                            settings: { isMobile: L },
                        } = (0, n.g)();
                    (0, o.useLayoutEffect)(() => {
                        b(s);
                    }, [s]);
                    let j = (0, o.useCallback)(() => {
                        let e = null != _ ? _ : 10,
                            t = u ? Number(u.offsetTop) - e : e;
                        t < 0 && (t = 0);
                        let i = (e) => {
                            (W(e > t),
                                m && O(e > 30),
                                (null == h ? void 0 : h.current) && S(d({ element: null == h ? void 0 : h.current, scrollTop: e, isMobile: L })),
                                (null == C ? void 0 : C.current) && T(d({ element: null == C ? void 0 : C.current, scrollTop: e, isMobile: L })));
                        };
                        L ? i(window.scrollY) : r && i(r.scrollTop);
                    }, [_, u, L, m, h, C, r]);
                    (0, o.useEffect)(() => {
                        L ? 0 === window.scrollY && W(!1) : (r && 0 !== r.scrollTop) || W(!1);
                    }, [r, null == r ? void 0 : r.scrollTop, L]);
                    let y = (0, o.useMemo)(() => (L ? { onScroll: (0, a.A)(j, 200) } : { onScroll: (0, a.A)(j, 200), elementRef: r }), [j, r, L]);
                    (0, l.L)(y);
                    let P = (0, o.useMemo)(
                        () => ({
                            title: x,
                            setTitle: b,
                            titleElement: h,
                            scrollElement: L ? null : r,
                            setTitleElement: N,
                            childElement: C,
                            setChildElement: p,
                            child: E,
                            setChild: A,
                            isScrolledChild: R,
                            isScrolledTitle: g,
                            isScrolling: v,
                            isHeaderHidden: f,
                        }),
                        [x, g, h, r, v, L, E, C, R, f],
                    );
                    return (0, i.jsx)(c.B.Provider, { value: P, children: t });
                });
        },
        70787: (e, t, r) => {
            'use strict';
            r.d(t, { g: () => a });
            var i = r(15253);
            let a = (e) => {
                let t = e.get(i.c.OfflineMode);
                return 'boolean' == typeof t && t;
            };
        },
        70922: (e) => {
            e.exports = {
                root: 'ShortcutsModal_root__ro7m4',
                modalHeader: 'ShortcutsModal_modalHeader__IYJ9m',
                modalContent: 'ShortcutsModal_modalContent__SCpYX',
                list: 'ShortcutsModal_list__eS4ox',
                text: 'ShortcutsModal_text__5JJ0j',
                content: 'ShortcutsModal_content__Li9Ip',
                buttons: 'ShortcutsModal_buttons__o_xlC',
                button: 'ShortcutsModal_button__cTIee',
            };
        },
        71978: (e, t, r) => {
            'use strict';
            r.d(t, { j: () => s });
            var i = r(4086),
                a = r(41928);
            function s() {
                return (0, a.N)().get(i.y$);
            }
        },
        72130: (e) => {
            e.exports = { root: 'TabCarousel_root__8DoRy' };
        },
        72432: (e) => {
            e.exports = {
                root: 'AboutAppModal_root__yBvgU',
                modalHeader: 'AboutAppModal_modalHeader__q1NPj',
                modalContent: 'AboutAppModal_modalContent__SHO_X',
                list: 'AboutAppModal_list__HfB82',
                link: 'AboutAppModal_link__i3P3P',
                explicitText: 'AboutAppModal_explicitText__29HUD',
                companyText: 'AboutAppModal_companyText__yroW0',
                versionText: 'AboutAppModal_versionText__iFb8L',
            };
        },
        73320: (e, t, r) => {
            Promise.resolve().then(r.bind(r, 45983));
        },
        74965: (e, t, r) => {
            'use strict';
            r.d(t, { l: () => l });
            var i = r(53548),
                a = r(95232),
                s = r(29595);
            let o = {
                    [s.u.INFO]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !0 },
                    [s.u.WEB_VIEW_INFO]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !0 },
                    [s.u.ERROR]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !1 },
                    [s.u.AD_INFO]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !0 },
                    [s.u.FULLSCREEN_INFO]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !0 },
                    [s.u.FULLSCREEN_ERROR]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !0 },
                    [s.u.IMPORTANT]: { closeOnClick: !1, draggable: !1, single: !1, important: !0 },
                    [s.u.PRODUCT_WITHOUT_RECOMMENDATION]: { closeOnClick: !1, draggable: !1, single: !1, important: !0 },
                },
                l = () => ({
                    notify: (0, i.useCallback)((e, t) => {
                        let { containerId: r, ...i } = t;
                        return (0, a.E)({ message: e, options: { ...o[r], containerId: r, ...i } });
                    }, []),
                    dismiss: a.X,
                });
        },
        76099: (e, t, r) => {
            'use strict';
            r.d(t, { wI: () => p, zr: () => N, nR: () => C });
            var i = r(88800),
                a = r(65724),
                s = r(53548),
                o = r(17392),
                l = r(85491),
                n = r(1952),
                c = r(8273),
                d = r(16740),
                u = r.n(d);
            let _ = (e) => {
                    let { isActive: t } = e;
                    return (0, i.jsxs)('div', {
                        className: (0, a.$)(u().root, u().root_withCovers),
                        children: [
                            (0, i.jsx)(c.E, { width: 36 }),
                            (0, i.jsxs)('div', {
                                className: u().lines,
                                children: [
                                    (0, i.jsx)(n.W, { isActive: t, width: 98, className: u().title }),
                                    (0, i.jsx)(n.W, { isActive: t, width: 85, className: u().subtitle }),
                                ],
                            }),
                        ],
                    });
                },
                m = (e) => {
                    let { isActive: t, className: r } = e;
                    return (0, i.jsx)('div', { className: (0, a.$)(u().root, r), children: (0, i.jsx)(n.W, { isActive: t, width: 78, className: u().tab }) });
                };
            var x = r(72130),
                b = r.n(x);
            let h = (e) => {
                    let { isShimmerVisible: t, value: r, shimmer: s, children: o, onTabChange: n, className: c, elementId: d, forwardRef: u, ..._ } = e;
                    return t && s ? s : (0, i.jsx)(l.tU, { className: (0, a.$)(b().root, c), value: r, elementId: d, onTabChange: n, ref: u, ..._, children: o });
                },
                N = (e) => {
                    let { isActive: t, className: r, shimmerClassName: s, count: o = 2 } = e;
                    return (0, i.jsx)('div', {
                        className: (0, a.$)(b().root, r),
                        children: Array.from({ length: o }, (e, r) => (0, i.jsx)(m, { isActive: t, className: s }, r)),
                    });
                },
                C = (e) => {
                    let { className: t, isActive: r, count: s = 2 } = e;
                    return (0, i.jsx)('div', { className: (0, a.$)(b().root, t), children: Array.from({ length: s }, (e, t) => (0, i.jsx)(_, { isActive: r }, t)) });
                },
                p = (0, s.forwardRef)((e, t) => {
                    let { ...r } = e;
                    return (0, i.jsx)(h, { forwardRef: t, ...r, 'data-test-id': o.S7.TAB_CAROUSEL });
                });
        },
        76500: (e) => {
            e.exports = {
                root: 'CustomPlayerThumbSelector_root__DQT1f',
                title: 'CustomPlayerThumbSelector_title__9Eai2',
                thumbsContainer: 'CustomPlayerThumbSelector_thumbsContainer__ywFZ1',
                button: 'CustomPlayerThumbSelector_button__JXiFX',
                button_selected: 'CustomPlayerThumbSelector_button_selected__5_mwm',
                thumbContent: 'CustomPlayerThumbSelector_thumbContent__lAM5O',
                thumbContent_custom: 'CustomPlayerThumbSelector_thumbContent_custom__ZcoKb',
                thumbLine: 'CustomPlayerThumbSelector_thumbLine__Iv4PY',
                thumbDefault: 'CustomPlayerThumbSelector_thumbDefault__3RlO1',
                thumbName: 'CustomPlayerThumbSelector_thumbName__SCX2s',
            };
        },
        79418: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => h });
            var i = r(88800),
                a = r(65724),
                s = r(61013),
                o = r(53548);
            let l = (e) => {
                    let { style: t, forwardRef: r, context: a, ...s } = e,
                        o = (null == a ? void 0 : a.listAriaLabel) || void 0,
                        l = (null == a ? void 0 : a.listRole) || 'region';
                    return (0, i.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: l, 'aria-label': o, style: { ...t }, ref: r, ...s });
                },
                n = (0, o.forwardRef)((e, t) => (0, i.jsx)(l, { forwardRef: t, ...e }));
            var c = r(16434),
                d = r.n(c);
            let u = (e) => {
                    let { style: t, forwardRef: r, withFooter: s, withHeader: o, withForceScroll: l, ...n } = e;
                    return (0, i.jsx)('div', {
                        className: (0, a.$)(d().scroller, { [d().scroller_withFooter]: s, [d().scroller_withHeader]: o, [d().scroller_withForceScroll]: l }),
                        style: { ...t },
                        ref: r,
                        ...n,
                        tabIndex: -1,
                    });
                },
                _ = (0, o.forwardRef)((e, t) => (0, i.jsx)(u, { forwardRef: t, ...e }));
            var m = r(11689),
                x = r(75151);
            let b = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: r,
                            onRangeHandler: a,
                            debounceDurationInMs: s = 100,
                            totalCount: l = 0,
                            shouldTriggerRangeChangedOn: n = [],
                            endReached: c,
                            virtuosoRef: d,
                            ...u
                        } = e,
                        [_, b] = (0, o.useState)(null),
                        h = (0, o.useMemo)(
                            () =>
                                (0, m.A)((e) => {
                                    if ((null == a || a(e), n.length > 0 && b(e), t && r)) {
                                        let i = Math.floor(e.endIndex / t) + 1,
                                            a = Math.floor(e.startIndex / t);
                                        for (let e = a; e < i; e++) r(e);
                                    }
                                }, s),
                            [s, a, t, r, n],
                        );
                    (0, o.useEffect)(() => {
                        n.length > 0 && _ && h(_);
                    }, n);
                    let N = (0, o.useMemo)(() => {
                        if (c)
                            return (0, m.A)((e) => {
                                c(e);
                            }, s);
                    }, [c, s]);
                    return (0, i.jsx)(x.sN, { ref: d, rangeChanged: h, totalCount: l, endReached: N, ...u });
                },
                h = (e) => {
                    let {
                            className: t,
                            customComponents: r,
                            onGetDataByPage: l,
                            onGetDataByRange: c,
                            itemClassName: u,
                            itemContentCallback: m,
                            listClassName: x,
                            overscan: h = 700,
                            pageSize: N = 20,
                            totalCount: C,
                            totalRequests: p,
                            debounceDurationInMs: E,
                            initialItemCount: A,
                            minInitialItemCount: g = 20,
                            handleRef: S,
                            alwaysShowScrollbar: R = !1,
                            testId: T,
                            isMobileLayout: v = !1,
                            shouldTriggerRangeChangedOn: W,
                            ...f
                        } = e,
                        [O, L] = (0, o.useState)(!1),
                        j = (0, o.useMemo)(
                            () =>
                                (0, s.A)((e) => {
                                    L(e);
                                }, 100),
                            [],
                        ),
                        y = (0, o.useMemo)(() => {
                            var e, t;
                            return v
                                ? {
                                      Scroller: _,
                                      List: null != (e = null == r ? void 0 : r.List) ? e : n,
                                      Item: null == r ? void 0 : r.Item,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: _,
                                      List: null != (t = null == r ? void 0 : r.List) ? t : n,
                                      Item: null == r ? void 0 : r.Item,
                                      Header: null == r ? void 0 : r.Header,
                                      Footer: null == r ? void 0 : r.Footer,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  };
                        }, [r, p, v]),
                        P = A ? Math.min(A, g) : void 0;
                    return (0, i.jsxs)('div', {
                        className: (0, a.$)(d().root, { [d().root_scrolling]: O || R, [d().root_notScrolling]: !O && !R }, t),
                        'data-test-id': T,
                        children: [
                            v && (null == r ? void 0 : r.Header) && r.Header(),
                            (0, i.jsx)(b, {
                                overscan: h,
                                components: y,
                                listClassName: x,
                                itemClassName: u,
                                isScrolling: j,
                                itemContent: m,
                                scrollerRef: S,
                                totalCount: C,
                                pageSize: N,
                                onPageHandler: l,
                                onRangeHandler: c,
                                debounceDurationInMs: E,
                                initialItemCount: P,
                                shouldTriggerRangeChangedOn: W,
                                ...f,
                            }),
                            v && (null == r ? void 0 : r.Footer) && r.Footer(),
                        ],
                    });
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
        81877: (e, t, r) => {
            'use strict';
            r.d(t, { B: () => n });
            var i = r(88800),
                a = r(53548),
                s = r(17392),
                o = r(74402);
            let l = (e) => {
                    let { isAvailable: t = !0, className: r, fallbackIconSize: a, forwardRef: l, ...n } = e;
                    return t
                        ? (0, i.jsx)(o._, { ref: l, className: r, fallbackIconSize: a, ...n, 'data-test-id': s.S7.ENTITY_COVER_IMAGE })
                        : (0, i.jsx)(o.A, { className: r, iconSize: a, iconVariant: 'unavailable', 'data-test-id': s.S7.ENTITY_COVER_FALLBACK_IMAGE });
                },
                n = (0, a.forwardRef)((e, t) => (0, i.jsx)(l, { forwardRef: t, ...e }));
        },
        83210: (e, t, r) => {
            'use strict';
            function i() {
                var e;
                return null == (e = window.musicDesktop) ? void 0 : e.runtime.version;
            }
            r.d(t, { B: () => i });
        },
        87366: (e, t, r) => {
            'use strict';
            r.d(t, { o: () => b });
            var i = r(88800),
                a = r(65724),
                s = r(53548),
                o = r(17392),
                l = r(1952),
                n = r(85491),
                c = r(97674),
                d = r(24767),
                u = r(81877),
                _ = r(8273),
                m = r(58014),
                x = r.n(m);
            let b = (e) => {
                let {
                        className: t,
                        value: r,
                        title: m,
                        subtitle: b,
                        covers: h,
                        titleClassName: N,
                        withCovers: C,
                        withHeading: p,
                        withSubtitle: E,
                        isShimmerVisible: A,
                        ...g
                    } = e,
                    S = (0, s.useMemo)(
                        () =>
                            p
                                ? (0, i.jsx)(c.t, { className: (0, a.$)(x().title, N), variant: 'div', size: 'xs', weight: 'bold', lineClamp: 1, children: m })
                                : (0, i.jsx)(d.t, {
                                      className: (0, a.$)(x().title, N),
                                      variant: 'div',
                                      type: 'controls',
                                      size: 'm',
                                      weight: 'bold',
                                      lineClamp: 1,
                                      children: m,
                                  }),
                        [m, N, p],
                    ),
                    R = (0, s.useMemo)(
                        () =>
                            C && !h && A
                                ? (0, i.jsx)(_.E, { width: 36, count: 1 })
                                : h
                                  ? (0, i.jsx)('span', {
                                        className: x().covers,
                                        children: h.map((e, t) => (0, i.jsx)(u.B, { className: x().image, src: e, fit: 'cover', size: 50, withAvatarReplace: !0 }, t)),
                                    })
                                  : null,
                        [h, A, C],
                    ),
                    T = (0, s.useMemo)(
                        () =>
                            E && !b && A
                                ? (0, i.jsx)(l.W, { isActive: !0, width: 84, className: x().shimmerSubtitle })
                                : b
                                  ? (0, i.jsx)(d.t, { className: x().subtitle, variant: 'div', type: 'controls', size: 's', weight: 'medium', lineClamp: 1, children: b })
                                  : null,
                        [A, b, E],
                    );
                return (0, i.jsxs)(n.oz, {
                    value: r,
                    className: (0, a.$)(
                        x().root,
                        { [x().tab_size_s]: !E && C, [x().tab_size_m]: !E && !C, [x().tab_withCovers]: C, [x().tab_withMissingCovers]: C && !h },
                        t,
                    ),
                    'data-test-id': o.S7.TAB,
                    ...g,
                    children: [R, (0, i.jsxs)('span', { className: x().description, children: [S, T] })],
                });
            };
        },
        88610: (e) => {
            e.exports = {
                root: 'EqualizerSlider_root__oyr_3',
                container: 'EqualizerSlider_container__J9Te7',
                slider: 'EqualizerSlider_slider__YC0_X',
                important: 'EqualizerSlider_important____ilL',
                serif: 'EqualizerSlider_serif__CJgYC',
                label: 'EqualizerSlider_label__4wtBj',
                label_disabled: 'EqualizerSlider_label_disabled___26v5',
            };
        },
        89544: (e) => {
            e.exports = {
                root: 'CarouselControls_root__E_hwc',
                control: 'CarouselControls_control__L8t4i',
                control_hidden: 'CarouselControls_control_hidden__pLrn6',
                control_withSecondaryColor: 'CarouselControls_control_withSecondaryColor__KqSEN',
            };
        },
        90224: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => b });
            var i = r(88800),
                a = r(65724),
                s = r(84961),
                o = r(53548),
                l = r(50987),
                n = r(17392),
                c = r(19696),
                d = r(62837),
                u = r(72288),
                _ = r(94398),
                m = r(17332),
                x = r.n(m);
            let b = (0, s.PA)((e) => {
                let {
                    className: t, getDescriptionTexts: r, trackId: s, containerClassName: m, variant: b,
                    // for PulseSync: BEGIN accept custom native disclaimer icons
                    iconVariant: iconOverride,
                    // for PulseSync: END accept custom native disclaimer icons
                    size: h = 'xxxs',
                    ...N
                } = e,
                    { formatMessage: C } = (0, l.A)(),
                    {
                        settings: { isMobile: p },
                    } = (0, u.g)(),
                    [E, A] = (0, o.useState)(null);
                (0, o.useEffect)(() => {
                    r && r().then(A);
                }, [r, s]);
                let {
                    iconVariant: g,
                    descriptionText: S,
                    isTooltipEnabled: R,
                    ariaLabel: T,
                } = ((e, t) => {
                    let { variant: r, descriptionTexts: i, isMobile: a } = e,
                        s = (null == i ? void 0 : i.join('\n')) || '';
                    return {
                        iconVariant: ((e) => {
                            switch (e) {
                                case d.JU.E:
                                    return 'explicit';
                                case d.JU.AGE_12:
                                case d.JU.AGE_16:
                                case d.JU.AGE_18:
                                    return 'adult';
                                case d.JU.EXCLAMATION:
                            }
                            return 'exclamation';
                        })(r),
                        descriptionText: s,
                        isTooltipEnabled: !!(null == i ? void 0 : i.length) && !a,
                        ariaLabel: s.length > 0 ? s : t({ id: 'extra-explicit.explicit-mark' }),
                    };
                })({ variant: b, descriptionTexts: E, isMobile: p }, C);
                // for PulseSync: BEGIN resolve native disclaimer icon overrides
                const substituted = b === d.JU.SUBSTITUTED;
                const resolvedIcon = iconOverride && !substituted ? c.resolveIcon(iconOverride) : undefined;
                const iconStyle = substituted || iconOverride ? { width: `var(--ym-icon-size-${h})`, height: `var(--ym-icon-size-${h})` } : undefined;
                // for PulseSync: END resolve native disclaimer icon overrides
                return (0, i.jsx)(_.k, {
                    description: S,
                    placement: 'bottom-start',
                    enabled: R,
                    children: (0, i.jsx)('span', {
                        className: m,
                        children:
                            // for PulseSync: BEGIN render substituted-track badges and custom native disclaimer icons
                            substituted
                                ? (0, i.jsxs)('svg', {
                                      className: (0, a.$)(x().explicitMark, t),
                                      viewBox: '0 0 16 16',
                                      role: 'img',
                                      'aria-label': T,
                                      style: iconStyle,
                                      ...N,
                                      'data-test-id': n.S7.EXPLICIT_MARK_ICON,
                                      children: [
                                          (0, i.jsx)('circle', { cx: '8', cy: '8', r: '5.5', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5' }),
                                          (0, i.jsx)('text', {
                                              x: '8',
                                              y: '9',
                                              fill: 'currentColor',
                                              fontSize: '7',
                                              fontWeight: '700',
                                              textAnchor: 'middle',
                                              dominantBaseline: 'middle',
                                              children: 'S',
                                          }),
                                      ],
                                  })
                                : (0, i.jsx)(c.t, {
                                      className: (0, a.$)(x().explicitMark, t),
                                      'aria-label': T,
                                      variant: iconOverride ? (resolvedIcon?.variant ?? 'exclamation') : g,
                                      size: resolvedIcon ? resolvedIcon.size : h,
                                      style: iconStyle,
                                      ...N,
                                      'data-test-id': n.S7.EXPLICIT_MARK_ICON,
                                  }),
                            // for PulseSync: END render substituted-track badges and custom native disclaimer icons
                    }),
                });
            });
        },
        91292: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => m });
            var i = r(88800),
                a = r(53548),
                s = r(12389),
                o = r.n(s),
                l = r(18755),
                n = r(59583),
                c = r(46079),
                d = r(67174);
            let u = (e) => {
                    let [t, r] = (0, a.useState)(!1),
                        s = (0, l.c)(() => {
                            r(!0);
                        });
                    return (0, i.jsx)(o(), { prefetch: t, ...e, onMouseEnter: s });
                },
                _ = (e) => {
                    let { forwardedRef: t, href: r, component: s, ...l } = e,
                        { isPrefetchDisabled: _, isPrefetchOnHover: m } = (0, a.useContext)(c.j),
                        { href: x, target: b, rel: h } = (0, d.u)(null != r ? r : ''),
                        N = (0, a.isValidElement)(s)
                            ? s
                            : (function (e, t, r) {
                                  return e ? (t ? (0, i.jsx)(o(), { prefetch: !1 }) : r ? (0, i.jsx)(u, { href: e }) : (0, i.jsx)(o(), {})) : (0, i.jsx)('a', {});
                              })(r, _, m);
                    return (0, i.jsx)(n.N, { ref: t, component: N, href: r ? x : void 0, target: b, rel: h, ...l });
                },
                m = (0, a.forwardRef)((e, t) => (0, i.jsx)(_, { ...e, forwardedRef: t }));
        },
        94144: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => a, P: () => s });
            var i = r(53548);
            let a = (0, i.createContext)(null),
                s = () => (0, i.useContext)(a);
        },
        94398: (e, t, r) => {
            'use strict';
            r.d(t, { k: () => d });
            var i = r(88800),
                a = r(17392),
                s = r(24792),
                o = r(24767),
                l = r(37438),
                n = r.n(l);
            let c = { padding: 8 },
                d = (e) => {
                    let { description: t, enabled: r, title: l, placement: d = 'top', children: u } = e;
                    return (0, i.jsxs)(s.m, {
                        enabled: r,
                        offsetOptions: 4,
                        shiftOptions: c,
                        flipOptions: c,
                        placement: d,
                        children: [
                            u,
                            (0, i.jsx)(s.Z, {
                                className: n().root,
                                'data-test-id': a.S7.TOOLTIP_WITH_TITLE,
                                children: (0, i.jsxs)('div', {
                                    className: n().text,
                                    children: [
                                        l && (0, i.jsx)(o.t, { variant: 'span', type: 'text', size: 's', weight: 'bold', children: l }),
                                        (0, i.jsx)(o.t, { variant: 'span', type: 'text', size: 's', weight: 'normal', className: n().description, children: t }),
                                    ],
                                }),
                            }),
                        ],
                    });
                };
        },
        97956: (e, t, r) => {
            'use strict';
            r.d(t, { z: () => i });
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
        98904: (e, t, r) => {
            'use strict';
            r.d(t, { w: () => T });
            var i = r(88800),
                a = r(65724),
                s = r(84961),
                o = r(50987),
                l = r(30282),
                n = r(94144),
                c = r(51072),
                d = r(3150);
            let u = (e) => {
                let { formatMessage: t, language: r, tld: i, year: a } = e;
                return {
                    year: a,
                    yandexMusic: { id: d.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(d.j.YANDEX, i, r) },
                    yandexProjects: { id: d.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(d.j.YANDEX_PROJECTS, i, r) },
                };
            };
            var _ = r(62293),
                m = r(99839);
            let x = (e) => e(new Date(), (0, m.m)());
            var b = r(51611),
                h = r(72288),
                N = r(11006),
                C = r.n(N),
                p = r(17392),
                E = r(24767),
                A = r(91292);
            let g = (e) => {
                    let { className: t, data: r } = e;
                    return (0, i.jsxs)('div', {
                        className: (0, a.$)(C().copyrights, t),
                        'data-test-id': p.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, i.jsxs)(E.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: C().text,
                                children: [
                                    '\xa9 ',
                                    r.year,
                                    ' \xa0',
                                    (0, i.jsx)(A.N, {
                                        target: '_blank',
                                        href: r.yandexMusic.url,
                                        className: (0, a.$)(C().copyrightLink, C().yandexMusicLink),
                                        'data-test-id': p.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: r.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, i.jsx)(E.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, i.jsx)(A.N, {
                                target: '_blank',
                                href: r.yandexProjects.url,
                                className: C().copyrightLink,
                                'data-test-id': p.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: r.yandexProjects.title,
                            }),
                        ],
                    });
                },
                S = (e) => {
                    let { disclaimer: t, links: r } = e;
                    return (0, i.jsxs)('div', {
                        className: C().links,
                        children: [
                            (0, i.jsx)('ol', {
                                className: C().list,
                                'data-test-id': p.S7.FOOTER_LINKS_LIST,
                                children: r.map((e) => {
                                    let { id: t, title: r, url: a } = e;
                                    return (0, i.jsx)(
                                        'li',
                                        {
                                            className: C().item,
                                            children: (0, i.jsx)(A.N, { target: '_blank', href: a, className: C().link, 'data-test-id': p.S7.FOOTER_LINK, children: r }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, i.jsx)(E.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: C().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': p.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                R = (e) => {
                    let { className: t, data: r } = e;
                    return (0, i.jsxs)('footer', {
                        className: (0, a.$)(C().root, C().important, t),
                        'data-test-id': p.S7.FOOTER,
                        children: [(0, i.jsx)(S, { links: r.links, disclaimer: r.disclaimer }), (0, i.jsx)(g, { data: r.copyrights })],
                    });
                };
            (0, s.PA)((e) => {
                let { className: t } = e,
                    { location: r } = (0, h.g)(),
                    { formatDate: a, formatMessage: s } = (0, o.A)(),
                    { language: l } = (0, b.h)(),
                    n = u({ formatMessage: s, language: l, tld: r.tld, year: x(a) });
                return (0, i.jsx)(g, { className: t, data: n });
            });
            let T = (0, s.PA)((e) => {
                var t;
                let { className: r } = e,
                    { experiments: s, location: m, user: N } = (0, h.g)(),
                    { formatDate: p, formatMessage: E } = (0, o.A)(),
                    { isEnabled: A } = null != (t = (0, n.P)()) ? t : {},
                    { language: g } = (0, b.h)(),
                    S = ((e) => {
                        let { checkExperiment: t, formatMessage: r, isWebApplication: i, language: a, tld: s, userRegion: o, year: l } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: r, tld: i, language: a, userRegion: s } = e,
                                    o = { id: d.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(d.j.COPYRIGHT_HOLDER, i, a) },
                                    l = { id: d.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(d.j.PRIVACY_POLICY, i, a) },
                                    n = { id: d.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(d.j.AGREEMENT, i, a) },
                                    u = {
                                        id: d.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(d.j.RECOMMENDATION_RULES, i, a),
                                    },
                                    _ = { id: d.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(d.j.HELP, i, a) },
                                    m = [o, n, u];
                                return (r && 'ru' === s && m.push(l), m.push(_), m);
                            })({ formatMessage: r, isWebApplication: i, language: a, tld: s, userRegion: o }),
                            disclaimer: (0, _.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => r({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => r({ id: 'footer.explicit-content' }),
                                userRegion: o,
                            }),
                            copyrights: u({ formatMessage: r, language: a, tld: s, year: l }),
                        };
                    })({
                        checkExperiment: (e, t) => s.checkExperiment(e, t),
                        formatMessage: E,
                        isWebApplication: l.$3,
                        tld: m.tld,
                        language: g,
                        userRegion: N.account.data.userSessionRegionIso,
                        year: x(p),
                    });
                return (0, i.jsx)(R, { className: (0, a.$)({ [C().root_withOffsetForDeeplink]: A }, r), data: S });
            });
        },
        99839: (e, t, r) => {
            'use strict';
            r.d(t, { m: () => i });
            let i = () => ({ year: 'numeric' });
        },
    },
    (e) => {
        (e.O(0, [692, 3089, 7773, 4262, 7915, 5395, 3259, 6706, 4771, 4487, 4454, 4786, 4212, 7129, 5452, 5232, 1924, 2837, 8934, 5200, 3317, 763, 2670, 7358], () =>
            e((e.s = 73320)),
        ),
            (_N_E = e.O()));
    },
]);

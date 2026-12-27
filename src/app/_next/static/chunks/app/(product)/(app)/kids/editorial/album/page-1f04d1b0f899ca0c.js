(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5940],
    {
        3150: (e, t, s) => {
            'use strict';
            s.d(t, { j: () => n });
            var n = (function (e) {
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
        4370: (e, t, s) => {
            'use strict';
            s.d(t, { Z: () => l });
            var n = s(67174);
            let l = {
                main: (0, n.u)('/'),
                chart: (0, n.u)('/chart'),
                chartPodcasts: (0, n.u)('/chart/podcasts'),
                collection: (0, n.u)('/collection'),
                collectionAlbums: (0, n.u)('/collection/albums'),
                collectionArtists: (0, n.u)('/collection/artists'),
                collectionClips: (0, n.u)('/collection/clips'),
                collectionDislikes: (0, n.u)('/collection/dislikes'),
                collectionKids: (0, n.u)('/collection/kids'),
                collectionKidsAlbums: (0, n.u)('/collection/kids/albums'),
                collectionKidsPlaylists: (0, n.u)('/collection/kids/playlists'),
                collectionKidsTracks: (0, n.u)('/collection/kids/tracks'),
                collectionNonMusic: (0, n.u)('/collection/non-music'),
                collectionNonMusicLiked: (0, n.u)('/collection/non-music/liked'),
                collectionVibeRooms: (0, n.u)('/collection/multivibes'),
                collectionVibes: (0, n.u)('/collection/vibes'),
                collectionPlaylists: (0, n.u)('/collection/playlists'),
                collectionPlaylistsCreated: (0, n.u)('/collection/playlists/created'),
                collectionPlaylistsLiked: (0, n.u)('/collection/playlists/liked'),
                collectionShelf: (0, n.u)('/collection/shelf'),
                collectionShelfLiked: (0, n.u)('/collection/shelf/liked'),
                collectionShelfNewEpisodes: (0, n.u)('/collection/shelf/new-episodes'),
                collectionShelfRecentlyPlayed: (0, n.u)('/collection/shelf/recently-played'),
                concerts: (0, n.u)('/concerts'),
                kids: (0, n.u)('/kids'),
                mixes: (0, n.u)('/mixes'),
                musicHistory: (0, n.u)('/music-history'),
                muzmarket: (0, n.u)('/muzmarket'),
                mymusic: (0, n.u)('/mymusic'),
                mymusicDownloadsTracks: (0, n.u)('/mymusic/downloads/tracks'),
                multivibe: (0, n.u)('/multivibe'),
                nonMusic: (0, n.u)('/non-music'),
                pay: (0, n.u)('/pay'),
                userSlides: (0, n.u)('/slides/user'),
                search: (0, n.u)('/search'),
                searchHistory: (0, n.u)('/search/history'),
                settings: (0, n.u)('/settings'),
                video: (0, n.u)('/video'),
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
        9492: (e, t, s) => {
            'use strict';
            s.d(t, { L: () => g });
            var n = s(88800),
                l = s(65724),
                o = s(53548),
                i = s(50987),
                r = s(74648),
                a = s(17392),
                c = s(31006),
                d = s(19696),
                u = s(24767),
                _ = s(59304),
                m = s(4044),
                p = s.n(m);
            let g = (e) => {
                let { reloadBlocks: t, closeToast: s } = e,
                    m = (0, o.useRef)(null),
                    { formatMessage: g } = (0, i.A)();
                (0, o.useEffect)(() => {
                    var e;
                    null == (e = m.current) || e.focus({ preventScroll: !0 });
                }, []);
                let h = (0, o.useMemo)(
                    () =>
                        (0, n.jsxs)('div', {
                            className: p().message,
                            'data-test-id': a.S7.NOTIFICATION_RELOAD_BLOCKS,
                            children: [
                                (0, n.jsx)(u.t, {
                                    className: p().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    children: (0, n.jsx)(r.A, { id: 'error-messages.error-load-part-page' }),
                                }),
                                (0, n.jsx)(c.t, {
                                    ref: m,
                                    className: p().button,
                                    onClick: t,
                                    variant: 'text',
                                    'aria-label': g({ id: 'interface-actions.reload-part-page' }),
                                    icon: (0, n.jsx)(d.t, { variant: 'reset', size: 'xxs', className: p().icon }),
                                }),
                            ],
                        }),
                    [g, t],
                );
                return (0, n.jsx)(_.$, { className: (0, l.$)(p().root, p().important), message: h, closeToast: s });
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
        14847: (e, t, s) => {
            'use strict';
            s.d(t, { SomethingWentWrong: () => b });
            var n = s(88800),
                l = s(65724),
                o = s(84961),
                i = s(53548),
                r = s(74648);
            s(30282);
            var a = s(80822),
                c = s(78126),
                d = s(17533),
                u = s(37848),
                _ = s(31006),
                m = s(19696),
                p = s(97674),
                g = s(24767),
                h = s(44230),
                x = s(4370),
                S = s(72288),
                y = s(97956),
                E = s(16689),
                A = s(74402),
                k = s(78940);
            let j = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var N = s(96856),
                P = s.n(N);
            let R = (0, o.PA)((e) => {
                let { className: t, withBackwardControl: s = !0, onBack: o } = e,
                    { slam: i } = (0, S.g)(),
                    { contentRef: a } = (0, h.g)(),
                    c = (0, k.Z)(x.Z.mymusicDownloadsTracks.href);
                return (0, n.jsxs)('div', {
                    className: (0, l.$)(P().root, t),
                    children: [
                        s &&
                            (0, n.jsx)(E.L, {
                                withBackwardFallback: '/',
                                className: (0, l.$)(P().navigation, { [P().navigation_desktop]: !a }),
                                withForwardControl: !1,
                                onBackwardClick: o,
                            }),
                        (0, n.jsxs)('div', {
                            className: (0, l.$)(P().content, { [P().content_shrink]: !s }),
                            children: [
                                (0, n.jsx)(A._, { className: P().image, src: j.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, n.jsxs)('div', {
                                    className: P().message,
                                    children: [
                                        (0, n.jsx)(p.t, {
                                            className: P().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, n.jsx)(r.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, n.jsx)(g.t, {
                                            className: P().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, n.jsx)(r.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                i.hasDownloadedTracks &&
                                    (0, n.jsx)(_.t, {
                                        className: P().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, n.jsx)(g.t, {
                                            className: P().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, n.jsx)(r.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var v = s(9184),
                f = s.n(v);
            let L = (0, o.PA)((e) => {
                    let { className: t, withBackwardControl: s = !0, onBack: o } = e,
                        u = (0, i.useContext)(S.P),
                        { contentRef: A } = (0, h.g)(),
                        k = null == u ? void 0 : u.experiments.checkExperiment(y.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let j = (0, d.I)(),
                        N = (0, i.useCallback)(() => {
                            (j({
                                actionType: a.ActionType.Refresh,
                                userInteractionType: a.UserInteractionType.Tap,
                                entityType: a.EntityTypes.Error,
                                entityId: a.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = x.Z.main.href));
                        }, [j]);
                    return k
                        ? (0, n.jsx)(R, { className: t, withBackwardControl: s, onBack: o })
                        : (0, n.jsxs)('div', {
                              className: (0, l.$)(f().root, t),
                              children: [
                                  s &&
                                      (0, n.jsx)(E.L, {
                                          withBackwardFallback: '/',
                                          className: (0, l.$)(f().navigation, { [f().navigation_desktop]: !A }),
                                          withForwardControl: !1,
                                          onBackwardClick: o,
                                      }),
                                  (0, n.jsxs)('div', {
                                      className: (0, l.$)(f().content, { [f().content_shrink]: !s }),
                                      children: [
                                          (0, n.jsx)(m.t, { className: f().icon, variant: 'attention', size: 'xxl' }),
                                          (0, n.jsx)(p.t, {
                                              className: (0, l.$)(f().title, f().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, n.jsx)(r.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, n.jsxs)(g.t, {
                                              className: (0, l.$)(f().text, f().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, n.jsx)(r.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, n.jsx)(_.t, {
                                              onClick: N,
                                              className: f().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, n.jsxs)(g.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, n.jsx)(r.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                b = (e) =>
                    (0, n.jsx)(u.a, {
                        pageId: a.AppScreen.ErrorScreen,
                        pageStyle: a.PageStyles.Fullscreen,
                        pagePlacement: a.PagePlacements.Fullscreen,
                        mainObjectType: a.DomainObjectType.NonApplicable,
                        mainObjectId: a.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, n.jsx)(L, { ...e }),
                    });
            b.displayName = 'SomethingWentWrong';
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
        17533: (e, t, s) => {
            'use strict';
            s.d(t, { I: () => u });
            var n = s(53548),
                l = s(97342),
                o = s(58779),
                i = s(21450),
                r = s(98504),
                a = s(64179),
                c = s(21646),
                d = s(61647);
            let u = (0, o.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(i.I),
                    { hash: t } = (0, a.g)(),
                    { screen: s, tab: o } = (0, c.j)();
                return (0, d.c)((n) => {
                    e &&
                        s &&
                        void 0 !== t &&
                        (0, l.rw)(e, {
                            ...n,
                            hash: t,
                            pageId: s.pageId,
                            pageStyle: s.pageStyle,
                            pagePlacement: s.pagePlacement,
                            skeletonId: s.skeletonId,
                            mainObjectType: s.mainObjectType,
                            mainObjectId: s.mainObjectId,
                            ...(o ?? r.Ve),
                        });
                });
            });
        },
        19503: (e) => {
            e.exports = {
                root: 'KidsEditorialAlbumsPage_root__7rHF8',
                scrollContainer: 'KidsEditorialAlbumsPage_scrollContainer__nQVlt',
                important: 'KidsEditorialAlbumsPage_important__hmmxn',
                footer: 'KidsEditorialAlbumsPage_footer__6rwU1',
                item: 'KidsEditorialAlbumsPage_item__Wc243',
                content: 'KidsEditorialAlbumsPage_content__u3zcW',
            };
        },
        24348: (e, t, s) => {
            Promise.resolve().then(s.bind(s, 86014));
        },
        51072: (e, t, s) => {
            'use strict';
            s.d(t, { D: () => o });
            var n = s(4182),
                l = s(3150);
            let o = (e, t, s) => {
                switch (e) {
                    case l.j.YANDEX:
                        if (t === n.r.RU || t === n.r.KZ || t === n.r.KG) return 'https://ya.ru';
                        return;
                    case l.j.YANDEX_PROJECTS:
                        if (t === n.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(s);
                    case l.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(s);
                    case l.j.COPYRIGHT_HOLDER:
                        if (t === n.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(s);
                    case l.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(s);
                    case l.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case l.j.HELP:
                        if (t === n.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(s);
                    case l.j.PRIVACY_POLICY:
                        if (t === n.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(s);
                    case l.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === n.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case l.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === n.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case l.j.PAYWALL_CASHBACK_TERMS:
                        if (t === n.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case l.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case l.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(t, '/support/plus');
                }
            };
        },
        54320: (e, t, s) => {
            'use strict';
            s.d(t, { X: () => d });
            var n = s(88800),
                l = s(53548),
                o = s(18755),
                i = s(9492),
                r = s(29595),
                a = s(74965),
                c = s(74773);
            let d = (e, t) => {
                let { notify: s, dismiss: d } = (0, a.l)(),
                    u = (0, l.useRef)(void 0),
                    _ = (0, o.c)(() => {
                        var s;
                        (d({ notificationId: u.current }), (u.current = 0));
                        let n = [...(null != (s = e.lastRejectedPagesList) ? s : [])].reverse().filter((t) => {
                            var s;
                            return (null == (s = e.pageStates) ? void 0 : s[t]) === c.G.REJECT;
                        });
                        (e.resetRejectedPagesState(),
                            n.forEach((e) => {
                                t(e);
                            }));
                    });
                (0, l.useEffect)(() => {
                    e.rejectedPagesCount > 0 && !u.current && (u.current = s((0, n.jsx)(i.L, { reloadBlocks: _ }), { containerId: r.u.ERROR, autoClose: !1 }));
                }, [d, _, s, e.rejectedPagesCount]);
            };
        },
        60266: (e, t, s) => {
            'use strict';
            s.d(t, { A: () => i });
            var n = s(88800);
            s(30282);
            var l = s(11006),
                o = s.n(l);
            let i = (e) => {
                let { children: t } = e;
                return (0, n.jsx)('footer', { className: o().empty });
            };
        },
        62293: (e, t, s) => {
            'use strict';
            s.d(t, { v: () => l });
            var n = s(97956);
            let l = (e) => {
                let { checkExperiment: t, getDisclaimerContent: s, getExplicitContent: l, userRegion: o } = e;
                return 'ru' === o && t(n.z.WebNextFooterDisclaimer, 'on') ? s() : l();
            };
        },
        64485: (e, t, s) => {
            'use strict';
            var n;
            (s.d(t, { _: () => n }),
                (function (e) {
                    ((e.UNKNOWN = 'unknown'),
                        (e.ALBUM = 'album'),
                        (e.SINGLE = 'single'),
                        (e.COMPILATION = 'compilation'),
                        (e.PODCAST = 'podcast'),
                        (e.PRACTICE = 'practice'),
                        (e.FAIRY_TALE = 'fairy-tale'),
                        (e.AUDIOBOOK = 'audiobook'),
                        (e.VIDEO_SINGLE = 'video-single'),
                        (e.VIDEO_ALBUM = 'video-album'),
                        (e.RADIO = 'radio'),
                        (e.ASMR = 'asmr'),
                        (e.NOISE = 'noise'),
                        (e.SOUNDSCAPE = 'soundscape'));
                })(n || (n = {})));
        },
        67317: (e, t, s) => {
            'use strict';
            var n;
            (s.d(t, { T: () => n }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(n || (n = {})));
        },
        78126: (e, t, s) => {
            'use strict';
            s.d(t, { u: () => _ });
            var n = s(53548),
                l = s(97342),
                o = s(58779),
                i = s(21450),
                r = s(98504),
                a = s(68573),
                c = s(64179),
                d = s(21646),
                u = s(61647);
            let _ = (0, o.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(i.I),
                    { hash: t } = (0, c.g)(),
                    { screen: s, tab: o } = (0, d.j)(),
                    _ = (0, n.useContext)(a.k)?.session,
                    { current: m } = (0, n.useRef)(Symbol()),
                    p = !!s,
                    g = (n) => {
                        if (!e || !_ || !s?.pageId || void 0 === t || !p) return !1;
                        let i = {
                            hash: t,
                            pageId: s.pageId,
                            pageStyle: s.pageStyle,
                            pagePlacement: s.pagePlacement,
                            mainObjectType: s.mainObjectType,
                            mainObjectId: s.mainObjectId,
                            skeletonId: s.skeletonId,
                            viewUuid: s.screenViewUuid,
                            ...(o ?? r.Ve),
                        };
                        return (n ? _.open(m, () => (0, l.Fn)(e, i)) : _.close(m, () => (0, l.PO)(e, i)), !0);
                    },
                    [h, x] = (0, n.useState)(() => ({ session: _, send: g, opened: !1 })),
                    S = h;
                (h.session !== _ && x((S = { session: _, send: g, opened: !1 })),
                    (0, n.useInsertionEffect)(() => {
                        p && void 0 !== t && (S.send = g);
                    }, [S, t, p, g]));
                let y = (0, u.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, n.useEffect)(
                    () => (
                        y(S, !0),
                        () => {
                            (S.opened && y(S, !1), S.session?.release(m));
                        }
                    ),
                    [m, S, y],
                ),
                    (0, n.useEffect)(() => {
                        y(S, !0);
                    }, [S, t, p, y]));
            });
        },
        79418: (e, t, s) => {
            'use strict';
            s.d(t, { $: () => h });
            var n = s(88800),
                l = s(65724),
                o = s(61013),
                i = s(53548);
            let r = (e) => {
                    let { style: t, forwardRef: s, context: l, ...o } = e,
                        i = (null == l ? void 0 : l.listAriaLabel) || void 0,
                        r = (null == l ? void 0 : l.listRole) || 'region';
                    return (0, n.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: r, 'aria-label': i, style: { ...t }, ref: s, ...o });
                },
                a = (0, i.forwardRef)((e, t) => (0, n.jsx)(r, { forwardRef: t, ...e }));
            var c = s(16434),
                d = s.n(c);
            let u = (e) => {
                    let { style: t, forwardRef: s, withFooter: o, withHeader: i, withForceScroll: r, ...a } = e;
                    return (0, n.jsx)('div', {
                        className: (0, l.$)(d().scroller, { [d().scroller_withFooter]: o, [d().scroller_withHeader]: i, [d().scroller_withForceScroll]: r }),
                        style: { ...t },
                        ref: s,
                        ...a,
                        tabIndex: -1,
                    });
                },
                _ = (0, i.forwardRef)((e, t) => (0, n.jsx)(u, { forwardRef: t, ...e }));
            var m = s(11689),
                p = s(75151);
            let g = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: s,
                            onRangeHandler: l,
                            debounceDurationInMs: o = 100,
                            totalCount: r = 0,
                            shouldTriggerRangeChangedOn: a = [],
                            endReached: c,
                            virtuosoRef: d,
                            ...u
                        } = e,
                        [_, g] = (0, i.useState)(null),
                        h = (0, i.useMemo)(
                            () =>
                                (0, m.A)((e) => {
                                    if ((null == l || l(e), a.length > 0 && g(e), t && s)) {
                                        let n = Math.floor(e.endIndex / t) + 1,
                                            l = Math.floor(e.startIndex / t);
                                        for (let e = l; e < n; e++) s(e);
                                    }
                                }, o),
                            [o, l, t, s, a],
                        );
                    (0, i.useEffect)(() => {
                        a.length > 0 && _ && h(_);
                    }, a);
                    let x = (0, i.useMemo)(() => {
                        if (c)
                            return (0, m.A)((e) => {
                                c(e);
                            }, o);
                    }, [c, o]);
                    return (0, n.jsx)(p.sN, { ref: d, rangeChanged: h, totalCount: r, endReached: x, ...u });
                },
                h = (e) => {
                    let {
                            className: t,
                            customComponents: s,
                            onGetDataByPage: r,
                            onGetDataByRange: c,
                            itemClassName: u,
                            itemContentCallback: m,
                            listClassName: p,
                            overscan: h = 700,
                            pageSize: x = 20,
                            totalCount: S,
                            totalRequests: y,
                            debounceDurationInMs: E,
                            initialItemCount: A,
                            minInitialItemCount: k = 20,
                            handleRef: j,
                            alwaysShowScrollbar: N = !1,
                            testId: P,
                            isMobileLayout: R = !1,
                            shouldTriggerRangeChangedOn: v,
                            ...f
                        } = e,
                        [L, b] = (0, i.useState)(!1),
                        I = (0, i.useMemo)(
                            () =>
                                (0, o.A)((e) => {
                                    b(e);
                                }, 100),
                            [],
                        ),
                        O = (0, i.useMemo)(() => {
                            var e, t;
                            return R
                                ? {
                                      Scroller: _,
                                      List: null != (e = null == s ? void 0 : s.List) ? e : a,
                                      Item: null == s ? void 0 : s.Item,
                                      ScrollSeekPlaceholder: null == s ? void 0 : s.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: _,
                                      List: null != (t = null == s ? void 0 : s.List) ? t : a,
                                      Item: null == s ? void 0 : s.Item,
                                      Header: null == s ? void 0 : s.Header,
                                      Footer: null == s ? void 0 : s.Footer,
                                      ScrollSeekPlaceholder: null == s ? void 0 : s.ScrollSeekPlaceholder,
                                  };
                        }, [s, y, R]),
                        T = A ? Math.min(A, k) : void 0;
                    return (0, n.jsxs)('div', {
                        className: (0, l.$)(d().root, { [d().root_scrolling]: L || N, [d().root_notScrolling]: !L && !N }, t),
                        'data-test-id': P,
                        children: [
                            R && (null == s ? void 0 : s.Header) && s.Header(),
                            (0, n.jsx)(g, {
                                overscan: h,
                                components: O,
                                listClassName: p,
                                itemClassName: u,
                                isScrolling: I,
                                itemContent: m,
                                scrollerRef: j,
                                totalCount: S,
                                pageSize: x,
                                onPageHandler: r,
                                onRangeHandler: c,
                                debounceDurationInMs: E,
                                initialItemCount: T,
                                shouldTriggerRangeChangedOn: v,
                                ...f,
                            }),
                            R && (null == s ? void 0 : s.Footer) && s.Footer(),
                        ],
                    });
                };
        },
        86014: (e, t, s) => {
            'use strict';
            (s.r(t), s.d(t, { default: () => M }));
            var n = s(88800),
                l = s(58390),
                o = s(65724),
                i = s(84961),
                r = s(53548),
                a = s(50987),
                c = s(80822),
                d = s(94394),
                u = s(37848),
                _ = s(31266),
                m = s(17392),
                p = s(18755),
                g = s(65840),
                h = s(97674),
                x = s(14847),
                S = s(10079),
                y = s(69630),
                E = s(64284),
                A = s(98427),
                k = s(46422),
                j = s(44230),
                N = s(37670),
                P = s(72288),
                R = s(54320),
                v = s(98904),
                f = s(60266),
                L = s(93317),
                b = s(37770),
                I = s(79418),
                O = s(19503),
                T = s.n(O);
            let C = (0, i.PA)((e) => {
                    var t, s, i, O, C, M;
                    let { id: w } = e,
                        {
                            kids: { kidsEditorialAlbumSubpage: D },
                            settings: { isMobile: W },
                        } = (0, P.g)(),
                        Y = (0, k.W)(),
                        { contentScrollRef: F, setContentScrollRef: U } = (0, j.g)(),
                        { formatMessage: H } = (0, a.A)(),
                        K = (0, p.c)((e) => {
                            D.getAlbums({ page: e, pageSize: 20 });
                        });
                    (D.isNotFound && (0, l.notFound)(),
                        (0, r.useEffect)(
                            () => () => {
                                D.reset();
                            },
                            [D],
                        ));
                    let B = (0, g.L)(() => ({ Footer: () => (0, n.jsx)(f.A, { children: (0, n.jsx)(v.w, { className: T().footer }) }) }));
                    if (
                        ((0, N.J)(D.isResolved),
                        (0, R.X)(D.pagesLoader, K),
                        D.isNeededToLoad && (0, r.use)(D.getData({ id: w, page: 0, pageSize: 20 })),
                        D.isSomethingWrong)
                    )
                        return (0, n.jsx)(x.SomethingWentWrong, {});
                    let G = D.isLoading ? 20 : null != (O = null == (s = D.pagesLoader) || null == (t = s.pager) ? void 0 : t.total) ? O : 0;
                    return (0, n.jsx)(u.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: c.AppScreen.KidsEditorialAlbums,
                        pageIdForFrom: A.b.KIDS_EDITORIAL_ALBUMS,
                        children: (0, n.jsx)(y.h, {
                            scrollElement: F,
                            outerTitle: D.title,
                            children: (0, n.jsxs)('div', {
                                className: T().root,
                                'data-test-id': m.Xk.kids.KIDS_EDITORIAL_ALBUMS,
                                children: [
                                    (0, n.jsx)(L.Y, {
                                        variant: L.V.TEXT,
                                        withForwardControl: !1,
                                        withBackwardControl: Y.canBack,
                                        children: (0, n.jsx)(h.t, { variant: 'h2', weight: 'bold', size: 'xl', lineClamp: 1, children: D.title }),
                                    }),
                                    (0, n.jsx)(_.F, {
                                        blockId: E.U.ALBUMS,
                                        blockType: E.U.ALBUMS,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: null != (C = null == (i = D.pagesLoader.pager) ? void 0 : i.total) ? C : 0,
                                        children: (0, n.jsx)(I.$, {
                                            context: { listAriaLabel: H({ id: 'mixes.albums-list' }, { genreName: D.title || '' }) },
                                            className: (0, o.$)(T().scrollContainer, T().important),
                                            customComponents: B,
                                            itemContentCallback: (e) => {
                                                let t = D.albums[e],
                                                    s = H({ id: 'loading-messages.entity-is-loading' }, { entityName: H({ id: 'entity-names.album' }) });
                                                return t
                                                    ? (0, n.jsx)(
                                                          d.B,
                                                          {
                                                              objectType: t.mainObjectType,
                                                              objectId: String(t.id),
                                                              objectPosX: 1,
                                                              objectPosY: e + 1,
                                                              children: (0, n.jsx)(
                                                                  S.a,
                                                                  { playbackBlockId: '', withLikesCount: !0, album: t, contentLinesCount: 3 },
                                                                  t.id,
                                                              ),
                                                          },
                                                          t.id,
                                                      )
                                                    : (0, n.jsx)(b.V, { isActive: !0, 'aria-label': s });
                                            },
                                            totalCount: G,
                                            onGetDataByPage: K,
                                            pageSize: 20,
                                            totalRequests: null != (M = D.pagesLoader.requestsCount) ? M : 0,
                                            listClassName: T().content,
                                            itemClassName: T().item,
                                            handleRef: U,
                                            isMobileLayout: W,
                                            useWindowScroll: W,
                                        }),
                                    }),
                                ],
                            }),
                        }),
                    });
                }),
                M = () => {
                    let e = (0, l.useSearchParams)().get('id');
                    return (e || (0, l.notFound)(), (0, n.jsx)(C, { id: e }));
                };
        },
        88333: (e, t, s) => {
            'use strict';
            var n;
            (s.d(t, { _: () => n }),
                (function (e) {
                    ((e.UP = 'up'), (e.DOWN = 'down'), (e.SAME = 'same'), (e.NEW = 'new'));
                })(n || (n = {})));
        },
        94144: (e, t, s) => {
            'use strict';
            s.d(t, { H: () => l, P: () => o });
            var n = s(53548);
            let l = (0, n.createContext)(null),
                o = () => (0, n.useContext)(l);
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
        98904: (e, t, s) => {
            'use strict';
            s.d(t, { w: () => P });
            var n = s(88800),
                l = s(65724),
                o = s(84961),
                i = s(50987),
                r = s(30282),
                a = s(94144),
                c = s(51072),
                d = s(3150);
            let u = (e) => {
                let { formatMessage: t, language: s, tld: n, year: l } = e;
                return {
                    year: l,
                    yandexMusic: { id: d.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(d.j.YANDEX, n, s) },
                    yandexProjects: { id: d.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(d.j.YANDEX_PROJECTS, n, s) },
                };
            };
            var _ = s(62293),
                m = s(99839);
            let p = (e) => e(new Date(), (0, m.m)());
            var g = s(51611),
                h = s(72288),
                x = s(11006),
                S = s.n(x),
                y = s(17392),
                E = s(24767),
                A = s(91292);
            let k = (e) => {
                    let { className: t, data: s } = e;
                    return (0, n.jsxs)('div', {
                        className: (0, l.$)(S().copyrights, t),
                        'data-test-id': y.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, n.jsxs)(E.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: S().text,
                                children: [
                                    '\xa9 ',
                                    s.year,
                                    ' \xa0',
                                    (0, n.jsx)(A.N, {
                                        target: '_blank',
                                        href: s.yandexMusic.url,
                                        className: (0, l.$)(S().copyrightLink, S().yandexMusicLink),
                                        'data-test-id': y.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: s.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, n.jsx)(E.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, n.jsx)(A.N, {
                                target: '_blank',
                                href: s.yandexProjects.url,
                                className: S().copyrightLink,
                                'data-test-id': y.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: s.yandexProjects.title,
                            }),
                        ],
                    });
                },
                j = (e) => {
                    let { disclaimer: t, links: s } = e;
                    return (0, n.jsxs)('div', {
                        className: S().links,
                        children: [
                            (0, n.jsx)('ol', {
                                className: S().list,
                                'data-test-id': y.S7.FOOTER_LINKS_LIST,
                                children: s.map((e) => {
                                    let { id: t, title: s, url: l } = e;
                                    return (0, n.jsx)(
                                        'li',
                                        {
                                            className: S().item,
                                            children: (0, n.jsx)(A.N, { target: '_blank', href: l, className: S().link, 'data-test-id': y.S7.FOOTER_LINK, children: s }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, n.jsx)(E.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: S().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': y.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                N = (e) => {
                    let { className: t, data: s } = e;
                    return (0, n.jsxs)('footer', {
                        className: (0, l.$)(S().root, S().important, t),
                        'data-test-id': y.S7.FOOTER,
                        children: [(0, n.jsx)(j, { links: s.links, disclaimer: s.disclaimer }), (0, n.jsx)(k, { data: s.copyrights })],
                    });
                };
            (0, o.PA)((e) => {
                let { className: t } = e,
                    { location: s } = (0, h.g)(),
                    { formatDate: l, formatMessage: o } = (0, i.A)(),
                    { language: r } = (0, g.h)(),
                    a = u({ formatMessage: o, language: r, tld: s.tld, year: p(l) });
                return (0, n.jsx)(k, { className: t, data: a });
            });
            let P = (0, o.PA)((e) => {
                var t;
                let { className: s } = e,
                    { experiments: o, location: m, user: x } = (0, h.g)(),
                    { formatDate: y, formatMessage: E } = (0, i.A)(),
                    { isEnabled: A } = null != (t = (0, a.P)()) ? t : {},
                    { language: k } = (0, g.h)(),
                    j = ((e) => {
                        let { checkExperiment: t, formatMessage: s, isWebApplication: n, language: l, tld: o, userRegion: i, year: r } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: s, tld: n, language: l, userRegion: o } = e,
                                    i = { id: d.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(d.j.COPYRIGHT_HOLDER, n, l) },
                                    r = { id: d.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(d.j.PRIVACY_POLICY, n, l) },
                                    a = { id: d.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(d.j.AGREEMENT, n, l) },
                                    u = {
                                        id: d.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(d.j.RECOMMENDATION_RULES, n, l),
                                    },
                                    _ = { id: d.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(d.j.HELP, n, l) },
                                    m = [i, a, u];
                                return (s && 'ru' === o && m.push(r), m.push(_), m);
                            })({ formatMessage: s, isWebApplication: n, language: l, tld: o, userRegion: i }),
                            disclaimer: (0, _.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => s({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => s({ id: 'footer.explicit-content' }),
                                userRegion: i,
                            }),
                            copyrights: u({ formatMessage: s, language: l, tld: o, year: r }),
                        };
                    })({
                        checkExperiment: (e, t) => o.checkExperiment(e, t),
                        formatMessage: E,
                        isWebApplication: r.$3,
                        tld: m.tld,
                        language: k,
                        userRegion: x.account.data.userSessionRegionIso,
                        year: p(y),
                    });
                return (0, n.jsx)(N, { className: (0, l.$)({ [S().root_withOffsetForDeeplink]: A }, s), data: j });
            });
        },
        99839: (e, t, s) => {
            'use strict';
            s.d(t, { m: () => n });
            let n = () => ({ year: 'numeric' });
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 3089, 3418, 692, 1191, 3776, 4046, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 1924, 2837, 5200, 1424, 3317, 5847,
                2591, 3291, 79, 763, 2670, 7358,
            ],
            () => e((e.s = 24348)),
        ),
            (_N_E = e.O()));
    },
]);

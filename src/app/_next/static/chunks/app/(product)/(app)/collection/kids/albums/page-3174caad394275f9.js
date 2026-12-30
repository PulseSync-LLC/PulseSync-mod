(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4602],
    {
        3150: (e, t, s) => {
            'use strict';
            s.d(t, { j: () => r });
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
        4370: (e, t, s) => {
            'use strict';
            s.d(t, { Z: () => o });
            var r = s(67174);
            let o = {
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
        7628: (e, t, s) => {
            'use strict';
            s.d(t, { H: () => h });
            var r = s(88800),
                o = s(74648),
                i = s(58390),
                n = s(17392),
                l = s(18755),
                a = s(31006),
                c = s(24767),
                u = s(99890),
                d = s(4086),
                _ = s(41928);
            let h = (e) => {
                let { size: t = 'm', variant: s = 'default', color: h = 'primary', withRipple: m = !0, buttonText: p, isBlock: g, key: x, className: y } = e,
                    f = (0, i.useRouter)(),
                    j = (0, _.N)().get(d.QG),
                    b = (0, l.c)(() => {
                        j.authorizationUrl && ((0, u.uV)({ stage: 'attempt-start', trigger: 'user' }), f.push(j.authorizationUrl));
                    });
                return (0, r.jsx)(
                    a.t,
                    {
                        onClick: b,
                        className: y,
                        isBlock: g,
                        color: h,
                        variant: s,
                        size: t,
                        radius: 'xxxl',
                        withRipple: m,
                        'data-test-id': n.S7.UNAUTHORIZED_BUTTON,
                        children: p || (0, r.jsx)(c.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, r.jsx)(o.A, { id: 'authorization.enter-button' }) }),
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
        9492: (e, t, s) => {
            'use strict';
            s.d(t, { L: () => p });
            var r = s(88800),
                o = s(65724),
                i = s(53548),
                n = s(50987),
                l = s(74648),
                a = s(17392),
                c = s(31006),
                u = s(19696),
                d = s(24767),
                _ = s(59304),
                h = s(4044),
                m = s.n(h);
            let p = (e) => {
                let { reloadBlocks: t, closeToast: s } = e,
                    h = (0, i.useRef)(null),
                    { formatMessage: p } = (0, n.A)();
                (0, i.useEffect)(() => {
                    var e;
                    null == (e = h.current) || e.focus({ preventScroll: !0 });
                }, []);
                let g = (0, i.useMemo)(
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
                                    ref: h,
                                    className: m().button,
                                    onClick: t,
                                    variant: 'text',
                                    'aria-label': p({ id: 'interface-actions.reload-part-page' }),
                                    icon: (0, r.jsx)(u.t, { variant: 'reset', size: 'xxs', className: m().icon }),
                                }),
                            ],
                        }),
                    [p, t],
                );
                return (0, r.jsx)(_.$, { className: (0, o.$)(m().root, m().important), message: g, closeToast: s });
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
            s.d(t, { SomethingWentWrong: () => R });
            var r = s(88800),
                o = s(65724),
                i = s(84961),
                n = s(53548),
                l = s(74648);
            s(30282);
            var a = s(80822),
                c = s(78126),
                u = s(17533),
                d = s(37848),
                _ = s(31006),
                h = s(19696),
                m = s(97674),
                p = s(24767),
                g = s(44230),
                x = s(4370),
                y = s(72288),
                f = s(97956),
                j = s(16689),
                b = s(74402),
                v = s(78940);
            let k = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var N = s(96856),
                S = s.n(N);
            let E = (0, i.PA)((e) => {
                let { className: t, withBackwardControl: s = !0, onBack: i } = e,
                    { slam: n } = (0, y.g)(),
                    { contentRef: a } = (0, g.g)(),
                    c = (0, v.Z)(x.Z.mymusicDownloadsTracks.href);
                return (0, r.jsxs)('div', {
                    className: (0, o.$)(S().root, t),
                    children: [
                        s &&
                            (0, r.jsx)(j.L, {
                                withBackwardFallback: '/',
                                className: (0, o.$)(S().navigation, { [S().navigation_desktop]: !a }),
                                withForwardControl: !1,
                                onBackwardClick: i,
                            }),
                        (0, r.jsxs)('div', {
                            className: (0, o.$)(S().content, { [S().content_shrink]: !s }),
                            children: [
                                (0, r.jsx)(b._, { className: S().image, src: k.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, r.jsxs)('div', {
                                    className: S().message,
                                    children: [
                                        (0, r.jsx)(m.t, {
                                            className: S().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, r.jsx)(l.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, r.jsx)(p.t, {
                                            className: S().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, r.jsx)(l.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                n.hasDownloadedTracks &&
                                    (0, r.jsx)(_.t, {
                                        className: S().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, r.jsx)(p.t, {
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
            var A = s(9184),
                C = s.n(A);
            let P = (0, i.PA)((e) => {
                    let { className: t, withBackwardControl: s = !0, onBack: i } = e,
                        d = (0, n.useContext)(y.P),
                        { contentRef: b } = (0, g.g)(),
                        v = null == d ? void 0 : d.experiments.checkExperiment(f.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let k = (0, u.I)(),
                        N = (0, n.useCallback)(() => {
                            (k({
                                actionType: a.ActionType.Refresh,
                                userInteractionType: a.UserInteractionType.Tap,
                                entityType: a.EntityTypes.Error,
                                entityId: a.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = x.Z.main.href));
                        }, [k]);
                    return v
                        ? (0, r.jsx)(E, { className: t, withBackwardControl: s, onBack: i })
                        : (0, r.jsxs)('div', {
                              className: (0, o.$)(C().root, t),
                              children: [
                                  s &&
                                      (0, r.jsx)(j.L, {
                                          withBackwardFallback: '/',
                                          className: (0, o.$)(C().navigation, { [C().navigation_desktop]: !b }),
                                          withForwardControl: !1,
                                          onBackwardClick: i,
                                      }),
                                  (0, r.jsxs)('div', {
                                      className: (0, o.$)(C().content, { [C().content_shrink]: !s }),
                                      children: [
                                          (0, r.jsx)(h.t, { className: C().icon, variant: 'attention', size: 'xxl' }),
                                          (0, r.jsx)(m.t, {
                                              className: (0, o.$)(C().title, C().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, r.jsx)(l.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, r.jsxs)(p.t, {
                                              className: (0, o.$)(C().text, C().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, r.jsx)(l.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, r.jsx)(_.t, {
                                              onClick: N,
                                              className: C().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, r.jsxs)(p.t, {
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
                R = (e) =>
                    (0, r.jsx)(d.a, {
                        pageId: a.AppScreen.ErrorScreen,
                        pageStyle: a.PageStyles.Fullscreen,
                        pagePlacement: a.PagePlacements.Fullscreen,
                        mainObjectType: a.DomainObjectType.NonApplicable,
                        mainObjectId: a.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, r.jsx)(P, { ...e }),
                    });
            R.displayName = 'SomethingWentWrong';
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
        42674: (e) => {
            e.exports = {
                root: 'Login_root__VtFg_',
                title: 'Login_title__dqQz1',
                important: 'Login_important__Z8S9I',
                text: 'Login_text__1uju5',
                button: 'Login_button__ZYvZY',
            };
        },
        45654: (e, t, s) => {
            'use strict';
            s.d(t, { i: () => v });
            var r = s(88800),
                o = s(84961),
                i = s(74648),
                n = s(31006),
                l = s(19696),
                a = s(72113),
                c = s(97674),
                u = s(24767),
                d = s(69630),
                _ = s(46422),
                h = s(44230),
                m = s(4370),
                p = s(78940),
                g = s(72288),
                x = s(98904),
                y = s(60266),
                f = s(93317),
                j = s(92270),
                b = s.n(j);
            let v = (0, o.PA)((e) => {
                let { title: t } = e,
                    {
                        settings: { isMobile: s },
                    } = (0, g.g)(),
                    { contentScrollRef: o, setContentScrollRef: j } = (0, h.g)(),
                    v = (0, _.W)(),
                    k = (0, p.Z)(m.Z.collectionKids.href);
                return (0, r.jsxs)(d.h, {
                    scrollElement: o,
                    outerTitle: t,
                    children: [
                        (0, r.jsx)(f.Y, {
                            variant: f.V.TEXT,
                            withForwardControl: !1,
                            withBackwardControl: v.canBack,
                            children: (0, r.jsx)(c.t, { variant: 'h2', weight: 'bold', size: s ? 'm' : 'xl', lineClamp: 2, children: t }),
                        }),
                        (0, r.jsxs)(a.N, {
                            ref: j,
                            containerClassName: b().scrollableContainer,
                            className: b().root,
                            children: [
                                (0, r.jsxs)('div', {
                                    className: b().content,
                                    children: [
                                        (0, r.jsx)('div', { className: b().icon, children: (0, r.jsx)(l.t, { variant: 'like', size: 'l' }) }),
                                        (0, r.jsx)(c.t, {
                                            className: b().title,
                                            variant: 'h3',
                                            size: 'xs',
                                            children: (0, r.jsx)(i.A, { id: 'error-messages.empty-collection-kids-sub-page-title' }),
                                        }),
                                        (0, r.jsx)(n.t, {
                                            onClick: k,
                                            className: b().button,
                                            role: 'link',
                                            color: 'secondary',
                                            size: 's',
                                            radius: 'xxxl',
                                            children: (0, r.jsx)(u.t, {
                                                type: 'controls',
                                                variant: 'span',
                                                size: 'm',
                                                children: (0, r.jsx)(i.A, { id: 'error-messages.empty-collection-kids-sub-page-link' }),
                                            }),
                                        }),
                                    ],
                                }),
                                (0, r.jsx)(y.A, { children: (0, r.jsx)(x.w, { className: b().footer }) }),
                            ],
                        }),
                    ],
                });
            });
        },
        51072: (e, t, s) => {
            'use strict';
            s.d(t, { D: () => i });
            var r = s(4182),
                o = s(3150);
            let i = (e, t, s) => {
                switch (e) {
                    case o.j.YANDEX:
                        if (t === r.r.RU || t === r.r.KZ || t === r.r.KG) return 'https://ya.ru';
                        return;
                    case o.j.YANDEX_PROJECTS:
                        if (t === r.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(s);
                    case o.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(s);
                    case o.j.COPYRIGHT_HOLDER:
                        if (t === r.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(s);
                    case o.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(s);
                    case o.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case o.j.HELP:
                        if (t === r.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(s);
                    case o.j.PRIVACY_POLICY:
                        if (t === r.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(s);
                    case o.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === r.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case o.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === r.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case o.j.PAYWALL_CASHBACK_TERMS:
                        if (t === r.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case o.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case o.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(t, '/support/plus');
                }
            };
        },
        53080: (e) => {
            e.exports = {
                root: 'CollectionKidsAlbumsPage_root__Fjk4C',
                scrollContainer: 'CollectionKidsAlbumsPage_scrollContainer__OWiCy',
                important: 'CollectionKidsAlbumsPage_important__1ghiQ',
                footer: 'CollectionKidsAlbumsPage_footer__9niUH',
                item: 'CollectionKidsAlbumsPage_item__A5TuB',
                content: 'CollectionKidsAlbumsPage_content__6w_jh',
            };
        },
        54320: (e, t, s) => {
            'use strict';
            s.d(t, { X: () => u });
            var r = s(88800),
                o = s(53548),
                i = s(18755),
                n = s(9492),
                l = s(29595),
                a = s(74965),
                c = s(74773);
            let u = (e, t) => {
                let { notify: s, dismiss: u } = (0, a.l)(),
                    d = (0, o.useRef)(void 0),
                    _ = (0, i.c)(() => {
                        var s;
                        (u({ notificationId: d.current }), (d.current = 0));
                        let r = [...(null != (s = e.lastRejectedPagesList) ? s : [])].reverse().filter((t) => {
                            var s;
                            return (null == (s = e.pageStates) ? void 0 : s[t]) === c.G.REJECT;
                        });
                        (e.resetRejectedPagesState(),
                            r.forEach((e) => {
                                t(e);
                            }));
                    });
                (0, o.useEffect)(() => {
                    e.rejectedPagesCount > 0 && !d.current && (d.current = s((0, r.jsx)(n.L, { reloadBlocks: _ }), { containerId: l.u.ERROR, autoClose: !1 }));
                }, [u, _, s, e.rejectedPagesCount]);
            };
        },
        57328: (e, t, s) => {
            'use strict';
            s.d(t, { WithAuth: () => x });
            var r = s(88800),
                o = s(84961),
                i = s(58390),
                n = s(65724),
                l = s(74648),
                a = s(17392),
                c = s(97674),
                u = s(24767),
                d = s(7628),
                _ = s(42674),
                h = s.n(_);
            let m = (0, o.PA)(() =>
                (0, r.jsxs)('div', {
                    className: h().root,
                    'data-test-id': a.e8.login.LOGIN_WIDGET,
                    children: [
                        (0, r.jsx)(c.t, {
                            className: (0, n.$)(h().title, h().important),
                            variant: 'h3',
                            size: 'xs',
                            'data-test-id': a.e8.login.LOGIN_TITLE,
                            children: (0, r.jsx)(l.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, r.jsx)(u.t, {
                            className: (0, n.$)(h().text, h().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            'data-test-id': a.e8.login.LOGIN_TEXT,
                            children: (0, r.jsx)(l.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, r.jsx)(d.H, { size: 'l', className: h().button }),
                    ],
                }),
            );
            var p = s(4370),
                g = s(72288);
            let x = (0, o.PA)((e) => {
                let { children: t, withRedirectToMainPage: s } = e,
                    { user: o } = (0, g.g)();
                return o.isAuthorized ? t : (s && (0, i.redirect)(p.Z.main.href), (0, r.jsx)(m, {}));
            });
        },
        60266: (e, t, s) => {
            'use strict';
            s.d(t, { A: () => n });
            var r = s(88800);
            s(30282);
            var o = s(11006),
                i = s.n(o);
            let n = (e) => {
                let { children: t } = e;
                return (0, r.jsx)('footer', { className: i().empty });
            };
        },
        62293: (e, t, s) => {
            'use strict';
            s.d(t, { v: () => o });
            var r = s(97956);
            let o = (e) => {
                let { checkExperiment: t, getDisclaimerContent: s, getExplicitContent: o, userRegion: i } = e;
                return 'ru' === i && t(r.z.WebNextFooterDisclaimer, 'on') ? s() : o();
            };
        },
        71104: (e, t, s) => {
            'use strict';
            s.d(t, { c: () => r });
            let r = 20;
        },
        79418: (e, t, s) => {
            'use strict';
            s.d(t, { $: () => g });
            var r = s(88800),
                o = s(65724),
                i = s(61013),
                n = s(53548);
            let l = (e) => {
                    let { style: t, forwardRef: s, context: o, ...i } = e,
                        n = (null == o ? void 0 : o.listAriaLabel) || void 0,
                        l = (null == o ? void 0 : o.listRole) || 'region';
                    return (0, r.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: l, 'aria-label': n, style: { ...t }, ref: s, ...i });
                },
                a = (0, n.forwardRef)((e, t) => (0, r.jsx)(l, { forwardRef: t, ...e }));
            var c = s(16434),
                u = s.n(c);
            let d = (e) => {
                    let { style: t, forwardRef: s, withFooter: i, withHeader: n, withForceScroll: l, ...a } = e;
                    return (0, r.jsx)('div', {
                        className: (0, o.$)(u().scroller, { [u().scroller_withFooter]: i, [u().scroller_withHeader]: n, [u().scroller_withForceScroll]: l }),
                        style: { ...t },
                        ref: s,
                        ...a,
                        tabIndex: -1,
                    });
                },
                _ = (0, n.forwardRef)((e, t) => (0, r.jsx)(d, { forwardRef: t, ...e }));
            var h = s(11689),
                m = s(75151);
            let p = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: s,
                            onRangeHandler: o,
                            debounceDurationInMs: i = 100,
                            totalCount: l = 0,
                            shouldTriggerRangeChangedOn: a = [],
                            endReached: c,
                            virtuosoRef: u,
                            ...d
                        } = e,
                        [_, p] = (0, n.useState)(null),
                        g = (0, n.useMemo)(
                            () =>
                                (0, h.A)((e) => {
                                    if ((null == o || o(e), a.length > 0 && p(e), t && s)) {
                                        let r = Math.floor(e.endIndex / t) + 1,
                                            o = Math.floor(e.startIndex / t);
                                        for (let e = o; e < r; e++) s(e);
                                    }
                                }, i),
                            [i, o, t, s, a],
                        );
                    (0, n.useEffect)(() => {
                        a.length > 0 && _ && g(_);
                    }, a);
                    let x = (0, n.useMemo)(() => {
                        if (c)
                            return (0, h.A)((e) => {
                                c(e);
                            }, i);
                    }, [c, i]);
                    return (0, r.jsx)(m.sN, { ref: u, rangeChanged: g, totalCount: l, endReached: x, ...d });
                },
                g = (e) => {
                    let {
                            className: t,
                            customComponents: s,
                            onGetDataByPage: l,
                            onGetDataByRange: c,
                            itemClassName: d,
                            itemContentCallback: h,
                            listClassName: m,
                            overscan: g = 700,
                            pageSize: x = 20,
                            totalCount: y,
                            totalRequests: f,
                            debounceDurationInMs: j,
                            initialItemCount: b,
                            minInitialItemCount: v = 20,
                            handleRef: k,
                            alwaysShowScrollbar: N = !1,
                            testId: S,
                            isMobileLayout: E = !1,
                            shouldTriggerRangeChangedOn: A,
                            ...C
                        } = e,
                        [P, R] = (0, n.useState)(!1),
                        L = (0, n.useMemo)(
                            () =>
                                (0, i.A)((e) => {
                                    R(e);
                                }, 100),
                            [],
                        ),
                        T = (0, n.useMemo)(() => {
                            var e, t;
                            return E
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
                        }, [s, f, E]),
                        O = b ? Math.min(b, v) : void 0;
                    return (0, r.jsxs)('div', {
                        className: (0, o.$)(u().root, { [u().root_scrolling]: P || N, [u().root_notScrolling]: !P && !N }, t),
                        'data-test-id': S,
                        children: [
                            E && (null == s ? void 0 : s.Header) && s.Header(),
                            (0, r.jsx)(p, {
                                overscan: g,
                                components: T,
                                listClassName: m,
                                itemClassName: d,
                                isScrolling: L,
                                itemContent: h,
                                scrollerRef: k,
                                totalCount: y,
                                pageSize: x,
                                onPageHandler: l,
                                onRangeHandler: c,
                                debounceDurationInMs: j,
                                initialItemCount: O,
                                shouldTriggerRangeChangedOn: A,
                                ...C,
                            }),
                            E && (null == s ? void 0 : s.Footer) && s.Footer(),
                        ],
                    });
                };
        },
        91312: (e, t, s) => {
            'use strict';
            s.d(t, { CollectionKidsAlbumsPage: () => I });
            var r = s(88800),
                o = s(65724),
                i = s(84961),
                n = s(53548),
                l = s(50987),
                a = s(74648),
                c = s(80822),
                u = s(94394),
                d = s(37848),
                _ = s(31266),
                h = s(17392),
                m = s(97674),
                p = s(14847),
                g = s(10079),
                x = s(69630),
                y = s(64284),
                f = s(98427),
                j = s(46422),
                b = s(44230),
                v = s(37670),
                k = s(72288),
                N = s(54320),
                S = s(98904),
                E = s(60266),
                A = s(93317),
                C = s(37770),
                P = s(79418),
                R = s(71104),
                L = s(45654),
                T = s(53080),
                O = s.n(T);
            let I = (0, i.PA)(() => {
                let {
                        settings: { isMobile: e },
                        collection: {
                            kids: { albums: t },
                        },
                    } = (0, k.g)(),
                    { contentScrollRef: s, setContentScrollRef: i } = (0, b.g)(),
                    T = (0, j.W)(),
                    { formatMessage: I } = (0, l.A)(),
                    w = (0, n.useCallback)(
                        (e) => {
                            t.getData({ page: e, pageSize: R.c });
                        },
                        [t],
                    );
                (0, N.X)(t.pagesLoader, w);
                let M = (0, n.useMemo)(() => ({ Footer: () => (0, r.jsx)(E.A, { children: (0, r.jsx)(S.w, { className: O().footer }) }) }), []),
                    Y = t.isShimmerVisible ? 20 : t.items.length;
                return ((0, n.useEffect)(
                    () => () => {
                        t.reset();
                    },
                    [t],
                ),
                (0, v.J)(t.isResolved),
                t.isNeededToLoad && (0, n.use)(t.getData({ pageSize: R.c })),
                t.isRejected)
                    ? (0, r.jsx)(p.SomethingWentWrong, {})
                    : t.isEmpty
                      ? (0, r.jsx)(L.i, { title: I({ id: 'kids.albums-and-podcasts' }) })
                      : (0, r.jsx)(d.a, {
                            shouldTrackIncomingDeeplink: !0,
                            pageId: c.AppScreen.CollectionKidsAlbums,
                            pageIdForFrom: f.b.COLLECTION_KIDS_ALBUMS,
                            children: (0, r.jsx)(x.h, {
                                scrollElement: s,
                                outerTitle: I({ id: 'kids.albums-and-podcasts' }),
                                children: (0, r.jsxs)('div', {
                                    className: O().root,
                                    'data-test-id': h.Xk.collection.COLLECTION_KIDS_ALBUMS_PAGE,
                                    children: [
                                        (0, r.jsx)(A.Y, {
                                            variant: A.V.TEXT,
                                            withForwardControl: !1,
                                            withBackwardControl: T.canBack,
                                            children: (0, r.jsx)(m.t, {
                                                variant: 'h2',
                                                weight: 'bold',
                                                size: e ? 'm' : 'xl',
                                                lineClamp: 2,
                                                children: (0, r.jsx)(a.A, { id: 'kids.albums-and-podcasts' }),
                                            }),
                                        }),
                                        (0, r.jsx)(_.F, {
                                            blockId: y.U.ALBUMS,
                                            blockType: y.U.ALBUMS,
                                            blockPosX: 1,
                                            blockPosY: 1,
                                            objectsCount: t.items.length,
                                            children: (0, r.jsx)(P.$, {
                                                className: (0, o.$)(O().scrollContainer, O().important),
                                                listClassName: O().content,
                                                itemClassName: O().item,
                                                customComponents: M,
                                                itemContentCallback: (e) => {
                                                    let s = t.items[e],
                                                        o = I({ id: 'loading-messages.entity-is-loading' }, { entityName: I({ id: 'entity-names.album' }) });
                                                    return s
                                                        ? (0, r.jsx)(
                                                              u.B,
                                                              {
                                                                  objectType: s.mainObjectType,
                                                                  objectId: String(s.id),
                                                                  objectPosX: 1,
                                                                  objectPosY: e + 1,
                                                                  children: (0, r.jsx)(g.a, { album: s, contentLinesCount: 4, withLikesCount: !0, playbackBlockId: '' }),
                                                              },
                                                              s.id,
                                                          )
                                                        : (0, r.jsx)(C.V, { 'aria-label': o, linesCount: 4 });
                                                },
                                                initialItemCount: Y,
                                                totalCount: Y,
                                                onGetDataByPage: w,
                                                pageSize: R.c,
                                                totalRequests: t.requestsCount,
                                                handleRef: i,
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
        94144: (e, t, s) => {
            'use strict';
            s.d(t, { H: () => o, P: () => i });
            var r = s(53548);
            let o = (0, r.createContext)(null),
                i = () => (0, r.useContext)(o);
        },
        94160: (e, t, s) => {
            (Promise.resolve().then(s.bind(s, 57328)), Promise.resolve().then(s.bind(s, 91312)));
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
            s.d(t, { w: () => S });
            var r = s(88800),
                o = s(65724),
                i = s(84961),
                n = s(50987),
                l = s(30282),
                a = s(94144),
                c = s(51072),
                u = s(3150);
            let d = (e) => {
                let { formatMessage: t, language: s, tld: r, year: o } = e;
                return {
                    year: o,
                    yandexMusic: { id: u.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(u.j.YANDEX, r, s) },
                    yandexProjects: { id: u.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(u.j.YANDEX_PROJECTS, r, s) },
                };
            };
            var _ = s(62293),
                h = s(99839);
            let m = (e) => e(new Date(), (0, h.m)());
            var p = s(51611),
                g = s(72288),
                x = s(11006),
                y = s.n(x),
                f = s(17392),
                j = s(24767),
                b = s(91292);
            let v = (e) => {
                    let { className: t, data: s } = e;
                    return (0, r.jsxs)('div', {
                        className: (0, o.$)(y().copyrights, t),
                        'data-test-id': f.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, r.jsxs)(j.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: y().text,
                                children: [
                                    '\xa9 ',
                                    s.year,
                                    ' \xa0',
                                    (0, r.jsx)(b.N, {
                                        target: '_blank',
                                        href: s.yandexMusic.url,
                                        className: (0, o.$)(y().copyrightLink, y().yandexMusicLink),
                                        'data-test-id': f.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: s.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, r.jsx)(j.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, r.jsx)(b.N, {
                                target: '_blank',
                                href: s.yandexProjects.url,
                                className: y().copyrightLink,
                                'data-test-id': f.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: s.yandexProjects.title,
                            }),
                        ],
                    });
                },
                k = (e) => {
                    let { disclaimer: t, links: s } = e;
                    return (0, r.jsxs)('div', {
                        className: y().links,
                        children: [
                            (0, r.jsx)('ol', {
                                className: y().list,
                                'data-test-id': f.S7.FOOTER_LINKS_LIST,
                                children: s.map((e) => {
                                    let { id: t, title: s, url: o } = e;
                                    return (0, r.jsx)(
                                        'li',
                                        {
                                            className: y().item,
                                            children: (0, r.jsx)(b.N, { target: '_blank', href: o, className: y().link, 'data-test-id': f.S7.FOOTER_LINK, children: s }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, r.jsx)(j.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: y().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': f.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                N = (e) => {
                    let { className: t, data: s } = e;
                    return (0, r.jsxs)('footer', {
                        className: (0, o.$)(y().root, y().important, t),
                        'data-test-id': f.S7.FOOTER,
                        children: [(0, r.jsx)(k, { links: s.links, disclaimer: s.disclaimer }), (0, r.jsx)(v, { data: s.copyrights })],
                    });
                };
            (0, i.PA)((e) => {
                let { className: t } = e,
                    { location: s } = (0, g.g)(),
                    { formatDate: o, formatMessage: i } = (0, n.A)(),
                    { language: l } = (0, p.h)(),
                    a = d({ formatMessage: i, language: l, tld: s.tld, year: m(o) });
                return (0, r.jsx)(v, { className: t, data: a });
            });
            let S = (0, i.PA)((e) => {
                var t;
                let { className: s } = e,
                    { experiments: i, location: h, user: x } = (0, g.g)(),
                    { formatDate: f, formatMessage: j } = (0, n.A)(),
                    { isEnabled: b } = null != (t = (0, a.P)()) ? t : {},
                    { language: v } = (0, p.h)(),
                    k = ((e) => {
                        let { checkExperiment: t, formatMessage: s, isWebApplication: r, language: o, tld: i, userRegion: n, year: l } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: s, tld: r, language: o, userRegion: i } = e,
                                    n = { id: u.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(u.j.COPYRIGHT_HOLDER, r, o) },
                                    l = { id: u.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(u.j.PRIVACY_POLICY, r, o) },
                                    a = { id: u.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(u.j.AGREEMENT, r, o) },
                                    d = {
                                        id: u.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(u.j.RECOMMENDATION_RULES, r, o),
                                    },
                                    _ = { id: u.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(u.j.HELP, r, o) },
                                    h = [n, a, d];
                                return (s && 'ru' === i && h.push(l), h.push(_), h);
                            })({ formatMessage: s, isWebApplication: r, language: o, tld: i, userRegion: n }),
                            disclaimer: (0, _.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => s({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => s({ id: 'footer.explicit-content' }),
                                userRegion: n,
                            }),
                            copyrights: d({ formatMessage: s, language: o, tld: i, year: l }),
                        };
                    })({
                        checkExperiment: (e, t) => i.checkExperiment(e, t),
                        formatMessage: j,
                        isWebApplication: l.$3,
                        tld: h.tld,
                        language: v,
                        userRegion: x.account.data.userSessionRegionIso,
                        year: m(f),
                    });
                return (0, r.jsx)(N, { className: (0, o.$)({ [y().root_withOffsetForDeeplink]: b }, s), data: k });
            });
        },
        98939: (e, t, s) => {
            'use strict';
            s.d(t, { dZ: () => p, Nh: () => g, xW: () => u });
            var r = s(9519),
                o = s(98331),
                i = s(95958),
                n = s(33580),
                l = s(16992),
                a = s(69629);
            function c(e, t, s) {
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
                })(s);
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
                let s = {},
                    r = e instanceof Headers ? e.entries() : Object.entries((0, n.u4)(e) ? e : {}),
                    o = 'request' === t ? i.VT : i.J9;
                for (let [e, t] of r) {
                    let r = e.toLowerCase(),
                        i = u.includes('request.headers.'.concat(r)) || u.includes('response.headers.'.concat(r)) ? 'SECRET' : t;
                    c(s, ''.concat(o, '.').concat(r), i);
                }
                return s;
            }
            function _(e) {
                return (0, n.u4)(e) ? e : {};
            }
            function h(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function m(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class p {
                logError(e, t, s, r) {
                    var o, i, n;
                    let l = _(s.cause),
                        a = _(l.request),
                        c = _(l.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (o = a.method) ? o : c.method,
                            url: h(a.url) || h(a.requestUrl) || h(c.url),
                            headers: null != (i = a.headers) ? i : c.headers,
                            body: 'function' == typeof a.json ? void 0 : null != (n = a.json) ? n : c.json,
                        },
                        response: void 0 === l.response ? void 0 : _(l.response),
                        error: s,
                        retryCount: r,
                    });
                }
                log(e) {
                    var t, s;
                    let { level: r, status: n, request: a, error: u } = e,
                        p = h(a.url),
                        g = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(p),
                        x = (function (e, t, s) {
                            let { request: r, response: o, retryCount: n } = e,
                                l = {};
                            if (
                                (c(l, i.uU, r.method),
                                c(l, i.U_, t),
                                c(l, i.NU, (null == s ? void 0 : s.search) ? s.search.slice(1) : void 0),
                                c(l, 'http.request.body', r.body),
                                c(l, 'http.request.retries', n),
                                Object.assign(l, d(r.headers, 'request')),
                                o)
                            ) {
                                let e = _(o.timings);
                                (c(l, i.z9, m(o)), c(l, i.n4, _(e.phases).total), Object.assign(l, d(o.headers, 'response')));
                            }
                            return l;
                        })(e, p, g),
                        y = 'string' == typeof a.method && a.method ? a.method : 'unknown',
                        f = (0, o.n)({
                            component: 'Resource',
                            status: n,
                            method: y,
                            host: null != (t = null == g ? void 0 : g.origin) ? t : 'unknown',
                            path: null != (s = null == g ? void 0 : g.pathname) ? s : 'unknown',
                        });
                    if (!u) return void this.logger[r](f, x);
                    let [j, b] = (0, l.$)(f, u),
                        v = { ...x, ...b };
                    (c(v, 'exception.data', u.data), this.logger[r](j, v));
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
                            let t = _(e),
                                s = m(t);
                            if (void 0 !== s && s >= 200 && s <= 299) {
                                let s = _(t.request);
                                this.log({ level: 'info', status: 'end', request: { method: s.method, url: e.url, headers: s.headers, body: s.body }, response: t });
                            }
                            return e;
                        }),
                        (0, r._)(this, 'beforeErrorHook', (e) => (this.logError('fail', 'error', e), e)),
                        (this.logger = e));
                }
            }
            let g = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
        99839: (e, t, s) => {
            'use strict';
            s.d(t, { m: () => r });
            let r = () => ({ year: 'numeric' });
        },
        99890: (e, t, s) => {
            'use strict';
            s.d(t, { C8: () => i, UC: () => n, dM: () => l, uV: () => a });
            var r = s(89916),
                o = s(98939);
            let i = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                n = (e) => (e.uid ? 'authorized' : 'no-uid'),
                l = (e) => {
                    if (!(e instanceof r.m5) || !(0, o.Nh)(e.cause)) return 'unexpected';
                    let t = ((e) => {
                        if (!(0, o.Nh)(e.cause)) return;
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
                4262, 3089, 3418, 692, 1191, 3776, 8767, 2513, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 1924, 2837, 5642, 5200, 1424,
                3317, 5847, 2591, 3291, 79, 763, 2670, 7358,
            ],
            () => e((e.s = 94160)),
        ),
            (_N_E = e.O()));
    },
]);

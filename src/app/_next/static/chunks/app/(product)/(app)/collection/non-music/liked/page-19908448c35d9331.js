(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7079],
    {
        2622: (e, t, r) => {
            'use strict';
            r.d(t, { CollectionNonMusicLikedPage: () => T });
            var s = r(88800),
                o = r(65724),
                n = r(84961),
                i = r(53548),
                l = r(50987),
                a = r(74648),
                c = r(80822),
                u = r(94394),
                d = r(37848),
                _ = r(31266),
                h = r(17392),
                m = r(97674),
                p = r(14847),
                g = r(10079),
                x = r(69630),
                y = r(64284),
                k = r(98427),
                v = r(46422),
                N = r(44230),
                f = r(37670),
                j = r(72288),
                S = r(98904),
                E = r(60266),
                b = r(93317),
                C = r(37770),
                A = r(79418),
                L = r(54378),
                P = r(95618),
                R = r.n(P);
            let T = (0, n.PA)(() => {
                var e, t, r, n, P;
                let {
                        user: T,
                        collection: { nonMusicLiked: O },
                        settings: { isMobile: I },
                        library: M,
                    } = (0, j.g)(),
                    { formatMessage: w } = (0, l.A)(),
                    { contentScrollRef: D, setContentScrollRef: W } = (0, N.g)(),
                    Y = (0, v.W)();
                (0, f.J)(O.isResolved);
                let F = (0, i.useCallback)(
                    (e) => {
                        T.account.data.uid && O.getData({ userId: T.account.data.uid, metaType: 'podcast', page: e, pageSize: 20 });
                    },
                    [O, T.account.data.uid],
                );
                if (O.isRejected) return (0, s.jsx)(p.SomethingWentWrong, {});
                (0, i.useEffect)(
                    () => () => {
                        O.reset();
                    },
                    [O],
                );
                let U = (0, i.useMemo)(() => ({ Footer: () => (0, s.jsx)(E.A, { children: (0, s.jsx)(S.w, { className: R().footer }) }) }), []);
                if (T.account.data.uid && O.isNeededToLoad) {
                    let e = [O.getData({ userId: T.account.data.uid, metaType: 'podcast', pageSize: 20 }), M.getData()];
                    (0, i.use)(Promise.allSettled(e));
                }
                return (0, s.jsx)(d.a, {
                    shouldTrackIncomingDeeplink: !0,
                    pageId: c.AppScreen.OwnPodcasts,
                    pageIdForFrom: k.b.OWN_PODCASTS,
                    children: (0, s.jsx)(x.h, {
                        scrollElement: D,
                        outerTitle: w({ id: 'page.delayed-non-music' }),
                        children: (0, s.jsxs)('div', {
                            className: R().root,
                            'data-test-id': h.Xk.collection.COLLECTION_NON_MUSIC_LIKED_PAGE,
                            children: [
                                (0, s.jsx)(b.Y, {
                                    variant: b.V.TEXT,
                                    withForwardControl: !1,
                                    withBackwardControl: Y.canBack,
                                    children: (0, s.jsx)(m.t, {
                                        variant: 'h2',
                                        weight: 'bold',
                                        size: 'xl',
                                        lineClamp: 1,
                                        children: (0, s.jsx)(a.A, { id: 'page.delayed-non-music' }),
                                    }),
                                }),
                                O.isEmptyItems && !O.isRejected && (0, s.jsx)(L.M, { className: R().emptyBlock }),
                                (0, s.jsx)(_.F, {
                                    blockId: y.U.ALBUMS,
                                    blockType: y.U.ALBUMS,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: null != (r = null == (e = O.pager) ? void 0 : e.total) ? r : 0,
                                    children: (0, s.jsx)(A.$, {
                                        className: (0, o.$)(R().scrollContainer, R().important),
                                        listClassName: R().content,
                                        itemClassName: R().item,
                                        customComponents: U,
                                        itemContentCallback: (e) => {
                                            var t;
                                            let r = null == (t = O.items) ? void 0 : t[e],
                                                o = w({ id: 'loading-messages.entity-is-loading' }, { entityName: w({ id: 'entity-names.podcast' }) });
                                            return r
                                                ? (0, s.jsx)(
                                                      u.B,
                                                      {
                                                          objectType: r.mainObjectType,
                                                          objectId: String(r.id),
                                                          objectPosX: 1,
                                                          objectPosY: e + 1,
                                                          children: (0, s.jsx)(g.a, {
                                                              playbackBlockId: '',
                                                              album: r,
                                                              contentLinesCount: 3,
                                                              withLikesCount: !0,
                                                              withAddition: !1,
                                                          }),
                                                      },
                                                      r.id,
                                                  )
                                                : (0, s.jsx)(C.V, { 'aria-label': o });
                                        },
                                        totalCount: null != (n = null == (t = O.pager) ? void 0 : t.total) ? n : 0,
                                        onGetDataByPage: F,
                                        pageSize: 20,
                                        totalRequests: null != (P = O.requestsCount) ? P : 0,
                                        handleRef: W,
                                        context: { listAriaLabel: w({ id: 'collection.liked-non-music-list' }) },
                                        isMobileLayout: I,
                                        useWindowScroll: I,
                                    }),
                                }),
                            ],
                        }),
                    }),
                });
            });
        },
        3150: (e, t, r) => {
            'use strict';
            r.d(t, { j: () => s });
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
        4370: (e, t, r) => {
            'use strict';
            r.d(t, { Z: () => o });
            var s = r(67174);
            let o = {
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
        7628: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => h });
            var s = r(88800),
                o = r(74648),
                n = r(58390),
                i = r(17392),
                l = r(18755),
                a = r(31006),
                c = r(24767),
                u = r(99890),
                d = r(4086),
                _ = r(41928);
            let h = (e) => {
                let { size: t = 'm', variant: r = 'default', color: h = 'primary', withRipple: m = !0, buttonText: p, isBlock: g, key: x, className: y } = e,
                    k = (0, n.useRouter)(),
                    v = (0, _.N)().get(d.QG),
                    N = (0, l.c)(() => {
                        v.authorizationUrl && ((0, u.uV)({ stage: 'attempt-start', trigger: 'user' }), k.push(v.authorizationUrl));
                    });
                return (0, s.jsx)(
                    a.t,
                    {
                        onClick: N,
                        className: y,
                        isBlock: g,
                        color: h,
                        variant: r,
                        size: t,
                        radius: 'xxxl',
                        withRipple: m,
                        'data-test-id': i.S7.UNAUTHORIZED_BUTTON,
                        children: p || (0, s.jsx)(c.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, s.jsx)(o.A, { id: 'authorization.enter-button' }) }),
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
        14847: (e, t, r) => {
            'use strict';
            r.d(t, { SomethingWentWrong: () => P });
            var s = r(88800),
                o = r(65724),
                n = r(84961),
                i = r(53548),
                l = r(74648);
            r(30282);
            var a = r(80822),
                c = r(78126),
                u = r(17533),
                d = r(37848),
                _ = r(31006),
                h = r(19696),
                m = r(97674),
                p = r(24767),
                g = r(44230),
                x = r(4370),
                y = r(72288),
                k = r(97956),
                v = r(16689),
                N = r(74402),
                f = r(78940);
            let j = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var S = r(96856),
                E = r.n(S);
            let b = (0, n.PA)((e) => {
                let { className: t, withBackwardControl: r = !0, onBack: n } = e,
                    { slam: i } = (0, y.g)(),
                    { contentRef: a } = (0, g.g)(),
                    c = (0, f.Z)(x.Z.mymusicDownloadsTracks.href);
                return (0, s.jsxs)('div', {
                    className: (0, o.$)(E().root, t),
                    children: [
                        r &&
                            (0, s.jsx)(v.L, {
                                withBackwardFallback: '/',
                                className: (0, o.$)(E().navigation, { [E().navigation_desktop]: !a }),
                                withForwardControl: !1,
                                onBackwardClick: n,
                            }),
                        (0, s.jsxs)('div', {
                            className: (0, o.$)(E().content, { [E().content_shrink]: !r }),
                            children: [
                                (0, s.jsx)(N._, { className: E().image, src: j.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, s.jsxs)('div', {
                                    className: E().message,
                                    children: [
                                        (0, s.jsx)(m.t, {
                                            className: E().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, s.jsx)(l.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, s.jsx)(p.t, {
                                            className: E().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, s.jsx)(l.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                i.hasDownloadedTracks &&
                                    (0, s.jsx)(_.t, {
                                        className: E().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, s.jsx)(p.t, {
                                            className: E().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, s.jsx)(l.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var C = r(9184),
                A = r.n(C);
            let L = (0, n.PA)((e) => {
                    let { className: t, withBackwardControl: r = !0, onBack: n } = e,
                        d = (0, i.useContext)(y.P),
                        { contentRef: N } = (0, g.g)(),
                        f = null == d ? void 0 : d.experiments.checkExperiment(k.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let j = (0, u.I)(),
                        S = (0, i.useCallback)(() => {
                            (j({
                                actionType: a.ActionType.Refresh,
                                userInteractionType: a.UserInteractionType.Tap,
                                entityType: a.EntityTypes.Error,
                                entityId: a.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = x.Z.main.href));
                        }, [j]);
                    return f
                        ? (0, s.jsx)(b, { className: t, withBackwardControl: r, onBack: n })
                        : (0, s.jsxs)('div', {
                              className: (0, o.$)(A().root, t),
                              children: [
                                  r &&
                                      (0, s.jsx)(v.L, {
                                          withBackwardFallback: '/',
                                          className: (0, o.$)(A().navigation, { [A().navigation_desktop]: !N }),
                                          withForwardControl: !1,
                                          onBackwardClick: n,
                                      }),
                                  (0, s.jsxs)('div', {
                                      className: (0, o.$)(A().content, { [A().content_shrink]: !r }),
                                      children: [
                                          (0, s.jsx)(h.t, { className: A().icon, variant: 'attention', size: 'xxl' }),
                                          (0, s.jsx)(m.t, {
                                              className: (0, o.$)(A().title, A().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, s.jsx)(l.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, s.jsxs)(p.t, {
                                              className: (0, o.$)(A().text, A().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, s.jsx)(l.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, s.jsx)(_.t, {
                                              onClick: S,
                                              className: A().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, s.jsxs)(p.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, s.jsx)(l.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                P = (e) =>
                    (0, s.jsx)(d.a, {
                        pageId: a.AppScreen.ErrorScreen,
                        pageStyle: a.PageStyles.Fullscreen,
                        pagePlacement: a.PagePlacements.Fullscreen,
                        mainObjectType: a.DomainObjectType.NonApplicable,
                        mainObjectId: a.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, s.jsx)(L, { ...e }),
                    });
            P.displayName = 'SomethingWentWrong';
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
        22316: (e, t, r) => {
            (Promise.resolve().then(r.bind(r, 57328)), Promise.resolve().then(r.bind(r, 2622)));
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
        51072: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => n });
            var s = r(4182),
                o = r(3150);
            let n = (e, t, r) => {
                switch (e) {
                    case o.j.YANDEX:
                        if (t === s.r.RU || t === s.r.KZ || t === s.r.KG) return 'https://ya.ru';
                        return;
                    case o.j.YANDEX_PROJECTS:
                        if (t === s.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(r);
                    case o.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(r);
                    case o.j.COPYRIGHT_HOLDER:
                        if (t === s.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(r);
                    case o.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(r);
                    case o.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case o.j.HELP:
                        if (t === s.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(r);
                    case o.j.PRIVACY_POLICY:
                        if (t === s.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(r);
                    case o.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === s.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case o.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === s.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case o.j.PAYWALL_CASHBACK_TERMS:
                        if (t === s.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case o.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case o.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(t, '/support/plus');
                }
            };
        },
        54378: (e, t, r) => {
            'use strict';
            r.d(t, { M: () => u });
            var s = r(88800),
                o = r(65724),
                n = r(74648),
                i = r(19696),
                l = r(97674),
                a = r(78212),
                c = r.n(a);
            let u = (e) => {
                let { className: t } = e;
                return (0, s.jsxs)('div', {
                    className: (0, o.$)(c().emptyContent, t),
                    children: [
                        (0, s.jsx)(i.t, { className: c().emptyContentIcon, size: 'l', variant: 'album' }),
                        (0, s.jsx)(l.t, {
                            className: c().emptyContentTitle,
                            variant: 'h3',
                            size: 'xs',
                            children: (0, s.jsx)(n.A, { id: 'error-messages.empty-collection-podcasts-and-books' }),
                        }),
                    ],
                });
            };
        },
        57328: (e, t, r) => {
            'use strict';
            r.d(t, { WithAuth: () => x });
            var s = r(88800),
                o = r(84961),
                n = r(58390),
                i = r(65724),
                l = r(74648),
                a = r(17392),
                c = r(97674),
                u = r(24767),
                d = r(7628),
                _ = r(42674),
                h = r.n(_);
            let m = (0, o.PA)(() =>
                (0, s.jsxs)('div', {
                    className: h().root,
                    'data-test-id': a.e8.login.LOGIN_WIDGET,
                    children: [
                        (0, s.jsx)(c.t, {
                            className: (0, i.$)(h().title, h().important),
                            variant: 'h3',
                            size: 'xs',
                            'data-test-id': a.e8.login.LOGIN_TITLE,
                            children: (0, s.jsx)(l.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, s.jsx)(u.t, {
                            className: (0, i.$)(h().text, h().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            'data-test-id': a.e8.login.LOGIN_TEXT,
                            children: (0, s.jsx)(l.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, s.jsx)(d.H, { size: 'l', className: h().button }),
                    ],
                }),
            );
            var p = r(4370),
                g = r(72288);
            let x = (0, o.PA)((e) => {
                let { children: t, withRedirectToMainPage: r } = e,
                    { user: o } = (0, g.g)();
                return o.isAuthorized ? t : (r && (0, n.redirect)(p.Z.main.href), (0, s.jsx)(m, {}));
            });
        },
        60266: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => i });
            var s = r(88800);
            r(30282);
            var o = r(11006),
                n = r.n(o);
            let i = (e) => {
                let { children: t } = e;
                return (0, s.jsx)('footer', { className: n().empty });
            };
        },
        62293: (e, t, r) => {
            'use strict';
            r.d(t, { v: () => o });
            var s = r(97956);
            let o = (e) => {
                let { checkExperiment: t, getDisclaimerContent: r, getExplicitContent: o, userRegion: n } = e;
                return 'ru' === n && t(s.z.WebNextFooterDisclaimer, 'on') ? r() : o();
            };
        },
        78212: (e) => {
            e.exports = {
                emptyContent: 'CollectionNonMusicEmpty_emptyContent__Km4Xo',
                emptyContentIcon: 'CollectionNonMusicEmpty_emptyContentIcon__ZHVte',
                emptyContentTitle: 'CollectionNonMusicEmpty_emptyContentTitle__PJIFd',
            };
        },
        79418: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => g });
            var s = r(88800),
                o = r(65724),
                n = r(61013),
                i = r(53548);
            let l = (e) => {
                    let { style: t, forwardRef: r, context: o, ...n } = e,
                        i = (null == o ? void 0 : o.listAriaLabel) || void 0,
                        l = (null == o ? void 0 : o.listRole) || 'region';
                    return (0, s.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: l, 'aria-label': i, style: { ...t }, ref: r, ...n });
                },
                a = (0, i.forwardRef)((e, t) => (0, s.jsx)(l, { forwardRef: t, ...e }));
            var c = r(16434),
                u = r.n(c);
            let d = (e) => {
                    let { style: t, forwardRef: r, withFooter: n, withHeader: i, withForceScroll: l, ...a } = e;
                    return (0, s.jsx)('div', {
                        className: (0, o.$)(u().scroller, { [u().scroller_withFooter]: n, [u().scroller_withHeader]: i, [u().scroller_withForceScroll]: l }),
                        style: { ...t },
                        ref: r,
                        ...a,
                        tabIndex: -1,
                    });
                },
                _ = (0, i.forwardRef)((e, t) => (0, s.jsx)(d, { forwardRef: t, ...e }));
            var h = r(11689),
                m = r(75151);
            let p = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: r,
                            onRangeHandler: o,
                            debounceDurationInMs: n = 100,
                            totalCount: l = 0,
                            shouldTriggerRangeChangedOn: a = [],
                            endReached: c,
                            virtuosoRef: u,
                            ...d
                        } = e,
                        [_, p] = (0, i.useState)(null),
                        g = (0, i.useMemo)(
                            () =>
                                (0, h.A)((e) => {
                                    if ((null == o || o(e), a.length > 0 && p(e), t && r)) {
                                        let s = Math.floor(e.endIndex / t) + 1,
                                            o = Math.floor(e.startIndex / t);
                                        for (let e = o; e < s; e++) r(e);
                                    }
                                }, n),
                            [n, o, t, r, a],
                        );
                    (0, i.useEffect)(() => {
                        a.length > 0 && _ && g(_);
                    }, a);
                    let x = (0, i.useMemo)(() => {
                        if (c)
                            return (0, h.A)((e) => {
                                c(e);
                            }, n);
                    }, [c, n]);
                    return (0, s.jsx)(m.sN, { ref: u, rangeChanged: g, totalCount: l, endReached: x, ...d });
                },
                g = (e) => {
                    let {
                            className: t,
                            customComponents: r,
                            onGetDataByPage: l,
                            onGetDataByRange: c,
                            itemClassName: d,
                            itemContentCallback: h,
                            listClassName: m,
                            overscan: g = 700,
                            pageSize: x = 20,
                            totalCount: y,
                            totalRequests: k,
                            debounceDurationInMs: v,
                            initialItemCount: N,
                            minInitialItemCount: f = 20,
                            handleRef: j,
                            alwaysShowScrollbar: S = !1,
                            testId: E,
                            isMobileLayout: b = !1,
                            shouldTriggerRangeChangedOn: C,
                            ...A
                        } = e,
                        [L, P] = (0, i.useState)(!1),
                        R = (0, i.useMemo)(
                            () =>
                                (0, n.A)((e) => {
                                    P(e);
                                }, 100),
                            [],
                        ),
                        T = (0, i.useMemo)(() => {
                            var e, t;
                            return b
                                ? {
                                      Scroller: _,
                                      List: null != (e = null == r ? void 0 : r.List) ? e : a,
                                      Item: null == r ? void 0 : r.Item,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: _,
                                      List: null != (t = null == r ? void 0 : r.List) ? t : a,
                                      Item: null == r ? void 0 : r.Item,
                                      Header: null == r ? void 0 : r.Header,
                                      Footer: null == r ? void 0 : r.Footer,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  };
                        }, [r, k, b]),
                        O = N ? Math.min(N, f) : void 0;
                    return (0, s.jsxs)('div', {
                        className: (0, o.$)(u().root, { [u().root_scrolling]: L || S, [u().root_notScrolling]: !L && !S }, t),
                        'data-test-id': E,
                        children: [
                            b && (null == r ? void 0 : r.Header) && r.Header(),
                            (0, s.jsx)(p, {
                                overscan: g,
                                components: T,
                                listClassName: m,
                                itemClassName: d,
                                isScrolling: R,
                                itemContent: h,
                                scrollerRef: j,
                                totalCount: y,
                                pageSize: x,
                                onPageHandler: l,
                                onRangeHandler: c,
                                debounceDurationInMs: v,
                                initialItemCount: O,
                                shouldTriggerRangeChangedOn: C,
                                ...A,
                            }),
                            b && (null == r ? void 0 : r.Footer) && r.Footer(),
                        ],
                    });
                };
        },
        94144: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => o, P: () => n });
            var s = r(53548);
            let o = (0, s.createContext)(null),
                n = () => (0, s.useContext)(o);
        },
        95618: (e) => {
            e.exports = {
                root: 'CollectionNonMusicLikedPage_root__0e_hz',
                scrollContainer: 'CollectionNonMusicLikedPage_scrollContainer__OthtN',
                important: 'CollectionNonMusicLikedPage_important__MNJX3',
                footer: 'CollectionNonMusicLikedPage_footer__F_mtD',
                item: 'CollectionNonMusicLikedPage_item__Rb0yS',
                emptyBlock: 'CollectionNonMusicLikedPage_emptyBlock__WAdri',
                content: 'CollectionNonMusicLikedPage_content__9WDX5',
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
        98904: (e, t, r) => {
            'use strict';
            r.d(t, { w: () => E });
            var s = r(88800),
                o = r(65724),
                n = r(84961),
                i = r(50987),
                l = r(30282),
                a = r(94144),
                c = r(51072),
                u = r(3150);
            let d = (e) => {
                let { formatMessage: t, language: r, tld: s, year: o } = e;
                return {
                    year: o,
                    yandexMusic: { id: u.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(u.j.YANDEX, s, r) },
                    yandexProjects: { id: u.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(u.j.YANDEX_PROJECTS, s, r) },
                };
            };
            var _ = r(62293),
                h = r(99839);
            let m = (e) => e(new Date(), (0, h.m)());
            var p = r(51611),
                g = r(72288),
                x = r(11006),
                y = r.n(x),
                k = r(17392),
                v = r(24767),
                N = r(91292);
            let f = (e) => {
                    let { className: t, data: r } = e;
                    return (0, s.jsxs)('div', {
                        className: (0, o.$)(y().copyrights, t),
                        'data-test-id': k.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, s.jsxs)(v.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: y().text,
                                children: [
                                    '\xa9 ',
                                    r.year,
                                    ' \xa0',
                                    (0, s.jsx)(N.N, {
                                        target: '_blank',
                                        href: r.yandexMusic.url,
                                        className: (0, o.$)(y().copyrightLink, y().yandexMusicLink),
                                        'data-test-id': k.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: r.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, s.jsx)(v.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, s.jsx)(N.N, {
                                target: '_blank',
                                href: r.yandexProjects.url,
                                className: y().copyrightLink,
                                'data-test-id': k.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: r.yandexProjects.title,
                            }),
                        ],
                    });
                },
                j = (e) => {
                    let { disclaimer: t, links: r } = e;
                    return (0, s.jsxs)('div', {
                        className: y().links,
                        children: [
                            (0, s.jsx)('ol', {
                                className: y().list,
                                'data-test-id': k.S7.FOOTER_LINKS_LIST,
                                children: r.map((e) => {
                                    let { id: t, title: r, url: o } = e;
                                    return (0, s.jsx)(
                                        'li',
                                        {
                                            className: y().item,
                                            children: (0, s.jsx)(N.N, { target: '_blank', href: o, className: y().link, 'data-test-id': k.S7.FOOTER_LINK, children: r }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, s.jsx)(v.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: y().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': k.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                S = (e) => {
                    let { className: t, data: r } = e;
                    return (0, s.jsxs)('footer', {
                        className: (0, o.$)(y().root, y().important, t),
                        'data-test-id': k.S7.FOOTER,
                        children: [(0, s.jsx)(j, { links: r.links, disclaimer: r.disclaimer }), (0, s.jsx)(f, { data: r.copyrights })],
                    });
                };
            (0, n.PA)((e) => {
                let { className: t } = e,
                    { location: r } = (0, g.g)(),
                    { formatDate: o, formatMessage: n } = (0, i.A)(),
                    { language: l } = (0, p.h)(),
                    a = d({ formatMessage: n, language: l, tld: r.tld, year: m(o) });
                return (0, s.jsx)(f, { className: t, data: a });
            });
            let E = (0, n.PA)((e) => {
                var t;
                let { className: r } = e,
                    { experiments: n, location: h, user: x } = (0, g.g)(),
                    { formatDate: k, formatMessage: v } = (0, i.A)(),
                    { isEnabled: N } = null != (t = (0, a.P)()) ? t : {},
                    { language: f } = (0, p.h)(),
                    j = ((e) => {
                        let { checkExperiment: t, formatMessage: r, isWebApplication: s, language: o, tld: n, userRegion: i, year: l } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: r, tld: s, language: o, userRegion: n } = e,
                                    i = { id: u.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(u.j.COPYRIGHT_HOLDER, s, o) },
                                    l = { id: u.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(u.j.PRIVACY_POLICY, s, o) },
                                    a = { id: u.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(u.j.AGREEMENT, s, o) },
                                    d = {
                                        id: u.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(u.j.RECOMMENDATION_RULES, s, o),
                                    },
                                    _ = { id: u.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(u.j.HELP, s, o) },
                                    h = [i, a, d];
                                return (r && 'ru' === n && h.push(l), h.push(_), h);
                            })({ formatMessage: r, isWebApplication: s, language: o, tld: n, userRegion: i }),
                            disclaimer: (0, _.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => r({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => r({ id: 'footer.explicit-content' }),
                                userRegion: i,
                            }),
                            copyrights: d({ formatMessage: r, language: o, tld: n, year: l }),
                        };
                    })({
                        checkExperiment: (e, t) => n.checkExperiment(e, t),
                        formatMessage: v,
                        isWebApplication: l.$3,
                        tld: h.tld,
                        language: f,
                        userRegion: x.account.data.userSessionRegionIso,
                        year: m(k),
                    });
                return (0, s.jsx)(S, { className: (0, o.$)({ [y().root_withOffsetForDeeplink]: N }, r), data: j });
            });
        },
        98939: (e, t, r) => {
            'use strict';
            r.d(t, { dZ: () => p, Nh: () => g, xW: () => u });
            var s = r(9519),
                o = r(98331),
                n = r(95958),
                i = r(33580),
                l = r(16992),
                a = r(69629);
            function c(e, t, r) {
                let s = (function (e) {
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
                })(r);
                void 0 !== s && (e[t] = s);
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
                let r = {},
                    s = e instanceof Headers ? e.entries() : Object.entries((0, i.u4)(e) ? e : {}),
                    o = 'request' === t ? n.VT : n.J9;
                for (let [e, t] of s) {
                    let s = e.toLowerCase(),
                        n = u.includes('request.headers.'.concat(s)) || u.includes('response.headers.'.concat(s)) ? 'SECRET' : t;
                    c(r, ''.concat(o, '.').concat(s), n);
                }
                return r;
            }
            function _(e) {
                return (0, i.u4)(e) ? e : {};
            }
            function h(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function m(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class p {
                logError(e, t, r, s) {
                    var o, n, i;
                    let l = _(r.cause),
                        a = _(l.request),
                        c = _(l.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (o = a.method) ? o : c.method,
                            url: h(a.url) || h(a.requestUrl) || h(c.url),
                            headers: null != (n = a.headers) ? n : c.headers,
                            body: 'function' == typeof a.json ? void 0 : null != (i = a.json) ? i : c.json,
                        },
                        response: void 0 === l.response ? void 0 : _(l.response),
                        error: r,
                        retryCount: s,
                    });
                }
                log(e) {
                    var t, r;
                    let { level: s, status: i, request: a, error: u } = e,
                        p = h(a.url),
                        g = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(p),
                        x = (function (e, t, r) {
                            let { request: s, response: o, retryCount: i } = e,
                                l = {};
                            if (
                                (c(l, n.uU, s.method),
                                c(l, n.U_, t),
                                c(l, n.NU, (null == r ? void 0 : r.search) ? r.search.slice(1) : void 0),
                                c(l, 'http.request.body', s.body),
                                c(l, 'http.request.retries', i),
                                Object.assign(l, d(s.headers, 'request')),
                                o)
                            ) {
                                let e = _(o.timings);
                                (c(l, n.z9, m(o)), c(l, n.n4, _(e.phases).total), Object.assign(l, d(o.headers, 'response')));
                            }
                            return l;
                        })(e, p, g),
                        y = 'string' == typeof a.method && a.method ? a.method : 'unknown',
                        k = (0, o.n)({
                            component: 'Resource',
                            status: i,
                            method: y,
                            host: null != (t = null == g ? void 0 : g.origin) ? t : 'unknown',
                            path: null != (r = null == g ? void 0 : g.pathname) ? r : 'unknown',
                        });
                    if (!u) return void this.logger[s](k, x);
                    let [v, N] = (0, l.$)(k, u),
                        f = { ...x, ...N };
                    (c(f, 'exception.data', u.data), this.logger[s](v, f));
                }
                constructor(e) {
                    ((0, s._)(this, 'logger', void 0),
                        (0, s._)(this, 'beforeRequestHook', (e) => {
                            this.log({ level: 'info', status: 'start', request: { method: e.method, url: e.url || e.requestUrl, headers: e.headers, body: e.json } });
                        }),
                        (0, s._)(this, 'beforeRetryHook', (e, t) => {
                            this.logError('retry', 'warn', e, t);
                        }),
                        (0, s._)(this, 'afterResponseHook', (e) => {
                            let t = _(e),
                                r = m(t);
                            if (void 0 !== r && r >= 200 && r <= 299) {
                                let r = _(t.request);
                                this.log({ level: 'info', status: 'end', request: { method: r.method, url: e.url, headers: r.headers, body: r.body }, response: t });
                            }
                            return e;
                        }),
                        (0, s._)(this, 'beforeErrorHook', (e) => (this.logError('fail', 'error', e), e)),
                        (this.logger = e));
                }
            }
            let g = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
        99839: (e, t, r) => {
            'use strict';
            r.d(t, { m: () => s });
            let s = () => ({ year: 'numeric' });
        },
        99890: (e, t, r) => {
            'use strict';
            r.d(t, { C8: () => n, UC: () => i, dM: () => l, uV: () => a });
            var s = r(89916),
                o = r(98939);
            let n = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                i = (e) => (e.uid ? 'authorized' : 'no-uid'),
                l = (e) => {
                    if (!(e instanceof s.m5) || !(0, o.Nh)(e.cause)) return 'unexpected';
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
                4262, 3089, 3418, 692, 1191, 3776, 7599, 4475, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 1924, 2837, 4488, 5200, 1424,
                3317, 5847, 2591, 3291, 79, 763, 2670, 7358,
            ],
            () => e((e.s = 22316)),
        ),
            (_N_E = e.O()));
    },
]);

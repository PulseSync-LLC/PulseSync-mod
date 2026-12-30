(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9304, 9846],
    {
        324: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => a });
            var n = i(28166);
            function a(e) {
                return {
                    ios: { app_name: e.appName, app_store_id: '520797969', url: ''.concat(n.Lz, '/').concat(e.additional.url) },
                    web: { url: e.additional.fullUrl },
                };
            }
        },
        892: (e, t, i) => {
            'use strict';
            (i.r(t), i.d(t, { default: () => $ }));
            var n = i(88800),
                a = i(58390),
                r = i(84961),
                s = i(53548),
                l = i(50987),
                o = i(74648),
                c = i(80822),
                d = i(94394),
                u = i(37848),
                m = i(31266),
                p = i(17392),
                _ = i(72113),
                g = i(97674),
                h = i(14847),
                f = i(21256),
                x = i(69630),
                v = i(91959),
                A = i(64284),
                y = i(98427),
                b = i(46422),
                T = i(44230),
                E = i(37670),
                N = i(72288),
                S = i(19998),
                k = i(98904),
                L = i(60266),
                I = i(93317),
                j = i(1698),
                C = i(81685),
                O = i(30144),
                R = i(324),
                P = i(53073),
                D = i(83418),
                M = i(46511),
                w = i(57297),
                B = i(2218),
                U = i(77863),
                W = i(45383),
                z = i(98774);
            async function Y(e, t) {
                var i, n, a;
                if (!e) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {}, other: {} };
                let r = await (0, M.W)(t.locale),
                    s = r({ id: 'metadata.artist-similar-title' }, { artistName: e.artist.name }),
                    l = r({ id: 'metadata.artist-similar-description' }, { artistName: e.artist.name });
                return {
                    robots: (0, z.G)(e.artist),
                    title: s,
                    description: l,
                    openGraph: (0, w.i)({
                        ogTitle: s,
                        ogDescription: l,
                        ogType: 'website',
                        fullUrl: null != (i = t.fullUrl) ? i : '',
                        locale: t.locale,
                        customImage: (0, D.v)({ host: t.host }),
                        siteName: r({ id: 'metadata.yandex-music' }),
                    }),
                    twitter: (0, B.H)({ cardType: U.W.SUMMARY_LARGE_IMAGE, title: s, description: l }),
                    facebook: (0, P.k)(),
                    appLinks: (0, R.X)({
                        additional: { ...t, url: null != (n = t.url) ? n : '', fullUrl: null != (a = t.fullUrl) ? a : '', host: t.host },
                        appName: r({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, W.S)('/artist/:artistId/similar', t.tld, { params: { artistId: e.artist.id } }),
                };
            }
            var F = i(27342),
                G = i(63512),
                K = i(50385),
                H = i.n(K);
            let X = (0, r.PA)((e) => {
                var t, i, r, R, P, D;
                let { artistId: M, preloadedArtist: w, preloadedSimilarArtists: B } = e,
                    { artist: U } = (0, N.g)(),
                    { formatMessage: W } = (0, l.A)(),
                    { contentScrollRef: z, setContentScrollRef: K } = (0, T.g)(),
                    X = (0, b.W)(),
                    V = (0, v.S)({ artist: null == (t = U.meta) ? void 0 : t.artist, shouldHistoryBack: !0 });
                ((0, G.G)(M),
                    (0, s.useEffect)(() => {
                        var e;
                        (null == (e = U.meta) ? void 0 : e.artist.isUnsafeLegal) && V();
                    }, [null == (i = U.meta) ? void 0 : i.artist.isUnsafeLegal, V]),
                    (0, F._)(U, M),
                    (0, s.useEffect)(
                        () => () => {
                            U.similarArtistsSubPage.reset();
                        },
                        [U],
                    ),
                    U.similarArtistsSubPage.isNotFound && (0, a.notFound)(),
                    (0, E.J)(U.similarArtistsSubPage.isResolved));
                let $ = (0, s.useMemo)(() => {
                        if (U.similarArtistsSubPage.isResolved) {
                            var e;
                            return null == (e = U.similarArtistsSubPage.similarArtists)
                                ? void 0
                                : e.map((e, t) =>
                                      (0, n.jsx)(
                                          d.B,
                                          {
                                              objectType: c.DomainObjectType.Artist,
                                              objectId: e.id,
                                              objectPosX: 1,
                                              objectPosY: t + 1,
                                              children: (0, n.jsx)(f.a, { className: H().item, artist: e, contentLinesCount: 3 }),
                                          },
                                          e.id,
                                      ),
                                  );
                        }
                        let t = W({ id: 'loading-messages.entity-is-loading' }, { entityName: W({ id: 'entity-names.similar-artists' }) });
                        return (0, n.jsx)(j.e, { isActive: !0, itemClassName: H().item, round: !0, centered: !0, 'aria-label': t });
                    }, [
                        U.similarArtistsSubPage.loadingState,
                        U.similarArtistsSubPage.similarArtists,
                        W,
                        null == (r = U.similarArtistsSubPage.similarArtists) ? void 0 : r.length,
                    ]),
                    Z = [];
                return (U.similarArtistsSubPage.isNeededToLoad && Z.push(U.similarArtistsSubPage.getData({ artistId: M, preloadedSimilarArtists: B })),
                U.infoLoadingState.isNeededToLoad && Z.push(U.getInfo({ artistId: M, preloadedArtist: w })),
                ((e) => {
                    var t;
                    let { fullscreenVideoPlayer: i } = (0, N.g)(),
                        n = null == e || null == (t = e.meta) ? void 0 : t.artist,
                        a = null == e ? void 0 : e.infoLoadingState.isLoading,
                        r = null == e ? void 0 : e.infoLoadingState.isRejected,
                        l = (0, s.useCallback)((e) => (r ? {} : n && !a ? Y({ artist: (0, C.E)(n) }, e) : void 0), [n, a, r]);
                    (0, O.C)(i.modal.isOpened ? null : l);
                })(U),
                Z.length && (0, s.use)(Promise.allSettled(Z)),
                null == (R = U.meta) ? void 0 : R.artist.isLegalRejected)
                    ? (0, n.jsx)(S.M, { data: U.meta.artist.resolvedModalData })
                    : U.isInfoSomethingWentWrong
                      ? (0, n.jsx)(h.SomethingWentWrong, {})
                      : (0, n.jsx)(u.a, {
                            shouldTrackIncomingDeeplink: !0,
                            pageId: c.AppScreen.ArtistScreen,
                            pageIdForFrom: y.b.ARTIST_SIMILAR,
                            mainObjectId: M,
                            mainObjectType: c.DomainObjectType.Artist,
                            children: (0, n.jsx)(x.h, {
                                scrollElement: z,
                                outerTitle: W({ id: 'page.artist-similar-header' }, { artistName: U.commonSubPage.artistName }),
                                children: (0, n.jsxs)('div', {
                                    className: H().root,
                                    'data-test-id': p.Xk.artist.ARTIST_SIMILAR_PAGE,
                                    children: [
                                        (0, n.jsx)(I.Y, {
                                            variant: I.V.TEXT,
                                            withForwardControl: !1,
                                            withBackwardControl: X.canBack,
                                            children: (0, n.jsx)(g.t, {
                                                variant: 'h1',
                                                weight: 'bold',
                                                size: 'xl',
                                                lineClamp: 1,
                                                children: (0, n.jsx)(o.A, { id: 'page.artist-similar-header', values: { artistName: U.commonSubPage.artistName } }),
                                            }),
                                        }),
                                        (0, n.jsxs)(_.N, {
                                            className: H().scrollableContent,
                                            containerClassName: H().container,
                                            ref: K,
                                            children: [
                                                (0, n.jsx)(m.F, {
                                                    blockId: A.U.ARTISTS,
                                                    blockType: A.U.ARTISTS,
                                                    blockPosX: 1,
                                                    blockPosY: 1,
                                                    objectsCount: null != (D = null == (P = U.similarArtistsSubPage.similarArtists) ? void 0 : P.length) ? D : 0,
                                                    children: (0, n.jsx)('div', {
                                                        className: H().content,
                                                        'aria-labelledby': 'collection-artists-header',
                                                        tabIndex: 0,
                                                        children: $,
                                                    }),
                                                }),
                                                (0, n.jsx)(L.A, { children: (0, n.jsx)(k.w, { className: H().footer }) }),
                                            ],
                                        }),
                                    ],
                                }),
                            }),
                        });
            });
            var V = i(21438);
            let $ = () => {
                let e = (0, a.useSearchParams)().get('artistId');
                return ((e && (0, V.L)(e)) || (0, a.notFound)(), (0, n.jsx)(X, { artistId: e }));
            };
        },
        1698: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => r });
            var n = i(88800),
                a = i(37770);
            let r = (e) => {
                let {
                    isActive: t,
                    itemClassName: i,
                    round: r,
                    centered: s,
                    withInfo: l,
                    count: o = 10,
                    shimmerClassName: c,
                    linesCount: d,
                    'aria-label': u,
                    withSubcover: m,
                } = e;
                return Array.from(Array(o).keys()).map((e) =>
                    (0, n.jsx)(
                        a.V,
                        { isActive: t, linesCount: d, className: i, round: r, centered: s, withInfo: l, withSubcover: m, 'aria-label': u, shimmerClassName: c },
                        e,
                    ),
                );
            };
        },
        2218: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => s });
            var n = i(28166),
                a = i(77863);
            let r = '@yandexmusic';
            function s(e) {
                return e.cardType === a.W.SUMMARY_LARGE_IMAGE
                    ? { card: a.W.SUMMARY_LARGE_IMAGE, site: r, title: e.title, description: e.description }
                    : {
                          card: a.W.APP,
                          site: r,
                          title: e.title,
                          app: { id: { iphone: '520797969' }, name: e.appName, url: { iphone: ''.concat(n.Lz, '/').concat(e.url) } },
                      };
            }
        },
        3017: (e, t, i) => {
            var n = { './en.json': [28606, 8606], './kk.json': [29687, 9687], './ru.json': [66400, 6400], './uz.json': [39002, 9002] };
            function a(e) {
                if (!i.o(n, e))
                    return Promise.resolve().then(() => {
                        var t = Error("Cannot find module '" + e + "'");
                        throw ((t.code = 'MODULE_NOT_FOUND'), t);
                    });
                var t = n[e],
                    a = t[0];
                return i.e(t[1]).then(() => i.t(a, 19));
            }
            ((a.keys = () => Object.keys(n)), (a.id = 3017), (e.exports = a));
        },
        3150: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => n });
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
        4182: (e, t, i) => {
            'use strict';
            var n;
            (i.d(t, { r: () => n }),
                (function (e) {
                    ((e.RU = 'ru'), (e.COM = 'com'), (e.KZ = 'kz'), (e.BY = 'by'), (e.UZ = 'uz'), (e.KG = 'kg'));
                })(n || (n = {})));
        },
        4370: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => a });
            var n = i(67174);
            let a = {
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
        4795: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => r });
            var n = i(72288),
                a = i(97956);
            let r = () => {
                var e, t;
                let {
                    user: i,
                    settings: { browserInfo: r },
                    experiments: s,
                } = (0, n.g)();
                return (
                    !(null == r ? void 0 : r.isTouch) &&
                    i.isAuthorized &&
                    !i.hasPlus &&
                    (null == (t = s.getExperiment(a.z.WebNextDesktopWebFreemium)) || null == (e = t.value) ? void 0 : e.closeListening) === 'on'
                );
            };
        },
        6801: (e, t, i) => {
            'use strict';
            var n;
            (i.d(t, { M: () => n }),
                (function (e) {
                    // for PulseSync: BEGIN substituted-track enum extension
                    ((e.MODAL = 'modal'),
                        (e.FOREIGN_AGENT = 'foreignAgent'),
                        (e.INFORMATIONAL = 'informational'),
                        (e.AGE_18 = 'age18'),
                        (e.EXPLICIT = 'explicit'),
                        (e.DESCRIPTION_TEXT = 'descriptionText'),
                        (e.AGE_18_ICON = 'age18Icon'),
                        (e.EXPLICIT_ICON = 'explicitIcon'),
                        (e.EXCLAMATION_ICON = 'exclamationIcon'),
                        (e.SUBSTITUTED_ICON = 'substitutedIcon'));
                    // for PulseSync: END substituted-track enum extension
                })(n || (n = {})));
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
        14567: (e, t) => {
            (e.exports = function (e, t, n, a) {
                return JSON.stringify(e, i(t, a), n);
            }).getSerialize = i;
            function i(e, t) {
                var i = [],
                    n = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return i[0] === t ? '[Circular ~]' : '[Circular ~.' + n.slice(0, i.indexOf(t)).join('.') + ']';
                        }),
                    function (a, r) {
                        if (i.length > 0) {
                            var s = i.indexOf(this);
                            (~s ? i.splice(s + 1) : i.push(this), ~s ? n.splice(s, 1 / 0, a) : n.push(a), ~i.indexOf(r) && (r = t.call(this, a, r)));
                        } else i.push(r);
                        return null == e ? r : e.call(this, a, r);
                    }
                );
            }
        },
        14847: (e, t, i) => {
            'use strict';
            i.d(t, { SomethingWentWrong: () => j });
            var n = i(88800),
                a = i(65724),
                r = i(84961),
                s = i(53548),
                l = i(74648);
            i(30282);
            var o = i(80822),
                c = i(78126),
                d = i(17533),
                u = i(37848),
                m = i(31006),
                p = i(19696),
                _ = i(97674),
                g = i(24767),
                h = i(44230),
                f = i(4370),
                x = i(72288),
                v = i(97956),
                A = i(16689),
                y = i(74402),
                b = i(78940);
            let T = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var E = i(96856),
                N = i.n(E);
            let S = (0, r.PA)((e) => {
                let { className: t, withBackwardControl: i = !0, onBack: r } = e,
                    { slam: s } = (0, x.g)(),
                    { contentRef: o } = (0, h.g)(),
                    c = (0, b.Z)(f.Z.mymusicDownloadsTracks.href);
                return (0, n.jsxs)('div', {
                    className: (0, a.$)(N().root, t),
                    children: [
                        i &&
                            (0, n.jsx)(A.L, {
                                withBackwardFallback: '/',
                                className: (0, a.$)(N().navigation, { [N().navigation_desktop]: !o }),
                                withForwardControl: !1,
                                onBackwardClick: r,
                            }),
                        (0, n.jsxs)('div', {
                            className: (0, a.$)(N().content, { [N().content_shrink]: !i }),
                            children: [
                                (0, n.jsx)(y._, { className: N().image, src: T.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, n.jsxs)('div', {
                                    className: N().message,
                                    children: [
                                        (0, n.jsx)(_.t, {
                                            className: N().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, n.jsx)(l.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, n.jsx)(g.t, {
                                            className: N().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, n.jsx)(l.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                s.hasDownloadedTracks &&
                                    (0, n.jsx)(m.t, {
                                        className: N().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, n.jsx)(g.t, {
                                            className: N().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, n.jsx)(l.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var k = i(9184),
                L = i.n(k);
            let I = (0, r.PA)((e) => {
                    let { className: t, withBackwardControl: i = !0, onBack: r } = e,
                        u = (0, s.useContext)(x.P),
                        { contentRef: y } = (0, h.g)(),
                        b = null == u ? void 0 : u.experiments.checkExperiment(v.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let T = (0, d.I)(),
                        E = (0, s.useCallback)(() => {
                            (T({
                                actionType: o.ActionType.Refresh,
                                userInteractionType: o.UserInteractionType.Tap,
                                entityType: o.EntityTypes.Error,
                                entityId: o.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = f.Z.main.href));
                        }, [T]);
                    return b
                        ? (0, n.jsx)(S, { className: t, withBackwardControl: i, onBack: r })
                        : (0, n.jsxs)('div', {
                              className: (0, a.$)(L().root, t),
                              children: [
                                  i &&
                                      (0, n.jsx)(A.L, {
                                          withBackwardFallback: '/',
                                          className: (0, a.$)(L().navigation, { [L().navigation_desktop]: !y }),
                                          withForwardControl: !1,
                                          onBackwardClick: r,
                                      }),
                                  (0, n.jsxs)('div', {
                                      className: (0, a.$)(L().content, { [L().content_shrink]: !i }),
                                      children: [
                                          (0, n.jsx)(p.t, { className: L().icon, variant: 'attention', size: 'xxl' }),
                                          (0, n.jsx)(_.t, {
                                              className: (0, a.$)(L().title, L().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, n.jsx)(l.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, n.jsxs)(g.t, {
                                              className: (0, a.$)(L().text, L().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, n.jsx)(l.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, n.jsx)(m.t, {
                                              onClick: E,
                                              className: L().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, n.jsxs)(g.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, n.jsx)(l.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                j = (e) =>
                    (0, n.jsx)(u.a, {
                        pageId: o.AppScreen.ErrorScreen,
                        pageStyle: o.PageStyles.Fullscreen,
                        pagePlacement: o.PagePlacements.Fullscreen,
                        mainObjectType: o.DomainObjectType.NonApplicable,
                        mainObjectId: o.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, n.jsx)(I, { ...e }),
                    });
            j.displayName = 'SomethingWentWrong';
        },
        17332: (e) => {
            e.exports = { explicitMark: 'ExplicitMarkIcon_explicitMark__0BPeQ' };
        },
        17533: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => u });
            var n = i(53548),
                a = i(97342),
                r = i(58779),
                s = i(21450),
                l = i(98504),
                o = i(64179),
                c = i(21646),
                d = i(61647);
            let u = (0, r.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(s.I),
                    { hash: t } = (0, o.g)(),
                    { screen: i, tab: r } = (0, c.j)();
                return (0, d.c)((n) => {
                    e &&
                        i &&
                        void 0 !== t &&
                        (0, a.rw)(e, {
                            ...n,
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            skeletonId: i.skeletonId,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            ...(r ?? l.Ve),
                        });
                });
            });
        },
        19998: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => k });
            var n = i(88800),
                a = i(65724),
                r = i(84961),
                s = i(53548),
                l = i(74648),
                o = i(17392),
                c = i(18755),
                d = i(31006),
                u = i(97674),
                m = i(24767),
                p = i(4086),
                _ = i(41928),
                g = i(97434),
                h = i(46422),
                f = i(4370),
                x = i(78940),
                v = i(72288),
                A = i(85587),
                y = i(15253),
                b = i(90224),
                T = i(91292),
                E = i(28806),
                N = i.n(E);
            let S = {
                    [A.n.ALBUM]: (0, n.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-album' }),
                    [A.n.PODCAST]: (0, n.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-podcast' }),
                    [A.n.ARTIST]: (0, n.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-artist' }),
                    [A.n.TRACK]: (0, n.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-track' }),
                    [A.n.AUDIOBOOK]: (0, n.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-audiobook' }),
                    [A.n.CLIP]: (0, n.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-clip' }),
                },
                k = (0, r.PA)((e) => {
                    var t;
                    let { titleId: i, modalState: r, data: E, onClose: k, className: L } = e,
                        I = null != E ? E : null == r ? void 0 : r.modalData,
                        j = (null == r ? void 0 : r.type) === A.Z.CONTENT_RESTRICTION ? r.contentRestrictionMark : null,
                        C = (0, h.W)(),
                        O = (0, x.Z)(f.Z.main.href),
                        R = (0, x.Z)(f.Z.settings.href),
                        { track: P, fullscreenPlayer: D, fullscreenVideoPlayer: M } = (0, v.g)(),
                        w = (0, _.N)().get(p.U2),
                        B = (0, c.c)(() => {
                            if (k) return k();
                            (C.canBack && C.back(), O());
                        }),
                        U = !j && (null == I || null == (t = I.details) ? void 0 : t.url) && I.details.text,
                        W = (0, c.c)(() => {
                            (null == k || k(), P.close(), D.close(), M.modal.isOpened && M.closeAndReset(), R());
                        }),
                        z = (0, c.c)(() => {
                            var e;
                            null == r || r.setConfirmUnsafeDisclaimer(!0);
                            let t = w.get(y.c.ExEx),
                                i = new Date(),
                                n = i.setMinutes(i.getMinutes() + 15),
                                a =
                                    null != (e = null == r ? void 0 : r.entityKey)
                                        ? e
                                        : ''.concat(null == r ? void 0 : r.entityType, '_').concat(null == r ? void 0 : r.entityId);
                            (t ? w.set(y.c.ExEx, [...t, a], { expires: new Date(n) }) : w.set(y.c.ExEx, [a], { expires: new Date(n) }),
                                null == k || k(),
                                (null == r ? void 0 : r.onDisclaimerConfirmHandler) && r.onDisclaimerConfirmHandler());
                        }),
                        Y = (0, g.W)(r, k);
                    (0, s.useEffect)(
                        () => () => {
                            null == r || r.reset();
                        },
                        [r],
                    );
                    let F = (0, s.useMemo)(() => {
                            if (!j) return null;
                            let e = (0, n.jsx)(b.N, { variant: j, containerClassName: N().mark, className: N().markIcon });
                            return {
                                title: (0, n.jsx)(l.A, { id: 'extra-explicit.child-restriction-title' }),
                                description: (0, n.jsx)(l.A, { id: 'extra-explicit.child-restriction-description', values: { mark: e } }),
                                buttonLabel: (0, n.jsx)(l.A, { id: 'extra-explicit.child-restriction-open-settings' }),
                                onButtonClick: W,
                            };
                        }, [j, W]),
                        G = (0, s.useMemo)(() => {
                            if (I || F) {
                                var e, t, r, s;
                                return (0, n.jsxs)(n.Fragment, {
                                    children: [
                                        (0, n.jsx)(u.t, {
                                            id: i,
                                            variant: 'h4',
                                            size: 'l',
                                            className: (0, a.$)(N().title, N().text),
                                            'data-test-id': o.OA.disclaimer.DISCLAIMER_TITLE,
                                            children: null != (r = null == F ? void 0 : F.title) ? r : null == I ? void 0 : I.title,
                                        }),
                                        (0, n.jsx)(m.t, {
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'normal',
                                            className: N().text,
                                            'data-test-id': o.OA.disclaimer.DISCLAIMER_DESCRIPTION,
                                            children: null != (s = null == F ? void 0 : F.description) ? s : null == I ? void 0 : I.description,
                                        }),
                                        U &&
                                            (0, n.jsx)(T.N, {
                                                href: null == I || null == (e = I.details) ? void 0 : e.url,
                                                className: N().link,
                                                children: (0, n.jsx)(m.t, {
                                                    variant: 'span',
                                                    size: 'l',
                                                    weight: 'normal',
                                                    children: null == I || null == (t = I.details) ? void 0 : t.text,
                                                }),
                                            }),
                                    ],
                                });
                            }
                            return null;
                        }, [F, I, U, i]),
                        K = (0, s.useMemo)(() => {
                            var e, t;
                            return (null == r ? void 0 : r.type) === A.Z.UNSAFE
                                ? (0, n.jsxs)('div', {
                                      className: N().buttons,
                                      children: [
                                          (0, n.jsx)(d.t, {
                                              color: 'primary',
                                              onClick: Y,
                                              size: 'l',
                                              radius: 'xxxl',
                                              className: N().button,
                                              'data-test-id': o.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                              children: (0, n.jsx)(l.A, { id: 'extra-explicit.reject-unsafe-entity' }),
                                          }),
                                          (0, n.jsx)(d.t, {
                                              color: 'secondary',
                                              onClick: z,
                                              size: 'l',
                                              radius: 'xxxl',
                                              className: N().button,
                                              'data-test-id': o.OA.disclaimer.DISCLAIMER_CONFIRM_BUTTON,
                                              children: r.entityType && S[r.entityType],
                                          }),
                                      ],
                                  })
                                : (0, n.jsx)('div', {
                                      className: N().buttons,
                                      children: (0, n.jsx)(d.t, {
                                          color: 'primary',
                                          onClick: null != (e = null == F ? void 0 : F.onButtonClick) ? e : B,
                                          size: 'l',
                                          radius: 'xxxl',
                                          className: N().button,
                                          'data-test-id': o.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                          children: null != (t = null == F ? void 0 : F.buttonLabel) ? t : (0, n.jsx)(l.A, { id: 'interface-actions.confirm' }),
                                      }),
                                  });
                        }, [F, z, null == r ? void 0 : r.entityType, null == r ? void 0 : r.type, B, Y]);
                    return (0, n.jsx)('div', {
                        className: (0, a.$)(N().root, L),
                        'data-test-id': o.OA.disclaimer.DISCLAIMER_CONTENT,
                        children: (0, n.jsxs)('div', { className: N().container, children: [G, K] }),
                    });
                });
        },
        20775: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => a });
            var n = i(62837);
            let a = (e, t) => !e && !!(t && (0, n.Ve)(t, n.Yw.MODAL));
        },
        21256: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => z });
            var n = i(88800),
                a = i(65724),
                r = i(84961),
                s = i(53548),
                l = i(50987),
                o = i(80822),
                c = i(84807),
                d = i(7600),
                u = i(52104),
                m = i(17392),
                p = i(18593),
                _ = i(18755),
                g = i(65840),
                h = i(71142),
                f = i(19696),
                x = i(15757),
                v = i(24767),
                A = i(91959),
                y = i(64207),
                b = i(77455),
                T = i(5407),
                E = i(57934),
                N = i(84384),
                S = i(4795),
                k = i(78940),
                L = i(55693),
                I = i(39079),
                j = i(72288),
                C = i(81877),
                O = i(49738),
                R = i(91292),
                P = i(56862),
                D = i(16704),
                M = i(56446),
                w = i(36207),
                B = i(48427),
                U = i(93434),
                W = i.n(U);
            let z = (0, r.PA)((e) => {
                let { artist: t, className: i, children: r, contentLinesCount: U, playbackBlockId: z, topTitleElement: Y, bottomTitleElement: F } = e,
                    G = (0, c.D)(),
                    {
                        trailer: K,
                        user: H,
                        paywall: { modal: X },
                    } = (0, j.g)(),
                    { from: V, utmLink: $ } = (0, N.f)({ blockId: z, contextId: t.id, contextType: p.K.Artist }),
                    { formatMessage: Z } = (0, l.A)(),
                    [J, q] = (0, s.useState)(!1),
                    [Q, ee] = (0, s.useState)(!1),
                    [et, ei] = (0, s.useState)(!1),
                    { sendLikeSearchFeedback: en, sendNavigateSearchFeedback: ea, sendPlaySearchFeedback: er } = (0, L.z)(),
                    es = (0, d.S)(),
                    el = (0, u.g)(),
                    eo = (0, y.K)(t),
                    ec = (0, b.A)(t),
                    { id: ed, name: eu, coverUri: em, isLiked: ep } = t,
                    e_ = (0, k.Z)(t.url),
                    [eg, eh] = (0, s.useState)(!1),
                    ef = (0, E.F)(),
                    ex = (0, T.P)(),
                    ev = (0, _.c)((e) => {
                        if ((e.stopPropagation(), ex())) return void e.preventDefault();
                        (K.openArtistTrailer(t.id), ef(o.DomainObjectType.Artist, t.id));
                    }),
                    eA = (0, s.useMemo)(() => {
                        let e = Z({ id: 'entity-names.artist-name' }, { artistName: eu }),
                            t = ep ? Z({ id: 'entity-names.has-your-like' }) : '';
                        return ''.concat(e, ' ').concat(t);
                    }, [eu, ep, Z]),
                    { isPlaying: ey, togglePlay: eb } = (0, I.D)({
                        playContextParams: { contextData: { type: p.K.Artist, meta: { id: Number(ed) }, from: V, utmLink: $ }, loadContextMeta: !0 },
                    }),
                    eT = (0, A.S)({ artist: t, callback: e_ }),
                    eE = (0, A.S)({ artist: t, callback: eb }),
                    eN = (0, _.c)((e) => {
                        (null == ea || ea(), es({ to: o.AppScreen.ArtistScreen }), eT(e));
                    }),
                    eS = (0, S.N)(),
                    ek = (0, _.c)(() => {
                        if (!ex()) {
                            if (eS) return void X.open();
                            (J || ey || (q(!0), null == er || er()), eE(), ey || el());
                        }
                    }),
                    eL = (0, _.c)(() => {
                        (Q || ep || (ee(!0), null == en || en()), eo());
                    }),
                    eI = (0, _.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    ej = (0, _.c)((e) => {
                        (ei(e), eh(e));
                    }),
                    eC = (0, s.useMemo)(
                        () =>
                            (0, n.jsx)(
                                B.g,
                                {
                                    artist: t,
                                    onOpenChange: ej,
                                    open: et,
                                    onClick: eI,
                                    className: (0, a.$)(W().menuButton, W().control),
                                    size: 's',
                                    icon: (0, n.jsx)(f.t, { size: 'xxs', variant: 'more' }),
                                    'data-test-id': m.Kq.artist.ARTIST_CONTEXT_MENU_BUTTON,
                                },
                                t.getKey('ArtistContextMenu'),
                            ),
                        [t, eI, ej, et],
                    ),
                    eO = (0, s.useMemo)(() => {
                        var e;
                        if (null == t || null == (e = t.trailer) ? void 0 : e.isAvailable)
                            return (0, n.jsx)(
                                w.n,
                                {
                                    children: (0, n.jsx)(M.k, {
                                        className: (0, a.$)(W().trailerButton, W().control),
                                        radius: 'round',
                                        size: 's',
                                        iconSize: 'xxs',
                                        onClick: ev,
                                    }),
                                },
                                t.getKey('ArtistCardTrailerTooltip'),
                            );
                    }, [t, ev]),
                    eR = (0, s.useMemo)(
                        () =>
                            (0, n.jsx)(
                                P.O,
                                { onClick: ec, isPinned: t.isPinned, className: (0, a.$)(W().pinButton, W().control), withRipple: !1 },
                                t.getKey('PinButton'),
                            ),
                        [t, ec],
                    ),
                    eP = (0, g.L)(() => {
                        if (t.isAvailable)
                            return (0, n.jsx)(
                                h.h,
                                {
                                    isVisible: et || eg,
                                    className: W().controls,
                                    radius: 'round',
                                    playControl: (0, n.jsx)(
                                        D.D,
                                        {
                                            buttonVariant: 'default',
                                            withHover: !1,
                                            className: (0, a.$)(W().playButton, W().control),
                                            iconSize: 'xl',
                                            variant: 'filled',
                                            onClick: ek,
                                            isPlaying: ey,
                                            disabled: !t.isAvailableForPlaying,
                                        },
                                        t.getKey('PlayButton'),
                                    ),
                                    likeControl: (0, n.jsx)(
                                        O.c,
                                        {
                                            className: (0, a.$)(W().likeButton, W().control),
                                            isLiked: ep,
                                            onClick: eL,
                                            variant: 'default',
                                            size: 's',
                                            iconSize: 'xxs',
                                            disabled: !H.isAuthorized,
                                        },
                                        t.getKey('LikeButton'),
                                    ),
                                    menuControl: eC,
                                    pinControl: eR,
                                    trailerControl: eO,
                                },
                                t.getKey('ArtistCardControls'),
                            );
                    }),
                    eD = (0, s.useMemo)(
                        () =>
                            (0, n.jsx)(x.t, {
                                className: W().cover,
                                radius: 'round',
                                withShadow: !0,
                                'data-test-id': m.Kq.artist.ARTIST_CARD,
                                children: (0, n.jsxs)('div', {
                                    className: W().coverBlock,
                                    onClick: eN,
                                    children: [
                                        (0, n.jsx)(C.B, {
                                            className: W().image,
                                            src: em,
                                            size: 200,
                                            fit: 'cover',
                                            alt: eA,
                                            withAvatarReplace: !0,
                                            isAvailable: t.isAvailable,
                                            'aria-hidden': !0,
                                        }),
                                        eP,
                                    ],
                                }),
                            }),
                        [eN, em, eA, t.isAvailable, eP],
                    );
                return (0, n.jsx)(h.M, {
                    ref: G,
                    className: (0, a.$)(W().root, i),
                    textPosition: 'center',
                    'aria-label': eA,
                    title: (0, n.jsxs)(n.Fragment, {
                        children: [
                            Y,
                            (0, n.jsx)(v.t, {
                                variant: 'div',
                                type: 'entity',
                                size: 's',
                                weight: 'medium',
                                lineClamp: 2,
                                'aria-hidden': !0,
                                children: (0, n.jsx)(R.N, {
                                    className: W().titleLink,
                                    href: t.url,
                                    tabIndex: -1,
                                    'aria-label': eA,
                                    onClick: eN,
                                    'data-test-id': m.Kq.artist.ARTIST_TITLE,
                                    children: eu,
                                }),
                            }),
                            F,
                        ],
                    }),
                    srTitle: (0, n.jsx)(R.N, { className: W().srTitleLink, href: t.url, onClick: eN, children: eA }),
                    contentLinesCount: U,
                    view: eD,
                    'data-test-id': m.Kq.artist.ARTIST_ITEM,
                    children: r,
                });
            });
        },
        21424: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => n });
            let n = (e, t) => (e.langs.includes(t) ? t : e.defaultLang);
        },
        21438: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => a });
            let n = /^(0|[1-9]\d*)$/;
            function a(e) {
                return void 0 !== e && !(e.length > 40) && n.test(e);
            }
        },
        23877: (e, t, i) => {
            'use strict';
            var n;
            (i.d(t, { Q: () => a, c: () => n }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(n || (n = {})));
            let a = { [n.ERROR]: 'error', [n.WARNING]: 'warn', [n.INFO]: 'info', [n.DEBUG]: 'debug', [n.TRACE]: 'trace' };
        },
        27262: (e) => {
            e.exports = {
                animation_scaled: 'PinButton_animation_scaled__Aj6LA',
                scale: 'PinButton_scale__nyvJS',
                animation_unscaled: 'PinButton_animation_unscaled__QM3sC',
                unscale: 'PinButton_unscale__a8LwS',
            };
        },
        27342: (e, t, i) => {
            'use strict';
            i.d(t, { _: () => a });
            var n = i(53548);
            let a = (e, t) => {
                (0, n.useEffect)(
                    () => () => {
                        window.location.pathname.includes(e.selfLink) || e.reset();
                    },
                    [e, t],
                );
            };
        },
        27817: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => u });
            var n = i(88800),
                a = i(84961),
                r = i(53548),
                s = i(74648),
                l = i(17392),
                o = i(19696),
                c = i(42551),
                d = i(72288);
            let u = (0, a.PA)((e) => {
                let { isPinned: t, onClick: i, disabled: a, className: u, iconClassName: m } = e,
                    { user: p } = (0, d.g)(),
                    _ = t ? 'unpin' : 'pin',
                    g = t ? l.S7.CONTEXT_MENU_UNPIN_BUTTON : l.S7.CONTEXT_MENU_PIN_BUTTON,
                    h = (0, r.useMemo)(() => (t ? (0, n.jsx)(s.A, { id: 'interface-actions.unpin' }) : (0, n.jsx)(s.A, { id: 'interface-actions.pin' })), [t]);
                return (0, n.jsx)(c.Dr, {
                    className: u,
                    onClick: i,
                    icon: (0, n.jsx)(o.t, { className: m, variant: _, size: 'xxs' }),
                    'data-test-id': g,
                    disabled: a || !p.isAuthorized,
                    children: h,
                });
            });
        },
        28806: (e) => {
            e.exports = {
                root: 'Disclaimer_root__ciLA2',
                container: 'Disclaimer_container__cB_wK',
                title: 'Disclaimer_title__I5hOj',
                text: 'Disclaimer_text__2Yo3R',
                mark: 'Disclaimer_mark__G648V',
                markIcon: 'Disclaimer_markIcon__QhhH6',
                link: 'Disclaimer_link__4UMOz',
                buttons: 'Disclaimer_buttons__mpL9o',
                button: 'Disclaimer_button__qIuMB',
                shimmer: 'Disclaimer_shimmer__Bg0HE',
            };
        },
        29201: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => a });
            var n = i(56018);
            let a = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                return e.map((e) => ((0, n.C)(e) ? e : void 0)).filter((e) => void 0 !== e);
            };
        },
        30144: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => _ });
            var n = i(53548),
                a = i(58390),
                r = i(51611),
                s = i(65523);
            let l = {
                other: {
                    'apple-mobile-web-app-capable': 'yes',
                    'apple-mobile-web-app-status-bar-style': 'black',
                    'apple-mobile-web-app-title': 'Яндекс Музыка',
                    robots: 'noyaca',
                },
            };
            var o = i(46511);
            async function c() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : { fullUrl: null, locale: null, url: null, tld: 'net', host: 'music.yandex.ru' },
                    t = await (0, o.W)(e.locale);
                return {
                    ...l,
                    title: t({ id: 'metadata.yandex-music-default-title' }),
                    description: t({ id: 'metadata.yandex-music-default-description' }),
                    alternates: { canonical: e.canonical },
                };
            }
            var d = i(88349),
                u = i(91241);
            let m = (e, t) => {
                    let i = window.document.querySelector('meta['.concat(e, '="').concat(t, '"]'));
                    if (i) return i;
                    let n = window.document.createElement('meta');
                    return (n.setAttribute(e, t), n);
                },
                p = (e) => {
                    let { title: t, description: i, openGraph: n } = e;
                    if (('string' == typeof t && (window.document.title = t), 'string' == typeof i)) {
                        let e = m('name', 'description');
                        (e.setAttribute('content', i), window.document.head.appendChild(e));
                    }
                    let a = '';
                    if (n) {
                        let e = 'string' == typeof n.title ? n.title : '',
                            t = 'string' == typeof n.description ? n.description : '',
                            i = Array.isArray(n.images) ? n.images[0] : null;
                        a = i && 'object' == typeof i && 'url' in i ? String(i.url) : '';
                        let r = m('property', 'og:title'),
                            s = m('property', 'og:description'),
                            l = m('property', 'og:image');
                        (r.setAttribute('content', e),
                            s.setAttribute('content', t),
                            l.setAttribute('content', a),
                            window.document.head.appendChild(r),
                            window.document.head.appendChild(s),
                            window.document.head.appendChild(l));
                    }
                },
                _ = (e) => {
                    let { language: t } = (0, r.h)(),
                        i = (0, s.U)(),
                        l = (0, a.usePathname)(),
                        o = (0, a.useSearchParams)().toString();
                    (0, n.useEffect)(() => {
                        if (!e) return;
                        let n = !0,
                            a = ((e, t) => ({ fullUrl: e.href, locale: new Intl.Locale(t), url: e.pathname, tld: (0, d.f)(e.host) || u.l, host: e.host }))(
                                window.location,
                                t,
                            ),
                            r = window.location.pathname + window.location.search,
                            s = () => n && r === window.location.pathname + window.location.search;
                        return (
                            (async () => {
                                try {
                                    let t = await e(a);
                                    if (!s() || !t) return;
                                    let i = 'string' == typeof t.title && t.title.trim() ? t.title : (await c(a)).title;
                                    s() && p({ ...t, title: i });
                                } catch (e) {
                                    if (!s()) return;
                                    i.error('[ClientMetadata] Failed to update metadata', { error: e });
                                    try {
                                        let e = await c(a);
                                        s() && p(e);
                                    } catch (e) {
                                        s() && i.error('[ClientMetadata] Failed to load fallback metadata', { error: e });
                                    }
                                }
                            })(),
                            () => {
                                n = !1;
                            }
                        );
                    }, [e, t, i, l, o]);
                };
        },
        33719: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => A });
            var n = i(88800),
                a = i(65724),
                r = i(53548),
                s = i(17392),
                l = i(74402),
                o = i(12737),
                c = i(24767),
                d = i(50987),
                u = i(74648),
                m = i(18755),
                p = i(15077),
                _ = i(72288),
                g = i(97956),
                h = i(91292),
                f = i(59304),
                x = i(95641),
                v = i.n(x);
            let A = (e) => {
                let {
                        closeToast: t,
                        className: i,
                        coverUri: x,
                        entityTitle: A,
                        entityDescription: y,
                        entityVariant: b,
                        entityUrl: T,
                        customCover: E,
                        radius: N,
                        isPinned: S,
                    } = e,
                    k = (() => {
                        let { formatMessage: e } = (0, d.A)(),
                            { experiments: t } = (0, _.g)();
                        return (0, m.c)((i) => {
                            let { entityVariant: a, values: r, entityTitle: s, entityDescription: l } = i;
                            switch (a) {
                                case p.c.ALBUM:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.album-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.album-pinned-in-menu' }, { entity: s }),
                                    };
                                case p.c.AUDIOBOOK:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.audiobook-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-pinned-in-menu' }, { entity: s }),
                                    };
                                case p.c.FAIRY_TALE:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.fairytale-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-pinned-in-menu' }, { entity: s }),
                                    };
                                case p.c.PODCAST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.podcast-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-pinned-in-menu' }, { entity: s }),
                                    };
                                case p.c.PLAYLIST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.playlist-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-pinned-in-menu' }, { entity: s }),
                                    };
                                case p.c.ARTIST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.artist-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.artist-pinned-in-menu' }, { entity: s }),
                                    };
                                case p.c.VIBE:
                                    if (!t.checkExperiment(g.z.WebNextVibeDescription, 'on'))
                                        return {
                                            caption: (0, n.jsx)(u.A, { id: 'notifications-info.my-vibe-pinned-in-menu', values: r }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-pinned-in-menu' }, { entity: s }),
                                        };
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.entity-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.entity-pinned-in-menu' }, { entity: s, description: l }),
                                    };
                            }
                        });
                    })(),
                    L = (() => {
                        let { formatMessage: e } = (0, d.A)(),
                            { experiments: t } = (0, _.g)();
                        return (0, m.c)((i) => {
                            let { entityVariant: a, values: r, entityTitle: s, entityDescription: l } = i;
                            switch (a) {
                                case p.c.ALBUM:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.album-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.album-unpinned-from-menu' }, { entity: s }),
                                    };
                                case p.c.AUDIOBOOK:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.audiobook-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-unpinned-from-menu' }, { entity: s }),
                                    };
                                case p.c.FAIRY_TALE:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.fairytale-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-unpinned-from-menu' }, { entity: s }),
                                    };
                                case p.c.PODCAST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.podcast-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-unpinned-from-menu' }, { entity: s }),
                                    };
                                case p.c.PLAYLIST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.playlist-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-unpinned-from-menu' }, { entity: s }),
                                    };
                                case p.c.ARTIST:
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.artist-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.artist-unpinned-from-menu' }, { entity: s }),
                                    };
                                case p.c.VIBE:
                                    if (!t.checkExperiment(g.z.WebNextVibeDescription, 'on'))
                                        return {
                                            caption: (0, n.jsx)(u.A, { id: 'notifications-info.my-vibe-unpinned-from-menu', values: r }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-unpinned-from-menu' }, { entity: s }),
                                        };
                                    return {
                                        caption: (0, n.jsx)(u.A, { id: 'notifications-info.entity-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.entity-unpinned-from-menu' }, { entity: s, description: l }),
                                    };
                            }
                        });
                    })(),
                    I = (0, r.useMemo)(
                        () =>
                            T
                                ? (0, n.jsx)(h.N, {
                                      className: v().link,
                                      href: T,
                                      title: A,
                                      children: (0, n.jsxs)(c.t, {
                                          className: v().title,
                                          variant: 'span',
                                          type: 'controls',
                                          size: 'm',
                                          lineClamp: 1,
                                          children: ['\xa0', A, '\xa0'],
                                      }),
                                  })
                                : (0, n.jsxs)(c.t, {
                                      className: v().title,
                                      variant: 'span',
                                      type: 'controls',
                                      size: 'm',
                                      lineClamp: 1,
                                      title: A,
                                      children: ['\xa0', A, '\xa0'],
                                  }),
                        [A, T],
                    ),
                    j = (0, r.useMemo)(
                        () => E || (0, n.jsx)(l._, { className: v().image, src: x, size: 100, fit: 'cover', withAvatarReplace: !0, 'aria-hidden': !0 }),
                        [x, E],
                    ),
                    C = (0, r.useMemo)(() => {
                        let e = { entity: I, description: y };
                        return S
                            ? k({ entityVariant: b, values: e, entityTitle: A, entityDescription: y })
                            : L({ entityVariant: b, values: e, entityTitle: A, entityDescription: y });
                    }, [I, y, S, L, b, A, k]);
                return (0, n.jsx)(f.$, {
                    className: (0, a.$)(v().root, { [v().root_withLongText]: b === p.c.AUDIOBOOK }, i),
                    closeToast: t,
                    cover: j,
                    message: (0, n.jsxs)(n.Fragment, {
                        children: [
                            (0, n.jsx)(o.t, { children: (0, n.jsx)('p', { role: 'alert', 'aria-label': C.ariaLabel }) }),
                            (0, n.jsx)(c.t, {
                                className: v().text,
                                variant: 'div',
                                type: 'controls',
                                size: 'm',
                                'data-test-id': s.S7.BASE_NOTIFICATION_PIN_TEXT,
                                'aria-hidden': !0,
                                children: C.caption,
                            }),
                        ],
                    }),
                    coverRadius: N,
                });
            };
        },
        36207: (e, t, i) => {
            'use strict';
            i.d(t, { n: () => s });
            var n = i(88800),
                a = i(50987),
                r = i(24792);
            let s = (e) => {
                let { children: t } = e,
                    { formatMessage: i } = (0, a.A)();
                return (0, n.jsx)(r.m, {
                    placement: 'top',
                    offsetOptions: 8,
                    hoverSettings: { delay: { open: 500, close: 0 } },
                    text: i({ id: 'entity-names.trailer' }),
                    isFocusEnabled: !1,
                    children: t,
                });
            };
        },
        37438: (e) => {
            e.exports = { root: 'TooltipWithTitle_root__7jLY3', text: 'TooltipWithTitle_text__ElBtq', description: 'TooltipWithTitle_description__HsGcR' };
        },
        37670: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => r });
            var n = i(53548);
            i(30282);
            var a = i(58390);
            let r = (e) => {
                let t = (0, a.usePathname)(),
                    [i, r] = (0, n.useState)(!1);
                ((0, n.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, n.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !i && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), r(!0));
                    }, [e, i, t]));
            };
        },
        37770: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => c });
            var n = i(88800),
                a = i(65724),
                r = i(17392),
                s = i(1952),
                l = i(9590),
                o = i.n(l);
            let c = (e) => {
                let {
                    isActive: t,
                    className: i,
                    shimmerClassName: l,
                    round: c,
                    'aria-label': d,
                    centered: u,
                    withInfo: m = !0,
                    linesCount: p = 3,
                    withSubcover: _,
                    radius: g = 'l',
                } = e;
                return (0, n.jsxs)('div', {
                    'aria-label': d,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    className: (0, a.$)(o().root, i),
                    'data-test-id': r.S7.ENTITY_CARD_SHIMMER,
                    children: [
                        _ && (0, n.jsx)(s.W, { isActive: t, className: o().subcover, radius: 'l' }),
                        (0, n.jsx)(s.W, { isActive: t, className: (0, a.$)(o().cover, l, { [o().cover_round]: c, [o().cover_withSubcover]: _ }), radius: g }),
                        m &&
                            (0, n.jsx)('div', {
                                className: (0, a.$)(o().infoContainer, o()['content_linesCount_'.concat(p)], { [o().infoContainer_centered]: u }),
                                children: (0, n.jsx)(s.W, { isActive: t, className: (0, a.$)(o().title, { [o().title_withSubcover]: _ }), radius: 's' }),
                            }),
                    ],
                });
            };
        },
        43824: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 892));
        },
        44084: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => r });
            var n = i(23877),
                a = i(74021);
            class r extends a.q {
                disableLogToConsole;
                constructor(e) {
                    (super(e), (this.disableLogToConsole = e.disableLogToConsole));
                }
                info(e, t) {
                    this.maxLogLevel >= n.c.INFO && this.logToConsole(n.c.INFO, e, t);
                }
                debug(e, t) {
                    this.maxLogLevel >= n.c.DEBUG && this.logToConsole(n.c.DEBUG, e, t);
                }
                trace(e, t) {
                    this.maxLogLevel >= n.c.TRACE && this.logToConsole(n.c.TRACE, e, t);
                }
                warn(e, t) {
                    (this.maxLogLevel >= n.c.WARNING && this.logToConsole(n.c.WARNING, e, t), this.sendToErrorBooster(n.c.WARNING, e, t));
                }
                error(e, t) {
                    (this.maxLogLevel >= n.c.ERROR && this.logToConsole(n.c.ERROR, e, t), this.sendToErrorBooster(n.c.ERROR, e, t));
                }
                log(e, t) {
                    this.logToConsole(n.c.INFO, e, t);
                }
                logToConsole(e, t, i) {
                    if (this.disableLogToConsole) return;
                    let a = n.Q[e];
                    console[a](...this.formatMessage(e, t, i));
                }
                sendToErrorBooster(e, t, i) {
                    window.Ya.Rum.logError({ message: t, level: e, additional: { data: i ? this.obfuscateData({ ...this.additionalData, ...i }) : {} } });
                }
            }
        },
        45383: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => r });
            var n = i(67174);
            let a = {
                    'ru-ru': 'https://music.yandex.ru',
                    'ru-kz': 'https://music.yandex.kz',
                    'ru-uz': 'https://music.yandex.uz',
                    'ru-by': 'https://music.yandex.by',
                    en: 'https://music.yandex.com',
                    'x-default': 'https://music.yandex.ru',
                },
                r = function (e, t) {
                    for (var i = arguments.length, r = Array(i > 2 ? i - 2 : 0), s = 2; s < i; s++) r[s - 2] = arguments[s];
                    let [l] = r,
                        o = '/' === e ? '' : e,
                        c = (e) => ({ ...(null != l ? l : {}), options: e }),
                        d = {},
                        { href: u } = (0, n.u)(o, c({ linkType: 'canonical', host: 'https://music.yandex.'.concat(t) }));
                    for (let [e, t] of Object.entries(a)) {
                        let { href: i } = (0, n.u)(o, c({ linkType: 'alternate', host: t, lang: e }));
                        d[e] = i;
                    }
                    return { canonical: u, languages: d };
                };
        },
        46511: (e, t, i) => {
            'use strict';
            i.d(t, { W: () => d });
            var n = i(27794),
                a = i(53548),
                r = i(72542),
                s = i(83602),
                l = i(21424),
                o = i(95330);
            let c = (0, a.cache)(async (e) => (0, o.M)(e, o.X)),
                d = async (e) => {
                    let t = (e || s.E.getDefaultLocale()).language,
                        i = (0, l.k)(r.pE[r.cy], t),
                        a = await c(i);
                    return (e, t) => {
                        let r = null == a ? void 0 : a[e.id],
                            s = '';
                        return ((Array.isArray(r) || 'string' == typeof r) && (s = new n.S(r, i).format(t)), Array.isArray(s) ? s.join('') : s);
                    };
                };
        },
        46646: (e, t, i) => {
            var n = { './en.json': [61263, 1263], './kk.json': [85218, 5218], './ru.json': [74721, 4721], './uz.json': [20075, 75] };
            function a(e) {
                if (!i.o(n, e))
                    return Promise.resolve().then(() => {
                        var t = Error("Cannot find module '" + e + "'");
                        throw ((t.code = 'MODULE_NOT_FOUND'), t);
                    });
                var t = n[e],
                    a = t[0];
                return i.e(t[1]).then(() => i.t(a, 19));
            }
            ((a.keys = () => Object.keys(n)), (a.id = 46646), (e.exports = a));
        },
        48427: (e, t, i) => {
            'use strict';
            i.d(t, { g: () => ee });
            var n = i(88800),
                a = i(84961),
                r = i(50987),
                s = i(80822),
                l = i(31266),
                o = i(94394),
                c = i(17392),
                d = i(18755),
                u = i(19696),
                m = i(42551),
                p = i(96706),
                _ = i(53548),
                g = i(19388),
                h = i(29595),
                f = i(74965),
                x = i(72288),
                v = i(66943),
                A = i(15757),
                y = i(12737),
                b = i(24767),
                T = i(59304),
                E = i(81877),
                N = i(85074),
                S = i.n(N);
            let k = (e) => {
                let { coverUri: t, title: i, isDisliked: a, closeToast: s } = e,
                    { formatMessage: l } = (0, r.A)(),
                    o = l(a ? { id: 'notifications-info.artist-unavailable-in-recommendations' } : { id: 'notifications-info.artist-available-in-recommendations' });
                return (0, n.jsx)(T.$, {
                    closeToast: s,
                    message: (0, n.jsxs)('div', {
                        className: S().message,
                        children: [
                            (0, n.jsx)(y.t, { children: (0, n.jsx)('p', { role: 'alert', 'aria-label': o }) }),
                            (0, n.jsx)(A.t, {
                                className: S().cover,
                                radius: 'round',
                                children: (0, n.jsx)(E.B, { className: S().image, src: t, alt: i, size: 100, fit: 'cover', withAvatarReplace: !0 }),
                            }),
                            (0, n.jsx)(b.t, { className: S().text, variant: 'div', type: 'controls', size: 'm', 'aria-hidden': !0, children: o }),
                        ],
                    }),
                });
            };
            var L = i(64207),
                I = i(77455),
                j = i(48749),
                C = i(22505),
                O = i(64284),
                R = i(98427),
                P = i(9618),
                D = i(95210),
                M = i(47964),
                w = i(46936),
                B = i(97956),
                U = i(98953),
                W = i(32721),
                z = i(18130),
                Y = i(56117),
                F = i(93091),
                G = i(27817),
                K = i(74064),
                H = i(81066),
                X = i(64546),
                V = i(7600),
                $ = i(18593),
                Z = i(5407),
                J = i(84384),
                q = i(15425);
            let Q = (0, a.PA)((e) => {
                    let { artist: t } = e,
                        { trailer: i } = (0, x.g)(),
                        { shouldShowBuySubscriptionModal: a, showBuySubscriptionModal: r } = (0, P.q)(),
                        l = (0, Z.P)(),
                        o = (0, V.S)(),
                        { utmLink: c } = (0, J.f)({ blockId: O.U.ARTIST, contextType: $.K.Artist, contextId: null == t ? void 0 : t.id }),
                        u = (0, d.c)(() => {
                            if (!l()) {
                                if (a) return void r();
                                (null == t ? void 0 : t.id) && (i.setUtmLink(c), i.openArtistTrailer(t.id), o({ to: s.AppScreen.TrailerScreen }));
                            }
                        });
                    return (0, n.jsx)(q.N, { onClick: u });
                }),
                ee = (0, a.PA)((e) => {
                    var t, i, a;
                    let { artist: A, onOpenChange: y, open: b, ...T } = e,
                        { shouldShowBuySubscriptionModal: E, showBuySubscriptionModal: N } = (0, P.q)(),
                        {
                            settings: { isMobile: S },
                            modals: { artistAboutModal: V },
                            user: $,
                            experiments: Z,
                        } = (0, x.g)(),
                        J = (0, I.A)(A),
                        q = (0, L.K)(A),
                        ee = ((e) => {
                            let { user: t } = (0, x.g)(),
                                { notify: i } = (0, f.l)(),
                                [a, s] = (0, _.useState)(!1),
                                { formatMessage: l } = (0, r.A)();
                            return (0, d.c)(async () => {
                                if (!e) return;
                                if (!t.isAuthorized)
                                    return void i((0, n.jsx)(v.h, { error: l({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: h.u.ERROR });
                                if (a) return;
                                let r = { ...(0, p.HO)(e), isDisliked: !e.isDisliked };
                                s(!0);
                                let o = await e.toggleDislike();
                                (s(!1),
                                    o === g.f.OK
                                        ? i((0, n.jsx)(k, { coverUri: r.coverUri, title: r.name, isDisliked: r.isDisliked }), { containerId: h.u.INFO })
                                        : i((0, n.jsx)(v.h, { error: l({ id: 'error-messages.error-during-action' }) }), { containerId: h.u.ERROR }));
                            });
                        })(A),
                        et = ''.concat(O.U.ARTIST, '-').concat(null == A ? void 0 : A.id),
                        { formatMessage: ei } = (0, r.A)(),
                        { shareLink: en, pathname: ea } = (0, z.b)('/artist/:artistId', { params: { artistId: null != (i = null == A ? void 0 : A.id) ? i : '' } }),
                        er = (0, j.A)({ entityVariant: w.D.ARTIST, urlParams: { id: null == A ? void 0 : A.id } }),
                        { isPlaying: es, togglePlay: el } = (0, M.B)({
                            seeds: null != (a = null == A ? void 0 : A.seeds) ? a : [],
                            pageIdForFrom: R.b.RADIO,
                            blockIdForFrom: et,
                            parentContextId: null == A ? void 0 : A.id,
                        }),
                        eo = ei((null == A ? void 0 : A.isComposer) ? { id: 'artist.about-composer' } : { id: 'artist.about-artist' }),
                        ec = (0, d.c)(() => {
                            if (E && $.isAuthorized) return void N();
                            es || el();
                        }),
                        ed = (0, d.c)(() => {
                            V.open(null == A ? void 0 : A.id);
                        });
                    (0, D.N)(b);
                    let eu = { variant: U.Y.ARTIST, id: null == A ? void 0 : A.id, title: null == A ? void 0 : A.name, path: ea },
                        em = Z.checkExperiment(B.z.WebEditorsFeatures, 'on'),
                        ep = null == A || null == (t = A.trailer) ? void 0 : t.isAvailable,
                        e_ = Z.checkExperiment(B.z.WebNextArtistInfo, 'on'),
                        eg = !Z.checkExperiment(B.z.WebNextProductWithoutRecommendation, 'on');
                    return (0, n.jsxs)(m.W1, {
                        isMobile: S,
                        offsetOptions: 10,
                        open: b,
                        onOpenChange: y,
                        ariaLabel: ei({ id: 'interface-actions.context-menu' }),
                        containerDataTestId: c.Kq.artist.ARTIST_CONTEXT_MENU,
                        ...T,
                        children: [
                            em && (0, n.jsx)(X.WithOffline, { fallback: (0, n.jsx)(C.d, { entityVariant: w.D.ARTIST, adminUrl: er }) }),
                            !S && (0, n.jsx)(X.WithOffline, { fallback: (0, n.jsx)(G.L, { onClick: J, isPinned: null == A ? void 0 : A.isPinned }) }),
                            (0, n.jsx)(X.WithOffline, {
                                fallback: (0, n.jsx)(F.T, {
                                    onClick: q,
                                    isLiked: null == A ? void 0 : A.isLiked,
                                    disabled: !$.isAuthorized || !(null == A ? void 0 : A.isAvailable),
                                }),
                            }),
                            ep &&
                                (0, n.jsx)(X.WithOffline, {
                                    fallback: (0, n.jsx)(l.F, {
                                        blockType: s.EntityTypes.Menu,
                                        blockId: s.EntityTypes.Menu,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, n.jsx)(o.B, {
                                            objectType: s.DomainObjectType.Artist,
                                            objectId: null == A ? void 0 : A.id,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, n.jsx)(Q, { artist: A }),
                                        }),
                                    }),
                                }),
                            eg &&
                                (0, n.jsx)(X.WithOffline, {
                                    fallback: (0, n.jsx)(H.C, { onClick: ec, disabled: !(null == A ? void 0 : A.isAvailable), variant: W.I.ARTIST, onOpenMenuChange: y }),
                                }),
                            (0, n.jsx)(K.H, { disabled: !A, shareLink: en, entityMeta: eu }),
                            e_ &&
                                (0, n.jsx)(X.WithOffline, {
                                    fallback: (0, n.jsx)(m.Dr, {
                                        onClick: ed,
                                        icon: (0, n.jsx)(u.t, { variant: 'info', size: 'xxs' }),
                                        'data-test-id': c.Kq.artist.ARTIST_CONTEXT_MENU_ABOUT_ARTIST_BUTTON,
                                        children: eo,
                                    }),
                                }),
                            (0, n.jsx)(X.WithOffline, {
                                fallback: (0, n.jsx)(Y.D, {
                                    onClick: ee,
                                    isDisliked: null == A ? void 0 : A.isDisliked,
                                    disabled: !(null == A ? void 0 : A.isAvailable),
                                }),
                            }),
                        ],
                    });
                });
        },
        50385: (e) => {
            e.exports = {
                root: 'ArtistSimilarPage_root__rvTLl',
                scrollableContent: 'ArtistSimilarPage_scrollableContent__WD72A',
                container: 'ArtistSimilarPage_container__DDj5O',
                content: 'ArtistSimilarPage_content__X71xs',
                footer: 'ArtistSimilarPage_footer__FdVkO',
            };
        },
        51072: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => r });
            var n = i(4182),
                a = i(3150);
            let r = (e, t, i) => {
                switch (e) {
                    case a.j.YANDEX:
                        if (t === n.r.RU || t === n.r.KZ || t === n.r.KG) return 'https://ya.ru';
                        return;
                    case a.j.YANDEX_PROJECTS:
                        if (t === n.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                    case a.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                    case a.j.COPYRIGHT_HOLDER:
                        if (t === n.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(i);
                    case a.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(i);
                    case a.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case a.j.HELP:
                        if (t === n.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(i);
                    case a.j.PRIVACY_POLICY:
                        if (t === n.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(i);
                    case a.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === n.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case a.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === n.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case a.j.PAYWALL_CASHBACK_TERMS:
                        if (t === n.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case a.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case a.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(t, '/support/plus');
                }
            };
        },
        51724: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => n });
            let n = (e) => {
                var t, i, n, a, r, s;
                let l = null == (t = e.available) || t,
                    o = null != (i = e.disclaimers) ? i : [];
                return (
                    e.contentRestrictions &&
                        ((l = null == (r = null == (n = e.contentRestrictions) ? void 0 : n.available) || r),
                        (o = null != (s = null == (a = e.contentRestrictions) ? void 0 : a.disclaimers) ? s : [])),
                    { available: l, disclaimers: o }
                );
            };
        },
        53073: (e, t, i) => {
            'use strict';
            function n() {
                return { appId: '117328825040925' };
            }
            i.d(t, { k: () => n });
        },
        53470: (e, t, i) => {
            'use strict';
            var n;
            (i.d(t, { $: () => n }),
                (function (e) {
                    ((e.RU = 'ru'),
                        (e.EN = 'en'),
                        (e.UK = 'uk'),
                        (e.BE = 'be'),
                        (e.KK = 'kk'),
                        (e.HY = 'hy'),
                        (e.AZ = 'az'),
                        (e.KA = 'ka'),
                        (e.HE = 'he'),
                        (e.UZ = 'uz'),
                        (e.TG = 'tg'),
                        (e.TR = 'tr'),
                        (e.JA = 'ja'),
                        (e.ZH = 'zh'),
                        (e.KO = 'ko'),
                        (e.TH = 'th'),
                        (e.ID = 'id'),
                        (e.DE = 'de'),
                        (e.EL = 'el'),
                        (e.RO = 'ro'),
                        (e.MO = 'mo'),
                        (e.AR = 'ar'));
                })(n || (n = {})));
        },
        54243: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => l });
            var n = i(88800),
                a = i(4370),
                r = i(15077),
                s = i(42729);
            let l = (e) => {
                let { artist: t, closeToast: i } = e;
                return (0, n.jsx)(s.O, {
                    closeToast: i,
                    entityVariant: r.c.ARTIST,
                    entityUrl: t.url,
                    collectionUrl: a.Z.collectionArtists.href,
                    coverUri: t.coverUri,
                    entityTitle: t.name,
                    isLiked: t.isLiked,
                });
            };
        },
        56018: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => a });
            let n = new Set(Object.values(i(6801).M)),
                a = (e) => 'string' == typeof e && n.has(e);
        },
        56117: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => d });
            var n = i(88800),
                a = i(84961),
                r = i(74648),
                s = i(17392),
                l = i(19696),
                o = i(42551),
                c = i(72288);
            let d = (0, a.PA)((e) => {
                let { isDisliked: t, onClick: i, disabled: a, className: d } = e,
                    { user: u } = (0, c.g)();
                return (0, n.jsx)(o.Dr, {
                    onClick: i,
                    className: d,
                    icon: (0, n.jsx)(l.t, { variant: t ? 'disliked' : 'dislike', size: 'xxs' }),
                    role: 'menuitemcheckbox',
                    'aria-checked': t,
                    disabled: a || !u.isAuthorized,
                    'data-test-id': s.S7.CONTEXT_MENU_DISLIKE_BUTTON,
                    children: (0, n.jsx)(r.A, { id: 'interface-actions.do-not-like' }),
                });
            });
        },
        56446: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => u });
            var n = i(88800),
                a = i(53548),
                r = i(50987),
                s = i(17392),
                l = i(31006),
                o = i(19696),
                c = i(39318);
            let d = (e) => {
                    let {
                            variant: t,
                            withRipple: i,
                            size: a,
                            radius: d,
                            iconSize: u,
                            disabled: m,
                            onClick: p,
                            iconClassName: _,
                            className: g,
                            forwardRef: h,
                            style: f,
                            children: x,
                        } = e,
                        { formatMessage: v } = (0, r.A)(),
                        A = v({ id: 'trailer.button-aria-label' });
                    return (0, n.jsx)(l.t, {
                        className: g,
                        color: 'secondary',
                        radius: d,
                        size: a,
                        variant: t,
                        withRipple: i,
                        flexIcon: !0,
                        'aria-label': A,
                        onClick: p,
                        ref: h,
                        icon: (0, n.jsx)(o.t, { variant: 'trailer', size: u, className: _ }),
                        disabled: m,
                        'data-intersection-property-id': c.N,
                        style: f,
                        'data-test-id': s.S7.TRAILER_BUTTON,
                        children: x,
                    });
                },
                u = (0, a.forwardRef)((e, t) => (0, n.jsx)(d, { forwardRef: t, ...e }));
        },
        56862: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => g });
            var n = i(88800),
                a = i(65724),
                r = i(84961),
                s = i(53548),
                l = i(50987),
                o = i(17392),
                c = i(10889),
                d = i(31006),
                u = i(19696),
                m = i(72288),
                p = i(27262),
                _ = i.n(p);
            let g = (0, r.PA)((e) => {
                let { isPinned: t, onClick: i, className: r, size: p = 's', iconSize: g = 'xxs', withScaleAnimation: h = !0, withRipple: f, isDisabled: x } = e,
                    { user: v } = (0, m.g)(),
                    { formatMessage: A } = (0, l.A)(),
                    { scaleAnimation: y, unscaleAnimation: b, handleAnimationEnd: T, handleClick: E } = (0, c.C)({ shouldStartFromUnscale: t, onClick: i, isEnabled: h }),
                    N = t ? 'pin_filled' : 'pin',
                    S = (0, s.useMemo)(() => (t ? A({ id: 'interface-actions.unpin' }) : A({ id: 'interface-actions.pin' })), [A, t]);
                return (0, n.jsx)(d.t, {
                    className: (0, a.$)(_().root, { [_().animation_scaled]: y, [_().animation_unscaled]: b }, r),
                    onAnimationEnd: T,
                    variant: 'default',
                    color: 'secondary',
                    onClick: E,
                    'aria-label': S,
                    'aria-pressed': t,
                    size: p,
                    withRipple: f,
                    radius: 'round',
                    disabled: x || !v.isAuthorized,
                    icon: (0, n.jsx)(u.t, { className: _().icon, variant: N, size: g }),
                    'data-test-id': o.S7.PIN_BUTTON,
                });
            });
        },
        57297: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => r });
            var n = i(33580),
                a = i(83602);
            function r(e) {
                let { ogTitle: t, ogDescription: i, fullUrl: r, locale: s, ogImage: l, siteName: o, ogType: c, customImage: d } = e,
                    u = l ? { url: (0, n.lU)(l, 1e3, !0), width: 1e3, height: 1e3 } : void 0;
                return {
                    title: t,
                    description: i,
                    url: r,
                    ...(c && { type: c }),
                    siteName: o,
                    locale: (s || a.E.getDefaultLocale()).toString().replace('-', '_'),
                    images: u || d,
                };
            }
        },
        57934: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => _ });
            var n = i(53548),
                a = i(80822),
                r = i(78299),
                s = i(97342),
                l = i(98708),
                o = i(64179),
                c = i(21646),
                d = i(58779),
                u = i(98427);
            let m = {
                    [u.b.HOME]: a.LandingBlockPageID.MainScreen,
                    [u.b.SIDEBAR]: a.LandingBlockPageID.Sidebar,
                    [u.b.NON_MUSIC]: a.LandingBlockPageID.NonmusicLandingScreen,
                    [u.b.OWN_COLLECTION]: a.LandingBlockPageID.CollectionLandingScreen,
                    [u.b.LANDING]: a.LandingBlockPageID.DynamicScreen,
                    [u.b.OWN_ARTISTS]: a.LandingBlockPageID.CollectionArtistsScreen,
                    [u.b.SEARCH]: a.LandingBlockPageID.SearchScreen,
                    [u.b.ARTIST]: a.LandingBlockPageID.ArtistScreen,
                    [u.b.CONCERTS]: a.LandingBlockPageID.ConcertsLandingScreen,
                    [u.b.CONCERT]: a.LandingBlockPageID.ConcertScreen,
                    [u.b.CONCERT_LOCATION_SELECTOR]: a.LandingBlockPageID.ConcertLocationSelector,
                    [u.b.ALBUM]: a.LandingBlockPageID.AlbumScreen,
                    [u.b.PLAYLIST]: a.LandingBlockPageID.PlaylistScreen,
                    [u.b.PROMOLANDING_ALBUM]: a.LandingBlockPageID.PromolandingAlbumScreen,
                    [u.b.WAVE_LANDING_SCREEN]: a.LandingBlockPageID.WaveLandingScreen,
                    [u.b.FACT_SCREEN]: a.LandingBlockPageID.FactScreen,
                    [u.b.LUMEN_FACT_SCREEN]: a.LandingBlockPageID.LumenFactScreen,
                    [u.b.COLLECTION_VIBE_ROOMS]: a.LandingBlockPageID.MultivibeScreen,
                    [u.b.MULTIVIBE_SENDING_INVITATION_SCREEN]: a.LandingBlockPageID.MultivibeSendingInvitationScreen,
                    [u.b.MULTIVIBE_ACTION_SCREEN]: a.LandingBlockPageID.MultivibeActionScreen,
                    [u.b.MULTIVIBE_LIMIT_SCREEN]: a.LandingBlockPageID.MultivibeLimitScreen,
                    [u.b.MULTIVIBE_UNIFIED_SCREEN]: a.LandingBlockPageID.MultivibeUnifiedScreen,
                },
                p = [u.b.HOME, u.b.OWN_COLLECTION, u.b.LANDING, u.b.SEARCH],
                _ = (0, d.n)({ event: 'LandingBlock.Navigated/Screen.Navigated', kind: 'hook', requiredScopes: ['screen'] }, () => {
                    var e;
                    let t = null == (e = (0, l.s)()) ? void 0 : e.evgenInstance,
                        { hash: i } = (0, o.g)(),
                        { screen: d, block: u, object: _, tab: g } = (0, c.j)(),
                        h = null == d ? void 0 : d.pageIdForFrom,
                        f = null == d ? void 0 : d.pageId,
                        { tabId: x, tabPos: v, isTabSelectedByDefault: A } = null != g ? g : {},
                        { blockId: y, blockType: b, blockPosX: T, blockPosY: E, objectsCount: N } = null != u ? u : {},
                        { objectType: S, objectId: k, objectPosX: L, objectPosY: I } = null != _ ? _ : {},
                        j = null == d ? void 0 : d.skeletonId;
                    return (0, n.useCallback)(
                        (e, n) => {
                            if (t && void 0 !== i && h)
                                if (p.some((e) => e === h)) {
                                    if (void 0 === b || void 0 === y || void 0 === S || void 0 === k) return;
                                    let e = m[h];
                                    if (!e) return;
                                    let n = {
                                        hash: i,
                                        pageId: e,
                                        tabId: x,
                                        tabPos: v,
                                        entityType: b,
                                        entityId: y,
                                        entityPosX: T,
                                        entityPosY: E,
                                        isTabSelectedByDefault: A,
                                        objectsCount: N,
                                        objectType: S,
                                        objectId: k,
                                        objectPosX: L,
                                        objectPosY: I,
                                        from: e,
                                        to: a.AppScreen.TrailerScreen,
                                    };
                                    if ((j && (n.skeletonId = j), Object.values(n).some((e) => void 0 === e))) return;
                                    (0, r.QS)(t, n);
                                } else {
                                    if (!f) return;
                                    let r = { hash: i, pageId: f, mainObjectType: e, mainObjectId: n, from: f, to: a.AppScreen.TrailerScreen };
                                    if (Object.values(r).some((e) => void 0 === e)) return;
                                    (0, s.Mu)(t, r);
                                }
                        },
                        [y, T, E, b, i, A, t, k, L, I, S, N, h, f, j, x, v],
                    );
                });
        },
        60266: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => s });
            var n = i(88800);
            i(30282);
            var a = i(11006),
                r = i.n(a);
            let s = (e) => {
                let { children: t } = e;
                return (0, n.jsx)('footer', { className: r().empty });
            };
        },
        62293: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => a });
            var n = i(97956);
            let a = (e) => {
                let { checkExperiment: t, getDisclaimerContent: i, getExplicitContent: a, userRegion: r } = e;
                return 'ru' === r && t(n.z.WebNextFooterDisclaimer, 'on') ? i() : a();
            };
        },
        63512: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => s });
            var n = i(53548),
                a = i(94144),
                r = i(67174);
            let s = (e) => {
                var t;
                let { setDeeplink: i } = null != (t = (0, a.P)()) ? t : {};
                (0, n.useEffect)(() => {
                    if (e) {
                        let { href: t } = (0, r.u)('/artist/:artistId', { params: { artistId: e } });
                        null == i || i(t);
                    }
                    return () => {
                        null == i || i(null);
                    };
                }, [e, i]);
            };
        },
        64207: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => p });
            var n = i(88800),
                a = i(96706),
                r = i(53548),
                s = i(50987),
                l = i(19388),
                o = i(29595),
                c = i(74965),
                d = i(72288),
                u = i(66943),
                m = i(54243);
            let p = (e) => {
                let { user: t } = (0, d.g)(),
                    { notify: i } = (0, c.l)(),
                    [p, _] = (0, r.useState)(!1),
                    { formatMessage: g } = (0, s.A)();
                return (0, r.useCallback)(async () => {
                    if (!e) return;
                    if (!t.isAuthorized) return void i((0, n.jsx)(u.h, { error: g({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (p) return;
                    let r = { ...(0, a.HO)(e), isLiked: !e.isLiked };
                    _(!0);
                    let s = await e.toggleLike();
                    (_(!1),
                        s === l.f.OK
                            ? i((0, n.jsx)(m.T, { artist: r }), { containerId: o.u.INFO })
                            : i((0, n.jsx)(u.h, { error: g({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [e, t.isAuthorized, p, g, i]);
            };
        },
        64247: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => s });
            var n = i(88800),
                a = i(15077),
                r = i(33719);
            let s = (e) => {
                let { artist: t, closeToast: i } = e;
                return (0, n.jsx)(r.k, {
                    closeToast: i,
                    entityVariant: a.c.ARTIST,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    entityTitle: t.name,
                    isPinned: t.isPinned,
                    radius: 'round',
                });
            };
        },
        64485: (e, t, i) => {
            'use strict';
            var n;
            (i.d(t, { _: () => n }),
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
        65523: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => l });
            var n = i(4086),
                a = i(41928),
                r = i(44084);
            let s = new WeakMap(),
                l = () =>
                    ((e) => {
                        if (e instanceof r.r) return e;
                        let t = s.get(e);
                        if (t) return t;
                        let i = {
                            log: (t, i) => e.info(t, i),
                            trace: (t, i) => e.trace(t, i),
                            debug: (t, i) => e.debug(t, i),
                            info: (t, i) => e.info(t, i),
                            warn: (t, i) => e.warn(t, i),
                            error: (t, i) => e.error(t, i),
                            fatal: (t, i) => e.fatal(t, i),
                            child: (t) => e.child(t),
                        };
                        return (s.set(e, i), i);
                    })((0, a.N)().get(n.Zf));
        },
        69630: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => u });
            var n = i(88800),
                a = i(61013),
                r = i(84961),
                s = i(53548),
                l = i(5332),
                o = i(72288),
                c = i(63807);
            let d = (e) => {
                    let { element: t, scrollTop: i, isMobile: n } = e,
                        a = 0.6 * t.clientHeight;
                    return i + (n ? 60 : 76) >= t.offsetTop + a;
                },
                u = (0, r.PA)((e) => {
                    let { children: t, scrollElement: i, outerTitle: r = '', headerElement: u, headerThreshold: m, shouldHideHeader: p } = e,
                        [_, g] = (0, s.useState)(r),
                        [h, f] = (0, s.useState)(null),
                        [x, v] = (0, s.useState)(null),
                        [A, y] = (0, s.useState)(null),
                        [b, T] = (0, s.useState)(!1),
                        [E, N] = (0, s.useState)(!1),
                        [S, k] = (0, s.useState)(!1),
                        [L, I] = (0, s.useState)(!1),
                        {
                            settings: { isMobile: j },
                        } = (0, o.g)();
                    (0, s.useLayoutEffect)(() => {
                        g(r);
                    }, [r]);
                    let C = (0, s.useCallback)(() => {
                        let e = null != m ? m : 10,
                            t = u ? Number(u.offsetTop) - e : e;
                        t < 0 && (t = 0);
                        let n = (e) => {
                            (k(e > t),
                                p && I(e > 30),
                                (null == h ? void 0 : h.current) && T(d({ element: null == h ? void 0 : h.current, scrollTop: e, isMobile: j })),
                                (null == x ? void 0 : x.current) && N(d({ element: null == x ? void 0 : x.current, scrollTop: e, isMobile: j })));
                        };
                        j ? n(window.scrollY) : i && n(i.scrollTop);
                    }, [m, u, j, p, h, x, i]);
                    (0, s.useEffect)(() => {
                        j ? 0 === window.scrollY && k(!1) : (i && 0 !== i.scrollTop) || k(!1);
                    }, [i, null == i ? void 0 : i.scrollTop, j]);
                    let O = (0, s.useMemo)(() => (j ? { onScroll: (0, a.A)(C, 200) } : { onScroll: (0, a.A)(C, 200), elementRef: i }), [C, i, j]);
                    (0, l.L)(O);
                    let R = (0, s.useMemo)(
                        () => ({
                            title: _,
                            setTitle: g,
                            titleElement: h,
                            scrollElement: j ? null : i,
                            setTitleElement: f,
                            childElement: x,
                            setChildElement: v,
                            child: A,
                            setChild: y,
                            isScrolledChild: E,
                            isScrolledTitle: b,
                            isScrolling: S,
                            isHeaderHidden: L,
                        }),
                        [_, b, h, i, S, j, A, x, E, L],
                    );
                    return (0, n.jsx)(c.B.Provider, { value: R, children: t });
                });
        },
        72113: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => d });
            var n = i(12540),
                a = i(70767),
                r = i(5332),
                s = i(53548),
                l = i(88800),
                o = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                c = (e) => {
                    let { forwardRef: t, className: i, containerClassName: s, children: c, ...d } = e,
                        u = (0, a.y)(t, null),
                        m = (0, r.L)({ listenIsScrolling: !0, elementRef: u });
                    return (0, l.jsx)('div', {
                        className: (0, n.t)(o.root, { [o.root_scrolling]: m, [o.root_notScrolling]: !m }, i),
                        ref: u,
                        ...d,
                        children: (0, l.jsx)('div', { className: (0, n.t)(o.container, s), children: c }),
                    });
                },
                d = (0, s.forwardRef)((e, t) => (0, l.jsx)(c, { forwardRef: t, ...e }));
        },
        72542: (e, t, i) => {
            'use strict';
            i.d(t, { Xn: () => r, cy: () => a, pE: () => n });
            let n = {
                    yandex: {
                        regions: ['RU', 'BY', 'KZ', 'UZ', 'KG'],
                        regionLangs: {
                            RU: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                            BY: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                            KZ: { langs: ['kk', 'en', 'ru', 'uz'], defaultLang: 'kk' },
                            UZ: { langs: ['uz', 'en', 'ru', 'kk'], defaultLang: 'uz' },
                            KG: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                        },
                        langs: ['ru', 'en', 'uz', 'kk'],
                        defaultLang: 'ru',
                    },
                    yango: {
                        regions: ['AE', 'BH', 'EG', 'IQ', 'JO', 'KW', 'OM', 'QA', 'SA'],
                        regionLangs: {
                            AE: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            BH: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            EG: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            IQ: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            JO: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            KW: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            OM: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            QA: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            SA: { langs: ['ar', 'en'], defaultLang: 'ar' },
                        },
                        langs: ['en', 'ar'],
                        defaultLang: 'en',
                    },
                },
                a = 'yandex',
                r = 'ru-RU';
        },
        74021: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => o });
            var n = i(14567),
                a = i(243),
                r = i(4199),
                s = i(33396);
            let l = () => 'SECRET';
            class o {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: i }) {
                    ((this.maxLogLevel = t), (this.secureFields = i), (this.additionalData = e));
                }
                formatMessage(e, t, i = {}, a) {
                    let r,
                        l = String(t instanceof Error && t.stack ? t.stack : t),
                        o = (0, s.A)({ ...this.additionalData, ...i });
                    return (Object.keys(o).length && (r = this.obfuscateData(o)), a) ? `${l} ${n(r)}` : [l, r];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, a.A)(e, t) && (0, r.A)(e, t, l());
                    return e;
                }
            }
        },
        77455: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => m });
            var n = i(88800),
                a = i(96706),
                r = i(53548),
                s = i(50987),
                l = i(29595),
                o = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(64247);
            let m = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, o.l)(),
                    { formatMessage: m } = (0, s.A)(),
                    [p, _] = (0, r.useState)(!1);
                return (0, r.useCallback)(async () => {
                    if (!e) return;
                    if (!t.isAuthorized) return void i((0, n.jsx)(d.h, { error: m({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (p) return;
                    let r = { ...(0, a.HO)(e), isPinned: !e.isPinned };
                    _(!0);
                    let s = await e.togglePin();
                    (_(!1),
                        s
                            ? i((0, n.jsx)(u.l, { artist: r }), { containerId: l.u.INFO })
                            : i((0, n.jsx)(d.h, { error: m({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [e, t.isAuthorized, p, m, i]);
            };
        },
        77863: (e, t, i) => {
            'use strict';
            i.d(t, { W: () => n });
            var n = (function (e) {
                return ((e.APP = 'app'), (e.SUMMARY_LARGE_IMAGE = 'summary_large_image'), e);
            })({});
        },
        78126: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => m });
            var n = i(53548),
                a = i(97342),
                r = i(58779),
                s = i(21450),
                l = i(98504),
                o = i(68573),
                c = i(64179),
                d = i(21646),
                u = i(61647);
            let m = (0, r.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(s.I),
                    { hash: t } = (0, c.g)(),
                    { screen: i, tab: r } = (0, d.j)(),
                    m = (0, n.useContext)(o.k)?.session,
                    { current: p } = (0, n.useRef)(Symbol()),
                    _ = !!i,
                    g = (n) => {
                        if (!e || !m || !i?.pageId || void 0 === t || !_) return !1;
                        let s = {
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            skeletonId: i.skeletonId,
                            viewUuid: i.screenViewUuid,
                            ...(r ?? l.Ve),
                        };
                        return (n ? m.open(p, () => (0, a.Fn)(e, s)) : m.close(p, () => (0, a.PO)(e, s)), !0);
                    },
                    [h, f] = (0, n.useState)(() => ({ session: m, send: g, opened: !1 })),
                    x = h;
                (h.session !== m && f((x = { session: m, send: g, opened: !1 })),
                    (0, n.useInsertionEffect)(() => {
                        _ && void 0 !== t && (x.send = g);
                    }, [x, t, _, g]));
                let v = (0, u.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, n.useEffect)(
                    () => (
                        v(x, !0),
                        () => {
                            (x.opened && v(x, !1), x.session?.release(p));
                        }
                    ),
                    [p, x, v],
                ),
                    (0, n.useEffect)(() => {
                        v(x, !0);
                    }, [x, t, _, v]));
            });
        },
        81685: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => a });
            var n = i(29201);
            let a = (e) => {
                var t, i;
                return e
                    ? {
                          id: Number(e.id),
                          decomposed:
                              (null == (t = e.decomposed)
                                  ? void 0
                                  : t.map((e) => {
                                        var t;
                                        return {
                                            id: e.id,
                                            name: e.name,
                                            various: e.various || !1,
                                            composer: e.isComposer || !1,
                                            item: e.separator,
                                            available: null == (t = e.isAvailable) || t,
                                            disclaimers: (0, n.H)(e.disclaimers),
                                        };
                                    })) || [],
                          name: e.name,
                          cover: { uri: e.coverUri || '' },
                          various: e.various || !1,
                          contentRestrictions: { available: null == (i = e.isAvailable) || i, disclaimers: (0, n.H)(e.disclaimers) },
                      }
                    : { id: 0, name: '', various: !1, decomposed: [], contentRestrictions: { available: !1, disclaimers: [] } };
            };
        },
        83418: (e, t, i) => {
            'use strict';
            function n(e) {
                let { host: t, url: i } = e;
                return i || (t ? 'https://'.concat(t, '/meta/home.jpg') : '');
            }
            i.d(t, { v: () => n });
        },
        83602: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => u });
            var n = i(9519),
                a = i(72542),
                r = i(21424),
                s = i(4653);
            let l = (e) => s.U.parseAcceptLanguage(null != e ? e : void 0);
            var o = i(53470);
            let c = (e) => {
                var t;
                return null != (t = { ru: o.$.RU, en: o.$.EN, uz: o.$.UZ, kk: o.$.KK }[e]) ? t : o.$.RU;
            };
            var d = i(95330);
            class u {
                static getDefaultLocale() {
                    return new Intl.Locale(a.Xn);
                }
                getLocale() {
                    let e;
                    try {
                        e = new Intl.Locale(this.serverDetectedLocale).region;
                    } catch (t) {
                        e = u.getDefaultLocale().region;
                    }
                    return new Intl.Locale(this.language, { region: e });
                }
                getDefaultLanguage() {
                    return c((0, r.k)(this.config, this.config.defaultLang));
                }
                getLanguage() {
                    return c((0, r.k)(this.config, this.language));
                }
                setLanguage(e) {
                    var t, i, n;
                    let a = (0, r.k)(this.config, e);
                    a !== (null == (t = this.storage) ? void 0 : t.get()) &&
                        (null == (i = this.storage) || i.set(a), null == (n = this.changeLanguageHandler) || n.onChangeLanguage(a));
                }
                getDictionary() {
                    if (!this.dictionary)
                        throw Error(
                            '\n                There is no downloaded CompiledTranslations!\n                I18NStorage.loadDictionary() must be called.\n            ',
                        );
                    return this.dictionary;
                }
                getAvailableLanguages() {
                    return this.config.langs.map((e) => c((0, r.k)(this.config, e)));
                }
                async loadDictionary() {
                    let e = (0, r.k)(this.config, this.language);
                    try {
                        this.dictionary = await (0, d.M)(e);
                    } catch (t) {
                        (t instanceof Error && this.logger.error(t, { language: e }), (this.dictionary = {}));
                    }
                    return this.dictionary;
                }
                constructor({ serverDetectedLocale: e, isBuildTypeDesktop: t, storage: i, changeLanguageHandler: o, logger: c }) {
                    let d;
                    if (
                        ((0, n._)(this, 'language', void 0),
                        (0, n._)(this, 'storage', void 0),
                        (0, n._)(this, 'dictionary', void 0),
                        (0, n._)(this, 'config', void 0),
                        (0, n._)(this, 'logger', void 0),
                        (0, n._)(this, 'changeLanguageHandler', void 0),
                        (0, n._)(this, 'serverDetectedLocale', void 0),
                        (this.storage = i),
                        (this.logger = c),
                        (this.changeLanguageHandler = o),
                        (this.serverDetectedLocale = e),
                        (this.config = a.pE[a.cy]),
                        t)
                    ) {
                        if ('undefined' != typeof navigator) {
                            var u;
                            let e;
                            d = ((e = this.config), new s.U({ brandConfig: e, enableWideLanguageSelectWithBrandLangs: !0 })).getLang({
                                cookieLang: (null == (u = this.storage) ? void 0 : u.get()) || void 0,
                                acceptLangs: l(navigator.languages.join()),
                            });
                        }
                    } else [d] = l(e) || [];
                    this.language = (0, r.k)(this.config, d);
                }
            }
        },
        85074: (e) => {
            e.exports = {
                message: 'NotificationDislike_message__RoxZH',
                text: 'NotificationDislike_text__fJHts',
                cover: 'NotificationDislike_cover__N5Oqu',
                image: 'NotificationDislike_image__jn4_4',
            };
        },
        90224: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => g });
            var n = i(88800),
                a = i(65724),
                r = i(84961),
                s = i(53548),
                l = i(50987),
                o = i(17392),
                c = i(19696),
                d = i(62837),
                u = i(72288),
                m = i(94398),
                p = i(17332),
                _ = i.n(p);
            let g = (0, r.PA)((e) => {
                let {
                    className: t, getDescriptionTexts: i, trackId: r, containerClassName: p, variant: g,
                    // for PulseSync: BEGIN accept custom native disclaimer icons
                    iconVariant: iconOverride,
                    // for PulseSync: END accept custom native disclaimer icons
                    size: h = 'xxxs',
                    ...f
                } = e,
                    { formatMessage: x } = (0, l.A)(),
                    {
                        settings: { isMobile: v },
                    } = (0, u.g)(),
                    [A, y] = (0, s.useState)(null);
                (0, s.useEffect)(() => {
                    i && i().then(y);
                }, [i, r]);
                let {
                    iconVariant: b,
                    descriptionText: T,
                    isTooltipEnabled: E,
                    ariaLabel: N,
                } = ((e, t) => {
                    let { variant: i, descriptionTexts: n, isMobile: a } = e,
                        r = (null == n ? void 0 : n.join('\n')) || '';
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
                        })(i),
                        descriptionText: r,
                        isTooltipEnabled: !!(null == n ? void 0 : n.length) && !a,
                        ariaLabel: r.length > 0 ? r : t({ id: 'extra-explicit.explicit-mark' }),
                    };
                })({ variant: g, descriptionTexts: A, isMobile: v }, x);
                // for PulseSync: BEGIN resolve native disclaimer icon overrides
                const substituted = g === d.JU.SUBSTITUTED;
                const resolvedIcon = iconOverride && !substituted ? c.resolveIcon(iconOverride) : undefined;
                const iconStyle = substituted || iconOverride ? { width: `var(--ym-icon-size-${h})`, height: `var(--ym-icon-size-${h})` } : undefined;
                // for PulseSync: END resolve native disclaimer icon overrides
                return (0, n.jsx)(m.k, {
                    description: T,
                    placement: 'bottom-start',
                    enabled: E,
                    children: (0, n.jsx)('span', {
                        className: p,
                        children:
                            // for PulseSync: BEGIN render substituted-track badges and custom native disclaimer icons
                            substituted
                                ? (0, n.jsxs)('svg', {
                                      className: (0, a.$)(_().explicitMark, t),
                                      viewBox: '0 0 16 16',
                                      role: 'img',
                                      'aria-label': N,
                                      style: iconStyle,
                                      ...f,
                                      'data-test-id': o.S7.EXPLICIT_MARK_ICON,
                                      children: [
                                          (0, n.jsx)('circle', { cx: '8', cy: '8', r: '5.5', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5' }),
                                          (0, n.jsx)('text', {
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
                                : (0, n.jsx)(c.t, {
                                      className: (0, a.$)(_().explicitMark, t),
                                      'aria-label': N,
                                      variant: iconOverride ? (resolvedIcon?.variant ?? 'exclamation') : b,
                                      size: resolvedIcon ? resolvedIcon.size : h,
                                      style: iconStyle,
                                      ...f,
                                      'data-test-id': o.S7.EXPLICIT_MARK_ICON,
                                  }),
                            // for PulseSync: END render substituted-track badges and custom native disclaimer icons
                    }),
                });
            });
        },
        91241: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => n });
            let n = 'ru';
        },
        91959: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => a });
            var n = i(58217);
            let a = (e) => {
                let { artist: t, callback: i, shouldHistoryBack: a } = e;
                return (0, n.l)({ entity: t, callback: i, modalBehavior: void 0 === a ? void 0 : { shouldHistoryBack: a }, preventDefaultWhenSafe: !0 });
            };
        },
        93434: (e) => {
            e.exports = {
                controls: 'ArtistCard_controls__jsqqI',
                cover: 'ArtistCard_cover__29ShU',
                root: 'ArtistCard_root__x67BK',
                srTitleLink: 'ArtistCard_srTitleLink__jzfOW',
                coverBlock: 'ArtistCard_coverBlock__dBL4x',
                image: 'ArtistCard_image__pONJx',
                titleLink: 'ArtistCard_titleLink__G8Puz',
                playButton: 'ArtistCard_playButton__XZoTr',
                likeButton: 'ArtistCard_likeButton__LU9TL',
                menuButton: 'ArtistCard_menuButton__EynXG',
                pinButton: 'ArtistCard_pinButton__G_VOi',
                trailerButton: 'ArtistCard_trailerButton__a2NHm',
                control: 'ArtistCard_control___qv5j',
            };
        },
        94144: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => a, P: () => r });
            var n = i(53548);
            let a = (0, n.createContext)(null),
                r = () => (0, n.useContext)(a);
        },
        94398: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => d });
            var n = i(88800),
                a = i(17392),
                r = i(24792),
                s = i(24767),
                l = i(37438),
                o = i.n(l);
            let c = { padding: 8 },
                d = (e) => {
                    let { description: t, enabled: i, title: l, placement: d = 'top', children: u } = e;
                    return (0, n.jsxs)(r.m, {
                        enabled: i,
                        offsetOptions: 4,
                        shiftOptions: c,
                        flipOptions: c,
                        placement: d,
                        children: [
                            u,
                            (0, n.jsx)(r.Z, {
                                className: o().root,
                                'data-test-id': a.S7.TOOLTIP_WITH_TITLE,
                                children: (0, n.jsxs)('div', {
                                    className: o().text,
                                    children: [
                                        l && (0, n.jsx)(s.t, { variant: 'span', type: 'text', size: 's', weight: 'bold', children: l }),
                                        (0, n.jsx)(s.t, { variant: 'span', type: 'text', size: 's', weight: 'normal', className: o().description, children: t }),
                                    ],
                                }),
                            }),
                        ],
                    });
                };
        },
        95330: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => c, X: () => o });
            var n = i(39499),
                a = i(72542);
            let r = async (e) => e.then((e) => e.default),
                s = a.pE[a.cy],
                l = s.langs.reduce((e, t) => (e.set(t, async () => r(i(3017)('./'.concat(t, '.json')))), e), new Map()),
                o = s.langs.reduce((e, t) => (e.set(t, async () => r(i(46646)('./'.concat(t, '.json')))), e), new Map()),
                c = async function (e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : l,
                        i = t.get(e),
                        a = t.get('ru');
                    if (i) return i();
                    if (a) return a();
                    throw new n.t('No translations for '.concat(e, ' or ru languages'));
                };
        },
        95641: (e) => {
            e.exports = {
                root_withLongText: 'BaseNotificationPin_root_withLongText__BKqhi',
                title: 'BaseNotificationPin_title__46xmX',
                link: 'BaseNotificationPin_link__4EvPj',
                capitalizedEntity: 'BaseNotificationPin_capitalizedEntity__HePYm',
                text: 'BaseNotificationPin_text__LF3L_',
                image: 'BaseNotificationPin_image__O7ptT',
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
        97434: (e, t, i) => {
            'use strict';
            i.d(t, { W: () => l });
            var n = i(18755),
                a = i(46422),
                r = i(4370),
                s = i(85587);
            let l = (e, t) => {
                let i = (0, a.W)();
                return (0, n.c)(() => {
                    var n;
                    (null == t || t(),
                        (null == e ? void 0 : e.type) === s.Z.UNSAFE && e.shouldHistoryBack && (i.canBack ? i.back() : i.replaceState({ href: r.Z.main.href })),
                        null == e || null == (n = e.onDisclaimerRejectHandler) || n.call(e));
                });
            };
        },
        98774: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => r });
            var n = i(51724),
                a = i(20775);
            let r = (e) => {
                let { available: t, disclaimers: i } = (0, n.f)(e);
                return (0, a.x)(t, i) ? { index: !1, follow: !0 } : void 0;
            };
        },
        98904: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => N });
            var n = i(88800),
                a = i(65724),
                r = i(84961),
                s = i(50987),
                l = i(30282),
                o = i(94144),
                c = i(51072),
                d = i(3150);
            let u = (e) => {
                let { formatMessage: t, language: i, tld: n, year: a } = e;
                return {
                    year: a,
                    yandexMusic: { id: d.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(d.j.YANDEX, n, i) },
                    yandexProjects: { id: d.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(d.j.YANDEX_PROJECTS, n, i) },
                };
            };
            var m = i(62293),
                p = i(99839);
            let _ = (e) => e(new Date(), (0, p.m)());
            var g = i(51611),
                h = i(72288),
                f = i(11006),
                x = i.n(f),
                v = i(17392),
                A = i(24767),
                y = i(91292);
            let b = (e) => {
                    let { className: t, data: i } = e;
                    return (0, n.jsxs)('div', {
                        className: (0, a.$)(x().copyrights, t),
                        'data-test-id': v.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, n.jsxs)(A.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: x().text,
                                children: [
                                    '\xa9 ',
                                    i.year,
                                    ' \xa0',
                                    (0, n.jsx)(y.N, {
                                        target: '_blank',
                                        href: i.yandexMusic.url,
                                        className: (0, a.$)(x().copyrightLink, x().yandexMusicLink),
                                        'data-test-id': v.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: i.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, n.jsx)(A.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, n.jsx)(y.N, {
                                target: '_blank',
                                href: i.yandexProjects.url,
                                className: x().copyrightLink,
                                'data-test-id': v.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: i.yandexProjects.title,
                            }),
                        ],
                    });
                },
                T = (e) => {
                    let { disclaimer: t, links: i } = e;
                    return (0, n.jsxs)('div', {
                        className: x().links,
                        children: [
                            (0, n.jsx)('ol', {
                                className: x().list,
                                'data-test-id': v.S7.FOOTER_LINKS_LIST,
                                children: i.map((e) => {
                                    let { id: t, title: i, url: a } = e;
                                    return (0, n.jsx)(
                                        'li',
                                        {
                                            className: x().item,
                                            children: (0, n.jsx)(y.N, { target: '_blank', href: a, className: x().link, 'data-test-id': v.S7.FOOTER_LINK, children: i }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, n.jsx)(A.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: x().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': v.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                E = (e) => {
                    let { className: t, data: i } = e;
                    return (0, n.jsxs)('footer', {
                        className: (0, a.$)(x().root, x().important, t),
                        'data-test-id': v.S7.FOOTER,
                        children: [(0, n.jsx)(T, { links: i.links, disclaimer: i.disclaimer }), (0, n.jsx)(b, { data: i.copyrights })],
                    });
                };
            (0, r.PA)((e) => {
                let { className: t } = e,
                    { location: i } = (0, h.g)(),
                    { formatDate: a, formatMessage: r } = (0, s.A)(),
                    { language: l } = (0, g.h)(),
                    o = u({ formatMessage: r, language: l, tld: i.tld, year: _(a) });
                return (0, n.jsx)(b, { className: t, data: o });
            });
            let N = (0, r.PA)((e) => {
                var t;
                let { className: i } = e,
                    { experiments: r, location: p, user: f } = (0, h.g)(),
                    { formatDate: v, formatMessage: A } = (0, s.A)(),
                    { isEnabled: y } = null != (t = (0, o.P)()) ? t : {},
                    { language: b } = (0, g.h)(),
                    T = ((e) => {
                        let { checkExperiment: t, formatMessage: i, isWebApplication: n, language: a, tld: r, userRegion: s, year: l } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: i, tld: n, language: a, userRegion: r } = e,
                                    s = { id: d.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(d.j.COPYRIGHT_HOLDER, n, a) },
                                    l = { id: d.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(d.j.PRIVACY_POLICY, n, a) },
                                    o = { id: d.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(d.j.AGREEMENT, n, a) },
                                    u = {
                                        id: d.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(d.j.RECOMMENDATION_RULES, n, a),
                                    },
                                    m = { id: d.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(d.j.HELP, n, a) },
                                    p = [s, o, u];
                                return (i && 'ru' === r && p.push(l), p.push(m), p);
                            })({ formatMessage: i, isWebApplication: n, language: a, tld: r, userRegion: s }),
                            disclaimer: (0, m.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => i({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => i({ id: 'footer.explicit-content' }),
                                userRegion: s,
                            }),
                            copyrights: u({ formatMessage: i, language: a, tld: r, year: l }),
                        };
                    })({
                        checkExperiment: (e, t) => r.checkExperiment(e, t),
                        formatMessage: A,
                        isWebApplication: l.$3,
                        tld: p.tld,
                        language: b,
                        userRegion: f.account.data.userSessionRegionIso,
                        year: _(v),
                    });
                return (0, n.jsx)(E, { className: (0, a.$)({ [x().root_withOffsetForDeeplink]: y }, i), data: T });
            });
        },
        99839: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => n });
            let n = () => ({ year: 'numeric' });
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 3089, 3418, 692, 1191, 3776, 1312, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 9306, 2837, 9202, 5200, 1424, 3317,
                5847, 2591, 763, 2670, 7358,
            ],
            () => e((e.s = 43824)),
        ),
            (_N_E = e.O()));
    },
]);

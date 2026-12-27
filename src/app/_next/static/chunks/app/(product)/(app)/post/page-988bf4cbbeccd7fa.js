(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [819, 3069],
    {
        554: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => r });
            let r = (e) => {
                let { uid: t, kind: i } = e;
                return ''.concat(t, ':').concat(i);
            };
        },
        1668: (e, t, i) => {
            'use strict';
            (i.r(t), i.d(t, { default: () => el }));
            var r = i(88800),
                n = i(53548),
                l = i(58390),
                s = i(34961),
                a = i(53892),
                o = i(40753),
                c = i(89916),
                u = i(24977),
                d = i(78460),
                g = i(83890),
                m = i(24739),
                v = i(98138),
                y = i(90544),
                p = i(99211),
                _ = i(74773),
                b = i(59497);
            let h = o.gK
                    .compose(
                        o.gK.model('PostPage', {
                            errorStatusCode: o.gK.maybe(o.gK.number),
                            title: o.gK.maybeNull(o.gK.string),
                            promotionType: o.gK.maybeNull(o.gK.enumeration(Object.values(u.Q))),
                            artists: o.gK.maybe(o.gK.array(y.P)),
                            albums: o.gK.maybe(o.gK.array(m.J)),
                            playlists: o.gK.maybe(o.gK.array(d.I)),
                        }),
                        b.X,
                    )
                    .views((e) => {
                        let t = {
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === _.G.PENDING;
                            },
                            get isNotFound() {
                                let t = e.errorStatusCode === c.X1.NOT_FOUND || e.errorStatusCode === c.X1.BAD_REQUEST;
                                return e.isRejected && t;
                            },
                            get isSomethingWrong() {
                                return e.isRejected && !t.isNotFound;
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getData: (0, o.L3)(function* (t) {
                            let { promoId: i } = t,
                                { feedResource: r, modelActionsLogger: n } = (0, o._$)(e);
                            if (e.loadingState !== _.G.PENDING)
                                try {
                                    e.loadingState = _.G.PENDING;
                                    let t = yield r.getPromotionsById({ promoId: i });
                                    ((e.title = t.title),
                                        (e.promotionType = t.promotionType),
                                        t.artists && t.artists.length > 0 && (e.artists = (0, o.wg)(t.artists.map(v.d))),
                                        t.albums && t.albums.length > 0 && (e.albums = (0, o.wg)(t.albums.map(g.p))),
                                        t.playlists &&
                                            t.playlists.length > 0 &&
                                            (e.playlists = (0, o.wg)(
                                                t.playlists.map((e) => {
                                                    let { playlist: t } = e;
                                                    return (0, p.j)(t);
                                                }),
                                            )),
                                        e.loadingState !== _.G.IDLE && (e.loadingState = _.G.RESOLVE));
                                } catch (t) {
                                    (n.error(t),
                                        t instanceof c.GX &&
                                            (t.statusCode === c.X1.NOT_FOUND || t.statusCode === c.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = c.X1.NOT_FOUND),
                                        e.loadingState !== _.G.IDLE && (e.loadingState = _.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.loadingState = _.G.IDLE), (e.title = null), (e.artists = (0, o.wg)([])), (e.albums = (0, o.wg)([])));
                        },
                    })),
                k = { loadingState: _.G.IDLE },
                { pageStoreProvider: f } = (0, s.W)({ createStore: (e) => h.create(k, e), patchKey: a.n.POST });
            var T = i(65724),
                x = i(84961),
                A = i(80822),
                P = i(37848),
                C = i(72113),
                j = i(1952),
                K = i(97674),
                S = i(14847),
                L = i(69630),
                I = i(98427),
                N = i(46422),
                E = i(44230),
                O = i(37670),
                R = i(93317),
                w = i(37770),
                D = i(57344),
                M = i.n(D);
            let U = () => {
                let e = Array.from({ length: 20 }, (e, t) => {
                    let i = void 0 === e ? t : ''.concat(t, '-').concat(String(e));
                    return (0, r.jsx)(w.V, { isActive: !0 }, i);
                });
                return (0, r.jsx)('div', { className: M().root, children: e });
            };
            var B = i(58040),
                F = i.n(B),
                z = i(31266),
                W = i(94394),
                G = i(10079),
                Y = i(64284),
                X = i(69631),
                H = i.n(X);
            let $ = (0, x.PA)((e) => {
                let { albums: t = [] } = e;
                return (0, r.jsx)(z.F, {
                    blockId: Y.U.ALBUMS,
                    blockType: Y.U.ALBUMS,
                    blockPosX: 1,
                    blockPosY: 1,
                    objectsCount: t.length,
                    children: (0, r.jsx)('div', {
                        className: H().root,
                        children: (0, r.jsx)('div', {
                            className: H().content,
                            'aria-labelledby': 'post-page-header',
                            tabIndex: 0,
                            children: t.map((e, t) =>
                                (0, r.jsx)(
                                    W.B,
                                    {
                                        objectType: e.mainObjectType,
                                        objectId: String(e.id),
                                        objectPosX: 1,
                                        objectPosY: t + 1,
                                        children: (0, r.jsx)(G.a, { playbackBlockId: '', className: H().item, album: e, contentLinesCount: 3 }, e.id),
                                    },
                                    e.id,
                                ),
                            ),
                        }),
                    }),
                });
            });
            var V = i(21256),
                q = i(92925),
                J = i.n(q);
            let Z = (0, x.PA)((e) => {
                let { artists: t = [] } = e;
                return (0, r.jsx)(z.F, {
                    blockId: Y.U.ARTISTS,
                    blockType: Y.U.ARTISTS,
                    blockPosX: 1,
                    blockPosY: 1,
                    objectsCount: t.length,
                    children: (0, r.jsx)('div', {
                        className: J().root,
                        children: (0, r.jsx)('div', {
                            className: J().content,
                            'aria-labelledby': 'post-page-header',
                            tabIndex: 0,
                            children: t.map((e, t) =>
                                (0, r.jsx)(
                                    W.B,
                                    {
                                        objectType: A.DomainObjectType.Artist,
                                        objectId: e.id,
                                        objectPosX: 1,
                                        objectPosY: t + 1,
                                        children: (0, r.jsx)(V.a, { playbackBlockId: '', className: J().item, artist: e, contentLinesCount: 3 }, e.id),
                                    },
                                    e.id,
                                ),
                            ),
                        }),
                    }),
                });
            });
            var Q = i(43861),
                ee = i(46886),
                et = i.n(ee);
            let ei = (0, x.PA)((e) => {
                    let { playlists: t = [] } = e;
                    return (0, r.jsx)(z.F, {
                        blockId: Y.U.PLAYLISTS,
                        blockType: Y.U.PLAYLISTS,
                        blockPosX: 1,
                        blockPosY: 1,
                        objectsCount: t.length,
                        children: (0, r.jsx)('div', {
                            className: et().root,
                            children: (0, r.jsx)('div', {
                                className: et().content,
                                'aria-labelledby': 'post-page-header',
                                tabIndex: 0,
                                children: t.map((e, t) =>
                                    (0, r.jsx)(
                                        W.B,
                                        {
                                            objectType: A.DomainObjectType.Playlist,
                                            objectId: e.id,
                                            objectPosX: 1,
                                            objectPosY: t + 1,
                                            children: (0, r.jsx)(Q.B, { playbackBlockId: '', className: et().item, playlist: e, contentLinesCount: 3 }, e.id),
                                        },
                                        e.id,
                                    ),
                                ),
                            }),
                        }),
                    });
                }),
                er = (0, x.PA)((e) => {
                    let { promoId: t } = e,
                        i = (0, s.s)(a.n.POST),
                        o = (0, N.W)(),
                        { contentScrollRef: c, setContentScrollRef: d } = (0, E.g)();
                    (i.isNotFound && (0, l.notFound)(), (0, O.J)(i.isResolved));
                    let g = (0, n.useMemo)(() => {
                        if (i.isLoading) return (0, r.jsx)(U, {});
                        switch (i.promotionType) {
                            case u.Q.ARTISTS:
                                return (0, r.jsx)(Z, { artists: i.artists });
                            case u.Q.ALBUMS:
                                return (0, r.jsx)($, { albums: i.albums });
                            case u.Q.PLAYLISTS:
                                return (0, r.jsx)(ei, { playlists: i.playlists });
                            default:
                                (0, l.notFound)();
                        }
                    }, [i.albums, i.artists, i.isLoading, i.playlists, i.promotionType]);
                    return (t && i.isNeededToLoad && (0, n.use)(i.getData({ promoId: t })), i.isSomethingWrong)
                        ? (0, r.jsx)(S.SomethingWentWrong, {})
                        : (0, r.jsx)(P.a, {
                              shouldTrackIncomingDeeplink: !0,
                              pageId: A.AppScreen.Post,
                              pageIdForFrom: I.b.POST,
                              children: (0, r.jsx)(L.h, {
                                  scrollElement: c,
                                  outerTitle: i.title || void 0,
                                  children: (0, r.jsxs)('div', {
                                      className: F().root,
                                      children: [
                                          (0, r.jsx)(R.Y, {
                                              variant: R.V.TEXT,
                                              withForwardControl: !1,
                                              withBackwardControl: o.canBack,
                                              children: i.title
                                                  ? (0, r.jsx)(K.t, { id: 'post-header', variant: 'h2', weight: 'bold', size: 'xl', lineClamp: 1, children: i.title })
                                                  : (0, r.jsx)(j.W, { className: F().shimmerTitle, radius: 'l' }),
                                          }),
                                          (0, r.jsx)(C.N, {
                                              containerClassName: (0, T.$)(F().scrollContainer, F().important),
                                              className: F().scrollableContainer,
                                              ref: d,
                                              children: (0, r.jsx)('div', { className: F().container, children: g }),
                                          }),
                                      ],
                                  }),
                              }),
                          });
                }),
                en = () => {
                    let e = (0, N.W)();
                    return (0, r.jsx)(L.h, {
                        scrollElement: null,
                        children: (0, r.jsxs)('div', {
                            className: F().root,
                            children: [
                                (0, r.jsx)(R.Y, {
                                    variant: R.V.TEXT,
                                    withForwardControl: !1,
                                    withBackwardControl: e.canBack,
                                    children: (0, r.jsx)(j.W, { className: F().shimmerTitle, radius: 'l' }),
                                }),
                                (0, r.jsx)(C.N, {
                                    containerClassName: (0, T.$)(F().scrollContainer, F().important),
                                    className: F().scrollableContainer,
                                    children: (0, r.jsx)('div', { className: F().container, children: (0, r.jsx)(U, {}) }),
                                }),
                            ],
                        }),
                    });
                },
                el = () => {
                    let e = (0, l.useSearchParams)().get('promoId');
                    return (
                        e || (0, l.notFound)(),
                        (0, r.jsx)(f, { children: (0, r.jsx)(n.Suspense, { fallback: (0, r.jsx)(en, {}), children: (0, r.jsx)(er, { promoId: e }) }) })
                    );
                };
        },
        4370: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => n });
            var r = i(67174);
            let n = {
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
        6215: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => n });
            var r = i(88572);
            let n = (e) => ''.concat(r._.ARTIST_ITEM).concat(e);
        },
        6322: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => s });
            var r = i(88800),
                n = i(15077),
                l = i(33719);
            let s = (e) => {
                let { playlist: t, closeToast: i } = e;
                return (0, r.jsx)(l.k, {
                    closeToast: i,
                    entityVariant: n.c.PLAYLIST,
                    entityUrl: t.url,
                    coverUri: t.coverUri,
                    entityTitle: t.title,
                    isPinned: t.isPinned,
                    radius: 's',
                });
            };
        },
        8203: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => s });
            var r = i(89625),
                n = i(48109),
                l = i(57285);
            let s = function (e) {
                var t, i, s;
                let { mapArtists: a = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                return {
                    // for PulseSync: BEGIN album id metadata fallback
                    id: Number(e.id),
                    // for PulseSync: END album id metadata fallback
                    title: e.title,
                    artists: a ? (null == (t = e.artists) ? void 0 : t.map(r.G)) : void 0,
                    // for PulseSync: BEGIN album coverUri metadata fallback
                    coverUri: e.coverUri ?? e.ogImage ?? e.cover?.uri ?? e.cover?.prefix,
                    // for PulseSync: END album coverUri metadata fallback
                    type: e.type,
                    year: e.year,
                    version: e.version,
                    genre: e.genre,
                    likesCount: e.likesCount,
                    averageColor: (0, n.Q)(e.derivedColors),
                    isAvailable: !!e.available,
                    trackPosition: e.trackPosition,
                    disclaimers: e.disclaimers,
                    trackCount: e.trackCount,
                    availableForPremiumUsers: e.availableForPremiumUsers,
                    availableForOptions: e.availableForOptions || [],
                    bestAlbumTracks: e.bests,
                    durationSec: e.durationSec,
                    actionButton: e.actionButton ? { text: (i = e.actionButton).text, url: null != (s = i.webUrl) ? s : '', color: i.color } : void 0,
                    trailer: (0, l.n)(e.trailer),
                    listeningFinished: !!e.listeningFinished,
                };
            };
        },
        8413: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => n });
            var r = i(64485);
            let n = (e) => e === r._.PODCAST || e === r._.AUDIOBOOK || e === r._.FAIRY_TALE;
        },
        9023: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 1668));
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
        12906: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => l });
            var r = i(40753),
                n = i(57285);
            let l = (e) => {
                let t = (0, n.n)(e);
                return (0, r.wg)(t);
            };
        },
        14847: (e, t, i) => {
            'use strict';
            i.d(t, { SomethingWentWrong: () => L });
            var r = i(88800),
                n = i(65724),
                l = i(84961),
                s = i(53548),
                a = i(74648);
            i(30282);
            var o = i(80822),
                c = i(78126),
                u = i(17533),
                d = i(37848),
                g = i(31006),
                m = i(19696),
                v = i(97674),
                y = i(24767),
                p = i(44230),
                _ = i(4370),
                b = i(72288),
                h = i(97956),
                k = i(16689),
                f = i(74402),
                T = i(78940);
            let x = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var A = i(96856),
                P = i.n(A);
            let C = (0, l.PA)((e) => {
                let { className: t, withBackwardControl: i = !0, onBack: l } = e,
                    { slam: s } = (0, b.g)(),
                    { contentRef: o } = (0, p.g)(),
                    c = (0, T.Z)(_.Z.mymusicDownloadsTracks.href);
                return (0, r.jsxs)('div', {
                    className: (0, n.$)(P().root, t),
                    children: [
                        i &&
                            (0, r.jsx)(k.L, {
                                withBackwardFallback: '/',
                                className: (0, n.$)(P().navigation, { [P().navigation_desktop]: !o }),
                                withForwardControl: !1,
                                onBackwardClick: l,
                            }),
                        (0, r.jsxs)('div', {
                            className: (0, n.$)(P().content, { [P().content_shrink]: !i }),
                            children: [
                                (0, r.jsx)(f._, { className: P().image, src: x.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, r.jsxs)('div', {
                                    className: P().message,
                                    children: [
                                        (0, r.jsx)(v.t, {
                                            className: P().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, r.jsx)(a.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, r.jsx)(y.t, {
                                            className: P().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, r.jsx)(a.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                s.hasDownloadedTracks &&
                                    (0, r.jsx)(g.t, {
                                        className: P().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, r.jsx)(y.t, {
                                            className: P().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, r.jsx)(a.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var j = i(9184),
                K = i.n(j);
            let S = (0, l.PA)((e) => {
                    let { className: t, withBackwardControl: i = !0, onBack: l } = e,
                        d = (0, s.useContext)(b.P),
                        { contentRef: f } = (0, p.g)(),
                        T = null == d ? void 0 : d.experiments.checkExperiment(h.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let x = (0, u.I)(),
                        A = (0, s.useCallback)(() => {
                            (x({
                                actionType: o.ActionType.Refresh,
                                userInteractionType: o.UserInteractionType.Tap,
                                entityType: o.EntityTypes.Error,
                                entityId: o.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = _.Z.main.href));
                        }, [x]);
                    return T
                        ? (0, r.jsx)(C, { className: t, withBackwardControl: i, onBack: l })
                        : (0, r.jsxs)('div', {
                              className: (0, n.$)(K().root, t),
                              children: [
                                  i &&
                                      (0, r.jsx)(k.L, {
                                          withBackwardFallback: '/',
                                          className: (0, n.$)(K().navigation, { [K().navigation_desktop]: !f }),
                                          withForwardControl: !1,
                                          onBackwardClick: l,
                                      }),
                                  (0, r.jsxs)('div', {
                                      className: (0, n.$)(K().content, { [K().content_shrink]: !i }),
                                      children: [
                                          (0, r.jsx)(m.t, { className: K().icon, variant: 'attention', size: 'xxl' }),
                                          (0, r.jsx)(v.t, {
                                              className: (0, n.$)(K().title, K().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, r.jsx)(a.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, r.jsxs)(y.t, {
                                              className: (0, n.$)(K().text, K().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, r.jsx)(a.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, r.jsx)(g.t, {
                                              onClick: A,
                                              className: K().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, r.jsxs)(y.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, r.jsx)(a.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                L = (e) =>
                    (0, r.jsx)(d.a, {
                        pageId: o.AppScreen.ErrorScreen,
                        pageStyle: o.PageStyles.Fullscreen,
                        pagePlacement: o.PagePlacements.Fullscreen,
                        mainObjectType: o.DomainObjectType.NonApplicable,
                        mainObjectId: o.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, r.jsx)(S, { ...e }),
                    });
            L.displayName = 'SomethingWentWrong';
        },
        16818: (e, t, i) => {
            'use strict';
            i.d(t, { Y: () => o });
            var r = i(53647),
                n = i(4086),
                l = i(41928),
                s = i(65523),
                a = i(57448);
            let o = () => {
                let e = (0, l.N)(),
                    t = e.get(n.oo),
                    i = e.get(n.QG),
                    o = e.get(n.uM),
                    c = e.get(n.ff),
                    u = e.get(n.V4),
                    d = e.get(n.P0),
                    g = (0, a.f)(),
                    m = (0, s.U)(),
                    v = (0, l.N)().get(n.TK),
                    y = e.get(n.ni),
                    p = e.get(n.RD),
                    _ = new r.si(),
                    b = new r.fW();
                return {
                    ...g,
                    acqOffers: o,
                    disclaimerDictionary: c,
                    logger: m,
                    modelActionsLogger: v,
                    localStorage: _,
                    sessionStorage: b,
                    containerStorage: t,
                    authorization: i,
                    config: u,
                    clientSafeConfig: d,
                    landingSdk: y,
                    tagSandbox: p,
                };
            };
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
        18243: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => n });
            var r = i(88572);
            let n = (e) => {
                let { uid: t, kind: i } = e;
                return ''.concat(r._.PLAYLIST_ITEM).concat(t, '_').concat(i);
            };
        },
        20775: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => n });
            var r = i(62837);
            let n = (e, t) => !e && !!(t && (0, r.Ve)(t, r.Yw.MODAL));
        },
        21256: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => F });
            var r = i(88800),
                n = i(65724),
                l = i(84961),
                s = i(53548),
                a = i(50987),
                o = i(80822),
                c = i(84807),
                u = i(7600),
                d = i(52104),
                g = i(17392),
                m = i(18593),
                v = i(18755),
                y = i(65840),
                p = i(71142),
                _ = i(19696),
                b = i(15757),
                h = i(24767),
                k = i(91959),
                f = i(64207),
                T = i(77455),
                x = i(5407),
                A = i(57934),
                P = i(84384),
                C = i(4795),
                j = i(78940),
                K = i(55693),
                S = i(39079),
                L = i(72288),
                I = i(81877),
                N = i(49738),
                E = i(91292),
                O = i(56862),
                R = i(16704),
                w = i(56446),
                D = i(36207),
                M = i(48427),
                U = i(93434),
                B = i.n(U);
            let F = (0, l.PA)((e) => {
                let { artist: t, className: i, children: l, contentLinesCount: U, playbackBlockId: F, topTitleElement: z, bottomTitleElement: W } = e,
                    G = (0, c.D)(),
                    {
                        trailer: Y,
                        user: X,
                        paywall: { modal: H },
                    } = (0, L.g)(),
                    { from: $, utmLink: V } = (0, P.f)({ blockId: F, contextId: t.id, contextType: m.K.Artist }),
                    { formatMessage: q } = (0, a.A)(),
                    [J, Z] = (0, s.useState)(!1),
                    [Q, ee] = (0, s.useState)(!1),
                    [et, ei] = (0, s.useState)(!1),
                    { sendLikeSearchFeedback: er, sendNavigateSearchFeedback: en, sendPlaySearchFeedback: el } = (0, K.z)(),
                    es = (0, u.S)(),
                    ea = (0, d.g)(),
                    eo = (0, f.K)(t),
                    ec = (0, T.A)(t),
                    { id: eu, name: ed, coverUri: eg, isLiked: em } = t,
                    ev = (0, j.Z)(t.url),
                    [ey, ep] = (0, s.useState)(!1),
                    e_ = (0, A.F)(),
                    eb = (0, x.P)(),
                    eh = (0, v.c)((e) => {
                        if ((e.stopPropagation(), eb())) return void e.preventDefault();
                        (Y.openArtistTrailer(t.id), e_(o.DomainObjectType.Artist, t.id));
                    }),
                    ek = (0, s.useMemo)(() => {
                        let e = q({ id: 'entity-names.artist-name' }, { artistName: ed }),
                            t = em ? q({ id: 'entity-names.has-your-like' }) : '';
                        return ''.concat(e, ' ').concat(t);
                    }, [ed, em, q]),
                    { isPlaying: ef, togglePlay: eT } = (0, S.D)({
                        playContextParams: { contextData: { type: m.K.Artist, meta: { id: Number(eu) }, from: $, utmLink: V }, loadContextMeta: !0 },
                    }),
                    ex = (0, k.S)({ artist: t, callback: ev }),
                    eA = (0, k.S)({ artist: t, callback: eT }),
                    eP = (0, v.c)((e) => {
                        (null == en || en(), es({ to: o.AppScreen.ArtistScreen }), ex(e));
                    }),
                    eC = (0, C.N)(),
                    ej = (0, v.c)(() => {
                        if (!eb()) {
                            if (eC) return void H.open();
                            (J || ef || (Z(!0), null == el || el()), eA(), ef || ea());
                        }
                    }),
                    eK = (0, v.c)(() => {
                        (Q || em || (ee(!0), null == er || er()), eo());
                    }),
                    eS = (0, v.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    eL = (0, v.c)((e) => {
                        (ei(e), ep(e));
                    }),
                    eI = (0, s.useMemo)(
                        () =>
                            (0, r.jsx)(
                                M.g,
                                {
                                    artist: t,
                                    onOpenChange: eL,
                                    open: et,
                                    onClick: eS,
                                    className: (0, n.$)(B().menuButton, B().control),
                                    size: 's',
                                    icon: (0, r.jsx)(_.t, { size: 'xxs', variant: 'more' }),
                                    'data-test-id': g.Kq.artist.ARTIST_CONTEXT_MENU_BUTTON,
                                },
                                t.getKey('ArtistContextMenu'),
                            ),
                        [t, eS, eL, et],
                    ),
                    eN = (0, s.useMemo)(() => {
                        var e;
                        if (null == t || null == (e = t.trailer) ? void 0 : e.isAvailable)
                            return (0, r.jsx)(
                                D.n,
                                {
                                    children: (0, r.jsx)(w.k, {
                                        className: (0, n.$)(B().trailerButton, B().control),
                                        radius: 'round',
                                        size: 's',
                                        iconSize: 'xxs',
                                        onClick: eh,
                                    }),
                                },
                                t.getKey('ArtistCardTrailerTooltip'),
                            );
                    }, [t, eh]),
                    eE = (0, s.useMemo)(
                        () =>
                            (0, r.jsx)(
                                O.O,
                                { onClick: ec, isPinned: t.isPinned, className: (0, n.$)(B().pinButton, B().control), withRipple: !1 },
                                t.getKey('PinButton'),
                            ),
                        [t, ec],
                    ),
                    eO = (0, y.L)(() => {
                        if (t.isAvailable)
                            return (0, r.jsx)(
                                p.h,
                                {
                                    isVisible: et || ey,
                                    className: B().controls,
                                    radius: 'round',
                                    playControl: (0, r.jsx)(
                                        R.D,
                                        {
                                            buttonVariant: 'default',
                                            withHover: !1,
                                            className: (0, n.$)(B().playButton, B().control),
                                            iconSize: 'xl',
                                            variant: 'filled',
                                            onClick: ej,
                                            isPlaying: ef,
                                            disabled: !t.isAvailableForPlaying,
                                        },
                                        t.getKey('PlayButton'),
                                    ),
                                    likeControl: (0, r.jsx)(
                                        N.c,
                                        {
                                            className: (0, n.$)(B().likeButton, B().control),
                                            isLiked: em,
                                            onClick: eK,
                                            variant: 'default',
                                            size: 's',
                                            iconSize: 'xxs',
                                            disabled: !X.isAuthorized,
                                        },
                                        t.getKey('LikeButton'),
                                    ),
                                    menuControl: eI,
                                    pinControl: eE,
                                    trailerControl: eN,
                                },
                                t.getKey('ArtistCardControls'),
                            );
                    }),
                    eR = (0, s.useMemo)(
                        () =>
                            (0, r.jsx)(b.t, {
                                className: B().cover,
                                radius: 'round',
                                withShadow: !0,
                                'data-test-id': g.Kq.artist.ARTIST_CARD,
                                children: (0, r.jsxs)('div', {
                                    className: B().coverBlock,
                                    onClick: eP,
                                    children: [
                                        (0, r.jsx)(I.B, {
                                            className: B().image,
                                            src: eg,
                                            size: 200,
                                            fit: 'cover',
                                            alt: ek,
                                            withAvatarReplace: !0,
                                            isAvailable: t.isAvailable,
                                            'aria-hidden': !0,
                                        }),
                                        eO,
                                    ],
                                }),
                            }),
                        [eP, eg, ek, t.isAvailable, eO],
                    );
                return (0, r.jsx)(p.M, {
                    ref: G,
                    className: (0, n.$)(B().root, i),
                    textPosition: 'center',
                    'aria-label': ek,
                    title: (0, r.jsxs)(r.Fragment, {
                        children: [
                            z,
                            (0, r.jsx)(h.t, {
                                variant: 'div',
                                type: 'entity',
                                size: 's',
                                weight: 'medium',
                                lineClamp: 2,
                                'aria-hidden': !0,
                                children: (0, r.jsx)(E.N, {
                                    className: B().titleLink,
                                    href: t.url,
                                    tabIndex: -1,
                                    'aria-label': ek,
                                    onClick: eP,
                                    'data-test-id': g.Kq.artist.ARTIST_TITLE,
                                    children: ed,
                                }),
                            }),
                            W,
                        ],
                    }),
                    srTitle: (0, r.jsx)(E.N, { className: B().srTitleLink, href: t.url, onClick: eP, children: ek }),
                    contentLinesCount: U,
                    view: eR,
                    'data-test-id': g.Kq.artist.ARTIST_ITEM,
                    children: l,
                });
            });
        },
        23744: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => a });
            var r = i(40753),
                n = i(50633);
            let l = ['Safari', 'MobileSafari'],
                s = ['iOS', 'MacOS'],
                a = r.gK.model('DomainTrailerEntity', { available: r.gK.boolean }).views((e) => ({
                    get isAvailable() {
                        if (!(0, r._n)(e)) return !1;
                        let { settings: t } = (0, n.M)(e);
                        if (
                            !(null == t ? void 0 : t.browserInfo) ||
                            ((e) => {
                                let t = e.version ? Number(e.version.split('.')[0]) : void 0;
                                return !!(e.name && l.includes(e.name) && e.OSFamily && s.includes(e.OSFamily) && t && t < 18);
                            })(t.browserInfo)
                        )
                            return !1;
                        return e.available;
                    },
                }));
        },
        24460: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => g });
            var r = i(88800),
                n = i(96706),
                l = i(53548),
                s = i(50987),
                a = i(29595),
                o = i(74965),
                c = i(72288),
                u = i(66943),
                d = i(6322);
            let g = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, o.l)(),
                    { formatMessage: g } = (0, s.A)(),
                    [m, v] = (0, l.useState)(!1);
                return (0, l.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, r.jsx)(u.h, { error: g({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: a.u.ERROR });
                    if (m) return;
                    let l = { ...(0, n.HO)(e), url: e.url, isPinned: !e.isPinned };
                    v(!0);
                    let s = await e.togglePin();
                    (v(!1),
                        s
                            ? i((0, r.jsx)(d.l, { playlist: l }), { containerId: a.u.INFO })
                            : i((0, r.jsx)(u.h, { error: g({ id: 'error-messages.error-during-action' }) }), { containerId: a.u.ERROR }));
                }, [t.isAuthorized, m, e, i, g]);
            };
        },
        24739: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => k });
            var r = i(40753),
                n = i(80822),
                l = i(64485),
                s = i(7887),
                a = i(19388),
                o = i(90544),
                c = i(62390),
                u = i(88797),
                d = i(50633),
                g = i(85587),
                m = i(62697),
                v = i(23744),
                y = i(97335),
                p = i(38514),
                _ = i(88943),
                b = i(8413);
            let h = r.gK.model('AlbumActionButton', { text: r.gK.string, url: r.gK.string, color: r.gK.string }),
                k = r.gK
                    .compose(
                        r.gK.model({
                            id: r.gK.number,
                            title: r.gK.string,
                            artists: r.gK.maybe(r.gK.array(o.P)),
                            chart: r.gK.maybe(c.I),
                            type: r.gK.maybe(r.gK.enumeration(Object.values(l._))),
                            coverUri: r.gK.maybe(r.gK.string),
                            averageColor: r.gK.maybe(r.gK.string),
                            year: r.gK.maybe(r.gK.number),
                            version: r.gK.maybe(r.gK.string),
                            isAvailable: r.gK.optional(r.gK.boolean, !0),
                            availableForOptions: r.gK.maybe(r.gK.frozen()),
                            availableForPremiumUsers: r.gK.maybe(r.gK.boolean),
                            bookmateOptionRequired: r.gK.maybe(r.gK.boolean),
                            genre: r.gK.maybe(r.gK.string),
                            trackPosition: r.gK.maybe(r.gK.frozen()),
                            trackCount: r.gK.maybe(r.gK.number),
                            bestAlbumTracks: r.gK.maybe(r.gK.frozen()),
                            trailer: r.gK.maybe(v.a),
                            durationSec: r.gK.maybe(r.gK.number),
                            listeningFinished: r.gK.maybe(r.gK.boolean),
                            releaseDate: r.gK.maybe(r.gK.string),
                            actionButton: r.gK.maybe(h),
                        }),
                        y.t,
                        m.E,
                    )
                    .views((e) => {
                        let t = {
                            get artistNames() {
                                var i;
                                return null == (i = e.artists) ? void 0 : i.map((e) => e.name).join(', ');
                            },
                            get artistName() {
                                var a, o, c, m;
                                if (null == (o = e.artists) || null == (a = o[0]) ? void 0 : a.various) return;
                                return null == (m = e.artists) || null == (c = m[0]) ? void 0 : c.name;
                            },
                            get artistIds() {
                                var v;
                                return null == (v = e.artists) ? void 0 : v.map((e) => e.id);
                            },
                            get artistId() {
                                var y, h;
                                return null == (h = e.artists) || null == (y = h[0]) ? void 0 : y.id;
                            },
                            get url() {
                                let { href: t } = (0, p.L)(e.id);
                                return t;
                            },
                            get isLiked() {
                                if (!(0, r._n)(e)) return !1;
                                let { library: t } = (0, d.M)(e);
                                return null == t ? void 0 : t.isAlbumLiked(e.id);
                            },
                            get pinId() {
                                return (0, _.i)(e.id);
                            },
                            get seeds() {
                                return ['album:'.concat(e.id)];
                            },
                            get isAlbum() {
                                return e.type === l._.ALBUM || e.type === l._.SINGLE;
                            },
                            get isPodcast() {
                                return e.type === l._.PODCAST;
                            },
                            get isAudiobook() {
                                return e.type === l._.AUDIOBOOK;
                            },
                            get isFairyTale() {
                                return e.type === l._.FAIRY_TALE;
                            },
                            get isNonMusic() {
                                if (!(0, r._n)(e)) return !1;
                                return (0, b.a)(e.type);
                            },
                            get mainObjectType() {
                                if (t.isPodcast) return n.DomainObjectType.Podcast;
                                if (t.isAudiobook || t.isFairyTale) return n.DomainObjectType.Audiobook;
                                return n.DomainObjectType.Album;
                            },
                            get isPinned() {
                                if (!(0, r._n)(e)) return !1;
                                let { pinsCollection: t } = (0, d.M)(e);
                                return t.isPinned(this.pinId);
                            },
                            get isCoverRestrictedByContentSettings() {
                                if (!(0, r._n)(e) || t.isFairyTale || !(0, u.y)(e.disclaimers)) return !1;
                                return (0, d.M)(e).settings.isContentRestrictionActive;
                            },
                            get isLegalRejected() {
                                if (!(0, r._n)(e)) return !1;
                                return e.getIsLegalRejected(e.isAvailable);
                            },
                            get isUnsafeLegal() {
                                if (!(0, r._n)(e)) return !1;
                                return e.getIsUnsafeLegal(e.isAvailable);
                            },
                            get isAvailableOnlyForPlus() {
                                var k;
                                return !e.isAvailable && (e.availableForPremiumUsers || !!(null == (k = e.availableForOptions) ? void 0 : k.includes(s.E.BOOKMATE)));
                            },
                            get shouldShowBooksBadge() {
                                var f;
                                return !!(
                                    e.bookmateOptionRequired ||
                                    (!e.availableForPremiumUsers && (null == (f = e.availableForOptions) ? void 0 : f.includes(s.E.BOOKMATE)))
                                );
                            },
                            getDisclaimerEntityRef: (i) => ({ entityType: null != i ? i : t.isPodcast ? g.n.PODCAST : g.n.ALBUM, entityId: e.id }),
                        };
                        return t;
                    })
                    .actions((e) => ({
                        toggleLike: (0, r.L3)(function* () {
                            if (!(0, r._n)(e)) return;
                            let { library: t, user: i } = (0, d.M)(e);
                            if (i.isAuthorized) {
                                let n = yield t.toggleAlbumLike({ entityId: e.id, userId: i.account.data.uid });
                                return ((0, r._n)(e) && n === a.f.OK && (e.isLiked ? e.likePending() : e.unlikePending()), n);
                            }
                        }),
                        togglePin: (0, r.L3)(function* () {
                            if (!(0, r._n)(e)) return;
                            let { pinsCollection: t, user: i } = (0, d.M)(e);
                            if (i.isAuthorized) return yield t.toggleAlbumPin({ id: e.id }, e.pinId);
                        }),
                        getKey: (t) => ''.concat(t, '_').concat(e.id),
                        updateFinished: (t) => {
                            e.listeningFinished = t;
                        },
                    }))
                    // for PulseSync: BEGIN attach addon album metadata actions
                    .actions(i(999994).metadataModelActions('album'))
                    // for PulseSync: END attach addon album metadata actions
                    .named('AlbumModel');
        },
        30832: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => s });
            var r = i(88800),
                n = i(15077),
                l = i(42729);
            let s = (e) => {
                let { playlist: t, closeToast: i } = e;
                return (0, r.jsx)(l.O, {
                    entityVariant: n.c.PLAYLIST,
                    entityUrl: t.url,
                    collectionUrl: '/collection',
                    entityTitle: t.title,
                    isLiked: t.isLiked,
                    closeToast: i,
                    coverUri: t.coverUri,
                });
            };
        },
        31510: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => r });
            let r = (e) => ({ uri: e.uri, color: e.color });
        },
        34407: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => r });
            let r = 100;
        },
        34961: (e, t, i) => {
            'use strict';
            i.d(t, { W: () => p, s: () => _ });
            var r = i(88800),
                n = i(84961),
                l = i(58390),
                s = i(53548),
                a = i(33580),
                o = i(39499),
                c = i(89108),
                u = i(70003),
                d = i(72288),
                g = i(16818);
            (0, n.eO)(!1);
            let m = (0, s.createContext)(null),
                v = (e) => {
                    let { children: t, store: i, storeKey: n } = e,
                        l = (0, s.useMemo)(() => ({ store: i, storeKey: n }), [i, n]);
                    return (0, r.jsx)(m.Provider, { value: l, children: t });
                },
                y = (e) => {
                    let { nonce: t, patchKey: i, patchesRef: n } = e;
                    return (
                        (0, l.useServerInsertedHTML)(() => {
                            let e = n.current;
                            return ((n.current = []), 0 === e.length)
                                ? null
                                : (0, r.jsx)('script', {
                                      'data-csp-hash': !0,
                                      dangerouslySetInnerHTML: {
                                          __html: ((e, t) =>
                                              "\n        window.__PAGE_STATE_PATCHES__ = window.__PAGE_STATE_PATCHES__ || {};\n        window.__PAGE_STATE_PATCHES__['"
                                                  .concat(e, "'] =\n            window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'] || [];\n        window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'].push(")
                                                  .concat((0, a.Gr)(t), ");\n        window.dispatchEvent(new Event('")
                                                  .concat(c.O, "'));\n    "))(i, e),
                                      },
                                      nonce: null != t ? t : void 0,
                                  });
                        }),
                        null
                    );
                },
                p = (e) => {
                    let { createStore: t, patchKey: i } = e,
                        n = () => {
                            var e, t;
                            let r = null != (t = null == (e = window.__PAGE_STATE_PATCHES__) ? void 0 : e[i]) ? t : [];
                            return (window.__PAGE_STATE_PATCHES__ && delete window.__PAGE_STATE_PATCHES__[i], r);
                        };
                    return {
                        pageStoreProvider: (e) => {
                            let { children: l, nonce: s } = e,
                                a = (0, g.Y)(),
                                o = (0, d.g)(),
                                { store: m, patchesRef: p } = (0, u.m)({
                                    createStore: () => t({ ...a, rootStore: o }),
                                    getPendingPatchBatches: n,
                                    patchesUpdatedEventName: c.O,
                                });
                            return (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)(y, { nonce: s, patchKey: i, patchesRef: p }), (0, r.jsx)(v, { store: m, storeKey: i, children: l })],
                            });
                        },
                    };
                };
            function _(e) {
                let { throwOnAbsence: t = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    i = (0, s.useContext)(m);
                if (!i || i.storeKey !== e) {
                    var r;
                    if (!t) return null;
                    throw new o.t('Page store context is missing or has unexpected key', {
                        code: 'E_CONTEXT_PAGE_STORE_NULL',
                        data: { actualStoreKey: null != (r = null == i ? void 0 : i.storeKey) ? r : 'null', expectedStoreKey: e },
                    });
                }
                return i.store;
            }
        },
        38514: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => n });
            var r = i(67174);
            let n = (e) => (0, r.u)('/album/:albumId', { params: { albumId: e } });
        },
        39339: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => _ });
            var r = i(40753),
                n = i(89916),
                l = i(91927),
                s = i(19388),
                a = i(50633),
                o = i(27506),
                c = i(67174),
                u = i(23744),
                d = i(97335),
                g = i(67318),
                m = i(34407),
                v = i(554),
                y = i(18243),
                p = i(99007);
            let _ = r.gK
                .compose(
                    r.gK.model({
                        uuid: r.gK.string,
                        isAvailable: r.gK.boolean,
                        revision: r.gK.maybe(r.gK.number),
                        uid: r.gK.number,
                        kind: r.gK.number,
                        title: r.gK.maybe(r.gK.string),
                        coverUri: r.gK.maybe(r.gK.string),
                        tracksCount: r.gK.maybe(r.gK.number),
                        averageColor: r.gK.maybe(r.gK.string),
                        generatedPlaylistType: r.gK.maybe(r.gK.string),
                        personalColor: r.gK.maybeNull(r.gK.number),
                        visibility: r.gK.maybe(r.gK.string),
                        trailer: r.gK.maybe(u.a),
                    }),
                    d.t,
                )
                .views((e) => ({
                    get key() {
                        return ''.concat(e.uuid, '_').concat(e.uid, '_').concat(e.kind);
                    },
                    get url() {
                        let { href: t } = (0, c.u)('/playlists/:playlistUuid', { params: { playlistUuid: e.uuid } });
                        return t;
                    },
                    get isLikesCountHidden() {
                        return e.kind === p.j.LIKE || e.kind === p.j.CHART || e.generatedPlaylistType;
                    },
                    get isFavouritePlaylist() {
                        return e.kind === p.j.LIKE;
                    },
                    get isPublic() {
                        return e.visibility === l.L.PUBLIC;
                    },
                    get isLiked() {
                        if (!(0, r._n)(e)) return !1;
                        let { library: t } = (0, a.M)(e);
                        return t.isPlaylistLiked((0, v.m)(e));
                    },
                    get pinId() {
                        return (0, y.f)(e);
                    },
                    get id() {
                        return (0, v.m)(e);
                    },
                    get isPinned() {
                        if (!(0, r._n)(e)) return !1;
                        let { pinsCollection: t } = (0, a.M)(e);
                        return t.isPinned(this.pinId);
                    },
                    get isOwnPlaylist() {
                        let { user: t } = (0, a.M)(e);
                        return !!(t.isAuthorized && e.uid && t.account.data.uid && e.uid === t.account.data.uid);
                    },
                    get canUserChange() {
                        if (!(0, r._n)(e)) return !1;
                        return this.isOwnPlaylist && !this.isFavouritePlaylist;
                    },
                    get isOwnFavouritePlaylist() {
                        if (!(0, r._n)(e)) return !1;
                        return this.isFavouritePlaylist && this.isOwnPlaylist;
                    },
                }))
                .actions((e) => ({
                    toggleLike: (0, r.L3)(function* () {
                        if (!(0, r._n)(e)) return;
                        let { library: t, user: i } = (0, a.M)(e);
                        if (i.isAuthorized) {
                            let n = yield t.togglePlaylistLike({ userId: i.account.data.uid, entityId: e.id, ownerId: e.uid, kindId: e.kind });
                            return ((0, r._n)(e) && n === s.f.OK && (e.isLiked ? e.likePending() : e.unlikePending()), n);
                        }
                    }),
                    togglePin: (0, r.L3)(function* () {
                        if (!(0, r._n)(e)) return;
                        let { pinsCollection: t, user: i } = (0, a.M)(e);
                        if (i.isAuthorized) return yield t.togglePlaylistPin({ uid: e.uid, kind: e.kind }, e.pinId);
                    }),
                    changePlaylist: (0, r.L3)(function* (t) {
                        if (!(0, r._n)(e)) return g.Y.ERROR;
                        let { usersResource: i, modelActionsLogger: l } = (0, r._$)(e);
                        try {
                            var s, a;
                            // for PulseSync: BEGIN preserve playlist revision and availability after edits
                            let result = yield i.changePlaylistRelative({ userId: e.uid, diff: t, revision: null != (s = e.revision) ? s : 0, playlistKind: e.kind });
                            if (!(0, r._n)(e)) return g.Y.ERROR;
                            // for PulseSync: END preserve playlist revision and availability after edits
                            // for PulseSync: BEGIN keep playlist track counts for append-to-end insertion
                            Number.isSafeInteger(result.trackCount) && result.trackCount >= 0 && (e.tracksCount = result.trackCount);
                            // for PulseSync: END keep playlist track counts for append-to-end insertion
                            // for PulseSync: BEGIN preserve playlist revision and availability after edits
                            return ((e.revision = result.revision), (e.isAvailable = null == (a = result.available) || a), g.Y.OK);
                            // for PulseSync: END preserve playlist revision and availability after edits
                        } catch (e) {
                            if ((l.error(e), e && 'object' == typeof e && 'statusCode' in e && e.statusCode === n.X1.PRECONDITION_FAILED)) return g.Y.RELOAD;
                            return g.Y.ERROR;
                        }
                    }),
                    changeTitle: (0, r.L3)(function* (t) {
                        if (!(0, r._n)(e)) return o.F.ERROR;
                        if (e.title === t) return o.F.OK;
                        let { usersResource: i, modelActionsLogger: n } = (0, r._$)(e);
                        if (e.canUserChange) {
                            if (t.length < 1 || t.length > m.k) return o.F.ERROR;
                            let r = e.title;
                            e.title = t;
                            try {
                                let n = yield i.changePlaylistTitle({ title: t, userId: e.uid, playlistKind: e.kind });
                                if (!(null == n ? void 0 : n.title)) return ((e.title = r), o.F.ERROR);
                                return ((e.title = n.title), o.F.OK);
                            } catch (t) {
                                ((e.title = r), n.error(t));
                            }
                        }
                        return o.F.ERROR;
                    }),
                    deletePlaylist: (0, r.L3)(function* () {
                        if (!(0, r._n)(e) || !e.canUserChange) return o.F.ERROR;
                        let { pinsCollection: t } = (0, a.M)(e),
                            { usersResource: i, modelActionsLogger: n } = (0, r._$)(e);
                        try {
                            return (yield i.deletePlaylist({ userId: e.uid, playlistKind: e.kind }), t.isPinned(e.pinId) && t.deletePin(e.pinId), o.F.OK);
                        } catch (e) {
                            n.error(e);
                        }
                        return o.F.ERROR;
                    }),
                    toggleVisibility: (0, r.L3)(function* (t) {
                        if (!(0, r._n)(e) || (!e.canUserChange && !e.isOwnFavouritePlaylist)) return o.F.ERROR;
                        let { usersResource: i, modelActionsLogger: n } = (0, r._$)(e),
                            { user: s } = (0, a.M)(e),
                            c = e.visibility,
                            u = e.isPublic ? l.L.PRIVATE : l.L.PUBLIC;
                        t && (u = t);
                        try {
                            return (
                                (e.visibility = u),
                                e.isOwnFavouritePlaylist
                                    ? yield s.setSettings({ userMusicVisibility: u })
                                    : yield i.togglePlaylistVisibility({ visibility: u, userId: e.uid, playlistKind: e.kind }),
                                o.F.OK
                            );
                        } catch (e) {
                            n.error(e);
                        }
                        return ((e.visibility = c), o.F.ERROR);
                    }),
                    // for PulseSync: BEGIN playlist model download-to-file action
                    downloadToFile: (0, r.L3)(function* () {
                        if (!(0, r._n)(e)) return;
                        let { usersResource: resource, modelActionsLogger: logger } = (0, r._$)(e);
                        try {
                            let { tracks = [] } = yield resource.getPlaylistWithTracksIds({
                                userId: String(e.uid),
                                playlistKind: e.kind,
                                resumeStream: !1,
                            });
                            if (!(0, r._n)(e)) return;
                            let trackIds = tracks
                                .map((track) => (null == track?.id ? null : track.albumId ? ''.concat(track.id, ':').concat(track.albumId) : String(track.id)))
                                .filter(Boolean);
                            trackIds.length && window.musicDesktop?.pulsesync.downloads.tracks?.(trackIds, 'playlist', e.title || '');
                        } catch (error) {
                            logger.error(error);
                        }
                    }),
                    // for PulseSync: END playlist model download-to-file action
                    getKey: (t) => ''.concat(t, '_').concat(e.id),
                }));
        },
        43861: (e, t, i) => {
            'use strict';
            i.d(t, { B: () => ei });
            var r = i(88800),
                n = i(65724),
                l = i(84961),
                s = i(53548),
                a = i(50987),
                o = i(80822),
                c = i(84807),
                u = i(7600),
                d = i(52104),
                g = i(17392),
                m = i(18593),
                v = i(18755),
                y = i(65840),
                p = i(71142),
                _ = i(19696),
                b = i(15757),
                h = i(24767),
                k = i(13946),
                f = i(85902),
                T = i(24460),
                x = i(5407),
                A = i(57934),
                P = i(84384),
                C = i(4795),
                j = i(78940),
                K = i(55693),
                S = i(39079),
                L = i(72288),
                I = i(86298),
                N = i(81877),
                E = i(49738),
                O = i(91292),
                R = i(56862),
                w = i(16704),
                D = i(56446),
                M = i(36207),
                U = i(47513),
                B = i(31266),
                F = i(94394),
                z = i(42551),
                W = i(48749),
                G = i(22505),
                Y = i(95210),
                X = i(46936),
                H = i(97956),
                $ = i(93091),
                V = i(27817),
                q = i(9618),
                J = i(15425);
            // for PulseSync: BEGIN import the download icon for playlist menu actions
            var pulseSyncPlaylistDownloadIcons = _;
            // for PulseSync: END import the download icon for playlist menu actions
            // for PulseSync: BEGIN imports for native addon context menu items
            var pulseSyncMenuJsx = r,
                pulseSyncMenuItems = z,
                pulseSyncMenuIcons = pulseSyncPlaylistDownloadIcons;
            // for PulseSync: END imports for native addon context menu items
            // for PulseSync: BEGIN refresh the playlist menu when native addon slots change
            const PulseSyncPlaylistMenuItems = (0, l.PA)(({ inject, items }) => {
                const [, refresh] = (0, s.useReducer)((revision) => revision + 1, 0);
                (0, s.useEffect)(() => {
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
            let Z = (0, l.PA)((e) => {
                    let { playlist: t } = e,
                        { trailer: i } = (0, L.g)(),
                        { shouldShowBuySubscriptionModal: n, showBuySubscriptionModal: l } = (0, q.q)(),
                        s = (0, x.P)(),
                        a = (0, u.S)(),
                        c = (0, v.c)(() => {
                            if (n) return void l();
                            s() || (i.openPlaylistTrailer(t.id), a({ to: o.AppScreen.TrailerScreen }));
                        });
                    return (0, r.jsx)(J.N, { onClick: c, disabled: !t.isAvailable });
                }),
                Q = (0, l.PA)((e) => {
                    var t;
                    let { playlist: i, onOpenChange: n, open: l, ...s } = e,
                        {
                            experiments: c,
                            settings: { isMobile: u },
                            user: d,
                        } = (0, L.g)(),
                        m = (0, f.K)(i),
                        v = (0, T.A)(i),
                        { formatMessage: y } = (0, a.A)(),
                        p = c.checkExperiment(H.z.WebEditorsFeatures, 'on'),
                        _ = (0, W.A)({ entityVariant: X.D.PLAYLIST, urlParams: { id: i.uid, kind: i.kind } });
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
                                            n?.(!1);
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
                        (0, Y.N)(l),
                        (0, r.jsxs)(z.W1, {
                            title: i.title,
                            onOpenChange: n,
                            open: l,
                            offsetOptions: 10,
                            isMobile: u,
                            ariaLabel: y({ id: 'interface-actions.context-menu' }),
                            containerDataTestId: g.Kq.playlist.PLAYLIST_CONTEXT_MENU,
                            ...s,
                            // for PulseSync: BEGIN inject native addon items into the playlist context menu
                            children: pulseSyncRenderMenuItems(pulseSyncInjectPlaylistMenuItems, [
                                p && (0, r.jsx)(G.d, { entityVariant: X.D.PLAYLIST, adminUrl: i.isFavouritePlaylist ? void 0 : _ }),
                                !u && (0, r.jsx)(V.L, { onClick: v, isPinned: i.isPinned }),
                                !i.isFavouritePlaylist && (0, r.jsx)($.T, { onClick: m, isLiked: i.isLiked, disabled: !d.isAuthorized }),
                                // for PulseSync: BEGIN download-to-file action in the playlist context menu
                                (i.tracksCount ?? 1) > 0 &&
                                    (0, r.jsx)(z.Dr, {
                                        onClick: i.downloadToFile,
                                        icon: (0, r.jsx)(pulseSyncPlaylistDownloadIcons.t, { variant: 'download', size: 'xxs' }),
                                        children: 'Скачать в файл',
                                    }),
                                // for PulseSync: END download-to-file action in the playlist context menu
                                (null == (t = i.trailer) ? void 0 : t.isAvailable) &&
                                    (0, r.jsx)(B.F, {
                                        blockType: o.EntityTypes.Menu,
                                        blockId: o.EntityTypes.Menu,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, r.jsx)(F.B, {
                                            objectType: o.DomainObjectType.Playlist,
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
            let ei = (0, l.PA)((e) => {
                let { className: t, playlist: i, children: l, contentLinesCount: B, playbackBlockId: F, customDescription: z, onCoverMouseDown: W } = e,
                    G = (0, c.D)(),
                    {
                        trailer: Y,
                        user: X,
                        paywall: { modal: H },
                    } = (0, L.g)(),
                    { from: $, utmLink: V } = (0, P.f)({ blockId: F, contextId: i.uuid, contextType: m.K.Playlist }),
                    { formatMessage: q } = (0, a.A)(),
                    { sendLikeSearchFeedback: J, sendNavigateSearchFeedback: Z, sendPlaySearchFeedback: ee } = (0, K.z)(),
                    [ei, er] = (0, s.useState)(!1),
                    [en, el] = (0, s.useState)(!1),
                    [es, ea] = (0, s.useState)(!1),
                    eo = (0, U.r)(i),
                    ec = (0, f.K)(i),
                    eu = (0, T.A)(i),
                    ed = (0, u.S)(),
                    eg = (0, d.g)(),
                    em = (0, j.Z)(i.url),
                    ev = (0, A.F)(),
                    ey = (0, x.P)(),
                    ep = (0, v.c)((e) => {
                        if ((e.stopPropagation(), ey())) return void e.preventDefault();
                        (Y.setUtmLink(V), Y.openPlaylistTrailer(i.id), ev(o.DomainObjectType.Playlist, i.id));
                    }),
                    [e_, eb] = (0, s.useState)(!1),
                    { isPlaying: eh, togglePlay: ek } = (0, S.D)({
                        playContextParams: { contextData: { type: m.K.Playlist, meta: { id: i.id, uuid: i.uuid }, from: $, utmLink: V }, loadContextMeta: !0 },
                    }),
                    ef = (0, v.c)(() => {
                        (ed({ to: o.AppScreen.PlaylistScreen }), null == Z || Z());
                    }),
                    eT = (0, v.c)((e) => {
                        (ef(), em(e));
                    }),
                    ex = (0, C.N)(),
                    eA = (0, v.c)(() => {
                        if (!ey()) {
                            if (ex) return void H.open();
                            (ei || eh || (er(!0), null == ee || ee()), ek(), eh || eg());
                        }
                    }),
                    eP = (0, v.c)(() => {
                        (en || i.isLiked || (el(!0), null == J || J()), ec());
                    }),
                    eC = (0, v.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    ej = (0, v.c)((e) => {
                        (ea(e), eb(e));
                    }),
                    eK = (0, s.useMemo)(() => {
                        var e;
                        return z
                            ? (0, r.jsx)(h.t, { variant: 'span', type: 'entity', size: 's', weight: 'medium', lineClamp: 2, children: z }, i.getKey('description'))
                            : (null == (e = i.artists) ? void 0 : e.length)
                              ? (0, r.jsx)(
                                    k.i,
                                    { className: et().artists, artists: i.artists, lineClamp: 1, linkClassName: et().artistLink, captionSize: 's' },
                                    i.getKey('description'),
                                )
                              : void 0;
                    }, [z, i]),
                    eS = (0, y.L)(() => {
                        if (!i.isFavouritePlaylist)
                            return (0, r.jsx)(
                                E.c,
                                {
                                    className: (0, n.$)(et().likeButton, et().control),
                                    isLiked: i.isLiked,
                                    onClick: eP,
                                    variant: 'default',
                                    size: 's',
                                    iconSize: 'xxs',
                                    disabled: !X.isAuthorized,
                                },
                                i.getKey('LikeButton'),
                            );
                    }),
                    eL = (0, s.useMemo)(() => {
                        var e;
                        if (null == i || null == (e = i.trailer) ? void 0 : e.isAvailable)
                            return (0, r.jsx)(
                                M.n,
                                {
                                    children: (0, r.jsx)(
                                        D.k,
                                        { className: (0, n.$)(et().trailerButton, et().control), radius: 'round', size: 's', iconSize: 'xxs', onClick: ep },
                                        i.getKey('TrailerButton'),
                                    ),
                                },
                                i.getKey('PlaylilstCardTrailerTooltip'),
                            );
                    }, [ep, i]),
                    eI = (0, s.useMemo)(
                        () =>
                            (0, r.jsx)(
                                R.O,
                                { onClick: eu, isPinned: i.isPinned, className: (0, n.$)(et().pinButton, et().control), withRipple: !1 },
                                i.getKey('PinButton'),
                            ),
                        [eu, i],
                    ),
                    eN = (0, s.useMemo)(
                        () =>
                            (0, r.jsx)(b.t, {
                                className: et().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': g.Kq.playlist.PLAYLIST_CARD,
                                children: (0, r.jsxs)('div', {
                                    className: et().coverBlock,
                                    onClick: eT,
                                    onMouseDown: W,
                                    children: [
                                        (0, r.jsx)(N.B, {
                                            className: et().image,
                                            src: i.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: eo,
                                            withAvatarReplace: !0,
                                            'aria-hidden': !0,
                                        }),
                                        (0, r.jsx)(p.h, {
                                            isVisible: es || e_,
                                            className: et().controls,
                                            playControl: (0, r.jsx)(
                                                w.D,
                                                {
                                                    className: (0, n.$)(et().playButton, et().control),
                                                    buttonVariant: 'default',
                                                    withHover: !1,
                                                    iconSize: 'xl',
                                                    variant: 'filled',
                                                    onClick: eA,
                                                    isPlaying: eh,
                                                    disabled: !i.isAvailable,
                                                },
                                                i.getKey('PlayButton'),
                                            ),
                                            likeControl: eS,
                                            menuControl: (0, r.jsx)(
                                                Q,
                                                {
                                                    playlist: i,
                                                    onOpenChange: ej,
                                                    open: es,
                                                    onClick: eC,
                                                    className: (0, n.$)(et().menuButton, et().control),
                                                    icon: (0, r.jsx)(_.t, { size: 'xxs', variant: 'more' }),
                                                    size: 's',
                                                    'data-test-id': g.Kq.playlist.PLAYLIST_CONTEXT_MENU_BUTTON,
                                                },
                                                i.getKey('PlaylistContextMenu'),
                                            ),
                                            pinControl: eI,
                                            trailerControl: eL,
                                        }),
                                    ],
                                }),
                            }),
                        [eT, W, i, eo, es, e_, eA, eh, eS, ej, eC, eI, eL],
                    ),
                    eE = !!i.actualLikesCount && !i.isLikesCountHidden;
                return (0, r.jsxs)(p.M, {
                    ref: G,
                    'aria-label': eo,
                    className: (0, n.$)(et().root, t),
                    title: (0, r.jsx)(h.t, {
                        variant: 'div',
                        type: 'entity',
                        size: 's',
                        weight: 'medium',
                        lineClamp: 2,
                        'aria-hidden': !0,
                        'data-test-id': g.Kq.playlist.PLAYLIST_TITLE,
                        children: (0, r.jsx)(O.N, { className: et().titleLink, href: i.url, tabIndex: -1, onClick: ef, children: i.title }),
                    }),
                    srTitle: (0, r.jsx)(O.N, { className: et().srTitleLink, href: i.url, onClick: ef, children: i.title }),
                    contentLinesCount: B,
                    view: eN,
                    description: eK,
                    'data-test-id': g.Kq.playlist.PLAYLIST_ITEM,
                    children: [
                        eE &&
                            (0, r.jsx)(I.x, {
                                ariaLabel: q({ id: 'entity-names.likes-counter' }, { counter: i.actualLikesCount }),
                                likesCount: i.actualLikesCount,
                                isLiked: i.isLiked,
                                handleLikeClick: ec,
                            }),
                        l,
                    ],
                });
            });
        },
        46886: (e) => {
            e.exports = { root: 'PostPlaylists_root__3tea0', content: 'PostPlaylists_content__2fXI5' };
        },
        47513: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => l });
            var r = i(53548),
                n = i(50987);
            let l = (e) => {
                let { formatMessage: t } = (0, n.A)();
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
        48109: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => r });
            let r = (e) => {
                var t, i;
                return 'string' == typeof (null == e ? void 0 : e.average)
                    ? null == e
                        ? void 0
                        : e.average
                    : 'object' == typeof (null == e ? void 0 : e.average) && 'string' == typeof (null == e || null == (t = e.average) ? void 0 : t.color)
                      ? null == e || null == (i = e.average)
                          ? void 0
                          : i.color
                      : '';
            };
        },
        48427: (e, t, i) => {
            'use strict';
            i.d(t, { g: () => ee });
            var r = i(88800),
                n = i(84961),
                l = i(50987),
                s = i(80822),
                a = i(31266),
                o = i(94394),
                c = i(17392),
                u = i(18755),
                d = i(19696),
                g = i(42551),
                m = i(96706),
                v = i(53548),
                y = i(19388),
                p = i(29595),
                _ = i(74965),
                b = i(72288),
                h = i(66943),
                k = i(15757),
                f = i(12737),
                T = i(24767),
                x = i(59304),
                A = i(81877),
                P = i(85074),
                C = i.n(P);
            let j = (e) => {
                let { coverUri: t, title: i, isDisliked: n, closeToast: s } = e,
                    { formatMessage: a } = (0, l.A)(),
                    o = a(n ? { id: 'notifications-info.artist-unavailable-in-recommendations' } : { id: 'notifications-info.artist-available-in-recommendations' });
                return (0, r.jsx)(x.$, {
                    closeToast: s,
                    message: (0, r.jsxs)('div', {
                        className: C().message,
                        children: [
                            (0, r.jsx)(f.t, { children: (0, r.jsx)('p', { role: 'alert', 'aria-label': o }) }),
                            (0, r.jsx)(k.t, {
                                className: C().cover,
                                radius: 'round',
                                children: (0, r.jsx)(A.B, { className: C().image, src: t, alt: i, size: 100, fit: 'cover', withAvatarReplace: !0 }),
                            }),
                            (0, r.jsx)(T.t, { className: C().text, variant: 'div', type: 'controls', size: 'm', 'aria-hidden': !0, children: o }),
                        ],
                    }),
                });
            };
            var K = i(64207),
                S = i(77455),
                L = i(48749),
                I = i(22505),
                N = i(64284),
                E = i(98427),
                O = i(9618),
                R = i(95210),
                w = i(47964),
                D = i(46936),
                M = i(97956),
                U = i(98953),
                B = i(32721),
                F = i(18130),
                z = i(56117),
                W = i(93091),
                G = i(27817),
                Y = i(74064),
                X = i(81066),
                H = i(64546),
                $ = i(7600),
                V = i(18593),
                q = i(5407),
                J = i(84384),
                Z = i(15425);
            let Q = (0, n.PA)((e) => {
                    let { artist: t } = e,
                        { trailer: i } = (0, b.g)(),
                        { shouldShowBuySubscriptionModal: n, showBuySubscriptionModal: l } = (0, O.q)(),
                        a = (0, q.P)(),
                        o = (0, $.S)(),
                        { utmLink: c } = (0, J.f)({ blockId: N.U.ARTIST, contextType: V.K.Artist, contextId: null == t ? void 0 : t.id }),
                        d = (0, u.c)(() => {
                            if (!a()) {
                                if (n) return void l();
                                (null == t ? void 0 : t.id) && (i.setUtmLink(c), i.openArtistTrailer(t.id), o({ to: s.AppScreen.TrailerScreen }));
                            }
                        });
                    return (0, r.jsx)(Z.N, { onClick: d });
                }),
                ee = (0, n.PA)((e) => {
                    var t, i, n;
                    let { artist: k, onOpenChange: f, open: T, ...x } = e,
                        { shouldShowBuySubscriptionModal: A, showBuySubscriptionModal: P } = (0, O.q)(),
                        {
                            settings: { isMobile: C },
                            modals: { artistAboutModal: $ },
                            user: V,
                            experiments: q,
                        } = (0, b.g)(),
                        J = (0, S.A)(k),
                        Z = (0, K.K)(k),
                        ee = ((e) => {
                            let { user: t } = (0, b.g)(),
                                { notify: i } = (0, _.l)(),
                                [n, s] = (0, v.useState)(!1),
                                { formatMessage: a } = (0, l.A)();
                            return (0, u.c)(async () => {
                                if (!e) return;
                                if (!t.isAuthorized)
                                    return void i((0, r.jsx)(h.h, { error: a({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: p.u.ERROR });
                                if (n) return;
                                let l = { ...(0, m.HO)(e), isDisliked: !e.isDisliked };
                                s(!0);
                                let o = await e.toggleDislike();
                                (s(!1),
                                    o === y.f.OK
                                        ? i((0, r.jsx)(j, { coverUri: l.coverUri, title: l.name, isDisliked: l.isDisliked }), { containerId: p.u.INFO })
                                        : i((0, r.jsx)(h.h, { error: a({ id: 'error-messages.error-during-action' }) }), { containerId: p.u.ERROR }));
                            });
                        })(k),
                        et = ''.concat(N.U.ARTIST, '-').concat(null == k ? void 0 : k.id),
                        { formatMessage: ei } = (0, l.A)(),
                        { shareLink: er, pathname: en } = (0, F.b)('/artist/:artistId', { params: { artistId: null != (i = null == k ? void 0 : k.id) ? i : '' } }),
                        el = (0, L.A)({ entityVariant: D.D.ARTIST, urlParams: { id: null == k ? void 0 : k.id } }),
                        { isPlaying: es, togglePlay: ea } = (0, w.B)({
                            seeds: null != (n = null == k ? void 0 : k.seeds) ? n : [],
                            pageIdForFrom: E.b.RADIO,
                            blockIdForFrom: et,
                            parentContextId: null == k ? void 0 : k.id,
                        }),
                        eo = ei((null == k ? void 0 : k.isComposer) ? { id: 'artist.about-composer' } : { id: 'artist.about-artist' }),
                        ec = (0, u.c)(() => {
                            if (A && V.isAuthorized) return void P();
                            es || ea();
                        }),
                        eu = (0, u.c)(() => {
                            $.open(null == k ? void 0 : k.id);
                        });
                    (0, R.N)(T);
                    let ed = { variant: U.Y.ARTIST, id: null == k ? void 0 : k.id, title: null == k ? void 0 : k.name, path: en },
                        eg = q.checkExperiment(M.z.WebEditorsFeatures, 'on'),
                        em = null == k || null == (t = k.trailer) ? void 0 : t.isAvailable,
                        ev = q.checkExperiment(M.z.WebNextArtistInfo, 'on'),
                        ey = !q.checkExperiment(M.z.WebNextProductWithoutRecommendation, 'on');
                    return (0, r.jsxs)(g.W1, {
                        isMobile: C,
                        offsetOptions: 10,
                        open: T,
                        onOpenChange: f,
                        ariaLabel: ei({ id: 'interface-actions.context-menu' }),
                        containerDataTestId: c.Kq.artist.ARTIST_CONTEXT_MENU,
                        ...x,
                        children: [
                            eg && (0, r.jsx)(H.WithOffline, { fallback: (0, r.jsx)(I.d, { entityVariant: D.D.ARTIST, adminUrl: el }) }),
                            !C && (0, r.jsx)(H.WithOffline, { fallback: (0, r.jsx)(G.L, { onClick: J, isPinned: null == k ? void 0 : k.isPinned }) }),
                            (0, r.jsx)(H.WithOffline, {
                                fallback: (0, r.jsx)(W.T, {
                                    onClick: Z,
                                    isLiked: null == k ? void 0 : k.isLiked,
                                    disabled: !V.isAuthorized || !(null == k ? void 0 : k.isAvailable),
                                }),
                            }),
                            em &&
                                (0, r.jsx)(H.WithOffline, {
                                    fallback: (0, r.jsx)(a.F, {
                                        blockType: s.EntityTypes.Menu,
                                        blockId: s.EntityTypes.Menu,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, r.jsx)(o.B, {
                                            objectType: s.DomainObjectType.Artist,
                                            objectId: null == k ? void 0 : k.id,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, r.jsx)(Q, { artist: k }),
                                        }),
                                    }),
                                }),
                            ey &&
                                (0, r.jsx)(H.WithOffline, {
                                    fallback: (0, r.jsx)(X.C, { onClick: ec, disabled: !(null == k ? void 0 : k.isAvailable), variant: B.I.ARTIST, onOpenMenuChange: f }),
                                }),
                            (0, r.jsx)(Y.H, { disabled: !k, shareLink: er, entityMeta: ed }),
                            ev &&
                                (0, r.jsx)(H.WithOffline, {
                                    fallback: (0, r.jsx)(g.Dr, {
                                        onClick: eu,
                                        icon: (0, r.jsx)(d.t, { variant: 'info', size: 'xxs' }),
                                        'data-test-id': c.Kq.artist.ARTIST_CONTEXT_MENU_ABOUT_ARTIST_BUTTON,
                                        children: eo,
                                    }),
                                }),
                            (0, r.jsx)(H.WithOffline, {
                                fallback: (0, r.jsx)(z.D, {
                                    onClick: ee,
                                    isDisliked: null == k ? void 0 : k.isDisliked,
                                    disabled: !(null == k ? void 0 : k.isAvailable),
                                }),
                            }),
                        ],
                    });
                });
        },
        50633: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => n });
            var r = i(40753);
            let n = (e) => {
                let t = (0, r.Zn)(e);
                if (((e) => 'object' == typeof e && null !== e && 'isRootModel' in e && !0 === e.isRootModel)(t)) return t;
                let { rootStore: i } = (0, r._$)(e);
                return i || t;
            };
        },
        53399: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => n });
            var r = i(81592);
            let n = (e) => {
                if (!e) return;
                let t = [];
                return (
                    e.forEach((i, n) => {
                        let l = e[n + 1];
                        'string' == typeof i && 'object' == typeof l && t.push({ ...(0, r.v)(l), separator: i });
                    }),
                    t.length > 0 ? t : void 0
                );
            };
        },
        53647: (e, t, i) => {
            'use strict';
            i.d(t, { V8: () => l, si: () => a, fW: () => g, MJ: () => d, jU: () => v, Bx: () => m });
            var r = i(77451);
            function n(e) {
                if (!e) return null;
                try {
                    return JSON.parse(e);
                } catch (e) {
                    return (console.error(e), null);
                }
            }
            class l {
                get(e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                    try {
                        let s = (0, r.Jt)(e);
                        if (t) {
                            var i, l;
                            return null != (l = null == (i = n(s)) ? void 0 : i.value) ? l : null;
                        }
                        return null != s ? s : null;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t, i) {
                    let n = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3];
                    try {
                        let l = n ? JSON.stringify({ value: t }) : t;
                        (0, r.hZ)(e, l, i);
                    } catch (e) {
                        console.error(e);
                    }
                }
                has(e) {
                    return null !== this.get(e, !1);
                }
                remove(e) {
                    try {
                        (0, r.TF)(e);
                    } catch (e) {}
                }
            }
            function s(e) {
                try {
                    var t;
                    return null != (t = window[e]) ? t : null;
                } catch (e) {
                    return null;
                }
            }
            class a {
                get(e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                        i = s('localStorage');
                    if (!i) return null;
                    try {
                        var r;
                        let l = i.getItem(e) || void 0;
                        if (!t) return l;
                        let s = n(l);
                        if (!s) return null;
                        let a = null != (r = null == s ? void 0 : s.value) ? r : null;
                        if ((null == s ? void 0 : s.expires) && Date.now() > new Date(s.expires).getTime()) return (this.remove(e), null);
                        return a;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t, i) {
                    if ('number' == typeof (null == i ? void 0 : i.expires)) {
                        let e = new Date();
                        (e.setMilliseconds(e.getMilliseconds() + 864e5 * i.expires), (i.expires = e));
                    }
                    let r = s('localStorage');
                    if (r)
                        try {
                            r.setItem(e, JSON.stringify({ value: t, ...i }));
                        } catch (e) {}
                }
                has(e) {
                    return null !== this.get(e);
                }
                remove(e) {
                    let t = s('localStorage');
                    if (t)
                        try {
                            t.removeItem(e);
                        } catch (e) {}
                }
            }
            var o = i(9519),
                c = i(39499);
            class u extends c.t {
                constructor(e, t, { code: i = 'E_STORAGE', ...r } = {}) {
                    (super('There is no '.concat(t, ' storage on the ').concat(e, ' platform'), { code: i, ...r }),
                        (0, o._)(this, 'name', 'Storage Exception'),
                        Object.setPrototypeOf(this, u.prototype));
                }
            }
            class d {
                get(e) {
                    throw new u(this.platform, this.type);
                }
                set(e, t, i) {
                    throw new u(this.platform, this.type);
                }
                has(e) {
                    throw new u(this.platform, this.type);
                }
                remove(e) {
                    throw new u(this.platform, this.type);
                }
                constructor(e, t) {
                    ((0, o._)(this, 'platform', ''), (0, o._)(this, 'type', ''), (this.platform = e), (this.type = t));
                }
            }
            class g {
                get(e) {
                    let t = s('sessionStorage');
                    if (!t) return null;
                    try {
                        var i, r, l;
                        let s = null != (r = t.getItem(e)) ? r : void 0;
                        return null != (l = null == (i = n(s)) ? void 0 : i.value) ? l : null;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t) {
                    let i = s('sessionStorage');
                    if (i)
                        try {
                            i.setItem(e, JSON.stringify({ value: t }));
                        } catch (e) {}
                }
                has(e) {
                    return null !== this.get(e);
                }
                remove(e) {
                    let t = s('sessionStorage');
                    if (t)
                        try {
                            t.removeItem(e);
                        } catch (e) {}
                }
            }
            function m(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
                Array.isArray(t) &&
                    t.forEach((t) => {
                        let i = 'object' != typeof t ? t : t.name,
                            r = 'object' != typeof t ? { expires: 365 } : t.options || { expires: 365 },
                            n = e.get(i);
                        null != n && e.set(i, n, r);
                    });
            }
            function v(e) {
                let { name: t, group: i, value: r } = e;
                return r && 0 !== Object.keys(r).length
                    ? r.title
                        ? { [t]: { group: i, value: { ...r, title: i } } }
                        : { [t]: { group: i, value: { title: i, value: r } } }
                    : { [t]: { group: i, value: { title: i } } };
            }
        },
        53892: (e, t, i) => {
            'use strict';
            i.d(t, { n: () => r });
            let r = {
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
        54243: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => a });
            var r = i(88800),
                n = i(4370),
                l = i(15077),
                s = i(42729);
            let a = (e) => {
                let { artist: t, closeToast: i } = e;
                return (0, r.jsx)(s.O, {
                    closeToast: i,
                    entityVariant: l.c.ARTIST,
                    entityUrl: t.url,
                    collectionUrl: n.Z.collectionArtists.href,
                    coverUri: t.coverUri,
                    entityTitle: t.name,
                    isLiked: t.isLiked,
                });
            };
        },
        56117: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => u });
            var r = i(88800),
                n = i(84961),
                l = i(74648),
                s = i(17392),
                a = i(19696),
                o = i(42551),
                c = i(72288);
            let u = (0, n.PA)((e) => {
                let { isDisliked: t, onClick: i, disabled: n, className: u } = e,
                    { user: d } = (0, c.g)();
                return (0, r.jsx)(o.Dr, {
                    onClick: i,
                    className: u,
                    icon: (0, r.jsx)(a.t, { variant: t ? 'disliked' : 'dislike', size: 'xxs' }),
                    role: 'menuitemcheckbox',
                    'aria-checked': t,
                    disabled: n || !d.isAuthorized,
                    'data-test-id': s.S7.CONTEXT_MENU_DISLIKE_BUTTON,
                    children: (0, r.jsx)(l.A, { id: 'interface-actions.do-not-like' }),
                });
            });
        },
        57285: (e, t, i) => {
            'use strict';
            i.d(t, { n: () => r });
            let r = (e) => ({ available: !!(null == e ? void 0 : e.available) });
        },
        57344: (e) => {
            e.exports = { root: 'PostShimmer_root__MlLkY' };
        },
        57448: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => l });
            var r = i(4086),
                n = i(41928);
            let l = () => {
                let e = (0, n.N)(),
                    t = e.get(r.$I),
                    i = e.get(r.EN),
                    l = e.get(r.N1),
                    s = e.get(r._1),
                    a = e.get(r.V3),
                    o = e.get(r.Lb),
                    c = e.get(r.wK),
                    u = e.get(r.tz),
                    d = e.get(r.$8),
                    g = e.get(r.Oo),
                    m = e.get(r.X4),
                    v = e.get(r.O9),
                    y = e.get(r.E),
                    p = e.get(r.wH),
                    _ = e.get(r.ok),
                    b = e.get(r.X8),
                    h = e.get(r.yq),
                    k = e.get(r.NN),
                    f = e.get(r.qN),
                    T = e.get(r.ro),
                    x = e.get(r.nM),
                    A = e.get(r.Ut),
                    P = e.get(r.K1),
                    C = e.get(r.eu),
                    j = e.get(r.SD),
                    K = e.get(r.aE),
                    S = e.get(r.ki),
                    L = e.get(r.c9),
                    I = e.get(r.en),
                    N = e.get(r.jQ),
                    E = e.get(r.cZ),
                    O = e.get(r.Zl),
                    R = e.get(r.CN),
                    w = e.get(r.P1),
                    D = e.get(r.zj),
                    M = e.get(r.re),
                    U = e.get(r.JM),
                    B = e.get(r.Lk),
                    F = e.get(r.$$),
                    z = e.get(r.sv),
                    W = e.get(r.gd),
                    G = e.get(r.Ez),
                    Y = e.get(r.u2),
                    X = e.get(r.TD),
                    H = e.get(r.dh),
                    $ = e.get(r.LC),
                    V = e.get(r.PL),
                    q = e.get(r.DT);
                return {
                    accountResource: t,
                    afterTrackResource: i,
                    disclaimersResource: l,
                    usersResource: s,
                    landingResource: a,
                    landing3Resource: o,
                    landingBlocksResource: c,
                    albumResource: u,
                    libraryResource: d,
                    tracksResource: g,
                    topResource: m,
                    artistsResource: v,
                    slidesResource: y,
                    redAlertResource: p,
                    rotorResource: _,
                    waveResource: b,
                    searchResource: h,
                    searchPlaylistResource: k,
                    playlistResource: f,
                    playlistsResource: T,
                    pinResource: x,
                    metatagsResource: A,
                    tagResource: P,
                    feedResource: C,
                    wizard3Resource: j,
                    pinsResource: K,
                    musicHistoryResource: S,
                    dynamicPagesResource: L,
                    chartResource: I,
                    clipsResource: N,
                    lyricViewsResource: E,
                    nonMusicResource: O,
                    donationResource: R,
                    loaderResource: w,
                    lumenResource: D,
                    prefixlessResource: M,
                    streamsResource: U,
                    filtersResource: B,
                    ugcResource: F,
                    collectionResource: z,
                    adsResource: W,
                    personalResource: G,
                    familyResource: Y,
                    childrenLandingResource: X,
                    promoResource: H,
                    telemetryResource: $,
                    labelsResource: V,
                    concertsResource: q,
                    wordsResource: e.get(r.dA),
                    wheelResource: e.get(r.$Y),
                };
            };
        },
        58040: (e) => {
            e.exports = {
                root: 'PostPage_root__Orhf7',
                scrollableContainer: 'PostPage_scrollableContainer__iV9Bo',
                scrollContainer: 'PostPage_scrollContainer__zrIrH',
                important: 'PostPage_important__qUlED',
                container: 'PostPage_container__orSfz',
                shimmerTitle: 'PostPage_shimmerTitle__EeFCD',
            };
        },
        59497: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => l });
            var r = i(40753),
                n = i(74773);
            let l = r.gK.model('LoadingState', { loadingState: r.gK.enumeration(Object.values(n.G)) }).views((e) => ({
                get isNeededToLoad() {
                    return e.loadingState === n.G.IDLE;
                },
                get isLoading() {
                    return e.loadingState === n.G.PENDING;
                },
                get isResolved() {
                    return e.loadingState === n.G.RESOLVE;
                },
                get isRejected() {
                    return e.loadingState === n.G.REJECT;
                },
            }));
        },
        62390: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => l });
            var r = i(40753),
                n = i(88333);
            let l = r.gK.model('Chart', { position: r.gK.maybe(r.gK.number), progress: r.gK.maybe(r.gK.enumeration(Object.values(n._))) });
        },
        62697: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => c });
            var r = i(40753),
                n = i(62837),
                l = i(91121),
                s = i(80629),
                a = i(20775),
                o = i(81828);
            let c = r.gK
                .model('ExplicitModel', {
                    contentWarning: r.gK.maybe(r.gK.enumeration(Object.values(l.K))),
                    trackType: r.gK.maybe(r.gK.enumeration(Object.values(s.S))),
                    disclaimers: r.gK.maybe(r.gK.frozen()),
                    resolvedDisclaimers: r.gK.maybe(r.gK.frozen()),
                })
                .views((e) => ({
                    get isExplicit() {
                        return (0, o.A)(e.contentWarning);
                    },
                    get explicitDisclaimer() {
                        if (!(0, r._n)(e) || !e.disclaimers) return null;
                        return (0, n.DQ)(e.disclaimers);
                    },
                    get hasModalDisclaimer() {
                        if (!e.disclaimers) return !1;
                        return (0, n.Ve)(e.disclaimers, n.Yw.MODAL);
                    },
                    getIsLegalRejected: (t) => !!(0, r._n)(e) && (0, a.x)(t, e.disclaimers),
                    getIsUnsafeLegal(t) {
                        return !!(0, r._n)(e) && !!e.disclaimers && t && this.hasModalDisclaimer;
                    },
                    get isForeignAgent() {
                        if (!(0, r._n)(e) || !e.disclaimers) return !1;
                        return (0, n.Ve)(e.disclaimers, n.Yw.FOREIGN_AGENT);
                    },
                    get resolvedForeignAgentData() {
                        var t;
                        if (!e.resolvedDisclaimers) return null;
                        let i = e.resolvedDisclaimers[n.Yw.FOREIGN_AGENT];
                        return null != (t = null == i ? void 0 : i[0]) ? t : null;
                    },
                    get resolvedDescriptionTexts() {
                        if (!e.resolvedDisclaimers) return null;
                        let t = e.resolvedDisclaimers[n.Yw.DESCRIPTION_TEXT];
                        if (!t || 0 === t.length) return null;
                        let i = [];
                        for (let e of t) e.title && i.push(e.title);
                        return i.length > 0 ? i : null;
                    },
                    get resolvedModalData() {
                        var i;
                        if (!e.resolvedDisclaimers) return null;
                        let t = e.resolvedDisclaimers[n.Yw.MODAL];
                        return null != (i = null == t ? void 0 : t[0]) ? i : null;
                    },
                }))
                .actions((e) => {
                    let { disclaimerDictionary: t, modelActionsLogger: i } = (0, r._$)(e),
                        l = (0, r.L3)(function* (n) {
                            try {
                                if (!(0, r._n)(e) || !e.disclaimers) return null;
                                let i = yield t.resolveByType(e.disclaimers, n);
                                if (0 === i.length) return null;
                                return i;
                            } catch (e) {
                                return (i.error(e), null);
                            }
                        });
                    return {
                        getDisclaimerData: (0, r.L3)(function* (e) {
                            return yield l(e);
                        }),
                        getModalDisclaimerData: (0, r.L3)(function* () {
                            var e;
                            let t = yield l(n.Yw.MODAL);
                            return t && null != (e = t[0]) ? e : null;
                        }),
                        getForeignAgentDisclaimerData: (0, r.L3)(function* () {
                            var e;
                            let t = yield l(n.Yw.FOREIGN_AGENT);
                            return t && null != (e = t[0]) ? e : null;
                        }),
                        getDescriptionTexts: (0, r.L3)(function* () {
                            if (e.resolvedDescriptionTexts) return e.resolvedDescriptionTexts;
                            let t = yield l(n.Yw.DESCRIPTION_TEXT);
                            if (!t) return null;
                            let i = [];
                            for (let e of t) e.title && i.push(e.title);
                            return i.length > 0 ? i : null;
                        }),
                        resolveAllDisclaimers: (0, r.L3)(function* () {
                            if ((0, r._n)(e) && e.disclaimers && 0 !== e.disclaimers.length)
                                try {
                                    let i = yield t.resolveAll(e.disclaimers);
                                    e.resolvedDisclaimers = (0, r.wg)(i);
                                } catch (e) {
                                    i.error(e);
                                }
                        }),
                    };
                });
        },
        63425: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => n });
            var r = i(40753);
            let n = r.gK.model('Cover', { uri: r.gK.maybe(r.gK.string), color: r.gK.maybe(r.gK.string), videoUrl: r.gK.maybe(r.gK.string) });
        },
        64207: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => m });
            var r = i(88800),
                n = i(96706),
                l = i(53548),
                s = i(50987),
                a = i(19388),
                o = i(29595),
                c = i(74965),
                u = i(72288),
                d = i(66943),
                g = i(54243);
            let m = (e) => {
                let { user: t } = (0, u.g)(),
                    { notify: i } = (0, c.l)(),
                    [m, v] = (0, l.useState)(!1),
                    { formatMessage: y } = (0, s.A)();
                return (0, l.useCallback)(async () => {
                    if (!e) return;
                    if (!t.isAuthorized) return void i((0, r.jsx)(d.h, { error: y({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (m) return;
                    let l = { ...(0, n.HO)(e), isLiked: !e.isLiked };
                    v(!0);
                    let s = await e.toggleLike();
                    (v(!1),
                        s === a.f.OK
                            ? i((0, r.jsx)(g.T, { artist: l }), { containerId: o.u.INFO })
                            : i((0, r.jsx)(d.h, { error: y({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [e, t.isAuthorized, m, y, i]);
            };
        },
        64247: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => s });
            var r = i(88800),
                n = i(15077),
                l = i(33719);
            let s = (e) => {
                let { artist: t, closeToast: i } = e;
                return (0, r.jsx)(l.k, {
                    closeToast: i,
                    entityVariant: n.c.ARTIST,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    entityTitle: t.name,
                    isPinned: t.isPinned,
                    radius: 'round',
                });
            };
        },
        65523: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => a });
            var r = i(4086),
                n = i(41928),
                l = i(44084);
            let s = new WeakMap(),
                a = () =>
                    ((e) => {
                        if (e instanceof l.r) return e;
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
                    })((0, n.N)().get(r.Zf));
        },
        67318: (e, t, i) => {
            'use strict';
            i.d(t, { Y: () => r });
            var r = (function (e) {
                return ((e.OK = 'ok'), (e.ERROR = 'error'), (e.RELOAD = 'reload'), e);
            })({});
        },
        69631: (e) => {
            e.exports = { root: 'PostAlbums_root__u2a1q', content: 'PostAlbums_content__uMSez' };
        },
        70003: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => l });
            var r = i(40753),
                n = i(53548);
            let l = (e) => {
                let { createStore: t, getPendingPatchBatches: i, patchesUpdatedEventName: l } = e,
                    s = (0, n.useRef)([]),
                    [a] = (0, n.useState)(() => {
                        let e = t();
                        for (let t of i()) (0, r.X6)(e, t);
                        return e;
                    });
                return (
                    (0, n.useLayoutEffect)(() => {
                        let e = () => {
                            for (let e of i()) (0, r.X6)(a, e);
                        };
                        return (e(), window.addEventListener(l, e), () => window.removeEventListener(l, e));
                    }, [i, l, a]),
                    { store: a, patchesRef: s }
                );
            };
        },
        77455: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => g });
            var r = i(88800),
                n = i(96706),
                l = i(53548),
                s = i(50987),
                a = i(29595),
                o = i(74965),
                c = i(72288),
                u = i(66943),
                d = i(64247);
            let g = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, o.l)(),
                    { formatMessage: g } = (0, s.A)(),
                    [m, v] = (0, l.useState)(!1);
                return (0, l.useCallback)(async () => {
                    if (!e) return;
                    if (!t.isAuthorized) return void i((0, r.jsx)(u.h, { error: g({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: a.u.ERROR });
                    if (m) return;
                    let l = { ...(0, n.HO)(e), isPinned: !e.isPinned };
                    v(!0);
                    let s = await e.togglePin();
                    (v(!1),
                        s
                            ? i((0, r.jsx)(d.l, { artist: l }), { containerId: a.u.INFO })
                            : i((0, r.jsx)(u.h, { error: g({ id: 'error-messages.error-during-action' }) }), { containerId: a.u.ERROR }));
                }, [e, t.isAuthorized, m, g, i]);
            };
        },
        78460: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => l });
            var r = i(40753),
                n = i(90544);
            let l = i(83176).Z.props({ artists: r.gK.maybe(r.gK.array(n.P)) });
        },
        81592: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => r });
            let r = (e) => {
                var t, i;
                return {
                    id: String(e.id),
                    name: e.name,
                    various: e.various,
                    isComposer: e.composer,
                    isAvailable: null == (i = e.available) || i,
                    disclaimers: e.disclaimers,
                    // for PulseSync: BEGIN retain artist cover fallbacks for addon metadata
                    coverUri: (null == (t = e.cover) ? void 0 : t.uri) ?? e.coverUri ?? e.ogImage,
                    // for PulseSync: END retain artist cover fallbacks for addon metadata
                };
            };
        },
        81828: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => n });
            var r = i(91121);
            let n = (e) => e === r.K.EXPLICIT;
        },
        83176: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => l });
            var r = i(40753);
            let n = r.gK.model('TrackIdModel', { id: r.gK.union(r.gK.string, r.gK.number), albumId: r.gK.maybe(r.gK.number), timestamp: r.gK.maybe(r.gK.string) }),
                l = i(39339)
                    .$.props({ tracks: r.gK.maybe(r.gK.array(n)) })
                    .actions((e) => ({ getKey: (t) => ''.concat(t, '_').concat(e.id) }));
        },
        83890: (e, t, i) => {
            'use strict';
            i.d(t, { p: () => l });
            var r = i(40753),
                n = i(8203);
            let l = (e) => {
                let t = (0, n.m)(e);
                return (0, r.wg)(t);
            };
        },
        85074: (e) => {
            e.exports = {
                message: 'NotificationDislike_message__RoxZH',
                text: 'NotificationDislike_text__fJHts',
                cover: 'NotificationDislike_cover__N5Oqu',
                image: 'NotificationDislike_image__jn4_4',
            };
        },
        85902: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => m });
            var r = i(88800),
                n = i(96706),
                l = i(53548),
                s = i(50987),
                a = i(19388),
                o = i(29595),
                c = i(74965),
                u = i(72288),
                d = i(66943),
                g = i(30832);
            let m = (e) => {
                let { user: t } = (0, u.g)(),
                    { notify: i } = (0, c.l)(),
                    [m, v] = (0, l.useState)(!1),
                    { formatMessage: y } = (0, s.A)();
                return (0, l.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, r.jsx)(d.h, { error: y({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (m) return;
                    let l = { ...(0, n.HO)(e), url: e.url, isLiked: !e.isLiked };
                    v(!0);
                    let s = await e.toggleLike();
                    (v(!1),
                        s === a.f.OK
                            ? i((0, r.jsx)(g.T, { playlist: l }), { containerId: o.u.INFO })
                            : i((0, r.jsx)(d.h, { error: y({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [t.isAuthorized, m, e, y, i]);
            };
        },
        88797: (e, t, i) => {
            'use strict';
            i.d(t, { y: () => l });
            var r = i(62837);
            let n = [
                    [r.Yw.EXPLICIT_ICON, r.JU.E],
                    [r.Yw.AGE_18_ICON, r.JU.AGE_18],
                    [r.Yw.EXCLAMATION_ICON, r.JU.EXCLAMATION],
                ],
                l = (e) => {
                    let t = (0, r.X1)([...(null != e ? e : [])]);
                    for (let [e, i] of n) if (t.some((t) => t.type === e)) return i;
                    return null;
                };
        },
        88943: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => n });
            var r = i(88572);
            let n = (e) => ''.concat(r._.ALBUM_ITEM).concat(e);
        },
        89108: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => n, s: () => r });
            let r = 'yMusicStatePatchesUpdated',
                n = 'yMusicPageStatePatchesUpdated';
        },
        89625: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => o });
            var r = i(48109),
                n = i(31510),
                l = i(57285),
                s = i(81592),
                a = i(53399);
            let o = (e) => {
                var t;
                return {
                    ...(0, s.v)(e),
                    decomposed: (0, a.m)(e.decomposed),
                    coverType: null == (t = e.cover) ? void 0 : t.type,
                    averageColor: (0, r.Q)(e.derivedColors),
                    counts: e.counts ? ((e) => ({ albums: e.directAlbums, compilations: e.alsoAlbums, tracks: e.tracks }))(e.counts) : void 0,
                    trailer: (0, l.n)(e.trailer),
                    cutoutCover: e.cutoutCover ? (0, n.e)(e.cutoutCover) : void 0,
                };
            };
        },
        90544: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => _ });
            var r = i(40753),
                n = i(41039),
                l = i(19388),
                s = i(50633),
                a = i(85587),
                o = i(63425),
                c = i(62697),
                u = i(23744),
                d = i(97335),
                g = i(35994),
                m = i(6215);
            let v = r.gK
                    .compose(
                        r.gK.model('BaseArtist', {
                            id: r.gK.string,
                            name: r.gK.string,
                            various: r.gK.maybe(r.gK.boolean),
                            isComposer: r.gK.maybe(r.gK.boolean),
                            isAvailable: r.gK.boolean,
                            trailer: r.gK.maybe(u.a),
                            coverUri: r.gK.maybe(r.gK.string),
                            coverType: r.gK.maybe(r.gK.string),
                            cutoutCover: r.gK.maybe(o.$),
                        }),
                        d.t,
                        c.E,
                    )
                    .views((e) => ({
                        get key() {
                            return ''.concat(e.id, '_').concat(e.name);
                        },
                        get url() {
                            let { href: t } = (0, g.R)(e.id);
                            return t;
                        },
                        get isLiked() {
                            if (!(0, r._n)(e)) return !1;
                            let { library: t } = (0, s.M)(e);
                            return t.isArtistLiked(e.id);
                        },
                        get isDisliked() {
                            if (!(0, r._n)(e)) return !1;
                            let { library: t } = (0, s.M)(e);
                            return t.isArtistDisliked(e.id);
                        },
                        get pinId() {
                            return (0, m.E)(e.id);
                        },
                        get seeds() {
                            return ['artist:'.concat(e.id)];
                        },
                        get isPinned() {
                            if (!(0, r._n)(e)) return !1;
                            let { pinsCollection: t } = (0, s.M)(e);
                            return t.isPinned(this.pinId);
                        },
                        // for PulseSync: BEGIN guard artist legal views after node destruction
                        get isLegalRejected() {
                            if (!(0, r._n)(e)) return !1;
                            return e.getIsLegalRejected(e.isAvailable);
                        },
                        get isUnsafeLegal() {
                            if (!(0, r._n)(e)) return !1;
                            return e.getIsUnsafeLegal(e.isAvailable);
                        },
                        // for PulseSync: END guard artist legal views after node destruction
                        get isCoverFromAlbum() {
                            if (!(0, r._n)(e)) return !1;
                            return e.coverType === n.Q.FROM_ALBUM_COVER;
                        },
                        getDisclaimerEntityRef: (t) => ({ entityType: null != t ? t : a.n.ARTIST, entityId: e.id }),
                    }))
                    .actions((e) => ({
                        toggleLike: (0, r.L3)(function* () {
                            if (!(0, r._n)(e)) return;
                            let { library: t, user: i } = (0, s.M)(e);
                            if (i.isAuthorized) {
                                let n = yield t.toggleArtistLike({ entityId: e.id, userId: i.account.data.uid });
                                return ((0, r._n)(e) && n === l.f.OK && (e.isLiked ? e.likePending() : e.unlikePending()), n);
                            }
                        }),
                        toggleDislike() {
                            if (!(0, r._n)(e)) return;
                            let { library: t, user: i } = (0, s.M)(e);
                            return t.toggleArtistDislike({ entityId: e.id, userId: i.account.data.uid });
                        },
                        togglePin: (0, r.L3)(function* () {
                            if (!(0, r._n)(e)) return;
                            let { pinsCollection: t, user: i } = (0, s.M)(e);
                            if (i.isAuthorized) return yield t.toggleArtistPin({ id: e.id }, e.pinId);
                        }),
                        getKey: (t) => ''.concat(t, '_').concat(e.id),
                    }))
                    // for PulseSync: BEGIN attach addon artist metadata actions
                    .actions(i(999994).metadataModelActions('artist')),
                    // for PulseSync: END attach addon artist metadata actions
                y = r.gK.model('Counts', { albums: r.gK.number, compilations: r.gK.number, tracks: r.gK.number }),
                p = v.props({ separator: r.gK.maybe(r.gK.string) }),
                _ = v.props({ decomposed: r.gK.maybe(r.gK.array(p)), averageColor: r.gK.maybe(r.gK.string), counts: r.gK.maybe(y) }).views((e) => ({
                    get isAvailableForPlaying() {
                        if (void 0 === e.counts) return !0;
                        return e.counts.tracks > 0;
                    },
                }));
        },
        91959: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => n });
            var r = i(58217);
            let n = (e) => {
                let { artist: t, callback: i, shouldHistoryBack: n } = e;
                return (0, r.l)({ entity: t, callback: i, modalBehavior: void 0 === n ? void 0 : { shouldHistoryBack: n }, preventDefaultWhenSafe: !0 });
            };
        },
        92925: (e) => {
            e.exports = { root: 'PostArtists_root__Zxmjq', content: 'PostArtists_content__JzGOH' };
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
        97335: (e, t, i) => {
            'use strict';
            i.d(t, { t: () => n });
            var r = i(40753);
            let n = r.gK
                .model('LikesCount', { likesCount: r.gK.maybe(r.gK.number), pendingLikesCount: r.gK.optional(r.gK.number, 0) })
                .views((e) => ({
                    get actualLikesCount() {
                        if ('number' == typeof e.likesCount) {
                            var t;
                            return e.likesCount + (null != (t = e.pendingLikesCount) ? t : 0);
                        }
                        return 0;
                    },
                }))
                .actions((e) => ({
                    likePending() {
                        e.pendingLikesCount += 1;
                    },
                    unlikePending() {
                        e.pendingLikesCount -= 1;
                    },
                }));
        },
        98138: (e, t, i) => {
            'use strict';
            i.d(t, { d: () => l });
            var r = i(40753),
                n = i(89625);
            let l = (e) => {
                let t = (0, n.G)(e);
                return (0, r.wg)(t);
            };
        },
        99007: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => r });
            var r = (function (e) {
                return ((e[(e.LIKE = 3)] = 'LIKE'), (e[(e.CHART = 1076)] = 'CHART'), e);
            })({});
        },
        99211: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => s });
            var r = i(40753),
                n = i(48109),
                l = i(12906);
            let s = (e) => {
                var t, i, s, a, o;
                e = e || {};
                let c = (0, l.m)(e.trailer);
                return (0, r.wg)({
                    isAvailable: null == (a = e.available) || a,
                    uid: e.uid,
                    uuid: null != (o = e.playlistUuid) ? o : '',
                    kind: e.kind,
                    title: e.title,
                    coverUri: (null == e || null == (t = e.cover) ? void 0 : t.uri) || (null == e || null == (s = e.cover) || null == (i = s.itemsUri) ? void 0 : i[0]),
                    tracksCount: e.trackCount,
                    likesCount: e.likesCount,
                    averageColor: (0, n.Q)(null == e ? void 0 : e.derivedColors),
                    revision: e.revision,
                    generatedPlaylistType: e.generatedPlaylistType,
                    personalColor: e.personalColor,
                    visibility: e.visibility,
                    trailer: c,
                });
            };
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 9801, 3089, 3418, 692, 1191, 3776, 7854, 6676, 1480, 6706, 4771, 4487, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 8469, 5200,
                1424, 3317, 5847, 2591, 3291, 79, 763, 2670, 7358,
            ],
            () => e((e.s = 9023)),
        ),
            (_N_E = e.O()));
    },
]);

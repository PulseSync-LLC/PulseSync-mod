(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7779],
    {
        4370: (e, t, o) => {
            'use strict';
            o.d(t, { Z: () => s });
            var l = o(67174);
            let s = {
                main: (0, l.u)('/'),
                chart: (0, l.u)('/chart'),
                chartPodcasts: (0, l.u)('/chart/podcasts'),
                collection: (0, l.u)('/collection'),
                collectionAlbums: (0, l.u)('/collection/albums'),
                collectionArtists: (0, l.u)('/collection/artists'),
                collectionClips: (0, l.u)('/collection/clips'),
                collectionDislikes: (0, l.u)('/collection/dislikes'),
                collectionKids: (0, l.u)('/collection/kids'),
                collectionKidsAlbums: (0, l.u)('/collection/kids/albums'),
                collectionKidsPlaylists: (0, l.u)('/collection/kids/playlists'),
                collectionKidsTracks: (0, l.u)('/collection/kids/tracks'),
                collectionNonMusic: (0, l.u)('/collection/non-music'),
                collectionNonMusicLiked: (0, l.u)('/collection/non-music/liked'),
                collectionVibeRooms: (0, l.u)('/collection/multivibes'),
                collectionVibes: (0, l.u)('/collection/vibes'),
                collectionPlaylists: (0, l.u)('/collection/playlists'),
                collectionPlaylistsCreated: (0, l.u)('/collection/playlists/created'),
                collectionPlaylistsLiked: (0, l.u)('/collection/playlists/liked'),
                collectionShelf: (0, l.u)('/collection/shelf'),
                collectionShelfLiked: (0, l.u)('/collection/shelf/liked'),
                collectionShelfNewEpisodes: (0, l.u)('/collection/shelf/new-episodes'),
                collectionShelfRecentlyPlayed: (0, l.u)('/collection/shelf/recently-played'),
                concerts: (0, l.u)('/concerts'),
                kids: (0, l.u)('/kids'),
                mixes: (0, l.u)('/mixes'),
                musicHistory: (0, l.u)('/music-history'),
                muzmarket: (0, l.u)('/muzmarket'),
                mymusic: (0, l.u)('/mymusic'),
                mymusicDownloadsTracks: (0, l.u)('/mymusic/downloads/tracks'),
                multivibe: (0, l.u)('/multivibe'),
                nonMusic: (0, l.u)('/non-music'),
                pay: (0, l.u)('/pay'),
                userSlides: (0, l.u)('/slides/user'),
                search: (0, l.u)('/search'),
                searchHistory: (0, l.u)('/search/history'),
                settings: (0, l.u)('/settings'),
                video: (0, l.u)('/video'),
            };
        },
        15947: (e, t, o) => {
            'use strict';
            o.d(t, { U: () => c });
            var l = o(33580),
                s = o(28166),
                n = o(97261);
            let i = [l.cy.HTTP, l.cy.HTTPS, l.cy.MAILTO, l.cy.TEL, s.Lz],
                c = (e, t, o) => {
                    let c;
                    try {
                        c = new URL(t);
                    } catch (e) {
                        return null;
                    }
                    let a = (0, l.Rj)(e, { allowedProtocols: new Set([...i, c.protocol]), baseUrl: c.href });
                    return a.isAllowed
                        ? a.url.protocol === s.Lz
                            ? { type: n.I.DEEPLINK, href: e }
                            : '_blank' !== o && ((e, t) => e.protocol === t.protocol && e.hostname === t.hostname && e.port === t.port)(a.url, c)
                              ? { type: n.I.INTERNAL, href: e }
                              : { type: n.I.EXTERNAL, href: e }
                        : null;
                };
        },
        16689: (e, t, o) => {
            'use strict';
            o.d(t, { L: () => S });
            var l = o(88800),
                s = o(65724),
                n = o(84961),
                i = o(53548),
                c = o(50987),
                a = o(17392),
                r = o(18755),
                u = o(31006),
                _ = o(19696),
                d = o(11689),
                N = o(46422),
                T = o(50320),
                A = o.n(T);
            let S = (0, n.PA)((e) => {
                let {
                        withBackwardControl: t = !0,
                        withForwardControl: o = !0,
                        shouldFocusOnMount: n = !0,
                        className: T,
                        withBackwardFallback: S,
                        buttonSize: I = 'xxs',
                        onBackwardClick: p,
                    } = e,
                    { formatMessage: E } = (0, c.A)(),
                    {
                        canBack: R,
                        canForward: L,
                        moveBack: m,
                        moveForward: C,
                    } = ((e) => {
                        let t = (0, N.W)(),
                            o = (0, i.useMemo)(
                                () =>
                                    (0, d.A)(() => {
                                        if (e && !t.canBack) return void t.replaceState({ href: e });
                                        null == t || t.back();
                                    }, 200),
                                [t, e],
                            ),
                            l = (0, i.useMemo)(
                                () =>
                                    (0, d.A)(() => {
                                        null == t || t.forward();
                                    }, 200),
                                [t],
                            );
                        return { canBack: !!e || t.canBack, canForward: t.canForward, moveBack: o, moveForward: l };
                    })(S),
                    O = (0, i.useRef)(null),
                    y = (0, r.c)((e) => {
                        if ((e.stopPropagation(), p)) return void p();
                        m();
                    }),
                    f = (0, r.c)((e) => {
                        (e.stopPropagation(), C());
                    });
                return (
                    (0, i.useEffect)(() => {
                        n && O.current && R && O.current.focus();
                    }, [R]),
                    (0, l.jsxs)('div', {
                        className: (0, s.$)(A().root, T),
                        'data-test-id': a.Kq.navigation.NAVIGATION_CONTROLS,
                        children: [
                            t &&
                                (0, l.jsx)(u.t, {
                                    ref: O,
                                    'aria-label': E({ id: 'navigation.go-back' }),
                                    radius: 'round',
                                    disabled: !R,
                                    size: I,
                                    icon: (0, l.jsx)(_.t, { size: 'xxs', variant: 'arrowLeft' }),
                                    onClick: y,
                                    'data-test-id': a.Kq.navigation.NAVIGATION_BACKWARD_BUTTON,
                                }),
                            o &&
                                (0, l.jsx)(u.t, {
                                    'aria-label': E({ id: 'navigation.go-forward' }),
                                    radius: 'round',
                                    disabled: !L,
                                    size: I,
                                    icon: (0, l.jsx)(_.t, { size: 'xxs', variant: 'arrowRight' }),
                                    onClick: f,
                                    'data-test-id': a.Kq.navigation.NAVIGATION_FORWARD_BUTTON,
                                }),
                        ],
                    })
                );
            });
        },
        24975: (e, t, o) => {
            'use strict';
            (o.r(t), o.d(t, { NotFound: () => g }));
            var l = o(88800),
                s = o(65724),
                n = o(84961),
                i = o(74648);
            o(30282);
            var c = o(80822),
                a = o(78126),
                r = o(31266),
                u = o(94394),
                _ = o(37848),
                d = o(17392),
                N = o(19696),
                T = o(72113),
                A = o(97674),
                S = o(24767),
                I = o(98427),
                p = o(44230),
                E = o(4370),
                R = o(95210),
                L = o(16689),
                m = o(53548),
                C = o(72288),
                O = o(26827),
                y = o.n(O),
                f = o(7600),
                k = o(18755),
                b = o(31006),
                h = o(78940);
            let P = () => {
                    let e = (0, f.S)(),
                        t = (0, h.Z)(E.Z.main.href),
                        o = (0, k.c)(() => {
                            (e({ to: c.AppScreen.MainScreen }), t());
                        });
                    return (0, l.jsx)(b.t, {
                        onClick: o,
                        className: y().button,
                        role: 'link',
                        color: 'secondary',
                        size: 'l',
                        radius: 'xxxl',
                        children: (0, l.jsx)(S.t, { type: 'controls', variant: 'span', size: 'm', children: (0, l.jsx)(i.A, { id: 'navigation.page-main' }) }),
                    });
                },
                x = (0, n.PA)((e) => {
                    let { className: t, title: o, description: n, iconVariant: _ = 'musicLogo', iconClassName: I, iconSize: O } = e,
                        { contentRef: f, setContentScrollRef: k } = (0, p.g)();
                    return (
                        (0, a.u)(),
                        (0, R.N)(!0),
                        !(function () {
                            let { location: e } = (0, C.g)();
                            (0, m.useEffect)(
                                () => (
                                    e.setNotFound(!0),
                                    () => {
                                        e.setNotFound(!1);
                                    }
                                ),
                                [e],
                            );
                        })(),
                        (0, l.jsxs)(T.N, {
                            className: (0, s.$)(y().root, { [y().root_desktop]: !f }, t),
                            containerClassName: y().container,
                            ref: k,
                            'data-test-id': d.e8.notFound.NOT_FOUND,
                            children: [
                                (0, l.jsx)(L.L, { withBackwardFallback: '/', className: y().navigation, withForwardControl: !1 }),
                                (0, l.jsx)(r.F, {
                                    blockId: c.EntityTypes.Error,
                                    blockType: c.EntityTypes.Error,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: 1,
                                    children: (0, l.jsxs)('div', {
                                        className: y().content,
                                        children: [
                                            (0, l.jsx)(N.t, { className: (0, s.$)(y().icon, I), variant: _, size: O }),
                                            (0, l.jsx)(A.t, {
                                                className: (0, s.$)(y().title, y().important),
                                                variant: 'h3',
                                                size: 'xs',
                                                'data-test-id': d.e8.notFound.NOT_FOUND_TITLE,
                                                children: o || (0, l.jsx)(i.A, { id: 'page-error.page-does-not-exist' }),
                                            }),
                                            (0, l.jsx)(S.t, {
                                                className: (0, s.$)(y().text, y().important),
                                                variant: 'span',
                                                type: 'text',
                                                size: 'l',
                                                weight: 'normal',
                                                children: n || (0, l.jsx)(i.A, { id: 'page-error.page-does-not-exist-description' }),
                                            }),
                                            (0, l.jsx)(u.B, {
                                                objectType: c.DomainObjectType.Link,
                                                objectId: E.Z.main.href,
                                                objectPosX: 1,
                                                objectPosY: 1,
                                                children: (0, l.jsx)(P, {}),
                                            }),
                                        ],
                                    }),
                                }),
                            ],
                        })
                    );
                }),
                g = (e) =>
                    (0, l.jsx)(_.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: c.AppScreen.PageNotFoundScreen,
                        pageIdForFrom: I.b.PAGE_NOT_FOUND_SCREEN,
                        pageStyle: c.PageStyles.Fullscreen,
                        pagePlacement: c.PagePlacements.Fullscreen,
                        mainObjectType: c.DomainObjectType.NonApplicable,
                        mainObjectId: c.DomainObjectType.NonApplicable,
                        children: (0, l.jsx)(x, { ...e }),
                    });
        },
        26827: (e) => {
            e.exports = {
                root: 'NotFound_root__47ZX6',
                root_desktop: 'NotFound_root_desktop___QqSb',
                container: 'NotFound_container__h1XeE',
                navigation: 'NotFound_navigation__q8rIW',
                content: 'NotFound_content__3kry_',
                icon: 'NotFound_icon___Wa9y',
                title: 'NotFound_title__akG_o',
                important: 'NotFound_important__z1LWl',
                text: 'NotFound_text__oxDZv',
                button: 'NotFound_button__jF4uH',
            };
        },
        28166: (e, t, o) => {
            'use strict';
            o.d(t, { Lz: () => l, ov: () => s });
            let l = ''.concat('yandexmusic', ':'),
                s = ''.concat(l, '//');
        },
        29505: (e, t, o) => {
            Promise.resolve().then(o.bind(o, 29725));
        },
        29725: (e, t, o) => {
            'use strict';
            (o.r(t), o.d(t, { default: () => r }));
            var l = o(88800),
                s = o(84961),
                n = o(53548),
                i = o(24975),
                c = o(72288);
            let a = (0, s.PA)(() => {
                    let { concerts: e } = (0, c.g)();
                    return (
                        (0, n.useEffect)(
                            () => () => {
                                e.resetPageData();
                            },
                            [e],
                        ),
                        (0, l.jsx)(i.NotFound, {})
                    );
                }),
                r = () => (0, l.jsx)(a, {});
        },
        38860: (e, t, o) => {
            'use strict';
            o.d(t, { z: () => n });
            var l = o(53548),
                s = o(41168);
            let n = () => (0, l.useContext)(s.P);
        },
        41168: (e, t, o) => {
            'use strict';
            o.d(t, { P: () => l });
            let l = (0, o(53548).createContext)(null);
        },
        44230: (e, t, o) => {
            'use strict';
            o.d(t, { M: () => s, g: () => n });
            var l = o(53548);
            let s = (0, l.createContext)({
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
                n = () => (0, l.useContext)(s);
        },
        46422: (e, t, o) => {
            'use strict';
            o.d(t, { Q: () => s, W: () => n });
            var l = o(53548);
            let s = (0, l.createContext)({
                pushState: () => {},
                replaceState: () => {},
                forward: () => {},
                back: () => {},
                canForward: !1,
                canBack: !1,
                state: null,
                length: 0,
            });
            function n() {
                return (0, l.useContext)(s);
            }
        },
        50320: (e) => {
            e.exports = { root: 'NavigationControls_root__V2A3_' };
        },
        78940: (e, t, o) => {
            'use strict';
            (o.d(t, { Z: () => a }), o(30282));
            var l = o(58390),
                s = o(18755),
                n = o(67174),
                i = o(15947),
                c = o(97261);
            let a = (e) => {
                let t = (0, l.useRouter)(),
                    { href: o, target: a } = (0, n.u)(e);
                return (0, s.c)((e) => {
                    let l = (0, i.U)(o, window.location.href, a);
                    if (!l) {
                        null == e || e.preventDefault();
                        return;
                    }
                    (null != e && e.metaKey) ||
                        (null != e && e.ctrlKey) ||
                        (null != e && e.shiftKey) ||
                        (l.type === c.I.EXTERNAL || l.type === c.I.DEEPLINK
                            ? ((e) => {
                                  let { target: t, rel: o } = (0, n.u)(e, { options: { isExternalLink: !0 } });
                                  window.open(e, t, o);
                              })(l.href)
                            : t.push(l.href));
                });
            };
        },
        95210: (e, t, o) => {
            'use strict';
            o.d(t, { N: () => n });
            var l = o(53548),
                s = o(38860);
            let n = (e) => {
                let t = (0, l.useRef)(!1),
                    o = (0, s.z)();
                (0, l.useEffect)(() => {
                    (e && (null == o || o.disable(), (t.current = !0)), !e && t.current && (null == o || o.enable(), (t.current = !1)));
                }, [e, o]);
            };
        },
        97261: (e, t, o) => {
            'use strict';
            o.d(t, { I: () => l });
            var l = (function (e) {
                return ((e.INTERNAL = 'internal'), (e.EXTERNAL = 'external'), (e.DEEPLINK = 'deeplink'), e);
            })({});
        },
        98427: (e, t, o) => {
            'use strict';
            o.d(t, { b: () => l });
            var l = (function (e) {
                return (
                    (e.ALBUM = 'album'),
                    (e.PLAYLIST = 'playlist'),
                    (e.ARTIST = 'artist'),
                    (e.ARTIST_TRACKS = 'artist_tracks'),
                    (e.ARTIST_SIMILAR = 'artist_similar'),
                    (e.ARTIST_ALBUMS = 'artist_albums'),
                    (e.ARTIST_DISCOGRAPHY = 'artist_discography'),
                    (e.ARTIST_COMPILATIONS = 'artist_compilations'),
                    (e.ARTIST_CONCERTS = 'artist_concerts_screen'),
                    (e.ARTIST_CLIPS = 'artist_clips'),
                    (e.CHART = 'chart'),
                    (e.CHART_PODCASTS = 'chart_podcasts'),
                    (e.CHART_PODCASTS_CATEGORY = 'chart_podcasts_category'),
                    (e.HOME = 'home'),
                    (e.SEARCH = 'search'),
                    (e.SIDEBAR = 'sidebar'),
                    (e.OWN_COLLECTION = 'own_collection'),
                    (e.OWN_ALBUMS = 'own_albums'),
                    (e.OWN_DISLIKES = 'own_dislikes'),
                    (e.OWN_PODCASTS = 'own_podcasts'),
                    (e.OWN_ARTISTS = 'own_artists'),
                    (e.OWN_PLAYLISTS = 'own_playlists'),
                    (e.OWN_TRACKS = 'own_tracks'),
                    (e.OWN_CLIPS = 'own_clips'),
                    (e.RADIO = 'radio'),
                    (e.GENRE = 'genre'),
                    (e.GENRE_ALBUMS = 'genre_albums'),
                    (e.GENRE_ARTISTS = 'genre_artists'),
                    (e.GENRE_PLAYLISTS = 'genre_playlists'),
                    (e.TAG = 'tag'),
                    (e.POST = 'post'),
                    (e.HISTORY = 'history'),
                    (e.FAMILIAR_YOU = 'familiar_you'),
                    (e.PODCAST = 'podcast'),
                    (e.AUDIOBOOK = 'audiobook'),
                    (e.NON_MUSIC = 'non_music'),
                    (e.NON_MUSIC_CATEGORY_PLAYLISTS = 'non_music_category_playlists'),
                    (e.NON_MUSIC_ALBUMS = 'non_music_albums'),
                    (e.LANDING = 'landing'),
                    (e.ENTITIES = 'entities'),
                    (e.TRAILER = 'trailer'),
                    (e.TRACK = 'track'),
                    (e.TRACK_SCREEN = 'track_screen'),
                    (e.PLAYER = 'player'),
                    (e.KIDS = 'kids'),
                    (e.KIDS_EDITORIAL_PLAYLISTS = 'kids_editorial_playlists'),
                    (e.KIDS_EDITORIAL_ALBUMS = 'kids_editorial_albums'),
                    (e.DOWNLOADS_TRACKS = 'downloads_tracks'),
                    (e.COLLECTION_KIDS = 'collection_kids'),
                    (e.COLLECTION_KIDS_ALBUMS = 'collection_kids_albums'),
                    (e.COLLECTION_KIDS_PLAYLISTS = 'collection_kids_playlists'),
                    (e.COLLECTION_KIDS_TRACKS = 'collection_kids_tracks'),
                    (e.COLLECTION_VIBE_ROOMS = 'multivibe_screen'),
                    (e.VIDEO_PLAYER = 'video_player'),
                    (e.LABEL = 'label'),
                    (e.LABEL_ALBUMS = 'label_albums'),
                    (e.LABEL_ARTISTS = 'label_artists'),
                    (e.PAYWALL = 'paywall'),
                    (e.CONCERTS = 'concerts'),
                    (e.CONCERT_LOCATION_SELECTOR = 'concert_location_selector'),
                    (e.PROMOLANDING_ALBUM = 'promolanding_album'),
                    (e.CONCERT = 'concert_screen'),
                    (e.PAGE_NOT_FOUND_SCREEN = 'page_not_found_screen'),
                    (e.WAVE_LANDING_SCREEN = 'wave_landing_screen'),
                    (e.FACT_SCREEN = 'fact_screen'),
                    (e.LUMEN_FACT_SCREEN = 'lumen_fact_screen'),
                    (e.LUMEN_AWAKENING_SCREEN = 'lumen_awakening_screen'),
                    (e.MULTIVIBE_SENDING_INVITATION_SCREEN = 'multivibe_sending_invitation_screen'),
                    (e.MULTIVIBE_ACTION_SCREEN = 'multivibe_action_screen'),
                    (e.MULTIVIBE_LIMIT_SCREEN = 'multivibe_limit_screen'),
                    (e.MULTIVIBE_UNIFIED_SCREEN = 'multivibe_unified_screen'),
                    e
                );
            })({});
        },
    },
    (e) => {
        (e.O(0, [4262, 5442, 6706, 4786, 6389, 4212, 9598, 1793, 5200, 763, 2670, 7358], () => e((e.s = 29505))), (_N_E = e.O()));
    },
]);

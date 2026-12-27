(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7980],
    {
        659: (e, t, s) => {
            (Promise.resolve().then(s.bind(s, 57328)), Promise.resolve().then(s.bind(s, 67213)));
        },
        1698: (e, t, s) => {
            'use strict';
            s.d(t, { e: () => i });
            var a = s(88800),
                r = s(37770);
            let i = (e) => {
                let {
                    isActive: t,
                    itemClassName: s,
                    round: i,
                    centered: l,
                    withInfo: o,
                    count: n = 10,
                    shimmerClassName: c,
                    linesCount: u,
                    'aria-label': d,
                    withSubcover: m,
                } = e;
                return Array.from(Array(n).keys()).map((e) =>
                    (0, a.jsx)(
                        r.V,
                        { isActive: t, linesCount: u, className: s, round: i, centered: l, withInfo: o, withSubcover: m, 'aria-label': d, shimmerClassName: c },
                        e,
                    ),
                );
            };
        },
        1812: (e, t, s) => {
            'use strict';
            s.d(t, { A: () => a });
            let a = (0, s(12284).A)(Object.getPrototypeOf, Object);
        },
        1884: (e) => {
            e.exports = {
                root: 'CollectionAlbumsPageHeader_root__87L_c',
                container: 'CollectionAlbumsPageHeader_container__96cIo',
                title: 'CollectionAlbumsPageHeader_title__1Ps8d',
                tabs: 'CollectionAlbumsPageHeader_tabs__P4GTY',
                tab: 'CollectionAlbumsPageHeader_tab__JSFBc',
                tabsShimmer: 'CollectionAlbumsPageHeader_tabsShimmer__fGlR0',
                tabShimmer: 'CollectionAlbumsPageHeader_tabShimmer__9hCc6',
                staticHeader: 'CollectionAlbumsPageHeader_staticHeader__YNfX4',
                important: 'CollectionAlbumsPageHeader_important__0dgC2',
                stickyHeader: 'CollectionAlbumsPageHeader_stickyHeader__L_1IS',
            };
        },
        3150: (e, t, s) => {
            'use strict';
            s.d(t, { j: () => a });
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
        4370: (e, t, s) => {
            'use strict';
            s.d(t, { Z: () => r });
            var a = s(67174);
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
        7628: (e, t, s) => {
            'use strict';
            s.d(t, { H: () => _ });
            var a = s(88800),
                r = s(74648),
                i = s(58390),
                l = s(17392),
                o = s(18755),
                n = s(31006),
                c = s(24767),
                u = s(99890),
                d = s(4086),
                m = s(41928);
            let _ = (e) => {
                let { size: t = 'm', variant: s = 'default', color: _ = 'primary', withRipple: h = !0, buttonText: p, isBlock: b, key: A, className: g } = e,
                    x = (0, i.useRouter)(),
                    v = (0, m.N)().get(d.QG),
                    E = (0, o.c)(() => {
                        v.authorizationUrl && ((0, u.uV)({ stage: 'attempt-start', trigger: 'user' }), x.push(v.authorizationUrl));
                    });
                return (0, a.jsx)(
                    n.t,
                    {
                        onClick: E,
                        className: g,
                        isBlock: b,
                        color: _,
                        variant: s,
                        size: t,
                        radius: 'xxxl',
                        withRipple: h,
                        'data-test-id': l.S7.UNAUTHORIZED_BUTTON,
                        children: p || (0, a.jsx)(c.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, a.jsx)(r.A, { id: 'authorization.enter-button' }) }),
                    },
                    A,
                );
            };
        },
        8273: (e, t, s) => {
            'use strict';
            s.d(t, { E: () => n });
            var a = s(88800),
                r = s(65724),
                i = s(1952),
                l = s(34411),
                o = s.n(l);
            let n = (e) => {
                let { isActive: t, count: s = 2, className: l, width: n } = e;
                return (0, a.jsx)('div', {
                    className: (0, r.$)(o().root, l),
                    children: Array.from({ length: s }, (e, s) => (0, a.jsx)(i.W, { isActive: t, width: n, className: o().cover, radius: 'round' }, s)),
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
        14912: (e, t, s) => {
            'use strict';
            s.d(t, { X: () => r });
            var a = s(53548);
            let r = () =>
                (0, a.useCallback)((e) => {
                    {
                        let t = window.history.state;
                        window.history.replaceState(t, '', e);
                    }
                }, []);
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
        16992: (e, t, s) => {
            'use strict';
            s.d(t, { $: () => n });
            var a = s(95958),
                r = s(3176),
                i = s(50273),
                l = s(57276);
            let o = function (e) {
                if (!(0, i.A)(e)) return !1;
                var t = (0, r.A)(e);
                return '[object Error]' == t || '[object DOMException]' == t || ('string' == typeof e.message && 'string' == typeof e.name && !(0, l.A)(e));
            };
            function n(e, t) {
                let s = ((e) => {
                        try {
                            return o(e) ? e : Error(String(e));
                        } catch {
                            return Error('Unknown error');
                        }
                    })(t),
                    r = { [a.R8]: s.message };
                return ('code' in s && ('string' == typeof s.code || 'number' == typeof s.code) && (r[a.Vj] = s.code), [{ name: s.name, message: e, stack: s.stack }, r]);
            }
        },
        17017: (e, t, s) => {
            'use strict';
            var a;
            (s.d(t, { Z: () => a }),
                (function (e) {
                    ((e.METHOD_NOT_SUPPORTED = 'E_BEACON_METHOD_NOT_SUPPORTED'),
                        (e.NOT_AVAILABLE = 'E_BEACON_NOT_AVAILABLE'),
                        (e.QUEUE_FAILED = 'E_BEACON_QUEUE_FAILED'),
                        (e.NO_RESPONSE_DATA = 'E_BEACON_NO_RESPONSE_DATA'),
                        (e.RETRY_EXHAUSTED = 'E_BEACON_RETRY_EXHAUSTED'));
                })(a || (a = {})));
        },
        17944: (e, t, s) => {
            'use strict';
            s.d(t, { H: () => a });
            var a = (function (e) {
                return ((e.LIKED_ALBUMS = 'liked'), (e.UPCOMING_ALBUMS = 'upcoming'), e);
            })({});
        },
        19840: (e, t, s) => {
            'use strict';
            (s.d(t, { G: () => r }), s(46606));
            var a = s(91136);
            class r extends a.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(e, t) {
                    (super(e, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: t.cause }),
                        (this.statusCode = t.statusCode),
                        Object.setPrototypeOf(this, r.prototype));
                }
            }
        },
        25596: (e, t, s) => {
            'use strict';
            s.d(t, { P: () => y });
            var a = s(88800),
                r = s(96706),
                i = s(53548),
                l = s(50987),
                o = s(76978),
                n = s(29595),
                c = s(74965),
                u = s(72288),
                d = s(66943),
                m = s(65724),
                _ = s(74648),
                h = s(17392),
                p = s(12737),
                b = s(24767),
                A = s(17944),
                g = s(81877),
                x = s(91292),
                v = s(59304),
                E = s(59357),
                f = s.n(E);
            let N = (e) => {
                    let { closeToast: t, albumTitle: s, coverUri: r, isPresave: o, entityTitle: n, className: c } = e,
                        { formatMessage: u } = (0, l.A)(),
                        d = (0, i.useMemo)(
                            () => (o ? (0, a.jsx)(_.A, { id: 'notifications-info.added-to' }) : (0, a.jsx)(_.A, { id: 'notifications-info.removed-from' })),
                            [o],
                        ),
                        E = (0, i.useMemo)(
                            () => (o ? (0, a.jsx)(_.A, { id: 'notifications-info.to-collection' }) : (0, a.jsx)(_.A, { id: 'notifications-info.from-collection' })),
                            [o],
                        ),
                        N = (0, i.useMemo)(
                            () =>
                                o
                                    ? u({ id: 'notifications-info.album-added-to-collection-aria-label' }, { entity: n })
                                    : u({ id: 'notifications-info.album-removed-from-collection-aria-label' }, { entity: n }),
                            [o, n, u],
                        ),
                        C = (0, i.useMemo)(
                            () =>
                                (0, a.jsxs)(b.t, {
                                    className: f().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    'data-test-id': h.S7.BASE_NOTIFICATION_PRESAVE_TEXT,
                                    'aria-hidden': !0,
                                    children: [
                                        (0, a.jsx)(_.A, { id: 'entity-names.album' }),
                                        '\xa0',
                                        (0, a.jsxs)(b.t, { className: f().title, variant: 'span', type: 'controls', size: 'm', lineClamp: 1, children: [n, '\xa0'] }),
                                        d,
                                        '\xa0',
                                        (0, a.jsx)(x.N, {
                                            className: f().link,
                                            href: '/collection/albums?tab='.concat(A.H.UPCOMING_ALBUMS),
                                            title: String(E),
                                            children: (0, a.jsx)(b.t, { variant: 'span', type: 'controls', size: 'm', lineClamp: 1, children: E }),
                                        }),
                                    ],
                                }),
                            [n, d, E],
                        );
                    return (0, a.jsx)(v.$, {
                        className: (0, m.$)(f().root, c),
                        message: (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(p.t, { children: (0, a.jsx)('p', { role: 'alert', 'aria-label': N }) }), C] }),
                        cover: (0, a.jsx)(g.B, { className: f().image, src: r, size: 100, fit: 'cover', alt: s, withAvatarReplace: !0 }),
                        closeToast: t,
                        coverRadius: 's',
                    });
                },
                C = (e) => {
                    let { upcomingAlbum: t, closeToast: s } = e;
                    return (0, a.jsx)(N, { closeToast: s, albumTitle: t.title, coverUri: t.coverUri, entityTitle: t.title, isPresave: t.isPresave });
                },
                y = (e) => {
                    let { user: t } = (0, u.g)(),
                        { notify: s } = (0, c.l)(),
                        [m, _] = (0, i.useState)(!1),
                        { formatMessage: h } = (0, l.A)();
                    return (0, i.useCallback)(async () => {
                        if (!t.isAuthorized)
                            return void s((0, a.jsx)(d.h, { error: h({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: n.u.ERROR });
                        if (m) return;
                        let i = { ...(0, r.HO)(e), isPresave: !e.isPresave };
                        _(!0);
                        let l = await e.toggleLike();
                        (_(!1),
                            l === o.J.OK
                                ? s((0, a.jsx)(C, { upcomingAlbum: i }), { containerId: n.u.INFO })
                                : s((0, a.jsx)(d.h, { error: h({ id: 'error-messages.error-during-action' }) }), { containerId: n.u.ERROR }));
                    }, [t.isAuthorized, m, e, s, h]);
                };
        },
        31108: (e, t, s) => {
            'use strict';
            s.d(t, { M: () => S });
            var a = s(88800),
                r = s(65724),
                i = s(84961),
                l = s(53548),
                o = s(50987),
                n = s(74648),
                c = s(84807),
                u = s(17392),
                d = s(65840),
                m = s(31006),
                _ = s(71142),
                h = s(19696),
                p = s(15757),
                b = s(24767),
                A = s(25596),
                g = s(13946),
                x = s(32414),
                v = s(72288),
                E = s(81877),
                f = s(90224),
                N = s(49738),
                C = s(43708),
                y = s.n(C);
            let S = (0, i.PA)((e) => {
                let { className: t, children: s, upcomingAlbum: i, contentLinesCount: C } = e,
                    { user: S } = (0, v.g)(),
                    j = (0, c.D)(),
                    { formatMessage: L, formatDate: T } = (0, o.A)(),
                    I = (0, A.P)(i),
                    P = i.getKey('PlayButton'),
                    O = i.getKey('LikeButton'),
                    R = (0, l.useMemo)(() => {
                        let e = L({ id: 'entity-names.upcoming-album-name' }, { upcomingAlbumName: i.title }),
                            t = i.isPresave ? L({ id: 'entity-names.has-your-like' }) : '';
                        return ''.concat(e, ' ').concat(t);
                    }, [L, i.title, i.isPresave]),
                    M = (0, d.L)(() =>
                        (0, a.jsxs)(p.t, {
                            className: y().cover,
                            radius: 's',
                            withShadow: !0,
                            children: [
                                (0, a.jsx)(E.B, { className: y().image, src: i.coverUri, size: 200, fit: 'cover', alt: R, withAvatarReplace: !0 }),
                                (0, a.jsx)(_.h, {
                                    className: y().controls,
                                    playControl: (0, a.jsx)(
                                        m.t,
                                        {
                                            className: y().lockButton,
                                            disabled: !0,
                                            radius: 'xxxl',
                                            variant: 'default',
                                            size: 's',
                                            icon: (0, a.jsx)(h.t, { variant: 'lock', size: 'xxs', className: y().lockIcon }),
                                            'aria-label': L({ id: 'entity-names.upcoming-album-play-disabled' }),
                                            'data-test-id': u.Kq.album.UPCOMING_ALBUM_LOCK_BUTTON,
                                        },
                                        P,
                                    ),
                                    likeControl: (0, a.jsx)(
                                        N.c,
                                        {
                                            className: (0, r.$)(y().control, y().presaveButton),
                                            isLiked: i.isPresave,
                                            onClick: I,
                                            variant: 'default',
                                            size: 's',
                                            iconSize: 'xxs',
                                            disabled: !S.isAuthorized,
                                        },
                                        O,
                                    ),
                                }),
                            ],
                        }),
                    );
                return (0, a.jsxs)(_.M, {
                    ref: j,
                    className: (0, r.$)(y().root, t),
                    'aria-label': R,
                    explicitMarkComponent: i.explicitDisclaimer && (0, a.jsx)(f.N, { getDescriptionTexts: i.getDescriptionTexts, variant: i.explicitDisclaimer }),
                    title: (0, a.jsx)(b.t, {
                        variant: 'div',
                        type: 'entity',
                        size: 's',
                        weight: 'medium',
                        lineClamp: 2,
                        'data-test-id': u.Kq.album.UPCOMING_ALBUM_TITLE,
                        children: i.title,
                    }),
                    contentLinesCount: C,
                    view: M,
                    description: (0, a.jsx)(g.i, { className: y().artists, artists: i.artists, lineClamp: 1, linkClassName: y().artistLink, captionSize: 's' }),
                    'data-test-id': u.Kq.album.UPCOMING_ALBUM_CARD,
                    children: [
                        (0, a.jsx)(b.t, {
                            className: y().releaseDate,
                            variant: 'div',
                            type: 'entity',
                            size: 's',
                            weight: 'medium',
                            lineClamp: 1,
                            'data-test-id': u.Kq.album.UPCOMING_ALBUM_RELEASE_DATE,
                            children: (0, a.jsx)(n.A, { id: 'entity-names.upcoming-album-date', values: { releaseDate: T(i.releaseDate, (0, x.s)()) } }),
                        }),
                        s,
                    ],
                });
            });
        },
        34303: (e, t, s) => {
            'use strict';
            s.d(t, { K: () => a });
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
        34411: (e) => {
            e.exports = { root: 'TabCoversShimmers_root__0Uskz', cover: 'TabCoversShimmers_cover__HZu32' };
        },
        36978: (e) => {
            e.exports = {
                root: 'CollectionAlbumsPageEmpty_root__7yn1F',
                icon: 'CollectionAlbumsPageEmpty_icon__XFf9x',
                title: 'CollectionAlbumsPageEmpty_title__hMQde',
                text: 'CollectionAlbumsPageEmpty_text__jp_lj',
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
        43708: (e) => {
            e.exports = {
                root: 'UpcomingAlbumCard_root__lSZ5l',
                controls: 'UpcomingAlbumCard_controls__fQ50f',
                cover: 'UpcomingAlbumCard_cover__qvU1m',
                image: 'UpcomingAlbumCard_image__WKtGR',
                releaseDate: 'UpcomingAlbumCard_releaseDate__EvDzB',
                artists: 'UpcomingAlbumCard_artists__Jp1OE',
                artistLink: 'UpcomingAlbumCard_artistLink__RSqXw',
                control: 'UpcomingAlbumCard_control__pSMdI',
                presaveButton: 'UpcomingAlbumCard_presaveButton__ixwy_',
                lockButton: 'UpcomingAlbumCard_lockButton__9_qyp',
                lockIcon: 'UpcomingAlbumCard_lockIcon__wtvkP',
            };
        },
        44937: (e) => {
            e.exports = { root: 'CollectionAlbumsPage_root__qMtcC' };
        },
        46606: (e, t, s) => {
            'use strict';
            var a;
            (s.d(t, { X: () => a }),
                (function (e) {
                    ((e[(e.NOT_MODIFIED = 304)] = 'NOT_MODIFIED'),
                        (e[(e.NOT_FOUND = 404)] = 'NOT_FOUND'),
                        (e[(e.BAD_REQUEST = 400)] = 'BAD_REQUEST'),
                        (e[(e.REQUEST_TIMEOUT = 408)] = 'REQUEST_TIMEOUT'),
                        (e[(e.PRECONDITION_FAILED = 412)] = 'PRECONDITION_FAILED'),
                        (e[(e.TEAPOT = 418)] = 'TEAPOT'));
                })(a || (a = {})));
        },
        51072: (e, t, s) => {
            'use strict';
            s.d(t, { D: () => i });
            var a = s(4182),
                r = s(3150);
            let i = (e, t, s) => {
                switch (e) {
                    case r.j.YANDEX:
                        if (t === a.r.RU || t === a.r.KZ || t === a.r.KG) return 'https://ya.ru';
                        return;
                    case r.j.YANDEX_PROJECTS:
                        if (t === a.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(s);
                    case r.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(s);
                    case r.j.COPYRIGHT_HOLDER:
                        if (t === a.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(s);
                    case r.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(s);
                    case r.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case r.j.HELP:
                        if (t === a.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(s);
                    case r.j.PRIVACY_POLICY:
                        if (t === a.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(s);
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
        57276: (e, t, s) => {
            'use strict';
            s.d(t, { A: () => u });
            var a = s(3176),
                r = s(1812),
                i = s(50273),
                l = Object.prototype,
                o = Function.prototype.toString,
                n = l.hasOwnProperty,
                c = o.call(Object);
            let u = function (e) {
                if (!(0, i.A)(e) || '[object Object]' != (0, a.A)(e)) return !1;
                var t = (0, r.A)(e);
                if (null === t) return !0;
                var s = n.call(t, 'constructor') && t.constructor;
                return 'function' == typeof s && s instanceof s && o.call(s) == c;
            };
        },
        57328: (e, t, s) => {
            'use strict';
            s.d(t, { WithAuth: () => A });
            var a = s(88800),
                r = s(84961),
                i = s(58390),
                l = s(65724),
                o = s(74648),
                n = s(17392),
                c = s(97674),
                u = s(24767),
                d = s(7628),
                m = s(42674),
                _ = s.n(m);
            let h = (0, r.PA)(() =>
                (0, a.jsxs)('div', {
                    className: _().root,
                    'data-test-id': n.e8.login.LOGIN_WIDGET,
                    children: [
                        (0, a.jsx)(c.t, {
                            className: (0, l.$)(_().title, _().important),
                            variant: 'h3',
                            size: 'xs',
                            'data-test-id': n.e8.login.LOGIN_TITLE,
                            children: (0, a.jsx)(o.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, a.jsx)(u.t, {
                            className: (0, l.$)(_().text, _().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            'data-test-id': n.e8.login.LOGIN_TEXT,
                            children: (0, a.jsx)(o.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, a.jsx)(d.H, { size: 'l', className: _().button }),
                    ],
                }),
            );
            var p = s(4370),
                b = s(72288);
            let A = (0, r.PA)((e) => {
                let { children: t, withRedirectToMainPage: s } = e,
                    { user: r } = (0, b.g)();
                return r.isAuthorized ? t : (s && (0, i.redirect)(p.Z.main.href), (0, a.jsx)(h, {}));
            });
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
        59357: (e) => {
            e.exports = {
                link: 'BaseNotificationPresave_link__4uQhM',
                title: 'BaseNotificationPresave_title__bEloI',
                text: 'BaseNotificationPresave_text__3Kv9j',
                image: 'BaseNotificationPresave_image__Hb7ve',
            };
        },
        60266: (e, t, s) => {
            'use strict';
            s.d(t, { A: () => l });
            var a = s(88800);
            s(30282);
            var r = s(11006),
                i = s.n(r);
            let l = (e) => {
                let { children: t } = e;
                return (0, a.jsx)('footer', { className: i().empty });
            };
        },
        62293: (e, t, s) => {
            'use strict';
            s.d(t, { v: () => r });
            var a = s(97956);
            let r = (e) => {
                let { checkExperiment: t, getDisclaimerContent: s, getExplicitContent: r, userRegion: i } = e;
                return 'ru' === i && t(a.z.WebNextFooterDisclaimer, 'on') ? s() : r();
            };
        },
        64485: (e, t, s) => {
            'use strict';
            var a;
            (s.d(t, { _: () => a }),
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
                })(a || (a = {})));
        },
        67213: (e, t, s) => {
            'use strict';
            s.d(t, { CollectionAlbumsPage: () => eo });
            var a = s(88800),
                r = s(84961),
                i = s(53548),
                l = s(58390),
                o = s(80822),
                n = s(37848),
                c = s(17392),
                u = s(85491),
                d = s(69630),
                m = s(98427),
                _ = s(44230),
                h = s(37670),
                p = s(72288),
                b = s(17944),
                A = s(34303),
                g = (function (e) {
                    return ((e[(e.LIKED_ALBUMS = 0)] = 'LIKED_ALBUMS'), (e[(e.UPCOMING_ALBUMS = 1)] = 'UPCOMING_ALBUMS'), e);
                })({}),
                x = s(44937),
                v = s.n(x),
                E = s(65724),
                f = s(50987),
                N = s(94394),
                C = s(31266),
                y = s(10079),
                S = s(64284),
                j = s(98904),
                L = s(60266),
                T = s(37770),
                I = s(79418),
                P = s(74648),
                O = s(97674),
                R = s(46422),
                M = s(63807),
                k = s(16689),
                U = s(87366),
                w = s(76099),
                D = s(4370),
                B = s(67174),
                H = s(14912);
            let z = (e) => {
                let t = (0, H.X)();
                return (0, i.useCallback)(
                    (s) => {
                        var a;
                        switch ((null == (a = e.onTabChange) || a.call(e, s), s)) {
                            case g.LIKED_ALBUMS: {
                                let { href: e } = (0, B.u)(D.Z.collectionAlbums.href, { query: { tab: b.H.LIKED_ALBUMS } });
                                t(e);
                                break;
                            }
                            case g.UPCOMING_ALBUMS: {
                                let { href: e } = (0, B.u)(D.Z.collectionAlbums.href, { query: { tab: b.H.UPCOMING_ALBUMS } });
                                t(e);
                            }
                        }
                    },
                    [t, e],
                );
            };
            var Y = s(1884),
                F = s.n(Y),
                G = s(1952);
            let K = () =>
                    (0, a.jsxs)('div', {
                        className: F().tabsShimmer,
                        children: [(0, a.jsx)(G.W, { className: F().tabShimmer }), (0, a.jsx)(G.W, { className: F().tabShimmer })],
                    }),
                X = (0, r.PA)((e) => {
                    var t, s, r;
                    let { tabsState: l, tabElementId: o } = e,
                        { collection: n } = (0, p.g)(),
                        { formatMessage: u } = (0, f.A)(),
                        d = (0, R.W)(),
                        { isScrolling: m } = (0, i.useContext)(M.B),
                        _ = z(l),
                        h = (0, i.useMemo)(
                            () =>
                                n.albums.items.length
                                    ? ''.concat(u({ id: 'entity-names.albums' }), ' • ').concat(n.albums.items.length)
                                    : u({ id: 'entity-names.albums' }),
                            [n.albums.items.length, u],
                        ),
                        b = (0, i.useMemo)(() => {
                            var e;
                            return (null == (e = n.albums.upcomingAlbums.items) ? void 0 : e.length)
                                ? ''.concat(u({ id: 'entity-names.upcoming-albums' }), ' • ').concat(n.albums.upcomingAlbums.items.length)
                                : u({ id: 'entity-names.upcoming-albums' });
                        }, [null == (t = n.albums.upcomingAlbums.items) ? void 0 : t.length, u]);
                    return (0, a.jsxs)('header', {
                        className: F().root,
                        'aria-hidden': m,
                        'data-test-id': c.Xk.collection.COLLECTION_ALBUMS_PAGE_STATIC_HEADER,
                        children: [
                            (0, a.jsxs)('div', {
                                className: F().container,
                                children: [
                                    d.canBack && (0, a.jsx)(k.L, { withForwardControl: !1, withBackwardControl: d.canBack, shouldFocusOnMount: !m }),
                                    (0, a.jsx)(O.t, {
                                        variant: 'h2',
                                        weight: 'bold',
                                        size: 'xl',
                                        lineClamp: 1,
                                        className: F().title,
                                        'data-test-id': c.Xk.collection.COLLECTION_ALBUMS_PAGE_STATIC_HEADER_TITLE,
                                        children: (0, a.jsx)(P.A, { id: 'entity-names.favourite-albums' }),
                                    }),
                                ],
                            }),
                            (0, a.jsxs)(w.wI, {
                                isShimmerVisible: n.albums.isLoading,
                                shimmer: (0, a.jsx)(K, {}),
                                className: F().tabs,
                                elementId: o,
                                ...l,
                                onTabChange: _,
                                children: [
                                    (0, a.jsx)(U.o, {
                                        className: F().tab,
                                        value: g.LIKED_ALBUMS,
                                        title: h,
                                        'aria-label': u({ id: 'entity-names.albums-count' }, { value: n.albums.items.length }),
                                        'aria-hidden': m,
                                        tabIndex: m ? -1 : 0,
                                    }),
                                    (0, a.jsx)(U.o, {
                                        className: F().tab,
                                        value: g.UPCOMING_ALBUMS,
                                        title: b,
                                        'aria-label': u(
                                            { id: 'entity-names.upcoming-albums-count' },
                                            { value: null != (r = null == (s = n.albums.upcomingAlbums.items) ? void 0 : s.length) ? r : 0 },
                                        ),
                                        'aria-hidden': m,
                                        tabIndex: m ? -1 : 0,
                                    }),
                                ],
                            }),
                        ],
                    });
                });
            var q = s(70434),
                W = s.n(q);
            let V = (0, r.PA)((e) => {
                var t;
                let { forwardRef: s, tabsState: r, tabElementId: l } = e,
                    {
                        user: n,
                        collection: c,
                        settings: { isMobile: d },
                    } = (0, p.g)(),
                    { formatMessage: m } = (0, f.A)(),
                    _ = (0, i.useCallback)(
                        (e) => {
                            n.account.data.uid && c.albums.getData({ userId: n.account.data.uid, metaType: 'music', page: e, pageSize: 20 });
                        },
                        [c.albums, n.account.data.uid],
                    ),
                    h = (0, i.useMemo)(
                        () => ({
                            Header: () => (0, a.jsx)(X, { tabsState: r, tabElementId: l }),
                            Footer: () => (0, a.jsx)(L.A, { children: (0, a.jsx)(j.w, { className: W().footer }) }),
                        }),
                        [l, r],
                    ),
                    b = c.albums.isAlbumsLoading ? 20 : c.albums.items.length;
                return (0, a.jsx)('div', {
                    className: W().root,
                    children: (0, a.jsx)(u.Kp, {
                        value: r.value,
                        name: g.LIKED_ALBUMS,
                        elementId: l,
                        className: W().tabPanel,
                        children: (0, a.jsx)(C.F, {
                            blockId: S.U.ALBUMS,
                            blockType: S.U.ALBUMS,
                            blockPosX: 1,
                            blockPosY: 1,
                            objectsCount: c.albums.items.length,
                            children: (0, a.jsx)(I.$, {
                                className: (0, E.$)(W().scrollContainer, W().important),
                                customComponents: h,
                                itemContentCallback: (e) => {
                                    var t;
                                    let s = null == (t = c.albums.pagesLoader.items) ? void 0 : t[e],
                                        r = m({ id: 'loading-messages.entity-is-loading' }, { entityName: m({ id: 'entity-names.album' }) });
                                    return s
                                        ? (0, a.jsx)(
                                              N.B,
                                              {
                                                  objectType: o.DomainObjectType.Album,
                                                  objectId: String(s.id),
                                                  objectPosX: 1,
                                                  objectPosY: e + 1,
                                                  children: (0, a.jsx)(y.a, { album: s, contentLinesCount: 4, playbackBlockId: '' }),
                                              },
                                              s.id,
                                          )
                                        : (0, a.jsx)(T.V, { 'aria-label': r, linesCount: 4 });
                                },
                                totalCount: b,
                                onGetDataByPage: _,
                                pageSize: 20,
                                totalRequests: null != (t = c.albums.pagesLoader.requestsCount) ? t : 0,
                                listClassName: W().content,
                                itemClassName: W().item,
                                handleRef: s,
                                context: { listAriaLabel: m({ id: 'collection.liked-albums-list' }) },
                                isMobileLayout: d,
                                useWindowScroll: d,
                            }),
                        }),
                    }),
                });
            });
            var $ = s(72113),
                J = s(31108),
                Z = s(1698);
            let Q = (0, r.PA)((e) => {
                let { forwardRef: t, tabsState: s, tabElementId: r } = e,
                    { collection: l } = (0, p.g)(),
                    { formatMessage: o } = (0, f.A)(),
                    n = (0, i.useMemo)(() => {
                        var e;
                        let t = o({ id: 'loading-messages.entity-is-loading' }, { entityName: o({ id: 'entity-names.album' }) });
                        return l.albums.isUpcomingAlbumsLoading
                            ? (0, a.jsx)(Z.e, { isActive: !0, 'aria-label': t })
                            : null == (e = l.albums.upcomingAlbums.items)
                              ? void 0
                              : e.map((e) => (0, a.jsx)(J.M, { upcomingAlbum: e }, e.id));
                    }, [l.albums.isUpcomingAlbumsLoading, l.albums.upcomingAlbums, o]);
                return (0, a.jsxs)($.N, {
                    className: W().root,
                    containerClassName: (0, E.$)(W().scrollContainer, W().important),
                    ref: t,
                    children: [
                        (0, a.jsx)(X, { tabsState: s, tabElementId: r }),
                        (0, a.jsx)(u.Kp, { value: s.value, name: g.UPCOMING_ALBUMS, elementId: r, className: W().content, children: n }),
                        (0, a.jsx)(L.A, { children: (0, a.jsx)(j.w, { className: W().footer }) }),
                    ],
                });
            });
            var ee = s(19696),
                et = s(24767),
                es = s(36978),
                ea = s.n(es);
            let er = (0, r.PA)((e) => {
                let { tabsState: t, tabElementId: s } = e,
                    r = (0, i.useMemo)(() => {
                        switch (t.value) {
                            case g.LIKED_ALBUMS:
                                return (0, a.jsx)(P.A, { id: 'error-messages.empty-collection-albums-title' });
                            case g.UPCOMING_ALBUMS:
                                return (0, a.jsx)(P.A, { id: 'error-messages.empty-collection-upcoming-albums-title' });
                        }
                    }, [t.value]),
                    l = t.value === g.LIKED_ALBUMS;
                return (0, a.jsxs)(a.Fragment, {
                    children: [
                        (0, a.jsx)(X, { tabsState: t, tabElementId: s }),
                        (0, a.jsxs)(u.Kp, {
                            value: t.value,
                            name: t.value,
                            elementId: s,
                            className: ea().root,
                            children: [
                                (0, a.jsx)(ee.t, { className: ea().icon, size: 'l', variant: 'album' }),
                                (0, a.jsx)(O.t, {
                                    className: ea().title,
                                    variant: 'h3',
                                    size: 'xs',
                                    'data-test-id': c.Xk.collection.COLLECTION_ALBUMS_PAGE_EMPTY_TITLE,
                                    children: r,
                                }),
                                l &&
                                    (0, a.jsx)(et.t, {
                                        className: ea().text,
                                        variant: 'span',
                                        type: 'controls',
                                        size: 'l',
                                        weight: 'normal',
                                        children: (0, a.jsx)(P.A, { id: 'error-messages.empty-collection-albums-description' }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var ei = s(93317);
            let el = (0, r.PA)((e) => {
                    var t, s, r;
                    let { tabsState: l, tabElementId: o } = e,
                        { collection: n } = (0, p.g)(),
                        { formatMessage: u } = (0, f.A)(),
                        { isScrolling: d } = (0, i.useContext)(M.B),
                        m = (0, R.W)(),
                        _ = z(l),
                        h = (0, i.useMemo)(
                            () =>
                                n.albums.items.length
                                    ? ''.concat(u({ id: 'entity-names.albums' }), ' • ').concat(n.albums.items.length)
                                    : u({ id: 'entity-names.albums' }),
                            [n.albums.items.length, u],
                        ),
                        b = (0, i.useMemo)(() => {
                            var e, t;
                            return (null == (e = n.albums.upcomingAlbums.items) ? void 0 : e.length)
                                ? ''.concat(u({ id: 'entity-names.upcoming-albums' }), ' • ').concat(null == (t = n.albums.upcomingAlbums.items) ? void 0 : t.length)
                                : u({ id: 'entity-names.upcoming-albums' });
                        }, [null == (t = n.albums.upcomingAlbums.items) ? void 0 : t.length, u]);
                    return (0, a.jsx)(ei.Y, {
                        variant: ei.V.COMPOSITE,
                        staticClassName: (0, E.$)(F().staticHeader, F().important),
                        'aria-hidden': !d,
                        stickyClassName: (0, E.$)(F().stickyHeader, F().important),
                        stickyChild: (0, a.jsxs)('div', {
                            className: F().container,
                            'data-test-id': c.Xk.collection.COLLECTION_ALBUMS_PAGE_STICKY_HEADER,
                            children: [
                                m.canBack && (0, a.jsx)(k.L, { withForwardControl: !1, withBackwardControl: m.canBack, shouldFocusOnMount: !1, buttonSize: 'xs' }),
                                (0, a.jsxs)(w.wI, {
                                    isShimmerVisible: n.albums.isLoading,
                                    shimmer: (0, a.jsx)(K, {}),
                                    className: F().tabs,
                                    elementId: o,
                                    ...l,
                                    onTabChange: _,
                                    children: [
                                        (0, a.jsx)(U.o, {
                                            className: F().tab,
                                            value: g.LIKED_ALBUMS,
                                            title: h,
                                            'aria-label': u({ id: 'entity-names.albums-count' }, { value: n.albums.items.length }),
                                            'aria-hidden': !d,
                                            tabIndex: d ? 0 : -1,
                                        }),
                                        (0, a.jsx)(U.o, {
                                            className: F().tab,
                                            value: g.UPCOMING_ALBUMS,
                                            title: b,
                                            'aria-label': u(
                                                { id: 'entity-names.upcoming-albums-count' },
                                                { value: null != (r = null == (s = n.albums.upcomingAlbums.items) ? void 0 : s.length) ? r : 0 },
                                            ),
                                            'aria-hidden': !d,
                                            tabIndex: d ? 0 : -1,
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    });
                }),
                eo = (0, r.PA)(() => {
                    let e = (0, l.useSearchParams)(),
                        { user: t, collection: s, library: r } = (0, p.g)(),
                        { contentScrollRef: x, setContentScrollRef: E } = (0, _.g)(),
                        f = (0, i.useId)(),
                        N = (0, i.useMemo)(() => {
                            switch (e.get(A.K.TAB)) {
                                case b.H.LIKED_ALBUMS:
                                    break;
                                case b.H.UPCOMING_ALBUMS:
                                    return g.UPCOMING_ALBUMS;
                            }
                            return g.LIKED_ALBUMS;
                        }, [e]),
                        C = (0, u.zb)(N);
                    ((0, h.J)(s.albums.isResolved),
                        (0, i.useEffect)(
                            () => () => {
                                s.albums.reset();
                            },
                            [s.albums],
                        ));
                    let y = (0, i.useMemo)(() => {
                        switch (C.value) {
                            case g.LIKED_ALBUMS:
                                if (s.albums.isAlbumsEmpty) return (0, a.jsx)(er, { tabsState: C, tabElementId: f });
                                return (0, a.jsx)(V, { forwardRef: E, tabsState: C, tabElementId: f });
                            case g.UPCOMING_ALBUMS:
                                if (s.albums.isUpcomingAlbumsEmpty) return (0, a.jsx)(er, { tabsState: C, tabElementId: f });
                                return (0, a.jsx)(Q, { forwardRef: E, tabsState: C, tabElementId: f });
                        }
                    }, [s.albums.isAlbumsEmpty, s.albums.isUpcomingAlbumsEmpty, E, f, C]);
                    if (t.account.data.uid && s.albums.isNeededToLoad) {
                        let e = [
                            s.albums.getData({ userId: t.account.data.uid, metaType: 'music', page: 0, pageSize: 20 }),
                            s.albums.getPresaves({ userId: t.account.data.uid }),
                            r.getData(),
                        ];
                        (0, i.use)(Promise.allSettled(e));
                    }
                    return (0, a.jsx)(n.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: o.AppScreen.CollectionAlbumsScreen,
                        pageIdForFrom: m.b.OWN_ALBUMS,
                        children: (0, a.jsx)(d.h, {
                            scrollElement: x,
                            headerThreshold: 148,
                            children: (0, a.jsxs)('div', {
                                className: v().root,
                                'data-test-id': c.Xk.collection.COLLECTION_ALBUMS_PAGE,
                                children: [(0, a.jsx)(el, { tabsState: C, tabElementId: f }), y],
                            }),
                        }),
                    });
                });
        },
        67317: (e, t, s) => {
            'use strict';
            var a;
            (s.d(t, { T: () => a }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(a || (a = {})));
        },
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function s(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function a(e) {
                var a = [];
                return (function e(r) {
                    if (null === r || 'object' != typeof r) return r;
                    if (-1 !== a.indexOf(r)) return '[Circular]';
                    if ((a.push(r), 'function' == typeof r.toJSON))
                        try {
                            var i = e(r.toJSON());
                            return (a.pop(), i);
                        } catch (e) {
                            return s(e);
                        }
                    if (Array.isArray(r)) {
                        var l = r.map(e);
                        return (a.pop(), l);
                    }
                    var o = Object.keys(r).reduce(function (a, i) {
                        return (
                            (a[i] = e(
                                (function (e, a) {
                                    if (t.call(e, a))
                                        try {
                                            return e[a];
                                        } catch (e) {
                                            return s(e);
                                        }
                                    return e[a];
                                })(r, i),
                            )),
                            a
                        );
                    }, {});
                    return (a.pop(), o);
                })(e);
            }
            ((e.exports = function (e, t, s) {
                return JSON.stringify(a(e), t, s);
            }),
                (e.exports.ensureProperties = a));
        },
        70434: (e) => {
            e.exports = {
                root: 'CollectionAlbumsPageContent_root__2Ya18',
                scrollContainer: 'CollectionAlbumsPageContent_scrollContainer__0TjJm',
                important: 'CollectionAlbumsPageContent_important__fixM8',
                content: 'CollectionAlbumsPageContent_content__jcwRU',
                footer: 'CollectionAlbumsPageContent_footer__ZkUKY',
                item: 'CollectionAlbumsPageContent_item__I_Wuz',
                tabPanel: 'CollectionAlbumsPageContent_tabPanel__0qXKZ',
            };
        },
        72113: (e, t, s) => {
            'use strict';
            s.d(t, { N: () => u });
            var a = s(12540),
                r = s(70767),
                i = s(5332),
                l = s(53548),
                o = s(88800),
                n = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                c = (e) => {
                    let { forwardRef: t, className: s, containerClassName: l, children: c, ...u } = e,
                        d = (0, r.y)(t, null),
                        m = (0, i.L)({ listenIsScrolling: !0, elementRef: d });
                    return (0, o.jsx)('div', {
                        className: (0, a.t)(n.root, { [n.root_scrolling]: m, [n.root_notScrolling]: !m }, s),
                        ref: d,
                        ...u,
                        children: (0, o.jsx)('div', { className: (0, a.t)(n.container, l), children: c }),
                    });
                },
                u = (0, l.forwardRef)((e, t) => (0, o.jsx)(c, { forwardRef: t, ...e }));
        },
        72130: (e) => {
            e.exports = { root: 'TabCarousel_root__8DoRy' };
        },
        76099: (e, t, s) => {
            'use strict';
            s.d(t, { wI: () => x, zr: () => A, nR: () => g });
            var a = s(88800),
                r = s(65724),
                i = s(53548),
                l = s(17392),
                o = s(85491),
                n = s(1952),
                c = s(8273),
                u = s(16740),
                d = s.n(u);
            let m = (e) => {
                    let { isActive: t } = e;
                    return (0, a.jsxs)('div', {
                        className: (0, r.$)(d().root, d().root_withCovers),
                        children: [
                            (0, a.jsx)(c.E, { width: 36 }),
                            (0, a.jsxs)('div', {
                                className: d().lines,
                                children: [
                                    (0, a.jsx)(n.W, { isActive: t, width: 98, className: d().title }),
                                    (0, a.jsx)(n.W, { isActive: t, width: 85, className: d().subtitle }),
                                ],
                            }),
                        ],
                    });
                },
                _ = (e) => {
                    let { isActive: t, className: s } = e;
                    return (0, a.jsx)('div', { className: (0, r.$)(d().root, s), children: (0, a.jsx)(n.W, { isActive: t, width: 78, className: d().tab }) });
                };
            var h = s(72130),
                p = s.n(h);
            let b = (e) => {
                    let { isShimmerVisible: t, value: s, shimmer: i, children: l, onTabChange: n, className: c, elementId: u, forwardRef: d, ...m } = e;
                    return t && i ? i : (0, a.jsx)(o.tU, { className: (0, r.$)(p().root, c), value: s, elementId: u, onTabChange: n, ref: d, ...m, children: l });
                },
                A = (e) => {
                    let { isActive: t, className: s, shimmerClassName: i, count: l = 2 } = e;
                    return (0, a.jsx)('div', {
                        className: (0, r.$)(p().root, s),
                        children: Array.from({ length: l }, (e, s) => (0, a.jsx)(_, { isActive: t, className: i }, s)),
                    });
                },
                g = (e) => {
                    let { className: t, isActive: s, count: i = 2 } = e;
                    return (0, a.jsx)('div', { className: (0, r.$)(p().root, t), children: Array.from({ length: i }, (e, t) => (0, a.jsx)(m, { isActive: s }, t)) });
                },
                x = (0, i.forwardRef)((e, t) => {
                    let { ...s } = e;
                    return (0, a.jsx)(b, { forwardRef: t, ...s, 'data-test-id': l.S7.TAB_CAROUSEL });
                });
        },
        76978: (e, t, s) => {
            'use strict';
            var a;
            (s.d(t, { J: () => a }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(a || (a = {})));
        },
        79418: (e, t, s) => {
            'use strict';
            s.d(t, { $: () => b });
            var a = s(88800),
                r = s(65724),
                i = s(61013),
                l = s(53548);
            let o = (e) => {
                    let { style: t, forwardRef: s, context: r, ...i } = e,
                        l = (null == r ? void 0 : r.listAriaLabel) || void 0,
                        o = (null == r ? void 0 : r.listRole) || 'region';
                    return (0, a.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: o, 'aria-label': l, style: { ...t }, ref: s, ...i });
                },
                n = (0, l.forwardRef)((e, t) => (0, a.jsx)(o, { forwardRef: t, ...e }));
            var c = s(16434),
                u = s.n(c);
            let d = (e) => {
                    let { style: t, forwardRef: s, withFooter: i, withHeader: l, withForceScroll: o, ...n } = e;
                    return (0, a.jsx)('div', {
                        className: (0, r.$)(u().scroller, { [u().scroller_withFooter]: i, [u().scroller_withHeader]: l, [u().scroller_withForceScroll]: o }),
                        style: { ...t },
                        ref: s,
                        ...n,
                        tabIndex: -1,
                    });
                },
                m = (0, l.forwardRef)((e, t) => (0, a.jsx)(d, { forwardRef: t, ...e }));
            var _ = s(11689),
                h = s(75151);
            let p = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: s,
                            onRangeHandler: r,
                            debounceDurationInMs: i = 100,
                            totalCount: o = 0,
                            shouldTriggerRangeChangedOn: n = [],
                            endReached: c,
                            virtuosoRef: u,
                            ...d
                        } = e,
                        [m, p] = (0, l.useState)(null),
                        b = (0, l.useMemo)(
                            () =>
                                (0, _.A)((e) => {
                                    if ((null == r || r(e), n.length > 0 && p(e), t && s)) {
                                        let a = Math.floor(e.endIndex / t) + 1,
                                            r = Math.floor(e.startIndex / t);
                                        for (let e = r; e < a; e++) s(e);
                                    }
                                }, i),
                            [i, r, t, s, n],
                        );
                    (0, l.useEffect)(() => {
                        n.length > 0 && m && b(m);
                    }, n);
                    let A = (0, l.useMemo)(() => {
                        if (c)
                            return (0, _.A)((e) => {
                                c(e);
                            }, i);
                    }, [c, i]);
                    return (0, a.jsx)(h.sN, { ref: u, rangeChanged: b, totalCount: o, endReached: A, ...d });
                },
                b = (e) => {
                    let {
                            className: t,
                            customComponents: s,
                            onGetDataByPage: o,
                            onGetDataByRange: c,
                            itemClassName: d,
                            itemContentCallback: _,
                            listClassName: h,
                            overscan: b = 700,
                            pageSize: A = 20,
                            totalCount: g,
                            totalRequests: x,
                            debounceDurationInMs: v,
                            initialItemCount: E,
                            minInitialItemCount: f = 20,
                            handleRef: N,
                            alwaysShowScrollbar: C = !1,
                            testId: y,
                            isMobileLayout: S = !1,
                            shouldTriggerRangeChangedOn: j,
                            ...L
                        } = e,
                        [T, I] = (0, l.useState)(!1),
                        P = (0, l.useMemo)(
                            () =>
                                (0, i.A)((e) => {
                                    I(e);
                                }, 100),
                            [],
                        ),
                        O = (0, l.useMemo)(() => {
                            var e, t;
                            return S
                                ? {
                                      Scroller: m,
                                      List: null != (e = null == s ? void 0 : s.List) ? e : n,
                                      Item: null == s ? void 0 : s.Item,
                                      ScrollSeekPlaceholder: null == s ? void 0 : s.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: m,
                                      List: null != (t = null == s ? void 0 : s.List) ? t : n,
                                      Item: null == s ? void 0 : s.Item,
                                      Header: null == s ? void 0 : s.Header,
                                      Footer: null == s ? void 0 : s.Footer,
                                      ScrollSeekPlaceholder: null == s ? void 0 : s.ScrollSeekPlaceholder,
                                  };
                        }, [s, x, S]),
                        R = E ? Math.min(E, f) : void 0;
                    return (0, a.jsxs)('div', {
                        className: (0, r.$)(u().root, { [u().root_scrolling]: T || C, [u().root_notScrolling]: !T && !C }, t),
                        'data-test-id': y,
                        children: [
                            S && (null == s ? void 0 : s.Header) && s.Header(),
                            (0, a.jsx)(p, {
                                overscan: b,
                                components: O,
                                listClassName: h,
                                itemClassName: d,
                                isScrolling: P,
                                itemContent: _,
                                scrollerRef: N,
                                totalCount: g,
                                pageSize: A,
                                onPageHandler: o,
                                onRangeHandler: c,
                                debounceDurationInMs: v,
                                initialItemCount: R,
                                shouldTriggerRangeChangedOn: j,
                                ...L,
                            }),
                            S && (null == s ? void 0 : s.Footer) && s.Footer(),
                        ],
                    });
                };
        },
        85491: (e, t, s) => {
            'use strict';
            s.d(t, { Kp: () => p, oz: () => _, tU: () => m, zb: () => u });
            var a = s(12540),
                r = s(31006),
                i = s(53548),
                l = s(88800),
                o = { root: '_root_v06d5_1', button: '_button_v06d5_5', button_active: '_button_active_v06d5_9' },
                n = { root: '_root_r0bjp_1' },
                c = { root: '_root_p7d48_1' },
                u = (e) => {
                    let [t, s] = (0, i.useState)(e);
                    (0, i.useLayoutEffect)(() => {
                        s(e);
                    }, [e]);
                    let a = (0, i.useCallback)((e) => {
                        s(e);
                    }, []);
                    return (0, i.useMemo)(() => ({ value: t, onTabChange: a }), [t, a]);
                },
                d = (e) => {
                    let { className: t, variant: s = 'default', value: r, disabled: o, onTabChange: n, children: u, forwardRef: d, elementId: m = '', ..._ } = e;
                    return (0, l.jsx)('ol', {
                        className: (0, a.t)(c.root, c['root_variant_'.concat(s)], t),
                        ref: d,
                        role: 'tablist',
                        ..._,
                        children: u && i.Children.map(u, (e) => (0, i.cloneElement)(e, { onTabChange: n, active: e.props.value === r, disabled: o, elementId: m })),
                    });
                },
                m = (0, i.forwardRef)((e, t) => (0, l.jsx)(d, { forwardRef: t, ...e })),
                _ = (e) => {
                    let { className: t, onTabChange: s, active: n, value: c, loadingComponent: u, isLoadingInProgress: d, children: m, elementId: _ = '', ...h } = e,
                        p = (0, i.useCallback)(() => {
                            null == s || s(c);
                        }, [s, c]);
                    return d
                        ? u
                        : (0, l.jsx)('li', {
                              className: o.root,
                              children: (0, l.jsx)(r.t, {
                                  className: (0, a.t)(o.button, { [o.button_active]: n }, t),
                                  onClick: p,
                                  role: 'tab',
                                  id: ''.concat(_, '-').concat(c, '-tab'),
                                  'aria-controls': ''.concat(_, '-').concat(c, '-tabpanel'),
                                  'aria-selected': n,
                                  ...h,
                                  children: m,
                              }),
                          });
                },
                h = (e) => {
                    let { className: t, name: s, value: r, children: i, elementId: o = '', forwardRef: c, ...u } = e;
                    return (0, l.jsx)('div', {
                        className: (0, a.t)(n.root, t),
                        role: 'tabpanel',
                        hidden: r !== s,
                        id: ''.concat(o, '-').concat(r, '-tabpanel'),
                        'aria-labelledby': ''.concat(o, '-').concat(r, '-tab'),
                        ref: c,
                        ...u,
                        children: r === s && i,
                    });
                },
                p = (0, i.forwardRef)((e, t) => (0, l.jsx)(h, { forwardRef: t, ...e }));
        },
        87366: (e, t, s) => {
            'use strict';
            s.d(t, { o: () => p });
            var a = s(88800),
                r = s(65724),
                i = s(53548),
                l = s(17392),
                o = s(1952),
                n = s(85491),
                c = s(97674),
                u = s(24767),
                d = s(81877),
                m = s(8273),
                _ = s(58014),
                h = s.n(_);
            let p = (e) => {
                let {
                        className: t,
                        value: s,
                        title: _,
                        subtitle: p,
                        covers: b,
                        titleClassName: A,
                        withCovers: g,
                        withHeading: x,
                        withSubtitle: v,
                        isShimmerVisible: E,
                        ...f
                    } = e,
                    N = (0, i.useMemo)(
                        () =>
                            x
                                ? (0, a.jsx)(c.t, { className: (0, r.$)(h().title, A), variant: 'div', size: 'xs', weight: 'bold', lineClamp: 1, children: _ })
                                : (0, a.jsx)(u.t, {
                                      className: (0, r.$)(h().title, A),
                                      variant: 'div',
                                      type: 'controls',
                                      size: 'm',
                                      weight: 'bold',
                                      lineClamp: 1,
                                      children: _,
                                  }),
                        [_, A, x],
                    ),
                    C = (0, i.useMemo)(
                        () =>
                            g && !b && E
                                ? (0, a.jsx)(m.E, { width: 36, count: 1 })
                                : b
                                  ? (0, a.jsx)('span', {
                                        className: h().covers,
                                        children: b.map((e, t) => (0, a.jsx)(d.B, { className: h().image, src: e, fit: 'cover', size: 50, withAvatarReplace: !0 }, t)),
                                    })
                                  : null,
                        [b, E, g],
                    ),
                    y = (0, i.useMemo)(
                        () =>
                            v && !p && E
                                ? (0, a.jsx)(o.W, { isActive: !0, width: 84, className: h().shimmerSubtitle })
                                : p
                                  ? (0, a.jsx)(u.t, { className: h().subtitle, variant: 'div', type: 'controls', size: 's', weight: 'medium', lineClamp: 1, children: p })
                                  : null,
                        [E, p, v],
                    );
                return (0, a.jsxs)(n.oz, {
                    value: s,
                    className: (0, r.$)(
                        h().root,
                        { [h().tab_size_s]: !v && g, [h().tab_size_m]: !v && !g, [h().tab_withCovers]: g, [h().tab_withMissingCovers]: g && !b },
                        t,
                    ),
                    'data-test-id': l.S7.TAB,
                    ...f,
                    children: [C, (0, a.jsxs)('span', { className: h().description, children: [N, y] })],
                });
            };
        },
        88333: (e, t, s) => {
            'use strict';
            var a;
            (s.d(t, { _: () => a }),
                (function (e) {
                    ((e.UP = 'up'), (e.DOWN = 'down'), (e.SAME = 'same'), (e.NEW = 'new'));
                })(a || (a = {})));
        },
        89916: (e, t, s) => {
            'use strict';
            s.d(t, { GX: () => i.G, X1: () => a.X, m5: () => r.m });
            var a = s(46606),
                r = s(91136),
                i = s(19840);
            s(17017);
        },
        91136: (e, t, s) => {
            'use strict';
            s.d(t, { m: () => r });
            class a extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: s = 'E_INTERNAL', data: r = {}, ...i } = t,
                        l = e || 'Internal error';
                    (super(l, i), (this.message = l), (this.code = s), (this.data = r), (this.stack = Error(l).stack), Object.setPrototypeOf(this, a.prototype));
                }
            }
            class r extends a {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: t = 'E_HTTP_CLIENT', ...s } = {}) {
                    (super(e, { code: t, ...s }), Object.setPrototypeOf(this, r.prototype));
                }
            }
        },
        94144: (e, t, s) => {
            'use strict';
            s.d(t, { H: () => r, P: () => i });
            var a = s(53548);
            let r = (0, a.createContext)(null),
                i = () => (0, a.useContext)(r);
        },
        95958: (e, t, s) => {
            'use strict';
            s.d(t, { J9: () => o, NU: () => i, R8: () => u, U_: () => r, VT: () => l, Vj: () => d, n4: () => c, uU: () => a, z9: () => n });
            var a = 'http.method',
                r = 'http.url',
                i = 'http.url.query',
                l = 'http.request.headers',
                o = 'http.response.headers',
                n = 'http.status_code',
                c = 'http.response.duration',
                u = 'exception.message',
                d = 'exception.code';
        },
        98331: (e, t, s) => {
            'use strict';
            function a({ component: e, status: t, method: s, path: a, host: r }) {
                let i = r ? `${r} ` : '';
                return `[${e}] Request ${t} ${s} ${i}${a}`;
            }
            s.d(t, { n: () => a });
        },
        98904: (e, t, s) => {
            'use strict';
            s.d(t, { w: () => y });
            var a = s(88800),
                r = s(65724),
                i = s(84961),
                l = s(50987),
                o = s(30282),
                n = s(94144),
                c = s(51072),
                u = s(3150);
            let d = (e) => {
                let { formatMessage: t, language: s, tld: a, year: r } = e;
                return {
                    year: r,
                    yandexMusic: { id: u.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(u.j.YANDEX, a, s) },
                    yandexProjects: { id: u.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(u.j.YANDEX_PROJECTS, a, s) },
                };
            };
            var m = s(62293),
                _ = s(99839);
            let h = (e) => e(new Date(), (0, _.m)());
            var p = s(51611),
                b = s(72288),
                A = s(11006),
                g = s.n(A),
                x = s(17392),
                v = s(24767),
                E = s(91292);
            let f = (e) => {
                    let { className: t, data: s } = e;
                    return (0, a.jsxs)('div', {
                        className: (0, r.$)(g().copyrights, t),
                        'data-test-id': x.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, a.jsxs)(v.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: g().text,
                                children: [
                                    '\xa9 ',
                                    s.year,
                                    ' \xa0',
                                    (0, a.jsx)(E.N, {
                                        target: '_blank',
                                        href: s.yandexMusic.url,
                                        className: (0, r.$)(g().copyrightLink, g().yandexMusicLink),
                                        'data-test-id': x.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: s.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, a.jsx)(v.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, a.jsx)(E.N, {
                                target: '_blank',
                                href: s.yandexProjects.url,
                                className: g().copyrightLink,
                                'data-test-id': x.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: s.yandexProjects.title,
                            }),
                        ],
                    });
                },
                N = (e) => {
                    let { disclaimer: t, links: s } = e;
                    return (0, a.jsxs)('div', {
                        className: g().links,
                        children: [
                            (0, a.jsx)('ol', {
                                className: g().list,
                                'data-test-id': x.S7.FOOTER_LINKS_LIST,
                                children: s.map((e) => {
                                    let { id: t, title: s, url: r } = e;
                                    return (0, a.jsx)(
                                        'li',
                                        {
                                            className: g().item,
                                            children: (0, a.jsx)(E.N, { target: '_blank', href: r, className: g().link, 'data-test-id': x.S7.FOOTER_LINK, children: s }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, a.jsx)(v.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: g().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': x.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                C = (e) => {
                    let { className: t, data: s } = e;
                    return (0, a.jsxs)('footer', {
                        className: (0, r.$)(g().root, g().important, t),
                        'data-test-id': x.S7.FOOTER,
                        children: [(0, a.jsx)(N, { links: s.links, disclaimer: s.disclaimer }), (0, a.jsx)(f, { data: s.copyrights })],
                    });
                };
            (0, i.PA)((e) => {
                let { className: t } = e,
                    { location: s } = (0, b.g)(),
                    { formatDate: r, formatMessage: i } = (0, l.A)(),
                    { language: o } = (0, p.h)(),
                    n = d({ formatMessage: i, language: o, tld: s.tld, year: h(r) });
                return (0, a.jsx)(f, { className: t, data: n });
            });
            let y = (0, i.PA)((e) => {
                var t;
                let { className: s } = e,
                    { experiments: i, location: _, user: A } = (0, b.g)(),
                    { formatDate: x, formatMessage: v } = (0, l.A)(),
                    { isEnabled: E } = null != (t = (0, n.P)()) ? t : {},
                    { language: f } = (0, p.h)(),
                    N = ((e) => {
                        let { checkExperiment: t, formatMessage: s, isWebApplication: a, language: r, tld: i, userRegion: l, year: o } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: s, tld: a, language: r, userRegion: i } = e,
                                    l = { id: u.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(u.j.COPYRIGHT_HOLDER, a, r) },
                                    o = { id: u.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(u.j.PRIVACY_POLICY, a, r) },
                                    n = { id: u.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(u.j.AGREEMENT, a, r) },
                                    d = {
                                        id: u.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(u.j.RECOMMENDATION_RULES, a, r),
                                    },
                                    m = { id: u.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(u.j.HELP, a, r) },
                                    _ = [l, n, d];
                                return (s && 'ru' === i && _.push(o), _.push(m), _);
                            })({ formatMessage: s, isWebApplication: a, language: r, tld: i, userRegion: l }),
                            disclaimer: (0, m.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => s({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => s({ id: 'footer.explicit-content' }),
                                userRegion: l,
                            }),
                            copyrights: d({ formatMessage: s, language: r, tld: i, year: o }),
                        };
                    })({
                        checkExperiment: (e, t) => i.checkExperiment(e, t),
                        formatMessage: v,
                        isWebApplication: o.$3,
                        tld: _.tld,
                        language: f,
                        userRegion: A.account.data.userSessionRegionIso,
                        year: h(x),
                    });
                return (0, a.jsx)(C, { className: (0, r.$)({ [g().root_withOffsetForDeeplink]: E }, s), data: N });
            });
        },
        98939: (e, t, s) => {
            'use strict';
            s.d(t, { dZ: () => p, Nh: () => b, xW: () => u });
            var a = s(9519),
                r = s(98331),
                i = s(95958),
                l = s(33580),
                o = s(16992),
                n = s(69629);
            function c(e, t, s) {
                let a = (function (e) {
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
                                                return [null === e ? 'null' : n(e)];
                                            default:
                                                return [];
                                        }
                                    });
                                return n(e);
                            default:
                                return;
                        }
                    } catch (e) {
                        return;
                    }
                })(s);
                void 0 !== a && (e[t] = a);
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
                    a = e instanceof Headers ? e.entries() : Object.entries((0, l.u4)(e) ? e : {}),
                    r = 'request' === t ? i.VT : i.J9;
                for (let [e, t] of a) {
                    let a = e.toLowerCase(),
                        i = u.includes('request.headers.'.concat(a)) || u.includes('response.headers.'.concat(a)) ? 'SECRET' : t;
                    c(s, ''.concat(r, '.').concat(a), i);
                }
                return s;
            }
            function m(e) {
                return (0, l.u4)(e) ? e : {};
            }
            function _(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function h(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class p {
                logError(e, t, s, a) {
                    var r, i, l;
                    let o = m(s.cause),
                        n = m(o.request),
                        c = m(o.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (r = n.method) ? r : c.method,
                            url: _(n.url) || _(n.requestUrl) || _(c.url),
                            headers: null != (i = n.headers) ? i : c.headers,
                            body: 'function' == typeof n.json ? void 0 : null != (l = n.json) ? l : c.json,
                        },
                        response: void 0 === o.response ? void 0 : m(o.response),
                        error: s,
                        retryCount: a,
                    });
                }
                log(e) {
                    var t, s;
                    let { level: a, status: l, request: n, error: u } = e,
                        p = _(n.url),
                        b = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(p),
                        A = (function (e, t, s) {
                            let { request: a, response: r, retryCount: l } = e,
                                o = {};
                            if (
                                (c(o, i.uU, a.method),
                                c(o, i.U_, t),
                                c(o, i.NU, (null == s ? void 0 : s.search) ? s.search.slice(1) : void 0),
                                c(o, 'http.request.body', a.body),
                                c(o, 'http.request.retries', l),
                                Object.assign(o, d(a.headers, 'request')),
                                r)
                            ) {
                                let e = m(r.timings);
                                (c(o, i.z9, h(r)), c(o, i.n4, m(e.phases).total), Object.assign(o, d(r.headers, 'response')));
                            }
                            return o;
                        })(e, p, b),
                        g = 'string' == typeof n.method && n.method ? n.method : 'unknown',
                        x = (0, r.n)({
                            component: 'Resource',
                            status: l,
                            method: g,
                            host: null != (t = null == b ? void 0 : b.origin) ? t : 'unknown',
                            path: null != (s = null == b ? void 0 : b.pathname) ? s : 'unknown',
                        });
                    if (!u) return void this.logger[a](x, A);
                    let [v, E] = (0, o.$)(x, u),
                        f = { ...A, ...E };
                    (c(f, 'exception.data', u.data), this.logger[a](v, f));
                }
                constructor(e) {
                    ((0, a._)(this, 'logger', void 0),
                        (0, a._)(this, 'beforeRequestHook', (e) => {
                            this.log({ level: 'info', status: 'start', request: { method: e.method, url: e.url || e.requestUrl, headers: e.headers, body: e.json } });
                        }),
                        (0, a._)(this, 'beforeRetryHook', (e, t) => {
                            this.logError('retry', 'warn', e, t);
                        }),
                        (0, a._)(this, 'afterResponseHook', (e) => {
                            let t = m(e),
                                s = h(t);
                            if (void 0 !== s && s >= 200 && s <= 299) {
                                let s = m(t.request);
                                this.log({ level: 'info', status: 'end', request: { method: s.method, url: e.url, headers: s.headers, body: s.body }, response: t });
                            }
                            return e;
                        }),
                        (0, a._)(this, 'beforeErrorHook', (e) => (this.logError('fail', 'error', e), e)),
                        (this.logger = e));
                }
            }
            let b = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
        99839: (e, t, s) => {
            'use strict';
            s.d(t, { m: () => a });
            let a = () => ({ year: 'numeric' });
        },
        99890: (e, t, s) => {
            'use strict';
            s.d(t, { C8: () => i, UC: () => l, dM: () => o, uV: () => n });
            var a = s(89916),
                r = s(98939);
            let i = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                l = (e) => (e.uid ? 'authorized' : 'no-uid'),
                o = (e) => {
                    if (!(e instanceof a.m5) || !(0, r.Nh)(e.cause)) return 'unexpected';
                    let t = ((e) => {
                        if (!(0, r.Nh)(e.cause)) return;
                        let t = e.cause.response;
                        if ('object' == typeof t && null !== t) {
                            if ('statusCode' in t && 'number' == typeof t.statusCode) return t.statusCode;
                            if ('status' in t && 'number' == typeof t.status) return t.status;
                        }
                    })(e);
                    return void 0 === t ? 'transport' : 401 === t ? '401' : t >= 400 && t < 500 ? '4xx' : t >= 500 && t < 600 ? '5xx' : 'unexpected';
                },
                n = (e) => {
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
                4262, 3089, 3418, 692, 1191, 3776, 5395, 715, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 1924, 2837, 5200, 1424, 3317,
                5847, 2591, 3291, 79, 763, 2670, 7358,
            ],
            () => e((e.s = 659)),
        ),
            (_N_E = e.O()));
    },
]);

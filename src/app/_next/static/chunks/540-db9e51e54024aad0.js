(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [540],
    {
        223: (e, t, a) => {
            'use strict';
            a.d(t, { Q: () => l, d: () => r });
            let i = new WeakMap(),
                r = (e, t) => {
                    i.set(e, t);
                },
                l = (e) => {
                    var t;
                    return null == (t = i.get(e)) ? void 0 : t();
                };
        },
        554: (e, t, a) => {
            'use strict';
            a.d(t, { m: () => i });
            let i = (e) => {
                let { uid: t, kind: a } = e;
                return ''.concat(t, ':').concat(a);
            };
        },
        989: (e, t, a) => {
            'use strict';
            a.d(t, { a: () => r });
            let i = new Set(Object.values(a(27673).y)),
                r = (e) => {
                    let t = null == e ? void 0 : e.toLowerCase();
                    return ((e) => 'string' == typeof e && i.has(e))(t) ? t : void 0;
                };
        },
        2215: (e, t, a) => {
            'use strict';
            a.d(t, { a: () => i });
            var i = (function (e) {
                return ((e[(e.CREATED = 0)] = 'CREATED'), (e[(e.LIKED = 1)] = 'LIKED'), e);
            })({});
        },
        3629: (e, t, a) => {
            'use strict';
            a.d(t, { W4: () => l, qV: () => i, yc: () => r });
            let i = Symbol(),
                r = Symbol(),
                l = Symbol();
        },
        4370: (e, t, a) => {
            'use strict';
            a.d(t, { Z: () => r });
            var i = a(67174);
            let r = {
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
        4765: (e, t, a) => {
            'use strict';
            a.d(t, { O: () => i });
            var i = (function (e) {
                return ((e.LIKED = '1'), (e.DISLIKED = '0'), e);
            })({});
        },
        5503: (e, t, a) => {
            'use strict';
            a.d(t, { w: () => i });
            var i = (function (e) {
                return ((e.DISABLED = 'DISABLED'), (e.ENABLED = 'ENABLED'), e);
            })({});
        },
        6648: (e, t, a) => {
            'use strict';
            a.d(t, { q: () => i });
            let i = (e) => Array.from(new Set(e)).sort();
        },
        7227: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => s });
            var i = a(40753),
                r = a(989),
                l = a(93512);
            let s = (e, t) => (0, i.wg)({ title: e.name, seeds: e.seeds, description: e.description, type: (0, r.a)(e.type), agent: (0, l.K)(t) });
        },
        7364: (e, t, a) => {
            'use strict';
            a.d(t, { w: () => s });
            var i = a(40753),
                r = a(28487),
                l = a(93230);
            let s = i.gK
                .model('Sort', { sortBy: i.gK.maybe(i.gK.enumeration(Object.values(r.g))), sortOrder: i.gK.maybe(i.gK.enumeration(Object.values(l.x))) })
                .actions((e) => ({
                    setSortBy(t) {
                        e.sortBy = t;
                    },
                    setSortOrder(t) {
                        e.sortOrder = t;
                    },
                }));
        },
        8655: (e, t, a) => {
            'use strict';
            a.d(t, { S: () => i });
            var i = (function (e) {
                return ((e.Dark = 'dark'), (e.Light = 'light'), e);
            })({});
        },
        8962: (e, t, a) => {
            'use strict';
            a.d(t, { _: () => l });
            var i = a(51235),
                r = a(80989);
            let l = (e, t) => (0, i.A)((0, r.f)(e), (0, r.f)(t));
        },
        9213: (e, t, a) => {
            'use strict';
            a.d(t, { i: () => g });
            var i = a(40753),
                r = a(60338),
                l = a(86250),
                s = a(87895),
                n = a(80124),
                o = a(97565),
                d = a(41978);
            let g = i.gK.union(d.r, r.d, s._, n.r, o.i, l.D);
        },
        9264: (e, t, a) => {
            'use strict';
            a.d(t, { u: () => l });
            var i = a(40753),
                r = a(27506);
            let l = i.gK.model('VibeRoomActions', { id: i.gK.string, name: i.gK.maybe(i.gK.string) }).actions((e) => ({
                editRoom: (0, i.L3)(function* (t) {
                    var a;
                    let { roomId: l, name: s } = t,
                        n = s.trim();
                    if ((null == (a = e.name) ? void 0 : a.trim()) === n) return r.F.OK;
                    let { waveResource: o, modelActionsLogger: d } = (0, i._$)(e);
                    try {
                        return (yield o.editRoom({ roomId: l, name: n }), (e.name = n), r.F.OK);
                    } catch (e) {
                        return (d.error(e), r.F.ERROR);
                    }
                }),
                exitRoom: (0, i.L3)(function* (t) {
                    let { roomId: a } = t,
                        { waveResource: l, modelActionsLogger: s } = (0, i._$)(e);
                    try {
                        return (yield l.exitRoom({ roomId: a }), r.F.OK);
                    } catch (e) {
                        return (s.error(e), r.F.ERROR);
                    }
                }),
            }));
        },
        10363: (e, t, a) => {
            'use strict';
            a.d(t, { H: () => r });
            var i = a(19207);
            let r = (e) => (0, i.h)(e.data.concert, e.data.minPrice);
        },
        10995: (e, t, a) => {
            'use strict';
            a.d(t, { b: () => g });
            var i = a(40753),
                r = a(17513),
                l = a(41814),
                s = a(9264),
                n = a(89939),
                o = a(63425);
            let d = i.gK.model('VibeRoomMember', { uid: i.gK.maybe(i.gK.number), name: i.gK.string, cover: o.$, status: i.gK.maybe(i.gK.string) }).views((e) => ({
                    get isActive() {
                        return e.status === n.I.ACTIVE;
                    },
                })),
                g = i.gK
                    .compose('VibeRoom', s.u, i.gK.model({ owner: d, members: i.gK.array(d), wave: i.gK.maybe(l.G), status: i.gK.maybe(i.gK.string) }))
                    .views((e) => ({
                        get isDisabled() {
                            return e.status === r.A.DISABLED;
                        },
                        get isDraft() {
                            return e.status === r.A.DRAFT;
                        },
                        get isEnabled() {
                            return e.status === r.A.ENABLED;
                        },
                    }))
                    .actions((e) => ({ getKey: (t) => ''.concat(t, '_').concat(e.id) }));
        },
        11028: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => i });
            var i = (function (e) {
                return (
                    (e.SUBSCRIPTION_IS_NOT_AVAILABLE = 'SUBSCRIPTION_IS_NOT_AVAILABLE'), (e.INVITATION_IS_INVALID = 'INVITATION_IS_INVALID'), (e.UNKNOWN = 'UNKNOWN'), e
                );
            })({});
        },
        11899: (e, t, a) => {
            'use strict';
            a.d(t, { DQ: () => l, em: () => i, l8: () => r });
            let i = 'WCvtCKnr84oYEPnRuvUo',
                r = 'PAYMENT_COMPLETED',
                l = 500;
        },
        12149: (e, t, a) => {
            'use strict';
            function i() {
                var e;
                return null == (e = window.musicDesktop) ? void 0 : e.runtime.platform;
            }
            a.d(t, { u: () => i });
        },
        12622: (e, t, a) => {
            'use strict';
            a.d(t, { e: () => s });
            var i = a(40753),
                r = a(989),
                l = a(93512);
            let s = (e) => {
                var t, a, s, n;
                return (0, i.wg)({
                    title: e.title,
                    description: e.header,
                    seeds: e.seeds,
                    animationUrl: e.animationUrl,
                    backgroundImageUrl: e.backgroundImageUrl,
                    imageUrl: e.imageUrl,
                    colors: {
                        average: null != (s = null == (t = e.colors) ? void 0 : t.average) ? s : '',
                        waveText: null != (n = null == (a = e.colors) ? void 0 : a.waveText) ? n : '',
                    },
                    agent: (0, l.K)(e.agent),
                    type: (0, r.a)(e.type),
                });
            };
        },
        12670: (e, t, a) => {
            'use strict';
            a.d(t, { h: () => i });
            let i = {
                PlayerAuthorization: 'player-authorization',
                PlayerSubscription: 'player-subscription',
                FullscreenUnauthorized: 'fullscreen-unauthorized',
                FullscreenSubscription: 'fullscreen-subscription',
            };
        },
        12739: (e, t, a) => {
            'use strict';
            a.d(t, { Q: () => l });
            var i = a(58522);
            let r = [i.t.ARTIST_POPULAR_TRACKS_AND_RELEASES, i.t.FAMILIAR_YOU_AND_ARTIST_PICK],
                l = (e) => r.includes(e.type);
        },
        12906: (e, t, a) => {
            'use strict';
            a.d(t, { m: () => l });
            var i = a(40753),
                r = a(57285);
            let l = (e) => {
                let t = (0, r.n)(e);
                return (0, i.wg)(t);
            };
        },
        14283: (e, t, a) => {
            'use strict';
            a.d(t, { a: () => n });
            var i = a(40753),
                r = a(51724),
                l = a(12906),
                s = a(53399);
            let n = (e) => {
                var t, a;
                let { artist: n, trailer: o, isComposer: d, likesCount: g } = e,
                    u = (0, s.m)(n.decomposed),
                    { available: c, disclaimers: m } = (0, r.f)(n);
                return (0, i.wg)({
                    id: String(n.id),
                    name: n.name,
                    // for PulseSync WebHost: BEGIN accept alternate addon album cover fields
                    coverUri: (null == (t = n.cover) ? void 0 : t.uri) ?? n.coverUri ?? n.ogImage,
                    // for PulseSync WebHost: END accept alternate addon album cover fields
                    various: n.various,
                    decomposed: u,
                    isAvailable: c,
                    disclaimers: m,
                    isComposer: d,
                    averageColor: null == (a = n.cover) ? void 0 : a.color,
                    trailer: (0, l.m)(o),
                    likesCount: g,
                });
            };
        },
        14374: (e, t, a) => {
            'use strict';
            a.d(t, { d: () => i });
            let i = (e, t) => {
                let a = t.find((t) => t.includes(e));
                return a ? a.indexOf(e) + 1 : void 0;
            };
        },
        14841: (e, t, a) => {
            'use strict';
            a.d(t, { q: () => i });
            let i = (e) => ''.concat(e.wheelId, '-').concat(e.eventType, '-').concat(e.item.id);
        },
        16473: (e, t, a) => {
            'use strict';
            var i;
            (a.d(t, { e: () => i }),
                (function (e) {
                    ((e.HIGH_QUALITY = 'high_quality'), (e.BALANCED = 'balanced'), (e.EFFICIENT = 'efficient'), (e.PREVIEW = 'preview'));
                })(i || (i = {})));
        },
        17342: (e, t, a) => {
            'use strict';
            a.d(t, { v: () => i });
            let i = (e) => !!(e && 'object' == typeof e && 'source' in e);
        },
        18243: (e, t, a) => {
            'use strict';
            a.d(t, { f: () => r });
            var i = a(88572);
            let r = (e) => {
                let { uid: t, kind: a } = e;
                return ''.concat(i._.PLAYLIST_ITEM).concat(t, '_').concat(a);
            };
        },
        19207: (e, t, a) => {
            'use strict';
            a.d(t, { h: () => n });
            var i = a(40753),
                r = a(46517),
                l = a(58400),
                s = a(47255);
            let n = (e, t) => {
                var a, n, o, d;
                let { uri: g, color: u } = e.cover || {};
                return (0, i.wg)({
                    id: e.id,
                    title: e.concertTitle,
                    city: e.city,
                    place: e.place,
                    datetime: e.datetime && (0, l.A)(e.datetime),
                    contentRating: e.contentRating,
                    dataSessionId: e.dataSessionId,
                    cover: { uri: g, color: u },
                    rank: e.rank,
                    cashbackTitle: null == (a = e.cashback) ? void 0 : a.title,
                    cashbackValuePercent: null == (n = e.cashback) ? void 0 : n.valuePercent,
                    price: (0, s.J)(t),
                    eventKind: null != (d = null == (o = e.eventInfo) ? void 0 : o.type) ? d : r.Z.UNSPECIFIED,
                });
            };
        },
        20012: (e, t, a) => {
            'use strict';
            a.d(t, { r: () => i });
            var i = (function (e) {
                return ((e.TRACK = 'track'), (e.TEXT = 'text'), e);
            })({});
        },
        21127: (e, t, a) => {
            'use strict';
            a.d(t, { f: () => l });
            var i = a(40753),
                r = a(99150);
            let l = i.gK.model('MixItem', {
                id: i.gK.string,
                title: i.gK.string,
                weblink: i.gK.string,
                covers: i.gK.maybe(i.gK.array(i.gK.string)),
                imagesLayoutType: i.gK.enumeration(Object.values(r.R)),
            });
        },
        21737: (e, t, a) => {
            'use strict';
            a.d(t, { Q: () => n });
            var i = a(40753),
                r = a(7227),
                l = a(51231);
            let s = (e) => (0, i.wg)({ uid: e.uid, name: e.name, cover: (0, l.p)(e.cover), status: e.status }),
                n = (e) =>
                    (0, i.wg)({
                        id: e.id,
                        name: e.name,
                        owner: s(e.owner),
                        members: e.members.filter((t) => t.uid !== e.owner.uid).map(s),
                        wave: e.wave ? (0, r.l)(e.wave) : void 0,
                        status: e.status,
                    });
        },
        21944: (e, t, a) => {
            'use strict';
            a.d(t, { IR: () => r, JQ: () => i, bL: () => s, ew: () => l });
            let i = 220,
                r = 88,
                l = 'px',
                s = '{lang}';
        },
        23341: (e, t, a) => {
            'use strict';
            a.d(t, { j: () => r });
            var i = a(40753);
            let r = i.gK.model('Pager', { page: i.gK.number, perPage: i.gK.number, total: i.gK.number, lastPage: i.gK.maybe(i.gK.boolean) });
        },
        26e3: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => i });
            var i = (function (e) {
                return (
                    (e.MUSIC_PAYWALL_SCREEN = 'music_paywall_screen'),
                    (e.MUSIC_LANDING_SCREEN_PAY = 'music_landing_screen_pay'),
                    (e.HOME_SCREEN = 'home_screen'),
                    (e.SIDEBAR = 'sidebar'),
                    (e.CRACKDOWN_SCREEN = 'crackdown_screen'),
                    (e.MOBILE_POPUP = 'mobile_popup'),
                    (e.NO_VALUE = 'NO_VALUE'),
                    (e.MUSIC_CPA_ALBUM = 'music_cpa_album'),
                    (e.HEADER = 'music_header'),
                    (e.MUSIC_DEEPLINK_SCREEN = 'music_deeplink_screen'),
                    (e.ARTIST_PAGE = 'artist_page'),
                    (e.ALBUM_PAGE = 'album_page'),
                    (e.PLAYLIST_PAGE = 'playlist_page'),
                    (e.LABEL_PAGE = 'label_page'),
                    (e.TRACK_PAGE = 'track_page'),
                    (e.ENTITY_HEADER = 'entity_header'),
                    e
                );
            })({});
        },
        26208: (e, t, a) => {
            'use strict';
            a.d(t, { f: () => i });
            var i = (function (e) {
                return (
                    (e.VIDEO = 'VIDEO'),
                    (e.AUDIO = 'AUDIO'),
                    (e.TOP_BANNER = 'TOP_BANNER'),
                    (e.SIDE_BANNER = 'SIDE_BANNER'),
                    (e.TOUCH_BANNER = 'TOUCH_BANNER'),
                    (e.PLAYLIST_BRANDING = 'PLAYLIST_BRANDING'),
                    (e.AXE_ENTITY_BRANDING = 'AXE_ENTITY_BRANDING'),
                    (e.PLAYER_BRANDING = 'PLAYER_BRANDING'),
                    e
                );
            })({});
        },
        27395: (e, t, a) => {
            'use strict';
            a.d(t, { Rk: () => n, VN: () => l, nd: () => s, vY: () => r });
            var i = a(70025);
            let r = 10,
                l = 1,
                s = [i.O.ABOUT, i.O.TRACKS],
                n = 5;
        },
        27506: (e, t, a) => {
            'use strict';
            a.d(t, { F: () => i });
            var i = (function (e) {
                return ((e.OK = 'ok'), (e.ERROR = 'error'), e);
            })({});
        },
        27984: (e, t, a) => {
            'use strict';
            a.d(t, { H: () => i });
            var i = (function (e) {
                return ((e.ALBUM = 'album'), (e.ARTIST = 'artist'), (e.PLAYLIST = 'playlist'), (e.TRACK = 'track'), e);
            })({});
        },
        28870: (e, t, a) => {
            'use strict';
            a.d(t, { K: () => r });
            var i = a(40753);
            let r = i.gK.model('CustomPlayerThumb', { href: i.gK.string, width: i.gK.number, height: i.gK.number });
        },
        30064: (e, t, a) => {
            'use strict';
            a.d(t, { a: () => o });
            var i = a(40753),
                r = a(50633),
                l = a(97956),
                s = a(63425);
            let n = i.gK.model('Price', { value: i.gK.number, currency: i.gK.string }),
                o = i.gK
                    .model('Concert', {
                        id: i.gK.string,
                        dataSessionId: i.gK.maybe(i.gK.string),
                        datetime: i.gK.maybe(i.gK.string),
                        city: i.gK.maybe(i.gK.string),
                        place: i.gK.maybe(i.gK.string),
                        contentRating: i.gK.maybe(i.gK.string),
                        price: i.gK.maybe(n),
                        cashbackTitle: i.gK.maybe(i.gK.string),
                        cashbackValuePercent: i.gK.maybe(i.gK.number),
                        title: i.gK.maybe(i.gK.string),
                        cover: i.gK.maybe(s.$),
                        rank: i.gK.maybe(i.gK.number),
                        eventKind: i.gK.maybe(i.gK.string),
                    })
                    .views((e) => ({
                        get isCashbackExperimentEnabled() {
                            let { experiments: t } = (0, r.M)(e);
                            return t.checkExperiment(l.z.WebNextConcertsCashback, 'on');
                        },
                        get isIdentityExperimentEnabled() {
                            let { experiments: t } = (0, r.M)(e);
                            return t.checkExperiment(l.z.WebNextConcertsIdentityEventType, 'on');
                        },
                    }))
                    .actions((e) => ({ getKey: (t) => ''.concat(t, '_').concat(e.id) }));
        },
        30210: (e, t, a) => {
            'use strict';
            a.d(t, { G: () => i });
            let i = (e) => 'object' == typeof e && null !== e && !Array.isArray(e);
        },
        30283: (e, t, a) => {
            'use strict';
            a.d(t, { t: () => o });
            var i = a(40753),
                r = a(3008),
                l = a(43001);
            let s = i.gK.model('BarBelowContent', {
                    bgUrl: i.gK.maybeNull(i.gK.string),
                    bgColor: i.gK.maybeNull(i.gK.string),
                    imageUrl: i.gK.maybeNull(i.gK.string),
                    title: i.gK.maybeNull(i.gK.string),
                    titleColor: i.gK.maybeNull(i.gK.string),
                    text: i.gK.maybeNull(i.gK.string),
                    textColor: i.gK.maybeNull(i.gK.string),
                    buttons: i.gK.array(l._),
                    advDisclaimer: i.gK.maybeNull(i.gK.string),
                }),
                n = i.gK.model('BarBelow', {
                    anchorId: i.gK.enumeration(Object.values(r.v)),
                    screenId: i.gK.string,
                    content: s,
                    feedbackToken: i.gK.maybeNull(i.gK.string),
                }),
                o = i.gK
                    .model('BarBelowMain', {
                        anchorId: i.gK.maybe(i.gK.string),
                        isVisible: i.gK.maybe(i.gK.boolean),
                        hasAnimationAlreadyBeenShown: i.gK.maybe(i.gK.boolean),
                        hasAnimationAlreadyBeenHidden: i.gK.maybe(i.gK.boolean),
                        hasAnimationAlreadyBeenStarted: i.gK.maybe(i.gK.boolean),
                        list: i.gK.array(n),
                    })
                    .volatile(() => ({ wasShown: !1 }))
                    .views((e) => ({
                        get barBelowItem() {
                            return e.list.find((t) => t.anchorId === e.anchorId);
                        },
                        get showWithAnimation() {
                            return !e.hasAnimationAlreadyBeenShown && e.isVisible;
                        },
                        get hideWithAnimation() {
                            return e.hasAnimationAlreadyBeenShown && !e.hasAnimationAlreadyBeenHidden && !e.isVisible;
                        },
                    }))
                    .actions((e) => ({
                        setAnchorId(t) {
                            e.anchorId = t;
                        },
                        show() {
                            ((e.isVisible = !0), (e.wasShown = !0));
                        },
                        hide() {
                            e.isVisible = !1;
                        },
                        setAnimationAlreadyBeenShown() {
                            e.hasAnimationAlreadyBeenShown = !0;
                        },
                        setAnimationAlreadyBeenHidden() {
                            e.hasAnimationAlreadyBeenHidden = !0;
                        },
                        setAnimationAlreadyBeenStarted() {
                            e.hasAnimationAlreadyBeenStarted = !0;
                        },
                    }));
        },
        31320: (e, t, a) => {
            'use strict';
            a.d(t, { N: () => i });
            var i = (function (e) {
                return ((e.IntroPlan = 'IntroPlan'), (e.IntroUntilPlan = 'IntroUntilPlan'), (e.TrialPlan = 'TrialPlan'), (e.TrialUntilPlan = 'TrialUntilPlan'), e);
            })({});
        },
        31510: (e, t, a) => {
            'use strict';
            a.d(t, { e: () => i });
            let i = (e) => ({ uri: e.uri, color: e.color });
        },
        31661: (e, t, a) => {
            'use strict';
            a.d(t, { W: () => r });
            var i = a(28487);
            let r = (e) => !!e && (e === i.g.RATING || e === i.g.YEAR);
        },
        31946: (e, t, a) => {
            'use strict';
            a.d(t, { r: () => r });
            var i = a(67174);
            let r = (e) => (0, i.u)('/label/:labelId', { params: { labelId: e } });
        },
        32298: (e, t, a) => {
            'use strict';
            a.d(t, { q: () => r });
            var i = a(40753);
            let r = i.gK
                .model('BaseModal', { isOpened: i.gK.optional(i.gK.boolean, !1) })
                .volatile((e) => ({ wasOpened: e.isOpened }))
                .views((e) => ({
                    get wasClosed() {
                        return e.wasOpened && !e.isOpened;
                    },
                }))
                .actions((e) => {
                    let t = {
                        onOpenChange(t) {
                            ((e.isOpened = t), t && (e.wasOpened = !0));
                        },
                        open() {
                            t.onOpenChange(!0);
                        },
                        close() {
                            t.onOpenChange(!1);
                        },
                    };
                    return t;
                });
        },
        32353: (e, t, a) => {
            'use strict';
            a.d(t, { P: () => i, u: () => r });
            var i = (function (e) {
                    return ((e[(e.Mobile = 768)] = 'Mobile'), (e[(e.Desktop = 1440)] = 'Desktop'), e);
                })({}),
                r = (function (e) {
                    return ((e.Mobile = 'Mobile'), (e.Desktop = 'Desktop'), e);
                })({});
        },
        32932: (e, t, a) => {
            'use strict';
            a.d(t, { p: () => i });
            var i = (function (e) {
                return (
                    (e.IDLE = 'IDLE'),
                    (e.PREPARE = 'PREPARE'),
                    (e.UPLOADING = 'UPLOADING'),
                    (e.PROCESSING = 'PROCESSING'),
                    (e.RESOLVE = 'RESOLVE'),
                    (e.REJECT = 'REJECT'),
                    (e.CANCELLED = 'CANCELLED'),
                    e
                );
            })({});
        },
        34407: (e, t, a) => {
            'use strict';
            a.d(t, { k: () => i });
            let i = 100;
        },
        35994: (e, t, a) => {
            'use strict';
            a.d(t, { R: () => r });
            var i = a(67174);
            let r = (e) => (0, i.u)('/artist/:artistId', { params: { artistId: e } });
        },
        36600: (e, t, a) => {
            'use strict';
            a.d(t, { B: () => o });
            var i = a(40753),
                r = a(11719),
                l = a(64165),
                s = a(50633),
                n = a(97956);
            let o = i.gK
                .model('BaseWheelItem', {
                    id: i.gK.string,
                    index: i.gK.number,
                    type: i.gK.enumeration(Object.values(r.D)),
                    style: i.gK.maybe(i.gK.string),
                    description: i.gK.maybe(i.gK.string),
                })
                .views((e) => ({
                    getKey: (t) => ''.concat(t, '_').concat(e.id),
                    get isDisabled() {
                        let { experiments: t } = (0, s.M)(e);
                        return [r.D.WAVE, r.D.SETTING].includes(e.type) && t.checkExperiment(n.z.WebNextProductWithoutRecommendation, 'on');
                    },
                    get isPlayable() {
                        if (!(0, i._n)(e)) return !1;
                        switch (e.type) {
                            case r.D.WAVE:
                            case r.D.ALBUM:
                            case r.D.NON_MUSIC:
                            case r.D.BACK_TO_MY_WAVE:
                                return !0;
                            case r.D.PROMO_LINK:
                            case r.D.SETTING:
                                return !1;
                        }
                    },
                }))
                .actions((e) => ({
                    handleFeedbackView() {
                        if (!(0, i._n)(e)) return;
                        let { wheel: t } = (0, s.M)(e);
                        t && (0, i.p7)(e) && (0, i.PA)(e) === t.items && t.addFeedback(l.z.VIEW, e.type, e.id, e.index);
                    },
                    handleFeedbackClick() {
                        if (!(0, i._n)(e)) return;
                        let { wheel: t } = (0, s.M)(e);
                        if (!t || !(0, i.p7)(e) || (0, i.PA)(e) !== t.items) return;
                        let a = t.addFeedback(l.z.CLICK, e.type, e.id, e.index);
                        e.isPlayable ||
                            a.then(() => {
                                (0, i._n)(t) && t.sendFeedbacks();
                            });
                    },
                }));
        },
        37173: (e, t, a) => {
            'use strict';
            a.d(t, { W: () => i });
            let i = { Playing: 'playing', Interrupted: 'interrupted' };
        },
        37862: (e, t, a) => {
            'use strict';
            a.d(t, { Q: () => i });
            var i = (function (e) {
                return ((e.ALL = 'all'), e);
            })({});
        },
        38147: (e, t, a) => {
            'use strict';
            a.d(t, { h: () => i });
            var i = (function (e) {
                return ((e.EMPTY = 'empty'), (e.DIRECT = 'direct'), (e.CREATIVE = 'creative'), (e.BRANDING = 'branding'), e);
            })({});
        },
        38514: (e, t, a) => {
            'use strict';
            a.d(t, { L: () => r });
            var i = a(67174);
            let r = (e) => (0, i.u)('/album/:albumId', { params: { albumId: e } });
        },
        39339: (e, t, a) => {
            'use strict';
            a.d(t, { $: () => E });
            var i = a(40753),
                r = a(89916),
                l = a(91927),
                s = a(19388),
                n = a(50633),
                o = a(27506),
                d = a(67174),
                g = a(23744),
                u = a(97335),
                c = a(67318),
                m = a(34407),
                p = a(554),
                y = a(18243),
                v = a(99007);
            let E = i.gK
                .compose(
                    i.gK.model({
                        uuid: i.gK.string,
                        isAvailable: i.gK.boolean,
                        revision: i.gK.maybe(i.gK.number),
                        uid: i.gK.number,
                        kind: i.gK.number,
                        title: i.gK.maybe(i.gK.string),
                        coverUri: i.gK.maybe(i.gK.string),
                        tracksCount: i.gK.maybe(i.gK.number),
                        averageColor: i.gK.maybe(i.gK.string),
                        generatedPlaylistType: i.gK.maybe(i.gK.string),
                        personalColor: i.gK.maybeNull(i.gK.number),
                        visibility: i.gK.maybe(i.gK.string),
                        trailer: i.gK.maybe(g.a),
                    }),
                    u.t,
                )
                .views((e) => ({
                    get key() {
                        return ''.concat(e.uuid, '_').concat(e.uid, '_').concat(e.kind);
                    },
                    get url() {
                        let { href: t } = (0, d.u)('/playlists/:playlistUuid', { params: { playlistUuid: e.uuid } });
                        return t;
                    },
                    get isLikesCountHidden() {
                        return e.kind === v.j.LIKE || e.kind === v.j.CHART || e.generatedPlaylistType;
                    },
                    get isFavouritePlaylist() {
                        return e.kind === v.j.LIKE;
                    },
                    get isPublic() {
                        return e.visibility === l.L.PUBLIC;
                    },
                    get isLiked() {
                        if (!(0, i._n)(e)) return !1;
                        let { library: t } = (0, n.M)(e);
                        return t.isPlaylistLiked((0, p.m)(e));
                    },
                    get pinId() {
                        return (0, y.f)(e);
                    },
                    get id() {
                        return (0, p.m)(e);
                    },
                    get isPinned() {
                        if (!(0, i._n)(e)) return !1;
                        let { pinsCollection: t } = (0, n.M)(e);
                        return t.isPinned(this.pinId);
                    },
                    get isOwnPlaylist() {
                        let { user: t } = (0, n.M)(e);
                        return !!(t.isAuthorized && e.uid && t.account.data.uid && e.uid === t.account.data.uid);
                    },
                    get canUserChange() {
                        if (!(0, i._n)(e)) return !1;
                        return this.isOwnPlaylist && !this.isFavouritePlaylist;
                    },
                    get isOwnFavouritePlaylist() {
                        if (!(0, i._n)(e)) return !1;
                        return this.isFavouritePlaylist && this.isOwnPlaylist;
                    },
                }))
                .actions((e) => ({
                    toggleLike: (0, i.L3)(function* () {
                        if (!(0, i._n)(e)) return;
                        let { library: t, user: a } = (0, n.M)(e);
                        if (a.isAuthorized) {
                            let r = yield t.togglePlaylistLike({ userId: a.account.data.uid, entityId: e.id, ownerId: e.uid, kindId: e.kind });
                            return ((0, i._n)(e) && r === s.f.OK && (e.isLiked ? e.likePending() : e.unlikePending()), r);
                        }
                    }),
                    togglePin: (0, i.L3)(function* () {
                        if (!(0, i._n)(e)) return;
                        let { pinsCollection: t, user: a } = (0, n.M)(e);
                        if (a.isAuthorized) return yield t.togglePlaylistPin({ uid: e.uid, kind: e.kind }, e.pinId);
                    }),
                    changePlaylist: (0, i.L3)(function* (t) {
                        if (!(0, i._n)(e)) return c.Y.ERROR;
                        let { usersResource: a, modelActionsLogger: l } = (0, i._$)(e);
                        try {
                            var s, n;
                            // for PulseSync: BEGIN preserve playlist revision and availability after edits
                            let result = yield a.changePlaylistRelative({ userId: e.uid, diff: t, revision: null != (s = e.revision) ? s : 0, playlistKind: e.kind });
                            if (!(0, i._n)(e)) return c.Y.ERROR;
                            // for PulseSync: END preserve playlist revision and availability after edits
                            // for PulseSync: BEGIN keep playlist track counts for append-to-end insertion
                            Number.isSafeInteger(result.trackCount) && result.trackCount >= 0 && (e.tracksCount = result.trackCount);
                            // for PulseSync: END keep playlist track counts for append-to-end insertion
                            // for PulseSync: BEGIN preserve playlist revision and availability after edits
                            return ((e.revision = result.revision), (e.isAvailable = null == (n = result.available) || n), c.Y.OK);
                            // for PulseSync: END preserve playlist revision and availability after edits
                        } catch (e) {
                            if ((l.error(e), e && 'object' == typeof e && 'statusCode' in e && e.statusCode === r.X1.PRECONDITION_FAILED)) return c.Y.RELOAD;
                            return c.Y.ERROR;
                        }
                    }),
                    changeTitle: (0, i.L3)(function* (t) {
                        if (!(0, i._n)(e)) return o.F.ERROR;
                        if (e.title === t) return o.F.OK;
                        let { usersResource: a, modelActionsLogger: r } = (0, i._$)(e);
                        if (e.canUserChange) {
                            if (t.length < 1 || t.length > m.k) return o.F.ERROR;
                            let i = e.title;
                            e.title = t;
                            try {
                                let r = yield a.changePlaylistTitle({ title: t, userId: e.uid, playlistKind: e.kind });
                                if (!(null == r ? void 0 : r.title)) return ((e.title = i), o.F.ERROR);
                                return ((e.title = r.title), o.F.OK);
                            } catch (t) {
                                ((e.title = i), r.error(t));
                            }
                        }
                        return o.F.ERROR;
                    }),
                    deletePlaylist: (0, i.L3)(function* () {
                        if (!(0, i._n)(e) || !e.canUserChange) return o.F.ERROR;
                        let { pinsCollection: t } = (0, n.M)(e),
                            { usersResource: a, modelActionsLogger: r } = (0, i._$)(e);
                        try {
                            return (yield a.deletePlaylist({ userId: e.uid, playlistKind: e.kind }), t.isPinned(e.pinId) && t.deletePin(e.pinId), o.F.OK);
                        } catch (e) {
                            r.error(e);
                        }
                        return o.F.ERROR;
                    }),
                    toggleVisibility: (0, i.L3)(function* (t) {
                        if (!(0, i._n)(e) || (!e.canUserChange && !e.isOwnFavouritePlaylist)) return o.F.ERROR;
                        let { usersResource: a, modelActionsLogger: r } = (0, i._$)(e),
                            { user: s } = (0, n.M)(e),
                            d = e.visibility,
                            g = e.isPublic ? l.L.PRIVATE : l.L.PUBLIC;
                        t && (g = t);
                        try {
                            return (
                                (e.visibility = g),
                                e.isOwnFavouritePlaylist
                                    ? yield s.setSettings({ userMusicVisibility: g })
                                    : yield a.togglePlaylistVisibility({ visibility: g, userId: e.uid, playlistKind: e.kind }),
                                o.F.OK
                            );
                        } catch (e) {
                            r.error(e);
                        }
                        return ((e.visibility = d), o.F.ERROR);
                    }),
                    // for PulseSync: BEGIN playlist model download-to-file action
                    downloadToFile: (0, i.L3)(function* () {
                        if (!(0, i._n)(e)) return;
                        let { usersResource: resource, modelActionsLogger: logger } = (0, i._$)(e);
                        try {
                            let { tracks = [] } = yield resource.getPlaylistWithTracksIds({
                                userId: String(e.uid),
                                playlistKind: e.kind,
                                resumeStream: !1,
                            });
                            if (!(0, i._n)(e)) return;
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
        40512: (e, t, a) => {
            'use strict';
            a.d(t, { $: () => r });
            var i = a(27277);
            let r = (e) => ({ type: i.z4.Unloaded, meta: { id: e.entityId } });
        },
        41814: (e, t, a) => {
            'use strict';
            a.d(t, { G: () => u });
            var i = a(40753),
                r = a(80989),
                l = a(27673),
                s = a(50633),
                n = a(97956),
                o = a(90420),
                d = a(63425);
            let g = i.gK.model('VibeAgent', { animationUri: i.gK.string, cover: d.$, entityType: i.gK.maybe(i.gK.string) }),
                u = i.gK
                    .model('Vibe', {
                        title: i.gK.optional(i.gK.string, ''),
                        description: i.gK.maybe(i.gK.string),
                        seeds: i.gK.array(i.gK.string),
                        imageUrl: i.gK.maybe(i.gK.string),
                        animationUrl: i.gK.maybe(i.gK.string),
                        backgroundImageUrl: i.gK.maybe(i.gK.string),
                        backgroundColor: i.gK.maybe(i.gK.string),
                        type: i.gK.maybe(i.gK.string),
                        colors: i.gK.maybe(i.gK.model({ average: i.gK.maybe(i.gK.string), waveText: i.gK.maybe(i.gK.string) })),
                        agent: i.gK.maybe(g),
                    })
                    .views((e) => {
                        let t = {
                            get stationId() {
                                var a;
                                return null != (a = e.seeds[0]) ? a : '';
                            },
                            get seedsId() {
                                return e.seeds.join(',');
                            },
                            get context() {
                                if (e.seeds) {
                                    if (t.stationId !== o.M1) return e.title;
                                    else if (e.seeds.length > 1) return e.title;
                                }
                                return null;
                            },
                            get pinId() {
                                return (0, r.f)(e.seeds);
                            },
                            get isPinned() {
                                if (!(0, i._n)(e)) return !1;
                                let { pinsCollection: t } = (0, s.M)(e);
                                return t.isPinned(this.pinId);
                            },
                            get isLikeEnabled() {
                                return e.seeds.length > 0 && e.seeds.every((e) => e !== o.M1 && e !== o.yx && !e.startsWith('playlist:'));
                            },
                            get isShareEnabled() {
                                return t.isLikeEnabled && t.stationType !== o.q7 && t.stationType !== o.N7;
                            },
                            get isLiked() {
                                if (!(0, i._n)(e)) return !1;
                                let { library: t } = (0, s.M)(e);
                                return t.isVibeLiked(e.seeds);
                            },
                            get stationType() {
                                var d, g;
                                return null != (g = null == (d = t.stationId) ? void 0 : d.split(':')[0]) ? g : '';
                            },
                            get isMix() {
                                return e.type === l.y.MIX;
                            },
                            get isQ2V() {
                                return e.type === l.y.Q2V;
                            },
                            get shouldShowAgent() {
                                if (!(0, i._n)(e)) return !1;
                                let { experiments: t } = (0, s.M)(e);
                                return t.checkExperiment(n.z.WebNextWaveAgentExperiment, 'on');
                            },
                            get cover() {
                                return (0, i.wg)({ uri: e.imageUrl, color: e.backgroundColor });
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getKey: (t) => ''.concat(t, '_').concat(e.seeds[0]),
                        togglePin: (0, i.L3)(function* () {
                            if (!(0, i._n)(e)) return;
                            let { pinsCollection: t, user: a } = (0, s.M)(e);
                            if (a.isAuthorized) return yield t.toggleVibePin({ seeds: e.seeds }, e.pinId);
                        }),
                        toggleLike: (0, i.L3)(function* () {
                            if (!(0, i._n)(e) || !e.isLikeEnabled) return;
                            let { library: t, user: a } = (0, s.M)(e);
                            if (a.isAuthorized) return yield t.toggleVibeLike({ seeds: [...e.seeds] });
                        }),
                        getDescription() {
                            let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '';
                            if (!(0, i._n)(e)) return t;
                            let { experiments: a } = (0, s.M)(e);
                            return a.checkExperiment(n.z.WebNextVibeDescription, 'on') && void 0 !== (null == e ? void 0 : e.description) ? e.description : t;
                        },
                    }));
        },
        41978: (e, t, a) => {
            'use strict';
            a.d(t, { r: () => s });
            var i = a(40753),
                r = a(11719),
                l = a(41814);
            let s = a(36600)
                .B.props({ type: i.gK.literal(r.D.WAVE), data: l.G })
                .views((e) => ({ getKey: (t) => e.data.getKey(t) }));
        },
        42205: (e, t, a) => {
            'use strict';
            a.d(t, { z: () => i });
            let i = (e, t) => {
                let a = Number(t);
                return !Number.isNaN(a) && a > 0 && a < e.length ? a : 0;
            };
        },
        43001: (e, t, a) => {
            'use strict';
            a.d(t, { _: () => n });
            var i = a(40753),
                r = a(40739),
                l = a(41476);
            let s = i.gK.model('CommunicationButtonAction', {
                    id: i.gK.maybeNull(i.gK.string),
                    type: i.gK.maybeNull(i.gK.enumeration(Object.values(l.T))),
                    value: i.gK.maybeNull(i.gK.string),
                    communicationId: i.gK.maybeNull(i.gK.string),
                }),
                n = i.gK.model('CommunicationButton', {
                    text: i.gK.maybeNull(i.gK.string),
                    color: i.gK.maybeNull(i.gK.enumeration(Object.values(r.m))),
                    action: i.gK.maybeNull(s),
                    textColor: i.gK.maybeNull(i.gK.string),
                });
        },
        44349: (e, t, a) => {
            'use strict';
            var i;
            (a.d(t, { R: () => i }),
                (function (e) {
                    ((e.Music = 'music'),
                        (e.MusicV2 = 'musicV2'),
                        (e.DownloadedMusic = 'downloadedMusic'),
                        (e.VibeTrack = 'vibeTrack'),
                        (e.Generative = 'generative'),
                        (e.Unknown = 'unknown'),
                        (e.SmartPreview = 'smartPreview'),
                        (e.Clip = 'clip'),
                        (e.Radio = 'fm_radio'));
                })(i || (i = {})));
        },
        47255: (e, t, a) => {
            'use strict';
            a.d(t, { J: () => i });
            let i = (e) => {
                if (e) return { value: e.value, currency: e.currency };
            };
        },
        47580: (e, t, a) => {
            'use strict';
            a.d(t, { j: () => i });
            let i = (e) => e.map((e) => e.name).join(', ');
        },
        49393: (e, t, a) => {
            'use strict';
            a.d(t, { T: () => i });
            var i = (function (e) {
                return ((e.BRANDED = 'branded'), (e.DEFAULT = 'default'), (e.DUCK = 'duck'), (e.CAR = 'car'), e);
            })({});
        },
        50672: (e, t, a) => {
            'use strict';
            a.d(t, { Z: () => l });
            var i = a(40753),
                r = a(99211);
            let l = (e) =>
                (0, i.wg)({
                    ...(0, r.j)(e),
                    owner: e.owner ? ((e) => ({ uid: e.uid, login: e.login, name: e.name, sex: e.sex, verified: e.verified }))(e.owner) : void 0,
                    description: e.description,
                    tags: e.tags,
                    modified: e.modified,
                    madeForUser: e.madeForUser
                        ? ((e) =>
                              (0, i.wg)({
                                  caseForms: e.caseForms
                                      ? ((e) =>
                                            (0, i.wg)({
                                                nominative: e.nominative,
                                                genitive: e.genitive,
                                                dative: e.dative,
                                                accusative: e.accusative,
                                                instrumental: e.instrumental,
                                                prepositional: e.prepositional,
                                            }))(e.caseForms)
                                      : null,
                              }))(e.madeForUser)
                        : null,
                });
        },
        50931: (e, t, a) => {
            'use strict';
            a.d(t, { StoreProvider: () => uV });
            var i = a(88800),
                r = a(84961),
                l = a(58390),
                s = a(30282),
                n = a(33580),
                o = a(4086),
                d = a(41928),
                g = a(223),
                u = a(89108),
                c = a(70003),
                m = a(72288),
                p = a(16818),
                y = a(40753),
                v = a(50633),
                E = a(97956),
                b = a(67311);
            let S = y.gK.model('Cpa', { clid: y.gK.string, artistId: y.gK.number }),
                I = y.gK
                    .compose(y.gK.model('AlbumCpa', { albumId: y.gK.maybeNull(y.gK.number), cpa: y.gK.maybeNull(S) }), b.p)
                    .views((e) => ({
                        isPlusCPAEnabled(t) {
                            let { pageAlbumId: a, albumId: i, isNonMusic: r } = t,
                                {
                                    experiments: l,
                                    user: { isAuthorized: s },
                                } = (0, v.M)(e);
                            return !1;
                        },
                        isPlusCPAPlayerBarEnabled(t, a) {
                            let {
                                    experiments: i,
                                    user: { hasPlus: r },
                                } = (0, v.M)(e),
                                l = i.checkExperiment(E.z.WebNextPlusCPA, 'on');
                            return ((e) => {
                                let {
                                    isCpaFeatureEnabled: t,
                                    isDesktop: a,
                                    hasPlus: i,
                                    albumId: r,
                                    isNonMusic: l,
                                    cpaAlbumId: s,
                                    hasCpa: n,
                                    isPlusCPAExperimentEnabled: o,
                                } = e;
                                return !!t && !a && !i && !!r && !l && (!!o || (r === s && n));
                            })({
                                isCpaFeatureEnabled: !1,
                                isDesktop: s.NN,
                                hasPlus: r,
                                albumId: t,
                                isNonMusic: a,
                                cpaAlbumId: e.albumId,
                                hasCpa: !!e.cpa,
                                isPlusCPAExperimentEnabled: l,
                            });
                        },
                        isPlusCPABannerEnabled(t) {
                            var a;
                            let { pageAlbumId: i, albumId: r, isNonMusic: l } = t,
                                {
                                    experiments: s,
                                    settings: n,
                                    user: { hasPlus: o },
                                } = (0, v.M)(e);
                            return (null == (a = n.browserInfo) || a.isTouch, !1);
                        },
                        isHidePlusModalEnabled(t, a) {
                            var i;
                            let {
                                settings: r,
                                user: { hasPlus: l },
                            } = (0, v.M)(e);
                            return (null == (i = r.browserInfo) || i.isTouch, !1);
                        },
                    }))
                    .actions((e) => ({
                        getCpa: (0, y.L3)(function* (t) {
                            let { albumId: a, preloadedCpa: i } = t,
                                { experiments: r, user: l } = (0, v.M)(e);
                        }),
                        reset() {
                            ((e.albumId = null), e.destroyItems([e.cpa]));
                        },
                    }));
            var K = a(89916),
                L = a(67317),
                T = a(7157),
                h = a(88919),
                f = a(96820),
                A = a(74773);
            let N = (e, t, a) => {
                let i = e.get(t);
                if (i) return void i.push(a);
                e.set(t, [a]);
            };
            var R = a(27395),
                k = a(20012);
            let C = (e) => ({ type: k.r.TEXT, data: null != e ? e : null, loadingState: A.G.RESOLVE });
            var P = a(80629);
            let D = (e) => {
                    var t;
                    let { data: a, ...i } = e;
                    return { type: null != (t = null == a ? void 0 : a.type) ? t : P.S.TRACK, data: null != a ? a : null, ...i };
                },
                _ = (e) => ''.concat(e, '-text'),
                w = (e) => String(e),
                O = (e) => e.filter((e) => e.type !== k.r.TEXT),
                G = (e, t) => e.map((e) => ''.concat(e, ':').concat(t));
            var M = a(54912);
            let U = (e) => !!(e && 'positionInContext' in e);
            var F = a(96922),
                x = a(65345),
                V = a(64485);
            let B = (e) => {
                    var t, a, i, r, l;
                    return {
                        id: String(e.id),
                        name: e.name,
                        various: e.various,
                        isAvailable: !!(null == (l = null == (t = e.contentRestrictions) ? void 0 : t.available) || l),
                        disclaimers: null == (a = e.contentRestrictions) ? void 0 : a.disclaimers,
                        coverUri: null == (i = e.cover) ? void 0 : i.uri,
                        averageColor: null == (r = e.cover) ? void 0 : r.color,
                    };
                },
                j = (e) => {
                    var t, a, i, r;
                    let l = { available: !!(null == e ? void 0 : e.hasTrailer) };
                    return {
                        id: ((null == e ? void 0 : e.id) || 0).toString(),
                        isAvailable: !!(null == e ? void 0 : e.playable),
                        isRemoved: !1,
                        title: null != (r = null == e ? void 0 : e.title) ? r : '',
                        version: null == e ? void 0 : e.versionTitle,
                        durationMs: null == e ? void 0 : e.durationMs,
                        coverUri: null == e || null == (t = e.cover) ? void 0 : t.uri,
                        averageColor: null == e || null == (a = e.cover) ? void 0 : a.color,
                        trackSource: null == e ? void 0 : e.trackSource,
                        albumId: null == e || null == (i = e.album) ? void 0 : i.id,
                        disclaimers: null == e ? void 0 : e.disclaimers,
                        type: null == e ? void 0 : e.type,
                        pubDate: null == e ? void 0 : e.pubDate,
                        hasLyrics: (null == e ? void 0 : e.lyricsAvailability) && e.lyricsAvailability !== x.s.NONE,
                        hasSyncLyrics: (null == e ? void 0 : e.lyricsAvailability) === x.s.SYNC,
                        shouldRememberPosition: null == e ? void 0 : e.rememberPosition,
                        trailer: l,
                        realId: null == e ? void 0 : e.realId,
                        cutoutCover: null == e ? void 0 : e.artistCutoutCover,
                        artists: null == e ? void 0 : e.artists.map(B),
                        albums: (null == e ? void 0 : e.album)
                            ? [
                                  ((e) => {
                                      var t, a, i, r, l, s;
                                      return {
                                          id: e.id,
                                          title: e.title,
                                          coverUri: null == (t = e.cover) ? void 0 : t.uri,
                                          type: void 0 === e.albumType ? void 0 : null != (s = Object.values(V._).find((t) => t === e.albumType)) ? s : V._.UNKNOWN,
                                          averageColor: null == (a = e.cover) ? void 0 : a.color,
                                          isAvailable: !!(null == (i = e.contentRestrictions) ? void 0 : i.available),
                                          disclaimers: null == (l = e.contentRestrictions) || null == (r = l.disclaimers) ? void 0 : r.slice(),
                                      };
                                  })(e.album),
                              ]
                            : [],
                    };
                },
                W = (e) => {
                    let { items: t, indexItems: a, trackIds: i, loadingState: r } = e;
                    for (let e of i) {
                        let i = a.get(String(e));
                        if (i)
                            for (let a of i) {
                                let i = t[a];
                                U(i) && ((i.id = e), (i.type = P.S.TRACK), (i.data = null), (i.position = void 0), (i.isBest = void 0), (i.loadingState = r));
                            }
                    }
                };
            var $ = a(96826),
                q = a(59497);
            let X = y.gK
                    .compose(
                        y.gK.model('VolumeItemTrack', {
                            type: y.gK.maybe(y.gK.enumeration(Object.values(P.S))),
                            id: y.gK.union(y.gK.string, y.gK.number),
                            data: y.gK.maybeNull($.v),
                            position: y.gK.maybe(y.gK.number),
                            positionInContext: y.gK.number,
                            isBest: y.gK.maybe(y.gK.boolean),
                            hasEverFinished: y.gK.maybe(y.gK.boolean),
                        }),
                        q.X,
                    )
                    .actions((e) => ({
                        updateEverFinished: (t) => {
                            e.hasEverFinished = t;
                        },
                    }))
                    .named('VolumeItemTrack'),
                J = y.gK.compose(y.gK.model('VolumeItemText', { type: y.gK.literal(k.r.TEXT), data: y.gK.maybeNull(y.gK.number) }), q.X),
                Y = y.gK.union(J, X),
                z = (e, t) => {
                    var a, i;
                    if (!e.checkExperiment(t, 'on')) return;
                    let r = null == (i = e.getExperiment(t)) || null == (a = i.value) ? void 0 : a.imp_id;
                    if ('string' != typeof r || !r.trim()) return;
                    let l = Number(r);
                    if (Number.isFinite(l)) return l;
                };
            var H = a(88572),
                Q = a(52643);
            let Z = (e, t, a, i) => ({ type: H._.ALBUM_ITEM, data: (0, Q.s)({ album: e, artists: t, trailer: a, releaseDate: i }) });
            var ee = a(14283);
            let et = (e, t) => ({ type: H._.ARTIST_ITEM, data: (0, ee.a)({ artist: e, trailer: t }) });
            var ea = a(73245);
            let ei = (e) => {
                    let { playlist: t, likesCount: a, trailer: i, tracksCount: r } = e;
                    return { type: H._.LIKED_PLAYLIST_ITEM, data: (0, ea.b)({ playlist: t, likesCount: a, trailer: i, tracksCount: r }) };
                },
                er = (e, t) => ({ type: H._.PLAYLIST_ITEM, data: (0, ea.b)({ playlist: e, trailer: t }) });
            var el = a(7227);
            let es = (e) => (0, y.wg)({ type: H._.WAVE_AGENT_ITEM, data: (0, el.l)(e.data.wave, e.data.agent) }),
                en = (e) => {
                    var t;
                    let a =
                        null == (t = (e || {}).items)
                            ? void 0
                            : t.map((e) => {
                                  switch (e.type) {
                                      case H._.LIKED_PLAYLIST_ITEM:
                                          return ei({ playlist: e.data.playlist, likesCount: e.data.likesCount, trailer: e.data.trailer });
                                      case H._.ALBUM_ITEM:
                                          return Z(e.data.album, e.data.artists, e.data.trailer, e.data.releaseDate);
                                      case H._.ARTIST_ITEM:
                                          return et(e.data.artist, e.data.trailer);
                                      case H._.WAVE_AGENT_ITEM:
                                          return es(e);
                                      case H._.PLAYLIST_ITEM:
                                          return er(e.data.playlist, e.data.trailer);
                                  }
                              });
                    return (0, y.wg)({ items: a });
                };
            var eo = (function (e) {
                    return ((e.IDLE = 'IDLE'), (e.PENDING = 'PENDING'), (e.RESOLVE = 'RESOLVE'), (e.REJECT = 'REJECT'), (e.OUTDATED = 'OUTDATED'), e);
                })({}),
                ed = a(58522),
                eg = a(14088);
            function eu(e) {
                return {
                    id: e,
                    type: ed.t.ARTIST_RECOMMENDATIONS_PROMO,
                    loadingState: eo.IDLE,
                    isNotFound: !1,
                    hasSentAnalyticsOnLoaded: !1,
                    meta: { showPolicy: eg.E.LOAD_AND_SHOW },
                };
            }
            let ec = (e) =>
                    (0, y.wg)({
                        album: (0, Q.s)({ album: e.album, artists: e.artists }),
                        artists: e.artists.map((e) => (0, ee.a)({ artist: e })),
                        cover: e.cover,
                        coverContentMode: e.coverContentMode,
                        clickUrl: e.reporting.clickUrl,
                        yclid: e.playbackParams.yclid,
                        utm: e.playbackParams.utm,
                    }),
                em = (e) => ({ url: e.url, timeMs: e.timeMs }),
                ep = (e) => {
                    if (e) return { adImpressions: em(e.adImpressions), blockImpression: em(e.blockImpression), blockRender: em(e.blockRender) };
                },
                ey = (e) => {
                    let t = ep(e.reporting),
                        a = e.albumBanners.map((e) => ({ ...ec(e), adImpressions: e.adImpressions }));
                    return (0, y.wg)({ reporting: t, items: a });
                },
                ev = (e) => {
                    let { showPolicy: t, isNeededToLoad: a, isLoading: i, isLoaded: r, isRejected: l, isNotEmpty: s, isOutdated: n, isNeededToHide: o } = e;
                    if (o) return !1;
                    switch (t) {
                        case eg.E.SHOW_AND_LOAD:
                            if (i || l || a) return !0;
                            return s;
                        case eg.E.LOAD_AND_SHOW:
                            return (r && s) || !!n;
                        default:
                            return !0;
                    }
                },
                eE = y.gK
                    .model('LandingBaseBlock', {
                        loadingState: y.gK.enumeration(Object.values(eo)),
                        id: y.gK.string,
                        isNotFound: y.gK.boolean,
                        hasSentAnalyticsOnLoaded: y.gK.boolean,
                        meta: y.gK.maybe(y.gK.frozen()),
                    })
                    .views((e) => ({
                        get isNeededToLoad() {
                            return e.loadingState === eo.IDLE;
                        },
                        get isLoading() {
                            return e.loadingState === eo.PENDING;
                        },
                        get isLoaded() {
                            return e.loadingState === eo.RESOLVE;
                        },
                        get isRejected() {
                            return e.loadingState === eo.REJECT;
                        },
                        get isOutdated() {
                            return e.loadingState === eo.OUTDATED;
                        },
                        get isShimmerVisible() {
                            return this.isNeededToLoad || this.isLoading || this.isRejected;
                        },
                        get isShimmerActive() {
                            return this.isLoading;
                        },
                    }))
                    .actions((e) => ({
                        setHasSentAnalyticsOnLoaded(t) {
                            e.hasSentAnalyticsOnLoaded = t;
                        },
                        setOutdated() {
                            e.loadingState = eo.OUTDATED;
                        },
                        setIsNeededToLoad() {
                            e.loadingState = eo.IDLE;
                        },
                    })),
                eb = y.gK.model('LandingBlockFetchableMetaSource', { uri: y.gK.string, countWeb: y.gK.maybe(y.gK.number), count: y.gK.maybe(y.gK.number) }),
                eS = y.gK.model('LandingBlockFetchableMeta', {
                    title: y.gK.maybe(y.gK.string),
                    description: y.gK.maybe(y.gK.string),
                    viewAllActionLink: y.gK.maybeNull(y.gK.string),
                    source: y.gK.maybe(eb),
                    showPolicy: y.gK.maybe(y.gK.string),
                    coverStyle: y.gK.maybe(y.gK.string),
                });
            var eI = a(24739),
                eK = a(90544),
                eL = a(67174),
                eT = a(63425);
            let eh = y.gK
                    .model('PromoDataItem', {
                        album: eI.J,
                        artists: y.gK.array(eK.P),
                        cover: eT.$,
                        coverContentMode: y.gK.maybe(y.gK.string),
                        clickUrl: y.gK.string,
                        yclid: y.gK.string,
                        utm: y.gK.frozen(),
                        hasClicked: y.gK.optional(y.gK.boolean, !1),
                    })
                    .views((e) => {
                        let t = {
                            get reportingProperties() {
                                return { ...e.utm, yclid: e.yclid };
                            },
                            get albumUrl() {
                                let { href: a } = (0, eL.u)(e.album.url, { query: t.reportingProperties });
                                return a;
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        setClicked: (0, y.L3)(function* () {
                            if (!(0, y._n)(e) || e.hasClicked) return;
                            let { prefixlessResource: t, modelActionsLogger: a } = (0, y._$)(e);
                            try {
                                ((e.hasClicked = !0), yield t.reportForPromo(e.clickUrl));
                            } catch (e) {
                                a.error(e);
                            }
                        }),
                    })),
                ef = y.gK.model('PromoDataReportingOptions', { url: y.gK.string, timeMs: y.gK.number }),
                eA = y.gK.model('PromoDataReporting', { blockRender: ef, blockImpression: ef, adImpressions: ef }),
                eN = y.gK.model('Promo', { reporting: y.gK.maybe(eA), items: y.gK.array(eh) }).actions((e) => ({
                    report: (0, y.L3)(function* (t) {
                        if (!(0, y._n)(e)) return;
                        let { prefixlessResource: a, modelActionsLogger: i } = (0, y._$)(e);
                        try {
                            yield a.reportForPromo(t);
                        } catch (e) {
                            i.error(e);
                        }
                    }),
                })),
                eR = eh
                    .props({ adImpressions: ef })
                    .named('ArtistRecommendationsPromoDataItem')
                    .views((e) => ({
                        get avatarArtists() {
                            return e.artists.slice(0, 3);
                        },
                        get averageColor() {
                            return e.album.averageColor;
                        },
                    }))
                    .actions((e) => ({
                        reportImpression: (0, y.L3)(function* () {
                            if (!(0, y._n)(e)) return;
                            let { prefixlessResource: t, modelActionsLogger: a } = (0, y._$)(e);
                            try {
                                yield t.reportForPromo(e.adImpressions.url);
                            } catch (e) {
                                a.error(e);
                            }
                        }),
                    })),
                ek = eN.props({ items: y.gK.array(eR) }).named('ArtistRecommendationsPromoData'),
                eC = eE
                    .props({
                        type: y.gK.union(y.gK.literal(ed.t.ARTIST_RECOMMENDATIONS_PROMO), y.gK.literal(ed.t.SIMPLE_ARTIST_RECOMMENDATIONS_PROMO)),
                        data: y.gK.maybe(ek),
                        meta: eS,
                    })
                    .named('ArtistRecommendationsPromo')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: !!(null == (t = e.data) ? void 0 : t.items.length),
                                isOutdated: e.isOutdated,
                            });
                        },
                        get objectsCount() {
                            var a, i;
                            return null != (i = null == (a = e.data) ? void 0 : a.items.length) ? i : 0;
                        },
                    })),
                eP = y.gK.compose(y.gK.model('ArtistRecommendationsPromoPage', { artistRecommendationsPromo: y.gK.maybe(eC) }), b.p).actions((e) => ({
                    getArtistRecommendationsPromo: (0, y.L3)(function* (t) {
                        let { promoResource: a, modelActionsLogger: i } = (0, y._$)(e),
                            r = e.artistRecommendationsPromo;
                        if (r && !r.isLoading)
                            try {
                                r.loadingState = eo.PENDING;
                                let e = yield a.getBlockBanners(t);
                                if (!(0, y._n)(r)) return;
                                ((r.data = ey(e)), (r.loadingState = eo.RESOLVE));
                            } catch (e) {
                                if ((i.error(e), !(0, y._n)(r))) return;
                                r.loadingState = eo.REJECT;
                            }
                    }),
                    resetArtistRecommendationsPromo() {
                        let t = e.artistRecommendationsPromo;
                        if (!t) return;
                        let { id: a } = t;
                        (e.destroyItems([t]), (e.artistRecommendationsPromo = (0, y.wg)(eu(a))));
                    },
                })),
                eD = y.gK.model('LandingAlbumItem', { type: y.gK.literal(H._.ALBUM_ITEM), data: eI.J }),
                e_ = y.gK.model('LandingArtistItem', { type: y.gK.literal(H._.ARTIST_ITEM), data: eK.P });
            var ew = a(78460);
            let eO = y.gK.model('LandingLikedPlaylistItem', { type: y.gK.literal(H._.LIKED_PLAYLIST_ITEM), data: ew.I }),
                eG = y.gK.model('LandingPlaylistItem', { type: y.gK.literal(H._.PLAYLIST_ITEM), data: ew.I });
            var eM = a(41814);
            let eU = y.gK.model('LandingVibeAgentItem', { type: y.gK.union(y.gK.literal(H._.WAVE_AGENT_ITEM), y.gK.literal(H._.QUERY_TO_VIBE_ITEM)), data: eM.G }),
                eF = y.gK.union(eO, eD, e_, eU, eG),
                ex = y.gK.model('EntitiesCarouselData', { items: y.gK.array(eF) }),
                eV = eE
                    .props({
                        type: y.gK.union(
                            y.gK.literal(ed.t.NEW_PLAYLISTS),
                            y.gK.literal(ed.t.EDITORIAL_COMPILATION),
                            y.gK.literal(ed.t.RECOMMENDED_PLAYLISTS),
                            y.gK.literal(ed.t.META_TAG_POPULAR_PLAYLISTS),
                            y.gK.literal(ed.t.META_TAG_NEW_ALBUMS),
                            y.gK.literal(ed.t.META_TAG_PLAYLISTS),
                            y.gK.literal(ed.t.MICRO_GENRE_ALBUMS),
                            y.gK.literal(ed.t.META_TAG_ALBUMS),
                            y.gK.literal(ed.t.ARTIST_PLAYLISTS),
                            y.gK.literal(ed.t.ARTIST_ALBUMS),
                            y.gK.literal(ed.t.ARTIST_COMPILATIONS),
                            y.gK.literal(ed.t.ARTIST_STUDIO_ALBUMS),
                            y.gK.literal(ed.t.ARTIST_SIMILAR_ENTITIES),
                            y.gK.literal(ed.t.COLLECTION_SIMILAR_ENTITIES),
                        ),
                        data: y.gK.maybe(ex),
                        meta: eS,
                    })
                    .named('EntitiesCarousel')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: (null == (t = e.data) ? void 0 : t.items.length) !== 0,
                            });
                        },
                        get objectsCount() {
                            var a, i;
                            return null != (i = null == (a = e.data) ? void 0 : a.items.length) ? i : 0;
                        },
                    })),
                eB = (e) => {
                    let { url: t, artist: a, goal: i } = e;
                    return (0, y.wg)({ url: t, goal: i, artist: (0, ee.a)({ artist: a }) });
                };
            var ej = a(82457),
                eW = a(83890),
                e$ = a(31946),
                eq = a(77560),
                eX = a(62697);
            let eJ = (e) => (0, y.wg)({ id: e.id, type: e.type, title: e.title, albums: e.albums.map(eW.p) }),
                eY = y.gK.model('Donation', { url: y.gK.string, artist: eK.P, goal: y.gK.maybe(y.gK.string) }),
                ez = y.gK.compose(y.gK.model('AlbumDonations', { items: y.gK.maybeNull(y.gK.array(eY)) }), b.p, q.X).actions((e) => ({
                    reset() {
                        ((e.loadingState = A.G.IDLE), e.destroyItems([e.items]));
                    },
                })),
                eH = y.gK.model('LabelItem', { id: y.gK.number, name: y.gK.string }),
                eQ = y.gK.compose(y.gK.model('RelatedAlbumsPage', { items: y.gK.array(eI.J) }), b.p, q.X).actions((e) => ({
                    reset() {
                        ((e.loadingState = A.G.IDLE), e.destroyItems([e.items]));
                    },
                })),
                eZ = y.gK.model('RelatedContentItem', { id: y.gK.string, type: y.gK.string, title: y.gK.string, albums: y.gK.array(eI.J) }),
                e0 = y.gK.compose(y.gK.model('RelatedContent', { items: y.gK.maybeNull(y.gK.array(eZ)) }), b.p, q.X).actions((e) => ({
                    reset() {
                        ((e.loadingState = A.G.IDLE), e.destroyItems([e.items]));
                    },
                })),
                e1 = y.gK
                    .compose(
                        y.gK.model('AlbumPage', {
                            id: y.gK.maybeNull(y.gK.number),
                            meta: y.gK.maybeNull(eI.J),
                            items: y.gK.array(Y),
                            errorStatusCode: y.gK.maybeNull(y.gK.number),
                            deprecationTargetAlbumId: y.gK.maybeNull(y.gK.number),
                            latestGenreAlbums: y.gK.maybe(eQ),
                            otherArtistAlbums: y.gK.maybe(eQ),
                            otherAlbumVersions: y.gK.maybe(y.gK.array(eI.J)),
                            labels: y.gK.maybeNull(y.gK.array(eH)),
                            description: y.gK.maybe(y.gK.string),
                            donations: y.gK.maybe(ez),
                            relatedContent: y.gK.maybe(e0),
                            allTracksUnfinished: y.gK.boolean,
                            similarEntities: eV,
                        }),
                        eP,
                        eX.E,
                        q.X,
                    )
                    .volatile(() => ({ indexItems: new Map() }))
                    .views((e) => {
                        let t = {
                            get isOtherArtistAlbumsAvailable() {
                                var a, i, r, l, s;
                                return !!(
                                    !(null == (a = e.meta) ? void 0 : a.isNonMusic) &&
                                    (null == (r = e.meta) || null == (i = r.artists) ? void 0 : i.length) === 1 &&
                                    !(null == (s = e.meta) || null == (l = s.artists[0]) ? void 0 : l.various)
                                );
                            },
                            get isLatestGenreAlbumsAvailable() {
                                var n, o;
                                let { experiments: t } = (0, v.M)(e);
                                return !!(
                                    !t.checkExperiment(E.z.WebNextLatestGenreAlbumsDegradation, 'on') &&
                                    !(null == (n = e.meta) ? void 0 : n.isNonMusic) &&
                                    (null == (o = e.meta) ? void 0 : o.genre)
                                );
                            },
                            get isNotFound() {
                                return e.isRejected && (e.errorStatusCode === K.X1.NOT_FOUND || e.errorStatusCode === K.X1.BAD_REQUEST);
                            },
                            get artistRecommendationsPromoImpId() {
                                let { experiments: t } = (0, v.M)(e);
                                return z(t, E.z.WebNextAlbumImpulseBanner);
                            },
                            get isSimilarEntitiesEnabled() {
                                let { experiments: t } = (0, v.M)(e);
                                return t.checkExperiment(E.z.WebNextWaveAgentExperiment, 'on');
                            },
                            get isCacheNotFound() {
                                return e.isRejected && e.errorStatusCode === f.FX;
                            },
                            get hasDonations() {
                                var d;
                                return !!((null == (d = e.donations) ? void 0 : d.isResolved) && e.donations && e.donations.items && e.donations.items.length > 0);
                            },
                            get isArtistRecommendationsPromoAllowed() {
                                return e.isResolved && void 0 !== t.artistRecommendationsPromoImpId;
                            },
                            get hasSimilarEntities() {
                                var g;
                                return !!(
                                    t.isSimilarEntitiesEnabled &&
                                    e.similarEntities.isLoaded &&
                                    (null == (g = e.similarEntities.data) ? void 0 : g.items) &&
                                    e.similarEntities.data.items.length > 0
                                );
                            },
                            get hasOtherAlbumVersions() {
                                return !!(e.isNeededToLoad || e.loadingState === A.G.PENDING || (e.otherAlbumVersions && e.otherAlbumVersions.length > 0));
                            },
                            get hasLatestGenreAlbums() {
                                var u, c;
                                let a = e.latestGenreAlbums && e.latestGenreAlbums.items && e.latestGenreAlbums.items.length > 0;
                                return !!(
                                    t.isLatestGenreAlbumsAvailable &&
                                    ((null == (u = e.latestGenreAlbums) ? void 0 : u.isNeededToLoad) || (null == (c = e.latestGenreAlbums) ? void 0 : c.isLoading) || a)
                                );
                            },
                            get hasOtherArtistAlbums() {
                                var m, p;
                                let a = e.otherArtistAlbums && e.otherArtistAlbums.items && e.otherArtistAlbums.items.length > 0;
                                return !!(
                                    t.isOtherArtistAlbumsAvailable &&
                                    ((null == (m = e.otherArtistAlbums) ? void 0 : m.isNeededToLoad) || (null == (p = e.otherArtistAlbums) ? void 0 : p.isLoading) || a)
                                );
                            },
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === A.G.PENDING;
                            },
                            get isLatestGenreAlbumsLoading() {
                                var y, b;
                                return !!((null == (y = e.latestGenreAlbums) ? void 0 : y.isNeededToLoad) || (null == (b = e.latestGenreAlbums) ? void 0 : b.isLoading));
                            },
                            get isOtherArtistAlbumsLoading() {
                                var S, I;
                                return !!((null == (S = e.otherArtistAlbums) ? void 0 : S.isNeededToLoad) || (null == (I = e.otherArtistAlbums) ? void 0 : I.isLoading));
                            },
                            get isRelatedContentLoading() {
                                var L, T;
                                return !!((null == (L = e.relatedContent) ? void 0 : L.isNeededToLoad) || (null == (T = e.relatedContent) ? void 0 : T.isLoading));
                            },
                            get contextMeta() {
                                var h, N, k, C, P, D, _, w, G;
                                return {
                                    id: e.meta.id,
                                    title: null == (h = e.meta) ? void 0 : h.title,
                                    coverUri: null == (N = e.meta) ? void 0 : N.coverUri,
                                    type: null == (k = e.meta) ? void 0 : k.type,
                                    year: null == (C = e.meta) ? void 0 : C.year,
                                    version: null == (P = e.meta) ? void 0 : P.version,
                                    genre: null == (D = e.meta) ? void 0 : D.genre,
                                    likesCount: null == (_ = e.meta) ? void 0 : _.likesCount,
                                    averageColor: null == (w = e.meta) ? void 0 : w.averageColor,
                                    available: null == (G = e.meta) ? void 0 : G.isAvailable,
                                };
                            },
                            get tracks() {
                                return O(e.items);
                            },
                            get lastEpisodes() {
                                return O(e.items).slice(0, R.Rk);
                            },
                            get lastEpisodesTrackIds() {
                                return t.lastEpisodes.map((e) => e.id);
                            },
                            get hasLabel() {
                                var M;
                                let { hasLabels: t } = (0, eq.p)({ labels: e.labels, type: null == (M = e.meta) ? void 0 : M.type });
                                return t;
                            },
                            labelUrl(e) {
                                let { href: t } = (0, e$.r)(e);
                                return t;
                            },
                        };
                        return t;
                    })
                    .actions((e) => {
                        let t = () => {
                                !e.indexItems.size &&
                                    e.items.length &&
                                    (e.indexItems = ((e) => {
                                        let t = new Map();
                                        for (let a = 0; a < e.length; a++) {
                                            let i = e[a];
                                            if (i) {
                                                if (U(i)) {
                                                    N(t, w(i.id), a);
                                                    continue;
                                                }
                                                if (i.type === k.r.TEXT)
                                                    for (let i = a + 1; i < e.length; i++) {
                                                        let r = e[i];
                                                        if (r) {
                                                            if (U(r)) {
                                                                N(t, _(r.id), a);
                                                                break;
                                                            }
                                                            if (r.type === k.r.TEXT) break;
                                                        }
                                                    }
                                            }
                                        }
                                        return t;
                                    })(e.items));
                            },
                            a = {
                                makeFlatVolumeItems: (t) => {
                                    let a = ((e) => {
                                        let { volumes: t } = e,
                                            a = t.length,
                                            i = [],
                                            r = new Map(),
                                            l = [],
                                            s = [],
                                            n = 0;
                                        for (let e of t)
                                            for (let t of (a > R.VN && e[0] && (i.push(C()), r.set(_(e[0].id), [i.length - 1])), e))
                                                (s.push(t.id),
                                                    i.push(D({ id: t.id, loadingState: A.G.IDLE, positionInContext: n })),
                                                    i.length <= R.vY && l.push(String(t.id)),
                                                    N(r, w(t.id), i.length - 1),
                                                    n++);
                                        return { items: i, indexItems: r, initialTrackIds: l, trackIds: s };
                                    })({ volumes: t.volumes });
                                    return ((e.items = (0, y.wg)(a.items)), (e.indexItems = a.indexItems), a);
                                },
                                updateVolumeItemsState: (a, i) => {
                                    (t(), W({ items: e.items, indexItems: e.indexItems, trackIds: a, loadingState: i }));
                                },
                                insertDataToVolumeItems: (a) => {
                                    var i;
                                    return (
                                        t(),
                                        ((e) => {
                                            let { items: t, indexItems: a, data: i, bestAlbumTracks: r } = e,
                                                l = t[0],
                                                s = U(l) ? l.id : null,
                                                n = r ? new Set(r.map(Number)) : void 0,
                                                o = [];
                                            for (let e = 0; e < i.length; e++) {
                                                var d, g, u, c, m, p, y, v;
                                                let r = i[e];
                                                if (!r) continue;
                                                let l = a.get(w(r.id)),
                                                    E = !1;
                                                if (l)
                                                    for (let a of l) {
                                                        let i = t[a],
                                                            l = t[a - 1];
                                                        if (!U(i)) continue;
                                                        let m =
                                                                s === i.id
                                                                    ? 1
                                                                    : null == (u = r.albums) || null == (g = u[0]) || null == (d = g.trackPosition)
                                                                      ? void 0
                                                                      : d.index,
                                                            p = null == i ? void 0 : i.positionInContext,
                                                            y = U(l) && (null == l ? void 0 : l.position) ? l.position + 1 : m,
                                                            v = (0, M.K)(r, { hasEverFinished: null == i ? void 0 : i.hasEverFinished });
                                                        if (v.isRemoved) {
                                                            ((i.id = r.id),
                                                                (i.type = P.S.TRACK),
                                                                (i.data = null),
                                                                (i.isBest = void 0),
                                                                (i.hasEverFinished = void 0),
                                                                (i.loadingState = A.G.REJECT),
                                                                (i.positionInContext = p),
                                                                (i.position = U(l) ? l.position : e));
                                                            continue;
                                                        }
                                                        ((i.id = r.id),
                                                            (i.type = null != (c = v.type) ? c : P.S.TRACK),
                                                            (i.data = v),
                                                            (i.position = (null == l ? void 0 : l.type) === k.r.TEXT ? 1 : y),
                                                            (i.positionInContext = p),
                                                            (i.isBest = null == n ? void 0 : n.has(Number(r.id))),
                                                            (i.loadingState = A.G.RESOLVE),
                                                            E || (o.push(a), (E = !0)));
                                                    }
                                                let b = a.get(_(r.id));
                                                if (b)
                                                    for (let e of b) {
                                                        let a = t[e];
                                                        (null == a ? void 0 : a.type) === k.r.TEXT &&
                                                            (a.data =
                                                                null !=
                                                                (v = null == (y = r.albums) || null == (p = y[0]) || null == (m = p.trackPosition) ? void 0 : m.volume)
                                                                    ? v
                                                                    : null);
                                                    }
                                            }
                                            return o;
                                        })({ items: e.items, indexItems: e.indexItems, data: a, bestAlbumTracks: null == (i = e.meta) ? void 0 : i.bestAlbumTracks })
                                    );
                                },
                                insertTracksToVolumeItems: (t) => {
                                    var a;
                                    return ((e) => {
                                        let { items: t, indexItems: a, data: i, errors: r, bestAlbumTracks: l } = e;
                                        (null == r ? void 0 : r.length) &&
                                            W({
                                                items: t,
                                                indexItems: a,
                                                trackIds: r.map((e) => {
                                                    var t;
                                                    let { id: a } = e;
                                                    return null != (t = (0, F.d)(a)[0]) ? t : a;
                                                }),
                                                loadingState: A.G.REJECT,
                                            });
                                        let s = new Set(null == l ? void 0 : l.map(String)),
                                            n = [],
                                            o = new Set(),
                                            d = [],
                                            g = 0,
                                            u = 0;
                                        for (let e of (t.forEach((e, t) => {
                                            if (!U(e)) {
                                                (g++, (u = 0), (e.data = g));
                                                return;
                                            }
                                            (u++, (d[t] = u));
                                        }),
                                        i)) {
                                            let i = (0, F.d)(e.id)[0];
                                            if (!i || o.has(i)) continue;
                                            o.add(i);
                                            let r = a.get(w(i));
                                            if (r)
                                                for (let a of r) {
                                                    var c, m;
                                                    let i = t[a];
                                                    if (!U(i)) continue;
                                                    let r = j({ ...e, id: String(i.id), realId: null != (c = (0, F.d)(e.realId)[0]) ? c : e.realId });
                                                    ((i.type = null != (m = r.type) ? m : P.S.TRACK),
                                                        (i.data = r),
                                                        (i.position = d[a]),
                                                        (i.isBest = s.has(String(i.id))),
                                                        (i.loadingState = A.G.RESOLVE),
                                                        n.push(a));
                                                }
                                        }
                                        return n;
                                    })({
                                        items: e.items,
                                        indexItems: e.indexItems,
                                        data: t.tracks,
                                        errors: t.errors,
                                        bestAlbumTracks: null == (a = e.meta) ? void 0 : a.bestAlbumTracks,
                                    });
                                },
                                setAlbumUnfinished: () => {
                                    var t;
                                    (a.markUnfinished({ albumId: e.id || 0 }), null == (t = e.meta) || t.updateFinished(!1));
                                },
                                setAllTracksUnfinished: (t) => {
                                    e.allTracksUnfinished = t;
                                },
                                checkAllAlbumTrackFinished: () => {
                                    var t, i;
                                    e.items
                                        .filter((e) => {
                                            let { type: t, data: a } = e;
                                            return a && t !== k.r.TEXT;
                                        })
                                        .every((e) => {
                                            var t;
                                            let { data: a } = e;
                                            return null == a || null == (t = a.streamProgress) ? void 0 : t.hasEverFinished;
                                        }) &&
                                        ((null == (t = e.meta) ? void 0 : t.listeningFinished) ||
                                            (a.markFinished({ albumId: Number(e.id) }), null == (i = e.meta) || i.updateFinished(!0)));
                                },
                                markTracksFinished: (t) => {
                                    let { withoutTracks: a = [] } = t;
                                    e.items.forEach((e) => {
                                        if (e.type === k.r.TEXT) return;
                                        let { data: t } = e;
                                        if (!(t && a.includes(t.id)))
                                            if (t) {
                                                var i;
                                                null == (i = t.streamProgress) || i.updateEverFinished(!0);
                                            } else e.updateEverFinished(!0);
                                    });
                                },
                                markFinished: (0, y.L3)(function* (t) {
                                    let { streamsResource: a, modelActionsLogger: i } = (0, y._$)(e);
                                    try {
                                        return yield a.markAlbumFinished(t);
                                    } catch (e) {
                                        return (i.error(e), L.T.ERROR);
                                    }
                                }),
                                markUnfinished: (0, y.L3)(function* (t) {
                                    let { streamsResource: a, modelActionsLogger: i } = (0, y._$)(e);
                                    try {
                                        return yield a.markAlbumUnfinished(t);
                                    } catch (e) {
                                        return (i.error(e), L.T.ERROR);
                                    }
                                }),
                                setListeningFinishedStatus: (0, y.L3)(function* () {
                                    var t;
                                    return (null == (t = e.meta) ? void 0 : t.listeningFinished)
                                        ? (a.setAllTracksUnfinished(!0), yield a.markUnfinished({ albumId: Number(e.id) }))
                                        : yield a.markFinished({ albumId: Number(e.id) });
                                }),
                                getLatestGenreAlbums: (0, y.L3)(function* (t) {
                                    let { topResource: a, modelActionsLogger: i } = (0, y._$)(e);
                                    if (e.latestGenreAlbums && !e.latestGenreAlbums.isLoading)
                                        try {
                                            e.latestGenreAlbums.loadingState = A.G.PENDING;
                                            let i = yield a.getTopByGenre(t);
                                            ((e.latestGenreAlbums.items = (0, y.wg)(i.albums.map(eW.p))), (e.latestGenreAlbums.loadingState = A.G.RESOLVE));
                                        } catch (t) {
                                            (i.error(t), (e.latestGenreAlbums.loadingState = A.G.REJECT));
                                        }
                                }),
                                getSimilarEntities: (0, y.L3)(function* (t) {
                                    let { albumResource: a, modelActionsLogger: i } = (0, y._$)(e);
                                    if (!e.similarEntities.isLoading)
                                        try {
                                            e.similarEntities.loadingState = eo.PENDING;
                                            let i = yield a.getSimilarEntities(t);
                                            ((e.similarEntities.data = en(i)), (e.similarEntities.loadingState = eo.RESOLVE));
                                        } catch (t) {
                                            (i.error(t), (e.similarEntities.loadingState = eo.REJECT));
                                        }
                                }),
                                getOtherArtistAlbums: (0, y.L3)(function* (t, a) {
                                    let { artistsResource: i, modelActionsLogger: r } = (0, y._$)(e);
                                    if (e.otherArtistAlbums && !e.otherArtistAlbums.isLoading)
                                        try {
                                            if (!t.artistId) {
                                                e.otherArtistAlbums.loadingState = A.G.REJECT;
                                                return;
                                            }
                                            e.otherArtistAlbums.loadingState = A.G.PENDING;
                                            let r = yield i.getSafeDirectAlbums({ ...t, artistId: t.artistId });
                                            ((e.otherArtistAlbums.items = (0, y.wg)(r.albums.filter((e) => String(e.id) !== String(a)).map(eW.p))),
                                                (e.otherArtistAlbums.loadingState = A.G.RESOLVE));
                                        } catch (t) {
                                            (r.error(t), (e.otherArtistAlbums.loadingState = A.G.REJECT));
                                        }
                                }),
                                getTracks: (0, y.L3)(function* (t) {
                                    let { trackIds: i } = t,
                                        { tracksResource: r, modelActionsLogger: l } = (0, y._$)(e),
                                        { experiments: s } = (0, v.M)(e);
                                    try {
                                        var n, o;
                                        if (!(null == (n = e.meta) ? void 0 : n.id)) return;
                                        a.updateVolumeItemsState(i, A.G.PENDING);
                                        let t = !e.meta.isNonMusic && s.checkExperiment(E.z.WebNextNewTrackModelOnAlbumPage, 'on'),
                                            l = yield t
                                                ? r.getTracksBatch({ trackIds: G(i, e.meta.id) })
                                                : ((e) => {
                                                      let { albumId: t, trackIds: a, getTracksMeta: i } = e;
                                                      return i({ trackIds: G(a, t), withProgress: !0 });
                                                  })({ albumId: e.meta.id, trackIds: i, getTracksMeta: (e) => r.getTracksMeta(e) });
                                        for (let t of Array.isArray(l) ? a.insertDataToVolumeItems(l) : a.insertTracksToVolumeItems(l)) {
                                            let a = e.items[t];
                                            U(a) && (null == (o = a.data) ? void 0 : o.resolveAllDisclaimers) && a.data.resolveAllDisclaimers();
                                        }
                                    } catch (e) {
                                        (l.error(e), a.updateVolumeItemsState(i, A.G.REJECT));
                                    }
                                }),
                                getDonations: (0, y.L3)(function* (t) {
                                    let { albumId: a } = t,
                                        { experiments: i } = (0, v.M)(e),
                                        { donationResource: r, modelActionsLogger: l } = (0, y._$)(e);
                                    if (i.checkExperiment(E.z.WebNextAlbumDonationButton, 'on') && e.donations && !e.donations.isLoading)
                                        try {
                                            e.donations.loadingState = A.G.PENDING;
                                            let { donations: t } = yield r.getAlbumDonations({ albumId: a });
                                            (t &&
                                                (e.donations.items = (0, y.wg)(
                                                    t.map((e) => {
                                                        var t;
                                                        let { data: a } = e;
                                                        return eB({ url: a.tipUrl, goal: null == (t = a.goal) ? void 0 : t.title, artist: a.artist });
                                                    }),
                                                )),
                                                (e.donations.loadingState = A.G.RESOLVE));
                                        } catch (t) {
                                            (l.error(t), (e.donations.loadingState = A.G.REJECT));
                                        }
                                }),
                                getData: (0, y.L3)(function* (t) {
                                    let {
                                            albumId: i,
                                            resumeStream: r,
                                            preloadedAlbum: l,
                                            withLatestGenreAlbumsRequest: s = !0,
                                            withOtherArtistAlbumsRequest: n = !0,
                                            sonataState: o,
                                        } = t,
                                        { albumResource: d, modelActionsLogger: g } = (0, y._$)(e);
                                    if (((e.id = i), e.loadingState !== A.G.PENDING))
                                        try {
                                            var u, c, m, p, v, E;
                                            let t, g;
                                            e.loadingState = A.G.PENDING;
                                            let b = l;
                                            b || (b = yield d.getAlbumWithTracksIds({ albumId: i, resumeStream: r }));
                                            let S =
                                                ((v = b),
                                                'not-found' === v.error
                                                    ? { status: 'not-found' }
                                                    : (null == (E = v.deprecation) ? void 0 : E.targetAlbumId)
                                                      ? { status: 'deprecated', targetAlbumId: v.deprecation.targetAlbumId }
                                                      : { status: 'loaded' });
                                            if ('not-found' === S.status) {
                                                ((e.errorStatusCode = K.X1.NOT_FOUND),
                                                    (e.loadingState = A.G.REJECT),
                                                    e.otherArtistAlbums && (e.otherArtistAlbums.loadingState = A.G.REJECT),
                                                    e.latestGenreAlbums && (e.latestGenreAlbums.loadingState = A.G.REJECT));
                                                return;
                                            }
                                            if ('deprecated' === S.status) {
                                                ((e.deprecationTargetAlbumId = S.targetAlbumId), (e.loadingState = A.G.RESOLVE));
                                                return;
                                            }
                                            ((e.meta = (0, eW.p)(b)),
                                                (e.labels = (0, y.wg)(b.labels)),
                                                (e.contentWarning = (0, y.wg)(b.contentWarning)),
                                                (e.description = (0, y.wg)(b.description)),
                                                b.duplicates &&
                                                    b.duplicates.length > 0 &&
                                                    (e.otherAlbumVersions = (0, y.wg)(null == (m = b.duplicates) ? void 0 : m.map(eW.p))));
                                            let { initialTrackIds: I, trackIds: L } = a.makeFlatVolumeItems(b),
                                                f = L.map((e) => (0, ej.l)(e));
                                            o.setUnloadedEntitiesData(f);
                                            let N = null == (c = e.meta) || null == (u = c.resolveAllDisclaimers) ? void 0 : u.call(c),
                                                R = a.getTracks({ trackIds: I });
                                            (e.isLatestGenreAlbumsAvailable &&
                                                s &&
                                                (t = a.getLatestGenreAlbums({ category: T.k.RECENT_ALBUMS, period: h.a.WEEK, pageSize: 8, genre: b.genre })),
                                                e.isOtherArtistAlbumsAvailable &&
                                                    n &&
                                                    (g = a.getOtherArtistAlbums({ artistId: String(null == (p = b.artists[0]) ? void 0 : p.id), limit: 8 }, i)),
                                                yield Promise.allSettled([N, R, t, g]),
                                                e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE));
                                        } catch (t) {
                                            (g.error(t),
                                                t instanceof K.GX && (e.errorStatusCode = t.statusCode),
                                                e.loadingState !== A.G.IDLE &&
                                                    ((e.loadingState = A.G.REJECT),
                                                    e.otherArtistAlbums && (e.otherArtistAlbums.loadingState = A.G.REJECT),
                                                    e.latestGenreAlbums && (e.latestGenreAlbums.loadingState = A.G.REJECT)));
                                        }
                                }),
                                loadLastEpisodes() {
                                    a.getTracks({ trackIds: e.lastEpisodesTrackIds });
                                },
                                getRelatedContent: (0, y.L3)(function* () {
                                    let { albumResource: t, modelActionsLogger: a } = (0, y._$)(e);
                                    if (e.relatedContent && !e.relatedContent.isLoading)
                                        try {
                                            var i, r;
                                            if (!(null == (i = e.meta) ? void 0 : i.id)) return;
                                            e.relatedContent.loadingState = A.G.PENDING;
                                            let a = yield t.getRelatedContent({ albumId: e.meta.id });
                                            ((e.relatedContent.items = (0, y.wg)(null == (r = a.blocks) ? void 0 : r.map(eJ))),
                                                (e.relatedContent.loadingState = A.G.RESOLVE));
                                        } catch (t) {
                                            (a.error(t), (e.relatedContent.loadingState = A.G.REJECT));
                                        }
                                }),
                                reset(t) {
                                    var a, i, r, l;
                                    let { albumCPA: s } = (0, v.M)(e);
                                    (s.reset(),
                                        t.resetUnloadedEntitiesData(),
                                        (e.id = null),
                                        (e.errorStatusCode = null),
                                        (e.deprecationTargetAlbumId = null),
                                        e.indexItems.clear(),
                                        (e.loadingState = A.G.IDLE),
                                        (e.description = ''),
                                        (e.allTracksUnfinished = !1),
                                        null == (a = e.latestGenreAlbums) || a.reset(),
                                        null == (i = e.otherArtistAlbums) || i.reset(),
                                        null == (r = e.relatedContent) || r.reset(),
                                        null == (l = e.donations) || l.reset(),
                                        (e.similarEntities.data = void 0),
                                        (e.similarEntities.loadingState = eo.IDLE),
                                        e.resetArtistRecommendationsPromo(),
                                        e.destroyItems([e.meta, e.items, e.otherAlbumVersions, e.labels]));
                                },
                            };
                        return a;
                    }),
                e3 = [ed.t.COLLECTION_FAVOURITE_PLAYLIST],
                e2 = (e) => e3.includes(e);
            var e7 = a(12739);
            let e4 = [ed.t.COLLECTION_DOWNLOADED_TRACKS];
            var e9 = a(19207),
                e5 = a(76626),
                e8 = a(51724),
                e6 = a(58870);
            let te = (e) => {
                    var t, a;
                    let i =
                        null == (a = (e || {}).chart) || null == (t = a.tracks)
                            ? void 0
                            : t.map((e) => {
                                  let { track: t, chart: a } = e;
                                  return { type: H._.TRACK_ITEM, data: (0, e6.b)(t, a) };
                              });
                    return (0, y.wg)({ items: i, playlist: (0, ea.b)({ playlist: null == e ? void 0 : e.chart }) });
                },
                tt = (e) => {
                    var t, a;
                    let { clip: i, artists: r } = e,
                        { available: l, disclaimers: s } = (0, e8.f)(i);
                    return (0, y.wg)({
                        clipId: i.id,
                        title: i.title,
                        thumbnail: null == (t = i.cover) ? void 0 : t.uri,
                        previewUrl: null == (a = i.cover) ? void 0 : a.videoUrl,
                        duration: i.duration,
                        artists: null == r ? void 0 : r.map((e) => (0, ee.a)({ artist: e })),
                        isAvailable: l,
                        disclaimers: s,
                    });
                },
                ta = (e) => ({ type: e.type, data: tt({ clip: e.data.clip, artists: e.data.artists }) }),
                ti = (e) => {
                    var t;
                    let a = null == (t = e.artists) ? void 0 : t.map((e) => (0, ee.a)({ artist: e }));
                    return (0, y.wg)({
                        ...((e) => {
                            let t = !1;
                            e.presaveDate ? (t = !0) : e.presaved && (t = e.presaved);
                            let { disclaimers: a } = (0, e8.f)(e);
                            return (0, y.wg)({ id: e.id, disclaimers: a, isPresave: t, title: e.title, type: e.type, coverUri: e.coverUri, releaseDate: e.releaseDate });
                        })(e),
                        artists: a,
                    });
                },
                tr = (e) => {
                    switch (e.type) {
                        case H._.ALBUM_ITEM:
                            return Z(e.data.album, e.data.artists, e.data.trailer);
                        case H._.PRESAVED_ALBUM_ITEM:
                            return ((e) => {
                                var t;
                                let { album: a, artists: i, releaseDate: r, millisecondsUntilRelease: l, presaveDate: s } = e.data || {};
                                return {
                                    type: H._.PRESAVED_ALBUM_ITEM,
                                    data: ti({
                                        ...a,
                                        artists: i,
                                        releaseDate: r,
                                        millisecondsUntilRelease: l,
                                        presaveDate: s,
                                        coverUri: null == (t = a.cover) ? void 0 : t.uri,
                                    }),
                                };
                            })(e);
                    }
                };
            var tl = a(51231);
            let ts = (e) =>
                    (0, y.wg)({
                        type: H._.MENU_ITEM,
                        data: { title: e.data.title, viewAllActionLink: e.data.viewAllAction.weblink, cover: e.data.cover ? (0, tl.p)(e.data.cover) : void 0 },
                    }),
                tn = (e) => {
                    let { album: t, artists: a, likesCount: i, bookmateOptionRequired: r } = e;
                    return { type: H._.NON_MUSIC_ALBUM_ITEM, data: (0, Q.s)({ album: t, likesCount: i, bookmateOptionRequired: r, artists: a }) };
                },
                to = (e) => ({ type: H._.TRACK_ITEM, data: (0, e5.v)(e.data.track) });
            var td = a(99211);
            let tg = (e) => {
                var t, a, i;
                let r = e || {};
                return (0, y.wg)({
                    items: null != (i = null == (t = r.tracks) ? void 0 : t.map((e) => (0, e5.v)(e))) ? i : [],
                    playlist: (0, td.j)(r.playlist),
                    totalItemsCount: null == (a = r.summary) ? void 0 : a.count,
                    canShowEmptyBlock: !0,
                });
            };
            var tu = a(56146),
                tc = a(89882),
                tm = a(21737),
                tp = a(14417);
            let ty = (e) => Object.values(ed.t).includes(e),
                tv = y.gK.model('ArtistPopularTracksData', { items: y.gK.array($.v) }),
                tE = eE
                    .props({ type: y.gK.literal(ed.t.ARTIST_POPULAR_TRACKS), data: y.gK.maybe(tv), meta: eS })
                    .named('ArtistPopularTracks')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: (null == (t = e.data) ? void 0 : t.items.length) !== 0,
                            });
                        },
                        get objectsCount() {
                            var a, i;
                            return null != (i = null == (a = e.data) ? void 0 : a.items.length) ? i : 0;
                        },
                    })),
                tb = y.gK.model('ArtistReleaseData', { album: eI.J, releaseDate: y.gK.maybe(y.gK.string) }),
                tS = eE
                    .props({ type: y.gK.literal(ed.t.ARTIST_RELEASE), data: y.gK.maybe(tb), meta: eS })
                    .named('ArtistRelease')
                    .views((e) => ({
                        get isVisible() {
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: !!e.data,
                            });
                        },
                        get objectsCount() {
                            return +!!e.data;
                        },
                    }));
            var tI = a(76978);
            let tK = y.gK
                    .compose(
                        y.gK.model('BaseUpcomingAlbum', {
                            id: y.gK.number,
                            isPresave: y.gK.boolean,
                            title: y.gK.maybe(y.gK.string),
                            type: y.gK.maybe(y.gK.enumeration(Object.values(V._))),
                            coverUri: y.gK.maybe(y.gK.string),
                            releaseDate: y.gK.maybe(y.gK.string),
                        }),
                        eX.E,
                    )
                    .actions((e) => {
                        let t = {
                            presaveAlbum: (0, y.L3)(function* (t) {
                                let { usersResource: a, modelActionsLogger: i } = (0, y._$)(e);
                                try {
                                    e.isPresave = !0;
                                    let i = yield a.presaveAlbum(t);
                                    return (i === tI.J.ERROR && (e.isPresave = !1), i);
                                } catch (t) {
                                    return ((e.isPresave = !1), i.error(t), tI.J.ERROR);
                                }
                            }),
                            removePresaveAlbum: (0, y.L3)(function* (t) {
                                let { usersResource: a, modelActionsLogger: i } = (0, y._$)(e);
                                try {
                                    e.isPresave = !1;
                                    let i = yield a.removePresaveAlbum(t);
                                    return (i === tI.J.ERROR && (e.isPresave = !0), i);
                                } catch (t) {
                                    return ((e.isPresave = !0), i.error(t), tI.J.ERROR);
                                }
                            }),
                            toggleLike: (0, y.L3)(function* () {
                                let a;
                                if (!(0, y._n)(e)) return;
                                let { user: i } = (0, v.M)(e);
                                if (i.account.data.uid)
                                    return (
                                        (a = e.isPresave
                                            ? yield t.removePresaveAlbum({ albumId: e.id, userId: i.account.data.uid })
                                            : yield t.presaveAlbum({ albumId: e.id, userId: i.account.data.uid, likeAfterRelease: !0 })),
                                        !(0, y._n)(e),
                                        a
                                    );
                            }),
                            getKey: (t) => ''.concat(t, '_').concat(e.id),
                        };
                        return t;
                    })
                    .props({ artists: y.gK.maybe(y.gK.array(eK.P)) })
                    .views((e) => ({
                        get artistNames() {
                            var t;
                            return null == (t = e.artists) ? void 0 : t.map((e) => e.name).join(', ');
                        },
                    })),
                tL = y.gK.model('ArtistUpcomingReleaseData', { album: tK }),
                tT = eE
                    .props({ type: y.gK.literal(ed.t.ARTIST_UPCOMING_RELEASE), data: y.gK.maybe(tL), meta: eS })
                    .named('ArtistUpcomingRelease')
                    .views((e) => ({
                        get isVisible() {
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: !!e.data,
                            });
                        },
                        get objectsCount() {
                            return +!!e.data;
                        },
                    }));
            var th = a(17342);
            let tf = (e) => (0, y.wg)(e),
                tA = (e) => ({
                    loadingState: eo.IDLE,
                    id: e.id,
                    type: e.type,
                    meta: ((e) =>
                        (0, th.v)(e)
                            ? ((e) => {
                                  var t;
                                  return (0, y.wg)({
                                      title: e.title,
                                      description: e.description,
                                      source: e.source,
                                      viewAllActionLink: null == (t = e.viewAllAction) ? void 0 : t.weblink,
                                      showPolicy: e.showPolicy,
                                      coverStyle: e.coverStyle,
                                  });
                              })(e)
                            : ((e) => !!(e && 'object' == typeof e && 'cover' in e && !('source' in e)))(e)
                              ? ((e) => {
                                    var t;
                                    return (0, y.wg)({ ...e, coverUri: null == (t = e.cover) ? void 0 : t.uri });
                                })(e)
                              : ((e) => !!(e && 'object' == typeof e && ('message' in e || 'title' in e || 'expandable' in e || 'visibleLines' in e)))(e)
                                ? ((e) => {
                                      var t;
                                      return (0, y.wg)({ ...tf(e), showPolicy: e.showPolicy, viewAllActionLink: null == (t = e.viewAllAction) ? void 0 : t.weblink });
                                  })(e)
                                : void 0)(e.data),
                    data: void 0,
                    isNeededToLoad: !0,
                    isLoading: !0,
                    isLoaded: !1,
                    isRejected: !1,
                    isVisible: !0,
                    isNotFound: !1,
                    hasSentAnalyticsOnLoaded: !1,
                    objectsCount: 0,
                    setHasSentAnalyticsOnLoaded: () => {},
                });
            var tN = a(39339);
            let tR = y.gK.model('ArtistPickData', { playlist: tN.$, artists: y.gK.array(eK.P) }),
                tk = eE
                    .props({ type: y.gK.literal(ed.t.ARTIST_PICK), data: y.gK.maybe(tR), meta: eS })
                    .named('ArtistPick')
                    .views((e) => ({
                        get isVisible() {
                            if (e.isRejected || (e.isLoaded && !e.data)) return !1;
                            return !0;
                        },
                        get objectsCount() {
                            return +!!e.data;
                        },
                    }));
            var tC = a(78180);
            let tP = y.gK
                    .model('FamiliarYouData', {
                        vibeTrackCount: y.gK.optional(y.gK.number, 0),
                        collectionTrackCount: y.gK.optional(y.gK.number, 0),
                        collectionAlbumCount: y.gK.optional(y.gK.number, 0),
                    })
                    .views((e) => {
                        let t = {
                            get hasTracks() {
                                return e.collectionTrackCount > 0 || e.vibeTrackCount > 0;
                            },
                            get hasFamiliarInfo() {
                                return t.hasTracks || e.collectionAlbumCount > 0;
                            },
                            get tracksCount() {
                                return e.collectionTrackCount + e.vibeTrackCount;
                            },
                            get hasCollectionEntities() {
                                return e.collectionTrackCount > 0 || e.collectionAlbumCount > 0;
                            },
                            get hasVibeEntities() {
                                return e.vibeTrackCount > 0;
                            },
                            href(e) {
                                if (!e) return '';
                                if (t.hasCollectionEntities) {
                                    let { href: t } = (0, eL.u)('/artist/:artistId/familiar', { params: { artistId: e }, query: { tab: tC.J.COLLECTION } });
                                    return t;
                                }
                                if (t.hasVibeEntities) {
                                    let { href: t } = (0, eL.u)('/artist/:artistId/familiar', { params: { artistId: e }, query: { tab: tC.J.VIBE } });
                                    return t;
                                }
                                let { href: a } = (0, eL.u)('/artist/:artistId/familiar', { params: { artistId: e } });
                                return a;
                            },
                        };
                        return t;
                    }),
                tD = eE
                    .props({ type: y.gK.literal(ed.t.FAMILIAR_YOU), data: y.gK.maybe(tP), meta: eS })
                    .named('FamiliarYou')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            if (e.isRejected || (e.isLoaded && !(null == (t = e.data) ? void 0 : t.hasFamiliarInfo))) return !1;
                            return !0;
                        },
                        get objectsCount() {
                            return +!!e.data;
                        },
                    })),
                t_ = (e) => {
                    let t = tA(e);
                    if ((0, e7.Q)(t) && ((e) => !!(e && 'object' == typeof e && 'blocks' in e))(e.data))
                        switch (t.type) {
                            case ed.t.ARTIST_POPULAR_TRACKS_AND_RELEASES:
                                t.data = ((e) => {
                                    var t;
                                    let a =
                                        null == (t = e.blocks)
                                            ? void 0
                                            : t.reduce((e, t) => {
                                                  let a = tA(t);
                                                  return ((tE.is(a) || tS.is(a) || tT.is(a)) && e.push(a), e);
                                              }, []);
                                    return (0, y.wg)({ blocks: a });
                                })(e.data);
                                break;
                            case ed.t.FAMILIAR_YOU_AND_ARTIST_PICK:
                                t.data = ((e) => {
                                    var t;
                                    let a =
                                        null == (t = e.blocks)
                                            ? void 0
                                            : t.reduce((e, t) => {
                                                  let a = tA(t);
                                                  return ((tD.is(a) || tk.is(a)) && e.push(a), e);
                                              }, []);
                                    return (0, y.wg)({ blocks: a });
                                })(e.data);
                        }
                    return t;
                },
                tw = (e) => (0, y.wg)({ meta: { id: e.id, title: e.title }, shouldReloadNotification: !1, blocks: e.blocks.filter((e) => ty(e.type)).map(t_) }),
                tO = (e) => {
                    let t = [],
                        a = null;
                    for (let i of e) (0, tp.x)(i) ? (a = i) : t.push(i);
                    return ((e) => {
                        let { tabData: t, upperBlocks: a } = e,
                            i = { loadingState: A.G.IDLE, isLoading: !0 };
                        return (
                            t && ((i.meta = { selectedTabIndex: t.selectedTabIndex, source: t.source }), (i.tabs = { loadingState: A.G.IDLE, data: t.tabs.map(tw) })),
                            a && (i.upperBlocks = a.filter((e) => ty(e.type)).map(t_)),
                            (0, y.wg)(i)
                        );
                    })({ tabData: null == a ? void 0 : a.data, upperBlocks: t });
                },
                tG = (e) => ({ title: e.title, lineColor: e['line-color'] }),
                tM = (e) => {
                    var t;
                    let a = null == (t = (e || {}).concerts) ? void 0 : t.map((e) => (0, e9.h)(e));
                    return (0, y.wg)({ items: a });
                },
                tU = (e) => ({ uri: e.uri, color: e.color }),
                tF = (e) => {
                    let { bookshelf: t, newEpisodes: a, lastPlayed: i } = e;
                    return (0, y.wg)({
                        bookshelf: { title: t.title, covers: (t.covers || []).map(tU), bookCount: t.bookCount, podcastCount: t.podcastCount },
                        newEpisodes: { title: a.title, covers: (a.covers || []).map(tU), trackCount: a.trackCount },
                        lastPlayed:
                            i &&
                            ((e) => {
                                let {
                                    type: t,
                                    data: { track: a, album: i, playlist: r, durationTotal: l, durationLeft: s },
                                } = e;
                                return (0, y.wg)({
                                    type: t,
                                    data: {
                                        album: t === V._.ALBUM && i ? (0, Q.s)({ album: i }) : void 0,
                                        playlist: t !== V._.ALBUM && r ? (0, ea.b)({ playlist: r }) : void 0,
                                        track: (0, e5.v)(a),
                                        albumDuration: l,
                                        albumDurationLeft: s,
                                    },
                                });
                            })(i),
                    });
                },
                tx = (e) => {
                    var t;
                    let { data: a } = e;
                    return (0, y.wg)({ type: H._.DONATION_ITEM, data: eB({ url: a.tipUrl, artist: a.artist, goal: null == (t = a.goal) ? void 0 : t.title }) });
                },
                tV = (e) => {
                    var t;
                    let a = null == (t = (e || {}).donations) ? void 0 : t.map(tx);
                    return (0, y.wg)({ items: a });
                },
                tB = (e) => {
                    var t;
                    let a = null == (t = (e || {}).items) ? void 0 : t.map((e) => (0, ee.a)({ artist: e.data.artist, trailer: e.data.trailer }));
                    return (0, y.wg)({ items: a });
                },
                tj = (e) => {
                    var t;
                    let a = null == (t = (e || {}).items) ? void 0 : t.map((e) => (0, el.l)(e.wave, e.agent));
                    return (0, y.wg)({ items: a });
                };
            var tW = a(12622);
            let t$ = (e) => {
                    var t;
                    let a = null == (t = (e || {}).items) ? void 0 : t.map(tW.e);
                    return (0, y.wg)({ items: a });
                },
                tq = (e) => {
                    var t;
                    let a =
                        null == (t = (e || {}).inStyleTabs)
                            ? void 0
                            : t.map((e, t) => {
                                  var a;
                                  let i =
                                          null == e
                                              ? void 0
                                              : e.items.map((e) => {
                                                    let { album: t, artists: a, trailer: i } = e;
                                                    return (0, Q.s)({ album: t, artists: a, trailer: i });
                                                }),
                                      r = ((null == e || null == (a = e.cover) ? void 0 : a.uri) && [null == e ? void 0 : e.cover.uri]) || [];
                                  return { tab: { id: t, title: e.title, covers: (0, y.wg)(r) }, data: (0, y.wg)(i) };
                              });
                    return (0, y.wg)({ items: a });
                },
                tX = (e) => {
                    var t;
                    let a = null == (t = (e || {}).items) ? void 0 : t.map(ts);
                    return (0, y.wg)({ items: a });
                },
                tJ = (e) => {
                    let { favorites: t, history: a } = e,
                        i = (0, tl.p)(t.cover),
                        r = t.trackCovers.map(tl.p),
                        l = (0, y.wg)({ title: t.title, cover: i, playlistUuid: t.playlistUuid || void 0, count: t.count, trackCovers: r }),
                        s = a.trackCovers.map(tl.p),
                        n = (0, y.wg)({ title: a.title, trackCovers: s, artists: a.subtitleElements });
                    return (0, y.wg)({ favorites: l, history: n });
                },
                tY = (e) => (0, y.wg)({ id: e.id, title: e.title, weblink: e.action.weblink, covers: e.covers.map(tl.p) }),
                tz = (e) => ({ items: (0, y.wg)(e.items.map((e) => tY(e.data))) });
            var tH = a(99159);
            let tQ = (e) =>
                    (0, y.wg)({
                        items: e.items.map((e) =>
                            ((e) => {
                                var t, a;
                                return (0, y.wg)({
                                    title: e.title,
                                    stationId: e.stationId,
                                    imageUrl: e.imageUrl,
                                    style: {
                                        backgroundColor: null == (t = e.style) ? void 0 : t.backgroundColor,
                                        titleColor: null == (a = e.style) ? void 0 : a.titleColor,
                                    },
                                });
                            })(e),
                        ),
                    }),
                tZ = (e) => {
                    var t;
                    let a =
                        null == (t = (e || {}).newReleases)
                            ? void 0
                            : t.map((e) => {
                                  let { album: t, artists: a, releaseDate: i, cover: r, trailer: l } = e;
                                  return {
                                      album: (0, Q.s)({ album: t, artists: a, trailer: l }),
                                      releaseDate: i,
                                      coverUri: null == r ? void 0 : r.uri,
                                      coverColor: null == r ? void 0 : r.color,
                                  };
                              });
                    return (0, y.wg)({ items: a });
                },
                t0 = (e) => {
                    let t = e.items.map((e) =>
                        e.type === H._.NON_MUSIC_ALBUM_ITEM
                            ? tn({ album: e.data.album, artists: e.data.artists, likesCount: e.data.likesCount, bookmateOptionRequired: e.data.bookmateOptionRequired })
                            : ei({ playlist: e.data.playlist, likesCount: e.data.likesCount, trailer: e.data.trailer }),
                    );
                    return (0, y.wg)({ items: t });
                },
                t1 = (e, t) => {
                    var a;
                    return (0, y.wg)({
                        items: e.tracks.map((e) => (0, e5.v)(e)),
                        playlist: (0, td.j)(e.playlist),
                        coverUri: null == (a = e.cover) ? void 0 : a.uri,
                        withRewindTrailerButton: 'rewind2024' === t,
                    });
                },
                t3 = (e) => ({
                    type: H._.PERSONAL_PLAYLIST_ITEM,
                    data: {
                        playlist: (0, ea.b)({ playlist: e.data.playlist, trailer: e.data.trailer }),
                        playlistType: e.data.playlistType,
                        description: e.data.description,
                    },
                }),
                t2 = (e) => {
                    if (!e || !Array.isArray(e.items)) return (0, y.wg)({});
                    let t = e.items.map(t3);
                    return (0, y.wg)({ items: t });
                },
                t7 = (e) => (0, y.wg)({ reporting: ep(e.reporting), items: e.albumBanners.map((e) => ec(e)) }),
                t4 = (e) => {
                    if (!Array.isArray(null == e ? void 0 : e.promotions)) return (0, y.wg)({});
                    let t =
                        null == e
                            ? void 0
                            : e.promotions.map((e) => {
                                  var t, a, i;
                                  return {
                                      featureId: (e = e || {}).featureId,
                                      title: e.title,
                                      subtitle: e.subtitle,
                                      weblink: null != (a = null == (t = e.action) ? void 0 : t.weblink) ? a : '',
                                      imageUrl: e.imageUrl,
                                      advDisclaimer: null != (i = e.advDisclaimer) ? i : null,
                                  };
                              });
                    return (0, y.wg)({ items: t });
                },
                t9 = (e) => (0, y.wg)({ suggestionsRequestId: e.suggestionsRequestId, items: e.items.map((e) => ({ query: e.query })) }),
                t5 = (e) =>
                    (0, y.wg)({
                        buttonColor: null == e ? void 0 : e.buttonColor,
                        textColor: null == e ? void 0 : e.textColor,
                        bgImageUrl: null == e ? void 0 : e.bgImageUrl,
                        imageUrl: null == e ? void 0 : e.imageUrl,
                        buttonTextColor: null == e ? void 0 : e.buttonTextColor,
                    }),
                t8 = (e) => {
                    var t, a;
                    return (0, y.wg)({
                        title: null == e ? void 0 : e.title,
                        subtitle: null == e ? void 0 : e.subtitle,
                        buttonTitle: null == e ? void 0 : e.buttonTitle,
                        imageUrl: null == e ? void 0 : e.imageUrl,
                        align: null == e ? void 0 : e.align,
                        weblink: null == e || null == (t = e.action) ? void 0 : t.weblink,
                        lightTheme: t5(null == e ? void 0 : e.lightTheme),
                        darkTheme: t5(null == e ? void 0 : e.darkTheme),
                        advDisclaimer: null != (a = null == e ? void 0 : e.advDisclaimer) ? a : null,
                    });
                },
                t6 = (e) => {
                    var t;
                    return null == (t = (e || {}).tabs) ? void 0 : t.map((e) => (0, y.wg)({ id: e.id, title: e.title, subtitle: e.subtitle, covers: e.covers }));
                },
                ae = (e) => {
                    var t;
                    let a =
                        null == (t = (e || {}).waves)
                            ? void 0
                            : t.map((e, t) => {
                                  var a;
                                  return {
                                      tab: { id: t, title: null == e ? void 0 : e.title },
                                      data:
                                          (null == e || null == (a = e.items)
                                              ? void 0
                                              : a.map((e) => {
                                                    let { wave: t, agent: a } = e;
                                                    return (0, el.l)(t, a);
                                                })) || [],
                                  };
                              });
                    return (0, y.wg)({ items: a });
                },
                at = (e) => {
                    var t;
                    let a =
                        null == (t = (e || {}).waves)
                            ? void 0
                            : t.map((e, t) => ({ tab: { id: t, title: null == e ? void 0 : e.title }, data: null == e ? void 0 : e.items.map(tW.e) }));
                    return (0, y.wg)({ items: a });
                },
                aa = (e) => {
                    var t;
                    let a = null == (t = (null == e ? void 0 : e.artists) || []) ? void 0 : t.map((e) => (0, ee.a)({ artist: e }));
                    return (0, y.wg)({ title: e.title, description: e.description, artists: a });
                },
                ai = new Set([ed.t.CONCERTS_PERSONAL, ed.t.ARTIST_CONCERTS, ed.t.VIEWED_CONCERTS]);
            var ar = a(44757),
                al = a(30210);
            let as = eN.named('AlbumPromoData'),
                an = eE
                    .props({ type: y.gK.union(y.gK.literal(ed.t.ALBUM_PROMO), y.gK.literal(ed.t.SIMPLE_ALBUM_PROMO)), data: y.gK.maybe(as), meta: eS })
                    .named('AlbumPromo')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: !!((null == (t = e.data) ? void 0 : t.items) && e.data.items.length > 0),
                                isOutdated: e.isOutdated,
                            });
                        },
                        get objectsCount() {
                            var a, i;
                            return null != (i = null == (a = e.data) ? void 0 : a.items.length) ? i : 0;
                        },
                    }));
            var ao = a(30064);
            let ad = y.gK.model('ArtistConcertsData', { items: y.gK.array(ao.a) }),
                ag = eE
                    .props({ type: y.gK.union(y.gK.literal(ed.t.ARTIST_CONCERTS)), data: y.gK.maybe(ad), meta: eS })
                    .named('ArtistConcerts')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: (null == (t = e.data) ? void 0 : t.items.length) !== 0,
                            });
                        },
                        get objectsCount() {
                            var a, i;
                            return null != (i = null == (a = e.data) ? void 0 : a.items.length) ? i : 0;
                        },
                    })),
                au = y.gK.model('ArtistPopularTracksAndReleasesData', { blocks: y.gK.array(y.gK.union(tE, tS, tT)) }).views((e) => ({
                    get popularTracks() {
                        return e.blocks.find((e) => tE.is(e));
                    },
                    get upcomingRelese() {
                        return e.blocks.find((e) => tT.is(e));
                    },
                    get release() {
                        return e.blocks.find((e) => tS.is(e));
                    },
                })),
                ac = eE
                    .props({ type: y.gK.literal(ed.t.ARTIST_POPULAR_TRACKS_AND_RELEASES), data: y.gK.maybe(au) })
                    .named('ArtistPopularTracksAndReleases')
                    .views((e) => ({
                        get isVisible() {
                            return !0;
                        },
                        get objectsCount() {
                            var t, a;
                            return null != (a = null == (t = e.data) ? void 0 : t.blocks.length) ? a : 0;
                        },
                    })),
                am = y.gK.model('ChartTracksItem', { type: y.gK.literal(H._.TRACK_ITEM), data: $.v }),
                ap = y.gK.model('ChartTracksData', { items: y.gK.array(am), playlist: tN.$ }),
                ay = eE
                    .props({ type: y.gK.literal(ed.t.CHART_TRACKS), data: y.gK.maybe(ap), meta: eS })
                    .named('ChartTracks')
                    .views((e) => ({
                        get isVisible() {
                            var t, a;
                            if (e.isLoading || e.isRejected || e.isNeededToLoad) return !0;
                            return (null == (a = e.data) || null == (t = a.items) ? void 0 : t.length) !== 0;
                        },
                        get objectsCount() {
                            var i, r;
                            let t = null != (r = null == (i = e.data) ? void 0 : i.items.length) ? r : 0;
                            return t < 8 ? t : 8;
                        },
                    }));
            var av = a(88797),
                aE = a(4370),
                ab = a(85587);
            let aS = y.gK
                    .compose(
                        y.gK.model('BaseClip', {
                            clipId: y.gK.number,
                            title: y.gK.maybe(y.gK.string),
                            thumbnail: y.gK.maybe(y.gK.string),
                            previewUrl: y.gK.maybe(y.gK.string),
                            duration: y.gK.maybe(y.gK.number),
                            isAvailable: y.gK.boolean,
                            version: y.gK.maybe(y.gK.string),
                        }),
                        eX.E,
                    )
                    .views((e) => {
                        let t = {
                            get restrictedContentMark() {
                                return (0, av.y)(e.disclaimers);
                            },
                            get isRestrictedByContentSettings() {
                                if (!(0, y._n)(e) || !t.restrictedContentMark) return !1;
                                return (0, v.M)(e).settings.isContentRestrictionActive;
                            },
                            get url() {
                                let { href: t } = (0, eL.u)(aE.Z.video.href, { query: { ids: String(e.clipId) } });
                                return t;
                            },
                            get isLiked() {
                                if (!(0, y._n)(e)) return !1;
                                let { library: t } = (0, v.M)(e);
                                return t.isClipLiked(e.clipId);
                            },
                            get isLegalRejected() {
                                return e.getIsLegalRejected(e.isAvailable);
                            },
                            get isUnsafeLegal() {
                                return e.getIsUnsafeLegal(e.isAvailable);
                            },
                            getDisclaimerEntityRef: (t) => ({ entityType: null != t ? t : ab.n.CLIP, entityId: e.clipId }),
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getKey: (t) => ''.concat(t, '_').concat(e.clipId),
                        toggleLike() {
                            if (!(0, y._n)(e)) return;
                            let { library: t, user: a } = (0, v.M)(e);
                            if (a.isAuthorized) return t.toggleClipLike({ entityId: e.clipId, userId: a.account.data.uid });
                        },
                    })),
                aI = aS.props({ artists: y.gK.array(eK.P) }).views((e) => ({
                    get hasArtists() {
                        return e.artists.length > 0;
                    },
                })),
                aK = y.gK.model('LandingClipItem', { type: y.gK.union(y.gK.literal(H._.CLIP), y.gK.literal(H._.CLIP_ITEM)), data: aI }),
                aL = y.gK.model('ClipsData', { items: y.gK.array(aK), canShowEmptyBlock: y.gK.optional(y.gK.boolean, !1) }).views((e) => ({
                    get isEmptyBlock() {
                        return e.canShowEmptyBlock && 0 === e.items.length;
                    },
                })),
                aT = eE
                    .props({
                        type: y.gK.union(y.gK.literal(ed.t.CLIPS), y.gK.literal(ed.t.ARTIST_CLIPS), y.gK.literal(ed.t.COLLECTION_CLIPS)),
                        data: y.gK.maybe(aL),
                        meta: eS,
                    })
                    .named('Clips')
                    .views((e) => ({
                        get isVisible() {
                            var t, a;
                            let { settings: i } = (0, v.M)(e);
                            if (null == (t = e.data) ? void 0 : t.canShowEmptyBlock) return !0;
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: (null == (a = e.data) ? void 0 : a.items.length) !== 0,
                                isNeededToHide: i.isMobile,
                            });
                        },
                        get objectsCount() {
                            var i, r;
                            return null != (r = null == (i = e.data) ? void 0 : i.items.length) ? r : 0;
                        },
                    })),
                ah = y.gK.model('CollectionAlbumsData', { items: y.gK.array(eI.J), canShowEmptyBlock: y.gK.optional(y.gK.boolean, !1) }).views((e) => ({
                    get isEmptyBlock() {
                        return e.canShowEmptyBlock && 0 === e.items.length;
                    },
                })),
                af = eE
                    .props({ type: y.gK.literal(ed.t.COLLECTION_ALBUMS), data: y.gK.maybe(ah), meta: eS })
                    .named('CollectionAlbums')
                    .views((e) => ({
                        get isVisible() {
                            var t, a, i;
                            if ((null == (t = e.data) ? void 0 : t.canShowEmptyBlock) || e.isLoading || e.isRejected || e.isNeededToLoad) return !0;
                            return (null == (i = e.data) || null == (a = i.items) ? void 0 : a.length) !== 0;
                        },
                        get objectsCount() {
                            var r, l;
                            return null != (l = null == (r = e.data) ? void 0 : r.items.length) ? l : 0;
                        },
                    }));
            var aA = a(1606);
            let aN = y.gK.model('LandingUpcomingAlbumItem', { type: y.gK.literal(H._.PRESAVED_ALBUM_ITEM), data: tK }),
                aR = y.gK.union(eD, aN),
                ak = y.gK
                    .model('CollectionAlbumsPresavesTab', {
                        id: y.gK.string,
                        title: y.gK.string,
                        type: y.gK.enumeration(Object.values(aA.n)),
                        items: y.gK.array(aR),
                        canShowEmptyBlock: y.gK.optional(y.gK.boolean, !1),
                    })
                    .views((e) => ({
                        get isEmptyTab() {
                            return !!(e.canShowEmptyBlock && 0 === e.items.length);
                        },
                    })),
                aC = y.gK.model('CollectionAlbumsPresavesTabs', { tabs: y.gK.array(ak) }).views((e) => ({
                    get isFirstTabEmpty() {
                        var t;
                        return (null == (t = e.tabs[0]) ? void 0 : t.items.length) === 0;
                    },
                    get isSecondTabEmpty() {
                        var a;
                        return (null == (a = e.tabs[1]) ? void 0 : a.items.length) === 0;
                    },
                    get areBothTabsEmpty() {
                        return this.isFirstTabEmpty && this.isSecondTabEmpty;
                    },
                    get activeIndexTab() {
                        if (this.isFirstTabEmpty && !this.isSecondTabEmpty) return 1;
                        return 0;
                    },
                })),
                aP = eE
                    .props({ type: y.gK.literal(ed.t.COLLECTION_ALBUMS_PRESAVES), data: y.gK.maybe(aC), meta: eS })
                    .named('CollectionAlbumsPresaves')
                    .views((e) => ({
                        get isVisible() {
                            return !0;
                        },
                        get objectsCount() {
                            if (e.data) return e.data.tabs.reduce((e, t) => e + t.items.length, 0);
                            return 0;
                        },
                    })),
                aD = y.gK
                    .model('LandingMenuItem', {
                        type: y.gK.literal(H._.MENU_ITEM),
                        data: y.gK.model({ title: y.gK.string, viewAllActionLink: y.gK.maybe(y.gK.maybeNull(y.gK.string)), cover: y.gK.maybe(eT.$) }),
                    })
                    .views((e) => ({
                        get key() {
                            return ''.concat(e.data.title, '_').concat(e.data.viewAllActionLink);
                        },
                    })),
                a_ = y.gK.union(aD, eU),
                aw = y.gK.model('CollectionArtistsAndTopWithItemsArtist', { artist: eK.P, items: y.gK.array(a_) }),
                aO = y.gK.model('CollectionArtistsAndTopWithItemsData', { artists: y.gK.array(aw) }),
                aG = eE
                    .props({ type: y.gK.literal(ed.t.COLLECTION_ARTISTS_AND_TOP_WITH_ITEMS), data: y.gK.maybe(aO), meta: eS })
                    .named('CollectionArtistsAndTopWithItems')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: !!(null == (t = e.data) ? void 0 : t.artists.length),
                            });
                        },
                        get objectsCount() {
                            var a, i;
                            return null != (i = null == (a = e.data) ? void 0 : a.artists.length) ? i : 0;
                        },
                    })),
                aM = y.gK.model('CollectionArtistData', { items: y.gK.array(eK.P), canShowEmptyBlock: y.gK.optional(y.gK.boolean, !1) }).views((e) => ({
                    get isEmptyBlock() {
                        return e.canShowEmptyBlock && 0 === e.items.length;
                    },
                })),
                aU = eE
                    .props({
                        type: y.gK.union(
                            y.gK.literal(ed.t.COLLECTION_ARTISTS),
                            y.gK.literal(ed.t.COLLECTION_ARTISTS_AND_TOP),
                            y.gK.literal(ed.t.PERSONAL_ARTISTS),
                            y.gK.literal(ed.t.NEW_STARS_ARTISTS),
                            y.gK.literal(ed.t.EDITORIAL_ARTISTS),
                            y.gK.literal(ed.t.META_TAG_POPULAR_ARTISTS),
                            y.gK.literal(ed.t.MICRO_GENRE_TOP_ARTISTS),
                            y.gK.literal(ed.t.MICRO_GENRE_ARTISTS),
                            y.gK.literal(ed.t.META_TAG_ARTISTS),
                            y.gK.literal(ed.t.SIMILAR_ARTISTS),
                        ),
                        data: y.gK.maybe(aM),
                        meta: eS,
                    })
                    .named('CollectionArtist')
                    .views((e) => ({
                        get isVisible() {
                            var t, a;
                            if (null == (t = e.data) ? void 0 : t.canShowEmptyBlock) return !0;
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: (null == (a = e.data) ? void 0 : a.items.length) !== 0,
                            });
                        },
                        get objectsCount() {
                            var i, r;
                            return null != (r = null == (i = e.data) ? void 0 : i.items.length) ? r : 0;
                        },
                    })),
                aF = y.gK.model('CollectionPlaylistsData', { items: y.gK.array(ew.I) }),
                ax = eE
                    .props({ type: y.gK.literal(ed.t.COLLECTION_PLAYLISTS_CREATED), data: y.gK.maybe(aF), meta: eS })
                    .named('CollectionCreatedPlaylists')
                    .views((e) => ({
                        get isVisible() {
                            var t, a;
                            if (e.isLoading || e.isRejected || e.isNeededToLoad) return !0;
                            return (null == (a = e.data) || null == (t = a.items) ? void 0 : t.length) !== 0;
                        },
                        get objectsCount() {
                            var i, r;
                            return null != (r = null == (i = e.data) ? void 0 : i.items.length) ? r : 0;
                        },
                    }));
            var aV = a(44349);
            let aB = y.gK.model('CollectionDownloadedTracksData', { items: y.gK.array($.v), rawTracks: y.gK.frozen() }).views((e) => ({
                    get entitiesData() {
                        return e.rawTracks.map((e) => ({ type: aV.R.DownloadedMusic, meta: e }));
                    },
                })),
                aj = eE
                    .props({ type: y.gK.literal(ed.t.COLLECTION_DOWNLOADED_TRACKS), data: y.gK.maybe(aB), meta: eS })
                    .named('CollectionDownloadedTracks')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: (null == (t = e.data) ? void 0 : t.items.length) !== 0,
                            });
                        },
                        get objectsCount() {
                            var a, i;
                            return null != (i = null == (a = e.data) ? void 0 : a.items.length) ? i : 0;
                        },
                    })),
                aW = y.gK.model('LandingNonMusicAlbumItem', { type: y.gK.literal(H._.NON_MUSIC_ALBUM_ITEM), data: eI.J }),
                a$ = y.gK.model('LandingTrackItem', { type: y.gK.literal(H._.TRACK_ITEM), data: $.v }),
                aq = y.gK.union(eO, aW, a$),
                aX = y.gK.model('CollectionKidsData', { items: y.gK.array(aq) }),
                aJ = eE
                    .props({ type: y.gK.literal(ed.t.COLLECTION_KIDS), data: y.gK.maybe(aX), meta: eS })
                    .named('CollectionKids')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: (null == (t = e.data) ? void 0 : t.items.length) !== 0,
                            });
                        },
                        get objectsCount() {
                            var a, i;
                            return null != (i = null == (a = e.data) ? void 0 : a.items.length) ? i : 0;
                        },
                    })),
                aY = y.gK.model('CollectionLikedPlaylistsData', { items: y.gK.array(ew.I) }),
                az = eE
                    .props({ type: y.gK.literal(ed.t.COLLECTION_PLAYLISTS_LIKED), data: y.gK.maybe(aY), meta: eS })
                    .named('CollectionLikedPlaylists')
                    .views((e) => ({
                        get isVisible() {
                            var t, a;
                            if (e.isLoading || e.isRejected || e.isNeededToLoad) return !0;
                            return (null == (a = e.data) || null == (t = a.items) ? void 0 : t.length) !== 0;
                        },
                        get objectsCount() {
                            var i, r;
                            return null != (r = null == (i = e.data) ? void 0 : i.items.length) ? r : 0;
                        },
                    }));
            var aH = a(83464);
            let aQ = y.gK
                    .model('CollectionPlaylistsTab', {
                        id: y.gK.string,
                        title: y.gK.string,
                        type: y.gK.enumeration(Object.values(aH.l)),
                        items: y.gK.array(ew.I),
                        canShowEmptyBlock: y.gK.optional(y.gK.boolean, !1),
                    })
                    .views((e) => ({
                        get isEmptyTab() {
                            return !!(e.canShowEmptyBlock && 0 === e.items.length);
                        },
                    })),
                aZ = y.gK.model('CollectionPlaylistsTabs', { tabs: y.gK.array(aQ) }).views((e) => ({
                    get isFirstTabEmpty() {
                        var t;
                        return (null == (t = e.tabs[0]) ? void 0 : t.items.length) === 0;
                    },
                    get isSecondTabEmpty() {
                        var a;
                        return (null == (a = e.tabs[1]) ? void 0 : a.items.length) === 0;
                    },
                    get areBothTabsEmpty() {
                        return this.isFirstTabEmpty && this.isSecondTabEmpty;
                    },
                    get activeIndexTab() {
                        if (this.isFirstTabEmpty && !this.isSecondTabEmpty) return 1;
                        return 0;
                    },
                })),
                a0 = eE
                    .props({ type: y.gK.literal(ed.t.COLLECTION_PLAYLISTS_LIKED_AND_CREATED), data: y.gK.maybe(aZ), meta: eS })
                    .named('CollectionPlaylists')
                    .views((e) => ({
                        get isVisible() {
                            return !0;
                        },
                        get objectsCount() {
                            if (e.data) return e.data.tabs.reduce((e, t) => e + t.items.length, 0);
                            return 0;
                        },
                    }));
            var a1 = a(62390);
            let a3 = y.gK
                    .model('ArtistTop', { artist: eK.P, listenTimeSeconds: y.gK.number, top: y.gK.maybe(a1.I) })
                    .views((e) => ({
                        get isAvailableForPlaying() {
                            if (void 0 === e.artist.counts) return !0;
                            return e.artist.counts.tracks > 0;
                        },
                    }))
                    .actions((e) => ({ getKey: (t) => ''.concat(t, '_').concat(e.artist.id) })),
                a2 = y.gK.model('CollectionTopArtistsData', { items: y.gK.array(a3) }),
                a7 = eE
                    .props({ type: y.gK.literal(ed.t.COLLECTION_TOP_ARTISTS), data: y.gK.maybe(a2), meta: eS })
                    .named('CollectionTopArtists')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: (null == (t = e.data) ? void 0 : t.items.length) !== 0,
                            });
                        },
                        get objectsCount() {
                            var a, i;
                            return null != (i = null == (a = e.data) ? void 0 : a.items.length) ? i : 0;
                        },
                    })),
                a4 = y.gK.model('CollectionVibeAgentDataModel', { vibe: eM.G }),
                a9 = eE
                    .props({ type: y.gK.literal(ed.t.COLLECTION_WAVE_AGENT), data: y.gK.maybe(a4), meta: eS })
                    .named('CollectionVibeAgent')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            if (e.isLoading || e.isRejected || e.isNeededToLoad) return !0;
                            return null == (t = e.data) ? void 0 : t.vibe;
                        },
                        get objectsCount() {
                            var a;
                            return +(null != (a = e.data) && !!a.vibe);
                        },
                    }));
            var a5 = a(10995);
            let a8 = y.gK.model('CollectionVibeRoomsData', { items: y.gK.array(a5.b) }),
                a6 = eE
                    .props({ type: y.gK.literal(ed.t.COLLECTION_WAVE_ROOMS), data: y.gK.maybe(a8), meta: eS })
                    .named('CollectionVibeRooms')
                    .views((e) => ({
                        get isVisible() {
                            let {
                                collection: { vibeRooms: t },
                            } = (0, v.M)(e);
                            if (!t.isEnabled) return !1;
                            return !0;
                        },
                        get objectsCount() {
                            var t, a;
                            return null != (a = null == (t = e.data) ? void 0 : t.items.length) ? a : 0;
                        },
                    })),
                ie = y.gK.union(
                    y.gK.model('CollectionVibesLikedItem', { type: y.gK.literal(tc.H.LIKED_WAVE), vibe: eM.G }),
                    y.gK.model('CollectionVibesRoomItem', { type: y.gK.literal(tc.H.WAVE_ROOM), roomId: y.gK.string }),
                ),
                it = y.gK.model('CollectionVibesTab', { id: y.gK.string, title: y.gK.string, type: y.gK.enumeration(Object.values(ar.A)), items: y.gK.array(ie) }),
                ia = y.gK
                    .model('CollectionVibesData', { tabs: y.gK.array(it), rooms: y.gK.map(a5.b), exitedRoomIds: y.gK.array(y.gK.string) })
                    .views((e) => {
                        let t = {
                            getTabItems(t) {
                                var a;
                                let i = e.tabs.find((e) => e.id === t);
                                return null !=
                                    (a =
                                        null == i
                                            ? void 0
                                            : i.items.flatMap((t) => {
                                                  if (t.type === tc.H.WAVE_ROOM) {
                                                      let a = e.rooms.get(t.roomId);
                                                      return !a || e.exitedRoomIds.includes(t.roomId) ? [] : [{ type: t.type, room: a }];
                                                  }
                                                  return [t];
                                              }))
                                    ? a
                                    : [];
                            },
                            get isEmpty() {
                                return e.tabs.every((e) => 0 === t.getTabItems(e.id).length);
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        removeRoom(t) {
                            e.exitedRoomIds.includes(t) || e.exitedRoomIds.push(t);
                        },
                    })),
                ii = eE
                    .props({ type: y.gK.literal(ed.t.COLLECTION_WAVES), data: y.gK.maybe(ia), meta: eS })
                    .named('CollectionVibes')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: !!(null == (t = e.data) ? void 0 : t.tabs.length),
                            });
                        },
                        get objectsCount() {
                            var a, i, r;
                            return null != (r = null == (i = e.data) || null == (a = i.tabs[0]) ? void 0 : a.items.length) ? r : 0;
                        },
                    })),
                ir = y.gK.model('MapUrl', { imageUrl: y.gK.string, url: y.gK.string }),
                il = y.gK.model('MetroStation', { title: y.gK.string, lineColor: y.gK.string }),
                is = y.gK
                    .model('BaseMap', {
                        place: y.gK.string,
                        city: y.gK.string,
                        address: y.gK.string,
                        metroStations: y.gK.maybeNull(y.gK.array(il)),
                        map: y.gK.maybeNull(ir),
                    })
                    .views((e) => ({
                        get groupedMetroStations() {
                            if (!e.metroStations) return [];
                            let t = new Map();
                            return (
                                e.metroStations.forEach((e) => {
                                    let a = t.get(e.title);
                                    (a || ((a = new Set()), t.set(e.title, a)), a.add(e.lineColor));
                                }),
                                Array.from(t.entries()).map((e) => {
                                    let [t, a] = e;
                                    return { title: t, colors: Array.from(a) };
                                })
                            );
                        },
                    })),
                io = eE
                    .props({ type: y.gK.literal(ed.t.CONCERT_PLACE), data: y.gK.maybe(is), meta: eS })
                    .named('ConcertPlace')
                    .views((e) => ({
                        get isVisible() {
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: void 0 !== e.data,
                            });
                        },
                        get objectsCount() {
                            return +(null !== e.data);
                        },
                    })),
                id = y.gK.model('ConcertsData', { items: y.gK.array(ao.a) }),
                ig = eE
                    .props({
                        type: y.gK.union(
                            y.gK.literal(ed.t.CONCERTS_TOP),
                            y.gK.literal(ed.t.CONCERTS_PERSONAL),
                            y.gK.literal(ed.t.EDITORIAL_CONCERTS),
                            y.gK.literal(ed.t.VIEWED_CONCERTS),
                        ),
                        data: y.gK.maybe(id),
                        meta: eS,
                    })
                    .named('Concerts')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: (null == (t = e.data) ? void 0 : t.items.length) !== 0,
                            });
                        },
                        get objectsCount() {
                            var a, i;
                            return null != (i = null == (a = e.data) ? void 0 : a.items.length) ? i : 0;
                        },
                    })),
                iu = y.gK
                    .model('ContinueListenTrackData', {
                        album: y.gK.maybe(eI.J),
                        playlist: y.gK.maybe(tN.$),
                        track: $.v,
                        trackLoadingState: y.gK.optional(y.gK.enumeration(Object.values(A.G)), A.G.IDLE),
                        playlistLoadingState: y.gK.optional(y.gK.enumeration(Object.values(A.G)), A.G.IDLE),
                        albumDuration: y.gK.maybe(y.gK.number),
                        albumDurationLeft: y.gK.maybe(y.gK.number),
                    })
                    .views((e) => ({
                        get isNeededToLoad() {
                            return e.trackLoadingState === A.G.IDLE;
                        },
                        get isLoading() {
                            return e.trackLoadingState === A.G.PENDING || e.playlistLoadingState === A.G.PENDING;
                        },
                        get isRejected() {
                            return e.trackLoadingState === A.G.REJECT || e.playlistLoadingState === A.G.REJECT;
                        },
                    }))
                    .actions((e) => ({
                        getTrackMeta: (0, y.L3)(function* () {
                            let { tracksResource: t, modelActionsLogger: a } = (0, y._$)(e),
                                { continueListen: i } = (0, v.M)(e);
                            if (i.track && 'number' == typeof i.track.durationMs) {
                                e.trackLoadingState = A.G.RESOLVE;
                                return;
                            }
                            e.trackLoadingState = A.G.PENDING;
                            try {
                                var r;
                                let a = (0, F.V)(e.track.id, null == (r = e.album) ? void 0 : r.id),
                                    [i] = yield t.getTracksMeta({ trackIds: [a], withProgress: !0 });
                                if (((e.trackLoadingState = A.G.RESOLVE), i)) return (0, e5.v)(i);
                            } catch (t) {
                                (a.error(t), (e.trackLoadingState = A.G.REJECT));
                            }
                        }),
                        getPlaylistMeta: (0, y.L3)(function* () {
                            let { usersResource: t, modelActionsLogger: a } = (0, y._$)(e),
                                { continueListen: i } = (0, v.M)(e);
                            if ((i.track && 'number' == typeof i.trackIndex) || !e.playlist) {
                                e.playlistLoadingState = A.G.RESOLVE;
                                return;
                            }
                            e.playlistLoadingState = A.G.PENDING;
                            try {
                                let { tracks: a } = yield t.getPlaylistWithTracksIds({ userId: String(e.playlist.uid), playlistKind: e.playlist.kind, resumeStream: !1 }),
                                    i = a.findIndex((t) => String(t.id) === e.track.id);
                                if (((e.playlistLoadingState = A.G.RESOLVE), e.track.durationMs && -1 !== i)) return i;
                            } catch (t) {
                                (a.error(t), (e.playlistLoadingState = A.G.REJECT));
                            }
                        }),
                    })),
                ic = y.gK.model('ContinueListenTrack', { type: y.gK.string, data: iu }),
                im = y.gK.model('ContinueListenBaseItem', { uri: y.gK.string, color: y.gK.maybe(y.gK.string) }),
                ip = y.gK.model('ContinueListenBaseItem', {
                    title: y.gK.string,
                    covers: y.gK.array(im),
                    bookCount: y.gK.maybe(y.gK.number),
                    podcastCount: y.gK.maybe(y.gK.number),
                    trackCount: y.gK.maybe(y.gK.number),
                }),
                iy = y.gK.model('ContinueListenData', { lastPlayed: y.gK.maybe(ic), bookshelf: ip, newEpisodes: ip }),
                iv = eE
                    .props({ type: y.gK.literal(ed.t.CONTINUE_LISTEN), data: y.gK.maybe(iy), meta: eS })
                    .named('ContinueListen')
                    .views((e) => ({
                        get isVisible() {
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: !!e.data,
                            });
                        },
                        get objectsCount() {
                            return Object.keys(e.data || {}).length;
                        },
                    })),
                iE = y.gK.model('BaseOverview', {
                    title: y.gK.maybe(y.gK.string),
                    message: y.gK.maybe(y.gK.string),
                    isExpandable: y.gK.optional(y.gK.boolean, !0),
                    visibleLinesCount: y.gK.optional(y.gK.number, 3),
                }),
                ib = iE.named('LandingBlockOverviewMeta').props({ showPolicy: y.gK.maybe(y.gK.string), viewAllActionLink: y.gK.maybeNull(y.gK.string) }),
                iS = eE
                    .props({ type: y.gK.literal(ed.t.DISLIKES), data: y.gK.undefined, meta: ib })
                    .named('Dislikes')
                    .views(() => ({
                        get isVisible() {
                            return !0;
                        },
                        get objectsCount() {
                            return 0;
                        },
                    })),
                iI = y.gK.model('LandingDonationItem', { type: y.gK.literal(H._.DONATION_ITEM), data: eY }),
                iK = y.gK.model('DonationsData', { items: y.gK.array(iI) }),
                iL = eE
                    .props({ type: y.gK.literal(ed.t.DONATIONS), data: y.gK.maybe(iK), meta: eS })
                    .named('Donations')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: (null == (t = e.data) ? void 0 : t.items.length) !== 0,
                            });
                        },
                        get objectsCount() {
                            var a, i;
                            return null != (i = null == (a = e.data) ? void 0 : a.items.length) ? i : 0;
                        },
                    })),
                iT = y.gK.model('EditorialVibesDataModel', { items: y.gK.array(eM.G) }),
                ih = eE
                    .props({
                        type: y.gK.union(
                            y.gK.literal(ed.t.EDITORIAL_WAVES),
                            y.gK.literal(ed.t.META_TAG_WAVE),
                            y.gK.literal(ed.t.MICRO_GENRE_WAVE),
                            y.gK.literal(ed.t.MICRO_GENRE_SIMILAR_WAVE),
                            y.gK.literal(ed.t.META_TAG_SIMILAR_WAVE),
                            y.gK.literal(ed.t.EDITORIAL_WAVES_AGENT),
                            y.gK.literal(ed.t.META_TAG_WAVE_AGENT),
                            y.gK.literal(ed.t.MICRO_GENRE_WAVE_AGENT),
                            y.gK.literal(ed.t.MICRO_GENRE_SIMILAR_WAVE_AGENT),
                            y.gK.literal(ed.t.META_TAG_SIMILAR_WAVE_AGENT),
                        ),
                        data: y.gK.maybe(iT),
                        meta: eS,
                    })
                    .named('EditorialVibes')
                    .views((e) => ({
                        get isVisible() {
                            var t, a;
                            if (e.isLoading || e.isRejected || e.isNeededToLoad) return !0;
                            return (null == (a = e.data) || null == (t = a.items) ? void 0 : t.length) !== 0;
                        },
                        get objectsCount() {
                            var i, r;
                            return null != (r = null == (i = e.data) ? void 0 : i.items.length) ? r : 0;
                        },
                    })),
                iA = y.gK.model('FamiliarYouAndArtistPickData', { blocks: y.gK.array(y.gK.union(tD, tk)) }).views((e) => ({
                    get familiarYou() {
                        return e.blocks.find((e) => tD.is(e));
                    },
                    get artistPick() {
                        return e.blocks.find((e) => tk.is(e));
                    },
                })),
                iN = eE
                    .props({ type: y.gK.literal(ed.t.FAMILIAR_YOU_AND_ARTIST_PICK), data: y.gK.maybe(iA) })
                    .named('FamiliarYouAndArtistPick')
                    .views((e) => ({
                        get isVisible() {
                            var t, a, i, r, l, s;
                            if ((null == (t = e.data) ? void 0 : t.familiarYou) || (null == (a = e.data) ? void 0 : a.artistPick))
                                return !!(
                                    (null == (r = e.data) || null == (i = r.familiarYou) ? void 0 : i.isVisible) ||
                                    (null == (s = e.data) || null == (l = s.artistPick) ? void 0 : l.isVisible)
                                );
                            return !1;
                        },
                        get objectsCount() {
                            var n, o;
                            return null != (o = null == (n = e.data) ? void 0 : n.blocks.length) ? o : 0;
                        },
                    })),
                iR = y.gK.model('InStyleDataItemTab', { id: y.gK.number, title: y.gK.string, covers: y.gK.array(y.gK.string) }),
                ik = y.gK.model('InStyleDataItem', { tab: iR, data: y.gK.array(eI.J) }),
                iC = y.gK.model('InStyleData', { items: y.gK.array(ik) }),
                iP = eE
                    .props({ type: y.gK.literal(ed.t.IN_STYLE), data: y.gK.maybe(iC), meta: eS })
                    .named('InStyle')
                    .views((e) => ({
                        get isVisible() {
                            var t, a, i;
                            let r = (null == (t = e.data) ? void 0 : t.items.length) === 0,
                                l = null == (i = e.data) || null == (a = i.items) ? void 0 : a.every((e) => !(null == e ? void 0 : e.data));
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: !r || !l,
                            });
                        },
                        get objectsCount() {
                            var r, l;
                            return null != (l = null == (r = e.data) ? void 0 : r.items.length) ? l : 0;
                        },
                    })),
                iD = y.gK.model('ItemListData', { items: y.gK.array(aD) }),
                i_ = eE
                    .props({ type: y.gK.literal(ed.t.ITEM_LIST), data: y.gK.maybe(iD), meta: eS })
                    .named('ItemList')
                    .views((e) => ({
                        get isVisible() {
                            var t, a;
                            if (e.isLoading || e.isRejected || e.isNeededToLoad) return !0;
                            return (null == (a = e.data) || null == (t = a.items) ? void 0 : t.length) !== 0;
                        },
                        get objectsCount() {
                            var i, r;
                            return null != (r = null == (i = e.data) ? void 0 : i.items.length) ? r : 0;
                        },
                    })),
                iw = y.gK
                    .model('LikesData', { title: y.gK.string, cover: eT.$, playlistUuid: y.gK.maybe(y.gK.string), trackCovers: y.gK.array(eT.$), count: y.gK.number })
                    .views((e) => ({
                        get id() {
                            return e.playlistUuid;
                        },
                        get url() {
                            let { href: t } = (0, eL.u)('/playlists/:playlistUuid', { params: { playlistUuid: e.playlistUuid } });
                            return t;
                        },
                    })),
                iO = y.gK.model('HistoryData', { title: y.gK.string, trackCovers: y.gK.array(eT.$), artists: y.gK.array(y.gK.string) }).views(() => ({
                    get id() {
                        return 'music-history';
                    },
                    get url() {
                        let { href: e } = (0, eL.u)('/music-history');
                        return e;
                    },
                })),
                iG = y.gK.model('LikesAndHistoryData', { favorites: iw, history: iO }),
                iM = eE
                    .props({ type: y.gK.literal(ed.t.LIKES_AND_HISTORY), data: y.gK.maybe(iG), meta: eS })
                    .named('LikesAndCount')
                    .views((e) => ({
                        get isVisible() {
                            var t, a;
                            if (e.isLoading || e.isRejected || e.isNeededToLoad) return !0;
                            return !!((null == (t = e.data) ? void 0 : t.favorites) && (null == (a = e.data) ? void 0 : a.history));
                        },
                        get objectsCount() {
                            return 2;
                        },
                    })),
                iU = y.gK.model('MixesGridMixCardItem', {
                    id: y.gK.string,
                    title: y.gK.string,
                    weblink: y.gK.maybeNull(y.gK.string),
                    covers: y.gK.maybeNull(y.gK.array(eT.$)),
                }),
                iF = y.gK.model('MixesGridData', { items: y.gK.array(iU) }),
                ix = eE
                    .props({ type: y.gK.union(y.gK.literal(ed.t.MIXES_GRID), y.gK.literal(ed.t.MIXES_MUSIC)), data: y.gK.maybe(iF), meta: eS })
                    .named('MixesGrid')
                    .views((e) => ({
                        get isVisible() {
                            var t, a;
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNotEmpty: (null == (a = e.data) || null == (t = a.items) ? void 0 : t.length) !== 0,
                                isLoaded: e.isLoaded,
                                isLoading: e.isLoading,
                                isRejected: e.isRejected,
                                isNeededToLoad: e.isNeededToLoad,
                            });
                        },
                        get objectsCount() {
                            var i, r;
                            return null != (r = null == (i = e.data) ? void 0 : i.items.length) ? r : 0;
                        },
                    }));
            var iV = a(21127);
            let iB = y.gK.model('MixesData', { items: y.gK.array(iV.f) }),
                ij = eE
                    .props({ type: y.gK.literal(ed.t.MIXES), data: y.gK.maybe(iB), meta: eS })
                    .named('Mixes')
                    .views((e) => ({
                        get isVisible() {
                            var t, a;
                            if (e.isLoading || e.isRejected || e.isNeededToLoad) return !0;
                            return (null == (a = e.data) || null == (t = a.items) ? void 0 : t.length) !== 0;
                        },
                        get objectsCount() {
                            var i, r;
                            return null != (r = null == (i = e.data) ? void 0 : i.items.length) ? r : 0;
                        },
                    })),
                iW = y.gK.model('NeuromusicItem', {
                    title: y.gK.string,
                    stationId: y.gK.string,
                    imageUrl: y.gK.maybe(y.gK.string),
                    style: y.gK.maybe(y.gK.model({ backgroundColor: y.gK.maybe(y.gK.string), titleColor: y.gK.maybe(y.gK.string) })),
                }),
                i$ = y.gK.model('NeuromusicData', { items: y.gK.array(iW) }),
                iq = eE
                    .props({ type: y.gK.literal(ed.t.NEUROMUSIC), data: y.gK.maybe(i$), meta: eS })
                    .named('Neuromusic')
                    .views((e) => ({
                        get isVisible() {
                            var t, a;
                            if (e.isLoading || e.isRejected || e.isNeededToLoad) return !0;
                            return (null == (a = e.data) || null == (t = a.items) ? void 0 : t.length) !== 0;
                        },
                        get objectsCount() {
                            var i, r;
                            return null != (r = null == (i = e.data) ? void 0 : i.items.length) ? r : 0;
                        },
                    }));
            var iX = a(8655);
            let iJ = [
                    'avatars.mds.yandex.net/get-music-misc/30221/img.68678806f4c3467d82bab43b/%%',
                    'avatars.mds.yandex.net/get-music-misc/34161/img.68678811e40cd01bff989e50/%%',
                    'avatars.mds.yandex.net/get-music-misc/30221/img.6867881aea3b324d5df9692f/%%',
                ],
                iY = [
                    'avatars.mds.yandex.net/get-music-misc/2419084/img.686688add03ee35062c02822/%%',
                    'avatars.mds.yandex.net/get-music-misc/28592/img.6867878964ece217d515ffda/%%',
                    'avatars.mds.yandex.net/get-music-misc/30221/img.686787926dccf85a8a06c771/%%',
                ],
                iz = y.gK
                    .model('NewReleasesDataItem', {
                        album: eI.J,
                        releaseDate: y.gK.maybe(y.gK.string),
                        coverUri: y.gK.maybe(y.gK.string),
                        coverColor: y.gK.maybe(y.gK.string),
                    })
                    .views((e) => ({
                        coverUriWithPlaceholder: (t) =>
                            (function (e) {
                                let { coverUri: t, artistId: a, theme: i } = e;
                                if (!(null == t ? void 0 : t.includes('2419084/img.6568f242071da73cabc5846c'))) return t;
                                let r = (Number(a) || 0) % 3;
                                return i === iX.S.Light ? iJ[r] : iY[r];
                            })({ coverUri: e.coverUri, artistId: e.album.artistId, theme: t }),
                    })),
                iH = y.gK.model('NewReleasesData', { items: y.gK.array(iz) }),
                iQ = eE
                    .props({ type: y.gK.union(y.gK.literal(ed.t.NEW_RELEASES), y.gK.literal(ed.t.EDITORIAL_NEW_RELEASES)), data: y.gK.maybe(iH), meta: eS })
                    .named('NewReleases')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: (null == (t = e.data) ? void 0 : t.items.length) !== 0,
                            });
                        },
                        get objectsCount() {
                            var a, i;
                            return null != (i = null == (a = e.data) ? void 0 : a.items.length) ? i : 0;
                        },
                    })),
                iZ = y.gK.model('NonMusicChartAlbumData', { items: y.gK.array(eI.J) }),
                i0 = eE
                    .props({ type: y.gK.union(y.gK.literal(ed.t.CHART_ALBUMS), y.gK.literal(ed.t.PODCASTS_CHART_ALBUMS)), data: y.gK.maybe(iZ), meta: eS })
                    .named('NonMusicChartAlbum')
                    .views((e) => ({
                        get isVisible() {
                            var t, a;
                            if (e.isLoading || e.isRejected || e.isNeededToLoad) return !0;
                            return (null == (a = e.data) || null == (t = a.items) ? void 0 : t.length) !== 0;
                        },
                        get objectsCount() {
                            var i, r;
                            return null != (r = null == (i = e.data) ? void 0 : i.items.length) ? r : 0;
                        },
                    })),
                i1 = y.gK.model('NonMusicEditorialCompilationData', { items: y.gK.array(y.gK.union(aW, eO)) }),
                i3 = eE
                    .props({
                        type: y.gK.union(y.gK.literal(ed.t.NON_MUSIC_EDITORIAL_COMPILATION), y.gK.literal(ed.t.NON_MUSIC_CATEGORY)),
                        data: y.gK.maybe(i1),
                        meta: eS,
                    })
                    .named('NonMusicEditorialCompilation')
                    .views((e) => ({
                        get isVisible() {
                            var t, a;
                            if (e.isLoading || e.isRejected || e.isNeededToLoad) return !0;
                            return (null == (a = e.data) || null == (t = a.items) ? void 0 : t.length) !== 0;
                        },
                        get objectsCount() {
                            var i, r;
                            return null != (r = null == (i = e.data) ? void 0 : i.items.length) ? r : 0;
                        },
                    })),
                i2 = eE
                    .props({ type: y.gK.literal(ed.t.OVERVIEW), data: y.gK.undefined, meta: ib })
                    .named('Overview')
                    .views((e) => ({
                        get isVisible() {
                            return !!e.meta.message;
                        },
                        get objectsCount() {
                            return 1;
                        },
                    })),
                i7 = y.gK.model('LandingPersonalPlaylistItem', { playlist: ew.I, playlistType: y.gK.string, description: y.gK.maybe(y.gK.string) }),
                i4 = y.gK.model('LandingPersonalPlaylistItem', { type: y.gK.literal(H._.PERSONAL_PLAYLIST_ITEM), data: i7 }),
                i9 = y.gK.model('PersonalPlaylistsData', { items: y.gK.array(i4) }),
                i5 = eE
                    .props({ type: y.gK.union(y.gK.literal(ed.t.PERSONAL_PLAYLISTS), y.gK.literal(ed.t.REWIND_PLAYLISTS)), data: y.gK.maybe(i9), meta: eS })
                    .named('PersonalPlaylists')
                    .views((e) => ({
                        get isVisible() {
                            var t, a;
                            if (e.isLoading || e.isRejected || e.isNeededToLoad) return !0;
                            return (null == (a = e.data) || null == (t = a.items) ? void 0 : t.length) !== 0;
                        },
                        get objectsCount() {
                            var i, r;
                            return null != (r = null == (i = e.data) ? void 0 : i.items.length) ? r : 0;
                        },
                    }));
            var i8 = a(37862),
                i6 = a(99007);
            let re = (e) => {
                    var t;
                    let a = (null == (t = e.tracks) ? void 0 : t.length) ? e.tracks.map((e) => ({ id: e })) : [];
                    return { id: e.id, name: e.name, tracks: (0, y.wg)(a) };
                },
                rt = y.gK.model('PlaylistFiltersTrack', { id: y.gK.union(y.gK.string, y.gK.number) }),
                ra = y.gK.model('PlaylistFiltersItem', { id: y.gK.string, name: y.gK.string, tracks: y.gK.array(rt) }),
                ri = y.gK.model('LandingBlockClientMeta', {
                    title: y.gK.maybe(y.gK.string),
                    description: y.gK.maybe(y.gK.string),
                    viewAllActionLink: y.gK.maybeNull(y.gK.string),
                    showPolicy: y.gK.maybe(y.gK.string),
                    coverUri: y.gK.maybe(y.gK.string),
                });
            var rr = a(49407);
            let rl = y.gK
                    .model('PlaylistWithTracksDataBase', {
                        totalItemsCount: y.gK.maybe(y.gK.number),
                        items: y.gK.array($.v),
                        playlist: tN.$,
                        coverUri: y.gK.maybe(y.gK.string),
                        canShowEmptyBlock: y.gK.maybe(y.gK.boolean),
                        withRewindTrailerButton: y.gK.maybe(y.gK.boolean),
                    })
                    .views((e) => ({
                        getCoverUri(t) {
                            switch (t) {
                                case rr.z.DEFAULT:
                                    return e.playlist.coverUri;
                                case rr.z.CUSTOM:
                                    return e.coverUri;
                                default:
                                    var a;
                                    return null != (a = e.coverUri) ? a : e.playlist.coverUri;
                            }
                        },
                    })),
                rs = y.gK
                    .compose(
                        y.gK.model('PlaylistWithTracksAndFiltersFilters', { items: y.gK.maybeNull(y.gK.array(ra)), activeFilter: y.gK.maybe(y.gK.string) }),
                        q.X,
                        b.p,
                    )
                    .views((e) => ({
                        get isShimmerVisible() {
                            return e.isRejected || e.isLoading;
                        },
                        get activeFilterIndex() {
                            var t;
                            let a = null == (t = e.items) ? void 0 : t.findIndex((t) => t.id === e.activeFilter);
                            return void 0 !== a && a > -1 ? a : 0;
                        },
                    }))
                    .actions((e) => ({
                        setActiveFilter(t) {
                            t !== i8.Q.ALL ? (e.activeFilter = t) : (e.activeFilter = void 0);
                        },
                    })),
                rn = y.gK
                    .compose(
                        rl.props({
                            likedTrackIds: y.gK.optional(y.gK.array(y.gK.string), () => []),
                            trackDetailsMap: y.gK.optional(y.gK.map($.v), {}),
                            tracksLoading: y.gK.optional(q.X, () => ({ loadingState: A.G.IDLE })),
                            playlistLoading: y.gK.optional(q.X, () => ({ loadingState: A.G.IDLE })),
                            filters: y.gK.optional(rs, () => ({ loadingState: A.G.IDLE })),
                        }),
                        b.p,
                    )
                    .named('PlaylistWithTracksAndFiltersData')
                    .views((e) => ({
                        get shouldShowEmptyPlaylist() {
                            return 0 === e.items.length && !e.tracksLoading.isLoading && !!e.canShowEmptyBlock;
                        },
                        get shouldLoadTracksMeta() {
                            return e.likedTrackIds.length > 0 && e.tracksLoading.isNeededToLoad;
                        },
                        get shouldLoadFilters() {
                            return e.likedTrackIds.length > 0 && e.filters.isNeededToLoad;
                        },
                        get visibleTrackIds() {
                            if (e.filters.activeFilter) {
                                var t;
                                let a = null == (t = e.filters.items) ? void 0 : t.find((t) => t.id === e.filters.activeFilter);
                                if (a) return a.tracks.slice(0, 8).map((e) => String(e.id));
                            }
                            return e.likedTrackIds.slice(0, 8);
                        },
                        get isLoading() {
                            return e.playlistLoading.isLoading || e.tracksLoading.isLoading;
                        },
                        get isRejected() {
                            return e.playlistLoading.isRejected || e.tracksLoading.isRejected;
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            getPlaylist: (0, y.L3)(function* () {
                                let { modelActionsLogger: a, usersResource: i, playlistResource: r } = (0, y._$)(e),
                                    { user: l } = (0, v.M)(e),
                                    s = l.account.data.uid;
                                if ((0, y._n)(e) && s) {
                                    e.playlistLoading.loadingState = A.G.PENDING;
                                    try {
                                        let a = yield i.getPlaylistWithTracksIds({
                                                userId: String(s),
                                                playlistKind: i6.j.LIKE,
                                                resumeStream: !1,
                                                trackMetaType: 'music',
                                            }),
                                            l = yield r.getPlaylist({ playlistUuid: a.playlistUuid, resumeStream: !1, richTracks: !1 });
                                        ((e.likedTrackIds = (0, y.wg)(l.tracks.map((e) => String(e.id)))),
                                            (e.totalItemsCount = e.likedTrackIds.length),
                                            0 === e.totalItemsCount && (e.canShowEmptyBlock = !0),
                                            (e.playlist = (0, td.j)(l)),
                                            (e.playlistLoading.loadingState = A.G.RESOLVE),
                                            yield Promise.allSettled([t.getTracksMeta(), t.getFilters()]));
                                    } catch (t) {
                                        (a.error(t), (e.playlistLoading.loadingState = A.G.REJECT));
                                    }
                                }
                            }),
                            updateItemsFromCache() {
                                let a = [];
                                (e.visibleTrackIds.forEach((t) => {
                                    let i = e.trackDetailsMap.get(t);
                                    i && a.push(i);
                                }),
                                    t.setItems(a));
                            },
                            getTracksMeta: (0, y.L3)(function* () {
                                if (!(0, y._n)(e)) return;
                                let { tracksResource: a, modelActionsLogger: i } = (0, y._$)(e);
                                e.tracksLoading.loadingState = A.G.PENDING;
                                let r = e.visibleTrackIds.filter((t) => !e.trackDetailsMap.has(t));
                                if (!r.length) {
                                    (t.updateItemsFromCache(), (e.tracksLoading.loadingState = A.G.RESOLVE));
                                    return;
                                }
                                try {
                                    ((yield a.getTracksMeta({ trackIds: r })).forEach((t) => {
                                        let a = (0, e5.v)(t);
                                        e.trackDetailsMap.set(String(t.id), a);
                                    }),
                                        t.updateItemsFromCache(),
                                        (e.tracksLoading.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (i.error(t), (e.tracksLoading.loadingState = A.G.REJECT));
                                }
                            }),
                            getFilters: (0, y.L3)(function* () {
                                if (!(0, y._n)(e)) return;
                                let { filtersResource: t, modelActionsLogger: a } = (0, y._$)(e);
                                try {
                                    e.filters.loadingState = A.G.PENDING;
                                    let a = yield t.getTracksFilters({ trackIds: e.likedTrackIds }),
                                        i = ((e) => {
                                            let t = e.filters.map(re);
                                            if (t.length < 3) return [];
                                            let a = t.find((e) => e.id === i8.Q.ALL);
                                            if (!a) return [];
                                            let i = t.filter((e) => e.tracks.length >= 8);
                                            return i.length < 2 ? [] : [a, ...i.slice(0, 7)];
                                        })(a);
                                    ((e.filters.items = (0, y.wg)(i)), (e.filters.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (a.error(t), (e.filters.loadingState = A.G.REJECT));
                                }
                            }),
                            setItems(t) {
                                e.items.forEach((e) => {
                                    (0, y.Yo)(e);
                                });
                                let a = t.map((e) => (0, y.dV)(e));
                                e.items.replace(a);
                            },
                            handleFilterClick: (0, y.L3)(function* (a) {
                                (e.filters.setActiveFilter(a.id), yield t.getTracksMeta());
                            }),
                        };
                        return t;
                    }),
                ro = eE
                    .props({
                        type: y.gK.literal(ed.t.COLLECTION_FAVOURITE_PLAYLIST),
                        data: y.gK.optional(rn, () => ({
                            items: [],
                            playlist: { uuid: '', isAvailable: !0, uid: 0, kind: i6.j.LIKE, likesCount: 0, pendingLikesCount: 0 },
                        })),
                        meta: ri,
                    })
                    .named('PlaylistWithTracksAndFilters')
                    .views((e) => ({
                        get isVisible() {
                            var t, a, i, r, l, s, n, o, d, g, u;
                            if ((e.isLoaded && 0 === e.data.items.length) || (null == (t = e.data) ? void 0 : t.canShowEmptyBlock)) return !0;
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: !!(
                                    e.isNeededToLoad ||
                                    (null == (a = e.data) ? void 0 : a.playlistLoading.isNeededToLoad) ||
                                    (null == (i = e.data) ? void 0 : i.tracksLoading.isNeededToLoad)
                                ),
                                isLoading: !!(
                                    e.isLoading ||
                                    (null == (r = e.data) ? void 0 : r.playlistLoading.isLoading) ||
                                    (null == (l = e.data) ? void 0 : l.tracksLoading.isLoading)
                                ),
                                isLoaded: !!(
                                    e.isLoaded &&
                                    (null == (s = e.data) ? void 0 : s.playlistLoading.isResolved) &&
                                    (null == (n = e.data) ? void 0 : n.tracksLoading.isResolved)
                                ),
                                isRejected: !!(
                                    e.isRejected ||
                                    (null == (o = e.data) ? void 0 : o.playlistLoading.isRejected) ||
                                    (null == (d = e.data) ? void 0 : d.tracksLoading.isRejected)
                                ),
                                isNotEmpty: !!((null == (g = e.data) ? void 0 : g.items.length) || (null == (u = e.data) ? void 0 : u.canShowEmptyBlock)),
                            });
                        },
                        get objectsCount() {
                            var c, m;
                            let t = null != (m = null == (c = e.data) ? void 0 : c.items.length) ? m : 0;
                            return t < 8 ? t : 8;
                        },
                    })),
                rd = rl.named('PlaylistWithTracksData'),
                rg = eE
                    .props({
                        type: y.gK.union(
                            y.gK.literal(ed.t.OPEN_PLAYLIST),
                            y.gK.literal(ed.t.SMART_OPEN_PLAYLIST),
                            y.gK.literal(ed.t.NON_MUSIC_OPEN_PLAYLIST),
                            y.gK.literal(ed.t.COLLECTION_PLAYLIST_WITH_LIKES),
                        ),
                        data: y.gK.maybe(rd),
                        meta: eS,
                    })
                    .named('PlaylistWithTracks')
                    .views((e) => ({
                        get isVisible() {
                            var t, a;
                            if (null == (t = e.data) ? void 0 : t.canShowEmptyBlock) return !0;
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: (null == (a = e.data) ? void 0 : a.items.length) !== 0,
                            });
                        },
                        get objectsCount() {
                            var i, r;
                            let t = null != (r = null == (i = e.data) ? void 0 : i.items.length) ? r : 0;
                            return t < 8 ? t : 8;
                        },
                    })),
                ru = y.gK.model('PromotionsDataItem', {
                    featureId: y.gK.string,
                    title: y.gK.string,
                    subtitle: y.gK.string,
                    weblink: y.gK.string,
                    imageUrl: y.gK.string,
                    advDisclaimer: y.gK.maybeNull(y.gK.string),
                }),
                rc = y.gK.model('PromotionsData', { items: y.gK.array(ru) }),
                rm = eE
                    .props({
                        type: y.gK.union(y.gK.literal(ed.t.PROMOTIONS), y.gK.literal(ed.t.EDITORIAL_PROMOTIONS), y.gK.literal(ed.t.NON_MUSIC_PROMOTIONS)),
                        data: y.gK.maybe(rc),
                        meta: eS,
                    })
                    .named('Promotions')
                    .views((e) => ({
                        get isVisible() {
                            var t, a;
                            if (e.isLoading || e.isRejected || e.isNeededToLoad) return !0;
                            return (null == (a = e.data) || null == (t = a.items) ? void 0 : t.length) !== 0;
                        },
                        get objectsCount() {
                            var i, r;
                            return null != (r = null == (i = e.data) ? void 0 : i.items.length) ? r : 0;
                        },
                    })),
                rp = y.gK.model('Q2vSuggestion', { query: y.gK.string }),
                ry = y.gK.model('Q2vSuggestionsData', { suggestionsRequestId: y.gK.string, items: y.gK.array(rp) }),
                rv = eE
                    .props({ type: y.gK.literal(ed.t.Q2V_SUGGESTIONS), data: y.gK.maybe(ry), meta: eS })
                    .named('Q2vSuggestions')
                    .views((e) => ({
                        get isVisible() {
                            var t;
                            let {
                                    experiments: a,
                                    user: { hasPlus: i, isLumenAvailable: r },
                                } = (0, v.M)(e),
                                l = !!(null == (t = e.data) ? void 0 : t.items.length),
                                s = a.checkExperiment(E.z.WebNextQueryToVibeLumenOptionCheck, 'on');
                            if (!i || !a.checkExperiment(E.z.WebNextQueryToVibe, 'on') || (s && !r)) return !1;
                            if (l && (e.isNeededToLoad || e.isLoading)) return !0;
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: l,
                            });
                        },
                        get objectsCount() {
                            var a, i;
                            return null != (i = null == (a = e.data) ? void 0 : a.items.length) ? i : 0;
                        },
                    })),
                rE = y.gK.union(eD, eG, e_),
                rb = y.gK.model('RecentlyPlayedData', { items: y.gK.array(rE) }),
                rS = eE
                    .props({ type: y.gK.literal(ed.t.RECENTLY_PLAYED), data: y.gK.maybe(rb), meta: eS })
                    .named('RecentlyPlayed')
                    .views((e) => ({
                        get isVisible() {
                            var t, a;
                            if (e.isLoading || e.isRejected || e.isNeededToLoad) return !0;
                            return (null == (a = e.data) || null == (t = a.items) ? void 0 : t.length) !== 0;
                        },
                        get objectsCount() {
                            var i, r;
                            return null != (r = null == (i = e.data) ? void 0 : i.items.length) ? r : 0;
                        },
                    })),
                rI = y.gK.model('LandingVibeItemData', { vibe: eM.G, cover: y.gK.maybeNull(eT.$) }),
                rK = y.gK.model('LandingVibeItem', { type: y.gK.literal(H._.WAVE_ITEM), data: rI }),
                rL = y.gK.union(e_, eO, eD, aW, a$, rK, eU, aK),
                rT = y.gK.model('SearchHistoryData', { items: y.gK.array(rL) }),
                rh = eE
                    .props({ type: y.gK.union(y.gK.literal(ed.t.HISTORY), y.gK.literal(ed.t.SEARCH_HISTORY)), data: y.gK.maybe(rT), meta: eS })
                    .named('SearchHistory')
                    .views((e) => ({
                        get isVisible() {
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: !0,
                            });
                        },
                        get objectsCount() {
                            var t, a;
                            return null != (a = null == (t = e.data) ? void 0 : t.items.length) ? a : 0;
                        },
                    })),
                rf = y.gK.model('SpecialThemeSettings', {
                    buttonColor: y.gK.maybeNull(y.gK.string),
                    textColor: y.gK.maybeNull(y.gK.string),
                    bgImageUrl: y.gK.maybeNull(y.gK.string),
                    imageUrl: y.gK.maybeNull(y.gK.string),
                    buttonTextColor: y.gK.maybeNull(y.gK.string),
                }),
                rA = y.gK.model('SpecialData', {
                    title: y.gK.maybe(y.gK.string),
                    subtitle: y.gK.maybe(y.gK.string),
                    buttonTitle: y.gK.maybe(y.gK.string),
                    imageUrl: y.gK.maybe(y.gK.string),
                    align: y.gK.maybeNull(y.gK.string),
                    weblink: y.gK.maybeNull(y.gK.string),
                    lightTheme: y.gK.maybeNull(rf),
                    darkTheme: y.gK.maybeNull(rf),
                    advDisclaimer: y.gK.maybeNull(y.gK.string),
                }),
                rN = eE
                    .props({ type: y.gK.literal(ed.t.SPECIAL), data: y.gK.maybe(rA), meta: eS })
                    .named('Special')
                    .views((e) => ({
                        get isVisible() {
                            if (e.isLoading || e.isRejected || e.isNeededToLoad) return !0;
                            return !!e.data;
                        },
                        get objectsCount() {
                            return 0;
                        },
                    })),
                rR = y.gK.model('VibesDataItemTab', { id: y.gK.number, title: y.gK.string }),
                rk = y.gK.model('VibesDataItem', { tab: rR, data: y.gK.array(eM.G) }),
                rC = y.gK.model('VibesData', { items: y.gK.array(rk) }),
                rP = eE
                    .props({
                        type: y.gK.union(
                            y.gK.literal(ed.t.WAVES),
                            y.gK.literal(ed.t.SETS_BY_WAVES),
                            y.gK.literal(ed.t.WAVES_AGENT),
                            y.gK.literal(ed.t.SETS_BY_WAVES_AGENT),
                        ),
                        data: y.gK.maybe(rC),
                        meta: eS,
                    })
                    .named('Vibes')
                    .views((e) => ({
                        get isVisible() {
                            var t, a, i;
                            let r = (null == (t = e.data) ? void 0 : t.items.length) === 0,
                                l = null == (i = e.data) || null == (a = i.items) ? void 0 : a.every((e) => !(null == e ? void 0 : e.data));
                            return ev({
                                showPolicy: e.meta.showPolicy,
                                isNeededToLoad: e.isNeededToLoad,
                                isLoading: e.isLoading,
                                isLoaded: e.isLoaded,
                                isRejected: e.isRejected,
                                isNotEmpty: !r || !l,
                            });
                        },
                        get objectsCount() {
                            var r, l, s;
                            return null != (s = null == (l = e.data) || null == (r = l.items[0]) ? void 0 : r.data.length) ? s : 0;
                        },
                    })),
                rD = y.gK.model('WizardData', { title: y.gK.string, description: y.gK.maybe(y.gK.string), artists: y.gK.array(eK.P) }),
                r_ = eE
                    .props({ type: y.gK.literal(ed.t.WIZARD), data: y.gK.maybe(rD), meta: eS })
                    .named('Wizard')
                    .views(() => ({
                        get isVisible() {
                            return !0;
                        },
                        get objectsCount() {
                            return 0;
                        },
                    })),
                rw = y.gK.union(
                    ay,
                    af,
                    aU,
                    a7,
                    az,
                    ax,
                    rg,
                    ro,
                    iQ,
                    eV,
                    rm,
                    rv,
                    rS,
                    iP,
                    i5,
                    rN,
                    r_,
                    rP,
                    ij,
                    iq,
                    iM,
                    i3,
                    i0,
                    aP,
                    ig,
                    a0,
                    ih,
                    i_,
                    i2,
                    aj,
                    iL,
                    aT,
                    an,
                    eC,
                    iv,
                    iS,
                    rh,
                    ix,
                    aJ,
                    a6,
                    ii,
                    ag,
                    tE,
                    tS,
                    tD,
                    tk,
                    tT,
                    ac,
                    iN,
                    io,
                    a9,
                    aG,
                ),
                rO = y.gK.model('TabData', { id: y.gK.string, title: y.gK.string, subtitle: y.gK.maybe(y.gK.string), covers: y.gK.maybe(y.gK.array(y.gK.string)) }),
                rG = y.gK
                    .model('Tab', {
                        meta: y.gK.model({ id: y.gK.string, title: y.gK.string }),
                        data: y.gK.maybe(rO),
                        blocks: y.gK.array(rw),
                        shouldReloadNotification: y.gK.boolean,
                    })
                    .views((e) => ({
                        get hasErrorBlocks() {
                            return e.blocks.some((e) => e.isRejected && e.isVisible);
                        },
                    }))
                    .actions((e) => ({
                        setShouldReloadNotification(t) {
                            e.shouldReloadNotification = t;
                        },
                    })),
                rM = y.gK.compose(y.gK.model('TabsData', { data: y.gK.maybeNull(y.gK.array(rG)) }), b.p, q.X).actions((e) => ({
                    reset() {
                        ((e.loadingState = A.G.IDLE), e.destroyItems([e.data]));
                    },
                })),
                rU = y.gK
                    .compose(
                        y.gK.model('Tabs', {
                            meta: y.gK.maybeNull(y.gK.model({ selectedTabIndex: y.gK.number, source: y.gK.maybe(eb) })),
                            upperBlocks: y.gK.maybeNull(y.gK.array(rw)),
                            tabs: rM,
                        }),
                        q.X,
                    )
                    .views((e) => {
                        let t = {
                            get isEmpty() {
                                var a, i;
                                return !(null == (a = e.tabs.data) ? void 0 : a.length) && !(null == (i = e.upperBlocks) ? void 0 : i.length);
                            },
                            get isLoadedAndEmpty() {
                                return [A.G.RESOLVE, A.G.REJECT].includes(e.loadingState) && t.isEmpty;
                            },
                            get hasUpperBlocks() {
                                var r;
                                return !!(null == (r = e.upperBlocks) ? void 0 : r.some((e) => e.isVisible));
                            },
                        };
                        return t;
                    }),
                rF = rU
                    .props({ id: y.gK.optional(y.gK.string, ''), title: y.gK.optional(y.gK.string, '') })
                    .views((e) => ({
                        get isLoaded() {
                            return e.loadingState === A.G.RESOLVE || e.loadingState === A.G.REJECT;
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            getBlock: (0, y.L3)(function* (a) {
                                var i, r, l, s, n, o, d;
                                let g;
                                if (!a || (!('source' in a.meta) && ((g = a.type), !e4.includes(g)) && !e2(a.type))) return;
                                if ((0, e7.Q)(a)) {
                                    null == (i = a.data) || i.blocks.forEach(t.getBlock);
                                    return;
                                }
                                let { landingResource: u, modelActionsLogger: c } = (0, y._$)(e);
                                try {
                                    if (((a.loadingState = eo.PENDING), e2(a.type))) {
                                        a.loadingState = eo.RESOLVE;
                                        return;
                                    }
                                    let { concerts: t } = (0, v.M)(e),
                                        i = yield u.getBlock({
                                            source:
                                                ((r = 'source' in a.meta ? a.meta.source : void 0),
                                                (l = a.type),
                                                (s = t.concertsLocationForRequest),
                                                r && ai.has(l) && (null == s ? void 0 : s.length) ? { ...r, locations: s } : r),
                                            type: a.type,
                                        });
                                    if (!(0, y._n)(a)) return;
                                    switch (((a.loadingState = eo.REJECT), a.type)) {
                                        case ed.t.CLIPS:
                                        case ed.t.ARTIST_CLIPS:
                                        case ed.t.COLLECTION_CLIPS:
                                            let g, c;
                                            'object' == typeof i &&
                                                null !== i &&
                                                'items' in i &&
                                                Array.isArray(i.items) &&
                                                (!i.items.length ||
                                                    ((g = i.items[0]),
                                                    'object' == typeof g && null !== g && 'type' in g && (g.type === H._.CLIP || g.type === H._.CLIP_ITEM))) &&
                                                ((c = a.type), (a.data = (0, y.wg)({ items: i.items.map(ta), canShowEmptyBlock: c === ed.t.COLLECTION_CLIPS })));
                                            break;
                                        case ed.t.WIZARD:
                                            'object' == typeof i && null !== i && 'title' in i && (a.data = aa(i));
                                            break;
                                        case ed.t.CHART_TRACKS:
                                            'chart' in i && (a.data = te(i));
                                            break;
                                        case ed.t.NON_MUSIC_EDITORIAL_COMPILATION:
                                        case ed.t.NON_MUSIC_CATEGORY:
                                            'object' == typeof i && null !== i && 'items' in i && (a.data = t0(i));
                                            break;
                                        case ed.t.CHART_ALBUMS:
                                        case ed.t.PODCASTS_CHART_ALBUMS:
                                            ((e) => {
                                                let t,
                                                    a = e.items;
                                                return !a.length || !!((t = a[0]) && 'object' == typeof t && 'type' in t && t.type === H._.CHART_ALBUM_ITEM);
                                            })(i) &&
                                                (a.data = ((e) => {
                                                    let t = e.items.map((e) =>
                                                        ((e) => {
                                                            let { album: t, artists: a, likesCount: i, chart: r } = e;
                                                            return (0, y.wg)({ ...(0, Q.s)({ album: t, artists: a, likesCount: i }), chart: r && (0, tu.w)(r) });
                                                        })({ album: e.data.album, likesCount: e.data.likesCount, chart: e.data.chart }),
                                                    );
                                                    return (0, y.wg)({ items: t });
                                                })(i));
                                            break;
                                        case ed.t.COLLECTION_ALBUMS:
                                            'likedAlbums' in i &&
                                                (a.data = ((e) => {
                                                    var t;
                                                    let a =
                                                        null == (t = (e || {}).likedAlbums)
                                                            ? void 0
                                                            : t.map((e) => (0, Q.s)({ album: e.data.album, artists: e.data.artists, trailer: e.data.trailer }));
                                                    return (0, y.wg)({ items: a, canShowEmptyBlock: !0 });
                                                })(i));
                                            break;
                                        case ed.t.COLLECTION_ARTISTS:
                                            'likedArtists' in i &&
                                                (a.data = ((e) => {
                                                    var t;
                                                    let a =
                                                        null == (t = (e || {}).likedArtists)
                                                            ? void 0
                                                            : t.map((e) => (0, ee.a)({ artist: e.data.artist, trailer: e.data.trailer }));
                                                    return (0, y.wg)({ items: a, canShowEmptyBlock: !0 });
                                                })(i));
                                            break;
                                        case ed.t.COLLECTION_ARTISTS_AND_TOP:
                                            i &&
                                                'object' == typeof i &&
                                                'items' in i &&
                                                (a.data = ((e) => {
                                                    let t = e.items.map((e) => (0, ee.a)({ artist: e.data.artist, trailer: e.data.trailer }));
                                                    return (0, y.wg)({ items: t, canShowEmptyBlock: !0 });
                                                })(i));
                                            break;
                                        case ed.t.COLLECTION_TOP_ARTISTS:
                                            i &&
                                                'object' == typeof i &&
                                                'artists' in i &&
                                                Array.isArray(i.artists) &&
                                                (a.data = (0, y.wg)(
                                                    ((e) => {
                                                        let t = ((null == e ? void 0 : e.artists) || []).map((e) => ({
                                                            artist: (0, ee.a)({ artist: e.artist }),
                                                            listenTimeSeconds: e.listenTimeSeconds,
                                                            top: (0, tu.w)({ position: e.top.position, progress: e.top.progress }),
                                                        }));
                                                        return (0, y.wg)({ items: t });
                                                    })(i),
                                                ));
                                            break;
                                        case ed.t.PERSONAL_ARTISTS:
                                        case ed.t.NEW_STARS_ARTISTS:
                                        case ed.t.EDITORIAL_ARTISTS:
                                        case ed.t.META_TAG_POPULAR_ARTISTS:
                                        case ed.t.MICRO_GENRE_ARTISTS:
                                        case ed.t.MICRO_GENRE_TOP_ARTISTS:
                                        case ed.t.META_TAG_ARTISTS:
                                        case ed.t.SIMILAR_ARTISTS:
                                            'items' in i && (a.data = tB(i));
                                            break;
                                        case ed.t.COLLECTION_PLAYLISTS_CREATED:
                                            'createdPlaylists' in i &&
                                                (a.data = ((e) => {
                                                    var t;
                                                    let a =
                                                        null == (t = (e || {}).createdPlaylists)
                                                            ? void 0
                                                            : t.map((e) =>
                                                                  (0, ea.b)({ playlist: e.data.playlist, likesCount: e.data.likesCount, trailer: e.data.trailer }),
                                                              );
                                                    return (0, y.wg)({ items: a });
                                                })(i));
                                            break;
                                        case ed.t.COLLECTION_PLAYLISTS_LIKED:
                                            'likedPlaylists' in i &&
                                                (a.data = ((e) => {
                                                    var t;
                                                    let a =
                                                        null == (t = (e || {}).likedPlaylists)
                                                            ? void 0
                                                            : t.map((e) =>
                                                                  (0, ea.b)({
                                                                      playlist: e.data.playlist,
                                                                      generatedPlaylistType: e.data.generatedPlaylistType,
                                                                      likesCount: e.data.likesCount,
                                                                      trailer: e.data.trailer,
                                                                  }),
                                                              );
                                                    return (0, y.wg)({ items: a });
                                                })(i));
                                            break;
                                        case ed.t.OPEN_PLAYLIST:
                                        case ed.t.SMART_OPEN_PLAYLIST:
                                        case ed.t.NON_MUSIC_OPEN_PLAYLIST:
                                            'playlist' in i && (a.data = t1(i, a.id));
                                            break;
                                        case ed.t.COLLECTION_PLAYLIST_WITH_LIKES:
                                            'playlist' in i && (a.data = tg(i));
                                            break;
                                        case ed.t.NEW_RELEASES:
                                        case ed.t.EDITORIAL_NEW_RELEASES:
                                            'newReleases' in i && (a.data = tZ(i));
                                            break;
                                        case ed.t.NEW_PLAYLISTS:
                                        case ed.t.EDITORIAL_COMPILATION:
                                        case ed.t.RECOMMENDED_PLAYLISTS:
                                        case ed.t.META_TAG_POPULAR_PLAYLISTS:
                                        case ed.t.META_TAG_NEW_ALBUMS:
                                        case ed.t.META_TAG_PLAYLISTS:
                                        case ed.t.MICRO_GENRE_ALBUMS:
                                        case ed.t.META_TAG_ALBUMS:
                                        case ed.t.ARTIST_PLAYLISTS:
                                        case ed.t.ARTIST_COMPILATIONS:
                                        case ed.t.ARTIST_ALBUMS:
                                        case ed.t.ARTIST_STUDIO_ALBUMS:
                                        case ed.t.ARTIST_SIMILAR_ENTITIES:
                                        case ed.t.COLLECTION_SIMILAR_ENTITIES:
                                            'items' in i && (a.data = en(i));
                                            break;
                                        case ed.t.RECENTLY_PLAYED:
                                            'items' in i &&
                                                (a.data = ((e) => {
                                                    var t;
                                                    let a =
                                                        null == (t = (e || {}).items)
                                                            ? void 0
                                                            : t.map((e) => {
                                                                  switch (e.type) {
                                                                      case H._.PLAYLIST_ITEM:
                                                                          return er(e.data.playlist, e.data.trailer);
                                                                      case H._.ALBUM_ITEM:
                                                                          return Z(e.data.album, e.data.artists, e.data.trailer);
                                                                      case H._.ARTIST_ITEM:
                                                                          return et(e.data.artist, e.data.trailer);
                                                                  }
                                                              });
                                                    return (0, y.wg)({ items: a });
                                                })(i));
                                            break;
                                        case ed.t.IN_STYLE:
                                            'inStyleTabs' in i && (a.data = tq(i));
                                            break;
                                        case ed.t.PROMOTIONS:
                                        case ed.t.EDITORIAL_PROMOTIONS:
                                        case ed.t.NON_MUSIC_PROMOTIONS:
                                            'promotions' in i && (a.data = t4(i));
                                            break;
                                        case ed.t.REWIND_PLAYLISTS:
                                        case ed.t.PERSONAL_PLAYLISTS:
                                            'items' in i && (a.data = t2(i));
                                            break;
                                        case ed.t.SPECIAL:
                                            'title' in i && (a.data = t8(i));
                                            break;
                                        case ed.t.COLLECTION_ALBUMS_PRESAVES:
                                            void 0 !== i.tabs &&
                                                (a.data = ((e) => {
                                                    var t;
                                                    let a =
                                                        null == (t = (e || {}).tabs)
                                                            ? void 0
                                                            : t.map((e) => {
                                                                  let t = null == e ? void 0 : e.items.map(tr);
                                                                  return (0, y.wg)({ id: e.id, title: e.title, type: e.type, items: t, canShowEmptyBlock: !0 });
                                                              });
                                                    return (0, y.wg)({ tabs: a });
                                                })(i));
                                            break;
                                        case ed.t.WAVES:
                                        case ed.t.SETS_BY_WAVES:
                                            'waves' in i && (a.data = at(i));
                                            break;
                                        case ed.t.WAVES_AGENT:
                                        case ed.t.SETS_BY_WAVES_AGENT:
                                            i && 'object' == typeof i && 'waves' in i && (a.data = ae(i));
                                            break;
                                        case ed.t.MIXES_GRID:
                                        case ed.t.MIXES_MUSIC:
                                            'object' == typeof i && null !== i && 'items' in i && (a.data = tz(i));
                                            break;
                                        case ed.t.MIXES:
                                            'items' in i && (a.data = { items: (0, y.wg)(i.items.map((e) => (0, tH.J)(e.data))) });
                                            break;
                                        case ed.t.NEUROMUSIC:
                                            'items' in i && (a.data = tQ(i));
                                            break;
                                        case ed.t.LIKES_AND_HISTORY:
                                            'favorites' in i && (a.data = tJ(i));
                                            break;
                                        case ed.t.CONCERTS_TOP:
                                        case ed.t.CONCERTS_PERSONAL:
                                        case ed.t.EDITORIAL_CONCERTS:
                                        case ed.t.VIEWED_CONCERTS:
                                            void 0 !== i.concerts && (a.data = tM(i));
                                            break;
                                        case ed.t.COLLECTION_PLAYLISTS_LIKED_AND_CREATED:
                                            'tabs' in i &&
                                                (a.data = ((e) => {
                                                    var t;
                                                    let a =
                                                        null == (t = (e || {}).tabs)
                                                            ? void 0
                                                            : t.map((e) => {
                                                                  let t =
                                                                      null == e
                                                                          ? void 0
                                                                          : e.items.map((e) =>
                                                                                (0, ea.b)({
                                                                                    playlist: e.data.playlist,
                                                                                    generatedPlaylistType: e.data.generatedPlaylistType,
                                                                                    likesCount: e.data.likesCount,
                                                                                    trailer: e.data.trailer,
                                                                                }),
                                                                            );
                                                                  return (0, y.wg)({ id: e.id, title: e.title, type: e.type, items: t, canShowEmptyBlock: !0 });
                                                              });
                                                    return (0, y.wg)({ tabs: a });
                                                })(i));
                                            break;
                                        case ed.t.EDITORIAL_WAVES:
                                        case ed.t.META_TAG_WAVE:
                                        case ed.t.MICRO_GENRE_WAVE:
                                        case ed.t.MICRO_GENRE_SIMILAR_WAVE:
                                        case ed.t.META_TAG_SIMILAR_WAVE:
                                            'items' in i && (a.data = t$(i));
                                            break;
                                        case ed.t.EDITORIAL_WAVES_AGENT:
                                        case ed.t.META_TAG_WAVE_AGENT:
                                        case ed.t.MICRO_GENRE_WAVE_AGENT:
                                        case ed.t.MICRO_GENRE_SIMILAR_WAVE_AGENT:
                                        case ed.t.META_TAG_SIMILAR_WAVE_AGENT:
                                            i && 'object' == typeof i && 'items' in i && (a.data = tj(i));
                                            break;
                                        case ed.t.ITEM_LIST:
                                            'items' in i && (a.data = tX(i));
                                            break;
                                        case ed.t.DONATIONS:
                                            void 0 !== i.donations && (a.data = tV(i));
                                            break;
                                        case ed.t.CONTINUE_LISTEN:
                                            'object' == typeof i && null !== i && 'bookshelf' in i && (a.data = tF(i));
                                            break;
                                        case ed.t.SIMPLE_ALBUM_PROMO:
                                        case ed.t.ALBUM_PROMO:
                                            i && 'object' == typeof i && 'albumBanners' in i && (a.data = t7(i));
                                            break;
                                        case ed.t.ARTIST_RECOMMENDATIONS_PROMO:
                                        case ed.t.SIMPLE_ARTIST_RECOMMENDATIONS_PROMO:
                                            i && 'object' == typeof i && 'albumBanners' in i && (a.data = ey(i));
                                            break;
                                        case ed.t.COLLECTION_DOWNLOADED_TRACKS:
                                            i &&
                                                'object' == typeof i &&
                                                'tracks' in i &&
                                                (a.data = ((e) => {
                                                    let t = (null == e ? void 0 : e.tracks) || [],
                                                        a = t.slice(0, 8).map((e) => (0, e5.v)(e));
                                                    return (0, y.wg)({ items: a, rawTracks: t });
                                                })(i));
                                            break;
                                        case ed.t.HISTORY:
                                        case ed.t.SEARCH_HISTORY:
                                            i &&
                                                'object' == typeof i &&
                                                'items' in i &&
                                                Array.isArray(i.items) &&
                                                (a.data = ((e) => {
                                                    let t = e.items
                                                        .map((e) => {
                                                            switch (e.type) {
                                                                case H._.ALBUM_ITEM:
                                                                    return Z(e.data.album, e.data.artists, e.data.trailer);
                                                                case H._.ARTIST_ITEM:
                                                                    return et(e.data.artist, e.data.trailer);
                                                                case H._.TRACK_ITEM:
                                                                    return to(e);
                                                                case H._.LIKED_PLAYLIST_ITEM:
                                                                    return ei({
                                                                        playlist: e.data.playlist,
                                                                        likesCount: e.data.likesCount,
                                                                        trailer: e.data.trailer,
                                                                        tracksCount: e.data.trackCount,
                                                                    });
                                                                case H._.WAVE_ITEM:
                                                                    let t;
                                                                    return (
                                                                        (t = e),
                                                                        (0, y.wg)({
                                                                            type: H._.WAVE_ITEM,
                                                                            data: {
                                                                                cover: t.data.cover ? (0, tl.p)(t.data.cover) : void 0,
                                                                                vibe: (0, tW.e)(t.data.wave),
                                                                            },
                                                                        })
                                                                    );
                                                                case H._.WAVE_AGENT_ITEM:
                                                                    return es(e);
                                                                case H._.NON_MUSIC_ALBUM_ITEM:
                                                                    return tn({
                                                                        album: e.data.album,
                                                                        likesCount: e.data.likesCount,
                                                                        bookmateOptionRequired: e.data.bookmateOptionRequired,
                                                                    });
                                                                case H._.CLIP_ITEM:
                                                                case H._.CLIP:
                                                                    return { type: e.type, data: tt({ clip: e.data.clip, artists: e.data.artists }) };
                                                                case H._.QUERY_TO_VIBE_ITEM:
                                                                    let a;
                                                                    return (
                                                                        (a = e), (0, y.wg)({ type: H._.QUERY_TO_VIBE_ITEM, data: (0, el.l)(a.data.wave, a.data.agent) })
                                                                    );
                                                                default:
                                                                    return;
                                                            }
                                                        })
                                                        .filter((e) => e);
                                                    return (0, y.wg)({ items: t });
                                                })(i));
                                            break;
                                        case ed.t.Q2V_SUGGESTIONS:
                                            i &&
                                                'object' == typeof i &&
                                                'suggestionsRequestId' in i &&
                                                'string' == typeof i.suggestionsRequestId &&
                                                'items' in i &&
                                                Array.isArray(i.items) &&
                                                i.items.every((e) => !!(e && 'object' == typeof e && 'query' in e && 'string' == typeof e.query)) &&
                                                (a.data = t9(i));
                                            break;
                                        case ed.t.COLLECTION_KIDS:
                                            i &&
                                                'object' == typeof i &&
                                                'items' in i &&
                                                Array.isArray(i.items) &&
                                                (a.data = ((e) => {
                                                    let t = e.items.map((e) => {
                                                        switch (e.type) {
                                                            case H._.TRACK_ITEM:
                                                                return to(e);
                                                            case H._.LIKED_PLAYLIST_ITEM:
                                                                return ei({
                                                                    playlist: e.data.playlist,
                                                                    likesCount: e.data.likesCount,
                                                                    trailer: e.data.trailer,
                                                                    tracksCount: e.data.trackCount,
                                                                });
                                                            case H._.NON_MUSIC_ALBUM_ITEM:
                                                                return tn({
                                                                    album: e.data.album,
                                                                    likesCount: e.data.likesCount,
                                                                    bookmateOptionRequired: e.data.bookmateOptionRequired,
                                                                });
                                                        }
                                                    });
                                                    return (0, y.wg)({ items: t });
                                                })(i));
                                            break;
                                        case ed.t.ARTIST_CONCERTS:
                                            i &&
                                                'object' == typeof i &&
                                                'concerts' in i &&
                                                (a.data = ((e) => {
                                                    var t;
                                                    let a =
                                                        null == (t = e.concerts)
                                                            ? void 0
                                                            : t.map((e) => {
                                                                  let { concert: t, minPrice: a } = e;
                                                                  return { ...(0, e9.h)(t, a) };
                                                              });
                                                    return (0, y.wg)({ items: a });
                                                })(i));
                                            break;
                                        case ed.t.ARTIST_POPULAR_TRACKS:
                                            i && 'object' == typeof i && 'tracks' in i && i.tracks && (a.data = (0, y.wg)({ items: i.tracks.map((e) => (0, e5.v)(e)) }));
                                            break;
                                        case ed.t.ARTIST_RELEASE:
                                            i &&
                                                'object' == typeof i &&
                                                'release' in i &&
                                                i.release &&
                                                (a.data = ((e) => {
                                                    let { album: t, artists: a, releaseDate: i, trailer: r } = e.release;
                                                    return { album: (0, Q.s)({ album: t, artists: a, trailer: r, releaseDate: i }), releaseDate: i };
                                                })(i));
                                            break;
                                        case ed.t.FAMILIAR_YOU:
                                            i &&
                                                'object' == typeof i &&
                                                (a.data = (0, y.wg)({
                                                    vibeTrackCount: null == (n = i.wave) ? void 0 : n.trackCount,
                                                    collectionTrackCount: null == (o = i.collection) ? void 0 : o.trackCount,
                                                    collectionAlbumCount: null == (d = i.collection) ? void 0 : d.albumCount,
                                                }));
                                            break;
                                        case ed.t.ARTIST_PICK:
                                            i &&
                                                'object' == typeof i &&
                                                'artists' in i &&
                                                i.artists &&
                                                'playlist' in i &&
                                                i.playlist &&
                                                (a.data = ((e) => {
                                                    let t = e.artists.map((e) => (0, ee.a)({ artist: e }));
                                                    return (0, y.wg)({ playlist: (0, ea.b)({ playlist: e.playlist }), artists: t });
                                                })(i));
                                            break;
                                        case ed.t.ARTIST_UPCOMING_RELEASE:
                                            i &&
                                                'object' == typeof i &&
                                                'release' in i &&
                                                i.release &&
                                                'presaved' in i &&
                                                (a.data = ((e) => {
                                                    let { album: t, artists: a, releaseDate: i } = e.release;
                                                    return {
                                                        album: ((e) => {
                                                            var t;
                                                            let { album: a, artists: i, releaseDate: r, isPresave: l } = e,
                                                                { disclaimers: s } = (0, e8.f)(a);
                                                            return (0, y.wg)({
                                                                id: a.id,
                                                                title: a.title,
                                                                type: a.albumType,
                                                                coverUri: null == (t = a.cover) ? void 0 : t.uri,
                                                                isPresave: l,
                                                                releaseDate: r,
                                                                disclaimers: s,
                                                                artists: null == i ? void 0 : i.map((e) => (0, ee.a)({ artist: e })),
                                                            });
                                                        })({ album: t, artists: a, releaseDate: i, isPresave: e.presaved }),
                                                    };
                                                })(i));
                                            break;
                                        case ed.t.CONCERT_PLACE:
                                            'object' == typeof i &&
                                                null !== i &&
                                                'map' in i &&
                                                (a.data = ((e) => {
                                                    let t = e.metroStations ? e.metroStations.map(tG) : null;
                                                    return (0, y.wg)({ place: e.place, city: e.city, address: e.address, metroStations: t, map: e.map });
                                                })(i));
                                            break;
                                        case ed.t.COLLECTION_WAVE_AGENT:
                                            i && 'object' == typeof i && 'wave' in i && 'agent' in i && (a.data = (0, y.wg)({ vibe: (0, el.l)(i.wave, i.agent) }));
                                            break;
                                        case ed.t.COLLECTION_WAVE_ROOMS:
                                            i && Array.isArray(i) && (a.data = (0, y.wg)({ items: i.map(tm.Q) }));
                                            break;
                                        case ed.t.COLLECTION_WAVES:
                                            (0, al.G)(i) &&
                                                Array.isArray(i.tabs) &&
                                                i.tabs.every(
                                                    (e) =>
                                                        !!(0, al.G)(e) &&
                                                        'string' == typeof e.id &&
                                                        'string' == typeof e.title &&
                                                        (e.type === ar.A.ALL || e.type === ar.A.LIKED || e.type === ar.A.ROOMS) &&
                                                        Array.isArray(e.items),
                                                ) &&
                                                (a.data = ((e) => {
                                                    let t = {},
                                                        a = (e) => {
                                                            if (e.type === tc.H.WAVE_ROOM) {
                                                                let a = e.data.room;
                                                                return (t[a.id] || (t[a.id] = (0, tm.Q)(a)), { type: e.type, roomId: a.id });
                                                            }
                                                            return { type: e.type, vibe: (0, el.l)(e.data.wave, e.data.agent) };
                                                        },
                                                        i = e.tabs.map((e) => ({ id: e.id, title: e.title, type: e.type, items: e.items.map(a) }));
                                                    return (0, y.wg)({ tabs: i, rooms: t });
                                                })(i));
                                            break;
                                        case ed.t.COLLECTION_ARTISTS_AND_TOP_WITH_ITEMS:
                                            i &&
                                                'object' == typeof i &&
                                                'artists' in i &&
                                                (a.data = ((e) => {
                                                    let t = e.artists.map((e) => {
                                                        let t = e.items
                                                            .map((e) => {
                                                                switch (e.type) {
                                                                    case H._.MENU_ITEM:
                                                                        return ts(e);
                                                                    case H._.WAVE_AGENT_ITEM:
                                                                        return es(e);
                                                                    default:
                                                                        return;
                                                                }
                                                            })
                                                            .filter((e) => void 0 !== e);
                                                        return { artist: (0, ee.a)({ artist: e.artist }), items: t };
                                                    });
                                                    return (0, y.wg)({ artists: t });
                                                })(i));
                                    }
                                    a.loadingState = eo.RESOLVE;
                                } catch (e) {
                                    (c.error(e),
                                        (0, y._n)(a) &&
                                            ((a.loadingState = eo.REJECT),
                                            e instanceof K.GX && (e.statusCode === K.X1.NOT_FOUND || e.statusCode === K.X1.BAD_REQUEST) && (a.isNotFound = !0)));
                                }
                            }),
                            getTabData: (0, y.L3)(function* (t) {
                                let { landingResource: a, modelActionsLogger: i } = (0, y._$)(e);
                                try {
                                    var r;
                                    e.tabs.loadingState = A.G.PENDING;
                                    let i = yield a.getBlock({ source: t }),
                                        l = t6(i) || [];
                                    (null == (r = e.tabs.data) ||
                                        r.forEach((e, t) => {
                                            let a = l.find((t) => t.title === e.meta.title);
                                            e.data = a || l[t];
                                        }),
                                        (e.tabs.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (i.error(t), (e.loadingState = A.G.REJECT));
                                }
                            }),
                            async prefetchBlocks(a) {
                                var i, r, l;
                                let s = null != a ? a : 0,
                                    n = [];
                                ((null == (i = e.meta) ? void 0 : i.source) && n.push(t.getTabData(e.meta.source)),
                                    null == (r = e.upperBlocks) ||
                                        r.forEach((e) => {
                                            s > 0 && ((0, th.v)(e.meta) || e2(e.type)) && (s--, n.push(t.getBlock(e)));
                                        }),
                                    null == (l = e.tabs.data) ||
                                        l.forEach((e) => {
                                            e.blocks.slice(0, s).forEach((e) => {
                                                ((0, th.v)(e.meta) || e2(e.type)) && n.push(t.getBlock(e));
                                            });
                                        }),
                                    n.length > 0 && (await Promise.allSettled(n)));
                            },
                            getSkeleton: (0, y.L3)(function* (a, i) {
                                let { landingResource: r, modelActionsLogger: l } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING)
                                    try {
                                        e.loadingState = A.G.PENDING;
                                        let l = !1;
                                        if (null == i ? void 0 : i.withWizardRefresh) {
                                            let { wizard: t } = (0, v.M)(e);
                                            (yield t.initializeRefresh(), (l = t.showInLandings));
                                        }
                                        let s = yield r.getSkeleton({ ...a, showWizard: l }),
                                            n = tO(null == s ? void 0 : s.blocks);
                                        (n &&
                                            ((e.id = s.id),
                                            (e.title = s.title),
                                            (e.meta = (0, y.wg)(n.meta)),
                                            (e.upperBlocks = (0, y.wg)(n.upperBlocks)),
                                            (e.tabs.data = (0, y.wg)(n.tabs.data)),
                                            yield t.prefetchBlocks(null == i ? void 0 : i.preloadBlocksCount)),
                                            e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE));
                                    } catch (t) {
                                        (l.error(t), e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                    }
                            }),
                            getArtistSkeleton: (0, y.L3)(function* (a, i) {
                                let { artistsResource: r, modelActionsLogger: l } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING)
                                    try {
                                        e.loadingState = A.G.PENDING;
                                        let l = yield r.getSkeleton(a),
                                            s = tO(null == l ? void 0 : l.blocks);
                                        (s &&
                                            ((e.id = l.id),
                                            (e.title = l.title),
                                            (e.meta = (0, y.wg)(s.meta)),
                                            (e.upperBlocks = (0, y.wg)(s.upperBlocks)),
                                            void 0 !== s.tabs && (e.tabs.data = (0, y.wg)(s.tabs.data)),
                                            yield t.prefetchBlocks(null == i ? void 0 : i.preloadBlocksCount)),
                                            e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE));
                                    } catch (t) {
                                        (l.error(t), e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                    }
                            }),
                            getConcertSkeleton: (0, y.L3)(function* (a, i) {
                                let { concertsResource: r, modelActionsLogger: l } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING)
                                    try {
                                        e.loadingState = A.G.PENDING;
                                        let l = yield r.getSkeleton(a),
                                            s = tO(null == l ? void 0 : l.blocks);
                                        (s &&
                                            ((e.id = l.id),
                                            (e.title = l.title),
                                            (e.meta = (0, y.wg)(s.meta)),
                                            (e.upperBlocks = (0, y.wg)(s.upperBlocks)),
                                            void 0 !== s.tabs && (e.tabs.data = (0, y.wg)(s.tabs.data)),
                                            yield t.prefetchBlocks(null == i ? void 0 : i.preloadBlocksCount)),
                                            e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE));
                                    } catch (t) {
                                        (l.error(t), e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                    }
                            }),
                            reset() {
                                ((e.loadingState = A.G.IDLE), (e.meta = null), e.tabs.reset(), (e.upperBlocks = null));
                            },
                        };
                        return t;
                    }),
                rx = y.gK.model('ArtistBrandedButton', { title: y.gK.maybeNull(y.gK.string), url: y.gK.maybeNull(y.gK.string) }),
                rV = y.gK
                    .model('ArtistMeta', {
                        artist: eK.P,
                        donationUrl: y.gK.maybe(y.gK.string),
                        lastMonthListeners: y.gK.maybe(y.gK.number),
                        brandedButton: y.gK.maybe(rx),
                        covers: y.gK.maybeNull(y.gK.array(y.gK.string)),
                    })
                    .views((e) => ({
                        get hasCovers() {
                            var t;
                            return !!(null == (t = e.covers) ? void 0 : t.length);
                        },
                    }));
            var rB = a(12077);
            let rj = /^https:\/\/tips\.yandex\.ru\//,
                rW = (e) => rj.test(null != e ? e : '');
            var r$ = a(27506),
                rq = a(52440),
                rX = a(87128);
            let rJ = y.gK
                    .compose(
                        y.gK.model('ArtistAlbumsPage', {
                            pagesLoader: (0, rq.I)(eI.J),
                            variant: y.gK.maybeNull(y.gK.enumeration(Object.values(rX.h))),
                            errorStatusCode: y.gK.maybeNull(y.gK.number),
                        }),
                        b.p,
                    )
                    .views((e) => ({
                        get isNotFound() {
                            var t, a;
                            let i = e.pagesLoader.isSomePageResolved && (null != (a = null == (t = e.pagesLoader.items) ? void 0 : t.length) ? a : 0) === 0,
                                r = e.errorStatusCode === K.X1.NOT_FOUND || e.errorStatusCode === K.X1.BAD_REQUEST;
                            return (e.pagesLoader.isInitialRequestRejected && r) || i;
                        },
                        get isShimmerVisible() {
                            return !e.pagesLoader.isSomePageResolved;
                        },
                        get isNeededToLoad() {
                            return e.pagesLoader.isNeedToMakeInitialRequest;
                        },
                        get isRejected() {
                            return e.pagesLoader.isInitialRequestRejected;
                        },
                        get isResolved() {
                            return e.pagesLoader.isSomePageResolved;
                        },
                        get requestsCount() {
                            return e.pagesLoader.requestsCount;
                        },
                        get items() {
                            var i;
                            return null != (i = e.pagesLoader.items) ? i : [];
                        },
                    }))
                    .actions((e) => ({
                        setVariant: (t) => {
                            e.variant = t;
                        },
                        getData: (0, y.L3)(function* (t) {
                            let { artistId: a, page: i = 0, pageSize: r = 20, sort: l, preloadedAlbums: s } = t,
                                { artistsResource: n, modelActionsLogger: o } = (0, y._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(i))
                                try {
                                    e.pagesLoader.setPageState(i, A.G.PENDING);
                                    let t = { artistId: a, page: i, pageSize: r, sort: { sortBy: null == l ? void 0 : l.sortBy } },
                                        o = s;
                                    if (!o)
                                        switch (e.variant) {
                                            case rX.h.COMPILATIONS:
                                                o = yield n.getAlsoAlbums(t);
                                                break;
                                            case rX.h.DISCOGRAPHY:
                                                o = yield n.getDiscographyAlbums(t);
                                                break;
                                            default:
                                                o = yield n.getDirectAlbums(t);
                                        }
                                    let d = o.albums.map(eW.p);
                                    e.pagesLoader.setItems(d, { page: i, pager: { page: i, perPage: r, total: o.pager.total } });
                                } catch (t) {
                                    (o.error(t),
                                        t instanceof K.GX &&
                                            (t.statusCode === K.X1.NOT_FOUND || t.statusCode === K.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = K.X1.NOT_FOUND),
                                        e.pagesLoader.setItems(null, { responseStatus: r$.F.ERROR, page: i }));
                                }
                        }),
                        reset() {
                            ((e.variant = null), (e.errorStatusCode = null), e.pagesLoader.reset());
                        },
                    })),
                rY = y.gK
                    .model('ArtistClipsPage', { pagesLoader: (0, rq.I)(aI), errorStatusCode: y.gK.maybeNull(y.gK.number) })
                    .views((e) => ({
                        get isShimmerVisible() {
                            return !e.pagesLoader.isSomePageResolved;
                        },
                        get isNeededToLoad() {
                            return e.pagesLoader.isNeedToMakeInitialRequest;
                        },
                        get isRejected() {
                            return e.pagesLoader.isInitialRequestRejected;
                        },
                        get isEmpty() {
                            return e.pagesLoader.isEmpty;
                        },
                        get isResolved() {
                            return e.pagesLoader.isSomePageResolved;
                        },
                        get requestsCount() {
                            return e.pagesLoader.requestsCount;
                        },
                        get items() {
                            var t;
                            return null != (t = e.pagesLoader.items) ? t : [];
                        },
                        get isNotFound() {
                            return this.isRejected && e.errorStatusCode === K.X1.NOT_FOUND;
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, y.L3)(function* (t) {
                            let { artistId: a, page: i = 0, pageSize: r = 20, preloadedClips: l } = t,
                                { artistsResource: s, modelActionsLogger: n } = (0, y._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(i))
                                try {
                                    e.pagesLoader.setPageState(i, A.G.PENDING);
                                    let t = l;
                                    t || (t = yield s.getClips({ artistId: a, page: i, pageSize: r }));
                                    let n = t.items.map((e) => tt({ clip: e.data.clip, artists: e.data.artists }));
                                    e.pagesLoader.setItems(n, { page: i, pager: t.pager });
                                } catch (t) {
                                    (n.error(t),
                                        e.pagesLoader.setItems(null, { responseStatus: r$.F.ERROR, page: i }),
                                        t instanceof K.GX &&
                                            (t.statusCode === K.X1.NOT_FOUND || t.statusCode === K.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = K.X1.NOT_FOUND));
                                }
                        }),
                        reset() {
                            (e.pagesLoader.reset(), (e.errorStatusCode = null));
                        },
                    }));
            var rz = a(46517),
                rH = a(58400),
                rQ = a(47255);
            let rZ = (e) => {
                    var t, a, i, r, l;
                    return (0, y.wg)({
                        id: e.id,
                        dataSessionId: null != (r = e['data-session-id']) ? r : '',
                        datetime: e.datetime && (0, rH.A)(e.datetime),
                        city: e.city,
                        place: e.place,
                        contentRating: e.contentRating,
                        price: (0, rQ.J)(e.minPrice),
                        cashbackTitle: null == (t = e.cashback) ? void 0 : t.title,
                        cashbackValuePercent: null == (a = e.cashback) ? void 0 : a.valuePercent,
                        title: e.concertTitle,
                        eventKind: null != (l = null == (i = e.eventInfo) ? void 0 : i.type) ? l : rz.Z.UNSPECIFIED,
                    });
                },
                r0 = y.gK
                    .compose(
                        y.gK.model('ArtistConcertsPage', {
                            errorStatusCode: y.gK.maybeNull(y.gK.number),
                            concerts: y.gK.maybeNull(y.gK.array(ao.a)),
                            artistTitle: y.gK.maybeNull(y.gK.string),
                        }),
                        b.p,
                        q.X,
                    )
                    .views((e) => ({
                        get isLoading() {
                            return e.isNeededToLoad || e.loadingState === A.G.PENDING;
                        },
                        get isNotFound() {
                            var t;
                            let a = e.isResolved && (null == (t = e.concerts) ? void 0 : t.length) === 0,
                                i = e.errorStatusCode === K.X1.NOT_FOUND || e.errorStatusCode === K.X1.BAD_REQUEST;
                            return (e.isRejected && i) || a;
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, y.L3)(function* (t) {
                            let { artistId: a, preloadedConcerts: i } = t,
                                { artistsResource: r, modelActionsLogger: l } = (0, y._$)(e);
                            if (e.loadingState !== A.G.PENDING)
                                try {
                                    e.loadingState = A.G.PENDING;
                                    let t = null == i ? void 0 : i.concerts,
                                        l = null == i ? void 0 : i.artistTitle;
                                    if (!t) {
                                        let i = (0, v.M)(e).concerts.concertsLocationForRequest,
                                            s = yield r.getConcerts({ artistId: a, locations: i });
                                        ((t = s.concerts), (l = s.artistTitle));
                                    }
                                    ((e.concerts = (0, y.wg)(t.map(rZ))), (e.artistTitle = null != l ? l : null), (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (l.error(t),
                                        t instanceof K.GX &&
                                            (t.statusCode === K.X1.NOT_FOUND || t.statusCode === K.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = K.X1.NOT_FOUND),
                                        e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.loadingState = A.G.IDLE), (e.errorStatusCode = null), (e.artistTitle = null), e.destroyItems([e.concerts]));
                        },
                    }));
            var r1 = a(40512);
            let r3 = (e) => (0, y.wg)({ ...(0, Q.s)({ album: e, artists: e.artists }), version: e.version }),
                r2 = y.gK
                    .compose(
                        y.gK.model('ArtistFamiliarPage', {
                            errorStatusCode: y.gK.maybeNull(y.gK.number),
                            vibeTracks: y.gK.maybeNull(y.gK.array($.v)),
                            collectionTracks: y.gK.maybeNull(y.gK.array($.v)),
                            collectionAlbums: y.gK.maybeNull(y.gK.array(eI.J)),
                        }),
                        b.p,
                        q.X,
                    )
                    .views((e) => {
                        let t = {
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === A.G.PENDING;
                            },
                            get isNotFound() {
                                let t = e.errorStatusCode === K.X1.NOT_FOUND || e.errorStatusCode === K.X1.BAD_REQUEST;
                                return e.isRejected && t;
                            },
                            get hasCollectionEntities() {
                                var a, i;
                                return (
                                    (e.isResolved && Number(null == (a = e.collectionTracks) ? void 0 : a.length) > 0) ||
                                    Number(null == (i = e.collectionAlbums) ? void 0 : i.length) > 0
                                );
                            },
                            get shouldShowTitleBlocks() {
                                var r, l;
                                if (t.isLoading) return !0;
                                return (
                                    Number(null == (r = e.collectionTracks) ? void 0 : r.length) > 0 && Number(null == (l = e.collectionAlbums) ? void 0 : l.length) > 0
                                );
                            },
                            get hasVibeTracks() {
                                var s;
                                return Number(null == (s = e.vibeTracks) ? void 0 : s.length) > 0;
                            },
                            get collectionEntitiesData() {
                                var n, o;
                                return null != (o = null == (n = e.collectionTracks) ? void 0 : n.map(r1.$)) ? o : [];
                            },
                            get vibeEntitiesData() {
                                var d, g;
                                return null != (g = null == (d = e.vibeTracks) ? void 0 : d.map(r1.$)) ? g : [];
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getData: (0, y.L3)(function* (t) {
                            let { artistId: a, preloadedFamiliar: i } = t,
                                { artistsResource: r, modelActionsLogger: l } = (0, y._$)(e);
                            if (e.loadingState !== A.G.PENDING)
                                try {
                                    var s, n, o, d, g, u;
                                    e.loadingState = A.G.PENDING;
                                    let t = i;
                                    (t || (t = yield r.getFamiliarYou({ artistId: a, waveTracksLimit: 100, collectionTracksLimit: 100, collectionAlbumsLimit: 20 })),
                                        (e.vibeTracks = (0, y.wg)(null == (n = t.wave) || null == (s = n.tracks) ? void 0 : s.map((e) => (0, e5.v)(e)))),
                                        (e.collectionTracks = (0, y.wg)(null == (d = t.collection) || null == (o = d.tracks) ? void 0 : o.map((e) => (0, e5.v)(e)))),
                                        (e.collectionAlbums = (0, y.wg)(null == (u = t.collection) || null == (g = u.albums) ? void 0 : g.map(r3))),
                                        (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (l.error(t),
                                        t instanceof K.GX &&
                                            (t.statusCode === K.X1.NOT_FOUND || t.statusCode === K.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = K.X1.NOT_FOUND),
                                        e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.loadingState = A.G.IDLE), (e.errorStatusCode = null), e.destroyItems([e.vibeTracks, e.collectionTracks]));
                        },
                    }));
            var r7 = a(98138);
            let r4 = y.gK
                    .compose(
                        y.gK.model('ArtistSimilarArtistsPage', { errorStatusCode: y.gK.maybeNull(y.gK.number), similarArtists: y.gK.maybeNull(y.gK.array(eK.P)) }),
                        b.p,
                        q.X,
                    )
                    .views((e) => ({
                        get isLoading() {
                            return e.isNeededToLoad || e.loadingState === A.G.PENDING;
                        },
                        get isNotFound() {
                            var t;
                            let a = e.isResolved && (null == (t = e.similarArtists) ? void 0 : t.length) === 0,
                                i = e.errorStatusCode === K.X1.NOT_FOUND || e.errorStatusCode === K.X1.BAD_REQUEST;
                            return (e.isRejected && i) || a;
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, y.L3)(function* (t) {
                            let { artistId: a, preloadedSimilarArtists: i } = t,
                                { artistsResource: r, modelActionsLogger: l } = (0, y._$)(e);
                            try {
                                e.loadingState = A.G.PENDING;
                                let t = i;
                                (t || (t = yield r.getSimilarArtists({ artistId: a })),
                                    (e.similarArtists = (0, y.wg)(t.similarArtists.map(r7.d))),
                                    e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE));
                            } catch (t) {
                                (l.error(t),
                                    t instanceof K.GX && (t.statusCode === K.X1.NOT_FOUND || t.statusCode === K.X1.BAD_REQUEST) && (e.errorStatusCode = K.X1.NOT_FOUND),
                                    e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                            }
                        }),
                        reset() {
                            ((e.loadingState = A.G.IDLE), (e.errorStatusCode = null), e.destroyItems([e.similarArtists]));
                        },
                    })),
                r9 = y.gK.model('CommonSubPage', { artistName: y.gK.maybeNull(y.gK.string) }),
                r5 = y.gK
                    .compose(
                        y.gK.model('FullTracksList', {
                            errorStatusCode: y.gK.maybeNull(y.gK.number),
                            ids: y.gK.maybeNull(y.gK.array(y.gK.string)),
                            tracks: y.gK.optional(y.gK.map($.v), {}),
                        }),
                        b.p,
                        q.X,
                    )
                    .views((e) => ({
                        getTrackByIndex(t) {
                            if (!e.ids || !e.ids.length) return null;
                            let a = e.ids[t];
                            return (a && e.tracks.get(a)) || null;
                        },
                        get isNotFound() {
                            var t;
                            let a = e.isResolved && (null == (t = e.ids) ? void 0 : t.length) === 0,
                                i = e.errorStatusCode === K.X1.NOT_FOUND || e.errorStatusCode === K.X1.BAD_REQUEST;
                            return (e.isRejected && i) || a;
                        },
                    }))
                    .actions((e) => ({
                        getTracksIds: (0, y.L3)(function* (t) {
                            let { artistId: a } = t,
                                { artistsResource: i, modelActionsLogger: r } = (0, y._$)(e);
                            try {
                                e.loadingState = A.G.PENDING;
                                let t = yield i.getArtistTrackIds({ artistId: a }),
                                    { sonataState: r } = (0, v.M)(e);
                                (r.setUnloadedEntitiesData(t.map((e) => (0, ej.l)(e))),
                                    (e.ids = (0, y.wg)(t)),
                                    e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE));
                            } catch (t) {
                                (r.error(t),
                                    t instanceof K.GX && (t.statusCode === K.X1.NOT_FOUND || t.statusCode === K.X1.BAD_REQUEST) && (e.errorStatusCode = K.X1.NOT_FOUND),
                                    e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                            }
                        }),
                        getTracks: (0, y.L3)(function* (t) {
                            let { trackIds: a } = t,
                                { tracksResource: i, modelActionsLogger: r } = (0, y._$)(e);
                            try {
                                let t = yield i.getTracksMeta({ trackIds: a, withProgress: !0 });
                                e.tracks.merge(t.reduce((e, t) => ((e[t.id] = (0, e5.v)(t)), e), {}));
                            } catch (e) {
                                r.error(e);
                            }
                        }),
                        reset() {
                            let { sonataState: t } = (0, v.M)(e);
                            (t.resetUnloadedEntitiesData(), (e.loadingState = A.G.IDLE), e.destroyItems([e.tracks, e.ids]));
                        },
                    }));
            var r8 = a(55025);
            let r6 = y.gK.compose(y.gK.model('OfflineArtistTrackIds', { ids: y.gK.maybeNull(y.gK.array(y.gK.string)) }), q.X, b.p).actions((e) => ({
                    getIds: (0, y.L3)(function* (t, a) {
                        let { modelActionsLogger: i } = (0, y._$)(e);
                        if (e.loadingState !== A.G.PENDING)
                            try {
                                e.loadingState = A.G.PENDING;
                                let i = yield a.getArtistTrackIdsByUser(t);
                                ((e.ids = (0, y.wg)(i)), e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE));
                            } catch (t) {
                                (i.error(t), e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                            }
                    }),
                    reset() {
                        ((e.loadingState = A.G.IDLE), e.destroyItems([e.ids]));
                    },
                })),
                le = y.gK
                    .compose(y.gK.model('OfflineArtist', { id: y.gK.maybeNull(y.gK.string), meta: y.gK.maybeNull(rV), trackIds: r6, downloadedTracks: r8.b }), q.X, b.p)
                    .views((e) => ({
                        get isNotFound() {
                            return e.isResolved && !e.meta;
                        },
                    }))
                    .actions((e) => ({
                        setTracksCount: (t) => {
                            var a;
                            (null == (a = e.meta) ? void 0 : a.artist.counts) && (e.meta.artist.counts.tracks = t);
                        },
                        getArtist: (0, y.L3)(function* (t, a) {
                            let { modelActionsLogger: i } = (0, y._$)(e);
                            if (e.loadingState !== A.G.PENDING) {
                                e.id = t;
                                try {
                                    e.loadingState = A.G.PENDING;
                                    let i = yield a.getArtist(t);
                                    (i && (e.meta = (0, y.wg)({ artist: (0, r7.d)(i) })), e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (i.error(t), e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                }
                            }
                        }),
                        reset() {
                            ((e.id = null), (e.loadingState = A.G.IDLE), e.trackIds.reset(), e.downloadedTracks.reset(), e.destroyItems([e.meta]));
                        },
                    })),
                lt = y.gK
                    .compose(
                        y.gK.model('ArtistPage', {
                            id: y.gK.maybeNull(y.gK.string),
                            meta: y.gK.maybeNull(rV),
                            landing: rF,
                            deprecationTargetArtistId: y.gK.maybeNull(y.gK.number),
                            albumsSubpage: rJ,
                            fullTracksListSubpage: r5,
                            concertsSubpage: r0,
                            similarArtistsSubPage: r4,
                            clipsSubpage: rY,
                            familiarSubpage: r2,
                            commonSubPage: r9,
                            offlineArtist: le,
                            infoLoadingState: q.X,
                            infoErrorStatusCode: y.gK.maybeNull(y.gK.number),
                        }),
                        b.p,
                    )
                    .views((e) => {
                        let t = {
                            get isInfoNotFound() {
                                return e.infoLoadingState.isRejected && (e.infoErrorStatusCode === K.X1.NOT_FOUND || e.infoErrorStatusCode === K.X1.BAD_REQUEST);
                            },
                            get isInfoSomethingWentWrong() {
                                return e.infoLoadingState.isRejected && !t.isInfoNotFound;
                            },
                            get selfLink() {
                                if (!e.id) return '';
                                let { href: t } = (0, eL.u)('/artist/:artistId', { params: { artistId: e.id } });
                                return t;
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getInfo: (0, y.L3)(function* (t) {
                            let { artistId: a, preloadedArtist: i } = t,
                                { artistsResource: r, modelActionsLogger: l } = (0, y._$)(e);
                            if (((e.id = a), e.infoLoadingState.loadingState !== A.G.PENDING))
                                try {
                                    var s, n, o, d, g, u, c;
                                    let t;
                                    e.infoLoadingState.loadingState = A.G.PENDING;
                                    let l = i;
                                    l || (l = yield r.getInfo({ artistId: a }));
                                    let { artist: m, deprecation: p } = l;
                                    if (null == p ? void 0 : p.targetArtistId) {
                                        e.deprecationTargetArtistId = p.targetArtistId;
                                        return;
                                    }
                                    ((e.commonSubPage.artistName = m.name),
                                        (e.meta = (0, y.wg)(
                                            ((o = l),
                                            (0, y.wg)({
                                                artist: (0, ee.a)({ artist: o.artist, trailer: o.trailer, isComposer: o.artistType === rB.o.COMPOSER }),
                                                donationUrl: rW(null == (d = o.donation) ? void 0 : d.tipUrl) ? (null == (g = o.donation) ? void 0 : g.tipUrl) : void 0,
                                                lastMonthListeners: null == (u = o.stats) ? void 0 : u.lastMonthListeners,
                                                brandedButton: o.brandedButton ? ((t = o.brandedButton), (0, y.wg)({ title: t.title, url: t.action.weblink })) : void 0,
                                                covers:
                                                    null == (c = o.covers)
                                                        ? void 0
                                                        : c.map((e) => {
                                                              var t;
                                                              return null != (t = e.uri) ? t : '';
                                                          }),
                                            })),
                                        )),
                                        (null == (n = e.meta) || null == (s = n.artist) ? void 0 : s.resolveAllDisclaimers) &&
                                            (yield e.meta.artist.resolveAllDisclaimers()),
                                        e.infoLoadingState.loadingState !== A.G.IDLE && (e.infoLoadingState.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (l.error(t),
                                        t instanceof K.GX && (e.infoErrorStatusCode = t.statusCode),
                                        e.infoLoadingState.loadingState !== A.G.IDLE && (e.infoLoadingState.loadingState = A.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.infoLoadingState.loadingState = A.G.IDLE),
                                e.landing.reset(),
                                (e.id = null),
                                (e.deprecationTargetArtistId = null),
                                e.destroyItems([e.meta]));
                        },
                    }));
            var la = a(31661),
                li = a(93230);
            let lr = (e) => !!e && (e === li.x.ASC || e === li.x.DESC);
            var ll = a(7364);
            let ls = y.gK.compose(y.gK.model('UpcomingAlbums', { items: y.gK.maybeNull(y.gK.array(tK)) }), b.p, q.X).actions((e) => ({
                    reset() {
                        ((e.loadingState = A.G.IDLE), e.destroyItems([e.items]));
                    },
                })),
                ln = y.gK
                    .compose(y.gK.model('CollectionAlbumsPage', { sort: y.gK.maybeNull(ll.w), pagesLoader: (0, rq.I)(eI.J), upcomingAlbums: ls }), b.p)
                    .views((e) => {
                        let t = {
                            get isAlbumsLoading() {
                                return !e.pagesLoader.isSomePageResolved;
                            },
                            get isLoading() {
                                return t.isAlbumsLoading || e.upcomingAlbums.isNeededToLoad || e.upcomingAlbums.isLoading;
                            },
                            get isUpcomingAlbumsLoading() {
                                return e.upcomingAlbums.isNeededToLoad || e.upcomingAlbums.isLoading;
                            },
                            get isUpcomingAlbumsEmpty() {
                                return !t.isUpcomingAlbumsLoading && (!e.upcomingAlbums.items || 0 === e.upcomingAlbums.items.length);
                            },
                            get isAlbumsEmpty() {
                                return e.pagesLoader.isEmpty;
                            },
                            get isNeededToLoad() {
                                return e.pagesLoader.isNeedToMakeInitialRequest;
                            },
                            get isResolved() {
                                return e.pagesLoader.isSomePageResolved;
                            },
                            get items() {
                                var a;
                                return null != (a = e.pagesLoader.items) ? a : [];
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getData: (0, y.L3)(function* (t) {
                            let { userId: a, page: i = 0, pageSize: r = 20, sortBy: l, sortOrder: s, metaType: n } = t,
                                { usersResource: o, modelActionsLogger: d } = (0, y._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(i)) {
                                ((e.sort = null), (0, la.W)(l) && lr(s) && (e.sort = (0, y.wg)({ sortBy: l, sortOrder: s })));
                                try {
                                    var g, u;
                                    e.pagesLoader.setPageState(i, A.G.PENDING);
                                    let t = yield o.getLikedAlbums({ userId: a, page: i, pageSize: r, sortBy: l, sortOrder: s, metaType: n }),
                                        d =
                                            null !=
                                            (u =
                                                null == (g = t.albums)
                                                    ? void 0
                                                    : g.map((e) => {
                                                          let { album: t } = e;
                                                          return (0, eW.p)(t);
                                                      }))
                                                ? u
                                                : [];
                                    e.pagesLoader.setItems(d, { page: i, pager: { page: i, perPage: r, total: t.pager.total } });
                                } catch (t) {
                                    (d.error(t), e.pagesLoader.setItems(null, { responseStatus: r$.F.ERROR, page: i }));
                                }
                            }
                        }),
                        getPresaves: (0, y.L3)(function* (t) {
                            let { userId: a } = t,
                                { usersResource: i, modelActionsLogger: r } = (0, y._$)(e);
                            if (!e.upcomingAlbums.isLoading)
                                try {
                                    var l;
                                    e.upcomingAlbums.loadingState = A.G.PENDING;
                                    let t = yield i.getPresaves({ userId: a, includeReleased: !1, includeUpcoming: !0 });
                                    ((e.upcomingAlbums.items = (0, y.wg)(null == (l = t.upcomingAlbums) ? void 0 : l.map(ti))),
                                        e.upcomingAlbumsLoadingState !== A.G.IDLE && (e.upcomingAlbums.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (r.error(t), e.upcomingAlbums.isNeededToLoad || (e.upcomingAlbums.loadingState = A.G.REJECT));
                                }
                        }),
                        reset() {
                            (e.pagesLoader.reset(), e.upcomingAlbums.reset(), e.destroyItems([e.sort]));
                        },
                    })),
                lo = y.gK.compose(y.gK.model('TopArtists', { items: y.gK.array(a3) }), b.p, q.X).actions((e) => ({
                    reset() {
                        ((e.loadingState = A.G.IDLE), e.destroyItems([e.items]));
                    },
                })),
                ld = y.gK
                    .compose(y.gK.model('CollectionArtistsPage', { sort: y.gK.maybeNull(ll.w), pagesLoader: (0, rq.I)(eK.P), topArtists: lo }), b.p)
                    .views((e) => ({
                        get isLoadingTopArtists() {
                            return e.topArtists.isNeededToLoad || e.topArtists.isLoading;
                        },
                        get isShimmerVisible() {
                            return !e.pagesLoader.isSomePageResolved;
                        },
                        get isNeededToLoad() {
                            return e.pagesLoader.isNeedToMakeInitialRequest;
                        },
                        get isRejected() {
                            return e.pagesLoader.isInitialRequestRejected;
                        },
                        get isResolved() {
                            return e.pagesLoader.isSomePageResolved;
                        },
                        get requestsCount() {
                            return e.pagesLoader.requestsCount;
                        },
                        get items() {
                            var t;
                            return null != (t = e.pagesLoader.items) ? t : [];
                        },
                    }))
                    .actions((e) => ({
                        getDataTopArtists: (0, y.L3)(function* () {
                            let { personalResource: t, modelActionsLogger: a } = (0, y._$)(e);
                            try {
                                var i, r;
                                e.topArtists.loadingState = A.G.PENDING;
                                let a = yield t.getTopArtists();
                                ((e.topArtists.items = (0, y.wg)(
                                    null !=
                                        (r =
                                            null == (i = a.artists)
                                                ? void 0
                                                : i.map((e) =>
                                                      ((e) => {
                                                          let t = (0, ee.a)({ artist: e.artist }),
                                                              a = (0, tu.w)(e.top);
                                                          return (0, y.wg)({ artist: t, listenTimeSeconds: e.listenTimeSeconds, top: a });
                                                      })(e),
                                                  ))
                                        ? r
                                        : [],
                                )),
                                    (e.topArtists.loadingState = A.G.RESOLVE));
                            } catch (t) {
                                (a.error(t), (e.topArtists.loadingState = A.G.REJECT));
                            }
                        }),
                        getData: (0, y.L3)(function* (t) {
                            let { userId: a, page: i = 0, pageSize: r = 20, sortBy: l, sortOrder: s } = t,
                                { usersResource: n, modelActionsLogger: o } = (0, y._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(i)) {
                                ((e.sort = null), (0, la.W)(l) && lr(s) && (e.sort = (0, y.wg)({ sortBy: l, sortOrder: s })));
                                try {
                                    var d, g;
                                    e.pagesLoader.setPageState(i, A.G.PENDING);
                                    let t = yield n.getLikedArtists({ userId: a, page: i, pageSize: r, sortBy: l, sortOrder: s }),
                                        o = null != (g = null == (d = t.artists) ? void 0 : d.map(r7.d)) ? g : [];
                                    e.pagesLoader.setItems(o, { page: i, pager: { page: i, perPage: r, total: t.pager.total } });
                                } catch (t) {
                                    (o.error(t), e.pagesLoader.setItems(null, { responseStatus: r$.F.ERROR, page: i }));
                                }
                            }
                        }),
                        reset() {
                            (e.topArtists.reset(), e.pagesLoader.reset(), (e.sort = null));
                        },
                    })),
                lg = (e) => {
                    var t;
                    let a = null == (t = e.artists) ? void 0 : t.map((e) => (0, ee.a)({ artist: e }));
                    return (0, y.wg)({
                        ...((e) => {
                            let { available: t, disclaimers: a } = (0, e8.f)(e);
                            return (0, y.wg)({
                                clipId: e.clipId,
                                title: e.title,
                                thumbnail: e.thumbnail,
                                duration: e.duration,
                                previewUrl: e.previewUrl,
                                isAvailable: t,
                                version: e.version,
                                disclaimers: a,
                            });
                        })(e),
                        artists: a,
                    });
                };
            var lu = a(66911),
                lc = a(23341);
            let lm = y.gK
                    .compose(
                        y.gK.model('CollectionClipsPage', {
                            items: y.gK.array(y.gK.maybeNull(aI)),
                            pager: y.gK.maybeNull(lc.j),
                            alreadyRequestedPages: y.gK.map(y.gK.number),
                            pendingPages: y.gK.map(y.gK.number),
                        }),
                        q.X,
                        b.p,
                    )
                    .views((e) => ({
                        get isEmpty() {
                            return e.isResolved && (!e.pager || 0 === e.pager.total);
                        },
                        get isLoaded() {
                            return e.isResolved || e.isRejected;
                        },
                    }))
                    .actions((e) => ({
                        setInitialShimmer() {
                            e.items = (0, y.wg)(Array.from({ length: 20 }, () => null));
                        },
                        getData: (0, y.L3)(function* (t) {
                            var a;
                            let { userId: i, page: r = 0, pageSize: l = 20 } = t,
                                { usersResource: s, modelActionsLogger: n } = (0, y._$)(e);
                            if (
                                !(
                                    (e.pager && e.items.length >= (null == (a = e.pager) ? void 0 : a.total)) ||
                                    (e.loadingState === A.G.PENDING && e.pendingPages.has(r.toString()))
                                ) &&
                                !e.alreadyRequestedPages.has(r.toString())
                            ) {
                                'number' == typeof r && e.alreadyRequestedPages.set(r.toString(), r);
                                try {
                                    ((e.loadingState = A.G.PENDING), e.pendingPages.set(r.toString(), r));
                                    let t = yield s.getLikedClips({ userId: i, page: r, pageSize: l }),
                                        a = { page: r, perPage: l, total: t.pager.total };
                                    if (t.clips) {
                                        let i = t.clips.map(lg);
                                        ((0, lu.I)({ items: e.items, mappedRawItems: i, page: r, pageSize: l }), (e.items = (0, y.wg)(e.items.slice(0, a.total))));
                                    }
                                    ((e.pager = (0, y.wg)(a)), (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (n.error(t), (e.loadingState = A.G.REJECT));
                                } finally {
                                    e.pendingPages.delete(r.toString());
                                }
                            }
                        }),
                        reset() {
                            ((e.loadingState = A.G.IDLE), (e.pager = null), e.alreadyRequestedPages.clear(), e.pendingPages.clear(), e.destroyItems([e.items]));
                        },
                    })),
                lp = y.gK
                    .compose(
                        y.gK.model('CollectionNonMusicPage', {
                            items: y.gK.array(y.gK.maybeNull(eI.J)),
                            pager: y.gK.maybeNull(lc.j),
                            alreadyRequestedPages: y.gK.map(y.gK.number),
                            pendingPages: y.gK.map(y.gK.number),
                            requestsCount: y.gK.maybeNull(y.gK.number),
                        }),
                        q.X,
                    )
                    .views((e) => ({
                        get isLoading() {
                            return e.isNeededToLoad || (e.loadingState === A.G.PENDING && 0 === e.items.length);
                        },
                        get isEmptyItems() {
                            var t;
                            return !!(!(null == (t = e.items) ? void 0 : t.length) && e.requestsCount);
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, y.L3)(function* (t) {
                            let { userId: a, page: i = 0, pageSize: r = 20, metaType: l } = t,
                                { usersResource: s, modelActionsLogger: n } = (0, y._$)(e);
                            if (!(e.loadingState === A.G.PENDING && e.pendingPages.has(''.concat(i))) && !e.alreadyRequestedPages.has(''.concat(i))) {
                                'number' == typeof i && e.alreadyRequestedPages.set(''.concat(i), i);
                                try {
                                    var o, d, g;
                                    ((e.loadingState = A.G.PENDING), e.pendingPages.set(''.concat(i), i));
                                    let t = yield s.getLikedAlbums({ userId: a, page: i, pageSize: r, metaType: l }),
                                        n = { page: i, perPage: r, total: t.pager.total };
                                    0 === e.items.length && (e.items = (0, y.wg)(Array.from({ length: n.total }, () => null)));
                                    let u =
                                        null !=
                                        (d =
                                            null == (o = t.albums)
                                                ? void 0
                                                : o.map((e) => {
                                                      let { album: t } = e;
                                                      return (0, eW.p)(t);
                                                  }))
                                            ? d
                                            : [];
                                    ((0, lu.I)({ items: e.items, mappedRawItems: u, page: i, pageSize: r }),
                                        (e.pager = (0, y.wg)(n)),
                                        (e.requestsCount = (null != (g = e.requestsCount) ? g : 0) + 1),
                                        e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (n.error(t), (e.loadingState = A.G.REJECT));
                                } finally {
                                    e.pendingPages.delete(''.concat(i));
                                }
                            }
                        }),
                        reset() {
                            ((e.loadingState = A.G.IDLE),
                                (e.items = (0, y.wg)([])),
                                e.pendingPages.clear(),
                                (e.pager = null),
                                e.alreadyRequestedPages.clear(),
                                (e.requestsCount = 0));
                        },
                    }));
            var ly = a(2215);
            let lv = (e) => ({ id: e.id, albumId: e.albumId, timestamp: e.timestamp }),
                lE = (e) => {
                    var t, a;
                    return (0, y.wg)({ ...(0, td.j)(e), tracks: null != (a = null == e || null == (t = e.tracks) ? void 0 : t.map(lv)) ? a : [] });
                };
            var lb = a(83176),
                lS = a(81423);
            let lI = (e, t, a, i) => {
                    if (a === i) return;
                    let r = e.findIndex((e) => (null == e ? void 0 : e.key) === a),
                        l = e.findIndex((e) => (null == e ? void 0 : e.key) === i);
                    if (r < 0 || l < 0 || r >= t.length || l >= t.length) return;
                    let s = e[r],
                        n = e[l];
                    if (s && n && !s.isFavouritePlaylist && !n.isFavouritePlaylist && !s.generatedPlaylistType && !n.generatedPlaylistType) return { from: r, to: l };
                },
                lK = (e, t) => e.length === t.length && e.every((e, a) => e === t[a]),
                lL = y.gK
                    .model('CollectionPlaylistsCreatedPage', {
                        sort: y.gK.maybeNull(ll.w),
                        pagesLoader: (0, rq.I)(lb.Z),
                        kinds: y.gK.array(y.gK.number),
                        isPlaylistMovePending: y.gK.optional(y.gK.boolean, !1),
                    })
                    .volatile(() => ({ loadGeneration: 0, pageRequests: new Map() }))
                    .views((e) => ({
                        get isShimmerVisible() {
                            return !e.pagesLoader.isSomePageResolved;
                        },
                        get isNeededToLoad() {
                            return !e.isPlaylistMovePending && e.pagesLoader.isNeedToMakeInitialRequest;
                        },
                        get isRejected() {
                            return e.pagesLoader.isInitialRequestRejected;
                        },
                        get isResolved() {
                            return e.pagesLoader.isSomePageResolved;
                        },
                        get requestsCount() {
                            return e.pagesLoader.requestsCount;
                        },
                        get isEmpty() {
                            return e.pagesLoader.isEmpty;
                        },
                        get isDragAndDropEnabled() {
                            let { experiments: t } = (0, v.M)(e);
                            return t.checkExperiment(E.z.WebNextCollectionPlaylistsDnD, 'on');
                        },
                        get items() {
                            var t;
                            return null != (t = e.pagesLoader.items) ? t : [];
                        },
                    }))
                    .actions((e) => {
                        let t = (0, y.L3)(function* (t, a) {
                                let { userId: i, page: r = 0, pageSize: l = lS.d, withLikesCount: s } = t,
                                    { usersResource: n, modelActionsLogger: o } = (0, y._$)(e);
                                try {
                                    if ((e.pagesLoader.setPageState(r, A.G.PENDING), 0 === e.kinds.length)) {
                                        let t = yield* (0, y.HN)(n.getPlaylistsKinds({ userId: i, addPlaylistWithLikes: !0 }));
                                        if (a !== e.loadGeneration) return;
                                        e.kinds = (0, y.wg)(t);
                                    }
                                    let t = r * l,
                                        o = e.kinds.slice(t, t + l),
                                        d = yield* (0, y.HN)(n.getPlaylistsByKinds({ userId: i, kinds: o, withLikesCount: s, withTracks: !0 }));
                                    if (a !== e.loadGeneration) return;
                                    let g = d.map(lE);
                                    e.pagesLoader.setItems(g, { page: r, pager: { page: r, perPage: l, total: e.kinds.length } });
                                } catch (t) {
                                    if (a !== e.loadGeneration) return;
                                    (o.error(t), e.pagesLoader.setItems(null, { responseStatus: r$.F.ERROR, page: r }));
                                }
                            }),
                            a = (a) => {
                                let { page: i = 0, pageSize: r = lS.d, ...l } = a,
                                    s = e.pageRequests.get(i);
                                if (s) return s;
                                if (!e.pagesLoader.isPageNeedToLoad(i) || (e.isPlaylistMovePending && 0 === e.kinds.length)) return Promise.resolve();
                                let n = t({ ...l, page: i, pageSize: r }, e.loadGeneration);
                                e.pageRequests.set(i, n);
                                let o = () => {
                                    e.pageRequests.get(i) === n && e.pageRequests.delete(i);
                                };
                                return (n.then(o, o), n);
                            },
                            i = (t, a) => {
                                if (!e.pagesLoader.items) return [];
                                let i = new Set(),
                                    r = Math.min(t, a),
                                    l = Math.max(t, a);
                                for (let t = r; t <= l; t++) e.pagesLoader.items[t] || i.add(Math.floor(t / lS.d));
                                return Array.from(i);
                            },
                            r = (0, y.L3)(function* (t, i, r) {
                                for (let s = 0; s < i.length; s += 2) {
                                    let n = i.slice(s, s + 2);
                                    for (let t of n) {
                                        var l;
                                        (null == (l = e.pagesLoader.pageStates) ? void 0 : l[t]) === A.G.REJECT && e.pagesLoader.setPageState(t, A.G.IDLE);
                                    }
                                    if ((yield Promise.all(n.map((e) => a({ userId: t, page: e, pageSize: lS.d }))), r !== e.loadGeneration || !e.isDragAndDropEnabled))
                                        return;
                                }
                                return !0;
                            }),
                            l = () => {
                                ((e.loadGeneration += 1), e.pageRequests.clear(), (e.sort = null), e.pagesLoader.reset(), (e.kinds = (0, y.wg)([])));
                            },
                            s = (0, y.L3)(function* (t, a, i, r, s, n) {
                                let { usersResource: o, modelActionsLogger: d } = (0, y._$)(e);
                                try {
                                    let d = yield* (0, y.HN)(o.getPlaylistsKinds({ userId: t, addPlaylistWithLikes: !0 }));
                                    if (n !== e.loadGeneration) return;
                                    if (!e.isDragAndDropEnabled) return void l();
                                    let g = ((e) => {
                                        let { currentKinds: t, optimisticKinds: a, originalKinds: i, serverKinds: r } = e,
                                            l = lK(t, a);
                                        return l && lK(r, a) ? 'keep-optimistic' : l && lK(r, i) ? 'rollback' : 'reset';
                                    })({ currentKinds: e.kinds, optimisticKinds: s, originalKinds: r, serverKinds: d });
                                    if ('keep-optimistic' === g) return r$.F.OK;
                                    if (
                                        'rollback' === g &&
                                        ((t, a, i) => {
                                            if (!e.pagesLoader.items) return !1;
                                            let r = e.pagesLoader.items.findIndex((e) => (null == e ? void 0 : e.key) === t),
                                                l = e.pagesLoader.items[r],
                                                s = e.kinds[r];
                                            if (r < 0 || !l || 'number' != typeof s || i[a] !== s) return !1;
                                            let n = (0, y.Yo)(l);
                                            return (
                                                e.pagesLoader.items.splice(a, 0, n),
                                                e.kinds.splice(r, 1),
                                                e.kinds.splice(a, 0, s),
                                                e.kinds.length === i.length && e.kinds.every((e, t) => e === i[t])
                                            );
                                        })(a, i, r)
                                    )
                                        return r$.F.ERROR;
                                } catch (t) {
                                    if (n !== e.loadGeneration) return;
                                    d.error(t);
                                }
                                return (l(), r$.F.ERROR);
                            }),
                            n = (0, y.L3)(function* (t, a) {
                                if (!e.isDragAndDropEnabled || e.isPlaylistMovePending || !e.pagesLoader.items) return;
                                let n = lI(e.pagesLoader.items, e.kinds, t, a);
                                if (!n) return;
                                let o = e.pagesLoader.items[n.from];
                                if (!o) return;
                                e.isPlaylistMovePending = !0;
                                let { usersResource: d, modelActionsLogger: g } = (0, y._$)(e),
                                    u = e.loadGeneration;
                                try {
                                    let c = i(n.from, n.to);
                                    if (c.length > 0) {
                                        let t;
                                        try {
                                            t = yield* (0, y.HN)(r(o.uid, c, u));
                                        } catch (t) {
                                            if (u !== e.loadGeneration) return;
                                            return (g.error(t), r$.F.ERROR);
                                        }
                                        if (void 0 === t) return;
                                    }
                                    if (u !== e.loadGeneration || !e.isDragAndDropEnabled) return;
                                    let m = e.pagesLoader.items.findIndex((e) => (null == e ? void 0 : e.key) === a),
                                        p = e.pagesLoader.items[m],
                                        v = p
                                            ? ((e, t, a, i) => {
                                                  let r = lI(e, t, a, i);
                                                  if (!r) return;
                                                  let { from: l, to: s } = r,
                                                      n = Math.min(l, s),
                                                      o = Math.max(l, s);
                                                  if (e.slice(n, o + 1).every((e) => !!e && !e.isFavouritePlaylist && !e.generatedPlaylistType))
                                                      return { from: l, to: s };
                                              })(e.pagesLoader.items, e.kinds, t, p.key)
                                            : void 0;
                                    if (!v) return i(n.from, n.to).length > 0 ? r$.F.ERROR : void 0;
                                    let { from: E, to: b } = v,
                                        S = e.pagesLoader.items[E],
                                        I = e.kinds[E];
                                    if (!S || 'number' != typeof I) return;
                                    let K = S.uid,
                                        L = e.kinds.slice(),
                                        T = (0, y.Yo)(S);
                                    (e.pagesLoader.items.splice(b, 0, T), e.kinds.splice(E, 1), e.kinds.splice(b, 0, I));
                                    let h = e.kinds.slice();
                                    if (!e.isDragAndDropEnabled) return void l();
                                    try {
                                        let e = yield* (0, y.HN)(d.changePlaylistPosition({ userId: K, playlistKind: I, from: E, to: b }));
                                        if ('ok' !== e) throw Error('Не удалось изменить позицию плейлиста');
                                        return r$.F.OK;
                                    } catch (a) {
                                        if ((g.error(a), u !== e.loadGeneration)) return;
                                        if (!e.isDragAndDropEnabled) return void l();
                                        return yield* (0, y.HN)(s(K, t, E, L, h, u));
                                    }
                                } catch (e) {
                                    return (g.error(e), l(), r$.F.ERROR);
                                } finally {
                                    e.isPlaylistMovePending = !1;
                                }
                            });
                        return { getData: a, movePlaylist: n, reset: l };
                    }),
                lT = y.gK
                    .model('CollectionPlaylistsLikedPage', { sort: y.gK.maybeNull(ll.w), pagesLoader: (0, rq.I)(tN.$) })
                    .views((e) => ({
                        get isShimmerVisible() {
                            return !e.pagesLoader.isSomePageResolved;
                        },
                        get isNeededToLoad() {
                            return e.pagesLoader.isNeedToMakeInitialRequest;
                        },
                        get isRejected() {
                            return e.pagesLoader.isInitialRequestRejected;
                        },
                        get isResolved() {
                            return e.pagesLoader.isSomePageResolved;
                        },
                        get requestsCount() {
                            return e.pagesLoader.requestsCount;
                        },
                        get isEmpty() {
                            return e.pagesLoader.isEmpty;
                        },
                        get items() {
                            var t;
                            return null != (t = e.pagesLoader.items) ? t : [];
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, y.L3)(function* (t) {
                            let { userId: a, page: i = 0, pageSize: r = 20, sortBy: l, sortOrder: s, playlistMetaType: n, withTracks: o } = t;
                            if (!e.pagesLoader.isPageNeedToLoad(i)) return;
                            let { usersResource: d, modelActionsLogger: g } = (0, y._$)(e);
                            ((e.sort = null), (0, la.W)(l) && lr(s) && (e.sort = (0, y.wg)({ sortBy: l, sortOrder: s })));
                            try {
                                e.pagesLoader.setPageState(i, A.G.PENDING);
                                let { likedPlaylists: t, pager: g } = yield d.getLikedPlaylists({
                                        userId: a,
                                        page: i,
                                        pageSize: r,
                                        sortBy: l,
                                        sortOrder: s,
                                        playlistMetaType: n,
                                        withTracks: o,
                                    }),
                                    u = t.map((e) => {
                                        let { playlist: t } = e;
                                        return (0, td.j)(t);
                                    });
                                e.pagesLoader.setItems(u, { page: i, pager: g });
                            } catch (t) {
                                (g.error(t), e.pagesLoader.setItems(null, { responseStatus: r$.F.ERROR, page: i }));
                            }
                        }),
                        reset() {
                            ((e.sort = null), e.pagesLoader.reset());
                        },
                    })),
                lh = y.gK
                    .model('CollectionPlaylists', {
                        playlistsLiked: lT,
                        playlistsCreated: lL,
                        activeTabIndex: y.gK.number,
                        tabs: y.gK.array(y.gK.number),
                        tabIndexElement: y.gK.maybe(y.gK.string),
                    })
                    .views((e) => ({
                        get isLikedTabActive() {
                            return e.activeTabIndex === ly.a.LIKED;
                        },
                        get isCreatedTabActive() {
                            return e.activeTabIndex === ly.a.CREATED;
                        },
                        get activePlaylistsModel() {
                            switch (e.activeTabIndex) {
                                case ly.a.CREATED:
                                    return e.playlistsCreated;
                                case ly.a.LIKED:
                                    return e.playlistsLiked;
                                default:
                                    return e.playlistsCreated;
                            }
                        },
                        get isEmptyLikedTab() {
                            return 0 === e.playlistsLiked.items.length;
                        },
                    }))
                    .actions((e) => ({
                        setActiveTabIndex(t) {
                            e.activeTabIndex = t;
                        },
                        setTabIndexElement(t) {
                            e.tabIndexElement = t;
                        },
                        reset() {
                            (e.playlistsLiked.reset(), e.playlistsCreated.reset(), (e.activeTabIndex = ly.a.CREATED));
                        },
                    })),
                lf = (e) => (0, y.wg)({ type: e.type, track: (0, e5.v)(e.track), album: e.album && (0, eW.p)(e.album) }),
                lA = y.gK.model('ShelfLikedItem', { type: y.gK.string, track: $.v, album: y.gK.maybe(eI.J) }),
                lN = y.gK
                    .compose(
                        y.gK.model('CollectionShelfLiked', {
                            title: y.gK.maybeNull(y.gK.string),
                            typeForFrom: y.gK.maybeNull(y.gK.string),
                            entities: y.gK.maybeNull(y.gK.array(lA)),
                            pager: y.gK.maybeNull(lc.j),
                        }),
                        q.X,
                    )
                    .views((e) => ({
                        get isLoading() {
                            return e.isNeededToLoad || e.loadingState === A.G.PENDING;
                        },
                        get isEmpty() {
                            var t;
                            return e.isResolved && (null == (t = e.entities) ? void 0 : t.length) === 0;
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, y.L3)(function* () {
                            let { nonMusicResource: t, modelActionsLogger: a } = (0, y._$)(e);
                            if (e.loadingState !== A.G.PENDING)
                                try {
                                    var i;
                                    e.loadingState = A.G.PENDING;
                                    let a = yield t.getShelfLiked();
                                    ((e.title = a.title),
                                        (e.typeForFrom = null != (i = a.typeForFrom) ? i : null),
                                        (e.pager = (0, y.wg)(a.pager)),
                                        (e.entities = (0, y.wg)(a.entities ? a.entities.map(lf) : [])),
                                        (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (a.error(t), (e.loadingState = A.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.entities = null), (e.title = null), (e.typeForFrom = null), (e.pager = null), (e.loadingState = A.G.IDLE));
                        },
                    }));
            var lR = a(50672),
                lk = a(62115);
            let lC = y.gK.model('CaseForms', {
                    nominative: y.gK.optional(y.gK.string, ''),
                    genitive: y.gK.optional(y.gK.string, ''),
                    dative: y.gK.optional(y.gK.string, ''),
                    accusative: y.gK.optional(y.gK.string, ''),
                    instrumental: y.gK.optional(y.gK.string, ''),
                    prepositional: y.gK.optional(y.gK.string, ''),
                }),
                lP = y.gK.model('PlaylistMadeForUser', { caseForms: y.gK.maybeNull(lC) });
            var lD = a(32144);
            let l_ = y.gK.model('PlaylistOwner', {
                    uid: y.gK.number,
                    login: y.gK.string,
                    name: y.gK.string,
                    sex: y.gK.enumeration(Object.values(lD.U)),
                    verified: y.gK.boolean,
                }),
                lw = y.gK.model('PlaylistTag', { id: y.gK.string, value: y.gK.string }),
                lO = tN.$.props({
                    owner: y.gK.maybe(l_),
                    modified: y.gK.string,
                    description: y.gK.maybe(y.gK.string),
                    tags: y.gK.maybeNull(y.gK.array(lw)),
                    madeForUser: y.gK.maybeNull(lP),
                })
                    .views((e) => ({
                        get seeds() {
                            return ['playlist:'.concat(e.uid, '_').concat(e.kind)];
                        },
                        get tagsString() {
                            let { experiments: t } = (0, v.M)(e);
                            if (!t.checkExperiment(E.z.WebEditorsFeatures, 'on') || !Array.isArray(e.tags) || !e.tags.length) return null;
                            return e.tags.map((e) => e.value).join(', ');
                        },
                    }))
                    .actions((e) => ({
                        changeDescription: (0, y.L3)(function* (t) {
                            if (!(0, y._n)(e)) return r$.F.ERROR;
                            if (e.description === t) return r$.F.OK;
                            if (t.length > lk.i) return r$.F.ERROR;
                            let { usersResource: a, modelActionsLogger: i } = (0, y._$)(e);
                            if (e.canUserChange) {
                                let r = e.description;
                                e.description = t;
                                try {
                                    let i = yield a.changePlaylistDescription({ description: t, userId: e.uid, playlistKind: e.kind });
                                    return ((e.description = i.description), r$.F.OK);
                                } catch (t) {
                                    ((e.description = r), i.error(t));
                                }
                            }
                            return r$.F.ERROR;
                        }),
                        changePlaylistCover: (0, y.L3)(function* (t) {
                            if (!(0, y._n)(e)) return r$.F.ERROR;
                            let { usersResource: a, modelActionsLogger: i } = (0, y._$)(e);
                            try {
                                let i = yield a.uploadPlaylistCover({ userId: e.uid, formData: t, playlistKind: e.kind });
                                return ((e.coverUri = i.cover.uri), r$.F.OK);
                            } catch (e) {
                                i.error(e);
                            }
                            return r$.F.ERROR;
                        }),
                    }))
                    .named('PlaylistMeta'),
                lG = y.gK
                    .compose(
                        y.gK.model('CollectionShelfNewEpisodes', {
                            title: y.gK.maybeNull(y.gK.string),
                            typeForFrom: y.gK.maybeNull(y.gK.string),
                            playlist: y.gK.maybeNull(lO),
                            tracks: y.gK.maybeNull(y.gK.array($.v)),
                        }),
                        q.X,
                    )
                    .views((e) => ({
                        get withPlaylist() {
                            return !!(e.playlist && e.playlist.kind && e.playlist.isAvailable && e.playlist.uuid);
                        },
                        get isLoading() {
                            return e.isNeededToLoad || e.loadingState === A.G.PENDING;
                        },
                        get isEmpty() {
                            return e.isResolved && (!e.tracks || 0 === e.tracks.length);
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, y.L3)(function* () {
                            let { nonMusicResource: t, modelActionsLogger: a } = (0, y._$)(e);
                            if (e.loadingState !== A.G.PENDING)
                                try {
                                    var i;
                                    e.loadingState = A.G.PENDING;
                                    let a = yield t.getNewEpisodes();
                                    e.title = a.title;
                                    let r = a.blocks[0];
                                    ((null == r ? void 0 : r.typeForFrom) && (e.typeForFrom = r.typeForFrom),
                                        (null == r || null == (i = r.entities[0]) ? void 0 : i.playlist) && (e.playlist = (0, lR.Z)(r.entities[0].playlist)),
                                        (null == r ? void 0 : r.entities) && (e.tracks = (0, y.wg)(r.entities.filter((e) => e.track).map((e) => (0, e5.v)(e.track)))),
                                        (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (a.error(t), (e.loadingState = A.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.title = null), (e.playlist = null), (e.typeForFrom = null), (e.tracks = null), (e.loadingState = A.G.IDLE));
                        },
                    })),
                lM = (e) => (0, y.wg)({ type: e.type, album: e.album && (0, eW.p)(e.album), playlist: e.playlist && (0, lR.Z)(e.playlist), track: (0, e5.v)(e.track) }),
                lU = y.gK.model('ShelfRecentlyPlayedItem', { type: y.gK.string, album: y.gK.maybe(eI.J), playlist: y.gK.maybe(ew.I), track: $.v }),
                lF = y.gK
                    .compose(
                        y.gK.model('CollectionShelfRecentlyPlayed', {
                            title: y.gK.maybeNull(y.gK.string),
                            typeForFrom: y.gK.maybeNull(y.gK.string),
                            entities: y.gK.maybeNull(y.gK.array(lU)),
                            pager: y.gK.maybeNull(lc.j),
                        }),
                        q.X,
                    )
                    .views((e) => ({
                        get isLoading() {
                            return e.isNeededToLoad || e.loadingState === A.G.PENDING;
                        },
                        get isEmpty() {
                            return !!(e.isResolved && e.entities && 0 === e.entities.length);
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, y.L3)(function* () {
                            let { nonMusicResource: t, modelActionsLogger: a } = (0, y._$)(e);
                            if (e.loadingState !== A.G.PENDING)
                                try {
                                    var i;
                                    e.loadingState = A.G.PENDING;
                                    let a = yield t.getShelfRecentlyPlayed();
                                    ((e.title = a.title),
                                        (e.typeForFrom = null != (i = a.typeForFrom) ? i : null),
                                        (e.pager = (0, y.wg)(a.pager)),
                                        (e.entities = (0, y.wg)(a.entities.map(lM))),
                                        (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (a.error(t), (e.loadingState = A.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.entities = null), (e.title = null), (e.typeForFrom = null), (e.pager = null), (e.loadingState = A.G.IDLE));
                        },
                    })),
                lx = y.gK
                    .model('CollectionShelfPage', { recentlyPlayed: lF, newEpisodes: lG, liked: lN })
                    .views((e) => ({
                        get isLoading() {
                            return e.recentlyPlayed.isLoading && e.liked.isLoading;
                        },
                        get isRejected() {
                            return e.recentlyPlayed.isRejected && e.liked.isRejected;
                        },
                        get isResolved() {
                            return e.recentlyPlayed.isResolved && e.liked.isResolved;
                        },
                        get isIdle() {
                            return e.recentlyPlayed.loadingState === A.G.IDLE && e.liked.loadingState === A.G.IDLE;
                        },
                        get hasRecentlyPlayed() {
                            var t;
                            return e.recentlyPlayed.isLoading || ((null == (t = e.recentlyPlayed.entities) ? void 0 : t.length) || 0) > 0;
                        },
                        get hasLiked() {
                            var a;
                            return e.liked.isLoading || ((null == (a = e.liked.entities) ? void 0 : a.length) || 0) > 0;
                        },
                    }))
                    .actions((e) => ({
                        reset() {
                            (e.recentlyPlayed.reset(), e.liked.reset());
                        },
                    })),
                lV = y.gK
                    .compose(y.gK.model('CollectionVibeRoomsPage', { items: y.gK.array(y.gK.maybeNull(a5.b)) }), q.X, b.p)
                    .views((e) => ({
                        get isEnabled() {
                            let { experiments: t } = (0, v.M)(e);
                            return t.checkExperiment(E.z.WebNextWaveForTwo, 'on');
                        },
                        get isLoading() {
                            return e.isNeededToLoad || (e.loadingState === A.G.PENDING && 0 === e.items.length);
                        },
                        get isEmptyItems() {
                            var t;
                            return !(null == (t = e.items) ? void 0 : t.length);
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, y.L3)(function* () {
                            let { modelActionsLogger: t, waveResource: a } = (0, y._$)(e);
                            if (e.loadingState !== A.G.PENDING)
                                try {
                                    e.loadingState = A.G.PENDING;
                                    let t = yield a.getRooms();
                                    ((e.items = (0, y.wg)(t.map(tm.Q))), (e.loadingState = A.G.RESOLVE));
                                } catch (a) {
                                    (t.error(a), (e.loadingState = A.G.REJECT));
                                }
                        }),
                        deleteRoomFromItems(t) {
                            var a;
                            e.items = (0, y.wg)(null == (a = e.items) ? void 0 : a.filter((e) => (null == e ? void 0 : e.id) !== t));
                        },
                        reset() {
                            ((e.loadingState = A.G.IDLE), e.destroyItems([e.items]));
                        },
                    })),
                lB = y.gK
                    .compose(y.gK.model('CollectionDislikesPageArtists', { items: y.gK.maybeNull(y.gK.array(eK.P)) }), q.X)
                    .views((e) => {
                        let t = {
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === A.G.PENDING;
                            },
                            get isEmpty() {
                                var a;
                                return !t.isLoading && (null == (a = e.items) ? void 0 : a.length) === 0;
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getData: (0, y.L3)(function* () {
                            let { usersResource: t, modelActionsLogger: a } = (0, y._$)(e);
                            if (!(0, y._n)(e)) return null;
                            let { user: i } = (0, v.M)(e);
                            if (e.loadingState === A.G.PENDING) return null;
                            if (((e.loadingState = A.G.PENDING), i.account.data.uid))
                                try {
                                    let a = yield t.getDislikedArtists({ userId: i.account.data.uid });
                                    return ((e.items = (0, y.wg)((a || []).map(r7.d))), e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE), a);
                                } catch (t) {
                                    (a.error(t), e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                }
                            return ((e.loadingState = A.G.REJECT), null);
                        }),
                        reset() {
                            ((e.loadingState = A.G.IDLE), (e.items = null));
                        },
                    })),
                lj = y.gK.model('CollectionDislikesPageTracksItem', { id: y.gK.string, loadingState: y.gK.enumeration(Object.values(A.G)), data: y.gK.maybeNull($.v) }),
                lW = y.gK
                    .compose(y.gK.model('CollectionDislikesPageTracks', { items: y.gK.maybeNull(y.gK.array(lj)) }), q.X)
                    .views((e) => {
                        let t = {
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === A.G.PENDING;
                            },
                            get isEmpty() {
                                var a;
                                return !t.isLoading && (null == (a = e.items) ? void 0 : a.length) === 0;
                            },
                            get sonataEntitiesData() {
                                var i, r;
                                return null != (r = null == (i = e.items) ? void 0 : i.map((e) => (0, ej.l)(e.id))) ? r : [];
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getData: (0, y.L3)(function* () {
                            let { usersResource: t, modelActionsLogger: a } = (0, y._$)(e),
                                { user: i } = (0, v.M)(e);
                            if (i.account.data.uid && e.loadingState !== A.G.PENDING) {
                                e.loadingState = A.G.PENDING;
                                try {
                                    let {
                                            library: { tracks: a },
                                        } = yield t.getDislikedTracks({ userId: i.account.data.uid }),
                                        r = a.map((e) => {
                                            let { id: t, albumId: a } = e;
                                            return { id: String((0, F.V)(t, a)), loadingState: A.G.IDLE };
                                        });
                                    ((e.items = (0, y.wg)(r)), (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (a.error(t), e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                }
                            }
                        }),
                        getTracksByRange: (0, y.L3)(function* (t, a) {
                            var i;
                            let { tracksResource: r, modelActionsLogger: l } = (0, y._$)(e);
                            if (!(null == (i = e.items) ? void 0 : i.length)) return null;
                            ((t = Math.max(0, t)), (a = Math.min(a, e.items.length)));
                            let s = ((e, t, a) => {
                                let i = [];
                                for (let s = t; s <= a; s++) {
                                    var r, l;
                                    ((null == (r = e[s]) ? void 0 : r.loadingState) === A.G.IDLE || (null == (l = e[s]) ? void 0 : l.loadingState) === A.G.REJECT) &&
                                        i.push(s);
                                }
                                return i;
                            })(e.items, t, a);
                            try {
                                let t,
                                    a =
                                        ((t = e.items),
                                        s.map((e) => {
                                            let a = t[e];
                                            return String(null == a ? void 0 : a.id);
                                        }));
                                if (!a.length) return null;
                                s.forEach((t) => {
                                    var a;
                                    let i = null == (a = e.items) ? void 0 : a[t];
                                    i && (i.loadingState = A.G.PENDING);
                                });
                                let i = yield r.getTracksMeta({ trackIds: a, withProgress: !0 });
                                s.forEach((t, a) => {
                                    var r;
                                    let l = null == i ? void 0 : i[a];
                                    (null == (r = e.items) ? void 0 : r[t]) && l && (e.items[t] = { id: String(l.id), data: (0, e5.v)(l), loadingState: A.G.RESOLVE });
                                });
                            } catch (t) {
                                (l.error(t),
                                    s.forEach((t) => {
                                        var a;
                                        let i = null == (a = e.items) ? void 0 : a[t];
                                        i && (i.loadingState = A.G.REJECT);
                                    }));
                            }
                            return null;
                        }),
                        reset() {
                            ((e.loadingState = A.G.IDLE), (e.items = null));
                        },
                    })),
                l$ = y.gK
                    .model('CollectionDislikesPage', { artists: lB, tracks: lW })
                    .views((e) => ({
                        get isNeededToLoad() {
                            return e.tracks.isNeededToLoad && e.artists.isNeededToLoad;
                        },
                        get isLoading() {
                            return e.tracks.isLoading && e.artists.isLoading;
                        },
                        get isResolved() {
                            return e.tracks.isResolved && e.artists.isResolved;
                        },
                    }))
                    .actions((e) => ({
                        reset() {
                            (e.artists.reset(), e.tracks.reset());
                        },
                    }));
            var lq = a(71104);
            let lX = y.gK
                    .model('CollectionKidsAlbumsPage', { pagesLoader: (0, rq.I)(eI.J) })
                    .views((e) => {
                        let t = {
                            get isShimmerVisible() {
                                return !e.pagesLoader.isSomePageResolved;
                            },
                            get isNeededToLoad() {
                                return e.pagesLoader.isNeedToMakeInitialRequest;
                            },
                            get isRejected() {
                                return e.pagesLoader.isInitialRequestRejected;
                            },
                            get isEmpty() {
                                return e.pagesLoader.isEmpty;
                            },
                            get isResolved() {
                                return e.pagesLoader.isSomePageResolved;
                            },
                            get requestsCount() {
                                return e.pagesLoader.requestsCount;
                            },
                            get items() {
                                var a;
                                return null != (a = e.pagesLoader.items) ? a : [];
                            },
                            get shouldShowContent() {
                                return t.isShimmerVisible || t.items.length > 0;
                            },
                            get loadedItems() {
                                var i, r;
                                return null != (r = null == (i = e.pagesLoader.items) ? void 0 : i.filter((e) => null !== e)) ? r : [];
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getData: (0, y.L3)(function* (t) {
                            let { pageSize: a = lq.c, page: i = 0 } = t,
                                { landingBlocksResource: r, modelActionsLogger: l } = (0, y._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(i))
                                try {
                                    e.pagesLoader.setPageState(i, A.G.PENDING);
                                    let t = yield r.getCollectionKidsAlbumsLiked({ page: i, pageSize: a }),
                                        l = t.items.map((e) => tn(e.data).data);
                                    e.pagesLoader.setItems(l, { page: i, pager: t.pager });
                                } catch (t) {
                                    (l.error(t), e.pagesLoader.setItems(null, { responseStatus: r$.F.ERROR, page: i }));
                                }
                        }),
                        reset() {
                            e.pagesLoader.reset();
                        },
                    })),
                lJ = y.gK
                    .model('CollectionKidsPlaylistsPage', { pagesLoader: (0, rq.I)(ew.I) })
                    .views((e) => {
                        let t = {
                            get isShimmerVisible() {
                                return !e.pagesLoader.isSomePageResolved;
                            },
                            get isNeededToLoad() {
                                return e.pagesLoader.isNeedToMakeInitialRequest;
                            },
                            get isRejected() {
                                return e.pagesLoader.isInitialRequestRejected;
                            },
                            get isEmpty() {
                                return e.pagesLoader.isEmpty;
                            },
                            get isResolved() {
                                return e.pagesLoader.isSomePageResolved;
                            },
                            get requestsCount() {
                                return e.pagesLoader.requestsCount;
                            },
                            get items() {
                                var a;
                                return null != (a = e.pagesLoader.items) ? a : [];
                            },
                            get shouldShowContent() {
                                return t.isShimmerVisible || t.items.length > 0;
                            },
                            get loadedItems() {
                                var i, r;
                                return null != (r = null == (i = e.pagesLoader.items) ? void 0 : i.filter((e) => null !== e)) ? r : [];
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getData: (0, y.L3)(function* (t) {
                            let { pageSize: a = lq.c, page: i = 0 } = t,
                                { landingBlocksResource: r, modelActionsLogger: l } = (0, y._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(i))
                                try {
                                    e.pagesLoader.setPageState(i, A.G.PENDING);
                                    let t = yield r.getCollectionKidsPlaylistsLiked({ page: i, pageSize: a }),
                                        l = t.items.map((e) => ei(e.data).data);
                                    e.pagesLoader.setItems(l, { page: i, pager: t.pager });
                                } catch (t) {
                                    (l.error(t), e.pagesLoader.setItems(null, { responseStatus: r$.F.ERROR, page: i }));
                                }
                        }),
                        reset() {
                            e.pagesLoader.reset();
                        },
                    })),
                lY = y.gK
                    .model('CollectionKidsTracksPage', { pagesLoader: (0, rq.I)($.v) })
                    .views((e) => {
                        let t = {
                            get isShimmerVisible() {
                                return !e.pagesLoader.isSomePageResolved;
                            },
                            get isNeededToLoad() {
                                return e.pagesLoader.isNeedToMakeInitialRequest;
                            },
                            get isRejected() {
                                return e.pagesLoader.isInitialRequestRejected;
                            },
                            get isEmpty() {
                                return e.pagesLoader.isEmpty;
                            },
                            get isResolved() {
                                return e.pagesLoader.isSomePageResolved;
                            },
                            get requestsCount() {
                                return e.pagesLoader.requestsCount;
                            },
                            get items() {
                                var a;
                                return null != (a = e.pagesLoader.items) ? a : [];
                            },
                            get shouldShowContent() {
                                return t.isShimmerVisible || t.items.length > 0;
                            },
                            get loadedItems() {
                                var i, r;
                                return null != (r = null == (i = e.pagesLoader.items) ? void 0 : i.filter((e) => null !== e)) ? r : [];
                            },
                            get sonataEntitiesData() {
                                return t.loadedItems.map(r1.$);
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getData: (0, y.L3)(function* (t) {
                            let { pageSize: a = lq.c, page: i = 0 } = t,
                                { landingBlocksResource: r, modelActionsLogger: l } = (0, y._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(i))
                                try {
                                    e.pagesLoader.setPageState(i, A.G.PENDING);
                                    let t = yield r.getCollectionKidsTracksLiked({ page: i, pageSize: a }),
                                        l = t.items.map(to).map((e) => e.data);
                                    e.pagesLoader.setItems(l, { page: i, pager: t.pager });
                                } catch (t) {
                                    (l.error(t), e.pagesLoader.setItems(null, { responseStatus: r$.F.ERROR, page: i }));
                                }
                        }),
                        reset() {
                            e.pagesLoader.reset();
                        },
                    })),
                lz = y.gK
                    .model('CollectionKidsPage', { albums: lX, playlists: lJ, tracks: lY })
                    .views((e) => ({
                        get isNeededToLoad() {
                            return e.albums.isNeededToLoad && e.playlists.isNeededToLoad && e.tracks.isNeededToLoad;
                        },
                        get isRejected() {
                            return e.albums.isRejected && e.playlists.isRejected && e.tracks.isRejected;
                        },
                        get isResolved() {
                            return e.albums.isResolved && e.playlists.isResolved && e.tracks.isResolved;
                        },
                        get shouldShowContent() {
                            return e.albums.shouldShowContent || e.playlists.shouldShowContent || e.tracks.shouldShowContent;
                        },
                    }))
                    .actions((e) => ({
                        reset() {
                            (e.albums.reset(), e.playlists.reset(), e.tracks.reset());
                        },
                    })),
                lH = y.gK
                    .compose(y.gK.model('CollectionShelfLikedPage', { pagesLoader: (0, rq.I)(lA), typeForFrom: y.gK.maybeNull(y.gK.string) }), b.p)
                    .views((e) => ({
                        get isShimmerVisible() {
                            return !e.pagesLoader.isSomePageResolved;
                        },
                        get isNeededToLoad() {
                            return e.pagesLoader.isNeedToMakeInitialRequest;
                        },
                        get isRejected() {
                            return e.pagesLoader.isInitialRequestRejected;
                        },
                        get isEmpty() {
                            return e.pagesLoader.isEmpty;
                        },
                        get isResolved() {
                            return e.pagesLoader.isSomePageResolved;
                        },
                        get requestsCount() {
                            return e.pagesLoader.requestsCount;
                        },
                        get items() {
                            return e.pagesLoader.items || [];
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, y.L3)(function* (t) {
                            let { pageSize: a = lq.c, page: i = 0 } = t,
                                { nonMusicResource: r, modelActionsLogger: l } = (0, y._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(i))
                                try {
                                    var s, n;
                                    e.pagesLoader.setPageState(i, A.G.PENDING);
                                    let t = yield r.getShelfLiked({ page: i, pageSize: a }),
                                        l = (null == (s = t.entities) ? void 0 : s.map(lf)) || [];
                                    (e.pagesLoader.setItems(l, { page: i, pager: t.pager }), (e.typeForFrom = null != (n = t.typeForFrom) ? n : null));
                                } catch (t) {
                                    (l.error(t), e.pagesLoader.setItems(null, { responseStatus: r$.F.ERROR, page: i }));
                                }
                        }),
                        reset() {
                            e.pagesLoader.reset();
                        },
                    })),
                lQ = y.gK
                    .model('CollectionShelfRecentlyPlayedPage', { pagesLoader: (0, rq.I)(lU), typeForFrom: y.gK.maybeNull(y.gK.string) })
                    .views((e) => ({
                        get isShimmerVisible() {
                            return !e.pagesLoader.isSomePageResolved;
                        },
                        get isNeededToLoad() {
                            return e.pagesLoader.isNeedToMakeInitialRequest;
                        },
                        get isRejected() {
                            return e.pagesLoader.isInitialRequestRejected;
                        },
                        get isEmpty() {
                            return e.pagesLoader.isEmpty;
                        },
                        get isResolved() {
                            return e.pagesLoader.isSomePageResolved;
                        },
                        get requestsCount() {
                            return e.pagesLoader.requestsCount;
                        },
                        get items() {
                            return e.pagesLoader.items || [];
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, y.L3)(function* (t) {
                            let { pageSize: a = lq.c, page: i = 0 } = t,
                                { nonMusicResource: r, modelActionsLogger: l } = (0, y._$)(e);
                            if (e.pagesLoader.isPageNeedToLoad(i))
                                try {
                                    var s, n;
                                    e.pagesLoader.setPageState(i, A.G.PENDING);
                                    let t = yield r.getShelfRecentlyPlayed({ page: i, pageSize: a }),
                                        l = (null == (s = t.entities) ? void 0 : s.map(lM)) || [];
                                    (e.pagesLoader.setItems(l, { page: i, pager: t.pager }), (e.typeForFrom = null != (n = t.typeForFrom) ? n : null));
                                } catch (t) {
                                    (l.error(t), e.pagesLoader.setItems(null, { responseStatus: r$.F.ERROR, page: i }));
                                }
                        }),
                        reset() {
                            (e.pagesLoader.reset(), (e.typeForFrom = null));
                        },
                    })),
                lZ = y.gK.model('CollectionPage', {
                    landing: rF,
                    albums: ln,
                    playlists: lh,
                    artists: ld,
                    shelf: lx,
                    shelfRecentlyPlayed: lQ,
                    shelfLiked: lH,
                    nonMusicLiked: lp,
                    dislikes: l$,
                    kids: lz,
                    clips: lm,
                    vibeRooms: lV,
                }),
                l0 = y.gK.model('ConcertDescription', { text: y.gK.string, genre: y.gK.maybe(y.gK.string), source: y.gK.maybe(y.gK.string) }),
                l1 = y.gK
                    .compose(
                        y.gK.model('ConcertPage', {
                            meta: y.gK.maybeNull(ao.a),
                            covers: y.gK.maybeNull(y.gK.array(eT.$)),
                            description: y.gK.maybeNull(l0),
                            leadArtistId: y.gK.maybeNull(y.gK.union(y.gK.string, y.gK.number)),
                            artists: y.gK.maybeNull(y.gK.array(eK.P)),
                            errorStatusCode: y.gK.maybeNull(y.gK.number),
                            landing: rF,
                        }),
                        q.X,
                        b.p,
                    )
                    .views((e) => ({
                        get isShimmerVisible() {
                            return e.isNeededToLoad || e.isLoading || e.isRejected;
                        },
                        get isShimmerActive() {
                            return e.isLoading;
                        },
                        get isNotFound() {
                            return e.isRejected && (e.errorStatusCode === K.X1.NOT_FOUND || e.errorStatusCode === K.X1.BAD_REQUEST);
                        },
                        get coversUri() {
                            var t, a;
                            return null != (a = null == (t = e.covers) ? void 0 : t.map((e) => e.uri).filter((e) => !!e)) ? a : [];
                        },
                    }))
                    .actions((e) => ({
                        getInfo: (0, y.L3)(function* (t) {
                            let { concertId: a } = t,
                                { concertsResource: i, modelActionsLogger: r } = (0, y._$)(e);
                            if (!e.isLoading)
                                try {
                                    e.loadingState = A.G.PENDING;
                                    let { concert: t, minPrice: r, covers: l, description: s, leadArtistId: n, artists: o } = yield i.getInfo({ concertId: a });
                                    ((e.meta = (0, e9.h)(t, r)),
                                        (e.covers = (0, y.wg)(null == l ? void 0 : l.map((e) => (0, tl.p)(e)))),
                                        (e.description = s ? (0, y.wg)(s) : null),
                                        (e.leadArtistId = n ? (0, y.wg)(n) : null),
                                        (e.artists = (0, y.wg)(null == o ? void 0 : o.map((e) => (0, r7.d)(e)))),
                                        (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (r.error(t),
                                        t instanceof K.GX &&
                                            (t.statusCode === K.X1.NOT_FOUND || t.statusCode === K.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = K.X1.NOT_FOUND),
                                        (e.loadingState = A.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.loadingState = A.G.IDLE), e.landing.reset(), (e.leadArtistId = null), e.destroyItems([e.covers, e.description, e.artists]));
                        },
                    }));
            var l3 = a(10363),
                l2 = a(15253);
            let l7 = (e, t, a) => (-1 === a ? e.slice(t) : e.slice(t, t + a)),
                l4 = (e) => (0, y.wg)({ id: e.id, name: e.name }),
                l9 = y.gK.model('ConcertLocation', { id: y.gK.number, name: y.gK.string });
            var l5 = a(32298);
            let l8 = y.gK
                    .compose(
                        y.gK.model({
                            selectedLocationId: y.gK.maybeNull(y.gK.number),
                            locations: y.gK.maybeNull(y.gK.array(l9)),
                            isInitialized: y.gK.optional(y.gK.boolean, !1),
                            modal: l5.q,
                            searchText: y.gK.optional(y.gK.string, ''),
                        }),
                        q.X,
                    )
                    .named('ConcertLocation')
                    .views((e) => ({
                        get isAutoDetect() {
                            return null === e.selectedLocationId;
                        },
                        get selectedLocationName() {
                            var t;
                            if (null === e.selectedLocationId || !e.locations) return null;
                            let a = e.locations.find((t) => t.id === e.selectedLocationId);
                            return null != (t = null == a ? void 0 : a.name) ? t : null;
                        },
                        get hasLocations() {
                            return null !== e.locations && e.locations.length > 0;
                        },
                        get shouldShowShimmer() {
                            return !e.isInitialized || (null !== e.selectedLocationId && e.isLoading && !e.isRejected);
                        },
                        get filteredLocations() {
                            if (!e.locations) return [];
                            let t = e.searchText.trim();
                            if (!t) return e.locations;
                            let a = t.toLowerCase();
                            return e.locations
                                .map((e) => {
                                    let t = e.name.toLowerCase(),
                                        i = null;
                                    return (
                                        t.startsWith(a) ? (i = 0) : t.split(/[\s-]+/).some((e) => e.startsWith(a)) ? (i = 1) : t.includes(a) && (i = 2),
                                        null === i ? null : { location: e, rank: i }
                                    );
                                })
                                .filter((e) => null !== e)
                                .sort((e, t) => (e.rank !== t.rank ? e.rank - t.rank : e.location.name.localeCompare(t.location.name)))
                                .map((e) => e.location);
                        },
                    }))
                    .actions((e) => ({
                        init() {
                            let { containerStorage: t } = (0, y._$)(e),
                                a = t.get(l2.c.ConcertLocation);
                            ('number' == typeof a && (e.selectedLocationId = a), (e.isInitialized = !0));
                        },
                        getLocations: (0, y.L3)(function* () {
                            let { concertsResource: t, modelActionsLogger: a } = (0, y._$)(e);
                            if (!e.isLoading)
                                try {
                                    e.loadingState = A.G.PENDING;
                                    let a = yield t.getLocations({});
                                    ((e.locations = (0, y.wg)(a.locations.map(l4))), (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (a.error(t), (e.loadingState = A.G.REJECT));
                                }
                        }),
                        setSelectedLocation(t) {
                            let { containerStorage: a } = (0, y._$)(e);
                            ((e.selectedLocationId = t),
                                null === t ? a.remove(l2.c.ConcertLocation) : a.set(l2.c.ConcertLocation, t, { expires: 365 }),
                                (0, v.M)(e).concerts.reloadData());
                        },
                        setSearchText(t) {
                            e.searchText = t;
                        },
                        resetSearchText() {
                            e.searchText = '';
                        },
                        reset() {
                            ((e.selectedLocationId = null),
                                (e.locations = null),
                                (e.loadingState = A.G.IDLE),
                                (e.isInitialized = !1),
                                (e.searchText = ''),
                                e.modal.close());
                        },
                    })),
                l6 = y.gK
                    .compose(
                        y.gK.model('ConcertsPageConfig', {
                            topOffset: y.gK.optional(y.gK.number, 0),
                            topLimit: y.gK.optional(y.gK.number, 3),
                            feedOffset: y.gK.optional(y.gK.number, 3),
                            feedLimit: y.gK.optional(y.gK.number, -1),
                        }),
                        q.X,
                    )
                    .actions((e) => ({
                        getData: (0, y.L3)(function* () {
                            let { concertsResource: t, modelActionsLogger: a } = (0, y._$)(e);
                            if (!e.isLoading)
                                try {
                                    e.loadingState = A.G.PENDING;
                                    let {
                                        config: { feed: a, top: i },
                                    } = yield t.getTabConfig({});
                                    ((e.feedLimit = a.limit),
                                        (e.feedOffset = a.offset),
                                        (e.topLimit = i.limit),
                                        (e.topOffset = i.offset),
                                        (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (a.error(t), (e.loadingState = A.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.loadingState = A.G.IDLE), (e.feedLimit = -1), (e.feedOffset = 3), (e.topLimit = 3), (e.topOffset = 0));
                        },
                    })),
                se = y.gK
                    .compose(
                        y.gK.model('ConcertsPage', {
                            config: l6,
                            landing: rF,
                            locationSelection: l8,
                            topConcerts: y.gK.maybeNull(y.gK.array(ao.a)),
                            feedConcerts: y.gK.maybeNull(y.gK.array(ao.a)),
                        }),
                        q.X,
                        b.p,
                    )
                    .views((e) => {
                        let t = () => {
                            var t;
                            let { containerStorage: a } = (0, y._$)(e),
                                i = a.get(l2.c.ConcertLocation);
                            return null != (t = e.locationSelection.selectedLocationId) ? t : 'number' == typeof i ? i : null;
                        };
                        return {
                            get isShimmerVisible() {
                                return e.isNeededToLoad || e.isLoading || e.isRejected;
                            },
                            get isShimmerActive() {
                                return e.isLoading;
                            },
                            get isLocationSelectionExperimentEnabled() {
                                let { experiments: t } = (0, v.M)(e);
                                return t.checkExperiment(E.z.WebNextConcertsLocation, 'on');
                            },
                            get concertsLocationForRequest() {
                                let { experiments: a } = (0, v.M)(e),
                                    i = a.checkExperiment(E.z.WebNextConcertsLocationAll, 'on'),
                                    r = t();
                                if (i && null !== r) return [r];
                                return;
                            },
                            get concertsLocationForFeedRequest() {
                                let { experiments: a } = (0, v.M)(e),
                                    i = a.checkExperiment(E.z.WebNextConcertsLocation, 'on'),
                                    r = t();
                                if (i && null !== r) return [r];
                                return;
                            },
                        };
                    })
                    .actions((e) => {
                        let t = (0, y.L3)(function* () {
                                let { concertsResource: t } = (0, y._$)(e),
                                    a = {},
                                    i = e.concertsLocationForFeedRequest;
                                (null == i ? void 0 : i.length) && (a.locations = i);
                                let { items: r } = yield t.getFeed(a),
                                    { feedConcerts: l, topConcerts: s } = ((e, t) => {
                                        let { topLimit: a, topOffset: i, feedLimit: r, feedOffset: l } = e;
                                        return { topConcerts: l7(t, i, a), feedConcerts: l7(t, l, r) };
                                    })(
                                        e.config,
                                        r.map((e) => (0, l3.H)(e)),
                                    );
                                ((e.feedConcerts = (0, y.wg)(l)), (e.topConcerts = (0, y.wg)(s)));
                            }),
                            a = {
                                resetPageData() {
                                    (e.config.reset(), e.landing.reset(), (e.loadingState = A.G.IDLE), e.destroyItems([e.topConcerts, e.feedConcerts]));
                                },
                                getData: (0, y.L3)(function* () {
                                    let { modelActionsLogger: a } = (0, y._$)(e);
                                    if (!e.config.isLoading && !e.isLoading)
                                        try {
                                            ((e.loadingState = A.G.PENDING),
                                                e.isLocationSelectionExperimentEnabled && e.locationSelection.init(),
                                                yield e.config.getData(),
                                                yield t(),
                                                (e.loadingState = A.G.RESOLVE));
                                        } catch (t) {
                                            (a.error(t), (e.loadingState = A.G.REJECT));
                                        }
                                }),
                                reloadData: (0, y.L3)(function* () {
                                    let { modelActionsLogger: a } = (0, y._$)(e);
                                    try {
                                        ((e.loadingState = A.G.PENDING), yield t(), (e.loadingState = A.G.RESOLVE));
                                    } catch (t) {
                                        (a.error(t), (e.loadingState = A.G.REJECT));
                                    }
                                }),
                                reset() {
                                    (a.resetPageData(), e.locationSelection.reset());
                                },
                            };
                        return a;
                    }),
                st = y.gK
                    .compose(
                        y.gK.model('KidsEditorialAlbumPage', {
                            errorStatusCode: y.gK.maybeNull(y.gK.number),
                            title: y.gK.maybeNull(y.gK.string),
                            albumsData: y.gK.array(y.gK.model({ id: y.gK.number })),
                            pagesLoader: (0, rq.I)(eI.J),
                        }),
                        q.X,
                    )
                    .views((e) => {
                        let t = {
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === A.G.PENDING;
                            },
                            get isNotFound() {
                                let t = e.errorStatusCode === K.X1.NOT_FOUND || e.errorStatusCode === K.X1.BAD_REQUEST,
                                    a = e.pagesLoader.isEmpty;
                                return (e.isRejected && t) || a;
                            },
                            get isSomethingWrong() {
                                return e.isRejected && !t.isNotFound;
                            },
                            get albums() {
                                var a;
                                return null != (a = e.pagesLoader.items) ? a : [];
                            },
                        };
                        return t;
                    })
                    .actions((e) => {
                        let t = {
                            getAlbums: (0, y.L3)(function* (t) {
                                let { page: a = 0, pageSize: i = 20 } = t,
                                    { albumResource: r, modelActionsLogger: l } = (0, y._$)(e);
                                if (e.loadingState === A.G.RESOLVE && e.pagesLoader.isPageNeedToLoad(a)) {
                                    e.pagesLoader.setPageState(a, A.G.PENDING);
                                    try {
                                        let t = a * i,
                                            l = e.albumsData.slice(t, t + i).map((e) => e.id),
                                            s = yield r.getAlbums({ albumIds: l }),
                                            n = { page: a, perPage: i, total: e.albumsData.length },
                                            o = s.map(eW.p);
                                        e.pagesLoader.setItems(o, { page: a, pager: n });
                                    } catch (t) {
                                        (l.error(t),
                                            e.pagesLoader.setItems(null, { responseStatus: r$.F.ERROR, page: a }),
                                            t instanceof K.GX &&
                                                (t.statusCode === K.X1.NOT_FOUND || t.statusCode === K.X1.BAD_REQUEST) &&
                                                (e.errorStatusCode = K.X1.NOT_FOUND),
                                            e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                    }
                                }
                            }),
                            getData: (0, y.L3)(function* (a) {
                                let { id: i, page: r = 0, pageSize: l = 20 } = a,
                                    { childrenLandingResource: s, modelActionsLogger: n } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING)
                                    try {
                                        var o;
                                        e.loadingState = A.G.PENDING;
                                        let a = yield s.getEditorialAlbum({ id: i });
                                        ((e.title = a.title),
                                            (e.albumsData = (0, y.wg)((null != (o = a.entities) ? o : []).map((e) => ({ id: e })))),
                                            e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE),
                                            yield t.getAlbums({ page: r, pageSize: l }));
                                    } catch (t) {
                                        (n.error(t),
                                            t instanceof K.GX &&
                                                (t.statusCode === K.X1.NOT_FOUND || t.statusCode === K.X1.BAD_REQUEST) &&
                                                (e.errorStatusCode = K.X1.NOT_FOUND),
                                            e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                    }
                            }),
                            reset() {
                                ((e.loadingState = A.G.IDLE), (e.title = null), e.pagesLoader.reset(), (e.albumsData = (0, y.wg)([])), (e.errorStatusCode = null));
                            },
                        };
                        return t;
                    }),
                sa = y.gK
                    .compose(
                        y.gK.model('KidsEditorialPlaylistPage', {
                            errorStatusCode: y.gK.maybeNull(y.gK.number),
                            title: y.gK.maybeNull(y.gK.string),
                            playlistsData: y.gK.array(y.gK.model({ uid: y.gK.number, kind: y.gK.number })),
                            pagesLoader: (0, rq.I)(tN.$),
                        }),
                        q.X,
                    )
                    .views((e) => {
                        let t = {
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === A.G.PENDING;
                            },
                            get isNotFound() {
                                let t = e.errorStatusCode === K.X1.NOT_FOUND || e.errorStatusCode === K.X1.BAD_REQUEST,
                                    a = e.pagesLoader.isEmpty;
                                return (e.isRejected && t) || a;
                            },
                            get isSomethingWrong() {
                                return e.isRejected && !t.isNotFound;
                            },
                            get playlists() {
                                var a;
                                return null != (a = e.pagesLoader.items) ? a : [];
                            },
                        };
                        return t;
                    })
                    .actions((e) => {
                        let t = {
                            getPlaylists: (0, y.L3)(function* (t) {
                                let { page: a = 0, pageSize: i = 20 } = t,
                                    { playlistsResource: r, modelActionsLogger: l } = (0, y._$)(e);
                                if (e.loadingState === A.G.RESOLVE && e.pagesLoader.isPageNeedToLoad(a)) {
                                    e.pagesLoader.setPageState(a, A.G.PENDING);
                                    try {
                                        let t = a * i,
                                            l = e.playlistsData.slice(t, t + i),
                                            s = yield r.getPlaylists({ playlistIds: l.map((e) => ''.concat(e.uid, ':').concat(e.kind)), resumeStream: !1 }),
                                            n = { page: a, perPage: i, total: e.playlistsData.length },
                                            o = s.playlists.map(td.j);
                                        e.pagesLoader.setItems(o, { page: a, pager: n });
                                    } catch (t) {
                                        (l.error(t),
                                            e.pagesLoader.setItems(null, { responseStatus: r$.F.ERROR, page: a }),
                                            t instanceof K.GX &&
                                                (t.statusCode === K.X1.NOT_FOUND || t.statusCode === K.X1.BAD_REQUEST) &&
                                                (e.errorStatusCode = K.X1.NOT_FOUND),
                                            e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                    }
                                }
                            }),
                            getData: (0, y.L3)(function* (a) {
                                let { id: i, page: r = 0, pageSize: l = 20 } = a,
                                    { childrenLandingResource: s, modelActionsLogger: n } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING)
                                    try {
                                        var o;
                                        e.loadingState = A.G.PENDING;
                                        let a = yield s.getEditorialPlaylist({ id: i });
                                        ((e.title = a.title),
                                            (e.playlistsData = (0, y.wg)((null != (o = a.entities) ? o : []).map((e) => ({ uid: e.uid, kind: e.kind })))),
                                            e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE),
                                            yield t.getPlaylists({ page: r, pageSize: l }));
                                    } catch (t) {
                                        (n.error(t),
                                            t instanceof K.GX &&
                                                (t.statusCode === K.X1.NOT_FOUND || t.statusCode === K.X1.BAD_REQUEST) &&
                                                (e.errorStatusCode = K.X1.NOT_FOUND),
                                            e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                    }
                            }),
                            reset() {
                                ((e.loadingState = A.G.IDLE), (e.title = null), e.pagesLoader.reset(), (e.playlistsData = (0, y.wg)([])), (e.errorStatusCode = null));
                            },
                        };
                        return t;
                    }),
                si = y.gK.model('KidsPage', { landing: rF, kidsEditorialPlaylistSubpage: sa, kidsEditorialAlbumSubpage: st }),
                sr = y.gK
                    .model('MainPageEntryPoint', { loadingState: y.gK.enumeration(Object.values(A.G)), content: y.gK.maybeNull(y.gK.frozen()) })
                    .views((e) => ({
                        get isNeededToLoad() {
                            return e.loadingState === A.G.IDLE;
                        },
                        get isEnabled() {
                            let { experiments: t } = (0, v.M)(e);
                            return t.checkExperiment(E.z.WebNextNewWaveEntryPoint, 'on');
                        },
                        get withEntryPointContent() {
                            var t, a, i;
                            let r = e.content;
                            return (
                                this.isEnabled &&
                                !!((null == r || null == (a = r.cover) || null == (t = a.image) ? void 0 : t.url) && (null == (i = r.action) ? void 0 : i.weblink))
                            );
                        },
                    }))
                    .actions((e) => {
                        let t = 0;
                        return {
                            checkIsAnimationPlayed(t) {
                                var a, i;
                                let { sessionStorage: r } = (0, y._$)(e);
                                return null != (i = null == (a = r.get(l2.c.MainPageEntryPointPlayedAnimations)) ? void 0 : a.includes(t)) && i;
                            },
                            markAnimationPlayed(t) {
                                var a;
                                let { sessionStorage: i } = (0, y._$)(e),
                                    r = null != (a = i.get(l2.c.MainPageEntryPointPlayedAnimations)) ? a : [];
                                r.includes(t) || i.set(l2.c.MainPageEntryPointPlayedAnimations, [...r, t]);
                            },
                            getData: (0, y.L3)(function* () {
                                if (e.loadingState === A.G.PENDING) return;
                                let a = ++t,
                                    { dynamicPagesResource: i, modelActionsLogger: r } = (0, y._$)(e);
                                ((e.content = null), (e.loadingState = A.G.PENDING));
                                try {
                                    let r = yield i.getMainPageCommunication();
                                    if (a !== t) return;
                                    ((e.content = r), (e.loadingState = A.G.RESOLVE));
                                } catch (i) {
                                    if (a !== t) return;
                                    (r.error(i), (e.loadingState = A.G.REJECT));
                                }
                            }),
                            reset() {
                                (t++, (e.content = null), (e.loadingState = A.G.IDLE));
                            },
                        };
                    }),
                sl = y.gK.model('SpecialHeaderThemeOptions', { backgroundColor: y.gK.maybe(y.gK.string), textColor: y.gK.maybe(y.gK.string) }),
                ss = y.gK.model('SpecialHeader', { title: y.gK.string, url: y.gK.string, lightTheme: sl, darkTheme: sl }),
                sn = y.gK
                    .model('MainPage', { landing: rF, entryPoint: sr, specialHeaderLoadingState: y.gK.enumeration(Object.values(A.G)), specialHeader: y.gK.maybe(ss) })
                    .views((e) => ({
                        get isNewWaveTabEnabled() {
                            let { experiments: t } = (0, v.M)(e);
                            return t.checkExperiment(E.z.WebNextNewWaveTab, 'on') || t.checkExperiment(E.z.WebNextNewWaveTab, 'on1');
                        },
                        get withEntryPointButton() {
                            return e.entryPoint.withEntryPointContent;
                        },
                    }))
                    .actions((e) => ({
                        getSpecialHeader: (0, y.L3)(function* () {
                            let { landingResource: t, modelActionsLogger: a } = (0, y._$)(e);
                            if (e.specialHeaderLoadingState !== A.G.PENDING)
                                try {
                                    e.specialHeaderLoadingState = A.G.PENDING;
                                    let a = yield t.getSpecialHeader();
                                    ((e.specialHeader = (0, y.wg)(
                                        ((e) => {
                                            var t, a, i, r, l, s;
                                            if ((null == (t = e.button) ? void 0 : t.title) && (null == (a = e.button.action) ? void 0 : a.weblink))
                                                return {
                                                    title: e.button.title,
                                                    url: e.button.action.weblink,
                                                    lightTheme: {
                                                        backgroundColor: null == (i = e.lightTheme) ? void 0 : i.buttonColor,
                                                        textColor: null == (r = e.lightTheme) ? void 0 : r.buttonTitleColor,
                                                    },
                                                    darkTheme: {
                                                        backgroundColor: null == (l = e.darkTheme) ? void 0 : l.buttonColor,
                                                        textColor: null == (s = e.darkTheme) ? void 0 : s.buttonTitleColor,
                                                    },
                                                };
                                        })(a),
                                    )),
                                        (e.specialHeaderLoadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (a.error(t), (e.specialHeaderLoadingState = A.G.REJECT));
                                }
                        }),
                        reset() {
                            (e.entryPoint.reset(), (e.specialHeaderLoadingState = A.G.IDLE), (e.specialHeader = void 0));
                        },
                    })),
                so = y.gK.model('NonMusicAlbumsPageItem', { id: y.gK.number, data: y.gK.maybeNull(eI.J) }),
                sd = y.gK
                    .compose(
                        y.gK.model('NonMusicAlbumsPage', {
                            errorStatusCode: y.gK.maybe(y.gK.number),
                            title: y.gK.maybeNull(y.gK.string),
                            albums: y.gK.maybeNull(y.gK.array(so)),
                            requestsCount: y.gK.maybe(y.gK.number),
                        }),
                        q.X,
                    )
                    .views((e) => {
                        let t = {
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === A.G.PENDING;
                            },
                            get isNotFound() {
                                let t = e.errorStatusCode === K.X1.NOT_FOUND || e.errorStatusCode === K.X1.BAD_REQUEST;
                                return e.loadingState === A.G.REJECT && t;
                            },
                            get isSomethingWrong() {
                                return e.isRejected && !t.isNotFound;
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        getEditorialAlbums: (0, y.L3)(function* (t) {
                            let { id: a } = t,
                                { nonMusicResource: i, modelActionsLogger: r } = (0, y._$)(e);
                            if (e.loadingState !== A.G.PENDING)
                                try {
                                    var l;
                                    e.loadingState = A.G.PENDING;
                                    let t = yield i.getEditorialAlbums({ id: a });
                                    ((e.title = t.title),
                                        (null == (l = t.entities) ? void 0 : l.length) && (e.albums = (0, y.wg)(t.entities.map((e) => ({ id: e })))),
                                        e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (r.error(t),
                                        t instanceof K.GX &&
                                            (t.statusCode === K.X1.NOT_FOUND || t.statusCode === K.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = K.X1.NOT_FOUND),
                                        e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                }
                        }),
                        getCategoryAlbums: (0, y.L3)(function* (t) {
                            let { id: a } = t,
                                { nonMusicResource: i, modelActionsLogger: r } = (0, y._$)(e);
                            if (e.loadingState !== A.G.PENDING)
                                try {
                                    var l;
                                    e.loadingState = A.G.PENDING;
                                    let t = yield i.getCategoryAlbums({ id: a });
                                    ((e.title = t.title),
                                        (null == (l = t.albums) ? void 0 : l.length) && (e.albums = (0, y.wg)(t.albums.map((e) => ({ id: e })))),
                                        e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (r.error(t),
                                        t instanceof K.GX &&
                                            (t.statusCode === K.X1.NOT_FOUND || t.statusCode === K.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = K.X1.NOT_FOUND),
                                        e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                }
                        }),
                        getAlbumsByRange: (0, y.L3)(function* (t, a) {
                            var i, r, l;
                            let { albumResource: s, modelActionsLogger: n } = (0, y._$)(e);
                            if (!(null == (i = e.albums) ? void 0 : i.length)) return null;
                            ((t = Math.max(0, t)), (a = Math.min(a, e.albums.length)));
                            let o = [];
                            for (let i = t; i <= a; i++)
                                (null == (r = e.albums[i]) ? void 0 : r.id) && !(null == (l = e.albums[i]) ? void 0 : l.data) && o.push(e.albums[i].id);
                            if (!o.length) return null;
                            try {
                                let t = yield s.getAlbums({ albumIds: o });
                                (null == t ||
                                    t.forEach((t) => {
                                        var a;
                                        null == (a = e.albums) ||
                                            a.forEach((a, i) => {
                                                var r;
                                                a.id === t.id && (null == (r = e.albums) ? void 0 : r[i]) && (e.albums[i].data = (0, eW.p)(t));
                                            });
                                    }),
                                    e.requestsCount ? (e.requestsCount = e.requestsCount + 1) : (e.requestsCount = 1));
                            } catch (e) {
                                n.error(e);
                            }
                            return null;
                        }),
                        reset() {
                            ((e.loadingState = A.G.IDLE), (e.title = null), (e.albums = null), (e.requestsCount = 0));
                        },
                    })),
                sg = y.gK
                    .compose(
                        y.gK.model('NonMusicCategoryPlaylistsPage', {
                            errorStatusCode: y.gK.maybeNull(y.gK.number),
                            title: y.gK.maybeNull(y.gK.string),
                            playlistsData: y.gK.array(y.gK.model({ uid: y.gK.number, kind: y.gK.number })),
                            pagesLoader: (0, rq.I)(tN.$),
                        }),
                        q.X,
                    )
                    .views((e) => {
                        let t = {
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === A.G.PENDING;
                            },
                            get isNotFound() {
                                let t = e.errorStatusCode === K.X1.NOT_FOUND || e.errorStatusCode === K.X1.BAD_REQUEST,
                                    a = e.pagesLoader.isEmpty;
                                return (e.isRejected && t) || a;
                            },
                            get isSomethingWrong() {
                                return e.isRejected && !t.isNotFound;
                            },
                            get playlists() {
                                var a;
                                return null != (a = e.pagesLoader.items) ? a : [];
                            },
                        };
                        return t;
                    })
                    .actions((e) => {
                        let t = {
                            getPlaylists: (0, y.L3)(function* (t) {
                                let { page: a = 0, pageSize: i = 20 } = t,
                                    { playlistsResource: r, modelActionsLogger: l } = (0, y._$)(e);
                                if (e.loadingState === A.G.RESOLVE && e.pagesLoader.isPageNeedToLoad(a)) {
                                    e.pagesLoader.setPageState(a, A.G.PENDING);
                                    try {
                                        let t = a * i,
                                            l = e.playlistsData.slice(t, t + i),
                                            s = yield r.getPlaylists({ playlistIds: l.map((e) => ''.concat(e.uid, ':').concat(e.kind)), resumeStream: !1 }),
                                            n = { page: a, perPage: i, total: e.playlistsData.length },
                                            o = s.playlists.map(td.j);
                                        e.pagesLoader.setItems(o, { page: a, pager: n });
                                    } catch (t) {
                                        (l.error(t),
                                            e.pagesLoader.setItems(null, { responseStatus: r$.F.ERROR, page: a }),
                                            t instanceof K.GX &&
                                                (t.statusCode === K.X1.NOT_FOUND || t.statusCode === K.X1.BAD_REQUEST) &&
                                                (e.errorStatusCode = K.X1.NOT_FOUND),
                                            e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                    }
                                }
                            }),
                            getData: (0, y.L3)(function* (a) {
                                let { categoryId: i, page: r = 0, pageSize: l = 20 } = a,
                                    { nonMusicResource: s, modelActionsLogger: n } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING)
                                    try {
                                        var o;
                                        e.loadingState = A.G.PENDING;
                                        let a = yield s.getPlaylists({ categoryId: i });
                                        ((e.title = a.title),
                                            (e.playlistsData = (0, y.wg)((null != (o = a.entities) ? o : []).map((e) => ({ uid: e.uid, kind: e.kind })))),
                                            e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE),
                                            yield t.getPlaylists({ page: r, pageSize: l }));
                                    } catch (t) {
                                        (n.error(t),
                                            t instanceof K.GX &&
                                                (t.statusCode === K.X1.NOT_FOUND || t.statusCode === K.X1.BAD_REQUEST) &&
                                                (e.errorStatusCode = K.X1.NOT_FOUND),
                                            e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                    }
                            }),
                            reset() {
                                (e.pagesLoader.reset(), (e.loadingState = A.G.IDLE), (e.title = null), (e.playlistsData = (0, y.wg)([])), (e.errorStatusCode = null));
                            },
                        };
                        return t;
                    }),
                su = y.gK.model('NonMusicPage', { landing: rF, albums: sd, categoryPlaylistsSubpage: sg });
            var sc = a(96706),
                sm = a(13121);
            let sp = (e) => {
                    var t, a;
                    return (0, y.wg)({ ...(0, td.j)(e), artists: null != (a = null == e || null == (t = e.artists) ? void 0 : t.map(r7.d)) ? a : [] });
                },
                sy = (e) => e.map((e) => (0, ej.l)(e.id, e.albumId || void 0));
            var sv = (function (e) {
                    return (
                        (e.MAJOR = 'Major'),
                        (e.NAME = 'Название'),
                        (e.ARTISCS = 'Исполнители'),
                        (e.LINK = 'Ссылка'),
                        (e.ALBUM_ID = 'albumId'),
                        (e.TRACK_ID = 'trackId'),
                        e
                    );
                })({}),
                sE = (function (e) {
                    return ((e.MAJOR = 'major'), (e.NAME = 'name'), (e.ARTISCS = 'artists'), (e.LINK = 'link'), (e.ALBUM_ID = 'albumId'), (e.TRACK_ID = 'trackId'), e);
                })({});
            let sb = y.gK
                    .model('EditorFeature', {
                        shouldShowMajor: y.gK.boolean,
                        shouldShowGenre: y.gK.boolean,
                        shouldShowDuplicate: y.gK.boolean,
                        colorMajorMap: y.gK.map(y.gK.string),
                        duplicate: y.gK.map(y.gK.number),
                    })
                    .views((e) => {
                        let t = {
                            getNumberGroupTrackDuplicated(t) {
                                let { experiments: a } = (0, v.M)(e);
                                if (t && a.checkExperiment(E.z.WebEditorsFeatures, 'on')) return e.duplicate.get(String(t.id));
                            },
                            shouldHighlightDublicatedTrack: (a) => !!(e.shouldShowDuplicate && t.getNumberGroupTrackDuplicated(a)),
                            get sheetDataPlaylist() {
                                var a, i;
                                let { location: t, playlist: r } = (0, v.M)(e),
                                    l = 'https://'.concat(t.host, '.').concat(t.tld),
                                    s = {
                                        sheet: 'Playlist',
                                        columns: [
                                            { label: sv.MAJOR, value: sE.MAJOR },
                                            { label: sv.NAME, value: sE.NAME },
                                            { label: sv.ARTISCS, value: sE.ARTISCS },
                                            { label: sv.LINK, value: sE.LINK },
                                            { label: sv.ALBUM_ID, value: sE.ALBUM_ID },
                                            { label: sv.TRACK_ID, value: sE.TRACK_ID },
                                        ],
                                        content: r.items
                                            .filter((e) => e.data)
                                            .map((e) => {
                                                var t, a, i, r, s, o, d, g, u, c, m, p, y;
                                                let { href: v } = (0, n.no)(null != (g = null == (t = e.data) ? void 0 : t.url) ? g : '', { options: { host: l } }),
                                                    E = (null == (a = e.data) ? void 0 : a.url) ? v : '';
                                                return {
                                                    major: null != (u = null == (r = e.data) || null == (i = r.major) ? void 0 : i.name) ? u : '',
                                                    name: null != (c = null == (s = e.data) ? void 0 : s.title) ? c : '',
                                                    artists: null != (m = null == (o = e.data) ? void 0 : o.artists.map((e) => e.name).join(', ')) ? m : '',
                                                    link: E,
                                                    albumId: null != (p = e.albumId) ? p : '',
                                                    trackId: null != (y = null == (d = e.data) ? void 0 : d.id) ? y : '',
                                                };
                                            }),
                                    };
                                return {
                                    data: s,
                                    settings: {
                                        fileName:
                                            (null == (a = r.meta) ? void 0 : a.uid) && (null == (i = r.meta) ? void 0 : i.kind)
                                                ? '%'.concat(r.meta.uid, '%_%').concat(r.meta.kind, '%_to_text')
                                                : 'to_text',
                                    },
                                };
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        exportToExcel: (0, y.L3)(function* () {
                            let { modelActionsLogger: t } = (0, y._$)(e);
                            try {
                                let t = yield Promise.all([a.e(714), a.e(8473), a.e(7748)]).then(a.t.bind(a, 37032, 23)),
                                    { data: i, settings: r } = e.sheetDataPlaylist;
                                if (0 === i.content.length) return r$.F.ERROR;
                                return (
                                    yield new Promise((e) => {
                                        t.default([i], r, () => e());
                                    }),
                                    r$.F.OK
                                );
                            } catch (e) {
                                return (t.error(e), r$.F.ERROR);
                            }
                        }),
                        getAllPlaylistItems: (0, y.L3)(function* (t) {
                            let { batchSize: a } = t,
                                { playlist: i } = (0, v.M)(e),
                                r = i.items.length - 1;
                            for (let e = 0; e < r; e += a) yield i.getTracksByRange({ startIndex: e, endIndex: Math.min(e + a, r) });
                        }),
                        getColorForMajor(t) {
                            let a = e.colorMajorMap.get(t);
                            if (a) return a;
                            let i = (function (e) {
                                    let t = 0;
                                    for (let a = 0; a < e.length; a++) t = e.charCodeAt(a) + ((t << 2) - t);
                                    return Math.abs(t % 360);
                                })(t),
                                r = 'hsl('.concat(i, ', 50%, 50%)');
                            return (e.colorMajorMap.set(t, r), r);
                        },
                        getDuplicates(t) {
                            let a = new Map();
                            t.forEach((e) => {
                                let t = a.get(e.id) || 0;
                                a.set(e.id, t + 1);
                            });
                            let i = 1;
                            a.forEach((t, a) => {
                                t > 1 && (e.duplicate.set(String(a), i), i++);
                            });
                        },
                        toggleShouldShowMajor() {
                            e.shouldShowMajor = !e.shouldShowMajor;
                        },
                        toggleShouldShowGenre() {
                            e.shouldShowGenre = !e.shouldShowGenre;
                        },
                        toggleShouldShowDuplicate() {
                            e.shouldShowDuplicate = !e.shouldShowDuplicate;
                        },
                        reset() {
                            ((e.shouldShowDuplicate = !1),
                                (e.shouldShowGenre = !1),
                                (e.shouldShowMajor = !1),
                                (e.colorMajorMap = (0, y.wg)({})),
                                (e.duplicate = (0, y.wg)({})));
                        },
                    })),
                sS = y.gK.model('PlaylistItem', {
                    id: y.gK.union(y.gK.string, y.gK.number),
                    albumId: y.gK.maybeNull(y.gK.union(y.gK.string, y.gK.number)),
                    key: y.gK.string,
                    data: y.gK.maybeNull($.v),
                    loadingState: y.gK.enumeration(Object.values(A.G)),
                }),
                sI = (e) => {
                    var t, a;
                    let i = (null == (t = e.tracks) ? void 0 : t.length)
                        ? null == (a = e.tracks)
                            ? void 0
                            : a.map((e, t) =>
                                  ((e, t) => {
                                      let [a, i] = e.split(':');
                                      return (0, y.wg)({ id: a || '', albumId: i || '', key: ''.concat(a, '-').concat(t), data: null, loadingState: A.G.IDLE });
                                  })(e, t),
                              )
                        : [];
                    return { id: e.id, name: e.name, tracks: (0, y.wg)(i) };
                },
                sK = y.gK.model('PlaylistFiltersItem', { id: y.gK.string, name: y.gK.string, tracks: y.gK.array(sS) }),
                sL = y.gK
                    .compose(
                        y.gK.model('PlaylistPageFilters', {
                            items: y.gK.maybeNull(y.gK.array(sK)),
                            activeFilter: y.gK.maybe(y.gK.string),
                            activeFilterName: y.gK.maybeNull(y.gK.string),
                        }),
                        q.X,
                        b.p,
                    )
                    .views((e) => {
                        let t = {
                            get isShimmerVisible() {
                                return e.isRejected || e.isLoading;
                            },
                            get activeFilterIndex() {
                                var a;
                                let t = null == (a = e.items) ? void 0 : a.findIndex((t) => t.id === e.activeFilter);
                                return t && t > -1 ? t : 0;
                            },
                            get analyticsParamsActiveFilterIndex() {
                                return t.activeFilterIndex + 1;
                            },
                        };
                        return t;
                    })
                    .actions((e) => {
                        let t = {
                            getFilters: (0, y.L3)(function* () {
                                var a, i;
                                let { filtersResource: r, modelActionsLogger: l } = (0, y._$)(e),
                                    { sonataState: s, playlist: n } = (0, v.M)(e);
                                if (e.isLoading || !(null == (a = n.items) ? void 0 : a.length) || !n.isFiltersAvailable) return;
                                let o = n.items.map((e) => String((0, F.V)(e.id, e.albumId))) || [];
                                try {
                                    e.loadingState = A.G.PENDING;
                                    let a = yield r.getTracksFilters({ trackIds: o });
                                    ((e.items = (0, y.wg)(
                                        ((e) => {
                                            let t = e.filters.map(sI);
                                            if (t.length < 3) return [];
                                            let a = t.find((e) => e.id === i8.Q.ALL);
                                            if (!a) return [];
                                            let i = t.filter((e) => e.tracks.length >= 8);
                                            return i.length < 2 ? [] : [a].concat(i.slice(0, 7));
                                        })(a),
                                    )),
                                        t.setActiveFilter(s.playlistFilter),
                                        t.getFilterName(s.playlistFilter || i8.Q.ALL));
                                    let l = null == (i = e.items) ? void 0 : i.find((t) => t.id === e.activeFilter);
                                    (l && (n.setItems(l.tracks), s.setUnloadedEntitiesData(sy(n.items))), (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (l.error(t), (e.loadingState = A.G.REJECT));
                                }
                            }),
                            getFilterName: (0, y.L3)(function* (t) {
                                let { filtersResource: a, modelActionsLogger: i } = (0, y._$)(e),
                                    { playlist: r } = (0, v.M)(e);
                                if (r.isFiltersAvailable)
                                    try {
                                        e.activeFilterName = (yield a.getFilterName({ filterId: t })).name;
                                    } catch (e) {
                                        i.error(e);
                                    }
                            }),
                            handleFilterClick(a) {
                                if (!(0, y._n)(e)) return;
                                let { sonataState: i, playlist: r } = (0, v.M)(e);
                                (t.setActiveFilter(a.id),
                                    t.getFilterName(a.id),
                                    r.setItems(e.activeFilter ? a.tracks : r.initialItems),
                                    i.setUnloadedEntitiesData(sy(r.items)));
                            },
                            setActiveFilter(t) {
                                t !== i8.Q.ALL ? (e.activeFilter = t) : (e.activeFilter = void 0);
                            },
                            resetFilter() {
                                let { sonataState: a, playlist: i } = (0, v.M)(e);
                                (e.activeFilter && (i.setItems(i.initialItems), a.setUnloadedEntitiesData(sy(i.items))), t.reset());
                            },
                            reset() {
                                (e.destroyItems([e.items]), (e.loadingState = A.G.IDLE), (e.activeFilter = void 0), (e.activeFilterName = null));
                            },
                        };
                        return t;
                    }),
                sT = y.gK
                    .compose(
                        y.gK.model('PlaylistPageSearch', {
                            errorStatusCode: y.gK.maybeNull(y.gK.number),
                            text: y.gK.string,
                            playlistTrackIds: y.gK.maybeNull(y.gK.array(y.gK.string)),
                            suggestedTrackIds: y.gK.maybeNull(y.gK.array(y.gK.string)),
                            additionTrackInProggress: y.gK.maybeNull(y.gK.string),
                            tracks: y.gK.maybeNull(y.gK.array($.v)),
                            isFocused: y.gK.optional(y.gK.boolean, !1),
                        }),
                        q.X,
                    )
                    .views((e) => ({
                        get isLoading() {
                            return e.isNeededToLoad || e.loadingState === A.G.PENDING;
                        },
                        get hasText() {
                            return !!e.text.length;
                        },
                        get suggestedTracks() {
                            var t;
                            return null == (t = e.suggestedTrackIds)
                                ? void 0
                                : t.map((t) => {
                                      var a;
                                      return (null == (a = e.tracks) ? void 0 : a.find((e) => e.id === t)) || null;
                                  });
                        },
                        get playlistTracks() {
                            let t = [...(e.playlistTrackIds || [])];
                            return (
                                e.additionTrackInProggress && t.unshift(e.additionTrackInProggress),
                                null == t
                                    ? void 0
                                    : t.map((t) => {
                                          var a;
                                          return (
                                              (null == (a = e.tracks)
                                                  ? void 0
                                                  : a.find((e) => {
                                                        var a;
                                                        return (
                                                            ((null == (a = e.mainAlbum) ? void 0 : a.id) && t.includes(':')
                                                                ? ''.concat(e.id, ':').concat(e.mainAlbum.id)
                                                                : e.id) === t
                                                        );
                                                    })) || null
                                          );
                                      })
                            );
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            getTracksMeta: (0, y.L3)(function* () {
                                let { tracksResource: t, modelActionsLogger: a } = (0, y._$)(e),
                                    i = [...(e.playlistTrackIds || [])].concat(e.suggestedTrackIds || []);
                                try {
                                    let a = yield t.getTracksMeta({ trackIds: i, removeDuplicates: !0, withProgress: !0 });
                                    ((e.tracks = (0, y.wg)(null == a ? void 0 : a.map((e) => (0, e5.v)(e)))),
                                        e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE));
                                } catch (e) {
                                    a.error(e);
                                }
                                return null;
                            }),
                            getTracks: (0, y.L3)(function* (a) {
                                let { uid: i, kind: r } = a,
                                    { searchPlaylistResource: l, modelActionsLogger: s } = (0, y._$)(e);
                                if (e.loadingState === A.G.PENDING || !e.hasText || !(0, y._n)(e)) return;
                                let { playlist: n } = (0, v.M)(e);
                                try {
                                    var o, d;
                                    let a;
                                    e.loadingState = A.G.PENDING;
                                    let { playlistTrackIds: s = [], suggestedTrackIds: g = [] } = yield l.getTrackIds({ uid: i, kind: r, part: e.text }),
                                        u =
                                            ((a = n.items),
                                            s.map((e) => {
                                                let t = a.find((t) => String(t.id) === e);
                                                return (null == t ? void 0 : t.albumId) ? ''.concat(e, ':').concat(t.albumId) : e;
                                            }));
                                    ((e.playlistTrackIds = (0, y.wg)(u)),
                                        (e.suggestedTrackIds = (0, y.wg)(g)),
                                        ((null == (o = e.playlistTrackIds) ? void 0 : o.length) || 0) + ((null == (d = e.suggestedTrackIds) ? void 0 : d.length) || 0) > 0
                                            ? t.getTracksMeta()
                                            : (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (s.error(t),
                                        t instanceof K.GX &&
                                            (t.statusCode === K.X1.NOT_FOUND || t.statusCode === K.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = K.X1.NOT_FOUND),
                                        e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                }
                            }),
                            setText(t) {
                                e.text = t;
                            },
                            setIdleState() {
                                e.loadingState = A.G.IDLE;
                            },
                            setAdditionTrackAnimation(t) {
                                e.additionTrackInProggress = t;
                            },
                            setFocus() {
                                e.isFocused = !0;
                            },
                            removeFocus() {
                                e.isFocused = !1;
                            },
                            replaceAdditionTrackInProggress() {
                                if (e.additionTrackInProggress) {
                                    var t, a;
                                    (null == (t = e.playlistTrackIds) || t.unshift(e.additionTrackInProggress),
                                        (e.suggestedTrackIds = (0, y.wg)(null == (a = e.suggestedTrackIds) ? void 0 : a.filter((t) => t !== e.additionTrackInProggress))),
                                        (e.additionTrackInProggress = null));
                                }
                            },
                            resetAdditionTrackAnimation() {
                                e.additionTrackInProggress = null;
                            },
                            reset() {
                                ((e.playlistTrackIds = null),
                                    (e.suggestedTrackIds = null),
                                    (e.additionTrackInProggress = null),
                                    (e.tracks = null),
                                    (e.loadingState = A.G.IDLE),
                                    (e.isFocused = !1));
                            },
                        };
                        return t;
                    }),
                sh = y.gK
                    .compose(
                        y.gK.model('PlaylistPage', {
                            uuid: y.gK.maybeNull(y.gK.string),
                            meta: y.gK.maybeNull(lO),
                            items: y.gK.array(sS),
                            errorStatusCode: y.gK.maybeNull(y.gK.number),
                            similarPlaylists: y.gK.array(ew.I),
                            initialItems: y.gK.array(sS),
                            shouldShowTrailerOnboarding: y.gK.maybeNull(y.gK.boolean),
                            editorFeature: sb,
                            search: sT,
                            filters: sL,
                            similarEntities: eV,
                        }),
                        eP,
                        q.X,
                    )
                    .views((e) => {
                        let t = {
                            getUrl(t) {
                                if (!e.uuid) return '';
                                let { href: a } = (0, eL.u)('/playlists/:playlistUuid', { params: { playlistUuid: e.uuid }, query: t });
                                return a;
                            },
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === A.G.PENDING;
                            },
                            get isDisabled() {
                                var a;
                                return e.isResolved && (0 === e.items.length || !(null == (a = e.meta) ? void 0 : a.isAvailable));
                            },
                            get isNotFound() {
                                return e.isRejected && e.errorStatusCode === K.X1.NOT_FOUND;
                            },
                            get hasSimilarPlaylists() {
                                return t.isLoading || e.similarPlaylists.length > 0;
                            },
                            get isEmptyPlaylist() {
                                return e.isResolved && 0 === e.items.length;
                            },
                            get playbackEntitiesData() {
                                return sy(e.items);
                            },
                            get artistRecommendationsPromoImpId() {
                                let { experiments: t } = (0, v.M)(e);
                                return z(t, E.z.WebNextPlaylistImpulseBanner);
                            },
                            get isSimilarEntitiesEnabled() {
                                let { experiments: t } = (0, v.M)(e);
                                return t.checkExperiment(E.z.WebNextWaveAgentExperiment, 'on');
                            },
                            get isArtistRecommendationsPromoAllowed() {
                                var i;
                                return !!(e.isResolved && !(null == (i = e.meta) ? void 0 : i.isOwnPlaylist) && void 0 !== t.artistRecommendationsPromoImpId);
                            },
                            get hasSimilarEntities() {
                                var r;
                                return !!(
                                    t.isSimilarEntitiesEnabled &&
                                    e.similarEntities.isLoaded &&
                                    (null == (r = e.similarEntities.data) ? void 0 : r.items) &&
                                    e.similarEntities.data.items.length > 0
                                );
                            },
                            get contextMeta() {
                                var l, s, n, o, d, g, u, c, m, p;
                                return {
                                    isAvailable: null == (l = e.meta) ? void 0 : l.isAvailable,
                                    id: e.meta.id,
                                    uid: null == (s = e.meta) ? void 0 : s.uid,
                                    uuid: e.meta.uuid,
                                    kind: null == (n = e.meta) ? void 0 : n.kind,
                                    title: null == (o = e.meta) ? void 0 : o.title,
                                    coverUri: null == (d = e.meta) ? void 0 : d.coverUri,
                                    likesCount: null == (g = e.meta) ? void 0 : g.likesCount,
                                    averageColor: null == (u = e.meta) ? void 0 : u.averageColor,
                                    owner: null == (c = e.meta) ? void 0 : c.owner,
                                    description: null == (m = e.meta) ? void 0 : m.description,
                                    modified: null == (p = e.meta) ? void 0 : p.modified,
                                };
                            },
                            get isDragAndDropEnabled() {
                                var b;
                                if (!(0, y._n)(e)) return !1;
                                let { ugcUploadCenter: t } = (0, v.M)(e);
                                return !!(
                                    (null == (b = e.meta) ? void 0 : b.canUserChange) &&
                                    (e.items.length > 1 || t.getUploadingTracksByPlaylistKind(e.meta.kind).length > 0)
                                );
                            },
                            get itemsKeys() {
                                return e.items.map((e) => e.key);
                            },
                            get isFavouritePlaylist() {
                                var S;
                                return (null == (S = e.meta) ? void 0 : S.kind) === i6.j.LIKE;
                            },
                            get enableVariousAutoFlow() {
                                return !!e.filters.activeFilter;
                            },
                            get trackIds() {
                                return e.initialItems.map((e) => String((0, F.V)(e.id, e.albumId)));
                            },
                            get isRewind2024Playlist() {
                                var I;
                                return (null == (I = e.meta) ? void 0 : I.generatedPlaylistType) === sm.T;
                            },
                            get areAllTracksUploaded() {
                                return e.items.every((e) => e.loadingState === A.G.RESOLVE);
                            },
                            get shouldShowEmptyBlock() {
                                var L, T;
                                if (!(0, y._n)(e)) return !1;
                                let { ugcUploadCenter: a } = (0, v.M)(e),
                                    i = !!(null == (L = e.meta) ? void 0 : L.isOwnPlaylist),
                                    r = !!((null == (T = e.meta) ? void 0 : T.kind) && a.getUploadingTracksByPlaylistKind(e.meta.kind).length),
                                    l = !!e.search.hasText;
                                return t.isEmptyPlaylist && i && !r && !l;
                            },
                            get virtualListItemsCount() {
                                var h, f;
                                if (e.search.hasText) return 0;
                                return null != (f = null == (h = e.items) ? void 0 : h.length) ? f : 0;
                            },
                            get isFiltersAvailable() {
                                var N;
                                let { experiments: a } = (0, v.M)(e);
                                return !!(
                                    t.isFavouritePlaylist &&
                                    (null == (N = e.meta) ? void 0 : N.isOwnPlaylist) &&
                                    !a.checkExperiment(E.z.WebNextPlaylistFiltersDegradation, 'on')
                                );
                            },
                            get itemsForCopy() {
                                var R;
                                return null == (R = e.items) ? void 0 : R.map((e) => ({ id: String(e.id), albumId: e.albumId ? Number(e.albumId) : void 0 }));
                            },
                        };
                        return t;
                    })
                    .actions((e) => {
                        let t = {
                            afterAttach() {
                                (0, y.LF)(
                                    e,
                                    (0, sc.mJ)(
                                        () => e.isFiltersAvailable,
                                        (t) => {
                                            t || e.filters.resetFilter();
                                        },
                                    ),
                                );
                            },
                            getTracksByRange: (0, y.L3)(function* (t) {
                                var a, i;
                                let { startIndex: r, endIndex: l } = t,
                                    { tracksResource: s, modelActionsLogger: n } = (0, y._$)(e);
                                if (!(null == (a = e.meta) ? void 0 : a.uid) || !(null == (i = e.meta) ? void 0 : i.kind)) return null;
                                ((r = Math.max(0, r)), (l = Math.min(l, e.items.length)));
                                let o = ((e, t) => {
                                    let { startIndex: a, endIndex: i } = t,
                                        r = [];
                                    for (let t = a; t <= i; t++) {
                                        var l, s;
                                        ((null == (l = e[t]) ? void 0 : l.loadingState) === A.G.IDLE || (null == (s = e[t]) ? void 0 : s.loadingState) === A.G.REJECT) &&
                                            r.push(t);
                                    }
                                    return r;
                                })(e.items, { startIndex: r, endIndex: l });
                                try {
                                    let t,
                                        a =
                                            ((t = e.items),
                                            o.map((e) => {
                                                let a = t[e];
                                                return (null == a ? void 0 : a.albumId) ? ''.concat(a.id, ':').concat(a.albumId) : String(null == a ? void 0 : a.id);
                                            }));
                                    if (!a.length) return null;
                                    o.forEach((t) => {
                                        let a = e.items[t];
                                        a && (a.loadingState = A.G.PENDING);
                                    });
                                    let i = yield s.getTracksMeta({ trackIds: a, withProgress: !0 });
                                    o.forEach((t, a) => {
                                        let r = null == i ? void 0 : i[a];
                                        if (e.items[t] && r) {
                                            var l, s;
                                            e.items[t] = {
                                                id: r.id,
                                                albumId: (null == (s = r.albums) || null == (l = s[0]) ? void 0 : l.id) || null,
                                                key: ''.concat(r.id, '-').concat(t),
                                                data: (0, e5.v)(r),
                                                loadingState: A.G.RESOLVE,
                                            };
                                        }
                                    });
                                } catch (t) {
                                    (n.error(t),
                                        o.forEach((t) => {
                                            let a = e.items[t];
                                            a && (a.loadingState = A.G.REJECT);
                                        }));
                                }
                                return null;
                            }),
                            updateData: (0, y.L3)(function* (a) {
                                var i, r;
                                if ((null == a ? void 0 : a.error) === 'not-found') return ((e.errorStatusCode = K.X1.NOT_FOUND), (e.loadingState = A.G.REJECT), null);
                                let { sonataState: l, playlist: s, experiments: n, user: o } = (0, v.M)(e);
                                return (
                                    (e.similarPlaylists = (0, y.wg)(null == (i = a.similarPlaylists) ? void 0 : i.map(sp))),
                                    (e.meta = (0, lR.Z)(a)),
                                    (null == (r = e.meta) ? void 0 : r.isOwnFavouritePlaylist) && (e.meta.visibility = o.settings.userMusicVisibility),
                                    (e.items = (0, y.wg)(
                                        a.tracks.map((e, t) => ({
                                            id: String(e.id),
                                            albumId: e.albumId || null,
                                            key: ''.concat(e.id, '-').concat(t),
                                            loadingState: A.G.IDLE,
                                        })),
                                    )),
                                    (e.initialItems = (0, sc.HO)(e.items)),
                                    l.setUnloadedEntitiesData(sy(e.items)),
                                    (null == n ? void 0 : n.checkExperiment(E.z.WebEditorsFeatures, 'on')) && s.editorFeature.getDuplicates(e.items),
                                    yield t.getTracksByRange({ startIndex: 0, endIndex: 10 })
                                );
                            }),
                            getPlaylistByUserIdAndKind: (0, y.L3)(function* (a) {
                                let { userId: i, playlistKind: r, resumeStream: l = !1, trackMetaType: s, preloadedPlaylist: n } = a,
                                    { usersResource: o, modelActionsLogger: d } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING)
                                    try {
                                        e.loadingState = A.G.PENDING;
                                        let a = n;
                                        if (
                                            (a || (a = yield o.getPlaylistWithTracksIds({ userId: i, playlistKind: r, resumeStream: l, trackMetaType: s })),
                                            (e.uuid = null == a ? void 0 : a.playlistUuid),
                                            'string' != typeof a.playlistUuid)
                                        ) {
                                            ((e.errorStatusCode = K.X1.NOT_FOUND), (e.loadingState = A.G.REJECT));
                                            return;
                                        }
                                        (yield t.updateData(a), (e.loadingState = A.G.RESOLVE));
                                    } catch (t) {
                                        (d.error(t),
                                            t instanceof K.GX &&
                                                (t.statusCode === K.X1.NOT_FOUND || t.statusCode === K.X1.BAD_REQUEST) &&
                                                (e.errorStatusCode = K.X1.NOT_FOUND),
                                            (e.loadingState = A.G.REJECT));
                                    }
                            }),
                            getPlaylistByUuid: (0, y.L3)(function* (a) {
                                let { playlistUuid: i, richTracks: r = !1, resumeStream: l = !1, preloadedPlaylist: s } = a,
                                    { playlistResource: n, modelActionsLogger: o } = (0, y._$)(e);
                                if (((e.uuid = i), e.loadingState !== A.G.PENDING))
                                    try {
                                        e.loadingState = A.G.PENDING;
                                        let a = s;
                                        (a || (a = yield n.getPlaylist({ playlistUuid: i, resumeStream: l, richTracks: r })),
                                            yield t.updateData(a),
                                            e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE));
                                    } catch (t) {
                                        (o.error(t),
                                            t instanceof K.GX &&
                                                (t.statusCode === K.X1.NOT_FOUND || t.statusCode === K.X1.BAD_REQUEST) &&
                                                (e.errorStatusCode = K.X1.NOT_FOUND),
                                            e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                    }
                            }),
                            getSimilarEntities: (0, y.L3)(function* (t) {
                                let { playlistResource: a, modelActionsLogger: i } = (0, y._$)(e);
                                if (!e.similarEntities.isLoading)
                                    try {
                                        e.similarEntities.loadingState = eo.PENDING;
                                        let i = yield a.getSimilarEntities(t);
                                        ((e.similarEntities.data = en(i)), (e.similarEntities.loadingState = eo.RESOLVE));
                                    } catch (t) {
                                        (i.error(t), (e.similarEntities.loadingState = eo.REJECT));
                                    }
                            }),
                            updatePlaylistTrackByUuid: (0, y.L3)(function* (a) {
                                let { playlistUuid: i, richTracks: r = !1, resumeStream: l = !1 } = a,
                                    { playlistResource: s, modelActionsLogger: n } = (0, y._$)(e);
                                e.uuid = i;
                                try {
                                    let a = yield s.getPlaylist({ playlistUuid: i, resumeStream: l, richTracks: r }),
                                        n = [];
                                    if (
                                        ((e.items = (0, y.wg)(
                                            a.tracks.map((t, a) => {
                                                var i, r;
                                                let l = String(t.id),
                                                    s = t.albumId || null;
                                                return l === (null == (i = e.items[a]) ? void 0 : i.id) && s === (null == (r = e.items[a]) ? void 0 : r.albumId)
                                                    ? e.items[a]
                                                    : (n.push(a),
                                                      { id: String(t.id), albumId: t.albumId || null, key: ''.concat(t.id, '-').concat(a), loadingState: A.G.IDLE });
                                            }),
                                        )),
                                        e.meta && ((e.meta.modified = a.modified), (e.meta.revision = a.revision), n.length))
                                    ) {
                                        let e = Math.min(...n),
                                            a = Math.max(...n);
                                        t.getTracksByRange({ startIndex: e, endIndex: a });
                                    }
                                    if ((e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE), (0, y._n)(e))) {
                                        let { sonataState: t } = (0, v.M)(e);
                                        t.setUnloadedEntitiesData(sy(e.items));
                                    }
                                } catch (t) {
                                    (n.error(t),
                                        t instanceof K.GX &&
                                            (t.statusCode === K.X1.NOT_FOUND || t.statusCode === K.X1.BAD_REQUEST) &&
                                            (e.errorStatusCode = K.X1.NOT_FOUND),
                                        e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                }
                            }),
                            moveTrack(t, a) {
                                let i = (0, sc.HO)(e.items[t]);
                                if (
                                    !(t < 0) &&
                                    !(a < 0) &&
                                    !(t >= e.items.length) &&
                                    !(a >= e.items.length) &&
                                    i &&
                                    (e.items.splice(t, 1), e.items.splice(a, 0, i), (0, y._n)(e))
                                ) {
                                    let { sonataState: t } = (0, v.M)(e);
                                    t.setUnloadedEntitiesData(sy(e.items));
                                }
                            },
                            removeTracksFromItems(t, a) {
                                if ((e.items.splice(t, a), (0, y._n)(e))) {
                                    let { sonataState: t } = (0, v.M)(e);
                                    t.setUnloadedEntitiesData(sy(e.items));
                                }
                            },
                            setItems(t) {
                                e.items = (0, y.wg)((0, sc.HO)(t));
                            },
                            setShouldShowTrailerOnboarding(t) {
                                e.shouldShowTrailerOnboarding = t;
                            },
                            reset() {
                                let { sonataState: t } = (0, v.M)(e);
                                (t.resetUnloadedEntitiesData(),
                                    (e.uuid = null),
                                    (e.loadingState = A.G.IDLE),
                                    (e.errorStatusCode = null),
                                    (e.shouldShowTrailerOnboarding = null),
                                    (e.similarEntities.data = void 0),
                                    (e.similarEntities.loadingState = eo.IDLE),
                                    e.resetArtistRecommendationsPromo(),
                                    e.search.setText(''),
                                    e.search.reset(),
                                    e.filters.reset(),
                                    e.destroyItems([e.meta, e.items, e.initialItems, e.similarPlaylists]));
                            },
                            refresh() {
                                var a, i;
                                (null == (a = e.meta) ? void 0 : a.uuid) &&
                                    t.getPlaylistByUuid({ playlistUuid: null == (i = e.meta) ? void 0 : i.uuid, resumeStream: !1 });
                            },
                            refreshTracks() {
                                var a, i;
                                (null == (a = e.meta) ? void 0 : a.uuid) &&
                                    t.updatePlaylistTrackByUuid({ playlistUuid: null == (i = e.meta) ? void 0 : i.uuid, resumeStream: !1 });
                            },
                        };
                        return t;
                    });
            var sf = a(15925),
                sA = a(65208),
                sN = a(66564);
            let sR = y.gK.model('SearchFilter', { id: y.gK.string, displayName: y.gK.string });
            var sk = a(39151),
                sC = a(9629);
            let sP = y.gK.model('Ugc'),
                sD = y.gK.compose($.v, sP).named('UgcTrack'),
                s_ = y.gK.model('SearchAlbum', { type: y.gK.literal(sk.n.ALBUM), data: eI.J }),
                sw = y.gK.model('SearchPlaylist', { type: y.gK.literal(sk.n.PLAYLIST), data: ew.I }),
                sO = y.gK.model('SearchArtist', { type: y.gK.literal(sk.n.ARTIST), data: eK.P }),
                sG = y.gK.model('SearchUgcTrack', { type: y.gK.literal(sk.n.UGC_TRACK), data: sD }),
                sM = y.gK.model('SearchTrack', { type: y.gK.literal(sk.n.TRACK), data: $.v }),
                sU = y.gK.model('SearchVibe', { type: y.gK.literal(sk.n.WAVE), data: eM.G }),
                sF = y.gK.model('SearchPodcast', { type: y.gK.literal(sk.n.PODCAST), data: eI.J }),
                sx = y.gK.model('SearchPodcastEpisode', { type: y.gK.literal(sk.n.PODCAST_EPISODE), data: $.v }),
                sV = y.gK.model('SearchClip', { type: y.gK.literal(sk.n.CLIP), data: aI }),
                sB = y.gK.model('SearchConcert', { type: y.gK.literal(sk.n.CONCERT), data: ao.a }),
                sj = y.gK.union(s_, sw, sO, sM, sG, sU, sF, sx, sV, sB),
                sW = y.gK.model('SearchBestVibe', { type: y.gK.literal(sC.r.WAVE), data: eM.G }),
                s$ = y.gK.model('SearchBestPlaylist', { type: y.gK.literal(sC.r.PLAYLIST), data: ew.I }),
                sq = y.gK.model('SearchBestArtist', { type: y.gK.literal(sC.r.ARTIST), data: eK.P }),
                sX = y.gK.model('SearchBestPresave', { type: y.gK.literal(sC.r.UPCOMING), data: tK }),
                sJ = y.gK.model('SearchBestAlbum', { type: y.gK.literal(sC.r.ALBUM), data: eI.J }),
                sY = y.gK.model('SearchBestRecentRelease', { type: y.gK.literal(sC.r.RECENT_RELEASE), data: eI.J }),
                sz = y.gK.model('SearchBestConcert', { type: y.gK.literal(sC.r.CONCERT), data: ao.a }),
                sH = y.gK.model('SearchBestTrack', { type: y.gK.literal(sC.r.TRACK), data: $.v }),
                sQ = y.gK.model('SearchBestPodcast', { type: y.gK.literal(sC.r.PODCAST), data: eI.J }),
                sZ = y.gK.model('SearchBestPodcastEpisode', { type: y.gK.literal(sC.r.PODCAST_EPISODE), data: $.v }),
                s0 = y.gK.model('SearchBestOverview', { type: y.gK.literal(sC.r.OVERVIEW), data: iE }),
                s1 = y.gK.model('SearchBestNonMusic', { type: y.gK.literal(sC.r.NON_MUSIC), data: eI.J }),
                s3 = y.gK.model('SearchBestClip', { type: y.gK.literal(sC.r.CLIP), data: aI }),
                s2 = y.gK.model('SearchBestBookChapter', { type: y.gK.literal(sC.r.BOOK_CHAPTER), data: $.v }),
                s7 = y.gK.union(sJ, sY, sW, sq, sz, sH, sQ, sZ, s0, s1, sX, s$, s3, s2),
                s4 = [sk.n.ARTIST, sk.n.ALBUM, sk.n.TRACK, sk.n.PLAYLIST, sk.n.WAVE, sk.n.PODCAST, sk.n.PODCAST_EPISODE],
                s9 = [sk.n.ALBUM, sk.n.ARTIST, sk.n.PLAYLIST, sk.n.TRACK, sk.n.UGC_TRACK, sk.n.WAVE, sk.n.PODCAST, sk.n.PODCAST_EPISODE, sk.n.CLIP, sk.n.CONCERT],
                s5 = (e) => {
                    var t, a;
                    return (0, y.wg)({ ...(0, e5.v)(e), artists: null != (a = null == e || null == (t = e.artists) ? void 0 : t.map(r7.d)) ? a : [] });
                };
            var s8 = a(93512);
            let s6 = (e) => {
                    var t;
                    let { wave: a } = e;
                    return (0, y.wg)({
                        title: a.title,
                        description: a.subTitle,
                        seeds: null != (t = a.seeds) ? t : [''.concat(a.id.type, ':').concat(a.id.tag)],
                        backgroundColor: a.color,
                        imageUrl: a.image,
                        agent: (0, s8.K)(a.agent),
                    });
                },
                ne = (e) => {
                    let { type: t } = e;
                    switch (t) {
                        case sk.n.UGC_TRACK:
                            return { type: t, data: s5(e.track) };
                        case sk.n.TRACK:
                            return { type: t, data: (0, e5.v)(e.track) };
                        case sk.n.ARTIST:
                            return { type: t, data: (0, r7.d)(e.artist) };
                        case sk.n.PLAYLIST:
                            return { type: t, data: sp({ ...e.playlist, artists: [] }) };
                        case sk.n.ALBUM:
                            return { type: t, data: (0, eW.p)(e.album) };
                        case sk.n.WAVE:
                            return { type: t, data: s6(e) };
                        case sk.n.PODCAST:
                            return { type: t, data: (0, eW.p)(e.podcast) };
                        case sk.n.PODCAST_EPISODE:
                            return { type: t, data: (0, e5.v)(e.podcast_episode) };
                        default:
                            return null;
                    }
                };
            var nt = a(25732);
            let na = y.gK.compose(y.gK.model('SearchHistoryPage', { items: y.gK.array(sj) }), b.p, q.X).actions((e) => ({
                    reset() {
                        e.destroyItems([e.items]);
                    },
                })),
                ni = y.gK
                    .model('SearchHistory', { loadingState: y.gK.enumeration(Object.values(A.G)), shouldUpdateHistory: y.gK.optional(y.gK.boolean, !1) })
                    .views((e) => ({
                        get hasCleared() {
                            return e.loadingState === A.G.RESOLVE;
                        },
                    }))
                    .actions((e) => ({
                        setShouldUpdateHistory(t) {
                            e.shouldUpdateHistory = t;
                        },
                        clear: (0, y.L3)(function* () {
                            if (!(0, y._n)(e)) return;
                            let { user: t } = (0, v.M)(e),
                                { usersResource: a, modelActionsLogger: i } = (0, y._$)(e);
                            if (e.loadingState !== A.G.PENDING && t.account.data.uid)
                                try {
                                    ((e.loadingState = A.G.PENDING), yield a.clearSearchHistory({ userId: t.account.data.uid }), (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (i.error(t), (e.loadingState = A.G.REJECT));
                                }
                        }),
                        reset() {
                            e.loadingState = A.G.IDLE;
                        },
                    })),
                nr = y.gK
                    .compose(
                        y.gK.model('SearchPage', {
                            searchCorrectedText: y.gK.maybeNull(y.gK.string),
                            searchRequestId: y.gK.optional(y.gK.string, ''),
                            bestResults: y.gK.array(s7),
                            historyPage: na,
                            mixes: sA.Y,
                            landing: rF,
                            history: ni,
                            filters: y.gK.maybeNull(y.gK.array(sR)),
                            pagesLoader: (0, rq.I)(sj, { useAppendMode: !0 }),
                            q2vResults: y.gK.array(eM.G),
                        }),
                        b.p,
                        q.X,
                    )
                    .views((e) => ({
                        get isHistoryShimmerVisible() {
                            return e.historyPage.isLoading || e.historyPage.isRejected;
                        },
                        get isHistoryLoading() {
                            return e.historyPage.isLoading;
                        },
                        get isHistoryReady() {
                            return e.historyPage.isNeededToLoad;
                        },
                        get isEmptyHistory() {
                            return !e.historyPage.items.length && e.historyPage.isResolved;
                        },
                        get isShimmerVisible() {
                            return e.isLoading || e.isRejected;
                        },
                        get isEmpty() {
                            return e.pagesLoader.isSomePageResolved && e.pagesLoader.isEmpty && 0 === e.bestResults.length && 0 === e.q2vResults.length;
                        },
                        filterPosition(t) {
                            var a, i;
                            return (null != (i = null == (a = e.filters) ? void 0 : a.findIndex((e) => e.id === t)) ? i : 0) + 1;
                        },
                    }))
                    .actions((e) => {
                        let t = new Map(),
                            a = new Set(),
                            i = (e, i) => {
                                e.forEach((e) => {
                                    let { feedback: r, key: l } = e;
                                    (a.delete(l), i && t.get(l) === r && t.delete(l));
                                });
                            };
                        return {
                            getSearchResults: (0, y.L3)(function* (t) {
                                let { text: a, filter: i, page: r = 0 } = t;
                                if (r > 0 && !e.pagesLoader.isPageNeedToLoad(r)) return;
                                let { searchResource: l } = (0, y._$)(e),
                                    {
                                        settings: { isMobile: s },
                                        experiments: n,
                                        concerts: o,
                                    } = (0, v.M)(e),
                                    d = !n.checkExperiment(E.z.WebNextProductWithoutRecommendation, 'on'),
                                    g = n.checkExperiment(E.z.WebNextSearchConcerts, 'on'),
                                    u = i === sf.$.TOP,
                                    c = o.concertsLocationForRequest;
                                try {
                                    var m, p;
                                    ((e.loadingState = A.G.PENDING), e.pagesLoader.setPageState(r, A.G.PENDING));
                                    let t = yield l.getInstantMixedSearch({
                                        text: a,
                                        type: ((e, t) => {
                                            let { withClips: a, withConcerts: i, withWaves: r } = t,
                                                l = [...s9];
                                            return (
                                                e === sf.$.TOP && (l = l.filter((e) => e !== sk.n.UGC_TRACK)),
                                                a || (l = l.filter((e) => e !== sk.n.CLIP)),
                                                i || (l = l.filter((e) => e !== sk.n.CONCERT)),
                                                r || (l = l.filter((e) => e !== sk.n.WAVE)),
                                                l
                                            );
                                        })(i, { withClips: !s, withConcerts: g, withWaves: d }),
                                        filter: u ? void 0 : i,
                                        withLikesCount: !0,
                                        page: r,
                                        pageSize: sN.k,
                                        withBestResults: u,
                                        locations: c,
                                    });
                                    t.misspellResult && (e.searchCorrectedText = t.misspellResult);
                                    let n = [];
                                    (t.results &&
                                        t.results.length > 0 &&
                                        (n = t.results.map((e) => {
                                            switch (e.type) {
                                                case sk.n.ALBUM:
                                                    return { type: sk.n.ALBUM, data: (0, eW.p)(e.album) };
                                                case sk.n.ARTIST:
                                                    return { type: sk.n.ARTIST, data: (0, r7.d)(e.artist) };
                                                case sk.n.PLAYLIST:
                                                    return { type: sk.n.PLAYLIST, data: sp({ ...e.playlist, artists: [] }) };
                                                case sk.n.UGC_TRACK:
                                                    return { type: sk.n.UGC_TRACK, data: s5(e.track) };
                                                case sk.n.TRACK:
                                                    return { type: sk.n.TRACK, data: (0, e5.v)(e.track) };
                                                case sk.n.WAVE:
                                                    return { type: sk.n.WAVE, data: s6(e) };
                                                case sk.n.PODCAST:
                                                    return { type: sk.n.PODCAST, data: (0, eW.p)(e.podcast) };
                                                case sk.n.CLIP:
                                                    return { type: sk.n.CLIP, data: lg(e.clip) };
                                                case sk.n.PODCAST_EPISODE:
                                                    return { type: sk.n.PODCAST_EPISODE, data: (0, e5.v)(e.podcast_episode) };
                                                case sk.n.CONCERT:
                                                    return { type: sk.n.CONCERT, data: (0, e9.h)(e.concert.concert, e.concert.minPrice) };
                                            }
                                        })),
                                        (e.searchRequestId = t.searchRequestId),
                                        t.bestResults &&
                                            t.bestResults.length > 0 &&
                                            (e.bestResults = (0, y.wg)(
                                                t.bestResults
                                                    .map((e) => {
                                                        switch (e.type) {
                                                            case sC.r.ALBUM:
                                                                return {
                                                                    type: sC.r.ALBUM,
                                                                    data: (0, Q.s)({
                                                                        album: e.best_result_album.album,
                                                                        artists: e.best_result_album.artists,
                                                                        trailer: e.best_result_album.trailer,
                                                                    }),
                                                                };
                                                            case sC.r.PLAYLIST:
                                                                return {
                                                                    type: sC.r.PLAYLIST,
                                                                    data: (0, ea.b)({
                                                                        playlist: e.best_result_playlist.playlist,
                                                                        likesCount: e.best_result_playlist.likesCount,
                                                                        tracksCount: e.best_result_playlist.trackCount,
                                                                        trailer: e.best_result_playlist.trailer,
                                                                    }),
                                                                };
                                                            case sC.r.RECENT_RELEASE:
                                                                return {
                                                                    type: sC.r.RECENT_RELEASE,
                                                                    data: (0, Q.s)({
                                                                        album: e.best_result_recent_release.album,
                                                                        artists: e.best_result_recent_release.artists,
                                                                        trailer: e.best_result_recent_release.trailer,
                                                                    }),
                                                                };
                                                            case sC.r.WAVE:
                                                                return { type: sC.r.WAVE, data: (0, tW.e)(e.best_result_wave) };
                                                            case sC.r.ARTIST:
                                                                return {
                                                                    type: sC.r.ARTIST,
                                                                    data: (0, ee.a)({
                                                                        artist: e.best_result_artist.artist,
                                                                        trailer: e.best_result_artist.trailer,
                                                                        likesCount: e.best_result_artist.likesCount,
                                                                    }),
                                                                };
                                                            case sC.r.UPCOMING:
                                                                return { type: sC.r.UPCOMING, data: ti(e.best_result_upcoming) };
                                                            case sC.r.CONCERT:
                                                                return { type: sC.r.CONCERT, data: rZ(e.best_result_concert) };
                                                            case sC.r.PODCAST:
                                                                return {
                                                                    type: sC.r.PODCAST,
                                                                    data: (0, Q.s)({ album: e.best_result_podcast.album, likesCount: e.best_result_podcast.likesCount }),
                                                                };
                                                            case sC.r.PODCAST_EPISODE:
                                                                return { type: sC.r.PODCAST_EPISODE, data: (0, e5.v)(e.best_result_podcast_episode) };
                                                            case sC.r.OVERVIEW:
                                                                return { type: sC.r.OVERVIEW, data: tf(e.best_result_overview) };
                                                            case sC.r.NON_MUSIC:
                                                                return {
                                                                    type: sC.r.NON_MUSIC,
                                                                    data: (0, Q.s)({
                                                                        album: e.best_result_non_music.album,
                                                                        artists: e.best_result_non_music.artists,
                                                                        releaseYear: e.best_result_non_music.releaseYear,
                                                                    }),
                                                                };
                                                            case sC.r.TRACK:
                                                                return { type: sC.r.TRACK, data: (0, e5.v)(e.best_result_track) };
                                                            case sC.r.CLIP:
                                                                return { type: sC.r.CLIP, data: lg(e.best_result_clip) };
                                                            case sC.r.BOOK_CHAPTER:
                                                                return { type: sC.r.BOOK_CHAPTER, data: (0, e5.v)(e.best_result_book_chapter) };
                                                        }
                                                    })
                                                    .filter((e) => e),
                                            )),
                                        (e.q2vResults = (0, y.wg)(
                                            (null != (m = t.q2vResults) ? m : []).map((e) => {
                                                let { wave: t, agent: a } = e[nt.k.QUERY_TO_VIBE];
                                                return (0, el.l)(t, a);
                                            }),
                                        )),
                                        t.filters && t.filters.length > 0 && (e.filters = (0, y.wg)(t.filters)),
                                        e.pagesLoader.setItems(n, {
                                            page: r,
                                            pager: { page: r, perPage: null != (p = t.perPage) ? p : sN.k, total: 0, lastPage: !!u || t.lastPage },
                                        }),
                                        (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    ((e.loadingState = A.G.REJECT), e.pagesLoader.setItems(null, { responseStatus: r$.F.ERROR, page: r }));
                                }
                            }),
                            getHistory: (0, y.L3)(function* (t) {
                                let { userId: a } = t;
                                if (e.historyPage.loadingState === A.G.PENDING) return;
                                let { usersResource: i, modelActionsLogger: r } = (0, y._$)(e);
                                try {
                                    e.historyPage.loadingState = A.G.PENDING;
                                    let t = yield i.getSearchHistory({ userId: a, supportedTypes: s4 });
                                    ((e.historyPage.items = (0, y.wg)(t.map(ne).filter((e) => e))), (e.historyPage.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (r.error(t), (e.historyPage.loadingState = A.G.REJECT));
                                }
                            }),
                            clearHistory: (0, y.L3)(function* (t) {
                                let { userId: a } = t,
                                    { usersResource: i, modelActionsLogger: r } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING)
                                    try {
                                        ((e.loadingState = A.G.PENDING), yield i.clearSearchHistory({ userId: a }), (e.loadingState = A.G.RESOLVE));
                                    } catch (t) {
                                        (r.error(t), (e.loadingState = A.G.REJECT));
                                    }
                            }),
                            resetHistoryItems() {
                                e.historyPage.reset();
                            },
                            resetHistoryStateRequest() {
                                ((e.historyPage.loadingState = A.G.IDLE), e.historyPage.reset());
                            },
                            resetResults() {
                                ((e.searchRequestId = ''), e.destroyItems([e.bestResults, e.q2vResults]), e.pagesLoader.reset());
                            },
                            resetSearchCorrectedText() {
                                e.searchCorrectedText = null;
                            },
                            reset() {
                                ((e.searchRequestId = ''),
                                    (e.searchCorrectedText = null),
                                    (e.loadingState = A.G.IDLE),
                                    (e.filters = null),
                                    e.destroyItems([e.bestResults, e.q2vResults]),
                                    e.pagesLoader.reset());
                            },
                            sendFeedback: (0, y.L3)(function* (t) {
                                let { searchResource: a, modelActionsLogger: i } = (0, y._$)(e);
                                try {
                                    yield a.sendFeedback(t);
                                } catch (e) {
                                    i.error(e);
                                }
                            }),
                            addQ2vSuggestionFeedback(e) {
                                let a = ((e) => {
                                    let { query: t, suggestionsRequestId: a, type: i, position: r } = e;
                                    return ''.concat(t, ':').concat(a, ':').concat(i, ':').concat(r);
                                })(e);
                                t.has(a) || t.set(a, { ...e, timestamp: new Date().toISOString() });
                            },
                            hasQ2vSuggestionFeedbacks: () => t.size > a.size,
                            sendQ2vSuggestionFeedbacks: (0, y.L3)(function* () {
                                let r = (() => {
                                    let e = [];
                                    return (
                                        t.forEach((t, i) => {
                                            a.has(i) || (a.add(i), e.push({ feedback: t, key: i }));
                                        }),
                                        e
                                    );
                                })();
                                if (0 === r.length) return;
                                let { searchResource: l, modelActionsLogger: s } = (0, y._$)(e);
                                try {
                                    (yield l.sendQ2vSuggestionsFeedback({
                                        events: r.map((e) => {
                                            let { feedback: t } = e;
                                            return t;
                                        }),
                                    }),
                                        i(r, !0));
                                } catch (e) {
                                    (i(r, !1), s.error(e, '[Search] Q2V suggestions feedback send error'));
                                }
                            }),
                        };
                    }),
                nl = y.gK
                    .compose(
                        y.gK.model({
                            meta: y.gK.maybeNull($.v),
                            similarTracks: y.gK.maybeNull(y.gK.array($.v)),
                            prevEntityId: y.gK.maybeNull(y.gK.union(y.gK.string, y.gK.number)),
                            trackId: y.gK.maybeNull(y.gK.union(y.gK.string, y.gK.number)),
                            albumId: y.gK.maybeNull(y.gK.number),
                            isTrackPage: y.gK.optional(y.gK.boolean, !1),
                        }),
                        l5.q,
                        q.X,
                    )
                    .volatile(() => ({ lastTrackInfoTrack: void 0, lastTrackInfoSimilarTracks: void 0 }))
                    .views((e) => ({
                        get shouldReloadMeta() {
                            var t;
                            let a = e.trackId && e.albumId && (0, F.V)(e.trackId, e.albumId);
                            return a === (null == (t = e.meta) ? void 0 : t.entityId) || a === e.prevEntityId;
                        },
                        get isShimmerVisible() {
                            return e.isLoading || e.isRejected;
                        },
                        get seeds() {
                            var a;
                            return ['track:'.concat(null == (a = e.meta) ? void 0 : a.id)];
                        },
                    }))
                    .actions((e) => ({
                        setTrackInfo(t) {
                            var a;
                            (0, y._n)(e) &&
                                ((e.lastTrackInfoTrack === t.track && e.lastTrackInfoSimilarTracks === t.similarTracks && e.isResolved) ||
                                    ((e.meta = (0, e5.v)(t.track)),
                                    (e.similarTracks = (0, y.wg)(null == (a = t.similarTracks) ? void 0 : a.map((e) => (0, e5.v)(e)))),
                                    (e.loadingState = A.G.RESOLVE),
                                    (e.lastTrackInfoTrack = t.track),
                                    (e.lastTrackInfoSimilarTracks = t.similarTracks)));
                        },
                        setIsTrackPage(t) {
                            e.isTrackPage = !!t;
                        },
                        getData: (0, y.L3)(function* () {
                            let { tracksResource: t, modelActionsLogger: a } = (0, y._$)(e);
                            if (!e.trackId || e.loadingState === A.G.PENDING || e.shouldReloadMeta) return null;
                            try {
                                var i;
                                ((e.loadingState = A.G.PENDING), (e.meta = null));
                                let a = yield t.getFullInfoTrack({ trackId: e.trackId, albumId: e.albumId });
                                if (!a) return ((e.loadingState = A.G.REJECT), null);
                                ((e.meta = (0, e5.v)(a.track)),
                                    (e.similarTracks = (0, y.wg)(a.similarTracks.map((e) => (0, e5.v)(e)))),
                                    (e.prevEntityId = a.track.id),
                                    (null == (i = e.meta) ? void 0 : i.resolveAllDisclaimers) && (yield e.meta.resolveAllDisclaimers()),
                                    (e.loadingState = A.G.RESOLVE));
                            } catch (t) {
                                (a.error(t), (e.loadingState = A.G.REJECT));
                            }
                            return null;
                        }),
                        open(t) {
                            let { trackId: a, albumId: i } = t;
                            a && i && ((e.trackId === a && e.albumId === i && e.isOpened) || ((e.trackId = a), (e.albumId = i), (e.isOpened = !0)));
                        },
                        reset() {
                            e.loadingState = A.G.IDLE;
                        },
                    }))
                    .named('TrackPage');
            var ns = a(38147),
                nn = a(26208);
            let no = y.gK
                    .model('BaseAdvertBanner', { type: y.gK.enumeration(Object.values(ns.h)), noAds: y.gK.boolean, hasError: y.gK.boolean, isShowBanner: y.gK.boolean })
                    .views((e) => ({
                        get isBaseVisible() {
                            if (e.noAds || e.hasError || !e.isShowBanner) return !1;
                            let { advertBanners: t } = (0, v.M)(e);
                            if (t.hasBranding) return !1;
                            return t.isVisible(e.type);
                        },
                    }))
                    .actions((e) => ({
                        setType(t) {
                            e.type = t;
                        },
                        toggleNoAdsTrue() {
                            e.noAds = !0;
                        },
                        setIsShowBanner(t) {
                            e.isShowBanner = t;
                        },
                        toggleHasErrorTrue() {
                            e.hasError = !0;
                        },
                        reset() {
                            ((e.type = ns.h.EMPTY), (e.noAds = !1), (e.isShowBanner = !0), (e.hasError = !1));
                        },
                    })),
                nd = no
                    .extend((e) => ({
                        views: {
                            get isVisible() {
                                let { advert: t, experiments: a } = (0, v.M)(e);
                                if (
                                    !a.checkExperiment(E.z.WebNextBrandedPlaylistsAxe, 'on') ||
                                    s.NN ||
                                    e.noAds ||
                                    e.hasError ||
                                    !e.isShowBanner ||
                                    (e.type !== ns.h.EMPTY && e.type !== ns.h.BRANDING) ||
                                    t.isAdvertDisabled(nn.f.AXE_ENTITY_BRANDING)
                                )
                                    return !1;
                                return !0;
                            },
                        },
                    }))
                    .named('BrandedEntityAxeBanner'),
                ng = no
                    .extend((e) => ({
                        views: {
                            get isVisible() {
                                let { advert: t, settings: a, user: i } = (0, v.M)(e);
                                if (!e.noAds && !e.hasError && e.type === ns.h.BRANDING) return !a.isMobile;
                                if (e.noAds || e.hasError || e.type !== ns.h.BRANDING || t.isAdvertDisabled(nn.f.PLAYLIST_BRANDING)) return !1;
                                return !i.hasPlus && !a.isMobile;
                            },
                        },
                    }))
                    .named('BrandedPlaylistBanner');
            var nu = a(49393),
                nc = a(28870);
            let nm = y.gK.model('BrandedPlayerDisclaimer', { advertiser: y.gK.string, token: y.gK.string }),
                np = y.gK.model('BrandedPlayerModal', {
                    imageUri: y.gK.maybeNull(y.gK.string),
                    content: y.gK.string,
                    primaryHref: y.gK.string,
                    shouldShowSecondaryButton: y.gK.boolean,
                    secondaryText: y.gK.maybeNull(y.gK.string),
                }),
                ny = y.gK.model('BrandedPlayerProgressBar', { color: y.gK.maybe(y.gK.string) }),
                nv = y.gK.model('BrandedPlayerData', { thumb: nc.K, progressBar: y.gK.maybeNull(ny), modal: y.gK.maybeNull(np), disclaimer: y.gK.maybeNull(nm) }),
                nE = y.gK
                    .compose(y.gK.model('BrandedPlayerBanner', { data: y.gK.maybeNull(nv), modal: l5.q }), no)
                    .views((e) => ({
                        get isVisible() {
                            let { advert: t, settings: a, user: i } = (0, v.M)(e);
                            if (e.noAds || e.hasError || t.isAdvertDisabled(nn.f.PLAYER_BRANDING)) return !1;
                            return !i.hasPlus && !a.isMobile;
                        },
                    }))
                    .actions((e) => ({
                        setData: (t) => {
                            let { settings: a } = (0, v.M)(e);
                            (a.setCustomPlayerThumb(nu.T.BRANDED), (e.data = (0, y.wg)(t)));
                        },
                    })),
                nb = no
                    .views((e) => ({
                        get isVisible() {
                            if (!e.isBaseVisible) return !1;
                            let {
                                    advert: t,
                                    advertBanners: {
                                        banners: { brandedPlaylistBanner: a, brandedEntityAxeBanner: i },
                                    },
                                } = (0, v.M)(e),
                                r = t.isAdvertDisabled(nn.f.SIDE_BANNER);
                            return !a.isVisible && !i.isVisible && !r;
                        },
                    }))
                    .named('SideAdvertBanner'),
                nS = no
                    .views((e) => {
                        let t = {
                            get isTouchTopAdvertEnabled() {
                                let { advert: t, settings: a } = (0, v.M)(e),
                                    i = t.isAdvertDisabled(nn.f.TOUCH_BANNER);
                                return a.isMobile && !i;
                            },
                            get isVisible() {
                                var a;
                                if (!e.isBaseVisible) return !1;
                                let {
                                        advert: i,
                                        settings: r,
                                        advertBanners: {
                                            banners: { brandedPlaylistBanner: l, brandedEntityAxeBanner: s },
                                        },
                                    } = (0, v.M)(e),
                                    n = i.isAdvertDisabled(nn.f.TOP_BANNER),
                                    o = l.isVisible || s.isVisible;
                                return !(null == (a = r.browserInfo) ? void 0 : a.isTouch) && !t.isTouchTopAdvertEnabled && !o && !n;
                            },
                        };
                        return t;
                    })
                    .named('TopAdvertBanner'),
                nI = y.gK
                    .model('AdvertBanners', {
                        banners: y.gK.model({
                            topAdvertBanner: nS,
                            sideAdvertBanner: nb,
                            brandedPlaylistBanner: ng,
                            brandedPlayerBanner: nE,
                            brandedEntityAxeBanner: nd,
                        }),
                    })
                    .views((e) => {
                        let t = {
                            get values() {
                                return [e.banners.topAdvertBanner, e.banners.sideAdvertBanner, e.banners.brandedPlaylistBanner, e.banners.brandedEntityAxeBanner];
                            },
                            get hasBranding() {
                                return t.values.some((e) => e.type === ns.h.BRANDING);
                            },
                            isVisible(e) {
                                if (e === ns.h.EMPTY) return !0;
                                let a = t.values.filter((e) => e.type !== ns.h.EMPTY);
                                return e === ns.h.DIRECT ? a.every((e) => e.type === ns.h.DIRECT) : e !== ns.h.CREATIVE || a.every((e) => e.type !== ns.h.BRANDING);
                            },
                        };
                        return t;
                    });
            var nK = a(3008),
                nL = a(25874);
            let nT = (e) => {
                    let { text: t, textColor: a, color: i, action: r } = e;
                    return (0, y.wg)({
                        text: t || null,
                        textColor: a || null,
                        color: i || null,
                        action:
                            r &&
                            ((e) => {
                                let { id: t, type: a, value: i, communicationId: r } = e;
                                return (0, y.wg)({ id: t || null, type: a || null, value: i || null, communicationId: r || null });
                            })(r),
                    });
                },
                nh = (e) => {
                    let { bgUrl: t, bgColor: a, title: i, text: r, titleColor: l, textColor: s, imageUrl: n, buttons: o, advDisclaimer: d } = e;
                    return (0, y.wg)({
                        bgUrl: t || null,
                        bgColor: a || null,
                        title: i || null,
                        text: r || null,
                        titleColor: l || null,
                        textColor: s || null,
                        imageUrl: n || null,
                        buttons: o.filter((e) => e.text).map(nT),
                        advDisclaimer: d || null,
                    });
                },
                nf = (e) => {
                    let {
                        isModal: t,
                        withShadow: a,
                        closeActionId: i,
                        bgUrl: r,
                        bgUrlLarge: l,
                        bgColor: s,
                        logoUrl: o,
                        title: d,
                        text: g,
                        titleColor: u,
                        textColor: c,
                        buttons: m,
                        disclaimer: p,
                        disclaimerColor: v,
                        advDisclaimer: E,
                    } = e;
                    return (0, y.wg)({
                        isModal: (0, n.G4)(t),
                        withShadow: (0, n.G4)(a),
                        closeActionId: i || null,
                        bgUrl: r || null,
                        bgUrlLarge: l || null,
                        bgColor: s || null,
                        logoUrl: o || null,
                        title: d || null,
                        text: g || null,
                        titleColor: u || null,
                        textColor: c || null,
                        buttons: m.filter((e) => e.text).map(nT),
                        disclaimer: p || null,
                        disclaimerColor: v || null,
                        advDisclaimer: E || null,
                    });
                };
            var nA = a(30283),
                nN = a(43001);
            let nR = y.gK.model('CommunicationModalContentModel', {
                    isModal: y.gK.boolean,
                    withShadow: y.gK.boolean,
                    closeActionId: y.gK.maybeNull(y.gK.string),
                    bgUrl: y.gK.maybeNull(y.gK.string),
                    bgUrlLarge: y.gK.maybeNull(y.gK.string),
                    bgColor: y.gK.maybeNull(y.gK.string),
                    logoUrl: y.gK.maybeNull(y.gK.string),
                    title: y.gK.maybeNull(y.gK.string),
                    titleColor: y.gK.maybeNull(y.gK.string),
                    text: y.gK.maybeNull(y.gK.string),
                    textColor: y.gK.maybeNull(y.gK.string),
                    buttons: y.gK.array(nN._),
                    disclaimer: y.gK.maybeNull(y.gK.string),
                    disclaimerColor: y.gK.maybeNull(y.gK.string),
                    advDisclaimer: y.gK.maybeNull(y.gK.string),
                }),
                nk = y.gK.model('CommunicationModal', {
                    anchorId: y.gK.enumeration(Object.values(nK.v)),
                    screenId: y.gK.string,
                    content: nR,
                    feedbackToken: y.gK.maybeNull(y.gK.string),
                }),
                nC = l5.q
                    .props({ anchorId: y.gK.maybe(y.gK.enumeration(Object.values(nK.v))), list: y.gK.array(nk) })
                    .views((e) => ({
                        get modalItem() {
                            return e.list.find((t) => t.anchorId === e.anchorId);
                        },
                    }))
                    .actions((e) => ({
                        setAnchorId(t) {
                            e.anchorId = t;
                        },
                    })),
                nP = y.gK.model('CommunicationList', { barBelow: nA.t, modal: nC }),
                nD = y.gK
                    .model('Communication', { loadingState: y.gK.enumeration(Object.values(A.G)), list: y.gK.maybe(nP), errorStatusCode: y.gK.maybeNull(y.gK.number) })
                    .volatile(() => ({ isRecommendationsNotificationDismissed: !1 }))
                    .views((e) => ({
                        get isModalDisplayCompleted() {
                            var t;
                            let { paywall: a } = (0, v.M)(e),
                                i = null == (t = e.list) ? void 0 : t.modal,
                                r = e.loadingState === A.G.RESOLVE || e.loadingState === A.G.REJECT,
                                l = !(null == i ? void 0 : i.modalItem) || i.wasClosed;
                            return a.isPassed && r && l;
                        },
                        get isReadyToShowModal() {
                            var a;
                            let { paywall: t } = (0, v.M)(e),
                                i = null == (a = e.list) ? void 0 : a.modal;
                            return !!((null == i ? void 0 : i.modalItem) && !i.wasOpened && t.isPassed);
                        },
                        get isReadyToShowBarBelow() {
                            var i;
                            let { paywall: t } = (0, v.M)(e),
                                a = null == (i = e.list) ? void 0 : i.barBelow;
                            return !!((null == a ? void 0 : a.barBelowItem) && !a.wasShown && t.isPassed);
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            dismissRecommendationsNotification() {
                                e.isRecommendationsNotificationDismissed = !0;
                            },
                            getData: (0, y.L3)(function* () {
                                let { dynamicPagesResource: t, modelActionsLogger: a } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING && e.loadingState !== A.G.RESOLVE)
                                    try {
                                        e.loadingState = A.G.PENDING;
                                        let a = yield t.getTriggersV2({ anchorIds: Object.values(nK.v) });
                                        if (
                                            (a &&
                                                a.triggers &&
                                                Array.isArray(a.triggers) &&
                                                a.triggers.every(
                                                    (e) =>
                                                        !!(
                                                            e &&
                                                            'object' == typeof e &&
                                                            'anchorId' in e &&
                                                            'triggers' in e &&
                                                            Array.isArray(e.triggers) &&
                                                            e.triggers.every(
                                                                (e) =>
                                                                    !!(
                                                                        e &&
                                                                        'object' == typeof e &&
                                                                        'screenId' in e &&
                                                                        'feedbackToken' in e &&
                                                                        'data' in e &&
                                                                        'meta' in e
                                                                    ),
                                                            )
                                                        ),
                                                ) &&
                                                (e.list = ((e) => {
                                                    let t = [],
                                                        a = [];
                                                    return (
                                                        e.triggers.forEach((e) => {
                                                            var i;
                                                            switch (null == (i = e.triggers[0]) ? void 0 : i.meta.notificationId) {
                                                                case nL.n.BAR_BELOW:
                                                                    return void e.triggers.forEach((e) => {
                                                                        t.push(
                                                                            ((e) => {
                                                                                let t = 'data' in e ? nh(e.data) : nh(e.div),
                                                                                    a = 'feedbackToken' in e ? e.feedbackToken : null,
                                                                                    i = 'anchorId' in e ? e.anchorId : nK.v.ON_START_BAR_BELOW;
                                                                                return (0, y.wg)({ anchorId: i, screenId: e.screenId, content: t, feedbackToken: a });
                                                                            })(e),
                                                                        );
                                                                    });
                                                                case nL.n.FULLSCREEN:
                                                                    return void e.triggers.forEach((e) => {
                                                                        a.push(
                                                                            ((e) => {
                                                                                let t = 'data' in e ? nf(e.data) : nf(e.div),
                                                                                    a = 'feedbackToken' in e ? e.feedbackToken : null,
                                                                                    i = 'anchorId' in e ? e.anchorId : nK.v.ON_START_FULLSCREEN;
                                                                                return (0, y.wg)({ anchorId: i, screenId: e.screenId, content: t, feedbackToken: a });
                                                                            })(e),
                                                                        );
                                                                    });
                                                            }
                                                        }),
                                                        (0, y.wg)({ barBelow: { list: t }, modal: { list: a } })
                                                    );
                                                })(a)),
                                            e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE),
                                            !e.list)
                                        )
                                            return;
                                        let { barBelow: i, modal: r } = e.list;
                                        (i.setAnchorId(nK.v.ON_START_BAR_BELOW), r.setAnchorId(nK.v.ON_START_FULLSCREEN));
                                    } catch (t) {
                                        (a.error(t),
                                            t instanceof K.GX &&
                                                (t.statusCode === K.X1.NOT_FOUND || t.statusCode === K.X1.BAD_REQUEST) &&
                                                (e.errorStatusCode = K.X1.NOT_FOUND),
                                            e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                    }
                            }),
                            showModal() {
                                var a;
                                if (!e.isReadyToShowModal) return;
                                let i = null == (a = e.list) ? void 0 : a.modal,
                                    r = null == i ? void 0 : i.modalItem;
                                i && r && (i.open(), t.shown(r.anchorId, r.screenId, r.feedbackToken));
                            },
                            showBarBelow() {
                                var a;
                                if (!e.isReadyToShowBarBelow) return;
                                let i = null == (a = e.list) ? void 0 : a.barBelow,
                                    r = null == i ? void 0 : i.barBelowItem;
                                i && r && (i.show(), t.shown(r.anchorId, r.screenId, r.feedbackToken));
                            },
                            shown: (0, y.L3)(function* (t, a, i) {
                                let { dynamicPagesResource: r, modelActionsLogger: l } = (0, y._$)(e);
                                try {
                                    i && (yield r.shownV2({ anchorIds: [t], feedbackToken: i }));
                                } catch (e) {
                                    l.error(e);
                                }
                            }),
                            action: (0, y.L3)(function* (t, a, i, r) {
                                let { dynamicPagesResource: l, modelActionsLogger: s } = (0, y._$)(e);
                                try {
                                    r && (yield l.actionV2({ anchorIds: [t], actionId: i, feedbackToken: r }));
                                } catch (e) {
                                    s.error(e);
                                }
                            }),
                        };
                        return t;
                    });
            var n_ = a(18593),
                nw = a(25918);
            let nO = y.gK
                    .model('ContinueListen', {
                        track: y.gK.maybe($.v),
                        trackIndex: y.gK.maybe(y.gK.number),
                        contextType: y.gK.maybeNull(y.gK.enumeration(Object.values(n_.K))),
                        contextId: y.gK.maybeNull(y.gK.union(y.gK.string, y.gK.number)),
                        albumDuration: y.gK.maybe(y.gK.number),
                        albumStreamProgress: y.gK.optional(nw.B, { endPositionSec: 0 }),
                        trackTempStreamProgress: y.gK.optional(nw.B, { endPositionSec: 0 }),
                    })
                    .actions((e) => ({
                        saveTrack: (t) => {
                            let { contextType: a, contextId: i, track: r, isDefaultTrack: l } = t;
                            (l && e.track) || ((e.contextType = a), (e.contextId = i), (e.track = (0, y.wg)((0, sc.HO)(r))));
                        },
                        saveTrackIndex: (t) => {
                            e.trackIndex = t;
                        },
                        saveAlbumDuration: (t) => {
                            e.albumDuration = t;
                        },
                    })),
                nG = y.gK
                    .model({ modal: l5.q })
                    .views((e) => ({
                        shouldShow() {
                            var t;
                            let { experiments: a, user: i, settings: r } = (0, v.M)(e),
                                { sessionStorage: l } = (0, y._$)(e);
                            if (!i.hasPlus || !(null == (t = r.browserInfo) ? void 0 : t.isMobile) || !a.checkExperiment(E.z.WebNextDownloadAppFullscreen, 'on'))
                                return !1;
                            let s = l.get(l2.c.DownloadMobileApp);
                            return null == s || !s.shown;
                        },
                    }))
                    .actions((e) => ({
                        openModal() {
                            var t;
                            let { localStorage: a, sessionStorage: i } = (0, y._$)(e);
                            if (!(null == (t = a.get(l2.c.DownloadMobileApp)) ? void 0 : t.shown)) {
                                (e.modal.open(), a.set(l2.c.DownloadMobileApp, { shown: !0 }), i.set(l2.c.DownloadMobileApp, { shown: !0 }));
                                return;
                            }
                            (setTimeout(() => {
                                e.modal.open();
                            }, 5e3),
                                i.set(l2.c.DownloadMobileApp, { shown: !0 }));
                        },
                    }));
            var nM = a(11028),
                nU = a(64184);
            let nF = y.gK.model('FamilyInviteInfoModel', { name: y.gK.string, avatarUrl: y.gK.string }),
                nx = y.gK
                    .model('FamilyInviteModel', {
                        info: y.gK.model({ loadingState: y.gK.enumeration(Object.values(A.G)), data: y.gK.maybeNull(nF) }),
                        acceptanceLoadingState: y.gK.enumeration(Object.values(A.G)),
                        isSuccess: y.gK.maybe(y.gK.boolean),
                        modal: l5.q,
                        step: y.gK.enumeration('Step', Object.values(nU._)),
                        inviteId: y.gK.maybeNull(y.gK.string),
                        error: y.gK.maybeNull(y.gK.enumeration(Object.values(nM.C))),
                    })
                    .views((e) => ({
                        get hasError() {
                            return !!e.error;
                        },
                        get isInfoShimmerVisible() {
                            return e.info.loadingState === A.G.IDLE || e.info.loadingState === A.G.PENDING;
                        },
                        get isInfoShimmerActive() {
                            return e.info.loadingState === A.G.PENDING;
                        },
                        get isAcceptanceActive() {
                            return e.acceptanceLoadingState === A.G.PENDING;
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            start(a) {
                                (t.setInviteId(a), e.modal.open(), t.getInviteInfo());
                            },
                            retry: (0, y.L3)(function* () {
                                (t.setError(null), t.toggleStepInfo(), e.info.loadingState !== A.G.RESOLVE && (yield t.getInviteInfo()));
                            }),
                            getInviteInfo: (0, y.L3)(function* () {
                                let { familyResource: a, modelActionsLogger: i } = (0, y._$)(e);
                                if (e.inviteId && e.info.loadingState !== A.G.PENDING)
                                    try {
                                        e.info.loadingState = A.G.PENDING;
                                        let i = { inviteId: e.inviteId },
                                            r = yield a.getInviteInfo(i);
                                        if (!r.hasPlus) {
                                            (t.setError(nM.C.SUBSCRIPTION_IS_NOT_AVAILABLE), (e.info.loadingState = A.G.RESOLVE));
                                            return;
                                        }
                                        ((e.info.data = ((e) => {
                                            let { name: t, avatarUrl: a } = e;
                                            return (0, y.wg)({ name: t, avatarUrl: a });
                                        })(r)),
                                            (e.info.loadingState = A.G.RESOLVE));
                                    } catch (a) {
                                        if (((e.info.loadingState = A.G.REJECT), i.error(a), a instanceof K.GX && a.statusCode === K.X1.BAD_REQUEST))
                                            return void t.setError(nM.C.INVITATION_IS_INVALID);
                                        t.setError(nM.C.UNKNOWN);
                                    }
                            }),
                            acceptInvite: (0, y.L3)(function* () {
                                let { familyResource: a, modelActionsLogger: i } = (0, y._$)(e);
                                if (e.inviteId && e.acceptanceLoadingState !== A.G.PENDING)
                                    try {
                                        e.acceptanceLoadingState = A.G.PENDING;
                                        let i = { inviteId: e.inviteId };
                                        (yield a.acceptInvite(i), (e.acceptanceLoadingState = A.G.RESOLVE), t.toggleStateSuccessTrue());
                                    } catch (a) {
                                        if (((e.acceptanceLoadingState = A.G.REJECT), i.error(a), a instanceof K.GX && a.statusCode === K.X1.BAD_REQUEST))
                                            return void t.setError(nM.C.INVITATION_IS_INVALID);
                                        t.setError(nM.C.UNKNOWN);
                                    }
                            }),
                            toggleStepInfo() {
                                e.step = nU._.INFO;
                            },
                            toggleStepSuccess() {
                                e.step = nU._.SUCCESS;
                            },
                            setError(t) {
                                e.error = t;
                            },
                            setInviteId(t) {
                                e.inviteId = t;
                            },
                            toggleStateSuccessTrue() {
                                (t.toggleStepSuccess(), (e.isSuccess = !0));
                            },
                            reset() {
                                ((e.acceptanceLoadingState = A.G.IDLE),
                                    (e.error = null),
                                    (e.info.loadingState = A.G.IDLE),
                                    (e.info.data = null),
                                    (e.inviteId = null),
                                    (e.step = nU._.INFO),
                                    (e.isSuccess = !1));
                            },
                        };
                        return t;
                    }),
                nV = (e) => {
                    switch (e.type) {
                        case H._.MIX_CARD_ITEM:
                            return (0, y.wg)({ type: H._.MIX_CARD_ITEM, data: tY(e.data) });
                        case H._.NON_MUSIC_ALBUM_ITEM:
                            return tn({ album: e.data.album, likesCount: e.data.likesCount, bookmateOptionRequired: e.data.bookmateOptionRequired });
                        case H._.ALBUM_ITEM:
                            return Z(e.data.album, e.data.artists, e.data.trailer);
                        case H._.CHART_ALBUM_ITEM:
                            let t, a, i, r;
                            return (
                                (t = e.data.album),
                                (a = e.data.chart),
                                (i = e.data.likesCount),
                                (r = e.data.trailer),
                                { type: H._.CHART_ALBUM_ITEM, data: (0, Q.s)({ album: t, chart: a, likesCount: i, trailer: r }) }
                            );
                        case H._.ARTIST_ITEM:
                            return et(e.data.artist, e.data.trailer);
                        case H._.PLAYLIST_ITEM:
                            return er(e.data.playlist, e.data.trailer);
                        case H._.PERSONAL_PLAYLIST_ITEM:
                            return t3(e);
                        case H._.LIKED_PLAYLIST_ITEM:
                            return ei({ playlist: e.data.playlist, likesCount: e.data.likesCount, trailer: e.data.trailer });
                    }
                },
                nB = y.gK.model('LandingChartAlbumItem', { type: y.gK.literal(H._.CHART_ALBUM_ITEM), data: eI.J }),
                nj = y.gK.model('LandingMixCardItemModel', { type: y.gK.literal(H._.MIX_CARD_ITEM), data: iU }),
                nW = y.gK.union(eD, e_, eG, i4, eO, nB, aW, nj),
                n$ = y.gK
                    .compose(y.gK.model('LandingBlockEntities', { title: y.gK.maybeNull(y.gK.string), items: y.gK.array(nW) }), q.X)
                    .views((e) => ({
                        get isLoading() {
                            return e.isNeededToLoad || e.loadingState === A.G.PENDING;
                        },
                        get isNotFound() {
                            return e.isRejected;
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, y.L3)(function* (t) {
                            let { blockId: a } = t,
                                { landingResource: i, modelActionsLogger: r } = (0, y._$)(e);
                            if (e.loadingState !== A.G.PENDING)
                                try {
                                    e.loadingState = A.G.PENDING;
                                    let t = yield i.getBlockEntities({ blockId: a, page: 0, pageSize: 100 });
                                    ((e.title = t.title), (e.items = (0, y.wg)(t.items.map(nV))), e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (r.error(t), e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.loadingState = A.G.IDLE), (e.items = (0, y.wg)([])), (e.title = null));
                        },
                    }));
            var nq = a(70030),
                nX = a(11699);
            let nJ = rU
                    .props({
                        id: y.gK.optional(y.gK.string, ''),
                        title: y.gK.optional(y.gK.string, ''),
                        skeletonMeta: y.gK.maybe(y.gK.frozen()),
                        preloadedBlocksMeta: y.gK.maybe(y.gK.frozen()),
                    })
                    .views((e) => {
                        let t = {
                            get isLoaded() {
                                return e.loadingState === A.G.RESOLVE || e.loadingState === A.G.REJECT;
                            },
                            get isSkeletonCreated() {
                                let { landingSdk: t } = (0, y._$)(e);
                                return !!t.skeleton;
                            },
                            get isNeededToInit() {
                                let { loadingState: a } = e;
                                return a === A.G.IDLE || (a === A.G.RESOLVE && !!e.skeletonMeta && !t.isSkeletonCreated);
                            },
                        };
                        return t;
                    })
                    .actions((e) => {
                        let { landingSdk: t, modelActionsLogger: a } = (0, y._$)(e),
                            i = {
                                loadAndCreateSkeleton: (0, y.L3)(function* (i) {
                                    let { preloadBlocksCount: r, skeletonData: l, withWizardRefresh: s } = i;
                                    if (e.loadingState !== A.G.PENDING) {
                                        e.loadingState = A.G.PENDING;
                                        try {
                                            var n;
                                            let a = l;
                                            if (s && l.type === nX.$b.LANDING_PAGE) {
                                                let { wizard: t } = (0, v.M)(e);
                                                (yield t.initializeRefresh(), (a = { ...l, showWizard: t.showInLandings }));
                                            }
                                            if ((yield t.loadAndCreateSkeleton({ data: a }), null == (n = t.skeleton) ? void 0 : n.data.meta)) {
                                                let { blocks: a, id: i, title: r } = t.skeleton.data.meta,
                                                    l = tO(a);
                                                ((e.id = i),
                                                    (e.title = r),
                                                    (e.meta = (0, y.wg)(l.meta)),
                                                    (e.upperBlocks = (0, y.wg)(l.upperBlocks)),
                                                    (e.tabs.data = (0, y.wg)(l.tabs.data)),
                                                    (e.skeletonMeta = t.skeleton.data.meta));
                                            }
                                            (t.skeleton, e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE));
                                        } catch (t) {
                                            (a.error(t), e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                        }
                                    }
                                }),
                                createSkeleton(i) {
                                    let { skeletonData: r } = i;
                                    if (e.loadingState !== A.G.PENDING && e.skeletonMeta) {
                                        e.loadingState = A.G.PENDING;
                                        try {
                                            (t.createSkeleton({ data: { ...r, meta: e.skeletonMeta }, preloadedBlocksMeta: e.preloadedBlocksMeta }),
                                                (e.loadingState = A.G.RESOLVE));
                                        } catch (t) {
                                            (a.error(t), (e.loadingState = A.G.REJECT));
                                        }
                                    }
                                },
                                syncLoadedSdkBlocks() {
                                    var a, r, l, s;
                                    let n = (e) => {
                                        var a, r;
                                        if ((0, e7.Q)(e)) {
                                            null == (r = e.data) || r.blocks.forEach(n);
                                            return;
                                        }
                                        let l = null == (a = t.skeleton) ? void 0 : a.getNodeById(e.id);
                                        l && i.handleSdkBlockUpdate(e, l, l.state.loadingStatus.value);
                                    };
                                    (null == (a = e.upperBlocks) || a.forEach(n), null == (r = e.tabs.data) || r.forEach((e) => e.blocks.forEach(n)));
                                    let o = null == (s = t.skeleton) || null == (l = s.root) ? void 0 : l.getTabsBlock();
                                    o && i.handleSdkTabsBlockUpdate(o, o.state.loadingStatus.value);
                                },
                                handleSdkBlockUpdate(e, t, a) {
                                    switch (a) {
                                        case nq.rl.IDLE:
                                            e.loadingState = eo.IDLE;
                                            break;
                                        case nq.rl.PENDING:
                                            e.loadingState = eo.PENDING;
                                            break;
                                        case nq.rl.REJECT:
                                            e.loadingState = eo.REJECT;
                                            break;
                                        case nq.rl.RESOLVE:
                                            ((e.loadingState = eo.RESOLVE),
                                                (e.data = ((e, t) => {
                                                    if (t.data.meta)
                                                        switch (t.data.type) {
                                                            case ed.t.CONTINUE_LISTEN:
                                                                return tF(t.data.meta);
                                                            case ed.t.LIKES_AND_HISTORY:
                                                                return tJ(t.data.meta);
                                                            case ed.t.CHART_TRACKS:
                                                                return te(t.data.meta);
                                                            case ed.t.NEW_RELEASES:
                                                            case ed.t.EDITORIAL_NEW_RELEASES:
                                                                return tZ(t.data.meta);
                                                            case ed.t.NEW_PLAYLISTS:
                                                            case ed.t.EDITORIAL_COMPILATION:
                                                            case ed.t.RECOMMENDED_PLAYLISTS:
                                                            case ed.t.META_TAG_POPULAR_PLAYLISTS:
                                                            case ed.t.META_TAG_NEW_ALBUMS:
                                                            case ed.t.META_TAG_PLAYLISTS:
                                                            case ed.t.MICRO_GENRE_ALBUMS:
                                                            case ed.t.META_TAG_ALBUMS:
                                                            case ed.t.ARTIST_PLAYLISTS:
                                                            case ed.t.ARTIST_ALBUMS:
                                                            case ed.t.ARTIST_COMPILATIONS:
                                                            case ed.t.ARTIST_STUDIO_ALBUMS:
                                                            case ed.t.ARTIST_SIMILAR_ENTITIES:
                                                            case ed.t.COLLECTION_SIMILAR_ENTITIES:
                                                                return en(t.data.meta);
                                                            case ed.t.WAVES:
                                                            case ed.t.SETS_BY_WAVES:
                                                                return at(t.data.meta);
                                                            case ed.t.WAVES_AGENT:
                                                            case ed.t.SETS_BY_WAVES_AGENT:
                                                                return ae(t.data.meta);
                                                            case ed.t.EDITORIAL_WAVES:
                                                            case ed.t.META_TAG_WAVE:
                                                            case ed.t.MICRO_GENRE_WAVE:
                                                            case ed.t.MICRO_GENRE_SIMILAR_WAVE:
                                                            case ed.t.META_TAG_SIMILAR_WAVE:
                                                                return t$(t.data.meta);
                                                            case ed.t.EDITORIAL_WAVES_AGENT:
                                                            case ed.t.META_TAG_WAVE_AGENT:
                                                            case ed.t.MICRO_GENRE_WAVE_AGENT:
                                                            case ed.t.MICRO_GENRE_SIMILAR_WAVE_AGENT:
                                                            case ed.t.META_TAG_SIMILAR_WAVE_AGENT:
                                                                return tj(t.data.meta);
                                                            case ed.t.EDITORIAL_PROMOTIONS:
                                                                return t4(t.data.meta);
                                                            case ed.t.ITEM_LIST:
                                                                return tX(t.data.meta);
                                                            case ed.t.MIXES_GRID:
                                                            case ed.t.MIXES_MUSIC:
                                                                return tz(t.data.meta);
                                                            case ed.t.NEUROMUSIC:
                                                                return tQ(t.data.meta);
                                                            case ed.t.CONCERTS_TOP:
                                                            case ed.t.CONCERTS_PERSONAL:
                                                            case ed.t.EDITORIAL_CONCERTS:
                                                            case ed.t.VIEWED_CONCERTS:
                                                                return tM(t.data.meta);
                                                            case ed.t.OPEN_PLAYLIST:
                                                            case ed.t.SMART_OPEN_PLAYLIST:
                                                            case ed.t.NON_MUSIC_OPEN_PLAYLIST:
                                                                return t1(t.data.meta, e.id);
                                                            case ed.t.COLLECTION_PLAYLIST_WITH_LIKES:
                                                                return tg(t.data.meta);
                                                            case ed.t.DONATIONS:
                                                                return tV(t.data.meta);
                                                            case ed.t.PERSONAL_PLAYLISTS:
                                                            case ed.t.REWIND_PLAYLISTS:
                                                                return t2(t.data.meta);
                                                            case ed.t.Q2V_SUGGESTIONS:
                                                                return t9(t.data.meta);
                                                            case ed.t.PERSONAL_ARTISTS:
                                                            case ed.t.NEW_STARS_ARTISTS:
                                                            case ed.t.EDITORIAL_ARTISTS:
                                                            case ed.t.META_TAG_POPULAR_ARTISTS:
                                                            case ed.t.MICRO_GENRE_ARTISTS:
                                                            case ed.t.MICRO_GENRE_TOP_ARTISTS:
                                                            case ed.t.META_TAG_ARTISTS:
                                                            case ed.t.SIMILAR_ARTISTS:
                                                                return tB(t.data.meta);
                                                            case ed.t.IN_STYLE:
                                                                return tq(t.data.meta);
                                                            case ed.t.WIZARD:
                                                                return aa(t.data.meta);
                                                            case ed.t.NON_MUSIC_EDITORIAL_COMPILATION:
                                                            case ed.t.NON_MUSIC_CATEGORY:
                                                                return t0(t.data.meta);
                                                            case ed.t.SPECIAL:
                                                                return t8(t.data.meta);
                                                            case ed.t.ALBUM_PROMO:
                                                            case ed.t.SIMPLE_ALBUM_PROMO:
                                                                return t7(t.data.meta);
                                                            case ed.t.ARTIST_RECOMMENDATIONS_PROMO:
                                                            case ed.t.SIMPLE_ARTIST_RECOMMENDATIONS_PROMO:
                                                                return ey(t.data.meta);
                                                            default:
                                                                return;
                                                        }
                                                })(e, t)));
                                    }
                                },
                                handleSdkTabsBlockUpdate(t, a) {
                                    switch (a) {
                                        case nq.rl.IDLE:
                                            e.tabs.loadingState = A.G.IDLE;
                                            break;
                                        case nq.rl.PENDING:
                                            e.tabs.loadingState = A.G.PENDING;
                                            break;
                                        case nq.rl.REJECT:
                                            e.tabs.loadingState = A.G.REJECT;
                                            break;
                                        case nq.rl.RESOLVE: {
                                            var i;
                                            if (!t.data.meta) break;
                                            let a = t6(t.data.meta) || [];
                                            (null == (i = e.tabs.data) ||
                                                i.forEach((e, t) => {
                                                    let i = a.find((t) => {
                                                        var a;
                                                        return t.id === (null == (a = e.data) ? void 0 : a.id);
                                                    });
                                                    e.data = i || a[t];
                                                }),
                                                (e.tabs.loadingState = A.G.RESOLVE));
                                        }
                                    }
                                },
                                reset() {
                                    ((e.loadingState = A.G.IDLE),
                                        (e.meta = null),
                                        (e.skeletonMeta = void 0),
                                        (e.preloadedBlocksMeta = void 0),
                                        e.tabs.reset(),
                                        (e.upperBlocks = null),
                                        t.destroy());
                                },
                            };
                        return i;
                    }),
                nY = (e) => ({ imgUrl: e.imgUrl, title: e.title, url: e.url }),
                nz = y.gK.model('ArtistLink', { imgUrl: y.gK.maybeNull(y.gK.string), title: y.gK.maybeNull(y.gK.string), url: y.gK.maybeNull(y.gK.string) }),
                nH = y.gK
                    .compose(
                        y.gK.model('ArtistAboutModal', {
                            modal: l5.q,
                            artist: y.gK.maybeNull(eK.P),
                            artistType: y.gK.maybeNull(y.gK.enumeration(Object.values(rB.o))),
                            description: y.gK.maybeNull(y.gK.string),
                            lastMonthListeners: y.gK.maybeNull(y.gK.number),
                            lastMonthListenersDelta: y.gK.optional(y.gK.number, 0),
                            covers: y.gK.maybeNull(y.gK.array(y.gK.string)),
                            links: y.gK.maybeNull(y.gK.array(nz)),
                        }),
                        q.X,
                        b.p,
                    )
                    .views((e) => ({
                        get isArtistStatsAvailable() {
                            return Number.isFinite(e.lastMonthListeners);
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            open(a) {
                                a && (t.getData(a), e.modal.open());
                            },
                            getData: (0, y.L3)(function* (t) {
                                let { artistsResource: a, modelActionsLogger: i } = (0, y._$)(e);
                                if (!e.isLoading)
                                    try {
                                        var r, l, s, n, o;
                                        e.loadingState = A.G.PENDING;
                                        let i = yield a.getAboutArtist({ artistId: t });
                                        ((e.artist = (0, ee.a)({ artist: i.artist })),
                                            (e.description = null != (o = i.description) ? o : null),
                                            (e.artistType = i.artistType === rB.o.COMPOSER ? rB.o.COMPOSER : rB.o.ARTIST),
                                            i.stats &&
                                                Number.isFinite(null == (r = i.stats) ? void 0 : r.lastMonthListeners) &&
                                                (e.lastMonthListeners = i.stats.lastMonthListeners),
                                            i.stats &&
                                                Number.isFinite(null == (l = i.stats) ? void 0 : l.lastMonthListenersDelta) &&
                                                (e.lastMonthListenersDelta = i.stats.lastMonthListenersDelta));
                                        let d = null == (s = i.covers) ? void 0 : s.map((e) => e.uri).filter((e) => !!e);
                                        (d && (e.covers = (0, y.wg)(d)),
                                            (e.links = (0, y.wg)(null == (n = i.links) ? void 0 : n.map(nY))),
                                            e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE));
                                    } catch (t) {
                                        (i.error(t), e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                    }
                            }),
                            close() {
                                (e.modal.close(), t.reset());
                            },
                            onOpenChange(a) {
                                (e.modal.onOpenChange(a), a || t.reset());
                            },
                            reset() {
                                ((e.loadingState = A.G.IDLE),
                                    (e.description = null),
                                    (e.lastMonthListeners = null),
                                    (e.lastMonthListenersDelta = 0),
                                    (e.artistType = null),
                                    e.destroyItems([e.artist, e.covers, e.links]));
                            },
                        };
                        return t;
                    }),
                nQ = y.gK
                    .model('ImageSliderModal', {
                        modal: l5.q,
                        images: y.gK.maybeNull(y.gK.array(y.gK.string)),
                        initialSlideIndex: y.gK.optional(y.gK.number, 0),
                        loadedImages: y.gK.maybeNull(y.gK.array(y.gK.string)),
                        sizeImage: y.gK.optional(y.gK.number, 1e3),
                        withAspectRatio: y.gK.optional(y.gK.boolean, !0),
                    })
                    .views((e) => ({ isImageLoaded: (t) => !!t && !!e.loadedImages && e.loadedImages.includes(t) }))
                    .actions((e) => ({
                        openImages(t) {
                            let { images: a, initialSlideIndex: i, sizeImage: r, withAspectRatio: l } = t;
                            ((e.images = (0, y.wg)((0, sc.HO)(a))),
                                (e.sizeImage = null != r ? r : 1e3),
                                (e.withAspectRatio = null == l || l),
                                i && (e.initialSlideIndex = i),
                                e.modal.open());
                        },
                        setImageIsLoaded(t) {
                            var a, i;
                            (e.loadedImages || (e.loadedImages = (0, y.wg)([])),
                                !t || (null == (a = e.loadedImages) ? void 0 : a.includes(t)) || null == (i = e.loadedImages) || i.push(t));
                        },
                        close() {
                            ((e.images = null), (e.initialSlideIndex = 0), (e.loadedImages = null), e.modal.close());
                        },
                    })),
                nZ = y.gK
                    .model('UgcTrackEditModal', { modal: l5.q })
                    .volatile(() => ({ track: null }))
                    .views((e) => ({
                        get trackTitle() {
                            if (!e.track) return '';
                            return e.track.title;
                        },
                        get trackArtist() {
                            if (!e.track) return '';
                            return e.track.artists.map((e) => e.name).join(', ');
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            open(t) {
                                ((e.track = t), e.modal.open());
                            },
                            close() {
                                (e.modal.close(), t.reset());
                            },
                            reset() {
                                e.track = null;
                            },
                        };
                        return t;
                    }),
                n0 = y.gK.model('ModalsModel', {
                    disclaimerModal: l5.q,
                    shortcutsModal: l5.q,
                    aboutAppModal: l5.q,
                    overviewModal: l5.q,
                    ugcTrackEditModal: nZ,
                    crackdownModal: l5.q,
                    overwrittenExperimentsModal: l5.q,
                    overwrittenMocksModal: l5.q,
                    techMetricsExportIntervalModal: l5.q,
                    buySubscriptionModal: l5.q,
                    clearMemoryModal: l5.q,
                    imageSliderModal: nQ,
                    promoLandingBuySubscriptionModal: l5.q,
                    artistAboutModal: nH,
                    bestRecommedationModal: l5.q,
                }),
                n1 = (e) => 'object' == typeof e && e && 'type' in e,
                n3 = (e) => {
                    switch (e.type) {
                        case H._.WAVE_ITEM:
                            return (0, y.wg)({ type: H._.WAVE_ITEM, data: (0, tW.e)(e.data) });
                        case H._.PLAYLIST_ITEM:
                            return (0, y.wg)({ type: H._.PLAYLIST_ITEM, data: (0, ea.b)({ playlist: e.data }) });
                        case H._.ARTIST_ITEM:
                            return (0, y.wg)({ type: H._.ARTIST_ITEM, data: (0, ee.a)({ artist: e.data }) });
                        case H._.ALBUM_ITEM:
                            return (0, y.wg)({ type: H._.ALBUM_ITEM, data: (0, Q.s)({ album: e.data }) });
                    }
                },
                n2 = y.gK.model('PinAlbumItemModel', { type: y.gK.literal(H._.ALBUM_ITEM), data: eI.J }),
                n7 = y.gK.model('PinArtistItemModel', { type: y.gK.literal(H._.ARTIST_ITEM), data: eK.P }),
                n4 = y.gK.model('PinPlaylistItemModel', { type: y.gK.literal(H._.PLAYLIST_ITEM), data: tN.$ }),
                n9 = y.gK.model('PinVibeItemModel', { type: y.gK.literal(H._.WAVE_ITEM), data: eM.G }),
                n5 = y.gK.union(n2, n7, n4, n9),
                n8 = y.gK
                    .model('Pins', { loadingState: y.gK.enumeration(Object.values(A.G)), items: y.gK.maybeNull(y.gK.array(n5)), index: y.gK.map(y.gK.boolean) })
                    .views((e) => ({
                        get filteredItems() {
                            let { experiments: t } = (0, v.M)(e),
                                a = t.checkExperiment(E.z.WebNextProductWithoutRecommendation, 'on');
                            if (!e.items) return null;
                            if (a) return e.items.filter((e) => e.type !== H._.WAVE_ITEM);
                            return e.items;
                        },
                        isPinned: (t) => !!e.index.get(t),
                        get(t) {
                            var a;
                            return null == (a = e.items) ? void 0 : a.find((e) => e.data.pinId === t);
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            deletePin(t) {
                                var a;
                                ((e.items = (0, y.wg)(null == (a = e.items) ? void 0 : a.filter((e) => e.data.pinId !== t))), e.index.delete(t));
                            },
                            addPin(t) {
                                var a, i, r, l;
                                if ((null == (a = e.items) ? void 0 : a.length) === 30) {
                                    let t = null == (l = e.items) ? void 0 : l.pop();
                                    void 0 !== t && e.index.delete(t.data.pinId);
                                }
                                null == (i = e.items) || i.unshift(n3(t));
                                let s = null == (r = e.items) ? void 0 : r.at(0);
                                s && e.index.set(s.data.pinId, !0);
                            },
                            getData: (0, y.L3)(function* () {
                                let { pinsResource: t, modelActionsLogger: a } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING)
                                    try {
                                        var i;
                                        e.loadingState = A.G.PENDING;
                                        let a = yield t.getPins();
                                        ((e.items = (0, y.wg)(a.pins.map(n3))),
                                            null == (i = e.items) ||
                                                i.forEach((t) => {
                                                    e.index.set(t.data.pinId, !0);
                                                }),
                                            (e.loadingState = A.G.RESOLVE));
                                    } catch (t) {
                                        ((e.loadingState = A.G.REJECT), a.error(t));
                                    }
                            }),
                            toggleAlbumPin: (0, y.L3)(function* (a, i) {
                                let { pinResource: r, modelActionsLogger: l } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING)
                                    try {
                                        let l;
                                        if (e.isPinned(i)) return ((l = yield r.unpinAlbum(a)), t.deletePin(i), l);
                                        return ((l = yield r.pinAlbum(a)), n1(l) && t.addPin(l), l);
                                    } catch (e) {
                                        l.error(e);
                                        return;
                                    }
                            }),
                            toggleArtistPin: (0, y.L3)(function* (a, i) {
                                let { pinResource: r, modelActionsLogger: l } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING)
                                    try {
                                        let l;
                                        if (e.isPinned(i)) return ((l = yield r.unpinArtist(a)), t.deletePin(i), l);
                                        return ((l = yield r.pinArtist(a)), n1(l) && t.addPin(l), l);
                                    } catch (e) {
                                        l.error(e);
                                        return;
                                    }
                            }),
                            togglePlaylistPin: (0, y.L3)(function* (a, i) {
                                let { pinResource: r, modelActionsLogger: l } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING)
                                    try {
                                        let l;
                                        if (e.isPinned(i)) return ((l = yield r.unpinPlaylist(a)), t.deletePin(i), l);
                                        return ((l = yield r.pinPlaylist(a)), n1(l) && t.addPin(l), l);
                                    } catch (e) {
                                        l.error(e);
                                        return;
                                    }
                            }),
                            toggleVibePin: (0, y.L3)(function* (a, i) {
                                let { pinResource: r, modelActionsLogger: l } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING)
                                    try {
                                        let l;
                                        if (e.isPinned(i)) return ((l = yield r.unpinWave(a)), t.deletePin(i), l);
                                        return ((l = yield r.pinWave(a)), n1(l) && t.addPin(l), l);
                                    } catch (e) {
                                        l.error(e);
                                        return;
                                    }
                            }),
                        };
                        return t;
                    }),
                n6 = y.gK
                    .model({ modal: l5.q, freemiumCollectionBarrier: y.gK.optional(y.gK.boolean, !1) })
                    .views((e) => {
                        let t = {
                            get shouldShowMobilePaywall() {
                                var a;
                                let { settings: t, user: i, freeAccess: r } = (0, v.M)(e);
                                return !!((null == (a = t.browserInfo) ? void 0 : a.isTouch) && (!i.isAuthorized || r.isFreeWebUser));
                            },
                            get isPassed() {
                                let { desktopPaywall: a } = (0, v.M)(e);
                                return !t.shouldShowMobilePaywall && a.isPassed;
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        openModal() {
                            e.modal.open();
                        },
                        openFreemiumCollectionPaywall() {
                            ((e.freemiumCollectionBarrier = !0), e.modal.open());
                        },
                        clearFreemiumCollectionBarrier() {
                            e.freemiumCollectionBarrier && ((e.freemiumCollectionBarrier = !1), e.modal.close());
                        },
                        closeModal() {
                            if (e.freemiumCollectionBarrier) return;
                            let { desktopPaywall: t } = (0, v.M)(e);
                            (t.startCrackdownTimeout(), e.modal.close());
                        },
                        onOpenChange(t) {
                            if (t || !e.freemiumCollectionBarrier) {
                                if (!t) {
                                    let { desktopPaywall: t } = (0, v.M)(e);
                                    t.startCrackdownTimeout();
                                }
                                e.modal.onOpenChange(t);
                            }
                        },
                    })),
                oe = y.gK.model('AdContainer', {
                    adTitle: y.gK.maybe(y.gK.string),
                    iconSrc: y.gK.maybe(y.gK.string),
                    clickThroughUrl: y.gK.maybe(y.gK.string),
                    src: y.gK.maybe(y.gK.string),
                    clientLegalInfo: y.gK.maybe(y.gK.string),
                    advertiserInfoUrl: y.gK.maybe(y.gK.string),
                });
            var ot = a(70726);
            let oa = y.gK
                .model('Advert', {
                    data: y.gK.maybeNull(oe),
                    isAdvertShown: y.gK.maybe(y.gK.boolean),
                    isAdvertPlaying: y.gK.maybe(y.gK.boolean),
                    isAdvertPlaybackCreated: y.gK.boolean,
                    type: y.gK.maybeNull(y.gK.enumeration(Object.values(ot.I))),
                })
                .views((e) => ({
                    get isAudioAdvert() {
                        return e.type === ot.I.AUDIO;
                    },
                    get isVideoAdvert() {
                        return e.type === ot.I.VIDEO;
                    },
                }))
                .actions((e) => ({
                    setData: (t) => {
                        e.data = (0, y.wg)({
                            adTitle: null == t ? void 0 : t.adTitle,
                            iconSrc: null == t ? void 0 : t.iconSrc,
                            clickThroughUrl: null == t ? void 0 : t.clickThroughUrl,
                            clientLegalInfo: null == t ? void 0 : t.clientLegalInfo,
                            advertiserInfoUrl: null == t ? void 0 : t.advertiserInfoUrl,
                        });
                    },
                    setType(t) {
                        e.type = t;
                    },
                    setAdvertShown: (t) => {
                        e.isAdvertShown = t;
                    },
                    setAdvertPlaying: (t) => {
                        e.isAdvertPlaying = t;
                    },
                    setIsAdvertPlaybackCreated(t) {
                        e.isAdvertPlaybackCreated = t;
                    },
                    isAdvertDisabled(t) {
                        var a, i;
                        let { experiments: r } = (0, v.M)(e),
                            l = null == (i = r.getExperiment(E.z.WebNextDisableAds)) || null == (a = i.value) ? void 0 : a.values;
                        return Array.isArray(l) && l.includes(t);
                    },
                    reset: () => {
                        ((e.data = null), (e.isAdvertPlaying = !0), (e.isAdvertShown = !1), (e.type = null));
                    },
                }));
            var oi = a(12670),
                or = a(37173);
            let ol = y.gK
                .model('FreePlayerAccess', { restrictionModal: y.gK.maybe(y.gK.frozen()) })
                .views((e) => ({
                    get shownRestrictionModal() {
                        var t;
                        return null != (t = e.restrictionModal) ? t : null;
                    },
                }))
                .actions((e) => ({
                    showRestrictionModal(t) {
                        let { user: a, freeAccess: i, fullscreenPlayer: r, sonataState: l } = (0, v.M)(e);
                        if (t === or.W.Playing && l.isGenerativeContext) {
                            e.restrictionModal = void 0;
                            return;
                        }
                        if (!a.isAuthorized) {
                            e.restrictionModal = r.isOpened ? oi.h.FullscreenUnauthorized : oi.h.PlayerAuthorization;
                            return;
                        }
                        if (!(t === or.W.Playing ? i.isFreeDesktopUser || i.limitedFreePlayback : i.isFreeWebUser)) {
                            e.restrictionModal = void 0;
                            return;
                        }
                        e.restrictionModal = r.isOpened ? oi.h.FullscreenSubscription : oi.h.PlayerSubscription;
                    },
                    hideRestrictionModal() {
                        e.restrictionModal = void 0;
                    },
                }));
            var os = a(85585),
                on = a(27277),
                oo = a(48109);
            let od = (e) => {
                    switch (e.data.type) {
                        case aV.R.Generative: {
                            var t;
                            let a = e.data.meta,
                                i = (0, oo.Q)(null == a ? void 0 : a.derivedColors);
                            return (0, y.wg)({
                                id: String(a.id),
                                coverUri: a.imageUrl,
                                title: null != (t = a.title) ? t : '',
                                isAvailable: !0,
                                isRemoved: !1,
                                averageColor: i,
                            });
                        }
                        case aV.R.MusicV2:
                        case aV.R.Clip:
                        case on.z4.Unloaded:
                        case aV.R.Radio:
                            return null;
                        default: {
                            let t = e.data.meta;
                            return (0, y.wg)({ ...(0, M.K)(t), isHiddenFromSonataQueue: e.hidden });
                        }
                    }
                },
                og = $.v.props({ isHiddenFromSonataQueue: y.gK.maybe(y.gK.boolean) }).views((e) => ({
                    get idWithContext() {
                        return e.albumId ? ''.concat(e.id, ':').concat(e.albumId) : e.id;
                    },
                    get mainArtist() {
                        var t, a;
                        return null != (a = null == (t = e.artists) ? void 0 : t[0]) ? a : null;
                    },
                    get isPodcast() {
                        var i;
                        return e.isTrackPodcast || (null == (i = e.mainAlbum) ? void 0 : i.isPodcast);
                    },
                    get isAudiobook() {
                        return e.type === P.S.AUDIOBOOK;
                    },
                    get isFairyTale() {
                        return e.type === P.S.FAIRY_TALE;
                    },
                    get isNonMusic() {
                        return this.isPodcast || this.isAudiobook || this.isFairyTale;
                    },
                    get supportsSpeedControl() {
                        var r;
                        return this.isNonMusic || e.type === P.S.PRACTICE || (null == (r = e.mainAlbum) ? void 0 : r.type) === V._.PRACTICE;
                    },
                })),
                ou = y.gK
                    .compose(
                        y.gK.model('PlayQueue', {
                            isVisible: y.gK.optional(y.gK.boolean, !1),
                            beforeTracksIds: y.gK.maybeNull(y.gK.array(y.gK.number)),
                            afterTracksIds: y.gK.optional(y.gK.frozen(), []),
                            hiddenTrackIds: y.gK.array(y.gK.number),
                            currentIndex: y.gK.optional(y.gK.number, 0),
                            trackMap: y.gK.optional(y.gK.map(og), {}),
                        }),
                        b.p,
                    )
                    .views((e) => ({
                        get isVibeBlockShowed() {
                            let {
                                experiments: t,
                                slam: a,
                                sonataState: { isVibeContext: i, isContextRepeatMode: r },
                            } = (0, v.M)(e);
                            return (
                                !t.checkExperiment(E.z.WebNextProductWithoutRecommendation, 'on') && !a.isOfflineModeEnabled && !i && !r && 0 === e.afterTracksIds.length
                            );
                        },
                        get itemsKeys() {
                            var t, a;
                            return null != (a = null == (t = e.beforeTracksIds) ? void 0 : t.concat(e.afterTracksIds).map(String)) ? a : [];
                        },
                        get isDragAndDropEnabled() {
                            let {
                                experiments: t,
                                sonataState: { isVibeContext: a },
                            } = (0, v.M)(e);
                            return t.checkExperiment(E.z.WebNextPlayQueueDnD, 'on') && !a;
                        },
                    }))
                    .actions((e) => {
                        let t = (t, a) => {
                                let i = t[a];
                                if (!i || (0, on.Re)(i)) return null;
                                let { entity: r } = i,
                                    l = od(r);
                                return !l || l.isHiddenFromSonataQueue ? null : (e.trackMap.has(l.id) || e.trackMap.set(l.id, (0, y.wg)(l)), a);
                            },
                            a = {
                                setVisible() {
                                    e.isVisible = !0;
                                },
                                setInvisible() {
                                    e.isVisible = !1;
                                },
                                updateTracks(e, t, i, r) {
                                    (a.setCurrentTrackId(e, t), a.setBeforeTracksIds(e, i), a.setAfterTracksIds(e, i, r), a.setHiddenTrackIds(e));
                                },
                                setCurrentTrackId(a, i) {
                                    ((e.currentIndex = i), t(a, i));
                                },
                                setBeforeTracksIds(a, i) {
                                    let r = Math.max(0, e.currentIndex - 125) - 1,
                                        l = [];
                                    for (let s = e.currentIndex - 1; s > r; s--) {
                                        let e = i[s];
                                        if ('number' != typeof e) break;
                                        let r = t(a, e);
                                        null !== r && l.unshift(r);
                                    }
                                    e.beforeTracksIds = (0, y.wg)(l);
                                },
                                setAfterTracksIds(a, i, r) {
                                    let l = r === n_.K.Vibe ? 1 : 125,
                                        s = [];
                                    for (let r = e.currentIndex + 1; r < i.length && s.length < l; r++) {
                                        let e = i[r];
                                        if ('number' != typeof e) break;
                                        let l = t(a, e);
                                        null !== l && s.push(l);
                                    }
                                    e.afterTracksIds = s;
                                },
                                setHiddenTrackIds(t) {
                                    let a = [];
                                    for (let e = 0; e < t.length; e++) {
                                        let i = t[e];
                                        i && i.entity.hidden && a.push(e);
                                    }
                                    e.hiddenTrackIds = (0, y.wg)(a);
                                },
                                reset() {
                                    (e.destroyItems([e.beforeTracksIds, e.hiddenTrackIds]), (e.afterTracksIds = []), e.trackMap.clear());
                                },
                            };
                        return a;
                    });
            var oc = a(54020),
                om = a(35301),
                op = a(14984),
                oy = a(12149);
            let ov = (e, t, a) => {
                    let i = Math.floor(Date.now() / 1e3),
                        r = ''.concat(t).concat(i);
                    return {
                        sign: (0, op.createHmac)('sha256', (0, s.Ef)(e, (0, oy.u)()))
                            .update(r)
                            .digest('base64'),
                        timeStamp: i,
                        trackId: t,
                        format: a,
                    };
                },
                oE = (e) => (0, y.wg)({ id: e.id, name: e.name, prettyName: e.prettyName }),
                ob = y.gK.model('MajorModel', { id: y.gK.number, name: y.gK.string, prettyName: y.gK.maybeNull(y.gK.string) }),
                oS = (e) => {
                    if (!e) return;
                    let t = e.split(':'),
                        a = parseInt(t[0] || '0', 10),
                        i = parseFloat(t[1] || '0');
                    return a > 0 ? parseFloat((60 * a + i).toFixed(2)) : i;
                },
                oI = y.gK.model('SyncLyricsLine', { text: y.gK.string, fromSec: y.gK.number, toSec: y.gK.maybe(y.gK.number) }).views((e) => ({
                    get key() {
                        return ''.concat(e.fromSec, ':').concat(e.toSec);
                    },
                })),
                oK = y.gK
                    .compose(
                        y.gK.model('SyncLyrics', {
                            isVisible: y.gK.optional(y.gK.boolean, !1),
                            lines: y.gK.maybeNull(y.gK.array(oI)),
                            major: y.gK.maybeNull(ob),
                            writers: y.gK.maybeNull(y.gK.array(y.gK.string)),
                            lyricId: y.gK.maybeNull(y.gK.number),
                            externalLyricId: y.gK.maybeNull(y.gK.string),
                            currentTrackId: y.gK.maybeNull(y.gK.union(y.gK.string, y.gK.number)),
                            hasLyricsViewed: y.gK.optional(y.gK.boolean, !1),
                        }),
                        q.X,
                    )
                    .views((e) => ({
                        get startSec() {
                            var t;
                            let a = null == (t = e.lines) ? void 0 : t.at(0);
                            return null == a ? void 0 : a.fromSec;
                        },
                        get endSec() {
                            var a;
                            let t = null == (a = e.lines) ? void 0 : a.at(-1);
                            return null == t ? void 0 : t.toSec;
                        },
                        get hasWriters() {
                            var i;
                            return !!(e.writers && (null == (i = e.writers) ? void 0 : i.length) > 0);
                        },
                        get hasInvalidLyrics() {
                            var r;
                            return !!(e.isResolved && (null == (r = e.lines) ? void 0 : r.length) === 0);
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            setVisible() {
                                e.isVisible = !0;
                            },
                            setInvisible() {
                                e.isVisible = !1;
                            },
                            getActiveLineIndex: (t) => {
                                if ((e.startSec && t < e.startSec) || (e.endSec && t > e.endSec)) return null;
                                let a = (e.lines || []).findIndex((e) => (void 0 === e.toSec ? t >= e.fromSec : !!(t >= e.fromSec) && !!(e.toSec >= t)));
                                return a >= 0 ? a : null;
                            },
                            getData: (0, y.L3)(function* (a) {
                                let { config: i, tracksResource: r, modelActionsLogger: l } = (0, y._$)(e);
                                if (a)
                                    try {
                                        ((e.loadingState = A.G.PENDING), (e.currentTrackId = a));
                                        let { downloadUrl: l, major: s, externalLyricId: n, lyricId: o, writers: d } = yield r.getLyrics(ov(i, a, om.o.LRC));
                                        if (e.currentTrackId !== a) return;
                                        ((e.major = oE(s)),
                                            (e.externalLyricId = n),
                                            (e.lyricId = o),
                                            (e.writers = (0, y.wg)(d)),
                                            (e.hasLyricsViewed = !1),
                                            yield t.downloadSyncLyrics(l));
                                    } catch (t) {
                                        if (e.currentTrackId !== a) return;
                                        ((e.currentTrackId = null), (e.loadingState = A.G.REJECT), l.error(t));
                                    }
                            }),
                            downloadSyncLyrics: (0, y.L3)(function* (t) {
                                let { prefixlessResource: a } = (0, y._$)(e),
                                    { currentTrackId: i } = e,
                                    r = yield a.getLyricsText(t);
                                e.currentTrackId === i &&
                                    ((e.lines = (0, y.wg)(
                                        ((e) => {
                                            try {
                                                return (
                                                    ((e) => {
                                                        if ('string' != typeof e) throw TypeError('expect first argument to be a string');
                                                        let t = e.split('\n'),
                                                            a = /\[(\d*:\d*\.?\d*)\]/,
                                                            i = new RegExp(a.source + /(.+)/.source),
                                                            r = [],
                                                            l = [],
                                                            s = { scripts: [] };
                                                        for (let e = 0; e < t.length; e++) {
                                                            let a = t[e];
                                                            if (a && !1 === i.test(a)) r.push(a);
                                                            else break;
                                                        }
                                                        (r.reduce((e, t) => {
                                                            let a = t.trim().slice(1, -1).split(': '),
                                                                i = a[0],
                                                                r = a[1];
                                                            return (void 0 !== i && (e[i] = r), e);
                                                        }, s),
                                                            t.splice(0, r.length));
                                                        let n = new RegExp(''.concat(i.source, '|').concat(a.source));
                                                        t = t.filter((e) => e && n.test(e));
                                                        for (let e = 0, r = t.length; e < r; e++) {
                                                            let s = t[e],
                                                                n = e + 1 < r ? t[e + 1] : null;
                                                            if (s) {
                                                                let e = i.exec(s),
                                                                    t = n ? a.exec(n) : null;
                                                                if (e) {
                                                                    let [, a, i] = e,
                                                                        r = null == t ? void 0 : t[1];
                                                                    a && l.push({ start: oS(a), text: i || '', end: oS(r) });
                                                                }
                                                            }
                                                        }
                                                        return ((s.scripts = l), s);
                                                    })(e).scripts || []
                                                ).map((e) => {
                                                    let { start: t, end: a, text: i } = e;
                                                    return (0, y.wg)({ text: i.trim(), fromSec: t, toSec: a });
                                                });
                                            } catch (e) {
                                                return [];
                                            }
                                        })(r),
                                    )),
                                    (e.loadingState = A.G.RESOLVE));
                            }),
                            sendViews: (0, y.L3)(function* (t) {
                                let { contextId: a, contextType: i } = t,
                                    { lyricViewsResource: r, modelActionsLogger: l } = (0, y._$)(e);
                                if (e.loadingState === A.G.RESOLVE)
                                    try {
                                        if (!e.major || !e.lyricId || !e.externalLyricId || !e.currentTrackId) return;
                                        (yield r.sendViews({
                                            lyricViews: [
                                                {
                                                    id: (0, oc.A)(),
                                                    trackId: e.currentTrackId,
                                                    majorId: e.major.id,
                                                    lyricId: e.lyricId,
                                                    externalLyricId: e.externalLyricId,
                                                    lyricFormat: om.o.LRC,
                                                    albumId: i === n_.K.Album && a ? a : void 0,
                                                    playlistId: i === n_.K.Playlist && a ? a : void 0,
                                                },
                                            ],
                                        }),
                                            (e.hasLyricsViewed = !0));
                                    } catch (e) {
                                        l.error(e);
                                    }
                            }),
                        };
                        return t;
                    }),
                oL = y.gK
                    .compose(y.gK.model('FullscreenPlayer', { mode: y.gK.maybeNull(y.gK.enumeration(Object.values(os.u))), syncLyrics: oK, playQueue: ou }), l5.q)
                    .views((e) => ({
                        get isSplitMode() {
                            return this.isPlayQueueMode || this.isSyncLyricsMode;
                        },
                        get isSyncLyricsMode() {
                            var t;
                            let { sonataState: a } = (0, v.M)(e);
                            return e.mode === os.u.SYNC_LYRICS && !!(null == a || null == (t = a.entityMeta) ? void 0 : t.isSyncLyricsAvailable);
                        },
                        get isPlayQueueMode() {
                            return e.mode === os.u.PLAY_QUEUE;
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            setMode(t) {
                                e.mode = t;
                            },
                            showFullscreenPlayerModal() {
                                (e.syncLyrics.setInvisible(), e.open());
                            },
                            showSyncLyrics() {
                                ((e.mode = os.u.SYNC_LYRICS), e.syncLyrics.setVisible(), e.isOpened || e.open());
                            },
                            hideSyncLyrics() {
                                ((e.mode = null), e.syncLyrics.setInvisible());
                            },
                            showPlayQueue() {
                                ((e.mode = os.u.PLAY_QUEUE), e.playQueue.setVisible(), e.isOpened || e.open());
                            },
                            hidePlayQueue() {
                                ((e.mode = null), e.playQueue.setInvisible());
                            },
                            isModeActive: (t) => e.mode === t,
                            onOpenChange(a) {
                                a ? e.open() : t.close();
                            },
                            close() {
                                ((e.isOpened = !1), e.playQueue.reset(), t.reset());
                            },
                            reset() {
                                e.mode = null;
                            },
                        };
                        return t;
                    }),
                oT = y.gK.model('QualitySettings', { modal: l5.q });
            var oh = a(67960);
            let of = y.gK.model('UtmLink', {
                utmSource: y.gK.maybe(y.gK.string),
                utmCampaign: y.gK.maybe(y.gK.string),
                utmMedium: y.gK.maybe(y.gK.string),
                utmTerm: y.gK.maybe(y.gK.string),
                yclid: y.gK.maybe(y.gK.string),
            });
            var oA = a(14374);
            let oN = (e, t) => {
                let { album: a, isSmartPreview: i } = null != t ? t : {},
                    r = (0, e5.v)(e, { isSmartPreview: i });
                if (a) {
                    let e = Number(r.id);
                    return { ...r, isBest: a.bests.includes(e), positionInAlbum: (0, oA.d)(e, a.trackIdsByVolume) };
                }
                return (0, y.wg)({ ...r });
            };
            var oR = a(27984);
            let ok = y.gK
                    .model('TrailerMeta', {
                        id: y.gK.string,
                        url: y.gK.string,
                        title: y.gK.maybe(y.gK.string),
                        uuid: y.gK.maybe(y.gK.string),
                        coverUri: y.gK.maybe(y.gK.string),
                        averageColor: y.gK.maybe(y.gK.string),
                        albumArtists: y.gK.maybe(y.gK.array(eK.P)),
                        albumType: y.gK.maybe(y.gK.string),
                    })
                    .views((e) => ({
                        getSharingProps(t) {
                            switch (t) {
                                case oR.H.ALBUM:
                                    return { pattern: '/album/:albumId', params: { albumId: e.id } };
                                case oR.H.ARTIST:
                                    return { pattern: '/artist/:artistId', params: { artistId: e.id } };
                                case oR.H.PLAYLIST:
                                    return { pattern: '/playlists/:playlistUuid', params: { playlistUuid: e.uuid } };
                                case oR.H.TRACK:
                                    return { pattern: '/track/:trackId', params: { trackId: e.id } };
                                default:
                                    return { pattern: '/', params: {} };
                            }
                        },
                    })),
                oC = y.gK
                    .model('TrailerState', {
                        contextType: y.gK.maybeNull(y.gK.enumeration(Object.values(n_.K))),
                        contextId: y.gK.maybeNull(y.gK.string),
                        entityMeta: y.gK.maybeNull(og),
                        status: y.gK.enumeration(Object.values(on.MT)),
                    })
                    .actions((e) => ({
                        setContextId: (t) => {
                            e.contextId = String(t);
                        },
                        setContextType: (t) => {
                            e.contextType = t;
                        },
                        setEntityMeta: (t) => {
                            t && t.data.meta && (e.entityMeta = od(t));
                        },
                        setStatus: (t) => {
                            e.status = t;
                        },
                    })),
                oP = $.v.props({ isBest: y.gK.maybe(y.gK.boolean), positionInAlbum: y.gK.maybe(y.gK.number) }).named('TrailerTrack'),
                oD = y.gK
                    .compose(
                        y.gK.model('Trailer', {
                            id: y.gK.maybeNull(y.gK.string),
                            errorStatusCode: y.gK.maybeNull(y.gK.number),
                            modal: l5.q,
                            variant: y.gK.maybeNull(y.gK.enumeration(Object.values(oR.H))),
                            tracks: y.gK.maybeNull(y.gK.array(oP)),
                            meta: y.gK.maybeNull(ok),
                            state: oC,
                            withAnimation: y.gK.boolean,
                            shouldAutoStartPlaying: y.gK.boolean,
                            sonataStatusBeforeTrailerStart: y.gK.enumeration(Object.values(on.MT)),
                            isManuallyPaused: y.gK.boolean,
                            utmLinkModel: y.gK.maybe(of),
                            title: y.gK.maybeNull(y.gK.string),
                            shareable: y.gK.maybeNull(y.gK.boolean),
                            personalColor: y.gK.maybeNull(y.gK.number),
                        }),
                        q.X,
                    )
                    .views((e) => ({
                        get isLoading() {
                            return e.isNeededToLoad || e.loadingState === A.G.PENDING;
                        },
                        get isNotFound() {
                            var t;
                            let a = e.loadingState === A.G.RESOLVE && (null == (t = e.tracks) ? void 0 : t.length) === 0,
                                i = e.errorStatusCode === K.X1.NOT_FOUND;
                            return a || i;
                        },
                        get objectId() {
                            return ''.concat(e.variant, ':').concat(e.id);
                        },
                        get utmLink() {
                            return e.utmLinkModel && (0, sc.HO)(e.utmLinkModel);
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            setUtmLink(t) {
                                t && (e.utmLinkModel = (0, y.wg)(t));
                            },
                            resetUtmLink() {
                                e.utmLinkModel = void 0;
                            },
                            setAnimationState(t) {
                                e.withAnimation = t;
                            },
                            setShouldAutoStartPlaying(t) {
                                e.shouldAutoStartPlaying = t;
                            },
                            setIsManuallyPaused(t) {
                                e.isManuallyPaused = t;
                            },
                            isTrailerActive: (t, a) => !!e.modal.isOpened && e.variant === t && e.id === a,
                            openArtistTrailer(a) {
                                let { sonataState: i } = (0, v.M)(e);
                                t.isTrailerActive(oR.H.ARTIST, a) ||
                                    (t.reset(),
                                    (e.variant = oR.H.ARTIST),
                                    (e.id = a),
                                    (e.sonataStatusBeforeTrailerStart = i.status),
                                    e.modal.open(),
                                    t.getArtistTrailer(a));
                            },
                            openAlbumTrailer(a) {
                                let { sonataState: i } = (0, v.M)(e);
                                t.isTrailerActive(oR.H.ALBUM, String(a)) ||
                                    (t.reset(),
                                    (e.variant = oR.H.ALBUM),
                                    (e.id = String(a)),
                                    (e.sonataStatusBeforeTrailerStart = i.status),
                                    e.modal.open(),
                                    t.getAlbumTrailer(a));
                            },
                            openPlaylistTrailer(a) {
                                let { sonataState: i } = (0, v.M)(e);
                                t.isTrailerActive(oR.H.PLAYLIST, a) ||
                                    (t.reset(),
                                    (e.variant = oR.H.PLAYLIST),
                                    (e.id = a),
                                    (e.sonataStatusBeforeTrailerStart = i.status),
                                    e.modal.open(),
                                    t.getPlaylistTrailer(a));
                            },
                            openTrackTrailer(a) {
                                let { sonataState: i } = (0, v.M)(e);
                                t.isTrailerActive(oR.H.TRACK, a) ||
                                    (t.reset(),
                                    (e.variant = oR.H.TRACK),
                                    (e.id = a),
                                    (e.sonataStatusBeforeTrailerStart = i.status),
                                    e.modal.open(),
                                    t.getTrackTrailer(a));
                            },
                            getArtistTrailer: (0, y.L3)(function* (a) {
                                let { artistsResource: i } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING)
                                    try {
                                        e.loadingState = A.G.PENDING;
                                        let { artist: t, trailer: r } = yield i.getTrailer({ artistId: a });
                                        (r.tracks && (e.tracks = (0, y.wg)(r.tracks.map((e) => oN(e, { isSmartPreview: !0 })))),
                                            r.title && (e.title = r.title),
                                            t &&
                                                (e.meta = ((e) => {
                                                    var t, a;
                                                    let { href: i } = (0, eL.u)('/artist/:artistId', { params: { artistId: e.id } });
                                                    return (0, y.wg)({
                                                        id: String(e.id),
                                                        url: i,
                                                        title: e.name,
                                                        coverUri: null == (t = e.cover) ? void 0 : t.uri,
                                                        averageColor: null == (a = e.cover) ? void 0 : a.color,
                                                    });
                                                })(t)),
                                            (e.loadingState = A.G.RESOLVE));
                                    } catch (e) {
                                        t.handleError(e);
                                    }
                            }),
                            getAlbumTrailer: (0, y.L3)(function* (a) {
                                let { albumResource: i } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING)
                                    try {
                                        e.loadingState = A.G.PENDING;
                                        let { album: t, artists: r, trailer: l, bests: s, trackIdsByVolume: n } = yield i.getTrailer({ albumId: a });
                                        (l.tracks && (e.tracks = (0, y.wg)(l.tracks.map((e) => oN(e, { isSmartPreview: !0, album: { bests: s, trackIdsByVolume: n } })))),
                                            l.title && (e.title = l.title),
                                            t &&
                                                (e.meta = ((e, t) => {
                                                    var a, i;
                                                    let r = null == t ? void 0 : t.map((e) => (0, ee.a)({ artist: e })),
                                                        { href: l } = (0, eL.u)('/album/:albumId', { params: { albumId: e.id } });
                                                    return (0, y.wg)({
                                                        id: String(e.id),
                                                        url: l,
                                                        title: e.title,
                                                        coverUri: null == (a = e.cover) ? void 0 : a.uri,
                                                        averageColor: null == (i = e.cover) ? void 0 : i.color,
                                                        albumArtists: r,
                                                        albumType: e.albumType,
                                                    });
                                                })(t, r)),
                                            (e.loadingState = A.G.RESOLVE));
                                    } catch (e) {
                                        t.handleError(e);
                                    }
                            }),
                            getPlaylistTrailer: (0, y.L3)(function* (a) {
                                let { usersResource: i } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING)
                                    try {
                                        e.loadingState = A.G.PENDING;
                                        let { uid: t, kind: r } = (0, oh.I)(a);
                                        if (!t || !r) {
                                            e.loadingState = A.G.REJECT;
                                            return;
                                        }
                                        let {
                                            playlist: l,
                                            trailer: s,
                                            shareable: n,
                                            personalColor: o,
                                        } = yield i.getPlaylistTrailer({ userId: t, playlistKind: Number(r) });
                                        (s.tracks && (e.tracks = (0, y.wg)(s.tracks.map((e) => oN(e, { isSmartPreview: !0 })))),
                                            s.title && (e.title = s.title),
                                            n && (e.shareable = n),
                                            o && (e.personalColor = o),
                                            l &&
                                                (e.meta = ((e) => {
                                                    var t, a;
                                                    let { href: i } = (0, eL.u)('/playlists/:playlistUuid', { params: { playlistUuid: e.playlistUuid } });
                                                    return (0, y.wg)({
                                                        id: ''.concat(e.uid, ':').concat(e.kind),
                                                        url: i,
                                                        uuid: e.playlistUuid,
                                                        title: e.title,
                                                        coverUri: null == (t = e.cover) ? void 0 : t.uri,
                                                        averageColor: null == (a = e.cover) ? void 0 : a.color,
                                                    });
                                                })(l)),
                                            (e.loadingState = A.G.RESOLVE));
                                    } catch (e) {
                                        t.handleError(e);
                                    }
                            }),
                            getTrackTrailer: (0, y.L3)(function* (a) {
                                let { tracksResource: i } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING)
                                    try {
                                        e.loadingState = A.G.PENDING;
                                        let { track: t, title: n } = yield i.getTrailer({ trackId: a });
                                        if ((n && (e.title = n), t)) {
                                            var r, l, s;
                                            ((e.tracks = (0, y.wg)([oN(t, { isSmartPreview: !0 })])),
                                                (e.meta = (0, y.wg)({
                                                    id: String(t.id),
                                                    url: ((e, t) => {
                                                        if (!t) {
                                                            let { href: t } = (0, eL.u)('/track/:trackId', { params: { trackId: e } });
                                                            return t;
                                                        }
                                                        let { href: a } = (0, eL.u)('/album/:albumId/track/:trackId', { params: { albumId: t, trackId: e } });
                                                        return a;
                                                    })(t.id, null == (l = t.albums) || null == (r = l[0]) ? void 0 : r.id),
                                                    title: t.title,
                                                    coverUri: t.coverUri,
                                                    averageColor: null == (s = t.derivedColors) ? void 0 : s.average,
                                                })));
                                        }
                                        e.loadingState = A.G.RESOLVE;
                                    } catch (e) {
                                        t.handleError(e);
                                    }
                            }),
                            handleError(t) {
                                let { modelActionsLogger: a } = (0, y._$)(e);
                                (a.error(t),
                                    t instanceof K.GX && (t.statusCode === K.X1.NOT_FOUND || t.statusCode === K.X1.BAD_REQUEST) && (e.errorStatusCode = K.X1.NOT_FOUND),
                                    e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                            },
                            reset() {
                                ((e.loadingState = A.G.IDLE),
                                    (e.errorStatusCode = null),
                                    (e.variant = null),
                                    (e.id = null),
                                    (e.tracks = null),
                                    (e.meta = null),
                                    (e.withAnimation = !0),
                                    (e.shouldAutoStartPlaying = !0),
                                    (e.sonataStatusBeforeTrailerStart = on.MT.IDLE),
                                    (e.isManuallyPaused = !0),
                                    (e.title = null),
                                    (e.shareable = null),
                                    (e.personalColor = null));
                            },
                        };
                        return t;
                    });
            var o_ = a(51826),
                ow = a(90420);
            let oO = y.gK
                .compose(
                    y.gK.model('VibeActions', {
                        meta: y.gK.maybeNull(eM.G),
                        applyingSetting: y.gK.maybeNull(y.gK.string),
                        isApplying: y.gK.boolean,
                        vibeResetLoadingState: y.gK.enumeration(Object.values(A.G)),
                    }),
                    q.X,
                )
                .views((e) => ({
                    get isMyVibe() {
                        return e.meta && 1 === e.meta.seeds.length && e.meta.seeds[0] === ow.M1;
                    },
                    get isShuffleVibe() {
                        var t;
                        return e.meta && 1 === e.meta.seeds.length && (null == (t = e.meta.seeds[0]) ? void 0 : t.includes(ow.yx));
                    },
                }))
                .actions((e) => ({
                    getLastVibe: (0, y.L3)(function* () {
                        let { rotorResource: t, modelActionsLogger: a } = (0, y._$)(e);
                        if (e.loadingState !== A.G.PENDING)
                            try {
                                e.loadingState = A.G.PENDING;
                                let a = yield t.waveLast();
                                ((e.meta = (0, el.l)(a)), (e.loadingState = A.G.RESOLVE));
                            } catch (t) {
                                (a.error(t), (e.loadingState = A.G.REJECT));
                            }
                    }),
                    vibeReset: (0, y.L3)(function* () {
                        let { rotorResource: t, modelActionsLogger: a } = (0, y._$)(e);
                        if (e.vibeResetLoadingState !== A.G.PENDING)
                            try {
                                ((e.vibeResetLoadingState = A.G.PENDING),
                                    (yield t.waveLastReset()) === o_.z.OK && (e.meta = (0, el.l)({ name: '', seeds: [ow.M1] })),
                                    (e.vibeResetLoadingState = A.G.RESOLVE));
                            } catch (t) {
                                (a.error(t), (e.vibeResetLoadingState = A.G.REJECT));
                            }
                    }),
                    setApplyingSetting(t) {
                        t ? (e.applyingSetting = (0, y.wg)(t)) : (e.applyingSetting = null);
                    },
                    setIsApplying(t) {
                        e.isApplying = t;
                    },
                    setVibe(t) {
                        e.meta = (0, el.l)(t);
                    },
                    reset() {
                        ((e.meta = null), (e.vibeResetLoadingState = A.G.IDLE), (e.loadingState = A.G.IDLE));
                    },
                }));
            var oG = a(42205);
            let oM = aS.props({ artists: y.gK.array(eK.P), isHiddenFromSonataQueue: y.gK.maybe(y.gK.boolean) }).views((e) => ({
                    get idWithContext() {
                        return String(e.clipId);
                    },
                })),
                oU = y.gK
                    .model('VideoPlayerState', {
                        contextType: y.gK.maybeNull(y.gK.enumeration(Object.values(n_.K))),
                        contextId: y.gK.maybeNull(y.gK.string),
                        entityMeta: y.gK.maybeNull(oM),
                        status: y.gK.enumeration(Object.values(on.MT)),
                        canMoveForward: y.gK.boolean,
                        canMoveBackward: y.gK.boolean,
                    })
                    .actions((e) => ({
                        setContextId: (t) => {
                            e.contextId = String(t);
                        },
                        setContextType: (t) => {
                            e.contextType = t;
                        },
                        setEntityMeta: (t) => {
                            (null == t ? void 0 : t.data.meta) &&
                                (e.entityMeta = ((e) => {
                                    if (e.data.type !== aV.R.Clip) return null;
                                    {
                                        var t;
                                        let a = e.data.meta;
                                        if (!a.clipId) return null;
                                        let i = null == (t = a.artists) ? void 0 : t.map((e) => (0, ee.a)({ artist: e })),
                                            { available: r, disclaimers: l } = (0, e8.f)(a);
                                        return (0, y.wg)({
                                            clipId: a.clipId,
                                            title: a.title,
                                            thumbnail: a.thumbnail,
                                            duration: a.duration,
                                            previewUrl: a.previewUrl,
                                            isAvailable: r,
                                            disclaimers: l,
                                            artists: i,
                                            isHiddenFromSonataQueue: e.hidden,
                                        });
                                    }
                                })(t));
                        },
                        setStatus: (t) => {
                            e.status = t;
                        },
                        setCanMoveForward: (t) => {
                            e.canMoveForward = t;
                        },
                        setCanMoveBackward: (t) => {
                            e.canMoveBackward = t;
                        },
                    })),
                oF = y.gK
                    .compose(
                        y.gK.model('FullscreenVideoPlayer', {
                            modal: l5.q,
                            ids: y.gK.array(y.gK.number),
                            activeIndex: y.gK.maybeNull(y.gK.number),
                            clips: y.gK.array(aI),
                            errorStatusCode: y.gK.maybeNull(y.gK.number),
                            state: oU,
                            sonataStatusBeforeClipStart: y.gK.enumeration(Object.values(on.MT)),
                            isOpenedFromMain: y.gK.maybeNull(y.gK.boolean),
                            withAnimation: y.gK.boolean,
                        }),
                        q.X,
                        b.p,
                    )
                    .volatile(() => ({ isPlaybackReady: !1 }))
                    .views((e) => {
                        let t = {
                            get clipActiveIndex() {
                                return e.activeIndex || 0;
                            },
                            get clipActive() {
                                return e.clips[t.clipActiveIndex];
                            },
                            get isLoading() {
                                return e.isNeededToLoad || e.loadingState === A.G.PENDING;
                            },
                            get isNotFound() {
                                let t = e.isResolved && 0 === e.clips.length;
                                return e.errorStatusCode === K.X1.NOT_FOUND || t;
                            },
                            get isSomethingWrong() {
                                return e.isRejected && !t.isNotFound;
                            },
                            get entitiesData() {
                                return e.ids.map((e) => ({ type: aV.R.Clip, meta: { id: e }, loadEntityMeta: !0 }));
                            },
                            get isPlayingSonataStatusBeforeClipStart() {
                                return e.sonataStatusBeforeClipStart === on.MT.PLAYING;
                            },
                        };
                        return t;
                    })
                    .actions((e) => {
                        let t = {
                            setIds(t) {
                                e.ids = (0, y.wg)(t);
                            },
                            setPlaybackReady(t) {
                                e.isPlaybackReady = t;
                            },
                            setClipIndex() {
                                let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
                                e.activeIndex = t;
                            },
                            setOpenedFromMain() {
                                ((e.isOpenedFromMain = !0), (e.withAnimation = !1));
                            },
                            setAnimationState(t) {
                                e.withAnimation = t;
                            },
                            setSonataStatusBeforeClipStart() {
                                let { sonataState: t } = (0, v.M)(e);
                                e.sonataStatusBeforeClipStart = t.status;
                            },
                            getClips: (0, y.L3)(function* () {
                                let { clipsResource: t, modelActionsLogger: a } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING)
                                    try {
                                        e.loadingState = A.G.PENDING;
                                        let a = yield t.getClip({ clipIds: e.ids });
                                        ((e.ids = (0, y.wg)(a.map((e) => e.clipId))),
                                            (e.clips = (0, y.wg)(a.map(lg))),
                                            (e.activeIndex = (0, oG.z)(e.ids, e.activeIndex)),
                                            e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE));
                                    } catch (t) {
                                        (a.error(t),
                                            t instanceof K.GX && (e.errorStatusCode = t.statusCode),
                                            e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                    }
                            }),
                            reset() {
                                ((e.isPlaybackReady = !1),
                                    (e.loadingState = A.G.IDLE),
                                    (e.activeIndex = null),
                                    (e.errorStatusCode = null),
                                    (e.isOpenedFromMain = null),
                                    (e.withAnimation = !0),
                                    (e.sonataStatusBeforeClipStart = on.MT.IDLE),
                                    e.destroyItems([e.ids, e.clips]));
                            },
                            closeAndReset() {
                                (e.modal.close(), t.reset());
                            },
                        };
                        return t;
                    });
            var ox = a(61655),
                oV = a(11719),
                oB = a(51096),
                oj = a(14841),
                oW = a(8962),
                o$ = a(60338),
                oq = a(86250),
                oX = a(87895),
                oJ = a(80124),
                oY = a(97565),
                oz = a(41978);
            let oH = (e, t) =>
                e.items
                    .map((e, a) => {
                        try {
                            var i, r, l, s, n, o;
                            switch (e.type) {
                                case oV.D.WAVE:
                                    return oz.r.create({
                                        id: e.id,
                                        index: a,
                                        type: oV.D.WAVE,
                                        style: null != (i = e.style) ? i : oB.y.DEFAULT,
                                        description: e.description,
                                        data: (0, el.l)(e.data.wave, e.data.agent),
                                    });
                                case oV.D.ALBUM:
                                    return o$.d.create({
                                        id: e.id,
                                        index: a,
                                        type: oV.D.ALBUM,
                                        style: null != (r = e.style) ? r : oB.y.DEFAULT,
                                        description: e.description,
                                        data: (0, Q.s)({ album: e.data.album, artists: e.data.artists }),
                                    });
                                case oV.D.NON_MUSIC:
                                    return oX._.create({
                                        id: e.id,
                                        index: a,
                                        type: oV.D.NON_MUSIC,
                                        style: null != (l = e.style) ? l : oB.y.DEFAULT,
                                        description: e.description,
                                        data: { album: (0, Q.s)({ album: e.data.album }), resumeFrom: e.data.resumeFrom },
                                    });
                                case oV.D.PROMO_LINK:
                                    return oJ.r.create({
                                        id: e.id,
                                        index: a,
                                        type: oV.D.PROMO_LINK,
                                        style: null != (s = e.style) ? s : oB.y.DEFAULT,
                                        description: e.description,
                                        data: ((e) =>
                                            (0, y.wg)({ id: e.id, title: e.title, description: e.description, url: e.action.weblink, cover: e.cover, color: e.color }))(
                                            e.data,
                                        ),
                                    });
                                case oV.D.SETTING:
                                    return oY.i.create({
                                        id: e.id,
                                        index: a,
                                        type: oV.D.SETTING,
                                        style: null != (n = e.style) ? n : oB.y.DEFAULT,
                                        description: e.description,
                                        data: { title: e.data.title, cover: e.data.cover },
                                    });
                                case oV.D.BACK_TO_MY_WAVE:
                                    return oq.D.create({
                                        id: e.id,
                                        index: a,
                                        type: oV.D.BACK_TO_MY_WAVE,
                                        style: null != (o = e.style) ? o : oB.y.DEFAULT,
                                        description: e.description,
                                        data: ((e) => {
                                            if (!(null == e ? void 0 : e.data)) return;
                                            let { type: t, data: a } = e;
                                            switch (t) {
                                                case ox.b.WAVE: {
                                                    let { wave: e, agent: i } = a;
                                                    if (!e) return;
                                                    return { ...(0, el.l)(e, i), contextType: t };
                                                }
                                                case ox.b.ARTIST:
                                                    return { ...(0, ee.a)({ artist: a }), contextType: t };
                                                case ox.b.ALBUM:
                                                    return { ...(0, Q.s)({ album: a }), contentWarning: a.contentWarning, contextType: t };
                                                case ox.b.PLAYLIST: {
                                                    var i, r;
                                                    let e = { ...a, playlistUuid: null != (r = a.playlistUuid) ? r : '' };
                                                    return { ...(0, ea.b)({ playlist: e }), contextType: t, averageColor: null == (i = e.cover) ? void 0 : i.color };
                                                }
                                                default:
                                                    return;
                                            }
                                        })(e.data.context),
                                    });
                                default:
                                    return null;
                            }
                        } catch (a) {
                            return (null == t || t.error(a, '[Wheel] Item parse error', { item: e }), null);
                        }
                    })
                    .filter((e) => null !== e);
            var oQ = a(9213);
            let oZ = /^#[\da-f]{6}$/i,
                o0 = y.gK
                    .compose(
                        y.gK.model('Wheel', {
                            wheelId: y.gK.optional(y.gK.string, ''),
                            items: y.gK.array(oQ.i),
                            activeIndex: y.gK.optional(y.gK.number, 1),
                            lastRequestId: y.gK.optional(y.gK.string, ''),
                        }),
                        q.X,
                        b.p,
                    )
                    .volatile(() => ({ feedbacksStore: void 0, hasVibePagePlaybackStartedInSession: !1 }))
                    .views((e) => {
                        let t = {
                            get isShimmerVisible() {
                                return e.isNeededToLoad || e.isLoading;
                            },
                            get isEmpty() {
                                return 0 === e.items.length;
                            },
                            get currentBackToMyWaveItem() {
                                return e.items.find((e) => e.type === oV.D.BACK_TO_MY_WAVE);
                            },
                            getCurrentBackToMyWaveData(t) {
                                if (!(null == t ? void 0 : t.data)) return;
                                let { sonataState: a } = (0, v.M)(e),
                                    { contextType: i, contextId: r, status: l } = a;
                                if (l !== on.MT.STOPPED)
                                    return ((e, t, a) => {
                                        let { data: i, style: r } = e;
                                        if (!i || !a) return !1;
                                        switch (i.contextType) {
                                            case ox.b.WAVE: {
                                                if (t !== n_.K.Vibe || !i.seeds.length) return !1;
                                                let e = a.split(',');
                                                return r === oB.y.CONTROL_ACCENT ? e.includes(ow.yx) : (0, oW._)(i.seeds, e);
                                            }
                                            case ox.b.ALBUM:
                                                return t === n_.K.Album && a === String(i.id);
                                            case ox.b.ARTIST:
                                                return t === n_.K.Artist && a === String(i.id);
                                            case ox.b.PLAYLIST:
                                                return t === n_.K.Playlist && (a === i.uuid || a === i.id);
                                        }
                                    })(t, i, r)
                                        ? t.data
                                        : void 0;
                            },
                            get isCurrentBackToMyWaveQ2V() {
                                var a;
                                let i = t.currentBackToMyWaveItem,
                                    { sonataState: r, vibe: l } = (0, v.M)(e);
                                if (!i || i.style === oB.y.CONTROL_ACCENT || !r.isVibeContext || r.status === on.MT.STOPPED) return !1;
                                let s = t.getCurrentBackToMyWaveData(i);
                                return (
                                    ((null == s ? void 0 : s.contextType) === ox.b.WAVE && s.isQ2V) ||
                                    ((null == (a = l.meta) ? void 0 : a.isQ2V) === !0 && l.meta.pinId === r.contextId)
                                );
                            },
                            get currentBackToMyWaveColor() {
                                var i;
                                let e = t.currentBackToMyWaveItem,
                                    a = (null == e ? void 0 : e.style) === oB.y.CONTROL_ACCENT ? void 0 : t.getCurrentBackToMyWaveData(e),
                                    r =
                                        (null == a ? void 0 : a.contextType) === ox.b.WAVE
                                            ? null == (i = a.agent)
                                                ? void 0
                                                : i.cover.color
                                            : null == a
                                              ? void 0
                                              : a.averageColor;
                                if (!r || !oZ.test(r)) return;
                                return r;
                            },
                            get isPersistentFeedbacksAvailable() {
                                var r;
                                return !!(null == (r = e.feedbacksStore) ? void 0 : r.isAvailable());
                            },
                        };
                        return t;
                    })
                    .actions((e) => {
                        let t = new Map(),
                            a = Promise.resolve(),
                            i = async () => {
                                if ((await a, !e.feedbacksStore)) return { feedbacks: [], persistentFeedbackKeys: [] };
                                let t = await e.feedbacksStore.getFeedbacks();
                                return { feedbacks: t.map((e) => e.feedback), persistentFeedbackKeys: t.map((e) => e.feedbackKey) };
                            },
                            r = async () =>
                                e.isPersistentFeedbacksAvailable ? i() : { feedbacks: 0 === t.size ? [] : Array.from(t.values()), persistentFeedbackKeys: [] },
                            l = (a) => {
                                if ((t.clear(), a.persistentFeedbackKeys.length > 0)) {
                                    var i;
                                    null == (i = e.feedbacksStore) || i.clearSentFeedbacks(a.persistentFeedbackKeys);
                                }
                            };
                        return {
                            setFeedbacksStore(t) {
                                e.feedbacksStore = t;
                            },
                            markVibePagePlaybackStarted() {
                                e.hasVibePagePlaybackStartedInSession = !0;
                            },
                            setActiveIndex(t) {
                                e.activeIndex = t;
                            },
                            async addFeedback(i, r, l, s) {
                                let n = { wheelId: e.wheelId, timestamp: Date.now(), eventType: i, item: { type: r, id: l }, position: s };
                                if (e.isPersistentFeedbacksAvailable)
                                    return e.feedbacksStore
                                        ? (a = a
                                              .then(() => {
                                                  let t = e.feedbacksStore;
                                                  return t ? t.addFeedback(n) : Promise.resolve();
                                              })
                                              .catch(() => void 0))
                                        : Promise.resolve();
                                let o = (0, oj.q)(n);
                                t.has(o) || t.set(o, n);
                            },
                            sendFeedbacks: (0, y.L3)(function* () {
                                let { wheelResource: t, modelActionsLogger: a } = (0, y._$)(e),
                                    i = yield r();
                                if (0 !== i.feedbacks.length)
                                    try {
                                        (yield t.feedbacks({ feedbacks: i.feedbacks }), l(i));
                                    } catch (e) {
                                        a.error(e, '[Wheel] Feedbacks send error');
                                    }
                            }),
                            getData: (0, y.L3)(function* (t, a) {
                                let { context: i, forceFetch: s } = t,
                                    n = ((e) => {
                                        switch (e.type) {
                                            case ox.b.ALBUM:
                                            case ox.b.ARTIST:
                                                return ''.concat(e.type, ':').concat(e.data.id);
                                            case ox.b.PLAYLIST:
                                                return ''.concat(e.type, ':').concat(e.data.playlistUuid);
                                            case ox.b.WAVE:
                                                return ''.concat(e.type, ':').concat(e.data.seeds.join(','));
                                            case ox.b.EMPTY:
                                            case ox.b.GENERATIVE:
                                            case ox.b.CLIP:
                                                return e.type;
                                            case ox.b.OTHER:
                                                var t, a;
                                                return ''.concat(e.type, ':').concat(null != (a = null == (t = e.data) ? void 0 : t.id) ? a : '');
                                        }
                                    })(i);
                                if (!s && n === e.lastRequestId) return;
                                let { wheelResource: o, modelActionsLogger: d } = (0, y._$)(e);
                                e.loadingState = A.G.PENDING;
                                let g = yield r();
                                try {
                                    let t = yield o.wheelNew({ context: i, feedbacks: g.feedbacks });
                                    if (
                                        (l(g), (e.wheelId = t.wheelId), (e.items = (0, y.wg)(oH(t, d))), (e.activeIndex = 1), (e.lastRequestId = n), 0 === e.items.length)
                                    )
                                        throw Error('Empty response');
                                    e.loadingState = A.G.RESOLVE;
                                } catch (t) {
                                    if (e.isEmpty && a) {
                                        d.error(t, '[Wheel] Pumpkin');
                                        let i = ((e) => {
                                            let t = e({ id: 'vibe-wheel.activity-description' }),
                                                a = e({ id: 'vibe-wheel.mood-description' });
                                            return {
                                                wheelId: 'PUMPKIN',
                                                items: [
                                                    {
                                                        id: 'activity:wake-up',
                                                        type: oV.D.WAVE,
                                                        data: {
                                                            wave: { name: e({ id: 'vibe-wheel.activity-wake-up' }), description: t, seeds: ['activity:wake-up'] },
                                                            agent: {
                                                                animationUri: 'https://music-custom-wave-media.music.yandex.net/JVsyUlrs9Y',
                                                                cover: {
                                                                    uri: 'https://avatars.mds.yandex.net/get-music-misc/28592/rotor-activity-wake-up-agent-cover-RSUMc/%%',
                                                                    color: '#FFFFD6',
                                                                },
                                                            },
                                                        },
                                                    },
                                                    {
                                                        id: 'activity:road-trip',
                                                        type: oV.D.WAVE,
                                                        data: {
                                                            wave: { name: e({ id: 'vibe-wheel.activity-road-trip' }), description: t, seeds: ['activity:road-trip'] },
                                                            agent: {
                                                                animationUri: 'https://music-custom-wave-media.music.yandex.net/Foah9sRLsS',
                                                                cover: {
                                                                    uri: 'https://avatars.mds.yandex.net/get-music-misc/70683/rotor-activity-road-trip-agent-cover-S1vPp/%%',
                                                                    color: '#FFFFDF',
                                                                },
                                                            },
                                                        },
                                                    },
                                                    {
                                                        id: 'activity:work-background',
                                                        type: oV.D.WAVE,
                                                        data: {
                                                            wave: {
                                                                name: e({ id: 'vibe-wheel.activity-work-background' }),
                                                                description: t,
                                                                seeds: ['activity:work-background'],
                                                            },
                                                            agent: {
                                                                animationUri: 'https://music-custom-wave-media.music.yandex.net/tsXpFHIBjM',
                                                                cover: {
                                                                    uri: 'https://avatars.mds.yandex.net/get-music-misc/2413828/rotor-activity-work-background-agent-cover-5t6qb/%%',
                                                                    color: '#FFFFFF',
                                                                },
                                                            },
                                                        },
                                                    },
                                                    {
                                                        id: 'activity:workout',
                                                        type: oV.D.WAVE,
                                                        data: {
                                                            wave: { name: e({ id: 'vibe-wheel.activity-workout' }), description: t, seeds: ['activity:workout'] },
                                                            agent: {
                                                                animationUri: 'https://music-custom-wave-media.music.yandex.net/PexWCCcEc9',
                                                                cover: {
                                                                    uri: 'https://avatars.mds.yandex.net/get-music-misc/2413828/rotor-activity-workout-agent-cover-Wcrjo/%%',
                                                                    color: '#EBFFFE',
                                                                },
                                                            },
                                                        },
                                                    },
                                                    {
                                                        id: 'activity:fall-asleep',
                                                        type: oV.D.WAVE,
                                                        data: {
                                                            wave: { name: e({ id: 'vibe-wheel.activity-fall-asleep' }), description: t, seeds: ['activity:fall-asleep'] },
                                                            agent: {
                                                                animationUri: 'https://music-custom-wave-media.music.yandex.net/J9QAoYnnPe',
                                                                cover: {
                                                                    uri: 'https://avatars.mds.yandex.net/get-music-misc/28592/rotor-activity-fall-asleep-agent-cover-XaOnj/%%',
                                                                    color: '#FAFFFF',
                                                                },
                                                            },
                                                        },
                                                    },
                                                    {
                                                        id: 'mood:energetic',
                                                        type: oV.D.WAVE,
                                                        data: {
                                                            wave: { name: e({ id: 'vibe-wheel.mood-energetic' }), description: a, seeds: ['mood:energetic'] },
                                                            agent: {
                                                                animationUri: 'https://music-custom-wave-media.music.yandex.net/e6Ptlara08',
                                                                cover: {
                                                                    uri: 'https://avatars.mds.yandex.net/get-music-misc/70683/rotor-mood-energetic-agent-cover-NrJtV/%%',
                                                                    color: '#FDFAFF',
                                                                },
                                                            },
                                                        },
                                                    },
                                                    {
                                                        id: 'mood:happy',
                                                        type: oV.D.WAVE,
                                                        data: {
                                                            wave: { name: e({ id: 'vibe-wheel.mood-happy' }), description: a, seeds: ['mood:happy'] },
                                                            agent: {
                                                                animationUri: 'https://music-custom-wave-media.music.yandex.net/EzOBeQmIXi',
                                                                cover: {
                                                                    uri: 'https://avatars.mds.yandex.net/get-music-misc/70683/rotor-mood-happy-agent-cover-JWFjr/%%',
                                                                    color: '#FFFFE8',
                                                                },
                                                            },
                                                        },
                                                    },
                                                    {
                                                        id: 'mood:sad',
                                                        type: oV.D.WAVE,
                                                        data: {
                                                            wave: { name: e({ id: 'vibe-wheel.mood-sad' }), description: a, seeds: ['mood:sad'] },
                                                            agent: {
                                                                animationUri: 'https://music-custom-wave-media.music.yandex.net/rrF2I4tUvZ',
                                                                cover: {
                                                                    uri: 'https://avatars.mds.yandex.net/get-music-misc/30221/rotor-mood-sad-agent-cover-IN0O6/%%',
                                                                    color: '#EAFFFF',
                                                                },
                                                            },
                                                        },
                                                    },
                                                ],
                                            };
                                        })(a);
                                        ((e.wheelId = i.wheelId), (e.items = (0, y.wg)(oH(i, d))), (e.activeIndex = 1));
                                    } else d.error(t, '[Wheel] Load error');
                                    e.loadingState = A.G.REJECT;
                                }
                            }),
                        };
                    }),
                o1 = (e) => e.map((e) => ({ id: e.id, title: e.title })),
                o3 = y.gK.model('WizardGenre', { id: y.gK.string, title: y.gK.string }),
                o2 = y.gK
                    .model('Wizard2Session', {
                        loadingState: y.gK.enumeration(Object.values(A.G)),
                        genres: y.gK.array(o3),
                        artistsByGenres: y.gK.maybe(y.gK.frozen()),
                        savedLikedArtists: y.gK.array(y.gK.string),
                        likedArtists: y.gK.array(y.gK.string),
                        unlikedArtists: y.gK.array(y.gK.string),
                        filter: y.gK.maybe(y.gK.string),
                    })
                    .views((e) => ({
                        get genreItem() {
                            var t;
                            return null == (t = e.artistsByGenres) ? void 0 : t.get(e.filter);
                        },
                        get artistsByGenre() {
                            var a;
                            return (null == (a = this.genreItem) ? void 0 : a.artists) || [];
                        },
                        get selectedArtistsCounter() {
                            return e.likedArtists.length + e.savedLikedArtists.length - e.unlikedArtists.length;
                        },
                        get remainingLikesToFinish() {
                            return Math.max(0, 3 - this.selectedArtistsCounter);
                        },
                        get canFinish() {
                            return 0 === this.remainingLikesToFinish;
                        },
                        isArtistLiked: (t) => !e.unlikedArtists.includes(t) && (e.likedArtists.includes(t) || e.savedLikedArtists.includes(t)),
                    }))
                    .actions((e) => {
                        let t = {
                            toggleArtistLike: (t) => {
                                let { likedArtists: a, unlikedArtists: i, savedLikedArtists: r } = e,
                                    l = ((e) => {
                                        let { id: t, likedArtists: a, unlikedArtists: i, savedLikedArtists: r } = e,
                                            l = {};
                                        if (a.includes(t)) return ((l.likedArtists = a.filter((e) => e !== t)), l);
                                        let s = r.includes(t),
                                            n = i.includes(t);
                                        return (((l.unlikedArtists = i.filter((e) => e !== t)), s && !n) ? l.unlikedArtists.push(t) : (l.likedArtists = [...a, t]), l);
                                    })({ id: t, likedArtists: a, unlikedArtists: i, savedLikedArtists: r });
                                (l.likedArtists && (e.likedArtists = (0, y.wg)(l.likedArtists)), l.unlikedArtists && (e.unlikedArtists = (0, y.wg)(l.unlikedArtists)));
                            },
                            setFilter: (t) => {
                                e.filter = t;
                            },
                            loadGenres: (0, y.L3)(function* () {
                                let { feedResource: t, modelActionsLogger: a } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING && e.loadingState !== A.G.RESOLVE)
                                    try {
                                        var i;
                                        e.loadingState = A.G.PENDING;
                                        let { genres: a } = yield t.getWizardGenres();
                                        if (((e.genres = (0, y.wg)(o1(a))), !a.length)) throw Error("The wizard's genre array is empty");
                                        ((e.filter = null == (i = a[0]) ? void 0 : i.id),
                                            (e.artistsByGenres = (0, y.wg)(
                                                ((e) => {
                                                    let t = new Map();
                                                    return (
                                                        e.map((e) => {
                                                            t.set(e.id, { loadingState: A.G.IDLE, artists: [], showedArtists: [] });
                                                        }),
                                                        sc.sH.map(t)
                                                    );
                                                })(a),
                                            )),
                                            e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE));
                                    } catch (t) {
                                        (a.error(t), e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                    }
                            }),
                            loadArtists: (0, y.L3)(function* (t) {
                                let { feedResource: a, modelActionsLogger: i } = (0, y._$)(e);
                                if (e.loadingState !== A.G.RESOLVE || !e.filter) return;
                                let r = e.artistsByGenres.get(e.filter);
                                if (r.loadingState !== A.G.PENDING)
                                    try {
                                        r.loadingState = A.G.PENDING;
                                        let { artists: i = [], likedArtists: l = [] } = yield a.getWizardArtistsByGenre({
                                                genre: e.filter,
                                                showedArtists: r.showedArtists,
                                                likedArtists: e.likedArtists,
                                                unlikedArtists: e.unlikedArtists,
                                                countOfNewArtists: t,
                                            }),
                                            s = i.map((e) => (0, ee.a)({ artist: e })),
                                            n = i.map((e) => e.id);
                                        (e.artistsByGenres.set(e.filter, {
                                            artists: [...r.artists, ...s],
                                            showedArtists: [...r.showedArtists, ...n],
                                            loadingState: A.G.RESOLVE,
                                        }),
                                            (e.savedLikedArtists = (0, y.wg)(l.map((e) => String(e)))),
                                            (e.likedArtists = (0, y.wg)([])),
                                            (e.unlikedArtists = (0, y.wg)([])));
                                    } catch (e) {
                                        (i.error(e), (r.loadingState = A.G.REJECT));
                                    }
                            }),
                            finish: (0, y.L3)(function* () {
                                let { feedResource: a, modelActionsLogger: i } = (0, y._$)(e);
                                if (!e.canFinish) return (t.loadArtists(), r$.F.ERROR);
                                if (!e.filter) return r$.F.ERROR;
                                try {
                                    return (yield a.finishWizard({ genre: e.filter, likedArtists: e.likedArtists, unlikedArtists: e.unlikedArtists }), r$.F.OK);
                                } catch (e) {
                                    return (i.error(e), r$.F.ERROR);
                                }
                            }),
                        };
                        return t;
                    });
            var o7 = a(46734);
            let o4 = (e) =>
                    e.map((e) => {
                        var t;
                        return { id: e.id, name: e.name, coverUri: null == (t = e.cover) ? void 0 : t.uri, coordinate: e.coordinate };
                    }),
                o9 = y.gK.model('Wizard3Artist', {
                    id: y.gK.string,
                    name: y.gK.string,
                    coverUri: y.gK.maybe(y.gK.string),
                    coordinate: y.gK.model('Wizard3Coordinate', { x: y.gK.number, y: y.gK.number }),
                }),
                o5 = y.gK.model('Wizard3GenreArtists', {
                    loadingState: y.gK.optional(y.gK.enumeration(Object.values(A.G)), A.G.IDLE),
                    hasMoreArtists: y.gK.optional(y.gK.boolean, !0),
                    artists: y.gK.array(o9),
                });
            var o8 = a(5234);
            let o6 = y.gK.model('Wizard3Progress', {
                    text: y.gK.string,
                    minArtistsForPassedWizard: y.gK.number,
                    countOfLikedArtists: y.gK.number,
                    upperBoundOfLikes: y.gK.number,
                    passBoundOfLikes: y.gK.number,
                    wizardFinished: y.gK.boolean,
                    type: y.gK.enumeration(Object.values(o8.d)),
                }),
                de = y.gK
                    .model('Wizard3Session', {
                        loadingState: y.gK.optional(y.gK.enumeration(Object.values(A.G)), A.G.IDLE),
                        genres: y.gK.array(o3),
                        artistsByGenres: y.gK.map(o5),
                        likedArtists: y.gK.array(y.gK.string),
                        progress: y.gK.maybe(o6),
                        filter: y.gK.maybe(y.gK.string),
                    })
                    .volatile(() => ({ likesRevision: 0, isLikeRequestPending: !1, isFinishing: !1 }))
                    .views((e) => ({
                        get artistsByGenre() {
                            var t, a;
                            return e.filter && null != (a = null == (t = e.artistsByGenres.get(e.filter)) ? void 0 : t.artists.slice()) ? a : [];
                        },
                        get selectedArtistsCounter() {
                            return e.likedArtists.length;
                        },
                        get remainingLikesToFinish() {
                            if (!e.progress) return;
                            return Math.max(0, e.progress.minArtistsForPassedWizard - e.progress.countOfLikedArtists);
                        },
                        get canFinish() {
                            return 0 === this.remainingLikesToFinish;
                        },
                        isArtistLiked: (t) => e.likedArtists.includes(t),
                    }))
                    .actions((e) => {
                        let t = (0, y.L3)(function* (t) {
                                let { wizard3Resource: a } = (0, y._$)(e),
                                    i = e.likesRevision,
                                    r = !e.isLikeRequestPending;
                                e.artistsByGenres.set(t, { loadingState: A.G.PENDING });
                                let {
                                    artists: l = [],
                                    likedArtists: s = [],
                                    progress: n,
                                } = yield a.getInitialArtists({ genre: t, matrixHeight: 9, matrixWidth: 9, wizardType: o7.r.VERTICAL });
                                (e.artistsByGenres.set(t, { loadingState: A.G.RESOLVE, hasMoreArtists: l.length > 0, artists: o4(l) }),
                                    r && i === e.likesRevision && ((e.likedArtists = (0, y.wg)(s.map(String))), (e.progress = (0, y.wg)(n))));
                            }),
                            a = (0, y.L3)(function* (t, a, i) {
                                let { wizard3Resource: r } = (0, y._$)(e),
                                    l = e.likesRevision,
                                    s = !e.isLikeRequestPending;
                                a.loadingState = A.G.PENDING;
                                let { artists: n = [], likedArtists: o = [] } = yield r.getSimilarArtists({
                                    genre: t,
                                    currentArtists: ((e, t) => {
                                        let a = e.reduce((e, t) => Math.max(e, 9 * t.coordinate.y + t.coordinate.x), -1) + 1,
                                            i = e.map((e) => ({ id: e.id, coordinate: { x: e.coordinate.x, y: e.coordinate.y } }));
                                        for (let e = 0; e < t; e++) {
                                            let t = a + e;
                                            i.push({ id: '-1', coordinate: { x: t % 9, y: Math.floor(t / 9) } });
                                        }
                                        return i;
                                    })(a.artists.slice(), i),
                                    wizardType: o7.r.VERTICAL,
                                });
                                (a.artists.push(...o4(n)),
                                    (a.hasMoreArtists = n.length > 0),
                                    s && l === e.likesRevision && (e.likedArtists = (0, y.wg)(o.map(String))),
                                    (a.loadingState = A.G.RESOLVE));
                            });
                        return {
                            setFilter: (t) => {
                                e.filter = t;
                            },
                            toggleArtistLike: (0, y.L3)(function* (t) {
                                if (e.loadingState !== A.G.RESOLVE) return;
                                let { wizard3Resource: a, modelActionsLogger: i } = (0, y._$)(e),
                                    r = e.isArtistLiked(t),
                                    l = ++e.likesRevision;
                                ((e.isLikeRequestPending = !0), r ? e.likedArtists.remove(t) : e.likedArtists.push(t));
                                try {
                                    let i = { selectedArtist: Number(t) },
                                        { likedArtists: s = [], progress: n } = yield r ? a.unlikeArtist(i) : a.likeArtist(i);
                                    l === e.likesRevision && ((e.likedArtists = (0, y.wg)(s.map(String))), (e.progress = (0, y.wg)(n)));
                                } catch (e) {
                                    i.error(e);
                                } finally {
                                    l === e.likesRevision && (e.isLikeRequestPending = !1);
                                }
                            }),
                            finish: (0, y.L3)(function* () {
                                if (e.isFinishing) return r$.F.ERROR;
                                let { wizard3Resource: t, modelActionsLogger: a } = (0, y._$)(e);
                                e.isFinishing = !0;
                                try {
                                    if (!e.canFinish) return (yield t.close(), r$.F.ERROR);
                                    return (yield t.finish(), r$.F.OK);
                                } catch (e) {
                                    return (a.error(e), r$.F.ERROR);
                                } finally {
                                    e.isFinishing = !1;
                                }
                            }),
                            loadGenres: (0, y.L3)(function* () {
                                if (e.loadingState === A.G.PENDING || e.loadingState === A.G.RESOLVE) return;
                                let { wizard3Resource: t, modelActionsLogger: a } = (0, y._$)(e);
                                try {
                                    var i, r;
                                    e.loadingState = A.G.PENDING;
                                    let {
                                        genres: a = [],
                                        artists: l = [],
                                        likedArtists: s = [],
                                        progress: n,
                                    } = yield t.getInitialArtists({ genre: 'all', matrixHeight: 9, matrixWidth: 9, wizardType: o7.r.VERTICAL });
                                    ((e.genres = (0, y.wg)(o1(a))),
                                        (e.filter = null != (r = null == (i = a[0]) ? void 0 : i.id) ? r : 'all'),
                                        e.artistsByGenres.set('all', { loadingState: A.G.RESOLVE, hasMoreArtists: l.length > 0, artists: o4(l) }),
                                        (e.likedArtists = (0, y.wg)(s.map(String))),
                                        (e.progress = (0, y.wg)(n)),
                                        (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (a.error(t), (e.loadingState = A.G.REJECT));
                                }
                            }),
                            loadArtists: (0, y.L3)(function* () {
                                let i = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
                                    r = e.filter;
                                if (e.loadingState !== A.G.RESOLVE || !r || i <= 0) return;
                                let l = e.artistsByGenres.get(r);
                                if ((null == l ? void 0 : l.loadingState) === A.G.PENDING || (null == l ? void 0 : l.hasMoreArtists) === !1) return;
                                let { modelActionsLogger: s } = (0, y._$)(e);
                                try {
                                    (null == l ? void 0 : l.artists.length) ? yield a(r, l, i) : yield t(r);
                                } catch (t) {
                                    if ((s.error(t), null == l ? void 0 : l.artists.length)) {
                                        l.loadingState = A.G.REJECT;
                                        return;
                                    }
                                    e.artistsByGenres.set(r, { loadingState: A.G.REJECT });
                                }
                            }),
                        };
                    }),
                dt = y.gK.model('WizardRefreshRecord', { puid: y.gK.number, showInMyVibe: y.gK.boolean, showInLandings: y.gK.boolean }),
                da = y.gK
                    .model('WizardRefresh', { showInMyVibe: !1, showInLandings: !1, recordToPersist: y.gK.maybe(y.gK.model({ record: dt, cacheSeconds: y.gK.number })) })
                    .volatile(() => ({ isPending: !1 }))
                    .extend((e) => {
                        let t = () => {
                                let { experiments: t } = (0, v.M)(e),
                                    a = E.z.WebNextWizardRefreshConfig;
                                if (t.checkExperiment(E.z.WebNextWizard3, 'on') && t.isExperimentActive(a)) {
                                    var i;
                                    return ((e) => {
                                        if ('object' != typeof e || null === e || !('experiencedCacheSeconds' in e) || !('newbieCacheSeconds' in e)) return;
                                        let { experiencedCacheSeconds: t, newbieCacheSeconds: a } = e;
                                        if ('number' == typeof t && Number.isFinite(t) && !(t <= 0) && 'number' == typeof a && Number.isFinite(a) && !(a <= 0))
                                            return { experiencedCacheSeconds: t, newbieCacheSeconds: a };
                                    })(null == (i = t.getExperiment(a)) ? void 0 : i.value);
                                }
                            },
                            a = () => {
                                let { user: t } = (0, v.M)(e);
                                if (void 0 === t.puid) return;
                                let { containerStorage: a } = (0, y._$)(e);
                                return ((e, t) => {
                                    if ('object' != typeof e || null === e || !('puid' in e) || !('showInMyVibe' in e) || !('showInLandings' in e)) return;
                                    let { puid: a, showInMyVibe: i, showInLandings: r } = e;
                                    if ('number' == typeof a && Number.isFinite(a) && a === t && 'boolean' == typeof i && 'boolean' == typeof r)
                                        return { puid: a, showInMyVibe: i, showInLandings: r };
                                })(a.get(l2.c.WizardRefresh), t.puid);
                            },
                            i = (t, a) => {
                                let { containerStorage: i } = (0, y._$)(e);
                                i.set(l2.c.WizardRefresh, t, { path: '/', expires: new Date(Date.now() + 1e3 * a) });
                            },
                            r = (t) => {
                                ((e.showInMyVibe = t.showInMyVibe), (e.showInLandings = t.showInLandings));
                            };
                        return {
                            views: {
                                get isEnabled() {
                                    let { user: a } = (0, v.M)(e);
                                    return !!t() && a.isAuthorized;
                                },
                            },
                            actions: {
                                initialize: (0, y.L3)(function* () {
                                    let l,
                                        s = t(),
                                        { user: n } = (0, v.M)(e),
                                        o = n.puid;
                                    if (!s || !n.isAuthorized || void 0 === o) return;
                                    let d = a();
                                    if (d) return void r(d);
                                    if (e.isPending) return void (yield (0, sc.z7)(() => !e.isPending));
                                    let { wizard3Resource: g, modelActionsLogger: u } = (0, y._$)(e);
                                    e.isPending = !0;
                                    try {
                                        l = yield g.isNeedToPass();
                                    } catch (t) {
                                        (u.error(t), (e.showInMyVibe = !1), (e.showInLandings = !1));
                                        return;
                                    } finally {
                                        e.isPending = !1;
                                    }
                                    let c = a();
                                    if (c) return void r(c);
                                    let m = { puid: o, showInMyVibe: l.needToPassOnRelogin, showInLandings: l.needToPassOnTabs };
                                    (r(m), i(m, l.needToPassWizard ? s.newbieCacheSeconds : s.experiencedCacheSeconds));
                                }),
                                suppress() {
                                    let { user: a } = (0, v.M)(e),
                                        l = t();
                                    if (!l || !a.isAuthorized || void 0 === a.puid) return;
                                    let s = { puid: a.puid, showInMyVibe: !1, showInLandings: !1 };
                                    (r(s), i(s, l.experiencedCacheSeconds));
                                },
                                persistResponse() {
                                    let r = e.recordToPersist;
                                    if (!r) return;
                                    let { record: l, cacheSeconds: s } = r,
                                        { user: n } = (0, v.M)(e);
                                    t() && n.isAuthorized && n.puid === l.puid && (a() || i(l, s), (e.recordToPersist = void 0));
                                },
                            },
                        };
                    }),
                di = y.gK
                    .model('Wizard', { modal: l5.q, introModal: l5.q, sessionV2: o2, sessionV3: de, refresh: y.gK.optional(da, {}) })
                    .views((e) => {
                        let t = {
                            get isAvailable() {
                                let { experiments: t } = (0, v.M)(e);
                                return !t.isExperimentActive(E.z.WebNextProductWithoutRecommendation);
                            },
                            get activeSession() {
                                let { experiments: t } = (0, v.M)(e);
                                return t.checkExperiment(E.z.WebNextWizard3, 'on') ? e.sessionV3 : e.sessionV2;
                            },
                            get loadingState() {
                                return t.activeSession.loadingState;
                            },
                            get genres() {
                                return t.activeSession.genres;
                            },
                            get filter() {
                                return t.activeSession.filter;
                            },
                            get artistsByGenre() {
                                return t.activeSession.artistsByGenre;
                            },
                            get selectedArtistsQuantity() {
                                return t.activeSession.selectedArtistsCounter;
                            },
                            get canFinish() {
                                return t.activeSession.canFinish;
                            },
                            get remainingLikesToFinish() {
                                return t.activeSession.remainingLikesToFinish;
                            },
                            get progressText() {
                                var a;
                                return t.activeSession === e.sessionV3 ? (null == (a = e.sessionV3.progress) ? void 0 : a.text) : void 0;
                            },
                            get showInLandings() {
                                if (!t.isAvailable) return !1;
                                let { user: a } = (0, v.M)(e),
                                    i = a.isAuthorized && !a.settings.wizardIsPassed;
                                return e.refresh.isEnabled ? e.refresh.showInLandings : i;
                            },
                            get showInMyVibe() {
                                let { experiments: a } = (0, v.M)(e);
                                return t.isAvailable && e.refresh.isEnabled && e.refresh.showInMyVibe && a.checkExperiment(E.z.WebNextNewWaveWizard, 'on');
                            },
                            get canOpenMyVibeIntro() {
                                let { communication: a } = (0, v.M)(e);
                                return !e.refresh.isPending && t.showInMyVibe && a.isModalDisplayCompleted && !e.modal.isOpened && !e.introModal.isOpened;
                            },
                            isArtistLiked: (e) => t.activeSession.isArtistLiked(e),
                        };
                        return t;
                    })
                    .actions((e) => {
                        let t = {
                            async initializeRefresh() {
                                await e.refresh.initialize();
                            },
                            openMyVibeIntro() {
                                e.canOpenMyVibeIntro && e.introModal.open();
                            },
                            openSession() {
                                e.isAvailable && !e.modal.isOpened && e.modal.open();
                            },
                            closeSession() {
                                (e.modal.isOpened && e.refresh.suppress(), e.modal.close());
                            },
                            acceptInvitation() {
                                (e.refresh.suppress(), e.introModal.close(), t.openSession());
                            },
                            declineInvitation() {
                                (e.refresh.suppress(), e.introModal.close());
                                let { wizard3Resource: t, modelActionsLogger: a } = (0, y._$)(e);
                                t.close().catch((e) => {
                                    a.error(e);
                                });
                            },
                            async loadGenres() {
                                await e.activeSession.loadGenres();
                            },
                            async loadArtists(t) {
                                await e.activeSession.loadArtists(t);
                            },
                            setFilter(t) {
                                e.activeSession.setFilter(t);
                            },
                            toggleArtistLike(t) {
                                e.activeSession.toggleArtistLike(t);
                            },
                            finish: (0, y.L3)(function* () {
                                let t = yield e.activeSession.finish();
                                if (t !== r$.F.OK) return t;
                                e.refresh.suppress();
                                let { experiments: a, user: i } = (0, v.M)(e);
                                if (a.isExperimentActive(E.z.WebNextTagSandbox)) {
                                    let { tagSandbox: t } = (0, y._$)(e);
                                    t.send('preferences_wizard_finished', {});
                                }
                                return (e.refresh.isEnabled || (i.settings.isLoading && (yield (0, sc.z7)(() => !i.settings.isLoading)), yield i.getSettings()), t);
                            }),
                        };
                        return t;
                    }),
                dr = y.gK.model('Credit', { title: y.gK.string, value: y.gK.string }),
                dl = y.gK
                    .model('CurrentClipInfo', {
                        id: y.gK.maybeNull(y.gK.number),
                        clip: y.gK.maybeNull(aI),
                        clipLoadingState: y.gK.enumeration(Object.values(A.G)),
                        creditsLoadingState: y.gK.enumeration(Object.values(A.G)),
                        credits: y.gK.maybeNull(y.gK.array(dr)),
                        modal: l5.q,
                    })
                    .views((e) => ({
                        get isClipIdle() {
                            return e.clipLoadingState === A.G.IDLE;
                        },
                        get isClipLoading() {
                            return e.clipLoadingState === A.G.PENDING;
                        },
                        get isClipRejected() {
                            return e.clipLoadingState === A.G.REJECT;
                        },
                        get isCreditsIdle() {
                            return e.creditsLoadingState === A.G.IDLE;
                        },
                        get isCreditsLoading() {
                            return e.creditsLoadingState === A.G.PENDING;
                        },
                        get isCreditsRejected() {
                            return e.creditsLoadingState === A.G.REJECT;
                        },
                        get isRejected() {
                            return e.creditsLoadingState === A.G.REJECT && e.clipLoadingState === A.G.REJECT;
                        },
                    }))
                    .actions((e) => ({
                        setClipId(t) {
                            e.id = t;
                        },
                        getClip: (0, y.L3)(function* () {
                            let { clipsResource: t, modelActionsLogger: a } = (0, y._$)(e);
                            if (e.id && e.clipLoadingState !== A.G.PENDING)
                                try {
                                    e.clipLoadingState = A.G.PENDING;
                                    let [a] = yield t.getClip({ clipIds: [e.id] });
                                    if (!a) return;
                                    ((e.clip = lg(a)), (e.clipLoadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (a.error(t), (e.clipLoadingState = A.G.REJECT));
                                }
                        }),
                        getCreditsInfo: (0, y.L3)(function* () {
                            let { clipsResource: t, modelActionsLogger: a } = (0, y._$)(e);
                            if (!e.id || e.creditsLoadingState === A.G.PENDING) return null;
                            try {
                                e.creditsLoadingState = A.G.PENDING;
                                let a = yield t.getCredits({ clipId: e.id });
                                ((e.credits = (0, y.wg)(null == a ? void 0 : a.credits)), (e.creditsLoadingState = A.G.RESOLVE));
                            } catch (t) {
                                (a.error(t), (e.creditsLoadingState = A.G.REJECT));
                            }
                            return null;
                        }),
                        reset() {
                            ((e.id = null), (e.clip = null), (e.clipLoadingState = A.G.IDLE), (e.creditsLoadingState = A.G.IDLE), (e.credits = null));
                        },
                    })),
                ds = y.gK.model('TranslationsModel', { data: y.gK.frozen() }),
                dn = y.gK
                    .model('ReleaseNotes', { modal: l5.q, translations: y.gK.maybeNull(ds), sortedDescReleaseNotesKeys: y.gK.maybeNull(y.gK.array(y.gK.string)) })
                    .views((e) => ({
                        get isReady() {
                            var t;
                            return !!(
                                (null == (t = e.translations) ? void 0 : t.data) &&
                                'object' == typeof e.translations.data &&
                                Object.keys(e.translations.data).length > 0
                            );
                        },
                    }))
                    .actions((e) => ({
                        setSortedDescReleaseNotesKeys: (t) => {
                            e.sortedDescReleaseNotesKeys = (0, y.wg)(t);
                        },
                        setTranslationsReleaseNotes: (t) => {
                            t && (e.translations = ds.create({ data: t }));
                        },
                    })),
                dd = y.gK
                    .model('ForcedLogin')
                    .views((e) => ({
                        get isExperimentEnabled() {
                            let { experiments: t } = (0, v.M)(e);
                            return t.loadingState === A.G.RESOLVE && t.checkExperiment(E.z.WebNextForcedLogin, 'on-load');
                        },
                        get isEligible() {
                            return !1;
                        },
                    }))
                    .volatile(() => ({ hasAttempted: !1, isSuppressed: !1 }))
                    .actions((e) => ({
                        tryLogin() {
                            if (e.isSuppressed || e.hasAttempted || !e.isEligible) return;
                            let { authorization: t, containerStorage: a } = (0, y._$)(e);
                            if (null !== a.get(l2.c.ForcedLoginSuppressed, !1)) {
                                ((e.isSuppressed = !0), a.remove(l2.c.ForcedLoginSuppressed));
                                return;
                            }
                            null === a.get(l2.c.ForcedLoginAttempt, !1) &&
                                t.authorizationUrl &&
                                (a.set(l2.c.ForcedLoginAttempt, '1', { expires: 1, path: '/' }),
                                '1' === a.get(l2.c.ForcedLoginAttempt) && ((e.hasAttempted = !0), t.redirectToAuthorizationUrl()));
                        },
                        suppress() {},
                    }));
            var dg = a(80989),
                du = a(21377),
                dc = a(9264),
                dm = a(51966),
                dp = a(98939);
            let dy = (e) => 'object' == typeof e && null !== e && 'errorName' in e,
                dv = async (e) => {
                    if (!(e instanceof K.GX) || e.statusCode !== K.X1.BAD_REQUEST || !(0, dp.Nh)(e.cause) || !e.cause.response) return null;
                    try {
                        let t = await e.cause.response.json();
                        if (!(0, n.u4)(t)) return null;
                        let a = {};
                        'string' == typeof t.name && (a.errorName = t.name);
                        let i = t.details;
                        return ((0, n.u4)(i) && 'string' == typeof i.correctRoomId && (a.correctRoomId = i.correctRoomId), a);
                    } catch (e) {
                        return null;
                    }
                },
                dE = y.gK
                    .compose(
                        y.gK.model('Multivibe', {
                            contextMenuRooms: y.gK.map(dc.u.props({ isRenamed: !1 })),
                            invitationRoom: y.gK.maybeNull(a5.b),
                            createdRoomId: y.gK.maybeNull(y.gK.string),
                            duplicateRoomId: y.gK.maybeNull(y.gK.string),
                            promoModal: l5.q,
                            inviteModal: l5.q,
                            disabledRoomInfoModal: l5.q,
                            disabledRoomId: y.gK.maybeNull(y.gK.string),
                            errorName: y.gK.maybeNull(y.gK.string),
                        }),
                        q.X,
                        b.p,
                    )
                    .views((e) => ({
                        get isEnabled() {
                            let { experiments: t } = (0, v.M)(e);
                            return t.checkExperiment(E.z.WebNextWaveForTwo, 'on');
                        },
                        get isOnboardingEnabled() {
                            let { experiments: t } = (0, v.M)(e);
                            return t.checkExperiment(E.z.WebNextWaveForTwoOnboarding, 'on');
                        },
                        get isGetRoomByIdLoading() {
                            return e.isNeededToLoad || e.loadingState === A.G.PENDING;
                        },
                        get isGetRoomByIdRejected() {
                            return e.loadingState === A.G.REJECT;
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            setContextMenuRoom(t, a, i) {
                                let r = e.contextMenuRooms.get(t);
                                if ((null == r ? void 0 : r.id) === a) {
                                    r.isRenamed || (r.name = i);
                                    return;
                                }
                                e.contextMenuRooms.set(t, { id: a, name: i });
                            },
                            renameContextMenuRoom(a, i, r) {
                                for (let l of ((null == r ? void 0 : r.length) && t.setContextMenuRoom((0, dg.f)(r), a, i), e.contextMenuRooms.values()))
                                    l.id === a && ((l.name = i), (l.isRenamed = !0));
                            },
                            removeContextMenuRoom(t) {
                                e.contextMenuRooms.delete(t);
                            },
                            getRoomById: (0, y.L3)(function* (t) {
                                let { roomId: a } = t;
                                if (e.loadingState === A.G.PENDING) return;
                                let { waveResource: i, modelActionsLogger: r } = (0, y._$)(e);
                                ((e.invitationRoom = null), (e.errorName = null));
                                try {
                                    e.loadingState = A.G.PENDING;
                                    let t = yield i.getRoomById({ roomId: a });
                                    ((e.invitationRoom = (0, y.wg)((0, tm.Q)(t))), e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (r.error(t),
                                        t instanceof K.GX && t.statusCode === K.X1.NOT_FOUND && (e.errorName = du.z.ROOM_NOT_FOUND),
                                        e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                }
                            }),
                            createRoom: (0, y.L3)(function* () {
                                let { waveResource: t, modelActionsLogger: a } = (0, y._$)(e);
                                e.errorName = null;
                                try {
                                    let a = yield t.createRoom();
                                    if (!(0, dm.a)(a)) return r$.F.ERROR;
                                    let i = (0, tm.Q)(a);
                                    return ((e.createdRoomId = null == i ? void 0 : i.id), r$.F.OK);
                                } catch (i) {
                                    a.error(i);
                                    let t = yield dv(i);
                                    return (dy(t) && t.errorName === du.z.ROOM_LIMIT_EXCEEDED && (e.errorName = du.z.ROOM_LIMIT_EXCEEDED), r$.F.ERROR);
                                }
                            }),
                            enterRoom: (0, y.L3)(function* (t) {
                                let { waveResource: a, modelActionsLogger: i } = (0, y._$)(e);
                                ((e.errorName = null), (e.duplicateRoomId = null));
                                try {
                                    let i = yield a.enterRoom(t);
                                    if (!(0, dm.a)(i)) return r$.F.ERROR;
                                    return ((e.invitationRoom = (0, y.wg)((0, tm.Q)(i))), r$.F.OK);
                                } catch (a) {
                                    i.error(a);
                                    let t = yield dv(a);
                                    return (
                                        dy(t) &&
                                            t.errorName === du.z.ROOM_DUPLICATION &&
                                            t.correctRoomId &&
                                            ((e.errorName = du.z.ROOM_DUPLICATION), (e.duplicateRoomId = t.correctRoomId)),
                                        r$.F.ERROR
                                    );
                                }
                            }),
                            setDisabledRoomId(t) {
                                e.disabledRoomId = t;
                            },
                            resetDisabledRoomId() {
                                e.disabledRoomId = null;
                            },
                            resetDuplicateRoomId() {
                                e.duplicateRoomId = null;
                            },
                            resetErrorName() {
                                e.errorName = null;
                            },
                            reset() {
                                ((e.loadingState = A.G.IDLE),
                                    (e.duplicateRoomId = null),
                                    (e.disabledRoomId = null),
                                    (e.errorName = null),
                                    e.destroyItems([e.invitationRoom]));
                            },
                        };
                        return t;
                    }),
                db = y.gK
                    .model('ContextMenuAddTracksToPlaylist', { playlistsWithoutTracks: y.gK.array(tN.$), playlistsLoadingState: q.X, tracksLoadingState: q.X })
                    .views((e) => ({
                        get isPlaylistsLoading() {
                            return e.playlistsLoadingState.isNeededToLoad || e.playlistsLoadingState.isLoading;
                        },
                        get isTracksLoading() {
                            return e.tracksLoadingState.isLoading;
                        },
                        getFilteredPlaylists(t, a) {
                            let i = t.trim().toLowerCase();
                            return e.playlistsWithoutTracks.filter((e) => {
                                var t;
                                return e.uuid !== a && (!i || (null != (t = e.title) ? t : '').toLowerCase().includes(i));
                            });
                        },
                    }))
                    .actions((e) => ({
                        loadPlaylistsWithoutTracks: (0, y.L3)(function* () {
                            let { modelActionsLogger: t, usersResource: a } = (0, y._$)(e),
                                { user: i } = (0, v.M)(e),
                                r = i.account.data.uid;
                            if (r && !e.playlistsLoadingState.isLoading)
                                try {
                                    ((e.playlistsWithoutTracks = (0, y.wg)([])), (e.playlistsLoadingState.loadingState = A.G.PENDING));
                                    let t = yield a.getCreatedPlaylists({ userId: r, page: 0, pageSize: 1500 });
                                    ((e.playlistsWithoutTracks = (0, y.wg)(t.map(td.j))), (e.playlistsLoadingState.loadingState = A.G.RESOLVE));
                                } catch (a) {
                                    ((e.playlistsLoadingState.loadingState = A.G.REJECT), t.error(a));
                                }
                        }),
                        fetchPlaylistTrackIds: (0, y.L3)(function* (t) {
                            let { user: a } = (0, v.M)(e),
                                i = a.account.data.uid;
                            if (!i || e.tracksLoadingState.isLoading) return null;
                            let { usersResource: r, modelActionsLogger: l } = (0, y._$)(e);
                            try {
                                e.tracksLoadingState.loadingState = A.G.PENDING;
                                let [a] = yield r.getPlaylistsByKinds({ userId: i, kinds: [t], withTracks: !0 });
                                if (((e.tracksLoadingState.loadingState = A.G.RESOLVE), !a)) return [];
                                return a.tracks.map((e) => {
                                    let { id: t } = e;
                                    return String(t);
                                });
                            } catch (t) {
                                return ((e.tracksLoadingState.loadingState = A.G.REJECT), l.error(t), null);
                            }
                        }),
                    }));
            var dS = a(39499),
                dI = a(98953);
            let dK = { width: '614', height: '556' },
                dL = { width: '100%', height: '240' },
                dT = (e) => ({ width: e ? dL.width : dK.width, height: e ? dL.height : dK.height }),
                dh = { width: '614', height: '244' },
                df = { width: '100%', height: '240' };
            var dA = a(10285),
                dN = a(42668),
                dR = a(21944),
                dk = a(71594);
            let dC = (e) => e.replace(dR.ew, ''),
                dP = (e) => (dk.s.test(e) ? e : ''.concat(e).concat(dR.ew)),
                dD = (e) => {
                    let { width: t, height: a, iframeUri: i, listenMessage: r } = e,
                        l = dC(t),
                        s = dC(a),
                        n = dP(t),
                        o = dP(a);
                    return '<iframe frameborder="0" allow="clipboard-write" style="border:none;width:'
                        .concat(n, ';height:')
                        .concat(o, ';" width="')
                        .concat(l, '" height="')
                        .concat(s, '" src="')
                        .concat(i, '">')
                        .concat(r, '</iframe>');
                },
                d_ = y.gK.model({ width: y.gK.string, height: y.gK.string }),
                dw = d_
                    .props({
                        id: y.gK.number,
                        type: y.gK.literal(dI.Y.ALBUM),
                        title: y.gK.string,
                        path: y.gK.string,
                        artistName: y.gK.maybeNull(y.gK.string),
                        artistId: y.gK.maybeNull(y.gK.string),
                        listenMessage: y.gK.maybeNull(y.gK.string),
                    })
                    .views((e) => {
                        let t = {
                            get iframeUri() {
                                let { location: t } = (0, v.M)(e);
                                return ((e) => {
                                    let { tld: t, id: a } = e;
                                    return 'https://music.yandex.'.concat(t, '/iframe/album/').concat(a);
                                })({ tld: t.tld, id: e.id });
                            },
                            get entityUri() {
                                let { location: t } = (0, v.M)(e),
                                    { config: a } = (0, y._$)(e);
                                return ''.concat((0, dA.r)(a.iframe.entityBaseUrl, t.tld, dN.B)).concat(e.path);
                            },
                            get artistUri() {
                                if (null === e.artistId) return null;
                                let { location: t } = (0, v.M)(e),
                                    { config: a } = (0, y._$)(e);
                                return ''.concat((0, dA.r)(a.iframe.entityBaseUrl, t.tld, dN.B), '/artist/').concat(e.artistId);
                            },
                            get iframeCode() {
                                var a;
                                return dD({ width: e.width, height: e.height, iframeUri: t.iframeUri, listenMessage: null != (a = e.listenMessage) ? a : '' });
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        setWidth(t) {
                            e.width = t;
                        },
                        setHeight(t) {
                            e.height = t;
                        },
                        setListenMessage(t) {
                            var a, i, r, l;
                            e.listenMessage = t(
                                ((a = e.entityUri),
                                (i = e.title),
                                (r = e.artistUri),
                                null === (l = e.artistName)
                                    ? '<a href="'.concat(a, '">').concat(i, '</a>')
                                    : null === r
                                      ? '<a href="'.concat(a, '">').concat(i, '</a> — ').concat(l)
                                      : '<a href="'.concat(a, '">').concat(i, '</a> — <a href="').concat(r, '">').concat(l, '</a>')),
                            );
                        },
                    }));
            var dO = a(89122);
            let dG = d_
                    .props({
                        id: y.gK.string,
                        type: y.gK.literal(dI.Y.PLAYLIST),
                        title: y.gK.maybeNull(y.gK.string),
                        path: y.gK.string,
                        ownerUid: y.gK.number,
                        ownerName: y.gK.maybeNull(y.gK.string),
                        listenMessage: y.gK.maybeNull(y.gK.string),
                    })
                    .views((e) => {
                        let t = {
                            get iframeUri() {
                                let { location: t } = (0, v.M)(e);
                                return ((e) => {
                                    let { tld: t, ownerUid: a, id: i } = e;
                                    return 'https://music.yandex.'.concat(t, '/iframe/playlist/').concat(a, '/').concat(i);
                                })({ tld: t.tld, ownerUid: e.ownerUid, id: e.id });
                            },
                            get entityUri() {
                                let { location: t } = (0, v.M)(e),
                                    { config: a } = (0, y._$)(e);
                                return ''.concat((0, dA.r)(a.iframe.entityBaseUrl, t.tld, dN.B)).concat(e.path);
                            },
                            get iframeCode() {
                                var a;
                                return dD({ width: e.width, height: e.height, iframeUri: t.iframeUri, listenMessage: null != (a = e.listenMessage) ? a : '' });
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        setWidth(t) {
                            e.width = t;
                        },
                        setHeight(t) {
                            e.height = t;
                        },
                        setListenMessage(t) {
                            let a, i, r;
                            if (null === e.title || null === e.ownerName) {
                                e.listenMessage = t('');
                                return;
                            }
                            e.listenMessage = t(
                                ((a = e.entityUri),
                                (i = e.title),
                                (r = e.ownerName),
                                '<a href="'
                                    .concat(a, '">')
                                    .concat(i, '</a> — ')
                                    .concat((0, dO.A)(r))),
                            );
                        },
                    })),
                dM = d_
                    .props({
                        id: y.gK.string,
                        albumId: y.gK.maybeNull(y.gK.number),
                        type: y.gK.literal(dI.Y.TRACK),
                        title: y.gK.string,
                        path: y.gK.string,
                        artistName: y.gK.maybeNull(y.gK.string),
                        artistId: y.gK.maybeNull(y.gK.string),
                        listenMessage: y.gK.maybeNull(y.gK.string),
                    })
                    .views((e) => {
                        let t = {
                            get iframeUri() {
                                var a;
                                let { location: t } = (0, v.M)(e);
                                return ((e) => {
                                    let { tld: t, id: a, albumId: i } = e;
                                    return void 0 !== i
                                        ? 'https://music.yandex.'.concat(t, '/iframe/album/').concat(i, '/track/').concat(a)
                                        : 'https://music.yandex.'.concat(t, '/iframe/track/').concat(a);
                                })({ tld: t.tld, id: e.id, albumId: null != (a = e.albumId) ? a : void 0 });
                            },
                            get entityUri() {
                                let { location: t } = (0, v.M)(e),
                                    { config: a } = (0, y._$)(e);
                                return ''.concat((0, dA.r)(a.iframe.entityBaseUrl, t.tld, dN.B)).concat(e.path);
                            },
                            get artistUri() {
                                if (null === e.artistId) return null;
                                let { location: t } = (0, v.M)(e),
                                    { config: a } = (0, y._$)(e);
                                return ''.concat((0, dA.r)(a.iframe.entityBaseUrl, t.tld, dN.B), '/artist/').concat(e.artistId);
                            },
                            get iframeCode() {
                                var i;
                                return dD({ width: e.width, height: e.height, iframeUri: t.iframeUri, listenMessage: null != (i = e.listenMessage) ? i : '' });
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        setWidth(t) {
                            e.width = t;
                        },
                        setHeight(t) {
                            e.height = t;
                        },
                        setListenMessage(t) {
                            var a, i, r, l;
                            e.listenMessage = t(
                                ((a = e.entityUri),
                                (i = e.title),
                                (r = e.artistUri),
                                null === (l = e.artistName)
                                    ? '<a href="'.concat(a, '">').concat(i, '</a>')
                                    : null === r
                                      ? '<a href="'.concat(a, '">').concat(i, '</a> — ').concat(l)
                                      : '<a href="'.concat(a, '">').concat(i, '</a> — <a href="').concat(r, '">').concat(l, '</a>')),
                            );
                        },
                    })),
                dU = y.gK.union(dM, dw, dG),
                dF = y.gK.model({ entity: y.gK.maybeNull(dU), modal: l5.q }).actions((e) => ({
                    openModal(t) {
                        let { settings: a } = (0, v.M)(e);
                        ((e.entity = ((e, t) => {
                            if (e.variant === dI.Y.TRACK)
                                return ((e) => {
                                    let t,
                                        { variant: a, id: i, title: r, path: l, trackArtistName: s, trackArtistId: n, trackAlbumId: o, isMobile: d } = e;
                                    return (0, y.wg)({
                                        id: i,
                                        type: a,
                                        albumId: o,
                                        title: r,
                                        path: l,
                                        artistName: null != s ? s : null,
                                        artistId: null != n ? n : null,
                                        ...{ width: (t = d) ? df.width : dh.width, height: t ? df.height : dh.height },
                                    });
                                })({ ...e, isMobile: t });
                            if (e.variant === dI.Y.ALBUM) {
                                let a = e.id;
                                if (void 0 === a) throw new dS.t('Missing album ID');
                                return ((e) => {
                                    let { variant: t, id: a, title: i, path: r, albumArtistName: l, albumArtistId: s, isMobile: n } = e;
                                    return (0, y.wg)({ id: a, type: t, title: i, path: r, artistName: null != l ? l : null, artistId: null != s ? s : null, ...dT(n) });
                                })({ ...e, id: a, isMobile: t });
                            }
                            if (e.variant === dI.Y.PLAYLIST)
                                return ((e) => {
                                    let { variant: t, id: a, title: i, path: r, playlistOwnerName: l, playlistOwnerUid: s, isMobile: n } = e;
                                    return (0, y.wg)({
                                        id: String(a),
                                        type: t,
                                        title: null != i ? i : null,
                                        path: null != r ? r : null,
                                        ownerName: l,
                                        ownerUid: s,
                                        ...dT(n),
                                    });
                                })({ ...e, isMobile: t });
                            throw new dS.t('Unknown variant');
                        })({ ...t, title: (0, n.ky)(t.title || '', { whiteList: {} }) }, a.isMobile)),
                            e.modal.open());
                    },
                    closeModal() {
                        (e.modal.close(), (e.entity = null));
                    },
                })),
                dx = y.gK
                    .compose(
                        y.gK.model('SharedVibe', {
                            shareId: y.gK.maybe(y.gK.string),
                            vibe: y.gK.maybeNull(eM.G),
                            modal: y.gK.optional(l5.q, {}),
                            unavailableModal: y.gK.optional(l5.q, {}),
                        }),
                        q.X,
                        b.p,
                    )
                    .volatile(() => ({ viewKey: 0 }))
                    .views((e) => ({
                        get isNdaLabelEnabled() {
                            let { experiments: t } = (0, v.M)(e);
                            return t.checkExperiment(E.z.WebNextWaveLikesAndSharesNdaLabel, 'on');
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            getData: (0, y.L3)(function* (a, i) {
                                if (e.isLoading) return;
                                let { waveResource: r, modelActionsLogger: l } = (0, y._$)(e);
                                (t.reset(), (e.shareId = a));
                                try {
                                    e.loadingState = A.G.PENDING;
                                    let t = i;
                                    if ((t || (t = (yield r.getShare({ shareId: a })).data), e.shareId !== a || e.isNeededToLoad || e.isResolved)) return;
                                    ((e.vibe = (0, y.wg)((0, el.l)(t.wave, t.agent))), (e.viewKey += 1), (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (l.error(t), e.shareId === a && e.isLoading && (e.loadingState = A.G.REJECT));
                                }
                            }),
                            reset() {
                                ((e.loadingState = A.G.IDLE), (e.shareId = void 0), e.modal.close(), e.unavailableModal.close(), e.destroyItems([e.vibe]));
                            },
                        };
                        return t;
                    }),
                dV = y.gK.model('Network', { isOffline: y.gK.optional(y.gK.boolean, !1) }),
                dB = y.gK.model('Entity', { progress: y.gK.maybe(y.gK.number), loadingState: y.gK.enumeration(Object.values(f.DT)) }),
                dj = y.gK
                    .model('Slam', { networkStatus: dV, offlineMode: y.gK.maybe(y.gK.boolean), tracks: y.gK.map(dB) })
                    .views((e) => {
                        let t = {
                            get hasDownloadedTracks() {
                                for (let a of e.tracks.keys()) if (t.isTrackDownloaded(a)) return !0;
                                return !1;
                            },
                            isTrackDownloaded: (t) => {
                                var a;
                                return (null == (a = e.tracks.get(t)) ? void 0 : a.loadingState) === f.DT.DOWNLOADED;
                            },
                            isTrackDownloading: (t) => {
                                var a;
                                return (null == (a = e.tracks.get(t)) ? void 0 : a.loadingState) === f.DT.DOWNLOADING;
                            },
                            getTrackDownloadingProgress: (t) => {
                                var a, i;
                                return null != (i = null == (a = e.tracks.get(t)) ? void 0 : a.progress) ? i : 0;
                            },
                            isPlaylistDownloaded: (e) =>
                                e.every((e) => {
                                    let [a] = (0, F.d)(e);
                                    return !!a && t.isTrackDownloaded(a);
                                }),
                            isPlaylistDownloading: (e) =>
                                e.some((e) => {
                                    let [a] = (0, F.d)(e);
                                    return !!a && t.isTrackDownloading(a);
                                }),
                            getPlaylistDownloadingProgress: (e) =>
                                Math.floor(
                                    (e.reduce((e, a) => {
                                        let [i] = (0, F.d)(a);
                                        return i && t.isTrackDownloaded(i) ? e + 1 : e;
                                    }, 0) /
                                        e.length) *
                                        100,
                                ),
                            get isOfflineModeEnabled() {
                                if (!(0, y._n)(e)) return !1;
                                return e.offlineMode;
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        setNetworkStatus: (t) => {
                            e.networkStatus = t;
                        },
                        setTrack: (t, a) => {
                            e.tracks.set(t, a);
                        },
                        setTracks: (t) => {
                            e.tracks = (0, y.wg)(t);
                        },
                        setOfflineMode: function (t) {
                            let a = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                                { localStorage: i } = (0, y._$)(e);
                            ((e.offlineMode = t), a && i.set(l2.c.OfflineMode, t));
                        },
                    }));
            var dW = a(33396),
                d$ = a(16473),
                dq = a(28692);
            let dX = [on.MT.PLAYING, on.MT.LOADING_MEDIA_SOURCE, on.MT.BUFFERING],
                dJ = y.gK.model('UnloadedEntityMeta', { id: y.gK.union(y.gK.number, y.gK.string), albumId: y.gK.maybe(y.gK.union(y.gK.number, y.gK.string)) }),
                dY = y.gK.model('UnloadedEntityData', { meta: dJ, type: y.gK.literal(on.z4.Unloaded) }),
                dz = y.gK
                    .model('BaseSonataState', {
                        contextType: y.gK.maybeNull(y.gK.enumeration(Object.values(n_.K))),
                        contextId: y.gK.maybeNull(y.gK.string),
                        isSoundscapeAlbumContext: y.gK.optional(y.gK.boolean, !1),
                        entityMeta: y.gK.maybeNull(og),
                        status: y.gK.enumeration(Object.values(on.MT)),
                        canMoveForward: y.gK.boolean,
                        canMoveBackward: y.gK.boolean,
                        canSpeed: y.gK.boolean,
                        repeatMode: y.gK.enumeration(Object.values(dq.pM)),
                        canChangeRepeatMode: y.gK.boolean,
                        volume: y.gK.maybe(y.gK.number),
                        speed: y.gK.maybe(y.gK.number),
                        position: y.gK.maybeNull(y.gK.number),
                        duration: y.gK.maybeNull(y.gK.number),
                        canShuffle: y.gK.boolean,
                        shuffle: y.gK.boolean,
                        quality: y.gK.enumeration(Object.values(d$.e)),
                        unloadedEntitiesData: y.gK.maybe(y.gK.array(dY)),
                    })
                    .volatile(() => ({ volatileUnloadedEntitiesData: void 0, hasSyncedCurrentEntityProgress: !1 }))
                    .views((e) => ({
                        get unloadedEntitiesDataFromModels() {
                            var t;
                            return null != (t = e.volatileUnloadedEntitiesData) ? t : (0, sc.HO)(e.unloadedEntitiesData);
                        },
                        get isVibeContext() {
                            return e.contextType === n_.K.Vibe;
                        },
                        get isGenerativeContext() {
                            return e.contextType === n_.K.Generative;
                        },
                        get isPaused() {
                            return e.status === on.MT.PAUSED;
                        },
                        get isPlaying() {
                            return dX.includes(e.status);
                        },
                        get isContextRepeatMode() {
                            return e.repeatMode === dq.pM.CONTEXT;
                        },
                        get isOneRepeatMode() {
                            return e.repeatMode === dq.pM.ONE;
                        },
                    }))
                    .actions((e) => ({
                        setContextId: (t) => {
                            e.contextId = String(t);
                        },
                        setContextType: (t) => {
                            e.contextType = t;
                        },
                        setIsSoundscapeAlbumContext: (t) => {
                            e.isSoundscapeAlbumContext = t;
                        },
                        setEntityMeta: (t) => {
                            t && t.data.meta && (e.entityMeta && (0, y.Yo)(e.entityMeta), (e.hasSyncedCurrentEntityProgress = !1), (e.entityMeta = od(t)));
                        },
                        syncEntityStreamProgress: (t, a) => {
                            var i, r, l;
                            let s = null == (i = e.entityMeta) ? void 0 : i.streamProgress;
                            if (!e.entityMeta || !s || !Number.isFinite(t) || t < 0 || (0 === t && !(null == a ? void 0 : a.allowZeroPosition))) return;
                            let n = Math.floor((null != (r = e.entityMeta.durationMs) ? r : 0) / 1e3),
                                o = n > 0 && n - t < 1;
                            if (((e.hasSyncedCurrentEntityProgress = !0), o)) {
                                (s.updateEverFinished(!0), s.updateEndPositionSec(0));
                                return;
                            }
                            ((0 === t && 0 !== s.endPositionSec) || Math.floor(null != (l = s.endPositionSec) ? l : -1) !== Math.floor(t)) && s.updateEndPositionSec(t);
                        },
                        setUnloadedEntitiesData: (t) => {
                            t && ((e.volatileUnloadedEntitiesData = (0, dW.A)(t)), (e.unloadedEntitiesData = (0, y.wg)(t)));
                        },
                        resetUnloadedEntitiesData: () => {
                            ((e.volatileUnloadedEntitiesData = void 0), (e.unloadedEntitiesData = void 0));
                        },
                        setStatus: (t) => {
                            e.status = t;
                        },
                        setCanMoveForward: (t) => {
                            e.canMoveForward = t;
                        },
                        setCanMoveBackward: (t) => {
                            e.canMoveBackward = t;
                        },
                        setVolume: (t) => {
                            e.volume = t;
                        },
                        setCanSpeed: (t) => {
                            e.canSpeed = t;
                        },
                        setSpeed: (t) => {
                            e.speed = t;
                        },
                        setRepeatMode: (t) => {
                            e.repeatMode = t;
                        },
                        setCanChangeRepeatMode: (t) => {
                            e.canChangeRepeatMode = t;
                        },
                        setCanShuffle: (t) => {
                            e.canShuffle = t;
                        },
                        setShuffle: (t) => {
                            e.shuffle = t;
                        },
                        setQuality: (t) => {
                            e.quality = t;
                        },
                        setPosition: (t) => {
                            e.position = t;
                        },
                        setDuration: (t) => {
                            e.duration = t;
                        },
                    }))
                    .props({
                        playlistFilter: y.gK.maybe(y.gK.string),
                        areCoresRegistered: y.gK.boolean,
                        isVHCoreRegistered: y.gK.boolean,
                        shouldApplyYnisonState: y.gK.optional(y.gK.boolean, !0),
                        isCrossFadeEnabled: y.gK.boolean,
                    })
                    .actions((e) => ({
                        setIsVHCoreRegistered(t) {
                            e.isVHCoreRegistered = t;
                        },
                        setPlaylistFilter: (t) => {
                            e.playlistFilter = t;
                        },
                        setCoresAsRegistered: (t) => {
                            e.areCoresRegistered = t;
                        },
                        setShouldApplyYnisonState: (t) => {
                            e.shouldApplyYnisonState = t;
                        },
                        setCrossFadeMode: (t) => {
                            let { containerStorage: a } = (0, y._$)(e);
                            (a.set(l2.c.CrossFadeMode, t, { expires: 365 }), (e.isCrossFadeEnabled = t));
                        },
                    }))
                    .named('SonataState'),
                dH = lb.Z.props({ tracksLoadingState: y.gK.optional(q.X, { loadingState: A.G.IDLE }) }),
                dQ = y.gK
                    .model('ContextMenuTrackPlaylists', { playlists: y.gK.array(dH), playlistsLoadingState: y.gK.optional(q.X, { loadingState: A.G.IDLE }) })
                    .views((e) => ({
                        get isPlaylistsLoading() {
                            return e.playlistsLoadingState.isNeededToLoad || e.playlistsLoadingState.isLoading;
                        },
                        getFilteredPlaylists(t) {
                            let a = t.trim().toLowerCase();
                            return e.playlists.filter((e) => {
                                var t;
                                return e.isAvailable && (null != (t = e.title) ? t : '').toLowerCase().includes(a);
                            });
                        },
                    }))
                    .actions((e) => ({
                        loadPlaylistsWithoutTracks: (0, y.L3)(function* () {
                            let t = (0, v.M)(e).user.account.data.uid;
                            if (!t || e.playlistsLoadingState.isLoading) return;
                            let { usersResource: a, modelActionsLogger: i } = (0, y._$)(e);
                            ((0, y.Yo)(e.playlists), (e.playlistsLoadingState.loadingState = A.G.PENDING));
                            try {
                                let i = yield a.getCreatedPlaylists({ userId: t });
                                ((e.playlists = (0, y.wg)(i.map(td.j))), (e.playlistsLoadingState.loadingState = A.G.RESOLVE));
                            } catch (t) {
                                ((e.playlistsLoadingState.loadingState = A.G.REJECT), i.error(t));
                            }
                        }),
                        fetchPlaylistTracks: (0, y.L3)(function* (t, a) {
                            let i = e
                                    .getFilteredPlaylists(a)
                                    .slice(t, t + 20)
                                    .filter((e) => e.tracksLoadingState.isNeededToLoad),
                                r = (0, v.M)(e).user.account.data.uid;
                            if (!r || !i.length) return r$.F.OK;
                            let { usersResource: l, modelActionsLogger: s } = (0, y._$)(e),
                                n = (t) => e.playlists.includes(t);
                            i.forEach((e) => {
                                e.tracksLoadingState.loadingState = A.G.PENDING;
                            });
                            try {
                                let e = yield l.getPlaylistsByKinds({ userId: r, kinds: i.map((e) => e.kind), withTracks: !0 });
                                for (let t of i.filter(n)) {
                                    let a = e.find((e) => e.kind === t.kind);
                                    (a ? ((t.tracks = (0, y.wg)(a.tracks.map(lv))), (t.revision = a.revision)) : (t.isAvailable = !1),
                                        (t.tracksLoadingState.loadingState = A.G.RESOLVE));
                                }
                                return r$.F.OK;
                            } catch (e) {
                                return (
                                    i.filter(n).forEach((e) => {
                                        e.tracksLoadingState.loadingState = A.G.REJECT;
                                    }),
                                    s.error(e),
                                    r$.F.ERROR
                                );
                            }
                        }),
                    })),
                dZ = y.gK.model('Credit', { title: y.gK.string, value: y.gK.string }),
                d0 = y.gK
                    .model('CurrentTrackInfo', {
                        id: y.gK.maybeNull(y.gK.union(y.gK.string, y.gK.number)),
                        albumId: y.gK.maybeNull(y.gK.number),
                        isUGC: y.gK.maybeNull(y.gK.boolean),
                        trackLoadingState: y.gK.enumeration(Object.values(A.G)),
                        fullTrack: y.gK.maybeNull($.v),
                        creditsLoadingState: y.gK.enumeration(Object.values(A.G)),
                        credits: y.gK.maybeNull(y.gK.array(dZ)),
                        modal: l5.q,
                        fullDescription: y.gK.maybeNull(y.gK.string),
                        descriptionLoadingState: y.gK.enumeration(Object.values(A.G)),
                    })
                    .views((e) => ({
                        get isTrackIdle() {
                            return e.trackLoadingState === A.G.IDLE;
                        },
                        get isCreditsIdle() {
                            return e.creditsLoadingState === A.G.IDLE;
                        },
                        get isTrackLoading() {
                            return e.trackLoadingState === A.G.PENDING || e.trackLoadingState === A.G.IDLE;
                        },
                        get isTrackRejected() {
                            return e.trackLoadingState === A.G.REJECT;
                        },
                        get isCreditsLoading() {
                            return e.creditsLoadingState === A.G.PENDING || e.creditsLoadingState === A.G.IDLE;
                        },
                        get isCreditsRejected() {
                            return e.creditsLoadingState === A.G.REJECT;
                        },
                        get isRejected() {
                            return e.creditsLoadingState === A.G.REJECT && e.trackLoadingState === A.G.REJECT;
                        },
                    }))
                    .actions((e) => ({
                        setTrack(t) {
                            let { id: a, albumId: i, isUGC: r } = t;
                            ((e.id = a), (e.albumId = i), (e.isUGC = r));
                        },
                        getFullTrack: (0, y.L3)(function* () {
                            let { tracksResource: t, modelActionsLogger: a } = (0, y._$)(e);
                            if (!e.id || e.trackLoadingState === A.G.PENDING) return null;
                            try {
                                e.trackLoadingState = A.G.PENDING;
                                let a = yield t.getFullInfoTrack({ trackId: e.id, albumId: e.albumId });
                                if (!a) return null;
                                ((e.fullTrack = (0, y.wg)((0, e5.v)(a.track))), (e.trackLoadingState = A.G.RESOLVE));
                            } catch (t) {
                                (a.error(t), (e.trackLoadingState = A.G.REJECT));
                            }
                            return null;
                        }),
                        getFullDescription: (0, y.L3)(function* () {
                            let { tracksResource: t, modelActionsLogger: a } = (0, y._$)(e);
                            if (!e.id || e.descriptionLoadingState === A.G.PENDING) return null;
                            try {
                                e.descriptionLoadingState = A.G.PENDING;
                                let a = yield t.getFullDescriptionTrack({ trackId: e.id });
                                if (!a) return null;
                                ((e.fullDescription = a.description), (e.descriptionLoadingState = A.G.RESOLVE));
                            } catch (t) {
                                (a.error(t), (e.descriptionLoadingState = A.G.REJECT));
                            }
                            return null;
                        }),
                        getTrackMeta: (0, y.L3)(function* () {
                            let { tracksResource: t, modelActionsLogger: a } = (0, y._$)(e);
                            if (!e.id || e.trackLoadingState === A.G.PENDING) return null;
                            try {
                                e.trackLoadingState = A.G.PENDING;
                                let a = yield t.getTracksMeta({ trackIds: [e.id], removeDuplicates: !0 });
                                if (!a || !a.length) return null;
                                a[0] && ((e.fullTrack = (0, y.wg)((0, e5.v)(a[0]))), (e.trackLoadingState = A.G.RESOLVE));
                            } catch (t) {
                                (a.error(t), (e.trackLoadingState = A.G.REJECT));
                            }
                            return null;
                        }),
                        getCreditsInfo: (0, y.L3)(function* () {
                            let { tracksResource: t, modelActionsLogger: a } = (0, y._$)(e);
                            if (!e.id || e.creditsLoadingState === A.G.PENDING) return null;
                            try {
                                e.creditsLoadingState = A.G.PENDING;
                                let a = yield t.getCredits({ trackId: e.id });
                                ((e.credits = (0, y.wg)(null == a ? void 0 : a.credits)), (e.creditsLoadingState = A.G.RESOLVE));
                            } catch (t) {
                                (a.error(t), (e.creditsLoadingState = A.G.REJECT));
                            }
                            return null;
                        }),
                        reset() {
                            ((e.id = null),
                                (e.albumId = null),
                                (e.isUGC = null),
                                (e.trackLoadingState = A.G.IDLE),
                                (e.descriptionLoadingState = A.G.IDLE),
                                (e.creditsLoadingState = A.G.IDLE),
                                (e.fullTrack = null),
                                (e.credits = null));
                        },
                    })),
                d1 = y.gK.model('TrackComplaint', { trackId: y.gK.maybeNull(y.gK.string), modal: l5.q }).actions((e) => ({
                    setTrackId(t) {
                        e.trackId = t;
                    },
                    reset() {
                        e.trackId = null;
                    },
                })),
                d3 = y.gK
                    .compose(
                        y.gK.model('TrackLyrics', {
                            lyrics: y.gK.maybeNull(y.gK.string),
                            major: y.gK.maybeNull(ob),
                            lyricId: y.gK.maybeNull(y.gK.number),
                            writers: y.gK.array(y.gK.string),
                            externalLyricId: y.gK.maybeNull(y.gK.string),
                            modal: l5.q,
                            track: y.gK.maybeNull($.v),
                            trackId: y.gK.maybeNull(y.gK.union(y.gK.string, y.gK.number)),
                            currentTrackId: y.gK.maybeNull(y.gK.union(y.gK.string, y.gK.number)),
                            hasError: y.gK.optional(y.gK.boolean, !1),
                        }),
                        q.X,
                    )
                    .views((e) => ({
                        get writersNames() {
                            return e.writers.join(', ');
                        },
                        get hasWriters() {
                            return 0 !== e.writers.length;
                        },
                        get isShimmerVisible() {
                            return e.isLoading || e.isRejected;
                        },
                        get shouldShowErrorNotification() {
                            return e.isRejected && e.hasError;
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            setTrack(t) {
                                e.track = (0, y.wg)({ ...(0, sc.HO)(t) });
                            },
                            resetShouldShowError() {
                                e.hasError = !1;
                            },
                            getLyrics: (0, y.L3)(function* (a) {
                                let { config: i, tracksResource: r, modelActionsLogger: l } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING && e.currentTrackId !== a)
                                    try {
                                        ((e.loadingState = A.G.PENDING), (e.currentTrackId = a));
                                        let { downloadUrl: l, major: s, externalLyricId: n, lyricId: o, writers: d } = yield r.getLyrics(ov(i, a, om.o.TEXT));
                                        ((e.major = oE(s)),
                                            (e.externalLyricId = n),
                                            (e.lyricId = o),
                                            (e.writers = (0, y.wg)(d || [])),
                                            yield t.downloadLyrics(l),
                                            (e.loadingState = A.G.RESOLVE));
                                    } catch (t) {
                                        ((e.loadingState = A.G.REJECT), (e.currentTrackId = null), (e.hasError = !0), e.modal.isOpened && e.modal.close(), l.error(t));
                                    }
                            }),
                            downloadLyrics: (0, y.L3)(function* (t) {
                                let { prefixlessResource: a } = (0, y._$)(e);
                                e.lyrics = yield a.getLyricsText(t);
                            }),
                            sendViews: (0, y.L3)(function* (t) {
                                let { trackId: a, albumId: i } = t,
                                    { lyricViewsResource: r, modelActionsLogger: l } = (0, y._$)(e);
                                if (e.isResolved && e.currentTrackId === a)
                                    try {
                                        if (!e.major || !e.lyricId || !e.externalLyricId) return;
                                        yield r.sendViews({
                                            lyricViews: [
                                                {
                                                    id: (0, oc.A)(),
                                                    trackId: a,
                                                    majorId: e.major.id,
                                                    lyricId: e.lyricId,
                                                    externalLyricId: e.externalLyricId,
                                                    lyricFormat: om.o.TEXT,
                                                    albumId: void 0 !== i ? String(i) : void 0,
                                                },
                                            ],
                                        });
                                    } catch (e) {
                                        l.error(e);
                                    }
                            }),
                        };
                        return t;
                    });
            var d2 = a(16512),
                d7 = a(51235),
                d4 = a(23470),
                d9 = (function (e) {
                    return ((e.TOO_MANY_FILES = 'TOO_MANY_FILES'), (e.UNKNOWN_ERROR = 'UNKNOWN_ERROR'), e);
                })({}),
                d5 = a(32932),
                d8 = a(47624);
            let d6 = y.gK
                .model('TrackUgcUploadModel', {
                    loadingState: y.gK.enumeration(Object.values(d5.p)),
                    errorReason: y.gK.maybeNull(y.gK.enumeration(Object.values(d9))),
                    playlistKind: y.gK.number,
                    trackId: y.gK.maybeNull(y.gK.string),
                    uploadUrl: y.gK.maybeNull(y.gK.string),
                })
                .volatile(() => ({ file: null, abortController: null }))
                .actions((e) => {
                    let t = {
                        setFile(t) {
                            e.file = t;
                        },
                        getUploadUrl: (0, y.L3)(function* () {
                            if (!(0, y._n)(e)) return;
                            let { loaderResource: t, modelActionsLogger: a } = (0, y._$)(e),
                                { user: i } = (0, v.M)(e);
                            if (![d5.p.IDLE, d5.p.REJECT].includes(e.loadingState)) return;
                            e.loadingState = d5.p.PREPARE;
                            let r = i.account.data.uid;
                            if (r)
                                try {
                                    var l;
                                    let a = null == (l = e.file) ? void 0 : l.name,
                                        i = yield t.getUploadUrl({ playlistId: ''.concat(r, ':').concat(e.playlistKind), uid: r, path: a });
                                    if (i && 'result' in i && i.result === d8.C.TOO_MANY_FILES) {
                                        ((e.loadingState = d5.p.REJECT), (e.errorReason = d9.TOO_MANY_FILES));
                                        return;
                                    }
                                    if (i && 'post-target' in i && 'ugc-track-id' in i) {
                                        ((e.uploadUrl = i['post-target']), (e.trackId = i['ugc-track-id']));
                                        return;
                                    }
                                    ((e.errorReason = d9.UNKNOWN_ERROR), (e.loadingState = d5.p.REJECT));
                                    return;
                                } catch (t) {
                                    ((e.loadingState = d5.p.REJECT), a.error(t));
                                    return;
                                }
                        }),
                        uploadFile: (0, y.L3)(function* () {
                            if (!(0, y._n)(e)) return;
                            let { prefixlessResource: t, modelActionsLogger: a } = (0, y._$)(e);
                            if (e.loadingState === d5.p.PREPARE && e.uploadUrl && e.file) {
                                e.loadingState = d5.p.UPLOADING;
                                try {
                                    let a = new FormData();
                                    a.append('file', e.file);
                                    let i = new AbortController(),
                                        r = i.signal;
                                    ((e.abortController = i), yield t.uploadFile({ url: e.uploadUrl, formData: a }, { signal: r }), (e.loadingState = d5.p.PROCESSING));
                                    return;
                                } catch (t) {
                                    ((e.loadingState = d5.p.REJECT), a.error(t));
                                    return;
                                }
                            }
                        }),
                        runUpload: (0, y.L3)(function* () {
                            (0, y._n)(e) && (yield t.getUploadUrl(), e.loadingState !== d5.p.REJECT && (yield t.uploadFile()));
                        }),
                        retryUpload() {
                            if ((this.reset(), !(0, y._n)(e))) return;
                            let { ugcUploadCenter: t } = (0, v.M)(e);
                            t.runUploadTracksQueue();
                        },
                        abortUpload() {
                            var t;
                            if (((e.loadingState = d5.p.CANCELLED), null == (t = e.abortController) || t.abort(), !(0, y._n)(e))) return;
                            let { ugcUploadCenter: a } = (0, v.M)(e);
                            a.clearCancelledUploads();
                        },
                        reset() {
                            ((e.loadingState = d5.p.IDLE), (e.trackId = null), (e.uploadUrl = null), (e.abortController = null));
                        },
                    };
                    return t;
                });
            var ge = a(84985);
            let gt = y.gK.model('UgcUploadCenterNotificationsPairModel', { playlist: tN.$, type: y.gK.enumeration(Object.values(ge.u)) }),
                ga = y.gK
                    .model('UgcUploadCenterNotificationsModel', { pairs: y.gK.array(gt) })
                    .views((e) => ({ isNotificationExists: (t, a) => e.pairs.some((e) => e.playlist.kind === t && e.type === a) }))
                    .actions((e) => {
                        let t = {
                            addNotification(t, a) {
                                e.pairs.push({ playlist: (0, sc.HO)(t), type: a });
                            },
                            addNonexistentNotification(a, i) {
                                e.isNotificationExists(a.kind, i) || t.addNotification(a, i);
                            },
                            showAllNotifications() {
                                let t = (0, sc.HO)(e.pairs);
                                return ((e.pairs = (0, y.wg)([])), t);
                            },
                        };
                        return t;
                    }),
                gi = y.gK.model('UgcUploadCenterTrackPlaylistPair', { playlist: tN.$, file: d6 }),
                gr = y.gK
                    .model('UgcUploadCenterModel', { tracks: y.gK.array(gi), notifications: ga, checkProcessingTracksAttempts: y.gK.number })
                    .views((e) => ({
                        get isAvailable() {
                            let { experiments: t } = (0, v.M)(e);
                            return !t.checkExperiment(E.z.WebNextUgcUploadDegradation, 'on');
                        },
                        getUploadingTracksByPlaylistKind: (t) => (t ? e.tracks.filter((e) => e.playlist.kind === t).map((e) => e.file) : []),
                        getTracksByLoadingState: (t) => e.tracks.filter((e) => e.file.loadingState === t).map((e) => e.file),
                        get idleTracks() {
                            return this.getTracksByLoadingState(d5.p.IDLE);
                        },
                        get preparingTracks() {
                            return this.getTracksByLoadingState(d5.p.PREPARE);
                        },
                        get uploadingTracks() {
                            return this.getTracksByLoadingState(d5.p.UPLOADING);
                        },
                        get processingTracks() {
                            return this.getTracksByLoadingState(d5.p.PROCESSING);
                        },
                        get hasTracksInUploadingState() {
                            return this.preparingTracks.length + this.uploadingTracks.length > 0;
                        },
                        get shouldCheckProcessingTracks() {
                            return e.checkProcessingTracksAttempts < 25 && this.processingTracks.length > 0;
                        },
                        getPlaylistByKind(t) {
                            var a;
                            return null == (a = e.tracks.find((e) => e.playlist.kind === t)) ? void 0 : a.playlist;
                        },
                    }))
                    .actions((e) => {
                        let t = {
                            appendFiles(t, a) {
                                if (
                                    !e.isAvailable ||
                                    (t.forEach((t) => {
                                        if (t.size > 0x19000000) return void e.notifications.addNonexistentNotification(a, ge.u.FILE_TOO_LARGE);
                                        let i = d6.create({ loadingState: d5.p.IDLE, playlistKind: a.kind });
                                        i.setFile(t);
                                        let r = gi.create({ file: i, playlist: (0, sc.HO)(a) });
                                        e.tracks.unshift(r);
                                    }),
                                    !(0, y._n)(e))
                                )
                                    return;
                                let { playlist: i } = (0, v.M)(e);
                                (i.search.setText(''), i.search.reset(), this.runUploadTracksQueue());
                            },
                            async runUploadTracksQueue() {
                                let a = e.idleTracks;
                                if (a.length && !e.hasTracksInUploadingState) {
                                    let i = a[a.length - 1];
                                    (i &&
                                        (await i.runUpload(),
                                        i.loadingState === d5.p.REJECT &&
                                            i.errorReason === d9.TOO_MANY_FILES &&
                                            ((e.tracks = (0, y.wg)([])), t.addNotificationForPlaylistKind(i.playlistKind, ge.u.TOO_MANY_FILES)),
                                        t.checkNotifications()),
                                        t.setCheckProcessingTracksAttempts(0),
                                        t.runUploadTracksQueue());
                                }
                            },
                            checkProcessingTracks: (0, y.L3)(function* () {
                                let { tracksResource: a, modelActionsLogger: i } = (0, y._$)(e),
                                    r = [];
                                if (e.checkProcessingTracksAttempts >= 25) return null;
                                t.setCheckProcessingTracksAttempts(e.checkProcessingTracksAttempts + 1);
                                try {
                                    let t = e.processingTracks.map((e) => e.trackId).filter((e) => !!e);
                                    if (!t.length) return null;
                                    let i = yield a.getTracksMeta({ trackIds: t, withProgress: !0 });
                                    null == i ||
                                        i.forEach((t) => {
                                            let a = e.tracks.find((e) => e.file.trackId === t.id && t.state === d4.D.PLAYABLE);
                                            a && ((a.file.loadingState = d5.p.RESOLVE), a.file.trackId && r.push(a.file.trackId));
                                        });
                                } catch (e) {
                                    i.error(e);
                                }
                                return (t.checkNotifications(r), t.moveTracksFromUploadCenterToPlaylist(), null);
                            }),
                            moveTracksFromUploadCenterToPlaylist() {
                                var t;
                                if (!(0, y._n)(e)) return;
                                let { playlist: a } = (0, v.M)(e);
                                ((null == (t = a.meta) ? void 0 : t.kind) &&
                                    e.tracks.find((e) => {
                                        var t;
                                        return e.file.loadingState === d5.p.RESOLVE && e.playlist.kind === (null == (t = a.meta) ? void 0 : t.kind);
                                    }) &&
                                    a.refreshTracks(),
                                    (e.tracks = (0, y.wg)(e.tracks.filter((e) => e.file.loadingState !== d5.p.RESOLVE))));
                            },
                            setCheckProcessingTracksAttempts(t) {
                                e.checkProcessingTracksAttempts = t;
                            },
                            clearCancelledUploads() {
                                e.tracks = (0, y.wg)(e.tracks.filter((e) => e.file.loadingState !== d5.p.CANCELLED));
                            },
                            checkNotifications(a) {
                                let i = new Set();
                                (e.tracks.forEach((e) => i.add(e.playlist.kind)),
                                    i.forEach((i) => {
                                        let r = e.getUploadingTracksByPlaylistKind(i);
                                        if (!(!r.length || r.some((e) => e.loadingState !== d5.p.RESOLVE && e.loadingState !== d5.p.REJECT)))
                                            if (r.some((e) => e.loadingState === d5.p.REJECT)) {
                                                let l = !0;
                                                if (a && a.length) {
                                                    let t = r.map((e) => e.trackId).filter((e) => e),
                                                        i = (0, d2.A)(t, a, d7.A);
                                                    i.length &&
                                                        (l = i
                                                            .map((t) => e.tracks.find((e) => e.file.trackId === t))
                                                            .some((e) => (null == e ? void 0 : e.file.loadingState) === d5.p.REJECT));
                                                }
                                                l && t.addNotificationForPlaylistKind(i, ge.u.UNKNOWN_ERROR);
                                            } else t.addNotificationForPlaylistKind(i, ge.u.SUCCESS);
                                    }));
                            },
                            addNotificationForPlaylistKind(t, a) {
                                let i = e.getPlaylistByKind(t);
                                i && e.notifications.addNonexistentNotification(i, a);
                            },
                        };
                        return t;
                    }),
                gl = (e) => {
                    let { type: t, tag: a } = e.id;
                    return { title: e.name, seed: ''.concat(t, ':').concat(a), specialContext: e.specialContext, specialContextImage: e.specialContextImage };
                },
                gs = (e, t) => {
                    let a = [];
                    return (
                        t.possibleValues.forEach((e) => {
                            e.unspecified || a.push(((e) => ({ value: e.value, title: e.name, seed: e.serializedSeed, imageUrl: e.imageUrl }))(e));
                        }),
                        { type: e, title: t.name, values: (0, y.wg)(a) }
                    );
                };
            var gn = a(80693);
            let go = y.gK.model('ContextItem', {
                    title: y.gK.string,
                    seed: y.gK.string,
                    specialContext: y.gK.boolean,
                    specialContextImage: y.gK.optional(y.gK.string, ''),
                }),
                gd = y.gK.model('RestrictonValue', { value: y.gK.string, title: y.gK.string, seed: y.gK.string, imageUrl: y.gK.maybe(y.gK.string) }),
                gg = y.gK.model('Restricton', { type: y.gK.enumeration(Object.values(gn.s)), title: y.gK.string, values: y.gK.array(gd) }),
                gu = y.gK
                    .compose(
                        y.gK.model('VibeSettings', {
                            contextItems: y.gK.array(go),
                            diversity: y.gK.maybeNull(gg),
                            moodEnergy: y.gK.maybeNull(gg),
                            language: y.gK.maybeNull(gg),
                            modal: l5.q,
                        }),
                        q.X,
                    )
                    .actions((e) => ({
                        getData: (0, y.L3)(function* (t) {
                            let { rotorResource: a, modelActionsLogger: i } = (0, y._$)(e);
                            if (e.loadingState !== A.G.PENDING)
                                try {
                                    var r, l, s, n;
                                    e.loadingState = A.G.PENDING;
                                    let i = yield a.waveSettings(t);
                                    ((null == i || null == (r = i.settingRestrictions) ? void 0 : r.diversity) &&
                                        (e.diversity = gs(gn.s.DIVERSITY, i.settingRestrictions.diversity)),
                                        (null == i || null == (l = i.settingRestrictions) ? void 0 : l.moodEnergy) &&
                                            (e.moodEnergy = gs(gn.s.MOOD_ENERGY, i.settingRestrictions.moodEnergy)),
                                        (null == i || null == (s = i.settingRestrictions) ? void 0 : s.language) &&
                                            (e.language = gs(gn.s.LANGUAGE, i.settingRestrictions.language)));
                                    let o =
                                        Array.isArray(null == i ? void 0 : i.blocks) &&
                                        (null == i || null == (n = i.blocks) ? void 0 : n.find((e) => (null == e ? void 0 : e.type) === 'contexts'));
                                    (o && Array.isArray(o.items) && (e.contextItems = (0, y.wg)(o.items.map(gl))),
                                        e.loadingState !== A.G.IDLE && (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (i.error(t), e.loadingState !== A.G.IDLE && (e.loadingState = A.G.REJECT));
                                }
                        }),
                        reset() {
                            ((e.loadingState = A.G.IDLE),
                                (e.contextItems = (0, y.wg)([])),
                                (e.diversity = null),
                                (e.moodEnergy = null),
                                (e.language = null),
                                e.modal.close());
                        },
                    }));
            var gc = a(25739),
                gm = a(96586);
            let gp = (e) => {
                var t;
                return { title: e.title, url: e.url, faviconUrl: null != (t = e.faviconUrl) ? t : null };
            };
            var gy = a(80822),
                gv = a(76666);
            let gE = y.gK
                    .model('WordsBigCardPanel', {
                        isOpened: y.gK.optional(y.gK.boolean, !1),
                        trackId: y.gK.maybe(y.gK.string),
                        cardId: y.gK.maybe(y.gK.string),
                        submittedFeedback: y.gK.maybeNull(y.gK.enumeration(Object.values(gv.a))),
                        isFeedbackMessageVisible: y.gK.optional(y.gK.boolean, !1),
                    })
                    .views((e) => {
                        let t = {
                            get card() {
                                return (0, v.M)(e).words.getCardForTrack(e.trackId);
                            },
                            get bigCard() {
                                var a;
                                let { activeBigCard: i } = (0, v.M)(e).words;
                                return (null == i ? void 0 : i.id) === (null == (a = t.card) ? void 0 : a.bigCardId) ? i : void 0;
                            },
                            get text() {
                                var i, r, l;
                                return null != (l = null == (i = t.bigCard) ? void 0 : i.text) ? l : null == (r = t.card) ? void 0 : r.text;
                            },
                            get mainObjectType() {
                                var s;
                                return (null == (s = t.card) ? void 0 : s.isPersonal) ? gy.DomainObjectType.PersonalFact : gy.DomainObjectType.Fact;
                            },
                            get objectType() {
                                var n, o, d;
                                if (t.bigCard) return (null == (o = t.card) ? void 0 : o.isPersonal) ? gy.DomainObjectType.PersonalBigFact : gy.DomainObjectType.BigFact;
                                return null != (d = null == (n = t.card) ? void 0 : n.domainObjectType) ? d : t.mainObjectType;
                            },
                            get sourceItems() {
                                var g, u, c;
                                let e = t.bigCard;
                                if (null == e || null == (g = e.actions) ? void 0 : g.length) return e.actions;
                                return null != (c = null == (u = t.card) ? void 0 : u.actions) ? c : [];
                            },
                            get isFeedbackDisabled() {
                                return !e.isOpened || !t.card || (t.card.isFeedbackPending && !e.isFeedbackMessageVisible);
                            },
                            get isContentReady() {
                                let { words: a } = (0, v.M)(e),
                                    i = t.card;
                                return void 0 !== i && (!i.hasBigCard || void 0 !== t.bigCard || a.bigCardLoadingState.isRejected);
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        open(t) {
                            let { words: a } = (0, v.M)(e),
                                i = a.getCardForTrack(t);
                            !e.trackId &&
                                i &&
                                ((e.trackId = t),
                                (e.cardId = i.id),
                                (e.isOpened = !0),
                                (e.submittedFeedback = null),
                                (e.isFeedbackMessageVisible = !1),
                                i.bigCardId && a.loadBigCard(i.bigCardId, t, i.id));
                        },
                        close() {
                            e.isOpened = !1;
                        },
                        reset() {
                            ((e.isOpened = !1), (e.trackId = void 0), (e.cardId = void 0), (e.submittedFeedback = null), (e.isFeedbackMessageVisible = !1));
                        },
                        showFeedbackMessage(t) {
                            ((e.submittedFeedback = t), (e.isFeedbackMessageVisible = !0));
                        },
                        hideFeedbackMessage() {
                            e.isFeedbackMessageVisible = !1;
                        },
                    })),
                gb = new Set(Object.values(gy.DomainObjectType)),
                gS = y.gK.model('WordsCardAction', { title: y.gK.string, url: y.gK.string }),
                gI = y.gK.model('WordsCardSource', { title: y.gK.string, url: y.gK.string, faviconUrl: y.gK.maybeNull(y.gK.string) }),
                gK = y.gK
                    .model('WordsCard', {
                        id: y.gK.string,
                        text: y.gK.string,
                        tags: y.gK.maybe(y.gK.array(y.gK.string)),
                        action: y.gK.maybe(gS),
                        actions: y.gK.maybe(y.gK.array(gI)),
                        bigCardIds: y.gK.maybe(y.gK.array(y.gK.string)),
                        feedbackState: y.gK.maybe(y.gK.string),
                        feedbackLoadingState: y.gK.enumeration(Object.values(A.G)),
                        analyticObjectType: y.gK.maybe(y.gK.string),
                        analyticObjectId: y.gK.maybe(y.gK.string),
                    })
                    .views((e) => {
                        let t = {
                            get isFact() {
                                var a;
                                if (!(0, y._n)(e)) return !1;
                                return null == (a = e.tags) ? void 0 : a.includes(gm.K.FACT);
                            },
                            get isLumen() {
                                var i;
                                if (!(0, y._n)(e)) return !1;
                                return !!(t.isFact || (null == (i = e.tags) ? void 0 : i.includes(gm.K.LUMEN)));
                            },
                            get isPersonal() {
                                var r;
                                if (!(0, y._n)(e)) return !1;
                                return t.withBigCardPanel && (null == (r = e.tags) ? void 0 : r.includes(gm.K.PERSONAL));
                            },
                            get isInformer() {
                                var l, s;
                                if (!(0, y._n)(e)) return !1;
                                return !(null == (l = e.tags) ? void 0 : l.includes(gm.K.FACT)) && !!(null == (s = e.action) ? void 0 : s.url);
                            },
                            get bigCardId() {
                                var n;
                                return null == (n = e.bigCardIds) ? void 0 : n[0];
                            },
                            get hasBigCard() {
                                var o;
                                return !!(null == (o = e.bigCardIds) ? void 0 : o[0]);
                            },
                            get isLiked() {
                                return e.feedbackState === gv.a.LIKE;
                            },
                            get isDisliked() {
                                return e.feedbackState === gv.a.DISLIKE;
                            },
                            get isFeedbackPending() {
                                return e.feedbackLoadingState === A.G.PENDING;
                            },
                            get withDirectLinkNavigation() {
                                if (!(0, y._n)(e)) return !1;
                                let { experiments: a } = (0, v.M)(e);
                                return a.checkExperiment(E.z.WebNextWaveScreenWordsInWaveDirectLinks, 'on') && !!t.isInformer;
                            },
                            get withBigCardPanel() {
                                if (!(0, y._n)(e)) return !1;
                                let { words: t } = (0, v.M)(e);
                                return t.isBigCardPanelEnabled;
                            },
                            get isBigCardFullscreenEnabled() {
                                if (!(0, y._n)(e)) return !1;
                                let { experiments: a } = (0, v.M)(e);
                                return !t.withBigCardPanel && t.hasBigCard && a.checkExperiment(E.z.WebNextWaveScreenWordsInWaveBigReplica, 'on');
                            },
                            get domainObjectType() {
                                return ((e) => 'string' == typeof e && gb.has(e))(e.analyticObjectType) ? e.analyticObjectType : void 0;
                            },
                            get isLumenFaceAvatarEnabled() {
                                return !!(t.withBigCardPanel && t.isLumen && e.text);
                            },
                        };
                        return t;
                    })
                    .actions((e) => ({
                        sendFeedback: (0, y.L3)(function* (t) {
                            let a = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                            if (!(0, y._n)(e) || e.isFeedbackPending) return;
                            let { wordsResource: i } = (0, y._$)(e),
                                r = e.feedbackState;
                            ((e.feedbackLoadingState = A.G.PENDING), a && (e.feedbackState = t));
                            try {
                                (yield i.cardsFeedback({ feedback: [{ id: e.id, feedbackState: t }] }),
                                    (0, y._n)(e) && ((e.feedbackState = t), (e.feedbackLoadingState = A.G.RESOLVE)));
                            } catch (t) {
                                throw ((0, y._n)(e) && (a && (e.feedbackState = r), (e.feedbackLoadingState = A.G.REJECT)), t);
                            }
                        }),
                    })),
                gL = y.gK
                    .model('Words', {
                        cards: y.gK.map(gK),
                        activeBigCard: y.gK.maybe(y.gK.frozen()),
                        loadingState: y.gK.enumeration(Object.values(A.G)),
                        bigCardLoadingState: q.X,
                        loadingTrackIds: y.gK.map(y.gK.boolean),
                        bigCardFullscreen: l5.q,
                        bigCardPanel: y.gK.optional(gE, {}),
                    })
                    .volatile(() => ({
                        requestedTrackIds: new Set(),
                        viewedCardIds: new Set(),
                        viewedBigCardIdsByCardId: new Map(),
                        viewedStore: void 0,
                        resolvedEmptyTrackIds: new Set(),
                        activeBigCardId: void 0,
                    }))
                    .views((e) => ({
                        get withSparkles() {
                            let { experiments: t } = (0, v.M)(e);
                            return t.checkExperiment(E.z.WebNextWaveScreenWordsInWave, 'on');
                        },
                        get isBigCardPanelEnabled() {
                            let { experiments: t, lumen: a, user: i } = (0, v.M)(e),
                                r = t.checkExperiment(E.z.WebNextReplicsLumenOption, 'on');
                            return i.hasPlus && a.isEnabled && t.checkExperiment(E.z.WebNextReplicsLumenUI, 'on') && (!r || !!i.isLumenAvailable);
                        },
                        getCardForTrack(t) {
                            if (t) return e.cards.get(String(t));
                        },
                        isTrackRequested: (t) => e.requestedTrackIds.has(t),
                        isTrackResolvedWithoutCard: (t) => e.resolvedEmptyTrackIds.has(t),
                        isLoading: (t) => e.loadingTrackIds.has(t),
                        get isShimmerVisible() {
                            return e.bigCardLoadingState.isNeededToLoad || e.bigCardLoadingState.isLoading;
                        },
                        get isShimmerActive() {
                            return e.bigCardLoadingState.isLoading;
                        },
                    }))
                    .actions((e) => ({
                        setWordsViewedStore(t) {
                            e.viewedStore = t;
                        },
                        markCardViewed(t) {
                            var a;
                            (e.viewedCardIds.add(t), null == (a = e.viewedStore) || a.addViewedIds([t]));
                        },
                        markBigCardViewed(t, a) {
                            var i, r;
                            let l = null != (r = e.viewedBigCardIdsByCardId.get(t)) ? r : new Set();
                            (l.add(a), e.viewedBigCardIdsByCardId.set(t, l), null == (i = e.viewedStore) || i.addViewedBigCards([{ cardId: t, bigCardIds: [a] }]));
                        },
                        evict(t) {
                            Array.from(e.cards.keys()).forEach((a) => {
                                if (!t.has(a)) {
                                    e.bigCardPanel.isOpened && e.bigCardPanel.trackId === a && e.bigCardPanel.close();
                                    let t = e.cards.get(a);
                                    (t && e.viewedBigCardIdsByCardId.delete(t.id),
                                        e.cards.delete(a),
                                        e.requestedTrackIds.delete(a),
                                        e.loadingTrackIds.delete(a),
                                        e.resolvedEmptyTrackIds.delete(a));
                                }
                            });
                        },
                        loadCards: (0, y.L3)(function* (t) {
                            let { wordsResource: a, modelActionsLogger: i } = (0, y._$)(e),
                                r = t.filter((t) => !e.requestedTrackIds.has(t));
                            if (0 !== r.length) {
                                r.forEach((t) => {
                                    (e.requestedTrackIds.add(t), e.loadingTrackIds.set(t, !0));
                                });
                                try {
                                    var l, s, n, o, d, g, u, c;
                                    e.loadingState = A.G.PENDING;
                                    let t = yield null != (o = null == (l = e.viewedStore) ? void 0 : l.getViewedIds()) ? o : Promise.resolve([]),
                                        i = Array.from(new Set([...e.viewedCardIds, ...t])),
                                        m = yield null != (d = null == (s = e.viewedStore) ? void 0 : s.getViewedBigCards()) ? d : Promise.resolve([]),
                                        p = new Map();
                                    (m.forEach((e) => {
                                        p.set(e.cardId, new Set(e.bigCardIds));
                                    }),
                                        e.viewedBigCardIdsByCardId.forEach((e, t) => {
                                            var a;
                                            let i = null != (a = p.get(t)) ? a : new Set();
                                            (e.forEach((e) => i.add(e)), p.set(t, i));
                                        }));
                                    let E = Array.from(p.entries()).map((e) => {
                                            let [t, a] = e;
                                            return { cardId: t, bigCardIds: Array.from(a) };
                                        }),
                                        { concerts: b, sonataState: S, vibe: I } = (0, v.M)(e),
                                        K = b.concertsLocationForRequest,
                                        L = null != (g = null == (n = I.meta) ? void 0 : n.seeds.slice()) ? g : [],
                                        T = S.isVibeContext && L.length > 0 ? { seeds: L } : void 0,
                                        h = yield a.cards({
                                            trackIds: r,
                                            viewedCards: i,
                                            viewedBigCards: E,
                                            locations: K,
                                            waveContext: T,
                                            actionProvider: e.isBigCardPanelEnabled ? gc.V.LUMEN : gc.V.ALICE,
                                        });
                                    (e.viewedCardIds.clear(),
                                        e.viewedBigCardIdsByCardId.clear(),
                                        i.length > 0 && (null == (u = e.viewedStore) || u.clearSentIds(i)),
                                        E.length > 0 && (null == (c = e.viewedStore) || c.clearSentBigCards(E)),
                                        h.forEach((t) => {
                                            let a = t.cards[0];
                                            a &&
                                                e.cards.set(
                                                    t.id,
                                                    ((e) => {
                                                        var t, a, i, r, l, s;
                                                        let { card: n, feedbackState: o } = e,
                                                            d = n.action
                                                                ? ((r = n.action),
                                                                  (null == (t = n.tags) ? void 0 : t.includes(gm.K.DONATION))
                                                                      ? rW(r.link)
                                                                          ? { title: r.title, url: r.link }
                                                                          : void 0
                                                                      : { title: r.title, url: null != (s = null != (l = r.weblink) ? l : r.link) ? s : '' })
                                                                : void 0,
                                                            g = Array.isArray(n.tags) ? n.tags.filter((e) => 'string' == typeof e) : void 0,
                                                            u = Array.isArray(n.actions) ? n.actions.map(gp) : void 0,
                                                            c = Array.isArray(n.bigCardIds) ? n.bigCardIds.filter((e) => 'string' == typeof e) : void 0,
                                                            m = null == (a = n.analyticPayload) ? void 0 : a.objectType,
                                                            p = null == (i = n.analyticPayload) ? void 0 : i.objectId;
                                                        return (0, y.wg)({
                                                            id: n.id,
                                                            text: n.text,
                                                            tags: g,
                                                            action: d,
                                                            actions: u,
                                                            bigCardIds: c,
                                                            feedbackState: o,
                                                            feedbackLoadingState: A.G.IDLE,
                                                            analyticObjectId: p,
                                                            analyticObjectType: m,
                                                        });
                                                    })(a),
                                                );
                                        }),
                                        r.forEach((t) => {
                                            e.cards.has(t) ? e.resolvedEmptyTrackIds.delete(t) : e.resolvedEmptyTrackIds.add(t);
                                        }),
                                        r.forEach((t) => e.loadingTrackIds.delete(t)),
                                        (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    ((e.loadingState = A.G.REJECT),
                                        r.forEach((t) => {
                                            (e.requestedTrackIds.delete(t), e.loadingTrackIds.delete(t), e.resolvedEmptyTrackIds.delete(t));
                                        }),
                                        i.error(t));
                                }
                            }
                        }),
                        loadBigCard: (0, y.L3)(function* (t, a, i) {
                            var r;
                            let { wordsResource: l, modelActionsLogger: s } = (0, y._$)(e),
                                n = e.activeBigCardId === t;
                            if (((e.activeBigCardId = t), (null == (r = e.activeBigCard) ? void 0 : r.id) === t)) {
                                e.bigCardLoadingState.loadingState = A.G.RESOLVE;
                                return;
                            }
                            if (!n || !e.bigCardLoadingState.isLoading) {
                                ((e.activeBigCard = void 0), (e.bigCardLoadingState.loadingState = A.G.PENDING));
                                try {
                                    let r = yield l.bigCards({
                                        bigCardIds: [t],
                                        bigCardContexts: [{ bigCardId: t, trackId: a, cardId: i }],
                                        actionProvider: e.isBigCardPanelEnabled ? gc.V.LUMEN : gc.V.ALICE,
                                    });
                                    if (e.activeBigCardId !== t) return;
                                    let s = r.find((e) => e.id === t);
                                    if (s) {
                                        ((e.activeBigCard = s), (e.bigCardLoadingState.loadingState = A.G.RESOLVE));
                                        return;
                                    }
                                    e.bigCardLoadingState.loadingState = A.G.REJECT;
                                } catch (a) {
                                    (e.activeBigCardId === t && ((e.activeBigCard = void 0), (e.bigCardLoadingState.loadingState = A.G.REJECT)), s.error(a));
                                }
                            }
                        }),
                    })),
                gT = y.gK.model('FreeAccess').views((e) => {
                    let t = {
                        get isFreeDesktopUser() {
                            let { user: t } = (0, v.M)(e);
                            return !t.hasPlus && s.NN;
                        },
                        get isFreeWebUser() {
                            let { user: t } = (0, v.M)(e);
                            return !t.hasPlus && s.$3;
                        },
                        get isFreeUser() {
                            return t.isFreeDesktopUser || t.isFreeWebUser;
                        },
                        get isFreePlaybackDisabled() {
                            var a, i, r;
                            let { user: t, settings: l, experiments: s } = (0, v.M)(e);
                            return (
                                !t.hasPlus &&
                                (null == (i = s.getExperiment(E.z.WebNextDesktopWebFreemium)) || null == (a = i.value) ? void 0 : a.closeListening) === 'on' &&
                                !(null == (r = l.browserInfo) ? void 0 : r.isTouch) &&
                                t.isAuthorized
                            );
                        },
                        get limitedFreePlayback() {
                            var l, n, o;
                            let { user: t, settings: a, experiments: i } = (0, v.M)(e);
                            return (
                                !t.hasPlus &&
                                (null == (n = i.getExperiment(E.z.WebNextDesktopWebFreemium)) || null == (l = n.value) ? void 0 : l.limitListening) === 'on' &&
                                !(null == (o = a.browserInfo) ? void 0 : o.isTouch) &&
                                t.isAuthorized
                            );
                        },
                        get isVibeStartRestricted() {
                            return t.isFreeWebUser || t.isFreePlaybackDisabled;
                        },
                        get isSearchVibeStartRestricted() {
                            return t.isFreePlaybackDisabled;
                        },
                    };
                    return t;
                });
            var gh = a(39999);
            let gf = (e) =>
                    (0, y.wg)({
                        cover: (0, tl.p)(e.cover),
                        fullCover: e.fullCover ? (0, tl.p)(e.fullCover) : void 0,
                        faceCover: e.faceCover ? (0, tl.p)(e.faceCover) : void 0,
                        solidColor: e.solidColor,
                    }),
                gA = y.gK.model('LumenTheme', { cover: eT.$, fullCover: y.gK.maybe(eT.$), faceCover: y.gK.maybe(eT.$), solidColor: y.gK.maybe(y.gK.string) }),
                gN = y.gK.model('LumenThemes', { light: gA, dark: gA }),
                gR = y.gK
                    .compose(
                        y.gK.model('Lumen', {
                            status: y.gK.maybeNull(y.gK.enumeration(Object.values(gh.Q))),
                            themes: y.gK.maybeNull(gN),
                            hasCompletedInitialLoad: y.gK.optional(y.gK.boolean, !1),
                        }),
                        q.X,
                    )
                    .views((e) => ({
                        get isAwakened() {
                            return e.status === gh.Q.AWAKENED;
                        },
                        get isEnabled() {
                            let { experiments: t } = (0, v.M)(e);
                            return t.checkExperiment(E.z.WebNextQueryToVibeXLumen, 'on');
                        },
                        get isTriedToLoadData() {
                            return !e.isNeededToLoad && !e.isLoading;
                        },
                        get playButtonShowDelay() {
                            var t;
                            let { experiments: a } = (0, v.M)(e),
                                i = null == (t = a.getExperiment(E.z.WebNextQueryToVibeXLumen)) ? void 0 : t.value.playButtonShowDelay;
                            return 'number' != typeof i || Number.isNaN(i) ? 0 : Number(i);
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, y.L3)(function* (t) {
                            let { lumenResource: a, modelActionsLogger: i } = (0, y._$)(e),
                                { user: r } = (0, v.M)(e);
                            if (e.loadingState !== A.G.PENDING)
                                try {
                                    e.loadingState = A.G.PENDING;
                                    let i = ((e) => {
                                            let t = 0;
                                            for (let a = 0; a < e.length; a++) t = (Math.imul(t, 31) + e.charCodeAt(a)) >>> 0;
                                            return t;
                                        })(String(r.puid)),
                                        { status: l, themes: s } = yield a.getLumen({ hash: i }, { cacheControl: t ? 'no-cache' : void 0 });
                                    ((e.status = l), (e.themes = { light: gf(s.light), dark: gf(s.dark) }), (e.loadingState = A.G.RESOLVE));
                                } catch (t) {
                                    (i.error(t), (e.loadingState = A.G.REJECT));
                                } finally {
                                    e.hasCompletedInitialLoad = !0;
                                }
                        }),
                    }));
            var gk = a(11899),
                gC = a(74591);
            let gP = y.gK
                    .model({
                        modal: l5.q,
                        target: y.gK.string,
                        isSilent: y.gK.boolean,
                        tariffOfferName: y.gK.string,
                        offersBatchId: y.gK.string,
                        offersPositionIds: y.gK.string,
                        serviceSessionId: y.gK.string,
                        status: y.gK.enumeration(Object.values(gC.c)),
                    })
                    .views((e) => ({
                        get isSuccess() {
                            return e.status === gC.c.SUCCESS;
                        },
                        get isError() {
                            return e.status === gC.c.ERROR;
                        },
                    }))
                    .actions((e) => ({
                        setTarget(t) {
                            e.target = t;
                        },
                        setIsSilent(t) {
                            e.isSilent = t;
                        },
                        setTariffOfferName(t) {
                            e.tariffOfferName = t;
                        },
                        setOffersBatchId(t) {
                            e.offersBatchId = t;
                        },
                        setOffersPositionIds(t) {
                            e.offersPositionIds = t;
                        },
                        setServiceSessionId(t) {
                            e.serviceSessionId = t;
                        },
                        setStatus(t) {
                            if (((e.status = t), t !== gC.c.SUCCESS)) return;
                            let { experiments: a } = (0, v.M)(e);
                            if (a.isExperimentActive(E.z.WebNextTagSandbox)) {
                                let { tagSandbox: t } = (0, y._$)(e);
                                t.send('plus_subscription_purchased', {});
                            }
                        },
                        reset() {
                            ((e.target = ''),
                                (e.tariffOfferName = ''),
                                (e.offersBatchId = ''),
                                (e.offersPositionIds = ''),
                                (e.serviceSessionId = ''),
                                (e.status = gC.c.IDLE));
                        },
                        onModalOpenChange(t) {
                            (e.modal.onOpenChange(t),
                                !t &&
                                    e.isSuccess &&
                                    window.setTimeout(() => {
                                        window.location.reload();
                                    }, gk.DQ));
                        },
                    })),
                gD = y.gK
                    .model('DesktopPaywallModel')
                    .volatile(() => ({ crackdownTimeoutId: null }))
                    .views((e) => {
                        let t = {
                            get shouldUserHavePaywall() {
                                let { freeAccess: t, settings: a, user: i } = (0, v.M)(e);
                                return !a.isMobile && s.$3 && 0;
                            },
                            get isPaywallOpen() {
                                let { paywall: t } = (0, v.M)(e);
                                return t.modal.isOpened;
                            },
                            get isPassed() {
                                let { paywall: a, user: i } = (0, v.M)(e);
                                if (!i.account.isResolved || a.modal.isOpened) return !1;
                                return !t.shouldUserHavePaywall || !t.shouldShowOnEnter || a.modal.wasClosed;
                            },
                            get intervalMsOnEnter() {
                                var a;
                                let { experiments: t } = (0, v.M)(e),
                                    i = null == (a = t.getExperiment(E.z.WebNextDesktopPaywallInterval)) ? void 0 : a.value.interval;
                                if ('number' != typeof i || Number.isNaN(i)) return 2592e5;
                                return i;
                            },
                            get intervalMsCrackdown() {
                                var i;
                                let { experiments: t } = (0, v.M)(e),
                                    a = null == (i = t.getExperiment(E.z.WebNextPaywallCrackdownInterval)) ? void 0 : i.value.interval;
                                if ('number' != typeof a || Number.isNaN(a)) return 9e5;
                                return a;
                            },
                            get shouldShowOnEnter() {
                                var r, l;
                                let { settings: a } = (0, v.M)(e);
                                if (null == (r = a.browserInfo) ? void 0 : r.isMobile) return !1;
                                let { localStorage: i } = (0, y._$)(e),
                                    s = null == (l = i.get(l2.c.DesktopPaywall)) ? void 0 : l.lastOnLoadShowDate;
                                if (void 0 === s) return !0;
                                return new Date(s).getTime() < Date.now() - t.intervalMsOnEnter;
                            },
                            get isReadyToShowCrackdown() {
                                if (this.isPaywallOpen) return !1;
                                let {
                                    paymentWidgetModal: t,
                                    modals: { crackdownModal: a },
                                } = (0, v.M)(e);
                                if (t.modal.isOpened || a.isOpened) return !1;
                                return !0;
                            },
                        };
                        return t;
                    })
                    .actions((e) => {
                        let t = {
                            showPaywall() {
                                if (!e.shouldUserHavePaywall) return;
                                let { paywall: t } = (0, v.M)(e),
                                    { localStorage: a } = (0, y._$)(e);
                                (t.openModal(), a.set(l2.c.DesktopPaywall, { lastOnLoadShowDate: new Date() }));
                            },
                            clearCrackdownTimeout() {
                                null !== e.crackdownTimeoutId && (clearTimeout(e.crackdownTimeoutId), (e.crackdownTimeoutId = null));
                            },
                            startCrackdownTimeout() {
                                let { paywall: a, settings: i, experiments: r } = (0, v.M)(e);
                                i.isMobile ||
                                    s.NN ||
                                    r.checkExperiment(E.z.WebNextPaywallCrackdownInterval, 'default') ||
                                    (null !== e.crackdownTimeoutId && t.clearCrackdownTimeout(),
                                    (e.crackdownTimeoutId = setTimeout(() => {
                                        if (!e.isReadyToShowCrackdown) return void t.startCrackdownTimeout();
                                        a.openModal();
                                    }, e.intervalMsCrackdown)));
                            },
                        };
                        return t;
                    }),
                g_ = y.gK.model('CreatePlaylist', { meta: y.gK.maybeNull(tN.$) }).actions((e) => ({
                    create: (0, y.L3)(function* (t) {
                        if (!(0, y._n)(e)) return null;
                        let { usersResource: a, modelActionsLogger: i } = (0, y._$)(e),
                            { user: r } = (0, v.M)(e);
                        if (!r.isAuthorized) return null;
                        let l = r.account.data.uid;
                        try {
                            let i = yield a.createPlaylist({ userId: String(l), ...t });
                            return ((e.meta = (0, td.j)(i)), e.meta.uuid);
                        } catch (e) {
                            return (i.error(e), null);
                        }
                    }),
                    reset() {
                        e.meta = null;
                    },
                }));
            var gw = a(32353);
            let gO = y.gK.model({ text: y.gK.string, buttonText: y.gK.string, href: y.gK.string }),
                gG = y.gK
                    .compose(y.gK.model('RedAlert', { data: y.gK.maybeNull(gO) }), q.X)
                    .views((e) => ({
                        get isVisible() {
                            let { settings: t } = (0, v.M)(e);
                            return t.layout !== gw.u.Mobile && !!e.data;
                        },
                        get text() {
                            if (null === e.data) throw Error('Missing data');
                            return e.data.text;
                        },
                        get buttonText() {
                            if (null === e.data) throw Error('Missing data');
                            return e.data.buttonText;
                        },
                        get href() {
                            if (null === e.data) throw Error('Missing data');
                            return e.data.href;
                        },
                    }))
                    .actions((e) => ({
                        getData: (0, y.L3)(function* () {
                            if (e.loadingState === A.G.PENDING) return;
                            let { user: t } = (0, v.M)(e),
                                { redAlertResource: a, modelActionsLogger: i } = (0, y._$)(e);
                            if (!t.isAuthorized) {
                                e.loadingState = A.G.IDLE;
                                return;
                            }
                            e.loadingState = A.G.PENDING;
                            try {
                                let t = yield a.getRedAlerts({ service: 'music', client: 'music-web', platform: 'web' });
                                ((e.data = ((e) => {
                                    let t = e.alerts.find((e) => {
                                        let { id: t } = e;
                                        return 'music-grace' === t;
                                    });
                                    return void 0 === t ? null : (0, y.wg)({ text: t.texts['bar-text'], buttonText: t.texts['bar-button-text'], href: t.clickUrl });
                                })(t)),
                                    (e.loadingState = A.G.RESOLVE));
                            } catch (t) {
                                (i.error(t), (e.loadingState = A.G.REJECT));
                            }
                        }),
                    }));
            var gM = a(76769),
                gU = (function (e) {
                    return ((e[(e.PLUS = 1)] = 'PLUS'), (e[(e.NON_PLUS = 0)] = 'NON_PLUS'), (e[(e.UNAUTHORIZED = 2)] = 'UNAUTHORIZED'), e);
                })({}),
                gF = a(99890),
                gx = a(91927);
            let gV = y.gK.model({
                    uid: y.gK.maybe(y.gK.number),
                    hasPlus: y.gK.maybe(y.gK.boolean),
                    login: y.gK.maybe(y.gK.string),
                    avatarId: y.gK.maybe(y.gK.string),
                    isChild: y.gK.maybe(y.gK.boolean),
                    publicId: y.gK.maybe(y.gK.string),
                    publicName: y.gK.maybe(y.gK.string),
                    userSessionRegionIso: y.gK.maybe(y.gK.string),
                    geoRegionIso: y.gK.maybe(y.gK.string),
                    serviceAvailable: y.gK.maybe(y.gK.boolean),
                    options: y.gK.maybe(y.gK.array(y.gK.string)),
                }),
                gB = y.gK.compose(y.gK.model('Account', { data: gV }), q.X),
                gj = y.gK.compose(
                    y.gK.model('Settings', {
                        wizardIsPassed: y.gK.optional(y.gK.boolean, !1),
                        userCollectionHue: y.gK.maybe(y.gK.number),
                        isChildModeEnabled: y.gK.optional(y.gK.boolean, !1),
                        userMusicVisibility: y.gK.optional(y.gK.string, gx.L.PUBLIC),
                        aiContentReductionEnabled: y.gK.optional(y.gK.boolean, !1),
                    }),
                    q.X,
                ),
                gW = y.gK
                    .model('User', { account: gB, settings: gj, userCollectionHue: y.gK.maybe(y.gK.number) })
                    .views((e) => ({
                        get isAuthorized() {
                            return !!e.account.data.uid;
                        },
                        get hasPlus() {
                            return !!e.account.data.hasPlus;
                        },
                        get isChild() {
                            return !!e.account.data.isChild;
                        },
                        get puid() {
                            return e.account.data.uid;
                        },
                        get collectionHue() {
                            return e.userCollectionHue || e.settings.userCollectionHue;
                        },
                        get isServiceAvailable() {
                            var t;
                            return null == (t = e.account.data.serviceAvailable) || t;
                        },
                        get isAliceProAvailable() {
                            var a;
                            return null == (a = e.account.data.options) ? void 0 : a.includes(gM.v.ALICE_PRO);
                        },
                        get isLumenAvailable() {
                            var i;
                            return null == (i = e.account.data.options) ? void 0 : i.includes(gM.v.LUMEN);
                        },
                        get advertRole() {
                            if (!this.isAuthorized) return gU.UNAUTHORIZED;
                            if (this.hasPlus) return gU.PLUS;
                            return gU.NON_PLUS;
                        },
                    }))
                    .actions((e) => {
                        let t = (t) => {
                            e.settings = ((e) => {
                                var t, a;
                                return (0, y.wg)({
                                    loadingState: A.G.RESOLVE,
                                    wizardIsPassed: e.wizardIsPassed,
                                    userCollectionHue: e.userCollectionHue,
                                    isChildModeEnabled: !!e.childModEnabled,
                                    userMusicVisibility: null != (a = null == (t = e.userMusicVisibility) ? void 0 : t.toLowerCase()) ? a : gx.L.PUBLIC,
                                    aiContentReductionEnabled: !!e.aiContentReductionEnabled,
                                });
                            })(t);
                        };
                        return {
                            getAbout: (0, y.L3)(function* (t) {
                                let { accountResource: a, modelActionsLogger: i, containerStorage: r } = (0, y._$)(e);
                                if (!e.account.isLoading)
                                    try {
                                        e.account.loadingState = A.G.PENDING;
                                        let i = t;
                                        (i || (i = yield a.about()),
                                            r.set(l2.c.YmUid, i.uid),
                                            (e.account.data = ((e) => {
                                                let t = e.options ? e.options.filter((e) => 'string' == typeof e) : void 0;
                                                return (0, y.wg)({
                                                    uid: e.uid,
                                                    login: e.login,
                                                    avatarId: e.avatarId,
                                                    hasPlus: e.hasPlus,
                                                    publicId: e.publicId,
                                                    publicName: e.publicName,
                                                    isChild: e.isChild,
                                                    userSessionRegionIso: e.userSessionRegionIso,
                                                    geoRegionIso: e.geoRegionIso,
                                                    serviceAvailable: e.serviceAvailable,
                                                    options: t,
                                                });
                                            })(i)),
                                            (e.account.loadingState = A.G.RESOLVE),
                                            (0, gF.uV)({ stage: 'account-about', result: (0, gF.UC)(i) }));
                                    } catch (t) {
                                        ((0, gF.uV)({ stage: 'account-about', result: (0, gF.dM)(t) }), i.error(t), (e.account.loadingState = A.G.REJECT));
                                    }
                            }),
                            getSettings: (0, y.L3)(function* () {
                                let { accountResource: a, modelActionsLogger: i } = (0, y._$)(e);
                                if (e.settings.loadingState !== A.G.PENDING)
                                    try {
                                        e.settings.loadingState = A.G.PENDING;
                                        let i = yield a.settings();
                                        t(i);
                                    } catch (t) {
                                        (i.error(t), (e.settings.wizardIsPassed = !0), (e.settings.loadingState = A.G.REJECT));
                                    }
                            }),
                            setSettings: (0, y.L3)(function* (a) {
                                let { isChildModeEnabled: i, userMusicVisibility: r, aiContentReductionEnabled: l } = a,
                                    { accountResource: s, modelActionsLogger: n } = (0, y._$)(e),
                                    o = e.settings.aiContentReductionEnabled;
                                try {
                                    let a = {};
                                    ('boolean' == typeof i && ((a.childModEnabled = i), (e.settings.isChildModeEnabled = i)),
                                        r && ((a.userMusicVisibility = r), (e.settings.userMusicVisibility = r)),
                                        'boolean' == typeof l && ((a.aiContentReductionEnabled = l), (e.settings.aiContentReductionEnabled = l)));
                                    let n = yield s.settings(a);
                                    if ((t(n), ('boolean' == typeof i && n.childModEnabled !== i) || ('boolean' == typeof l && n.aiContentReductionEnabled !== l)))
                                        return r$.F.ERROR;
                                    return r$.F.OK;
                                } catch (t) {
                                    return ('boolean' == typeof l && (e.settings.aiContentReductionEnabled = o), n.error(t), r$.F.ERROR);
                                }
                            }),
                            setUnauthorized: () => {
                                e.account.loadingState = A.G.RESOLVE;
                            },
                            setAboutRejected: () => {
                                e.account.loadingState = A.G.REJECT;
                            },
                            setUserCollectionHue: (t) => {
                                e.userCollectionHue = t;
                            },
                        };
                    });
            var g$ = a(62837);
            let gq = y.gK.model('EntityRef', { entityType: y.gK.enumeration(Object.values(ab.n)), entityId: y.gK.union(y.gK.string, y.gK.number) }),
                gX = y.gK
                    .compose(
                        y.gK.model('DisclaimerModalState', {
                            currentEntityRef: y.gK.maybeNull(gq),
                            type: y.gK.maybeNull(y.gK.enumeration(Object.values(ab.Z))),
                            contentRestrictionMark: y.gK.maybeNull(y.gK.enumeration([g$.JU.E, g$.JU.AGE_18, g$.JU.EXCLAMATION])),
                            id: y.gK.maybeNull(y.gK.string),
                            isUnsafeDisclaimerConfirmed: y.gK.optional(y.gK.boolean, !1),
                            shouldHistoryBack: y.gK.optional(y.gK.boolean, !1),
                            shouldCloseModalOnOutsidePress: y.gK.optional(y.gK.boolean, !0),
                            shouldCloseModalOnEscape: y.gK.optional(y.gK.boolean, !0),
                            entityKey: y.gK.maybeNull(y.gK.string),
                            modalData: y.gK.maybeNull(y.gK.frozen()),
                        }),
                        q.X,
                    )
                    .volatile(() => ({ onDisclaimerConfirmHandler: null, onDisclaimerRejectHandler: null }))
                    .views((e) => ({
                        get entityType() {
                            var t, a;
                            return null != (a = null == (t = e.currentEntityRef) ? void 0 : t.entityType) ? a : null;
                        },
                        get entityId() {
                            var i, r;
                            return null != (r = null == (i = e.currentEntityRef) ? void 0 : i.entityId) ? r : null;
                        },
                        get isNeededToLoad() {
                            return e.loadingState === A.G.IDLE;
                        },
                    }))
                    .actions((e) => ({
                        setCurrentEntityRef(t, a) {
                            e.currentEntityRef = { entityType: t, entityId: a };
                        },
                        setId(t) {
                            e.id = t;
                        },
                        setType(t) {
                            ((e.type = t), (e.contentRestrictionMark = null));
                        },
                        setConfirmUnsafeDisclaimer(t) {
                            e.isUnsafeDisclaimerConfirmed = t;
                        },
                        setShouldHistoryBack(t) {
                            e.shouldHistoryBack = t;
                        },
                        setShouldCloseModalOnOutsidePress(t) {
                            e.shouldCloseModalOnOutsidePress = t;
                        },
                        setShouldCloseModalOnEscape(t) {
                            e.shouldCloseModalOnEscape = t;
                        },
                        setEntityKey(t) {
                            e.entityKey = t;
                        },
                        setDisclaimerConfirmHandler(t) {
                            e.onDisclaimerConfirmHandler = t;
                        },
                        setDisclaimerRejectHandler(t) {
                            e.onDisclaimerRejectHandler = t;
                        },
                        setModalData(t) {
                            e.modalData = t;
                        },
                        reset() {
                            ((e.currentEntityRef = null),
                                (e.id = null),
                                (e.type = null),
                                (e.contentRestrictionMark = null),
                                (e.isUnsafeDisclaimerConfirmed = !1),
                                (e.shouldHistoryBack = !1),
                                (e.shouldCloseModalOnOutsidePress = !0),
                                (e.shouldCloseModalOnEscape = !0),
                                (e.loadingState = A.G.IDLE),
                                (e.entityKey = null),
                                (e.modalData = null),
                                (e.onDisclaimerConfirmHandler = null),
                                (e.onDisclaimerRejectHandler = null));
                        },
                    }))
                    .actions((e) => ({
                        setContentRestriction() {
                            let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
                            (e.reset(), (e.type = ab.Z.CONTENT_RESTRICTION), (e.contentRestrictionMark = t));
                        },
                    })),
                gJ = q.X.named('DisclaimersDictionary').actions((e) => {
                    let t,
                        a,
                        i,
                        { disclaimerDictionary: r, modelActionsLogger: l } = (0, y._$)(e),
                        s = {
                            syncLoadingState() {
                                if (r.isLoading.value) {
                                    e.loadingState = A.G.PENDING;
                                    return;
                                }
                                if (r.error.value) {
                                    e.loadingState = A.G.REJECT;
                                    return;
                                }
                                if (r.items.value) {
                                    e.loadingState = A.G.RESOLVE;
                                    return;
                                }
                                e.loadingState = A.G.IDLE;
                            },
                            afterCreate() {
                                ((t = r.items.onChange(() => {
                                    s.syncLoadingState();
                                })),
                                    (a = r.isLoading.onChange(() => {
                                        s.syncLoadingState();
                                    })),
                                    (i = r.error.onChange(() => {
                                        s.syncLoadingState();
                                    })));
                            },
                            beforeDestroy() {
                                (null == t || t(), null == a || a(), null == i || i());
                            },
                            getDisclaimers: (0, y.L3)(function* () {
                                try {
                                    yield r.load();
                                } catch (e) {
                                    l.error(e);
                                }
                            }),
                            getDisclaimerById: (0, y.L3)(function* (e) {
                                try {
                                    return yield r.getById(e);
                                } catch (e) {
                                    l.error(e);
                                    return;
                                }
                            }),
                        };
                    return s;
                });
            var gY = a(36219),
                gz = a(3629);
            let gH = (e, t) => (t ? e.get(l2.c.OverwrittenExperiments) : null),
                gQ = new Set(Object.values(E.z)),
                gZ = y.gK
                    .model('Experiments', {
                        loadingState: y.gK.enumeration(Object.values(A.G)),
                        experiments: y.gK.optional(y.gK.frozen(), {}),
                        overwrittenExperiments: y.gK.optional(y.gK.frozen(), {}),
                    })
                    .views((e) => {
                        let t = {
                            getOverwrittenExperiments() {
                                let { containerStorage: t, clientSafeConfig: a } = (0, y._$)(e);
                                return gH(t, a.get(gz.yc));
                            },
                            getExperiment(a) {
                                var i;
                                let r = e.experiments[a],
                                    l = t.getOverwrittenExperiments();
                                return l && null != (i = l[a]) ? i : r;
                            },
                            isExperimentActive(e) {
                                var a, i;
                                let r = t.getExperiment(e),
                                    l = null != (i = null == r ? void 0 : r.group) ? i : null == r || null == (a = r.value) ? void 0 : a.title;
                                return !!l && 'default' !== l;
                            },
                            isExperimentEnabled(e) {
                                let a = t.getExperiment(e);
                                return (0, gY.A)(null == a ? void 0 : a.value.enabled)
                                    ? null == a
                                        ? void 0
                                        : a.value.enabled
                                    : t.checkExperiment(e, null == a ? void 0 : a.value.value);
                            },
                            getEnabledFlags() {
                                let a = [];
                                for (let i of new Set([...Object.keys(e.overwrittenExperiments), ...Object.keys(e.experiments)]).keys())
                                    t.isExperimentEnabled(i) && a.push(i);
                                return a;
                            },
                            checkExperiment(t, a) {
                                let i = e.experiments,
                                    { containerStorage: r, clientSafeConfig: l } = (0, y._$)(e);
                                return ((e, t) => {
                                    let { containerStorage: a, experiments: i } = e;
                                    return (e, r) => {
                                        var l;
                                        let s = null == i ? void 0 : i[e],
                                            n = gH(a, t);
                                        if (!n) return (null == s ? void 0 : s.group) === r;
                                        let o = null == (l = n[e]) ? void 0 : l.group;
                                        return o ? o === r : (null == s ? void 0 : s.group) === r;
                                    };
                                })({ containerStorage: r, experiments: i }, l.get(gz.yc))(t, a);
                            },
                            isRejected: () => e.loadingState === A.G.REJECT,
                        };
                        return t;
                    })
                    .actions((e) => {
                        let t = () => {
                            var t;
                            let a = null != (t = e.getOverwrittenExperiments()) ? t : {};
                            e.overwrittenExperiments = { ...e.overwrittenExperiments, ...a };
                        };
                        return {
                            getData: (0, y.L3)(function* (a) {
                                let { accountResource: i, modelActionsLogger: r } = (0, y._$)(e);
                                if (e.loadingState !== A.G.PENDING)
                                    try {
                                        let t;
                                        e.loadingState = A.G.PENDING;
                                        let r = a;
                                        (r || (r = yield i.experimentsDetails()),
                                            (t = r),
                                            (e.experiments = Object.fromEntries(
                                                Object.entries(t).filter((e) => {
                                                    let [t] = e;
                                                    return gQ.has(t);
                                                }),
                                            )),
                                            (e.loadingState = A.G.RESOLVE));
                                    } catch (t) {
                                        (r.error(t), (e.loadingState = A.G.REJECT));
                                    } finally {
                                        t();
                                    }
                            }),
                            setRejected() {
                                ((e.loadingState = A.G.REJECT), t());
                            },
                            updateOverwrittenExperiments(t, a) {
                                let { clientSafeConfig: i } = (0, y._$)(e);
                                i.get(gz.yc) && (e.overwrittenExperiments = { ...e.overwrittenExperiments, [t]: a });
                            },
                            deleteOverwrittenExperiments(t) {
                                let { clientSafeConfig: a } = (0, y._$)(e);
                                if (!a.get(gz.yc)) return;
                                let { [t]: i, ...r } = e.overwrittenExperiments;
                                e.overwrittenExperiments = r;
                            },
                        };
                    });
            var g0 = a(19388);
            let g1 = (e) => (e ? { revision: e } : { allValuesRequired: !0 });
            var g3 = (function (e) {
                    return (
                        (e.LIKED_ALBUMS = 'LIKED_ALBUMS'),
                        (e.LIKED_ARTISTS = 'LIKED_ARTISTS'),
                        (e.LIKED_TRACKS = 'LIKED_TRACKS'),
                        (e.LIKED_PLAYLISTS = 'LIKED_PLAYLISTS'),
                        (e.LIKED_CLIPS = 'LIKED_CLIPS'),
                        (e.LIKED_VIBES = 'LIKED_VIBES'),
                        e
                    );
                })({}),
                g2 = a(4765),
                g7 = a(6648);
            let g4 = [g3.LIKED_ALBUMS, g3.LIKED_ARTISTS, g3.LIKED_PLAYLISTS, g3.LIKED_TRACKS, g3.LIKED_CLIPS, g3.LIKED_VIBES],
                g9 = y.gK.optional(y.gK.map(y.gK.enumeration(Object.values(g2.O))), {}),
                g5 = y.gK.model('LibraryRecord', { revision: y.gK.maybeNull(y.gK.number), items: g9 }),
                g8 = y.gK.model('LibraryVibe', { seeds: y.gK.array(y.gK.string), timestamp: y.gK.string }),
                g6 = y.gK.model('LibraryVibesRecord', { revision: y.gK.maybeNull(y.gK.number), items: y.gK.optional(y.gK.map(g8), {}) }),
                ue = y.gK
                    .compose(y.gK.model('Library', { tracks: g5, albums: g5, artists: g5, playlists: g5, clips: g5, vibes: y.gK.optional(g6, {}) }), q.X)
                    .views((e) => ({
                        isTrackLiked: (t) => e.tracks.items.get(String(t)) === g2.O.LIKED,
                        isTrackDisliked: (t) => e.tracks.items.get(String(t)) === g2.O.DISLIKED,
                        isArtistLiked: (t) => e.artists.items.get(String(t)) === g2.O.LIKED,
                        isArtistDisliked: (t) => e.artists.items.get(String(t)) === g2.O.DISLIKED,
                        isAlbumLiked: (t) => e.albums.items.get(String(t)) === g2.O.LIKED,
                        isPlaylistLiked: (t) => e.playlists.items.get(String(t)) === g2.O.LIKED,
                        isClipLiked: (t) => e.clips.items.get(String(t)) === g2.O.LIKED,
                        isVibeLiked: (t) => e.vibes.items.has((0, g7.q)(t).join()),
                        get likedVibes() {
                            return Array.from(e.vibes.items.values()).sort((e, t) => Date.parse(t.timestamp) - Date.parse(e.timestamp));
                        },
                    }))
                    .actions((e) => {
                        let t = !1,
                            a = {
                                getData: (0, y.L3)(function* () {
                                    let i = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : g4,
                                        { modelActionsLogger: r, collectionResource: l } = (0, y._$)(e);
                                    if (e.loadingState !== A.G.PENDING)
                                        try {
                                            e.loadingState = A.G.PENDING;
                                            let t = {};
                                            (i.includes(g3.LIKED_ALBUMS) && (t.likedAlbums = g1(e.albums.revision)),
                                                i.includes(g3.LIKED_ARTISTS) && (t.likedArtists = g1(e.artists.revision)),
                                                i.includes(g3.LIKED_TRACKS) && (t.likedTracks = g1(e.tracks.revision)),
                                                i.includes(g3.LIKED_CLIPS) && (t.likedClips = g1(e.clips.revision)),
                                                i.includes(g3.LIKED_VIBES) && (t.likedWaves = g1(e.vibes.revision)),
                                                i.includes(g3.LIKED_PLAYLISTS) && (t.likedPlaylists = {}));
                                            let r = yield l.sync(t);
                                            (a.setAlbums(r.values.likedAlbums),
                                                a.setArtists(r.values.likedArtists),
                                                a.setPlaylists(r.values.likedPlaylists),
                                                a.setTracks(r.values.likedTracks),
                                                a.setClips(r.values.likedClips),
                                                a.setVibes(r.values.likedWaves),
                                                (e.loadingState = A.G.RESOLVE));
                                        } catch (t) {
                                            (r.error(t), (e.loadingState = A.G.REJECT));
                                        } finally {
                                            if (t) {
                                                let r = e.loadingState === A.G.REJECT && i.some((e) => e !== g3.LIKED_VIBES);
                                                ((t = !1), yield a.getData([g3.LIKED_VIBES]), r && (e.loadingState = A.G.REJECT));
                                            }
                                        }
                                }),
                                setArtists: (t) => {
                                    (null == t ? void 0 : t.values) &&
                                        e.artists.revision !== t.info.revision &&
                                        (a.clearArtists(),
                                        (e.artists.revision = t.info.revision),
                                        t.values.liked.map((t) => {
                                            e.artists.items.set(t.artistId.toString(), g2.O.LIKED);
                                        }),
                                        t.values.disliked.map((t) => {
                                            e.artists.items.set(t.artistId.toString(), g2.O.DISLIKED);
                                        }));
                                },
                                setAlbums: (t) => {
                                    (null == t ? void 0 : t.values) &&
                                        e.albums.revision !== t.info.revision &&
                                        (a.clearAlbums(),
                                        (e.albums.revision = t.info.revision),
                                        t.values.liked.map((t) => {
                                            e.albums.items.set(t.albumId.toString(), g2.O.LIKED);
                                        }));
                                },
                                setPlaylists: (t) => {
                                    (null == t ? void 0 : t.values) &&
                                        (a.clearPlaylists(),
                                        t.values.liked.map((t) => {
                                            e.playlists.items.set(''.concat(t.compositeData.uid, ':').concat(t.compositeData.kind), g2.O.LIKED);
                                        }));
                                },
                                setTracks: (t) => {
                                    (null == t ? void 0 : t.values) &&
                                        e.tracks.revision !== t.info.revision &&
                                        (a.clearTracks(),
                                        (e.tracks.revision = t.info.revision),
                                        t.values.liked.map((t) => {
                                            e.tracks.items.set(t.trackId, g2.O.LIKED);
                                        }),
                                        t.values.disliked.map((t) => {
                                            e.tracks.items.set(t.trackId, g2.O.DISLIKED);
                                        }));
                                },
                                setClips: (t) => {
                                    (null == t ? void 0 : t.values) &&
                                        e.clips.revision !== t.info.revision &&
                                        (a.clearClips(),
                                        (e.clips.revision = t.info.revision),
                                        t.values.liked.map((t) => {
                                            e.clips.items.set(t.clipId.toString(), g2.O.LIKED);
                                        }));
                                },
                                setVibes: (t) => {
                                    var i;
                                    (null == t || null == (i = t.values) ? void 0 : i.liked) &&
                                        e.vibes.revision !== t.info.revision &&
                                        (a.clearVibes(),
                                        (e.vibes.revision = t.info.revision),
                                        t.values.liked.forEach((t) => {
                                            let a = (0, g7.q)(t.seeds);
                                            e.vibes.items.set(a.join(), { seeds: a, timestamp: t.timestamp });
                                        }));
                                },
                                clearArtists: () => {
                                    ((e.artists.revision = null), e.artists.items.clear());
                                },
                                clearAlbums: () => {
                                    ((e.albums.revision = null), e.albums.items.clear());
                                },
                                clearPlaylists: () => {
                                    ((e.playlists.revision = null), e.playlists.items.clear());
                                },
                                clearTracks: () => {
                                    ((e.tracks.revision = null), e.tracks.items.clear());
                                },
                                clearClips: () => {
                                    ((e.clips.revision = null), e.clips.items.clear());
                                },
                                clearVibes: () => {
                                    ((e.vibes.revision = null), e.vibes.items.clear());
                                },
                                toggleTrackLike: (0, y.L3)(function* (t) {
                                    let { usersResource: i, modelActionsLogger: r } = (0, y._$)(e),
                                        l = String(t.entityId),
                                        s = e.tracks.items.get(l);
                                    try {
                                        let r,
                                            s = { entityId: t.albumId ? ''.concat(t.entityId, ':').concat(t.albumId) : t.entityId, userId: t.userId };
                                        return (
                                            e.tracks.items.get(l) === g2.O.LIKED
                                                ? (e.tracks.items.delete(l), (r = yield i.unlikeTrack(s)))
                                                : (e.tracks.items.set(l, g2.O.LIKED), (r = yield i.likeTrack(s))),
                                            a.getData([g3.LIKED_TRACKS]),
                                            r
                                        );
                                    } catch (t) {
                                        return (s ? e.tracks.items.set(l, s) : e.tracks.items.delete(l), r.error(t), g0.f.ERROR);
                                    }
                                }),
                                toggleTrackDislike: (0, y.L3)(function* (t) {
                                    let { usersResource: i, modelActionsLogger: r } = (0, y._$)(e),
                                        l = String(t.entityId),
                                        s = e.tracks.items.get(l);
                                    try {
                                        let r,
                                            s = { entityId: t.albumId ? ''.concat(t.entityId, ':').concat(t.albumId) : t.entityId, userId: t.userId };
                                        return (
                                            e.tracks.items.get(l) === g2.O.DISLIKED
                                                ? (e.tracks.items.delete(l), (r = yield i.undislikeTrack(s)))
                                                : (e.tracks.items.set(l, g2.O.DISLIKED), (r = yield i.dislikeTrack(s))),
                                            a.getData([g3.LIKED_TRACKS]),
                                            r
                                        );
                                    } catch (t) {
                                        return (s ? e.tracks.items.set(l, s) : e.tracks.items.delete(l), r.error(t), g0.f.ERROR);
                                    }
                                }),
                                toggleArtistLike: (0, y.L3)(function* (t) {
                                    let { usersResource: i, modelActionsLogger: r } = (0, y._$)(e),
                                        l = String(t.entityId),
                                        s = e.artists.items.get(l);
                                    try {
                                        let r;
                                        return (
                                            e.artists.items.get(l) === g2.O.LIKED
                                                ? (e.artists.items.delete(l), (r = yield i.unlikeArtist(t)))
                                                : (e.artists.items.set(l, g2.O.LIKED), (r = yield i.likeArtist(t))),
                                            a.getData([g3.LIKED_ARTISTS]),
                                            r
                                        );
                                    } catch (t) {
                                        return (s ? e.artists.items.set(l, s) : e.artists.items.delete(l), r.error(t), g0.f.ERROR);
                                    }
                                }),
                                toggleArtistDislike: (0, y.L3)(function* (t) {
                                    let { usersResource: i, modelActionsLogger: r } = (0, y._$)(e),
                                        l = String(t.entityId),
                                        s = e.artists.items.get(l);
                                    try {
                                        let r;
                                        return (
                                            e.artists.items.get(l) === g2.O.DISLIKED
                                                ? (e.artists.items.delete(l), (r = yield i.undislikeArtist(t)))
                                                : (e.artists.items.set(l, g2.O.DISLIKED), (r = yield i.dislikeArtist(t))),
                                            a.getData([g3.LIKED_ARTISTS]),
                                            r
                                        );
                                    } catch (t) {
                                        return (s ? e.artists.items.set(l, s) : e.artists.items.delete(l), r.error(t), g0.f.ERROR);
                                    }
                                }),
                                toggleAlbumLike: (0, y.L3)(function* (t) {
                                    let { usersResource: i, modelActionsLogger: r } = (0, y._$)(e),
                                        l = String(t.entityId),
                                        s = e.albums.items.get(l);
                                    try {
                                        let r;
                                        return (
                                            e.albums.items.get(l) === g2.O.LIKED
                                                ? (e.albums.items.delete(l), (r = yield i.unlikeAlbum(t)))
                                                : (e.albums.items.set(l, g2.O.LIKED), (r = yield i.likeAlbum(t))),
                                            a.getData([g3.LIKED_ALBUMS]),
                                            r
                                        );
                                    } catch (t) {
                                        return (s ? e.albums.items.set(l, s) : e.albums.items.delete(l), r.error(t), g0.f.ERROR);
                                    }
                                }),
                                togglePlaylistLike: (0, y.L3)(function* (t) {
                                    let { usersResource: i, modelActionsLogger: r } = (0, y._$)(e),
                                        l = String(t.entityId),
                                        s = e.playlists.items.get(l);
                                    try {
                                        let r;
                                        return (
                                            e.playlists.items.get(l) === g2.O.LIKED
                                                ? (e.playlists.items.delete(l), (r = yield i.unlikePlaylist(t)))
                                                : (e.playlists.items.set(l, g2.O.LIKED), (r = yield i.likePlaylist(t))),
                                            a.getData([g3.LIKED_PLAYLISTS]),
                                            r
                                        );
                                    } catch (t) {
                                        return (s ? e.playlists.items.set(l, s) : e.playlists.items.delete(l), r.error(t), g0.f.ERROR);
                                    }
                                }),
                                toggleClipLike: (0, y.L3)(function* (t) {
                                    let { usersResource: i, modelActionsLogger: r } = (0, y._$)(e),
                                        l = String(t.entityId),
                                        s = e.clips.items.get(l);
                                    try {
                                        return (
                                            e.clips.items.get(l) === g2.O.LIKED
                                                ? (e.clips.items.delete(l), yield i.unlikeClip(t))
                                                : (e.clips.items.set(l, g2.O.LIKED), yield i.likeClip(t)),
                                            a.getData([g3.LIKED_CLIPS]),
                                            g0.f.OK
                                        );
                                    } catch (t) {
                                        return (s ? e.clips.items.set(l, s) : e.clips.items.delete(l), r.error(t), g0.f.ERROR);
                                    }
                                }),
                                toggleVibeLike: (0, y.L3)(function* (i) {
                                    let { collectionResource: r, modelActionsLogger: l } = (0, y._$)(e),
                                        s = (0, g7.q)(i.seeds),
                                        n = s.join(),
                                        o = e.vibes.items.get(n),
                                        d = o ? (0, y.dV)(o) : void 0,
                                        g = { waves: [{ seeds: s }] };
                                    try {
                                        return (
                                            d
                                                ? (e.vibes.items.delete(n), yield r.unlikeWaves(g))
                                                : (e.vibes.items.set(n, { seeds: s, timestamp: new Date().toISOString() }), yield r.likeWaves(g)),
                                            e.loadingState === A.G.PENDING ? (t = !0) : a.getData([g3.LIKED_VIBES]),
                                            g0.f.OK
                                        );
                                    } catch (t) {
                                        return (d ? e.vibes.items.set(n, d) : e.vibes.items.delete(n), l.error(t), g0.f.ERROR);
                                    }
                                }),
                            };
                        return a;
                    }),
                ut = y.gK
                    .model('Location', {
                        pathname: y.gK.optional(y.gK.string, ''),
                        searchParams: y.gK.optional(y.gK.string, ''),
                        host: y.gK.optional(y.gK.string, ''),
                        tld: y.gK.optional(y.gK.string, ''),
                        origin: y.gK.optional(y.gK.string, ''),
                        href: y.gK.optional(y.gK.string, ''),
                        isNotFound: y.gK.optional(y.gK.boolean, !1),
                    })
                    .actions((e) => ({
                        setPathname(t) {
                            e.pathname = t;
                        },
                        setSearchParams(t) {
                            e.searchParams = t;
                        },
                        setHost(t) {
                            e.host = t;
                        },
                        setTld(t) {
                            e.tld = t;
                        },
                        setOrigin(t) {
                            e.origin = t;
                        },
                        setHref(t) {
                            e.href = t;
                        },
                        setNotFound(t) {
                            e.isNotFound = t;
                        },
                    }));
            var ua = a(26e3),
                ui = a(31320);
            let ur = { INTRO_PLAN: ui.N.IntroPlan, INTRO_UNTIL_PLAN: ui.N.IntroUntilPlan, TRIAL_PLAN: ui.N.TrialPlan, TRIAL_UNTIL_PLAN: ui.N.TrialUntilPlan },
                ul = (e) => {
                    let { repetitionCount: t, typename: a, ...i } = e;
                    return { ...(Number.isFinite(t) ? { repeatCount: t } : {}), ...i, typename: ur[a] || a };
                };
            var us = a(75922);
            let un = (e) => (0, y.wg)(e),
                uo = (e) => {
                    let { plans: t, ...a } = e;
                    return (0, y.wg)({ ...a, plans: t.map(un) });
                },
                ud = (e) => {
                    let { option: t, ...a } = e;
                    return (0, y.wg)({ ...uo(a), option: t });
                },
                ug = (e) =>
                    (0, y.wg)({
                        acqOffer: ((e) => {
                            let {
                                analyticData: t,
                                catalogCompositeOffer: a,
                                offerTexts: i,
                                target: r,
                                requestedFeatures: l,
                                position: s,
                                oneClickAvailable: n,
                                place: o,
                                purchaseToken: d,
                            } = e;
                            return (0, y.wg)({
                                analyticData: t,
                                catalogCompositeOffer: ((e) => {
                                    let { positionId: t, silentInvoiceAvailable: a, structureType: i, tariffOffer: r, optionOffers: l } = e;
                                    return (0, y.wg)({
                                        positionId: t,
                                        silentInvoiceAvailable: a,
                                        structureType: i,
                                        tariffOffer: ((e) => {
                                            if (!e) return null;
                                            let { tariff: t, ...a } = e;
                                            return (0, y.wg)({ ...uo(a), tariff: t });
                                        })(r),
                                        optionsOffers: l.map(ud),
                                    });
                                })(
                                    ((e) => {
                                        var t;
                                        let { tariffOffer: a, optionOffers: i } = e;
                                        return {
                                            ...e,
                                            silentInvoiceAvailable: !!e.silentInvoiceAvailable,
                                            structureType: e.structureType,
                                            tariffOffer: a ? { ...a, offerVendorType: a.offerVendorType, plans: null == (t = a.plans) ? void 0 : t.map(ul) } : void 0,
                                            optionOffers: null == i ? void 0 : i.map((e) => ({ ...e, plans: (e.plans || []).map(ul) })),
                                        };
                                    })(a),
                                ),
                                offerTexts: ((e) => {
                                    let { customTexts: t = {}, ...a } = e;
                                    return {
                                        ...a,
                                        customTexts: Object.entries(t).reduce((e, t) => {
                                            let [a, i] = t;
                                            return ((e[(0, us.A)(a)] = i), e);
                                        }, {}),
                                    };
                                })(i),
                                target: r,
                                requestedFeatures: l,
                                position: s,
                                oneClickAvailable: n,
                                place: o,
                                purchaseToken: d,
                            });
                        })(e),
                    }),
                uu = y.gK.model({ batchId: y.gK.string, positionId: y.gK.string, placeId: y.gK.maybe(y.gK.string) }),
                uc = y.gK.model({
                    buttonText: y.gK.maybe(y.gK.string),
                    buttonAdditionalText: y.gK.maybe(y.gK.string),
                    buttonTextA11y: y.gK.maybe(y.gK.string),
                    disclaimerText: y.gK.maybe(y.gK.string),
                    disclaimerTextA11y: y.gK.maybe(y.gK.string),
                    oneClickDisclaimerText: y.gK.maybe(y.gK.string),
                    oneClickDisclaimerTextA11y: y.gK.maybe(y.gK.string),
                }),
                um = y.gK.model({
                    subscriptionName: y.gK.string,
                    buttonText: y.gK.string,
                    buttonTextWithDetails: y.gK.string,
                    combinedIntroductoryText: y.gK.string,
                    combinedPriceText: y.gK.string,
                    combinedFullOfferText: y.gK.string,
                    priceInMonth: y.gK.string,
                    customTexts: uc,
                });
            var up = (function (e) {
                return ((e.COMPOSITE = 'COMPOSITE'), (e.OPTION = 'OPTION'), (e.TARIFF = 'TARIFF'), e);
            })({});
            let uy = y.gK.model({ amount: y.gK.number, currency: y.gK.string }),
                uv = y.gK.model({ typename: y.gK.literal(ui.N.IntroPlan), period: y.gK.string, price: uy, repeatCount: y.gK.maybe(y.gK.number) }),
                uE = y.gK.model({ typename: y.gK.literal(ui.N.IntroUntilPlan), price: uy, until: y.gK.string }),
                ub = y.gK.model({ typename: y.gK.literal(ui.N.TrialPlan), period: y.gK.string }),
                uS = y.gK.model({ typename: y.gK.literal(ui.N.TrialUntilPlan), until: y.gK.string }),
                uI = y.gK.union(uv, uE, ub, uS),
                uK = y.gK.model({ name: y.gK.string }),
                uL = y.gK.model({
                    additionText: y.gK.string,
                    description: y.gK.string,
                    name: y.gK.string,
                    text: y.gK.string,
                    title: y.gK.string,
                    plans: y.gK.array(uI),
                    commonPeriod: y.gK.string,
                    commonPrice: uy,
                }),
                uT = uL.props({ option: uK }),
                uh = uL.props({ tariff: uK }),
                uf = y.gK.model({
                    positionId: y.gK.string,
                    silentInvoiceAvailable: y.gK.boolean,
                    structureType: y.gK.enumeration(Object.values(up)),
                    tariffOffer: y.gK.maybeNull(uh),
                    optionsOffers: y.gK.array(uT),
                }),
                uA = y.gK.model({
                    analyticData: uu,
                    catalogCompositeOffer: uf,
                    offerTexts: um,
                    target: y.gK.string,
                    requestedFeatures: y.gK.maybe(y.gK.array(y.gK.string)),
                    position: y.gK.number,
                    oneClickAvailable: y.gK.maybe(y.gK.boolean),
                    place: y.gK.maybe(y.gK.string),
                    purchaseToken: y.gK.maybe(y.gK.string),
                }),
                uN = y.gK.model({ offer: y.gK.maybeNull(uf), acqOffer: y.gK.maybeNull(uA) }).views((e) => {
                    let t = {
                        get target() {
                            var a;
                            return (null == (a = e.acqOffer) ? void 0 : a.target) || 'music';
                        },
                        get offerPosition() {
                            var i, r;
                            return null != (r = null == (i = e.acqOffer) ? void 0 : i.position) ? r : 0;
                        },
                        get place() {
                            var l;
                            return null == (l = e.acqOffer) ? void 0 : l.place;
                        },
                        get catalogCompositeOffer() {
                            var s;
                            return (null == (s = e.acqOffer) ? void 0 : s.catalogCompositeOffer) || e.offer;
                        },
                        get offersPositionId() {
                            var n, o;
                            return (
                                (null == (n = e.acqOffer) ? void 0 : n.analyticData.positionId) || (null == (o = t.catalogCompositeOffer) ? void 0 : o.positionId) || ''
                            );
                        },
                        get tariffOffer() {
                            var d;
                            return null == (d = t.catalogCompositeOffer) ? void 0 : d.tariffOffer;
                        },
                        get customTexts() {
                            var g, u;
                            return null == (u = e.acqOffer) || null == (g = u.offerTexts) ? void 0 : g.customTexts;
                        },
                        get oneClickAvailable() {
                            var c, m;
                            return !!((null == (c = e.acqOffer) ? void 0 : c.oneClickAvailable) && (null == (m = t.oneClickDisclaimerText) ? void 0 : m.trim()));
                        },
                        get oneClickDisclaimerText() {
                            var p;
                            return null == (p = t.customTexts) ? void 0 : p.oneClickDisclaimerText;
                        },
                        get oneClickDisclaimerTextA11y() {
                            var y;
                            return null == (y = t.customTexts) ? void 0 : y.oneClickDisclaimerTextA11y;
                        },
                        get disclaimerText() {
                            var b;
                            if (t.oneClickAvailable) return t.oneClickDisclaimerText;
                            let { experiments: a } = (0, v.M)(e);
                            return a.checkExperiment(E.z.WebNextPaywallDisclaimer, 'regular') ? (null == (b = t.customTexts) ? void 0 : b.disclaimerText) : void 0;
                        },
                        get disclaimerTextA11y() {
                            var S;
                            if (t.oneClickAvailable) return t.oneClickDisclaimerTextA11y;
                            let { experiments: a } = (0, v.M)(e);
                            return a.checkExperiment(E.z.WebNextPaywallDisclaimer, 'regular') ? (null == (S = t.customTexts) ? void 0 : S.disclaimerTextA11y) : void 0;
                        },
                        get mainText() {
                            var I, K;
                            return (null == (I = t.customTexts) ? void 0 : I.buttonText) || (null == (K = t.tariffOffer) ? void 0 : K.text);
                        },
                        get mainTextA11y() {
                            var L;
                            return null == (L = t.customTexts) ? void 0 : L.buttonTextA11y;
                        },
                        get additionText() {
                            var T, h;
                            return (null == (T = t.customTexts) ? void 0 : T.buttonAdditionalText) || (null == (h = t.tariffOffer) ? void 0 : h.additionText);
                        },
                        get offersBatchId() {
                            var f, A;
                            return (null == (f = e.acqOffer) ? void 0 : f.analyticData.batchId) || (null == (A = e.offer) ? void 0 : A.positionId) || '';
                        },
                        get buttonText() {
                            var N, R;
                            return null == (R = e.acqOffer) || null == (N = R.offerTexts) ? void 0 : N.buttonText;
                        },
                    };
                    return t;
                }),
                uR = y.gK.model({
                    sessionId: y.gK.maybeNull(y.gK.string),
                    page: y.gK.maybeNull(y.gK.string),
                    offers: y.gK.array(uN),
                    mlRequestId: y.gK.maybeNull(y.gK.string),
                    offerConfigId: y.gK.maybeNull(y.gK.number),
                    language: y.gK.maybeNull(y.gK.string),
                }),
                uk = y.gK.compose(uR, q.X, y.gK.model({ isLoadOffersResultSent: y.gK.boolean })),
                uC = y.gK
                    .compose(y.gK.model({ isLoadOffersResultSent: y.gK.maybe(y.gK.boolean), acqData: y.gK.map(uk) }), q.X)
                    .volatile(() => ({ sessionId: (0, oc.A)(), isFrontSessionStartSent: !1 }))
                    .views((e) => {
                        let t = {
                            getIsShimmerVisible(t) {
                                let a = t && e.acqData.get(t);
                                return a ? a.isNeededToLoad || a.isLoading || a.isRejected : e.isNeededToLoad || e.isLoading || e.isRejected;
                            },
                            getIsShimmerActive(t) {
                                let a = t && e.acqData.get(t);
                                return a ? a.isLoading : e.isLoading;
                            },
                            getIsNeededToLoad(t) {
                                let a = t && e.acqData.get(t);
                                return a ? a.isNeededToLoad : e.isNeededToLoad;
                            },
                            getIsLoadOffersResultSent(t) {
                                let a = t && e.acqData.get(t);
                                return a ? a.isLoadOffersResultSent : e.isLoadOffersResultSent;
                            },
                            getLoadingState(t) {
                                let a = t && e.acqData.get(t);
                                return a ? a.loadingState : e.loadingState;
                            },
                            get serviceSessionId() {
                                return e.sessionId;
                            },
                            getOffersPositionIds(t) {
                                var a, i, r;
                                return (
                                    (t && (null == (r = e.acqData) || null == (i = r.get(t)) || null == (a = i.offers) ? void 0 : a.map((e) => e.offersPositionId))) || []
                                );
                            },
                            getOffer(t, a) {
                                var i;
                                let r = null == (i = e.acqData) ? void 0 : i.get(t);
                                if (r) return a ? r.offers.find((e) => e.place === a) : r.offers[0];
                            },
                            getTarget(e, a) {
                                var i;
                                return (null == (i = t.getOffer(e, a)) ? void 0 : i.target) || 'music';
                            },
                        };
                        return t;
                    })
                    .actions((e) => {
                        let t = {
                            toggleIsFrontSessionStartSentTrue() {
                                e.isFrontSessionStartSent = !0;
                            },
                            toggleIsLoadOffersResultSentTrue() {
                                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ua.l.NO_VALUE;
                                t.setAcqData(e, { isLoadOffersResultSent: !0 });
                            },
                            setLoadingState(a) {
                                let i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ua.l.NO_VALUE;
                                t.setAcqData(i, { ...e.acqData.get(i), loadingState: a });
                            },
                            setAcqData(t, a) {
                                var i;
                                e.acqData.set(t, { loadingState: A.G.IDLE, isLoadOffersResultSent: !1, ...(null != (i = e.acqData.get(t)) ? i : {}), ...a });
                            },
                            getData: (0, y.L3)(function* (a) {
                                let { page: i, places: r, communicationId: l, campaignId: s, widgetServiceName: n } = a,
                                    { acqOffers: o, modelActionsLogger: d } = (0, y._$)(e),
                                    { experiments: g } = (0, v.M)(e),
                                    u = g.getEnabledFlags(),
                                    c = i || ua.l.NO_VALUE;
                                if (e.getLoadingState(i) !== A.G.PENDING) {
                                    e.isLoadOffersResultSent = !1;
                                    try {
                                        t.setLoadingState(A.G.PENDING, c);
                                        let a = {};
                                        (l && (a.communication_id = l), s && (a.campaign_id = s));
                                        let i = yield o.getOffers(c, r, { expFlags: u, eventSessionId: e.sessionId, customProperties: a, widgetServiceName: n });
                                        (t.setAcqData(c, {
                                            ...((e) => {
                                                let { sessionId: t, result: a, offerConfigId: i, mlRequestId: r, page: l, language: s } = e;
                                                return (0, y.wg)({ sessionId: t, page: l, offers: a.map(ug), mlRequestId: r, offerConfigId: i, language: s });
                                            })(i),
                                            loadingState: A.G.RESOLVE,
                                            isLoadOffersResultSent: !1,
                                        }),
                                            t.setLoadingState(A.G.RESOLVE, c));
                                    } catch (e) {
                                        (t.setLoadingState(A.G.REJECT, c), d.error(e));
                                    }
                                }
                            }),
                        };
                        return t;
                    })
                    .named('MusicOffers'),
                uP = y.gK.model('Offers', { music: uC });
            var uD = a(5503),
                u_ = a(93887);
            let uw = y.gK
                    .model('BrowserInfo', {
                        hasHuaweiAppGallery: y.gK.boolean,
                        inAppBrowser: y.gK.boolean,
                        isBrowser: y.gK.boolean,
                        isCrawler: y.gK.maybeNull(y.gK.boolean),
                        isMobile: y.gK.boolean,
                        isTablet: y.gK.boolean,
                        isTouch: y.gK.boolean,
                        name: y.gK.maybe(y.gK.string),
                        version: y.gK.maybe(y.gK.string),
                        OSFamily: y.gK.maybe(y.gK.string),
                    })
                    .views((e) => ({
                        get isSafari() {
                            var t;
                            return null == (t = e.name) ? void 0 : t.toLowerCase().includes('safari');
                        },
                    })),
                uO = y.gK
                    .model('Settings', {
                        layout: y.gK.maybeNull(y.gK.enumeration(Object.keys(gw.u))),
                        isLandscape: y.gK.boolean,
                        isMobileLandscapeHeight: y.gK.boolean,
                        isContentRestrictionEnabled: y.gK.optional(y.gK.boolean, !1),
                        isContentRestrictionInitialized: y.gK.optional(y.gK.boolean, !1),
                        platform: y.gK.maybe(y.gK.enumeration(Object.values(u_.O))),
                        browserInfo: uw,
                        liteVersionMode: y.gK.maybe(y.gK.enumeration(Object.values(uD.w))),
                        selectedThumbId: y.gK.enumeration(Object.values(nu.T)),
                    })
                    .views((e) => {
                        let t = {
                            get isContentRestrictionActive() {
                                let { experiments: t } = (0, v.M)(e);
                                return e.isContentRestrictionEnabled && t.checkExperiment(E.z.WebNextChildContentRestrictions, 'on');
                            },
                            get isMobile() {
                                return e.layout === gw.u.Mobile;
                            },
                            get isWindowsApplication() {
                                return e.platform === u_.O.WINDOWS;
                            },
                            get isMacOSApplication() {
                                return e.platform === u_.O.MACOS;
                            },
                            get isLinuxApplication() {
                                return e.platform === u_.O.LINUX;
                            },
                            get isLiteVersionModeEnabled() {
                                return e.liteVersionMode === uD.w.ENABLED;
                            },
                            get isLiteVersionModeDisabled() {
                                return e.liteVersionMode === uD.w.DISABLED;
                            },
                            get isLiteVersionModeAvailableForToggle() {
                                return t.isLiteVersionModeDisabled || t.isLiteVersionModeEnabled;
                            },
                        };
                        return t;
                    })
                    .actions((e) => {
                        let t = {
                            initializeContentRestriction() {
                                if (!(0, y._n)(e) || e.isContentRestrictionInitialized) return;
                                let { localStorage: t } = (0, y._$)(e);
                                ((e.isContentRestrictionEnabled = !0 === t.get(l2.c.ContentRestrictionEnabled)), (e.isContentRestrictionInitialized = !0));
                            },
                            setContentRestrictionEnabled(t) {
                                let { localStorage: a } = (0, y._$)(e);
                                ((e.isContentRestrictionEnabled = t), a.set(l2.c.ContentRestrictionEnabled, t));
                            },
                            setLayout(t) {
                                e.layout = t;
                            },
                            setPlatform(t) {
                                e.platform = t;
                            },
                            setIsLandscape(t) {
                                e.isLandscape = t;
                            },
                            setIsMobileLandscapeHeight(t) {
                                e.isMobileLandscapeHeight = t;
                            },
                            setBrowserInfo(t) {
                                let a = void 0 !== t.version ? String(t.version) : void 0;
                                e.browserInfo = (0, y.wg)({ ...t, version: a });
                            },
                            initializeLiteVersionMode() {
                                if (!(0, y._n)(e)) return;
                                let { containerStorage: a } = (0, y._$)(e),
                                    i = a.get(l2.c.LiteVersionMode);
                                if (i) {
                                    if ('2' !== i.version) return void a.remove(l2.c.LiteVersionMode);
                                    t.setLiteVersionMode(i.mode, !1);
                                }
                            },
                            setLiteVersionMode(t, a) {
                                let { containerStorage: i } = (0, y._$)(e);
                                ((e.liteVersionMode = t), a && i.set(l2.c.LiteVersionMode, { version: '2', mode: t }));
                            },
                            setCustomPlayerThumb(t) {
                                let { localStorage: a } = (0, y._$)(e),
                                    i = t;
                                (Object.values(nu.T).includes(t) || (i = nu.T.DEFAULT), (e.selectedThumbId = i));
                                let r = a.get(l2.c.CustomPlayerThumbConfig);
                                a.set(l2.c.CustomPlayerThumbConfig, { ...r, selectedThumbId: i, version: '1' });
                            },
                            initializeCustomPlayerThumb() {
                                if (!(0, y._n)(e)) return;
                                let { user: a } = (0, v.M)(e),
                                    { localStorage: i } = (0, y._$)(e),
                                    r = i.get(l2.c.CustomPlayerThumbConfig);
                                if (r) {
                                    if ('1' !== r.version || !a.hasPlus) {
                                        ((e.selectedThumbId = nu.T.DEFAULT), i.remove(l2.c.CustomPlayerThumbConfig));
                                        return;
                                    }
                                    if (r.selectedThumbId === nu.T.BRANDED && a.hasPlus) return void t.setCustomPlayerThumb(nu.T.DEFAULT);
                                    t.setCustomPlayerThumb(r.selectedThumbId);
                                }
                            },
                        };
                        return t;
                    }),
                uG = y.gK.model('Root', {
                    isRootModel: y.gK.optional(y.gK.literal(!0), !0),
                    experiments: gZ,
                    user: gW,
                    forcedLogin: dd,
                    freeAccess: gT,
                    wizard: di,
                    collection: lZ,
                    disclaimersDictionary: gJ,
                    main: sn,
                    settings: uO,
                    currentClipInfo: dl,
                    currentTrackInfo: d0,
                    album: e1,
                    artist: lt,
                    library: ue,
                    sonataState: dz,
                    playlist: sh,
                    albumCPA: I,
                    vibe: oO,
                    multivibe: dE,
                    sharedVibe: dx,
                    search: nr,
                    vibeSettings: gu,
                    pinsCollection: n8,
                    landingBlockEntities: n$,
                    contextMenuTrackPlaylists: dQ,
                    contextMenuAddTracksToPlaylist: db,
                    createPlaylist: g_,
                    location: ut,
                    nonMusic: su,
                    disclaimerModalState: gX,
                    communication: nD,
                    trailer: oD,
                    modals: n0,
                    landing: rF,
                    landingSdkModel: nJ,
                    fullscreenPlayer: oL,
                    freePlayerAccess: ol,
                    fullscreenVideoPlayer: oF,
                    releaseNotes: dn,
                    trackComplaint: d1,
                    trackLyrics: d3,
                    ugcUploadCenter: gr,
                    paymentWidgetModal: gP,
                    offers: uP,
                    quality: oT,
                    kids: si,
                    slam: dj,
                    advert: oa,
                    track: nl,
                    continueListen: nO,
                    familyInvite: nx,
                    redAlert: gG,
                    shareIframe: dF,
                    paywall: n6,
                    downloadMobileApp: nG,
                    advertBanners: nI,
                    desktopPaywall: gD,
                    concerts: se,
                    concert: l1,
                    wheel: o0,
                    words: gL,
                    lumen: gR,
                }),
                uM = {
                    experiments: { loadingState: A.G.IDLE, experiments: {}, overwrittenExperiments: {} },
                    disclaimersDictionary: { loadingState: A.G.IDLE },
                    user: { account: { loadingState: A.G.IDLE, data: {} }, settings: { loadingState: A.G.IDLE } },
                    freeAccess: {},
                    forcedLogin: {},
                    wizard: {
                        modal: {},
                        introModal: {},
                        sessionV2: { loadingState: A.G.IDLE, savedLikedArtists: [], likedArtists: [], unlikedArtists: [] },
                        sessionV3: { loadingState: A.G.IDLE },
                    },
                    collection: {
                        albums: { pagesLoader: {}, upcomingAlbums: { loadingState: A.G.IDLE } },
                        playlists: {
                            playlistsLiked: { pagesLoader: {} },
                            playlistsCreated: { pagesLoader: {} },
                            activeTabIndex: ly.a.CREATED,
                            tabs: [ly.a.CREATED, ly.a.LIKED],
                        },
                        artists: { pagesLoader: {}, topArtists: { loadingState: A.G.IDLE, items: [] } },
                        landing: { loadingState: A.G.IDLE, tabs: { loadingState: A.G.IDLE } },
                        shelf: { recentlyPlayed: { loadingState: A.G.IDLE }, newEpisodes: { loadingState: A.G.IDLE }, liked: { loadingState: A.G.IDLE } },
                        nonMusicLiked: { loadingState: A.G.IDLE, items: [] },
                        dislikes: { artists: { loadingState: A.G.IDLE }, tracks: { loadingState: A.G.IDLE } },
                        kids: { albums: { pagesLoader: {} }, playlists: { pagesLoader: {} }, tracks: { pagesLoader: {} } },
                        shelfRecentlyPlayed: { pagesLoader: {} },
                        shelfLiked: { pagesLoader: {} },
                        clips: { loadingState: A.G.IDLE },
                        vibeRooms: { loadingState: A.G.IDLE },
                    },
                    main: {
                        entryPoint: { loadingState: A.G.IDLE },
                        specialHeaderLoadingState: A.G.IDLE,
                        landing: { loadingState: A.G.IDLE, tabs: { loadingState: A.G.IDLE } },
                    },
                    nonMusic: {
                        landing: { loadingState: A.G.IDLE, tabs: { loadingState: A.G.IDLE } },
                        albums: { loadingState: A.G.IDLE },
                        categoryPlaylistsSubpage: { loadingState: A.G.IDLE, pagesLoader: {} },
                    },
                    kids: {
                        landing: { loadingState: A.G.IDLE, tabs: { loadingState: A.G.IDLE } },
                        kidsEditorialPlaylistSubpage: { loadingState: A.G.IDLE, pagesLoader: {} },
                        kidsEditorialAlbumSubpage: { loadingState: A.G.IDLE, pagesLoader: {} },
                    },
                    settings: {
                        layout: null,
                        isLandscape: !1,
                        isMobileLandscapeHeight: !1,
                        browserInfo: {
                            name: void 0,
                            version: void 0,
                            OSFamily: void 0,
                            isMobile: !1,
                            isTablet: !1,
                            isTouch: !1,
                            isBrowser: !1,
                            isCrawler: null,
                            inAppBrowser: !1,
                            hasHuaweiAppGallery: !1,
                        },
                        selectedThumbId: nu.T.DEFAULT,
                    },
                    currentClipInfo: { clipLoadingState: A.G.IDLE, creditsLoadingState: A.G.IDLE, id: null, clip: null, credits: null, modal: {} },
                    currentTrackInfo: {
                        trackLoadingState: A.G.IDLE,
                        creditsLoadingState: A.G.IDLE,
                        descriptionLoadingState: A.G.IDLE,
                        id: null,
                        albumId: null,
                        isUGC: null,
                        fullTrack: null,
                        credits: null,
                        modal: {},
                    },
                    trackComplaint: { trackId: null, modal: {} },
                    trackLyrics: { loadingState: A.G.IDLE, lyrics: null, lyricId: null, externalLyricId: null, track: null, modal: {} },
                    album: {
                        loadingState: A.G.IDLE,
                        items: [],
                        meta: null,
                        otherAlbumVersions: [],
                        allTracksUnfinished: !1,
                        donations: { loadingState: A.G.IDLE, items: [] },
                        latestGenreAlbums: { loadingState: A.G.IDLE, items: [] },
                        otherArtistAlbums: { loadingState: A.G.IDLE, items: [] },
                        relatedContent: { loadingState: A.G.IDLE, items: [] },
                        similarEntities: {
                            id: 'similar-entities',
                            type: ed.t.COLLECTION_SIMILAR_ENTITIES,
                            loadingState: eo.IDLE,
                            isNotFound: !1,
                            hasSentAnalyticsOnLoaded: !1,
                            meta: {},
                        },
                        artistRecommendationsPromo: eu('artist_recommendations_promo'),
                    },
                    albumCPA: {},
                    artist: {
                        meta: null,
                        landing: { loadingState: A.G.IDLE, tabs: { loadingState: A.G.IDLE } },
                        fullTracksListSubpage: { loadingState: A.G.IDLE },
                        albumsSubpage: { pagesLoader: {} },
                        concertsSubpage: { loadingState: A.G.IDLE },
                        similarArtistsSubPage: { loadingState: A.G.IDLE },
                        familiarSubpage: { loadingState: A.G.IDLE },
                        clipsSubpage: { pagesLoader: {} },
                        commonSubPage: {},
                        offlineArtist: { loadingState: A.G.IDLE, trackIds: { loadingState: A.G.IDLE }, downloadedTracks: { loadingState: A.G.IDLE } },
                        infoLoadingState: { loadingState: A.G.IDLE },
                    },
                    library: { loadingState: A.G.IDLE, tracks: {}, artists: {}, playlists: {}, albums: {}, clips: {}, vibes: {} },
                    sonataState: {
                        contextId: null,
                        contextType: null,
                        entityMeta: null,
                        status: on.MT.IDLE,
                        canMoveBackward: !1,
                        canMoveForward: !1,
                        canSpeed: !1,
                        canChangeRepeatMode: !0,
                        repeatMode: dq.pM.NONE,
                        quality: d$.e.BALANCED,
                        canShuffle: !0,
                        shuffle: !1,
                        areCoresRegistered: !1,
                        isVHCoreRegistered: !1,
                        isCrossFadeEnabled: !0,
                    },
                    playlist: {
                        loadingState: A.G.IDLE,
                        meta: null,
                        items: [],
                        initialItems: [],
                        similarPlaylists: [],
                        filters: { loadingState: A.G.IDLE },
                        editorFeature: { shouldShowDuplicate: !1, shouldShowGenre: !1, shouldShowMajor: !1, colorMajorMap: {}, duplicate: {} },
                        search: { loadingState: A.G.IDLE, text: '' },
                        similarEntities: {
                            id: 'similar-entities',
                            type: ed.t.COLLECTION_SIMILAR_ENTITIES,
                            loadingState: eo.IDLE,
                            isNotFound: !1,
                            hasSentAnalyticsOnLoaded: !1,
                            meta: {},
                        },
                        artistRecommendationsPromo: eu('artist_recommendations_promo'),
                    },
                    vibe: { loadingState: A.G.IDLE, vibeResetLoadingState: A.G.IDLE, isApplying: !1 },
                    multivibe: {
                        invitationRoom: null,
                        duplicateRoomId: null,
                        createdRoomId: null,
                        errorName: null,
                        promoModal: {},
                        inviteModal: {},
                        disabledRoomInfoModal: {},
                        disabledRoomId: null,
                        loadingState: A.G.IDLE,
                    },
                    sharedVibe: { loadingState: A.G.IDLE },
                    search: {
                        searchCorrectedText: null,
                        loadingState: A.G.IDLE,
                        historyPage: { loadingState: A.G.IDLE, items: [] },
                        mixes: { loadingState: A.G.IDLE, items: [] },
                        landing: { loadingState: A.G.IDLE, tabs: { loadingState: A.G.IDLE } },
                        history: { loadingState: A.G.IDLE },
                        pagesLoader: {},
                    },
                    vibeSettings: { loadingState: A.G.IDLE, modal: {} },
                    pinsCollection: { loadingState: A.G.IDLE, index: {} },
                    landingBlockEntities: { loadingState: A.G.IDLE },
                    contextMenuTrackPlaylists: {},
                    contextMenuAddTracksToPlaylist: { playlistsLoadingState: { loadingState: A.G.IDLE }, tracksLoadingState: { loadingState: A.G.IDLE } },
                    createPlaylist: {},
                    location: {},
                    disclaimerModalState: { loadingState: A.G.IDLE },
                    trailer: {
                        loadingState: A.G.IDLE,
                        withAnimation: !0,
                        shouldAutoStartPlaying: !0,
                        modal: {},
                        sonataStatusBeforeTrailerStart: on.MT.IDLE,
                        isManuallyPaused: !0,
                        state: { contextId: null, contextType: null, entityMeta: null, status: on.MT.IDLE },
                    },
                    communication: { loadingState: A.G.IDLE },
                    modals: {
                        disclaimerModal: {},
                        shortcutsModal: {},
                        aboutAppModal: {},
                        overviewModal: {},
                        ugcTrackEditModal: { modal: {} },
                        crackdownModal: {},
                        overwrittenExperimentsModal: {},
                        overwrittenMocksModal: {},
                        techMetricsExportIntervalModal: {},
                        buySubscriptionModal: { isOpened: !0 },
                        promoLandingBuySubscriptionModal: {},
                        clearMemoryModal: {},
                        imageSliderModal: { modal: {} },
                        artistAboutModal: { loadingState: A.G.IDLE, modal: {} },
                        bestRecommedationModal: {},
                    },
                    landing: { loadingState: A.G.IDLE, tabs: { loadingState: A.G.IDLE } },
                    landingSdkModel: { loadingState: A.G.IDLE, tabs: { loadingState: A.G.IDLE } },
                    fullscreenPlayer: { syncLyrics: { loadingState: A.G.IDLE }, playQueue: {} },
                    freePlayerAccess: {},
                    fullscreenVideoPlayer: {
                        modal: {},
                        ids: [],
                        loadingState: A.G.IDLE,
                        sonataStatusBeforeClipStart: on.MT.IDLE,
                        withAnimation: !0,
                        state: { contextId: null, contextType: null, entityMeta: null, status: on.MT.IDLE, canMoveBackward: !1, canMoveForward: !1 },
                    },
                    advert: { data: null, isAdvertPlaying: !0, isAdvertShown: !1, isAdvertPlaybackCreated: !1 },
                    ugcUploadCenter: { checkProcessingTracksAttempts: 0, notifications: {} },
                    paymentWidgetModal: {
                        modal: {},
                        target: '',
                        serviceSessionId: '',
                        tariffOfferName: '',
                        offersBatchId: '',
                        offersPositionIds: '',
                        isSilent: !1,
                        status: gC.c.IDLE,
                    },
                    offers: { music: { loadingState: A.G.IDLE } },
                    quality: { modal: {} },
                    releaseNotes: { modal: {} },
                    slam: { networkStatus: {} },
                    track: { loadingState: A.G.IDLE },
                    familyInvite: { info: { loadingState: A.G.IDLE }, acceptanceLoadingState: A.G.IDLE, modal: {}, step: nU._.INFO },
                    continueListen: {},
                    redAlert: { loadingState: A.G.IDLE },
                    shareIframe: { modal: {} },
                    paywall: { modal: {}, freemiumCollectionBarrier: !1 },
                    downloadMobileApp: { modal: {} },
                    advertBanners: {
                        banners: {
                            topAdvertBanner: { type: ns.h.EMPTY, noAds: !1, hasError: !1, isShowBanner: !0 },
                            sideAdvertBanner: { type: ns.h.EMPTY, noAds: !1, hasError: !1, isShowBanner: !0 },
                            brandedPlaylistBanner: { type: ns.h.EMPTY, noAds: !1, hasError: !1, isShowBanner: !0 },
                            brandedPlayerBanner: { type: ns.h.EMPTY, noAds: !1, hasError: !1, isShowBanner: !0, modal: {} },
                            brandedEntityAxeBanner: { type: ns.h.EMPTY, noAds: !1, hasError: !1, isShowBanner: !0 },
                        },
                    },
                    desktopPaywall: {},
                    concerts: {
                        loadingState: A.G.IDLE,
                        config: { loadingState: A.G.IDLE },
                        landing: { loadingState: A.G.IDLE, tabs: { loadingState: A.G.IDLE } },
                        locationSelection: { loadingState: A.G.IDLE, modal: {} },
                    },
                    concert: { loadingState: A.G.IDLE, landing: { loadingState: A.G.IDLE, tabs: { loadingState: A.G.IDLE } } },
                    wheel: { loadingState: A.G.IDLE, items: [] },
                    words: { loadingState: A.G.IDLE, bigCardLoadingState: { loadingState: A.G.IDLE }, bigCardFullscreen: {} },
                    lumen: { loadingState: A.G.IDLE, status: null, themes: null },
                },
                uU = new Set([
                    'settings',
                    'lumen',
                    'sonataState',
                    'offers',
                    'modals',
                    'shareIframe',
                    'paywall',
                    'downloadMobileApp',
                    'disclaimerModalState',
                    'fullscreenPlayer',
                    'fullscreenVideoPlayer',
                    'advertBanners',
                    'redAlert',
                    'communication',
                    'desktopPaywall',
                ]);
            (0, r.eO)(!1);
            let uF = (e) => {
                    let { nonce: t, patchesRef: a } = e;
                    return (
                        (0, l.useServerInsertedHTML)(() => {
                            if (!(null == a ? void 0 : a.current)) return null;
                            let e = a.current.filter(
                                (e) =>
                                    !((e) => {
                                        if (!e.startsWith('/')) return !1;
                                        let t = e.indexOf('/', 1),
                                            a = e.slice(1, -1 === t ? void 0 : t);
                                        return uU.has(a);
                                    })(e.path),
                            );
                            return ((a.current = []), 0 === e.length)
                                ? null
                                : (0, i.jsx)('script', {
                                      'data-csp-hash': !0,
                                      dangerouslySetInnerHTML: {
                                          __html: '(window.__STATE_PATCHES__ = window.__STATE_PATCHES__ || []).push('
                                              .concat((0, n.Gr)(e), "); window.dispatchEvent(new Event('")
                                              .concat(u.s, "'));"),
                                      },
                                      nonce: null != t ? t : void 0,
                                  });
                        }),
                        null
                    );
                },
                ux = () => {
                    var e;
                    let t = null != (e = window.__STATE_PATCHES__) ? e : [];
                    return (delete window.__STATE_PATCHES__, t);
                },
                uV = (e) => {
                    let { children: t, nonce: a } = e,
                        r = (0, p.Y)(),
                        l = (0, d.N)(),
                        { store: s, patchesRef: n } = (0, c.m)({ createStore: () => uG.create(uM, r), getPendingPatchBatches: ux, patchesUpdatedEventName: u.s });
                    return (
                        (0, g.d)(l.get(o.y$), () => s.slam.offlineMode),
                        (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(uF, { nonce: a, patchesRef: n }), (0, i.jsx)(m.P.Provider, { value: s, children: t })] })
                    );
                };
        },
        51231: (e, t, a) => {
            'use strict';
            a.d(t, { p: () => l });
            var i = a(40753),
                r = a(31510);
            let l = (e) => {
                let t = (0, r.e)(e);
                return (0, i.wg)(t);
            };
        },
        51611: (e, t, a) => {
            'use strict';
            a.d(t, { h: () => s });
            var i = a(53548),
                r = a(4086),
                l = a(41928);
            let s = () => {
                let e = (0, l.N)().get(r.Xc),
                    t = e.getLanguage(),
                    a = e.getDefaultLanguage(),
                    s = e.getDictionary(),
                    n = e.getAvailableLanguages(),
                    o = (0, i.useCallback)(
                        (t) => {
                            e.setLanguage(t);
                        },
                        [t],
                    );
                return (0, i.useMemo)(() => ({ dictionary: s, language: t, defaultLanguage: a, availableLanguages: n, setLanguage: o }), [t, o]);
            };
        },
        51724: (e, t, a) => {
            'use strict';
            a.d(t, { f: () => i });
            let i = (e) => {
                var t, a, i, r, l, s;
                let n = null == (t = e.available) || t,
                    o = null != (a = e.disclaimers) ? a : [];
                return (
                    e.contentRestrictions &&
                        ((n = null == (l = null == (i = e.contentRestrictions) ? void 0 : i.available) || l),
                        (o = null != (s = null == (r = e.contentRestrictions) ? void 0 : r.disclaimers) ? s : [])),
                    { available: n, disclaimers: o }
                );
            };
        },
        51966: (e, t, a) => {
            'use strict';
            a.d(t, { a: () => i });
            let i = (e) => 'object' == typeof e && null !== e && 'id' in e && 'owner' in e && 'members' in e && 'status' in e;
        },
        52440: (e, t, a) => {
            'use strict';
            a.d(t, { I: () => d });
            var i = a(40753),
                r = a(27506),
                l = a(74773),
                s = a(66911),
                n = a(67311),
                o = a(23341);
            function d(e, t) {
                let { useAppendMode: a = !1 } = null != t ? t : {};
                return i.gK
                    .compose(
                        i.gK.model('PageLoader', {
                            items: i.gK.maybeNull(i.gK.array(i.gK.maybeNull(e))),
                            requestsCount: i.gK.optional(i.gK.number, 0),
                            initialRequestLoadingState: i.gK.optional(i.gK.enumeration(Object.values(l.G)), l.G.IDLE),
                            lastRejectedPagesList: i.gK.optional(i.gK.array(i.gK.number), []),
                            pager: i.gK.maybeNull(o.j),
                            pageStates: i.gK.maybeNull(i.gK.array(i.gK.enumeration(Object.values(l.G)))),
                        }),
                        n.p,
                    )
                    .views((e) => {
                        let t = {
                            isPageNeedToLoad: (t) => {
                                var a;
                                return null == (a = e.pageStates) || !a[t] || e.pageStates[t] === l.G.IDLE;
                            },
                            get isSomePageResolved() {
                                var i;
                                return !!((null == (i = e.pageStates) ? void 0 : i.length) && e.pageStates.some((e) => e === l.G.RESOLVE));
                            },
                            get isEmpty() {
                                var r;
                                return t.isSomePageResolved && !(null == (r = e.items) ? void 0 : r.length);
                            },
                            get isNeedToMakeInitialRequest() {
                                return e.initialRequestLoadingState === l.G.IDLE;
                            },
                            get isInitialRequestRejected() {
                                return e.initialRequestLoadingState === l.G.REJECT;
                            },
                            get hasMorePages() {
                                var s;
                                return !!a && !(null == (s = e.pager) ? void 0 : s.lastPage);
                            },
                            get rejectedPagesCount() {
                                var n;
                                if (t.isInitialRequestRejected || !(null == (n = e.pageStates) ? void 0 : n.length)) return 0;
                                return e.pageStates.filter((e) => e === l.G.REJECT).length;
                            },
                        };
                        return t;
                    })
                    .actions((e) => {
                        let t = {
                            setPageState: (i, r) => {
                                let s;
                                if (([l.G.IDLE, l.G.PENDING].includes(e.initialRequestLoadingState) && (e.initialRequestLoadingState = r), a)) s = i + 1;
                                else {
                                    var n, o, d, g;
                                    s = Math.ceil(
                                        (null != (d = null == (n = e.pager) ? void 0 : n.total) ? d : 0) /
                                            (null != (g = null == (o = e.pager) ? void 0 : o.perPage) ? g : 1),
                                    );
                                }
                                let u = Math.max(i + 1, s);
                                (t.ensurePageStatesInitialized(u), e.pageStates && (e.pageStates[i] = r), r === l.G.REJECT && t.addLastRejectedPageToList(i));
                            },
                            setItems: (n, o) => {
                                var d;
                                let { page: g, pager: u, responseStatus: c } = o;
                                if (((e.requestsCount = (null != (d = e.requestsCount) ? d : 0) + 1), c === r.F.ERROR || !n || !u))
                                    return void t.setPageState(g, l.G.REJECT);
                                (e.pager
                                    ? a && ((e.pager.lastPage = u.lastPage), (e.pager.perPage = u.perPage))
                                    : (e.pager = { page: u.page, perPage: u.perPage, total: u.total, lastPage: u.lastPage }),
                                    t.setPageState(g, l.G.RESOLVE),
                                    (e.pager.page = g),
                                    a
                                        ? (e.items || (e.items = (0, i.wg)([])), e.items && e.items.push(...n))
                                        : (e.items || (e.items = (0, i.wg)(Array.from({ length: e.pager.total }, () => null))),
                                          e.items && (0, s.I)({ items: e.items, mappedRawItems: n, page: g, pageSize: e.pager.perPage })));
                            },
                            resetRejectedPagesState() {
                                var t, a, i;
                                for (let r = 0; r < (null != (a = null == (t = e.pageStates) ? void 0 : t.length) ? a : 0); r++)
                                    (null == (i = e.pageStates) ? void 0 : i[r]) === l.G.REJECT && (e.pageStates[r] = l.G.IDLE);
                            },
                            addLastRejectedPageToList(t) {
                                var a, i, r;
                                for (e.lastRejectedPagesList.push(t); (null != (i = null == (a = e.lastRejectedPagesList) ? void 0 : a.length) ? i : 0) > 5;)
                                    null == (r = e.lastRejectedPagesList) || r.shift();
                            },
                            ensurePageStatesInitialized(t) {
                                if (t <= 0) return;
                                if (!e.pageStates) {
                                    let a = Array.from({ length: t }, () => l.G.IDLE);
                                    e.pageStates = (0, i.wg)(a);
                                    return;
                                }
                                let a = e.pageStates.length;
                                if (t > a) {
                                    let i = Array.from({ length: t - a }, () => l.G.IDLE);
                                    e.pageStates.push(...i);
                                }
                            },
                            reset() {
                                ((e.initialRequestLoadingState = l.G.IDLE),
                                    (e.requestsCount = 0),
                                    (e.lastRejectedPagesList = (0, i.wg)([])),
                                    e.destroyItems([e.items, e.pager, e.pageStates]));
                            },
                        };
                        return t;
                    });
            }
        },
        52643: (e, t, a) => {
            'use strict';
            a.d(t, { s: () => n });
            var i = a(40753),
                r = a(14283),
                l = a(51724),
                s = a(12906);
            let n = (e) => {
                var t, a;
                let { album: n, artists: o, bookmateOptionRequired: d, chart: g, likesCount: u, trailer: c, releaseYear: m, releaseDate: p } = e,
                    { available: y, disclaimers: v } = (0, l.f)(n);
                return (0, i.wg)({
                    // for PulseSync WebHost: BEGIN normalize addon album IDs to numbers
                    id: Number(n.id),
                    // for PulseSync WebHost: END normalize addon album IDs to numbers
                    title: n.title,
                    // for PulseSync WebHost: BEGIN accept addon album cover and album-type metadata
                    coverUri: (null == (t = n.cover) ? void 0 : t.uri) ?? n.coverUri ?? n.ogImage,
                    type: n.albumType ?? n.type,
                    // for PulseSync WebHost: END accept addon album cover and album-type metadata
                    disclaimers: v,
                    artists: null == o ? void 0 : o.map((e) => (0, r.a)({ artist: e })),
                    averageColor: null == (a = n.cover) ? void 0 : a.color,
                    isAvailable: y,
                    likesCount: u,
                    bookmateOptionRequired: d,
                    chart: g,
                    trailer: (0, s.m)(c),
                    // for PulseSync WebHost: BEGIN accept addon album year and release-date metadata
                    year: m ? Number(m) : n.year,
                    releaseDate: p ?? n.releaseDate,
                    // for PulseSync WebHost: END accept addon album year and release-date metadata
                });
            };
        },
        55025: (e, t, a) => {
            'use strict';
            a.d(t, { b: () => d });
            var i = a(40753),
                r = a(44349),
                l = a(76626),
                s = a(96826),
                n = a(74773),
                o = a(59497);
            let d = i.gK
                .compose(i.gK.model('DownloadedTracks', { items: i.gK.maybeNull(i.gK.array(s.v)), tracks: i.gK.maybeNull(i.gK.frozen()) }), o.X)
                .views((e) => ({
                    get tracksDurationInMinutes() {
                        var t, a;
                        return (null != (a = null == (t = e.tracks) ? void 0 : t.reduce((e, t) => (t.durationMs ? e + t.durationMs : e), 0)) ? a : 0) / 1e3 / 60;
                    },
                    get entitiesData() {
                        if (!e.tracks) return [];
                        return e.tracks.map((e) => ({ type: r.R.DownloadedMusic, meta: e }));
                    },
                    get isEmpty() {
                        var i;
                        return e.isResolved && (null == (i = e.items) ? void 0 : i.length) === 0;
                    },
                }))
                .actions((e) => ({
                    getData: (0, i.L3)(function* (t, a) {
                        let { modelActionsLogger: r } = (0, i._$)(e);
                        if (e.loadingState !== n.G.PENDING)
                            try {
                                e.loadingState = n.G.PENDING;
                                let r = yield t.getTracks(a);
                                ((e.tracks = r), (e.items = (0, i.wg)(r.map((e) => (0, l.v)(e)))), e.loadingState !== n.G.IDLE && (e.loadingState = n.G.RESOLVE));
                            } catch (t) {
                                (r.error(t), e.loadingState !== n.G.IDLE && (e.loadingState = n.G.REJECT));
                            }
                    }),
                    reset() {
                        ((e.items = null), (e.tracks = null), (e.loadingState = n.G.IDLE));
                    },
                }));
        },
        56146: (e, t, a) => {
            'use strict';
            a.d(t, { w: () => r });
            var i = a(40753);
            let r = (e) => (0, i.wg)({ position: e.position, progress: e.progress });
        },
        58400: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => r });
            let i = /[+-]\d{2}:?\d{2}/,
                r = (e) => (null == e ? void 0 : e.replace(i, ''));
        },
        58870: (e, t, a) => {
            'use strict';
            a.d(t, { b: () => s });
            var i = a(40753),
                r = a(56146),
                l = a(76626);
            let s = (e, t) => (0, i.wg)({ ...(0, l.v)(e), chart: t && (0, r.w)(t) });
        },
        60338: (e, t, a) => {
            'use strict';
            a.d(t, { d: () => s });
            var i = a(40753),
                r = a(11719),
                l = a(24739);
            let s = a(36600)
                .B.props({ type: i.gK.literal(r.D.ALBUM), data: l.J })
                .views((e) => ({ getKey: (t) => e.data.getKey(t) }));
        },
        60932: (e) => {
            e.exports = {
                icon: 'MainSuspenseLoader_icon__MceTD',
                'animate-pop': 'MainSuspenseLoader_animate-pop__vkpff',
                heartbeat: 'MainSuspenseLoader_heartbeat__6RDpM',
            };
        },
        62115: (e, t, a) => {
            'use strict';
            a.d(t, { i: () => i });
            let i = 1e3;
        },
        63698: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => r });
            var i = a(67174);
            let r = (e, t, a) =>
                (0, i.u)(t ? '/album/:albumId/track/:trackId' : '/track/:trackId', { params: t ? { albumId: t, trackId: e } : { trackId: e }, query: a });
        },
        64184: (e, t, a) => {
            'use strict';
            a.d(t, { _: () => i });
            var i = (function (e) {
                return ((e.INFO = 'INFO'), (e.SUCCESS = 'SUCCESS'), e);
            })({});
        },
        65208: (e, t, a) => {
            'use strict';
            a.d(t, { Y: () => g });
            var i = a(40753),
                r = a(89916),
                l = a(58522),
                s = a(21127),
                n = a(74773),
                o = a(59497),
                d = a(99159);
            let g = i.gK
                .compose(i.gK.model('Mixes', { items: i.gK.array(s.f), errorStatusCode: i.gK.maybeNull(i.gK.number) }), o.X)
                .views((e) => ({
                    get isLoading() {
                        return e.isNeededToLoad || e.loadingState === n.G.PENDING;
                    },
                    get isNotFound() {
                        let t = e.isResolved && 0 === e.items.length;
                        return e.errorStatusCode === r.X1.NOT_FOUND || t;
                    },
                }))
                .actions((e) => ({
                    getMixes: (0, i.L3)(function* (t) {
                        let { landingResource: a, modelActionsLogger: s } = (0, i._$)(e);
                        if (e.loadingState !== n.G.PENDING)
                            try {
                                e.loadingState = n.G.PENDING;
                                let r = yield a.getBlock({ source: { uri: '/landing/block/mixes', fullList: t }, type: l.t.MIXES });
                                ((e.items = { items: (0, i.wg)(r.items.map((e) => (0, d.J)(e.data))) }.items), (e.loadingState = n.G.RESOLVE));
                            } catch (t) {
                                (s.error(t),
                                    t instanceof r.GX && (t.statusCode === r.X1.NOT_FOUND || t.statusCode === r.X1.BAD_REQUEST) && (e.errorStatusCode = r.X1.NOT_FOUND),
                                    e.loadingState !== n.G.IDLE && (e.loadingState = n.G.REJECT));
                            }
                    }),
                }));
        },
        66564: (e, t, a) => {
            'use strict';
            a.d(t, { k: () => i });
            let i = 36;
        },
        66911: (e, t, a) => {
            'use strict';
            function i(e) {
                let { items: t, mappedRawItems: a, page: i, pageSize: r } = e,
                    l = i * r,
                    s = 0;
                for (let e = l; e < l + r; e++) (a[s] && (t[e] = a[s]), s++);
            }
            a.d(t, { I: () => i });
        },
        67311: (e, t, a) => {
            'use strict';
            a.d(t, { p: () => r });
            var i = a(40753);
            let r = i.gK.model('ModelDestroyManager').actions(() => ({
                destroyItems(e) {
                    (e.forEach((e) => {
                        e && (0, i.Yo)(e);
                    }),
                        queueMicrotask(() => {
                            e.forEach((e) => {
                                e && (0, i.zr)(e);
                            });
                        }));
                },
            }));
        },
        67318: (e, t, a) => {
            'use strict';
            a.d(t, { Y: () => i });
            var i = (function (e) {
                return ((e.OK = 'ok'), (e.ERROR = 'error'), (e.RELOAD = 'reload'), e);
            })({});
        },
        67960: (e, t, a) => {
            'use strict';
            a.d(t, { I: () => i });
            let i = (e) => {
                let [t, a] = e.split(':');
                return { uid: String(t), kind: Number(a) };
            };
        },
        70025: (e, t, a) => {
            'use strict';
            a.d(t, { O: () => i });
            let i = { ABOUT: 'about', TRACKS: 'track-list' };
        },
        70047: (e, t, a) => {
            'use strict';
            a.d(t, { ContainerProvider: () => m });
            var i = a(88800),
                r = a(53548),
                l = a(30282),
                s = a(4086),
                n = a(41928);
            let o = (0, r.cache)(async (e, t, i, r, s, n, o, d, g, u, c, m, p, y, v, E) => {
                    let b = (0, l.IU)(t);
                    {
                        let [{ env: t, publicConfig: i }, { createDesktopContainer: r }] = await Promise.all([
                            b,
                            Promise.all([a.e(5452), a.e(1019), a.e(3594), a.e(9622), a.e(2499), a.e(761), a.e(3025)]).then(a.bind(a, 23025)),
                        ]);
                        return r({ tld: e, env: t, publicConfig: i, executionContextStore: { request_id: u } });
                    }
                }),
                d = null;
            a(51611);
            var g = a(73596);
            let u = async (e) => {
                    var t;
                    let { baseSetup: a } = e,
                        i = await (null != d ||
                            (d = o(
                                ...(function (e) {
                                    let {
                                            backendHostTld: t,
                                            env: a,
                                            forwardedForY: i,
                                            tracestate: r,
                                            traceparent: l,
                                            icookie: s,
                                            serverDetectedLocale: n,
                                            changeLanguageToken: o,
                                            userAgent: d,
                                            incomingRequestId: g,
                                            browserInfo: u,
                                            customApiPrefixUrl: c,
                                            customApiToken: m,
                                            requestUrl: p,
                                        } = e,
                                        { rawCookieString: y } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                                    return [t, a, i, r, l, s, n, o, d, g, y, u.name, u.version, c, m, p];
                                })(a),
                            )),
                        d);
                    return (await i.get(s.Xc).loadDictionary(), await (null == (t = await i.get(s.RG)) ? void 0 : t()), i);
                },
                c = (e) => {
                    let { children: t, containerLoader: a } = e,
                        l = (0, r.use)(a);
                    return (0, i.jsxs)(n.B.Provider, { value: l, children: [!1, t] });
                },
                m = (e) => {
                    let { children: t, baseSetup: a } = e,
                        l = u({ baseSetup: a });
                    return (0, i.jsx)(r.Suspense, { fallback: (0, i.jsx)(g.AppSuspenseLoader, {}), children: (0, i.jsx)(c, { containerLoader: l, children: t }) });
                };
        },
        70565: (e, t, a) => {
            'use strict';
            a.d(t, { I: () => r });
            var i = a(5836);
            let r = (e) => {
                let t = e === i.J.UGC,
                    a = e === i.J.OWN,
                    r = e === i.J.OWN_REPLACED_TO_UGC;
                return { isUGC: t, isOwn: a, isOwnReplacedToUGC: r, isNonUserGenerated: !t && !r };
            };
        },
        70726: (e, t, a) => {
            'use strict';
            a.d(t, { I: () => i });
            var i = (function (e) {
                return ((e.VIDEO = 'video'), (e.AUDIO = 'audio'), e);
            })({});
        },
        71104: (e, t, a) => {
            'use strict';
            a.d(t, { c: () => i });
            let i = 20;
        },
        71594: (e, t, a) => {
            'use strict';
            a.d(t, { s: () => i });
            let i = RegExp('(px|%)$');
        },
        73245: (e, t, a) => {
            'use strict';
            a.d(t, { b: () => l });
            var i = a(40753),
                r = a(12906);
            let l = (e) => {
                var t, a;
                let { playlist: l, generatedPlaylistType: s, likesCount: n, trailer: o, tracksCount: d } = e;
                return (0, i.wg)({
                    isAvailable: null == (a = l.available) || a,
                    uuid: l.playlistUuid,
                    title: l.title,
                    uid: l.uid,
                    kind: l.kind,
                    coverUri: null == (t = l.cover) ? void 0 : t.uri,
                    generatedPlaylistType: s,
                    likesCount: n,
                    tracksCount: d,
                    trailer: (0, r.m)(o),
                });
            };
        },
        73596: (e, t, a) => {
            'use strict';
            a.d(t, { AppSuspenseLoader: () => n });
            var i = a(88800),
                r = a(53548),
                l = a(87396);
            let s = (0, r.createContext)(null),
                n = () => {
                    let e = (0, r.useContext)(s);
                    return ((0, r.useLayoutEffect)(() => (null == e ? void 0 : e()), [e]), e ? null : (0, i.jsx)(l.MainSuspenseLoader, {}));
                };
        },
        74591: (e, t, a) => {
            'use strict';
            a.d(t, { c: () => i });
            var i = (function (e) {
                return ((e.IDLE = 'idle'), (e.SUCCESS = 'success'), (e.ERROR = 'error'), e);
            })({});
        },
        74773: (e, t, a) => {
            'use strict';
            a.d(t, { G: () => i });
            var i = (function (e) {
                return ((e.IDLE = 'IDLE'), (e.PENDING = 'PENDING'), (e.RESOLVE = 'RESOLVE'), (e.REJECT = 'REJECT'), e);
            })({});
        },
        77560: (e, t, a) => {
            'use strict';
            a.d(t, { p: () => l });
            var i = a(64485),
                r = a(31946);
            let l = (e) => {
                let { labels: t, type: a } = e;
                return {
                    items: null == t ? void 0 : t.map((e) => ({ ...e, link: (0, r.r)(e.id) })),
                    count: null == t ? void 0 : t.length,
                    hasLabels: !!(null == t ? void 0 : t.length),
                    isPublisher: a === i._.PODCAST,
                    names: null == t ? void 0 : t.map((e) => e.name).join(', '),
                };
            };
        },
        78180: (e, t, a) => {
            'use strict';
            a.d(t, { J: () => i });
            var i = (function (e) {
                return ((e.COLLECTION = 'collection'), (e.VIBE = 'vibe'), e);
            })({});
        },
        78460: (e, t, a) => {
            'use strict';
            a.d(t, { I: () => l });
            var i = a(40753),
                r = a(90544);
            let l = a(83176).Z.props({ artists: i.gK.maybe(i.gK.array(r.P)) });
        },
        78686: (e, t, a) => {
            'use strict';
            a.d(t, { t: () => r });
            var i = a(70565);
            let r = (e, t) => {
                let { isMobile: a, isOfflineModeEnabled: r } = t,
                    { isNonUserGenerated: l } = (0, i.I)(e.trackSource);
                return e.isAvailable && l && !a && !r;
            };
        },
        80124: (e, t, a) => {
            'use strict';
            a.d(t, { r: () => o });
            var i = a(40753),
                r = a(11719),
                l = a(36600),
                s = a(63425);
            let n = i.gK
                    .model('PromoLink', {
                        id: i.gK.string,
                        title: i.gK.string,
                        description: i.gK.maybe(i.gK.string),
                        url: i.gK.maybeNull(i.gK.string),
                        cover: s.$,
                        color: i.gK.string,
                    })
                    .actions((e) => ({ getKey: (t) => ''.concat(t, '_').concat(e.id) })),
                o = l.B.props({ type: i.gK.literal(r.D.PROMO_LINK), data: n }).views((e) => ({ getKey: (t) => e.data.getKey(t) }));
        },
        80693: (e, t, a) => {
            'use strict';
            a.d(t, { s: () => i });
            var i = (function (e) {
                return ((e.DIVERSITY = 'diversity'), (e.MOOD_ENERGY = 'moodEnergy'), (e.LANGUAGE = 'language'), e);
            })({});
        },
        80989: (e, t, a) => {
            'use strict';
            a.d(t, { f: () => i });
            let i = (e) => String([...e].sort());
        },
        81423: (e, t, a) => {
            'use strict';
            a.d(t, { B: () => r, d: () => i });
            let i = 20,
                r = 1;
        },
        82457: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => r });
            var i = a(27277);
            let r = (e, t) => ({ type: i.z4.Unloaded, meta: { id: e, albumId: t } });
        },
        83176: (e, t, a) => {
            'use strict';
            a.d(t, { Z: () => l });
            var i = a(40753);
            let r = i.gK.model('TrackIdModel', { id: i.gK.union(i.gK.string, i.gK.number), albumId: i.gK.maybe(i.gK.number), timestamp: i.gK.maybe(i.gK.string) }),
                l = a(39339)
                    .$.props({ tracks: i.gK.maybe(i.gK.array(r)) })
                    .actions((e) => ({ getKey: (t) => ''.concat(t, '_').concat(e.id) }));
        },
        83890: (e, t, a) => {
            'use strict';
            a.d(t, { p: () => l });
            var i = a(40753),
                r = a(8203);
            let l = (e) => {
                let t = (0, r.m)(e);
                return (0, i.wg)(t);
            };
        },
        84985: (e, t, a) => {
            'use strict';
            a.d(t, { u: () => i });
            var i = (function (e) {
                return ((e.FILE_TOO_LARGE = 'FILE_TOO_LARGE'), (e.TOO_MANY_FILES = 'TOO_MANY_FILES'), (e.UNKNOWN_ERROR = 'UNKNOWN_ERROR'), (e.SUCCESS = 'SUCCESS'), e);
            })({});
        },
        85585: (e, t, a) => {
            'use strict';
            a.d(t, { u: () => i });
            var i = (function (e) {
                return ((e.SYNC_LYRICS = 'syncLyrics'), (e.PLAY_QUEUE = 'playQueue'), e);
            })({});
        },
        85587: (e, t, a) => {
            'use strict';
            a.d(t, { Z: () => i, n: () => r });
            var i = (function (e) {
                    return ((e.CONTENT_RESTRICTION = 'CONTENT_RESTRICTION'), (e.REJECT = 'REJECT'), (e.UNSAFE = 'UNSAFE'), e);
                })({}),
                r = (function (e) {
                    return ((e.ALBUM = 'album'), (e.PODCAST = 'podcast'), (e.AUDIOBOOK = 'audiobook'), (e.ARTIST = 'artist'), (e.TRACK = 'track'), (e.CLIP = 'clip'), e);
                })({});
        },
        86250: (e, t, a) => {
            'use strict';
            a.d(t, { D: () => c });
            var i = a(40753),
                r = a(61655),
                l = a(11719),
                s = a(78460),
                n = a(24739),
                o = a(90544),
                d = a(41814),
                g = a(36600);
            let u = i.gK.union(
                    n.J.props({ contextType: i.gK.literal(r.b.ALBUM) }),
                    d.G.props({ contextType: i.gK.literal(r.b.WAVE) }),
                    o.P.props({ contextType: i.gK.literal(r.b.ARTIST) }),
                    s.I.props({ contextType: i.gK.literal(r.b.PLAYLIST) }),
                ),
                c = g.B.props({ type: i.gK.literal(l.D.BACK_TO_MY_WAVE), data: i.gK.maybe(u) });
        },
        87128: (e, t, a) => {
            'use strict';
            a.d(t, { h: () => i });
            var i = (function (e) {
                return ((e.DISCOGRAPHY = 'discography'), (e.ALBUMS = 'albums'), (e.COMPILATIONS = 'compilations'), e);
            })({});
        },
        87396: (e, t, a) => {
            'use strict';
            a.d(t, { MainSuspenseLoader: () => n });
            var i = a(88800),
                r = a(19696),
                l = a(60932),
                s = a.n(l);
            let n = (e) => {
                let { style: t } = e,
                    a = {
                        display: 'flex',
                        position: 'fixed',
                        insetBlockStart: 0,
                        insetInlineEnd: 0,
                        insetBlockEnd: 0,
                        insetInlineStart: 0,
                        zIndex: 'var(--ym-z-index-loader)',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden',
                        background: 'var(--ym-background-color-primary-enabled-basic)',
                        ...t,
                    };
                return (0, i.jsx)('div', {
                    style: a,
                    children: (0, i.jsx)(r.t, {
                        variant: 'musicLogo',
                        style: { width: '100%', maxWidth: '100px', color: 'var(--ym-logo-color-primary-variant)' },
                        className: s().icon,
                    }),
                });
            };
        },
        87895: (e, t, a) => {
            'use strict';
            a.d(t, { _: () => o });
            var i = a(40753),
                r = a(11719),
                l = a(36600),
                s = a(24739);
            let n = i.gK
                    .model('NonMusic', { album: s.J, resumeFrom: i.gK.model({ trackId: i.gK.string, startPositionSec: i.gK.number }) })
                    .actions((e) => ({ getKey: (t) => e.album.getKey(t) })),
                o = l.B.props({ type: i.gK.literal(r.D.NON_MUSIC), data: n }).views((e) => ({ getKey: (t) => e.data.getKey(t) }));
        },
        90420: (e, t, a) => {
            'use strict';
            a.d(t, { M1: () => i, N7: () => n, UM: () => r, q7: () => s, yx: () => l });
            let i = 'user:onyourwave',
                r = ['activity'],
                l = 'diversity:reshuffle',
                s = 'multivibe',
                n = 'user';
        },
        93512: (e, t, a) => {
            'use strict';
            a.d(t, { K: () => r });
            var i = a(51231);
            let r = (e) => {
                var t;
                if (e) return { animationUri: e.animationUri, cover: (0, i.p)(e.cover), entityType: null == (t = e.entity) ? void 0 : t.type };
            };
        },
        93887: (e, t, a) => {
            'use strict';
            a.d(t, { O: () => i });
            var i = (function (e) {
                return ((e.MACOS = 'darwin'), (e.WINDOWS = 'win32'), (e.LINUX = 'linux'), e);
            })({});
        },
        97565: (e, t, a) => {
            'use strict';
            a.d(t, { i: () => o });
            var i = a(40753),
                r = a(11719),
                l = a(36600),
                s = a(63425);
            let n = i.gK.model('Setting', { title: i.gK.string, cover: s.$ }).actions((e) => ({ getKey: (t) => ''.concat(t, '_').concat(e.title) })),
                o = l.B.props({ type: i.gK.literal(r.D.SETTING), data: n }).views((e) => ({ getKey: (t) => e.data.getKey(t) }));
        },
        98138: (e, t, a) => {
            'use strict';
            a.d(t, { d: () => l });
            var i = a(40753),
                r = a(89625);
            let l = (e) => {
                let t = (0, r.G)(e);
                return (0, i.wg)(t);
            };
        },
        98939: (e, t, a) => {
            'use strict';
            a.d(t, { dZ: () => y, Nh: () => v, xW: () => g });
            var i = a(9519),
                r = a(98331),
                l = a(95958),
                s = a(33580),
                n = a(16992),
                o = a(69629);
            function d(e, t, a) {
                let i = (function (e) {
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
                                                return [null === e ? 'null' : o(e)];
                                            default:
                                                return [];
                                        }
                                    });
                                return o(e);
                            default:
                                return;
                        }
                    } catch (e) {
                        return;
                    }
                })(a);
                void 0 !== i && (e[t] = i);
            }
            let g = [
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
            function u(e, t) {
                let a = {},
                    i = e instanceof Headers ? e.entries() : Object.entries((0, s.u4)(e) ? e : {}),
                    r = 'request' === t ? l.VT : l.J9;
                for (let [e, t] of i) {
                    let i = e.toLowerCase(),
                        l = g.includes('request.headers.'.concat(i)) || g.includes('response.headers.'.concat(i)) ? 'SECRET' : t;
                    d(a, ''.concat(r, '.').concat(i), l);
                }
                return a;
            }
            function c(e) {
                return (0, s.u4)(e) ? e : {};
            }
            function m(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function p(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class y {
                logError(e, t, a, i) {
                    var r, l, s;
                    let n = c(a.cause),
                        o = c(n.request),
                        d = c(n.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (r = o.method) ? r : d.method,
                            url: m(o.url) || m(o.requestUrl) || m(d.url),
                            headers: null != (l = o.headers) ? l : d.headers,
                            body: 'function' == typeof o.json ? void 0 : null != (s = o.json) ? s : d.json,
                        },
                        response: void 0 === n.response ? void 0 : c(n.response),
                        error: a,
                        retryCount: i,
                    });
                }
                log(e) {
                    var t, a;
                    let { level: i, status: s, request: o, error: g } = e,
                        y = m(o.url),
                        v = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(y),
                        E = (function (e, t, a) {
                            let { request: i, response: r, retryCount: s } = e,
                                n = {};
                            if (
                                (d(n, l.uU, i.method),
                                d(n, l.U_, t),
                                d(n, l.NU, (null == a ? void 0 : a.search) ? a.search.slice(1) : void 0),
                                d(n, 'http.request.body', i.body),
                                d(n, 'http.request.retries', s),
                                Object.assign(n, u(i.headers, 'request')),
                                r)
                            ) {
                                let e = c(r.timings);
                                (d(n, l.z9, p(r)), d(n, l.n4, c(e.phases).total), Object.assign(n, u(r.headers, 'response')));
                            }
                            return n;
                        })(e, y, v),
                        b = 'string' == typeof o.method && o.method ? o.method : 'unknown',
                        S = (0, r.n)({
                            component: 'Resource',
                            status: s,
                            method: b,
                            host: null != (t = null == v ? void 0 : v.origin) ? t : 'unknown',
                            path: null != (a = null == v ? void 0 : v.pathname) ? a : 'unknown',
                        });
                    if (!g) return void this.logger[i](S, E);
                    let [I, K] = (0, n.$)(S, g),
                        L = { ...E, ...K };
                    (d(L, 'exception.data', g.data), this.logger[i](I, L));
                }
                constructor(e) {
                    ((0, i._)(this, 'logger', void 0),
                        (0, i._)(this, 'beforeRequestHook', (e) => {
                            this.log({ level: 'info', status: 'start', request: { method: e.method, url: e.url || e.requestUrl, headers: e.headers, body: e.json } });
                        }),
                        (0, i._)(this, 'beforeRetryHook', (e, t) => {
                            this.logError('retry', 'warn', e, t);
                        }),
                        (0, i._)(this, 'afterResponseHook', (e) => {
                            let t = c(e),
                                a = p(t);
                            if (void 0 !== a && a >= 200 && a <= 299) {
                                let a = c(t.request);
                                this.log({ level: 'info', status: 'end', request: { method: a.method, url: e.url, headers: a.headers, body: a.body }, response: t });
                            }
                            return e;
                        }),
                        (0, i._)(this, 'beforeErrorHook', (e) => (this.logError('fail', 'error', e), e)),
                        (this.logger = e));
                }
            }
            let v = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
        98953: (e, t, a) => {
            'use strict';
            a.d(t, { Y: () => i });
            var i = (function (e) {
                return (
                    (e.ALBUM = 'album'),
                    (e.ARTIST = 'artist'),
                    (e.PLAYLIST = 'playlist'),
                    (e.TRACK = 'track'),
                    (e.CLIP = 'clip'),
                    (e.LABEL = 'label'),
                    (e.CONCERT = 'concert'),
                    e
                );
            })({});
        },
        99007: (e, t, a) => {
            'use strict';
            a.d(t, { j: () => i });
            var i = (function (e) {
                return ((e[(e.LIKE = 3)] = 'LIKE'), (e[(e.CHART = 1076)] = 'CHART'), e);
            })({});
        },
        99159: (e, t, a) => {
            'use strict';
            a.d(t, { J: () => r });
            var i = a(40753);
            let r = (e) => {
                var t;
                return {
                    id: e.id,
                    title: e.title,
                    weblink: null != (t = e.action.weblink) ? t : '',
                    covers: (0, i.wg)(e.covers || []),
                    imagesLayoutType: e.style.imagesLayoutType,
                };
            };
        },
        99211: (e, t, a) => {
            'use strict';
            a.d(t, { j: () => s });
            var i = a(40753),
                r = a(48109),
                l = a(12906);
            let s = (e) => {
                var t, a, s, n, o;
                e = e || {};
                let d = (0, l.m)(e.trailer);
                return (0, i.wg)({
                    isAvailable: null == (n = e.available) || n,
                    uid: e.uid,
                    uuid: null != (o = e.playlistUuid) ? o : '',
                    kind: e.kind,
                    title: e.title,
                    coverUri: (null == e || null == (t = e.cover) ? void 0 : t.uri) || (null == e || null == (s = e.cover) || null == (a = s.itemsUri) ? void 0 : a[0]),
                    tracksCount: e.trackCount,
                    likesCount: e.likesCount,
                    averageColor: (0, r.Q)(null == e ? void 0 : e.derivedColors),
                    revision: e.revision,
                    generatedPlaylistType: e.generatedPlaylistType,
                    personalColor: e.personalColor,
                    visibility: e.visibility,
                    trailer: d,
                });
            };
        },
        99890: (e, t, a) => {
            'use strict';
            a.d(t, { C8: () => l, UC: () => s, dM: () => n, uV: () => o });
            var i = a(89916),
                r = a(98939);
            let l = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                s = (e) => (e.uid ? 'authorized' : 'no-uid'),
                n = (e) => {
                    if (!(e instanceof i.m5) || !(0, r.Nh)(e.cause)) return 'unexpected';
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
                o = (e) => {
                    try {
                        var t;
                        null == (t = window.musicDesktop) || t.authorization.reportDiagnostic(e);
                    } catch (e) {}
                };
        },
    },
]);
